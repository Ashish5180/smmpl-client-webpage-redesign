import { defineQuery } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "next-sanity";
import type { BlogPostPreview } from "@/lib/blog-preview";
import { client } from "./client";
import { urlFor } from "./image";

export interface BlogArticleDetail extends BlogPostPreview {
  body?: PortableTextBlock[];
}

const NEUTRAL_BLUR_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

type SanityPostImage = SanityImageSource & {
  alt?: string;
  asset?: {
    _id: string;
    metadata?: {
      lqip?: string;
    };
  };
};

interface RawSanityPost {
  _id: string;
  title: string;
  slug?: { current?: string };
  category: string;
  publishedAt: string;
  readingMinutes?: number;
  excerpt: string;
  mainImage: SanityPostImage;
  body?: PortableTextBlock[];
}

export const ALL_BLOG_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(mainImage.asset)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    category,
    publishedAt,
    readingMinutes,
    excerpt,
    mainImage {
      asset->{ _id, metadata { lqip } },
      alt,
      hotspot,
      crop
    }
  }
`);

export const BLOG_POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug && defined(mainImage.asset)][0] {
    _id,
    title,
    slug,
    category,
    publishedAt,
    readingMinutes,
    excerpt,
    mainImage {
      asset->{ _id, metadata { lqip } },
      alt,
      hotspot,
      crop
    },
    body[]{
      ...,
      _type == "image" => {
        ...,
        asset->{ _id, metadata { lqip, dimensions { width, height } } }
      }
    }
  }
`);

function mapSanityPost(doc: RawSanityPost, idx = 0): BlogArticleDetail {
  return {
    _id: doc._id,
    slug: doc.slug?.current || `post-${idx + 1}`,
    title: doc.title,
    excerpt: doc.excerpt,
    image: urlFor(doc.mainImage)
      .width(1400)
      .height(900)
      .fit("crop")
      .auto("format")
      .quality(85)
      .url(),
    alt: doc.mainImage?.alt || doc.title,
    blurDataURL: doc.mainImage?.asset?.metadata?.lqip || NEUTRAL_BLUR_DATA_URL,
    publishedAt: doc.publishedAt,
    readingMinutes: doc.readingMinutes || 4,
    category: doc.category,
    body: doc.body,
  };
}

/**
 * Fetches only published Sanity posts with images — count scales directly with Sanity content.
 */
export async function getAllBlogPosts(): Promise<BlogPostPreview[]> {
  try {
    const docs = await client
      .withConfig({ useCdn: false })
      .fetch<RawSanityPost[]>(
        ALL_BLOG_POSTS_QUERY,
        {},
        { next: { revalidate: 30, tags: ["post"] } }
      );

    return (docs ?? []).map((doc, idx) => mapSanityPost(doc, idx));
  } catch (error) {
    console.error("Failed to fetch blog posts from Sanity:", error);
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<{
  post: BlogArticleDetail | null;
  related: BlogPostPreview[];
}> {
  try {
    const [doc, allPosts] = await Promise.all([
      client
        .withConfig({ useCdn: false })
        .fetch<RawSanityPost | null>(
          BLOG_POST_BY_SLUG_QUERY,
          { slug },
          { next: { revalidate: 30, tags: ["post", `post:${slug}`] } }
        ),
      getAllBlogPosts(),
    ]);

    if (!doc) {
      return { post: null, related: [] };
    }

    const post = mapSanityPost(doc);
    const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
    return { post, related };
  } catch (error) {
    console.error(`Failed to fetch blog post "${slug}" from Sanity:`, error);
    return { post: null, related: [] };
  }
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const posts = await getAllBlogPosts();
  return posts.map((p) => p.slug);
}
