import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BLOG_SECTION_HEADER, type BlogPostPreview } from "@/lib/blog-preview";
import { BlogPanels } from "./BlogPanels";

interface BlogSectionProps {
  posts?: BlogPostPreview[];
}

export function BlogSection({ posts = [] }: BlogSectionProps) {
  const recentPosts = posts.slice(0, 3);

  return (
    <section
      id="latest-blogs"
      aria-labelledby="latest-blogs-heading"
      className="journal bg-paper text-ink"
    >
      <Container className={recentPosts.length ? undefined : "journal-empty"}>
        <Reveal className="journal-intro">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <p className="section-caption">{BLOG_SECTION_HEADER.eyebrow}</p>

              <h2
                id="latest-blogs-heading"
                className="font-heading font-bold text-ink text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.12] tracking-[-0.015em] text-balance"
              >
                {BLOG_SECTION_HEADER.heading}
              </h2>
            </div>

            <Link
              href={BLOG_SECTION_HEADER.ctaHref}
              className="action self-start md:self-end shrink-0"
            >
              <span>{BLOG_SECTION_HEADER.ctaLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {recentPosts.length > 0 ? (
          <BlogPanels posts={recentPosts} />
        ) : (
          <>
            <p className="journal-note text-muted">
              Articles published in Sanity Studio will appear here automatically.
            </p>
            <Reveal className="journal-visual">
              <Image
                src="/visuals/toolroom.webp"
                alt=""
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </>
        )}
      </Container>
    </section>
  );
}
