/**
 * Joins class names and drops falsy values.
 * Replaces a clsx dependency for the few cases that need it.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
