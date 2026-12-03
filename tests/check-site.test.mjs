import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { checkSite } from "../scripts/check-site.mjs";

function fixture(t, html = "") {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "landing-assets-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "other"));
  fs.mkdirSync(path.join(root, "assets"));
  fs.writeFileSync(path.join(root, "index.html"), html);
  fs.writeFileSync(path.join(root, "other/index.html"), "");
  return root;
}

test("published MiniCAD page and all local assets exist", () => {
  assert.deepEqual(
    checkSite(fileURLToPath(new URL("../", import.meta.url))),
    [],
  );
});

test("missing HTML and CSS resources include the owner and path", (t) => {
  const root = fixture(
    t,
    '<link href="broken.css"><video poster="missing-poster.jpg"><source src="missing.mp4"></video><img srcset="missing.png 1x, missing2.png 2x"><script src="missing.js"></script>',
  );
  fs.writeFileSync(
    path.join(root, "broken.css"),
    'p { background: url("missing.gif"); }',
  );
  fs.writeFileSync(
    path.join(root, "other/index.html"),
    '<img src="assets/wrong-relative.png">',
  );
  const errors = checkSite(root, { assetsOnly: true });
  for (const resource of [
    "missing-poster.jpg",
    "missing.mp4",
    "missing.png",
    "missing2.png",
    "missing.js",
    "missing.gif",
    "assets/wrong-relative.png",
  ]) {
    assert.ok(
      errors.some((error) => error.includes(resource)),
      resource,
    );
  }
  assert.ok(errors.some((error) => error.startsWith("broken.css:")));
  assert.ok(
    errors.some((error) =>
      error.startsWith(path.join("other", "index.html") + ":"),
    ),
  );
});

test("missing assets directory is an error rather than a skipped check", (t) => {
  const root = fixture(t);
  fs.rmdirSync(path.join(root, "assets"));
  assert.ok(
    checkSite(root).some((error) => error.includes("missing asset directory")),
  );
});

test("duplicate ids and broken cross-page anchors fail", (t) => {
  const root = fixture(
    t,
    '<p id="same"></p><p id="same"></p><a href="other/index.html#missing">Other</a>',
  );
  const errors = checkSite(root);
  assert.ok(errors.some((error) => error.includes("duplicate HTML id: same")));
  assert.ok(
    errors.some((error) =>
      error.includes("missing anchor: other/index.html#missing"),
    ),
  );
});

test("external, data and queried local resources are handled without network access", (t) => {
  const root = fixture(
    t,
    '<script src="https://invalid.invalid/a.js"></script><img src="data:image/png;base64,AAAA"><a href="index.html?v=1#main">Home</a><p id="main"></p>',
  );
  assert.deepEqual(checkSite(root), []);
});

test("absolute links under the declared site base are verified locally", (t) => {
  const root = fixture(
    t,
    '<a href="https://example.test/site/other/">Other</a><a href="https://example.test/site/missing/">Missing</a><a href="https://example.test/elsewhere/">Elsewhere</a>',
  );
  // Without a declared base every absolute URL counts as external.
  assert.deepEqual(checkSite(root), []);
  const errors = checkSite(root, { baseUrl: "https://example.test/site/" });
  assert.equal(errors.length, 1);
  assert.match(
    errors[0],
    /missing local resource: https:\/\/example\.test\/site\/missing\//,
  );
});

test("the landing canonical declares the site base", (t) => {
  const root = fixture(
    t,
    '<link rel="canonical" href="https://example.test/site/"><a href="https://example.test/site/missing/">Missing</a>',
  );
  assert.ok(
    checkSite(root).some((error) => error.includes("site/missing/")),
    "the canonical base should make same-origin links local",
  );
});
