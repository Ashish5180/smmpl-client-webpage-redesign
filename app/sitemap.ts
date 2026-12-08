import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getAllProductsCatalog } from "@/sanity/lib/products";
import { getAllBlogPosts } from "@/sanity/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const [products, posts] = await Promise.all([
    getAllProductsCatalog(),
    getAllBlogPosts(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/infrastructure`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/clients`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => {
    const galleryUrls = product.gallery
      .map((img) => img.url)
      .filter((u) => u.startsWith("http"));
    const coverUrls =
      product.image.url.startsWith("http") &&
      !galleryUrls.includes(product.image.url)
        ? [product.image.url, ...galleryUrls]
        : galleryUrls;

    return {
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      ...(coverUrls.length > 0 ? { images: coverUrls } : {}),
    };
  });

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
    changeFrequency: "monthly",
    priority: 0.7,
    ...(post.image.startsWith("http") ? { images: [post.image] } : {}),
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
