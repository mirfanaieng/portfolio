/**
 * Conditional class joiner.
 *
 * Deliberately not clsx + tailwind-merge: nothing here composes classes deeply
 * enough to need conflict resolution, and two dependencies for a nine-line
 * function is not a trade worth making.
 */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
