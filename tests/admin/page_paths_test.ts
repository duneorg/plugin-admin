/**
 * Where "+ New Page" puts a page: in a folder under the parent's real content
 * directory. The path used to be built from the parent's route, so a folder
 * page's trailing slash produced "stories//slug" (rejected as invalid) and a
 * numbered parent folder ("02.blog") was bypassed.
 */

import { assert, assertEquals } from "@std/assert";
import { newPagePath } from "../../src/admin/page-paths.ts";
import { validatePagePath } from "../../src/admin/routes/api/_utils.ts";

const cases: Array<[name: string, route: string, sourcePath: string, expected: string]> = [
  ["a folder page", "/stories/", "stories/default.md", "stories/new"],
  ["a numbered folder", "/blog/", "02.blog/default.md", "02.blog/new"],
  [
    "numbered folders at every level",
    "/blog/hello/",
    "02.blog/01.hello/post.md",
    "02.blog/01.hello/new",
  ],
  [
    "a folder renamed in the URL by a slug",
    "/news/",
    "02.blog/default.md",
    "02.blog/new",
  ],
  ["a translated folder page", "/blog/", "02.blog/default.de.md", "02.blog/new"],
  ["a flat file", "/articles/first", "articles/first.md", "articles/first/new"],
  ["a numbered flat file", "/articles/first", "articles/01.first.md", "articles/first/new"],
  ["a flat file with a slug", "/articles/intro", "articles/first.md", "articles/intro/new"],
  ["a page at the content root", "/", "default.md", "new"],
];

for (const [name, route, sourcePath, expected] of cases) {
  Deno.test(`newPagePath: under ${name}`, () => {
    const path = newPagePath({ route, sourcePath }, "new");
    assertEquals(path, expected);
    assert(validatePagePath(path), "the create route accepts it");
  });
}

Deno.test("newPagePath: without a parent the page is at the top level", () => {
  assertEquals(newPagePath(undefined, "new"), "new");
});
