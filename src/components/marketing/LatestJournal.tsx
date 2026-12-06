import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { Band } from '@/components/marketing/Band';
import { NewBadge } from '@/components/marketing/NewBadge';
import { img } from '@/lib/content/imagery';
import { JOURNAL_POSTS, isNewPost, readingMinutes } from '@/lib/content/journal';

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * The home-page highlight for the newest blog post.
 *
 * Maroon, so it reads as a feature rather than one more light band, and so it
 * sits cleanly between the sand services band and the cream Differentiators
 * band (npm run audit:bands). It always shows the first post in JOURNAL_POSTS
 * — the same editorial order the blog index uses — and carries the "New"
 * badge only while isNewPost() says so.
 */
export function LatestJournal() {
  const [post] = JOURNAL_POSTS;
  if (!post) return null;
  const hero = img(post.image);

  return (
    <Band tone="maroon" aria-labelledby="latest-journal-heading">
      <div className="shell">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-caps text-[var(--color-saffron-lift)]">From the blog</p>
              <h2
                id="latest-journal-heading"
                className="mt-3 text-[length:var(--text-h2)]"
              >
                Latest writing
              </h2>
            </div>
            <Link
              href="/blog"
              className="label-caps border-b border-[var(--color-saffron-lift)] pb-1 text-[var(--color-saffron-lift)] transition-colors hover:text-white"
            >
              All articles &rarr;
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <Link
            href={`/blog/${post.slug}`}
            className="group grid grid-cols-1 gap-8 border border-white/20 bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10 md:grid-cols-12 md:items-center md:gap-12 md:p-10"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20 md:col-span-5 md:aspect-[4/3]">
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                {isNewPost(post) && <NewBadge />}
                <span className="label-caps text-[var(--color-saffron-lift)]">{post.tags[0]}</span>
                <span aria-hidden className="text-white/40">
                  &bull;
                </span>
                <span className="label-small text-[var(--color-cream)]">
                  {readingMinutes(post)} min read
                </span>
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight md:text-4xl">
                {post.title}
              </h3>

              <p className="mt-5 max-w-[52ch] text-base leading-[1.7] text-[var(--color-cream)]">
                {post.standfirst}
              </p>

              <p className="mt-6 text-sm text-[var(--color-cream)]/80">
                {post.author.name} &middot; {formatDate(post.publishedAt)}
              </p>

              <span className="mt-8 inline-flex items-center gap-2 font-medium text-[var(--color-saffron-lift)]">
                Read the article
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </Band>
  );
}
