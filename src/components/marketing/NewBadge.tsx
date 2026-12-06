import { cn } from '@/lib/utils';

/**
 * The "New" marker on recently published blog posts.
 *
 * Saffron-lift with body-warm text (≈7.5:1) so it reads on the cream cards,
 * the sand bands and the maroon home-page feature alike. Whether a post is new
 * is decided by isNewPost() in content/journal.ts, never by the caller.
 */
export function NewBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'label-caps inline-flex items-center rounded-sm bg-[var(--color-saffron-lift)] px-2 py-0.5 text-[var(--color-body-warm)]',
        className,
      )}
    >
      New
    </span>
  );
}
