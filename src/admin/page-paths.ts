/** Content paths for pages the admin creates. Browser-safe: islands import it. */

/** The parts of a page-index entry that say where a page lives. */
export interface ParentPage {
  route: string;
  sourcePath: string;
}

/**
 * Content path (relative to the content directory) for a new page named `slug`
 * under `parent`, or at the top level without one.
 *
 * The folder is the parent's own, taken from its source path: a route has the
 * numeric prefixes stripped ("02.blog" serves at "/blog/") and may differ from
 * the folder name through a `slug`. A folder page's route ends in "/" and its
 * folder is the one holding the file. A flat file's route does not, and its
 * children go in a folder beside it, named like the last route segment.
 */
export function newPagePath(parent: ParentPage | undefined, slug: string): string {
  if (!parent) return slug;
  const dirs = parent.sourcePath.split("/").slice(0, -1);
  if (!parent.route.endsWith("/")) {
    dirs.push(parent.route.slice(parent.route.lastIndexOf("/") + 1));
  }
  return [...dirs, slug].join("/");
}
