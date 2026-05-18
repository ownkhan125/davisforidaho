/**
 * Flatten and join class name inputs into a single space-separated string.
 *
 * Accepts strings, arrays, and nested arrays. Falsy values, non-strings, and
 * empty strings are filtered out. Intended as a lightweight `clsx`-style
 * helper for conditional Tailwind classes.
 *
 * @param  {...(string | string[] | false | null | undefined)} inputs
 * @returns {string}
 */
export function cn(...inputs) {
  return inputs
    .flat(Infinity)
    .filter((value) => typeof value === "string" && value.length > 0)
    .join(" ");
}
