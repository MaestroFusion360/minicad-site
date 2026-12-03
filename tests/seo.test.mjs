import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { checkSite } from "../scripts/check-site.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
// The site is published as a GitHub Pages project page, so every public URL
// starts with this prefix.
const BASE = "https://maestrofusion360.github.io/minicad-site";

const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

function publishedPages() {
  const pages = ["index.html", "ru/index.html", "404.html"];
  const walk = (directory, prefix) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory())
        walk(path.join(directory, entry.name), `${prefix}${entry.name}/`);
      else if (entry.name === "index.html")
        pages.push(`${prefix}${entry.name}`);
    }
  };
  walk(path.join(root, "docs"), "docs/");
  return pages;
}

const PAGES = publishedPages();
const CONTENT_PAGES = PAGES.filter((page) => page !== "404.html");
const documents = new Map();

function document(file) {
  if (!documents.has(file))
    documents.set(file, new JSDOM(read(file)).window.document);
  return documents.get(file);
}

function attr(file, selector) {
  return document(file).querySelector(selector)?.getAttribute("href");
}

function meta(file, selector) {
  return document(file).querySelector(selector)?.getAttribute("content");
}

/** Directory URL the file is served from, without any canonical override. */
function ownUrl(file) {
  return file === "index.html"
    ? `${BASE}/`
    : `${BASE}/${file.slice(0, -"index.html".length)}`;
}

/** Public URL a page claims, honouring the /docs/ to /docs/ru/ redirect. */
function canonicalOf(file) {
  return file === "docs/index.html" ? `${BASE}/docs/ru/` : ownUrl(file);
}

/** Local file a same-origin URL points to, resolving directory URLs. */
function localTarget(url) {
  assert.ok(url.startsWith(`${BASE}/`), `not a site URL: ${url}`);
  const target = path.join(root, url.slice(BASE.length + 1));
  return fs.existsSync(target) && fs.statSync(target).isDirectory()
    ? path.join(target, "index.html")
    : target;
}

/** Relative page path for a URL that must address an index page. */
function pageFile(url) {
  const target = localTarget(url).replaceAll("\\", "/");
  assert.ok(target.endsWith("/index.html"), `expected a page URL: ${url}`);
  return path.relative(root, target).replaceAll("\\", "/");
}

test("the landing page declares the project path as its base URL", () => {
  const links = document("index.html").querySelectorAll(
    'link[rel="canonical"]',
  );
  assert.equal(links.length, 1);
  assert.equal(links[0].getAttribute("href"), `${BASE}/`);
});

test("every page has one canonical URL matching its published location", () => {
  for (const file of CONTENT_PAGES) {
    const links = [...document(file).querySelectorAll('link[rel="canonical"]')];
    assert.equal(links.length, 1, file);
    const canonical = links[0].getAttribute("href");
    assert.equal(canonical, canonicalOf(file), file);
    assert.ok(canonical.endsWith("/"), file);
  }
});

test("/docs/ canonicalises to the Russian documentation index", () => {
  assert.equal(
    attr("docs/index.html", 'link[rel="canonical"]'),
    `${BASE}/docs/ru/`,
  );
  for (const file of CONTENT_PAGES)
    assert.notEqual(attr(file, 'link[rel="canonical"]'), `${BASE}/docs/`, file);
});

test("hreflang alternates are absolute, reciprocal and include x-default", () => {
  for (const file of CONTENT_PAGES) {
    const alternates = new Map(
      [
        ...document(file).querySelectorAll('link[rel="alternate"][hreflang]'),
      ].map((link) => [
        link.getAttribute("hreflang"),
        link.getAttribute("href"),
      ]),
    );
    for (const language of ["en", "ru", "x-default"])
      assert.ok(alternates.has(language), `${file}: ${language}`);
    for (const [language, url] of alternates) {
      const target = pageFile(url);
      assert.equal(
        attr(target, 'link[rel="canonical"]'),
        url,
        `${file}: ${language}`,
      );
    }
  }
});

test("Open Graph and Twitter cards are absolute and agree with the canonical", () => {
  for (const file of CONTENT_PAGES) {
    const canonical = attr(file, 'link[rel="canonical"]');
    assert.equal(meta(file, 'meta[property="og:url"]'), canonical, file);
    assert.equal(meta(file, 'meta[property="og:site_name"]'), "MiniCAD", file);
    assert.ok(
      ["website", "article"].includes(meta(file, 'meta[property="og:type"]')),
      file,
    );
    for (const property of ["og:title", "og:description"])
      assert.ok(
        meta(file, `meta[property="${property}"]`)?.length,
        `${file}: ${property}`,
      );
    const image = meta(file, 'meta[property="og:image"]');
    assert.ok(image.startsWith(`${BASE}/`), `${file}: og:image`);
    assert.ok(fs.existsSync(localTarget(image)), `${file}: og:image file`);
    assert.ok(Number(meta(file, 'meta[property="og:image:width"]')) > 0, file);
    assert.ok(Number(meta(file, 'meta[property="og:image:height"]')) > 0, file);
    assert.ok(meta(file, 'meta[property="og:image:alt"]')?.length, file);
    const locale =
      file === "index.html" || file.startsWith("docs/en/") ? "en_US" : "ru_RU";
    assert.equal(meta(file, 'meta[property="og:locale"]'), locale, file);
    assert.equal(
      meta(file, 'meta[name="twitter:card"]'),
      "summary_large_image",
      file,
    );
    assert.equal(
      meta(file, 'meta[name="twitter:title"]'),
      meta(file, 'meta[property="og:title"]'),
      file,
    );
    assert.equal(
      meta(file, 'meta[name="twitter:description"]'),
      meta(file, 'meta[property="og:description"]'),
      file,
    );
    assert.equal(meta(file, 'meta[name="twitter:image"]'), image, file);
    assert.equal(
      meta(file, 'meta[name="twitter:image:alt"]'),
      meta(file, 'meta[property="og:image:alt"]'),
      file,
    );
  }
});

test("sitemap.xml lists exactly the canonical URLs of published pages", () => {
  const xml = read("sitemap.xml");
  assert.ok(
    xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset '),
    xml.slice(0, 80),
  );
  const document = new JSDOM(xml, { contentType: "text/xml" }).window.document;
  assert.equal(document.querySelector("parsererror"), null);
  assert.equal(document.documentElement.nodeName, "urlset");
  const locs = [...document.querySelectorAll("loc")].map(
    (node) => node.textContent,
  );
  assert.ok(locs.length > 100, String(locs.length));
  assert.equal(new Set(locs).size, locs.length, "duplicate sitemap entries");
  for (const loc of locs) {
    assert.ok(loc.startsWith(`${BASE}/`), loc);
    assert.ok(loc.endsWith("/"), loc);
    assert.ok(
      /\/index\.html$/.test(localTarget(loc).replaceAll("\\", "/")),
      loc,
    );
  }
  assert.deepEqual(
    [...locs].sort(),
    [...new Set(CONTENT_PAGES.map(canonicalOf))].sort(),
  );
  assert.ok(
    !locs.includes(`${BASE}/docs/`),
    "the duplicate /docs/ URL is listed",
  );
  assert.ok(!locs.includes(`${BASE}/404.html`), "404.html is listed");
});

test("404.html is a noindex page with absolute links that resolve", () => {
  const document404 = document("404.html");
  assert.equal(document404.querySelectorAll("h1").length, 1);
  assert.match(document404.title, /not found/i);
  assert.equal(meta("404.html", 'meta[name="robots"]'), "noindex");
  assert.equal(attr("404.html", 'link[rel="canonical"]'), undefined);
  assert.equal(
    attr("404.html", 'link[rel="stylesheet"]'),
    `${BASE}/styles.css`,
  );
  for (const node of document404.querySelectorAll(
    "a[href], link[href], img[src], script[src]",
  )) {
    const url = node.getAttribute("href") ?? node.getAttribute("src");
    if (!url || url.startsWith("#")) continue;
    assert.ok(
      url.startsWith(`${BASE}/`),
      `relative URL on the 404 page: ${url}`,
    );
    assert.ok(fs.existsSync(localTarget(url.split("#")[0])), url);
  }
});

test("404.html reuses the landing layout without actions or translated copy", () => {
  const doc = document("404.html");
  assert.ok(doc.body.classList.contains("not-found-page"));
  assert.equal(doc.querySelector(".button, .hero-actions"), null);
  assert.equal(doc.querySelector("footer"), doc.body.lastElementChild);
  const main = doc.querySelector("main");
  assert.equal(main.querySelectorAll("[lang]").length, 0);
  assert.doesNotMatch(main.textContent, /[\u0400-\u04FF]/);
  assert.ok(doc.querySelector('header .languages a[hreflang="ru"]'));
});

test("404.html ships its layout rules so a stale deployment still renders", () => {
  // The page links the deployed stylesheet by absolute URL, so a local preview
  // or a stale deployment would render it without the flex layout.
  const doc = document("404.html");
  assert.ok(doc.body.classList.contains("not-found-page"));
  const style = doc.querySelector("style")?.textContent ?? "";
  for (const selector of [
    "body.not-found-page {",
    "body.not-found-page main {",
    ".not-found-message {",
    ".not-found-message .lead {",
  ])
    assert.ok(style.includes(selector), selector);
});

test("every same-origin absolute link resolves to a local file", () => {
  assert.deepEqual(checkSite(root, { baseUrl: `${BASE}/` }), []);
});

test("robots.txt is not published from the project subdirectory", () => {
  // Crawlers only read robots.txt from the host root, so a copy under
  // /minicad-site/ would be ignored. The sitemap is submitted directly instead.
  assert.equal(fs.existsSync(path.join(root, "robots.txt")), false);
});
