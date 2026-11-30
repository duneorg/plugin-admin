/**
 * Reading a content file's frontmatter exactly as core does, to tell whether it
 * would be served unsanitized.
 *
 * @module
 */

import matter from "gray-matter";

function refuseCode(): never {
  throw new Error("script frontmatter is not supported");
}

/**
 * True when this file sets `trusted_html: true`, and also when its frontmatter
 * cannot be read (so that nothing unreadable passes as harmless). Uses the
 * parser core uses; its script engines are switched off.
 */
export function skipsSanitizing(raw: string): boolean {
  try {
    const { data } = matter(raw, { engines: { javascript: refuseCode } });
    return (data as Record<string, unknown>).trusted_html === true;
  } catch {
    return true;
  }
}
