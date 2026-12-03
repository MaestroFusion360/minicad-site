import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { setTimeout } from "node:timers/promises";
import { JSDOM } from "jsdom";

const root = new URL("../", import.meta.url);
const site = new URL("https://example.test/minicad-site/");
const read = (path) => fs.readFileSync(new URL(path, root), "utf8");
const searchIndex = JSON.parse(read("docs/ru/search-index.json"));
const searchIndexEn = JSON.parse(read("docs/en/search-index.json"));
const navigation = JSON.parse(read("documentation/ru/navigation.json"));
const navigationEn = JSON.parse(read("documentation/en/navigation.json"));

function open(t, path, hash = "") {
  const dom = new JSDOM(read(path + "index.html"), {
    url: new URL(path + hash, site),
    runScripts: "outside-only",
  });
  t.after(() => dom.window.close());
  return dom;
}

function headingIds(article) {
  return article.passages.map(({ id }) => id).filter(Boolean);
}

test("manual indexes, language switch and permanent article routes", (t) => {
  assert.deepEqual(
    navigationEn.sections.map(({ id }) => id),
    navigation.sections.map(({ id }) => id),
  );
  assert.equal(searchIndexEn.articles.length, searchIndex.articles.length);

  for (const path of ["docs/", "docs/ru/"]) {
    const { document } = open(t, path).window;
    assert.deepEqual(
      [...document.querySelectorAll(".languages a")].map(
        (link) => link.hreflang,
      ),
      ["en", "ru"],
    );
    assert.equal(document.documentElement.lang, "ru");
    assert.ok(document.querySelector(".docs-workflows a"));
    assert.equal(
      document.querySelectorAll(".docs-tree details").length,
      navigation.sections.length,
    );
    assert.equal(
      document.querySelector('.languages [hreflang="en"]').href,
      new URL("docs/en/", site).href,
    );
  }

  const { document: englishIndex } = open(t, "docs/en/").window;
  assert.deepEqual(
    [...englishIndex.querySelectorAll(".languages a")].map(
      (link) => link.hreflang,
    ),
    ["en", "ru"],
  );
  assert.equal(englishIndex.documentElement.lang, "en");
  assert.ok(englishIndex.querySelector(".docs-workflows a"));
  assert.equal(
    englishIndex.querySelectorAll(".docs-tree details").length,
    navigationEn.sections.length,
  );
  assert.ok(englishIndex.getElementById("docs-query"));
  assert.equal(
    englishIndex.querySelector('.languages a[hreflang="ru"]').href,
    new URL("docs/ru/", site).href,
  );

  const articles = searchIndex.articles;
  const englishArticles = searchIndexEn.articles;
  assert.deepEqual(
    englishArticles.map(({ path }) => path),
    articles.map(({ path }) => path),
  );
  assert.equal(new Set(articles.map(({ path }) => path)).size, articles.length);

  for (const [index, { path, title, passages }] of articles.entries()) {
    const dom = open(t, "docs/ru/" + path);
    const { document } = dom.window;
    const english = englishArticles[index];
    assert.equal(document.querySelector("main h1").textContent, title);
    assert.equal(
      document.querySelector('.docs-tree a[aria-current="page"]').href,
      dom.window.location.href,
    );
    assert.equal(
      document.querySelector('.languages [hreflang="en"]').href,
      new URL("docs/en/" + path, site).href,
    );
    const englishDom = open(t, "docs/en/" + path);
    const englishPage = englishDom.window.document;
    assert.equal(
      englishPage.querySelector("main h1").textContent,
      english.title,
    );
    assert.deepEqual(
      headingIds(english),
      passages.map(({ id }) => id).filter(Boolean),
    );
    for (const { id } of passages) {
      if (id) {
        assert.ok(
          englishPage.getElementById(id),
          "missing English passage anchor " + id,
        );
      }
    }
    assert.equal(
      englishPage.querySelector(".docs-toc summary").textContent,
      "On this page",
    );
    for (const link of englishPage.querySelectorAll(".docs-toc a")) {
      assert.ok(
        englishPage.getElementById(new URL(link.href).hash.slice(1)),
        "missing English table-of-contents anchor " + link.hash,
      );
    }
    assert.equal(
      englishPage.querySelector('.languages [hreflang="ru"]').href,
      new URL("docs/ru/" + path, site).href,
    );
    for (const [selector, offset] of [
      [".docs-previous", -1],
      [".docs-next", 1],
    ]) {
      const neighbor = articles[index + offset];
      assert.equal(
        document.querySelector(selector)?.href,
        neighbor ? new URL("docs/ru/" + neighbor.path, site).href : undefined,
      );
      const englishNeighbor = englishArticles[index + offset];
      assert.equal(
        englishPage.querySelector(selector)?.href,
        englishNeighbor
          ? new URL("docs/en/" + englishNeighbor.path, site).href
          : undefined,
      );
    }
  }
});

test("search matches text inside an article and links to the matching heading", async (t) => {
  const { window } = open(t, "docs/ru/settings/general/");
  const { document } = window;
  const requested = [];
  window.fetch = async (url) => {
    requested.push(String(url));
    return { ok: true, json: async () => searchIndex };
  };
  window.eval(read("docs.js"));
  await new Promise((resolve) =>
    document.addEventListener("DOMContentLoaded", resolve, { once: true }),
  );

  const widget = document.getElementById("docs-search");
  const panel = document.getElementById("docs-search-panel");
  const input = document.getElementById("docs-query");
  assert.equal(widget.hidden, false);
  assert.equal(
    widget.closest("header"),
    document.querySelector(".docs-header"),
  );
  assert.equal(document.querySelector("dialog, .docs-header select"), null);
  const key = (target, name, options = {}) =>
    target.dispatchEvent(
      new window.KeyboardEvent("keydown", {
        key: name,
        bubbles: true,
        cancelable: true,
        ...options,
      }),
    );
  key(document, "k", { ctrlKey: true });
  assert.equal(document.activeElement, input);
  assert.equal(panel.hidden, true);
  input.value = "ОДНОСЕГМЕНТНУЮ";
  input.dispatchEvent(new window.Event("input"));
  await setTimeout(200);
  assert.deepEqual(requested, [
    new URL("docs/ru/search-index.json", site).href,
  ]);
  const hit = document.querySelector(".docs-search-results a");
  assert.equal(
    hit.href,
    new URL("docs/ru/turning/threading/#review", site).href,
  );
  assert.equal(panel.hidden, false);
  key(input, "ArrowDown");
  assert.equal(document.activeElement, hit);
  key(hit, "Escape");
  assert.equal(panel.hidden, true);
  assert.equal(document.activeElement, input);
  assert.equal(input.value, "ОДНОСЕГМЕНТНУЮ");
  key(document, "k", { metaKey: true });
  assert.equal(panel.hidden, false);
  document.querySelector(".docs-home-link").focus();
  assert.equal(panel.hidden, true);
  input.focus();
  assert.equal(panel.hidden, false);

  input.value = "несуществующееслово123";
  input.dispatchEvent(new window.Event("input"));
  await setTimeout(200);
  assert.equal(document.querySelector(".docs-search-results a"), null);
  assert.match(
    document.querySelector(".docs-search-status").textContent,
    /ничего не найдено/,
  );
  input.value = "";
  input.dispatchEvent(new window.Event("input"));
  assert.equal(panel.hidden, true);
  assert.equal(requested.length, 1);
});

test("English search matches text and links to the matching heading", async (t) => {
  const { window } = open(t, "docs/en/turning/threading/");
  const { document } = window;
  const requested = [];
  window.fetch = async (url) => {
    requested.push(String(url));
    return { ok: true, json: async () => searchIndexEn };
  };
  window.eval(read("docs.js"));
  await new Promise((resolve) =>
    document.addEventListener("DOMContentLoaded", resolve, { once: true }),
  );

  const input = document.getElementById("docs-query");
  input.value = "single-segment";
  input.dispatchEvent(new window.Event("input"));
  await setTimeout(200);
  assert.deepEqual(requested, [
    new URL("docs/en/search-index.json", site).href,
  ]);
  const hit = document.querySelector(".docs-search-results a");
  assert.equal(
    hit.href,
    new URL("docs/en/turning/threading/#review", site).href,
  );
  assert.match(
    document.querySelector(".docs-search-status").textContent,
    /Search results/,
  );
});

test("language switch keeps the current article anchor", async (t) => {
  for (const [path, target, anchor] of [
    ["docs/ru/cad/geometry/", "docs/en/cad/geometry/", "#example"],
    ["docs/en/turning/threading/", "docs/ru/turning/threading/", "#review"],
  ]) {
    const { window } = open(t, path, anchor);
    const { document } = window;
    window.eval(read("docs.js"));
    await new Promise((resolve) =>
      document.addEventListener("DOMContentLoaded", resolve, { once: true }),
    );
    const selector = document.querySelector(
      ".languages a[data-docs-article]:not([aria-current])",
    );
    assert.equal(
      new URL(selector.href).pathname,
      new URL(target, site).pathname,
    );
    assert.equal(new URL(selector.href).hash, anchor);
  }
});
