import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { setTimeout } from "node:timers/promises";
import { JSDOM } from "jsdom";

const root = new URL("../", import.meta.url);
const site = new URL("https://example.test/minicad-site/");
const read = (path) => fs.readFileSync(new URL(path, root), "utf8");
const searchIndex = JSON.parse(read("docs/ru/search-index.json"));
const navigation = JSON.parse(read("documentation/ru/navigation.json"));

function open(t, path) {
  const dom = new JSDOM(read(path + "index.html"), {
    url: new URL(path, site),
    runScripts: "outside-only",
  });
  t.after(() => dom.window.close());
  return dom;
}

test("manual indexes, language reservation and permanent article routes", (t) => {
  for (const path of ["docs/", "docs/ru/"]) {
    const { document } = open(t, path).window;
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
  const { document } = open(t, "docs/en/").window;
  assert.equal(document.documentElement.lang, "en");
  if (fs.existsSync(new URL("docs/en/search-index.json", root))) {
    assert.ok(document.querySelector(".docs-tree"));
  } else {
    assert.match(
      document.querySelector("main").textContent,
      /not available yet/,
    );
  }
  assert.equal(
    document.querySelector('.languages a[hreflang="ru"]').href,
    new URL("docs/ru/", site).href,
  );

  const articles = searchIndex.articles;
  assert.equal(new Set(articles.map(({ path }) => path)).size, articles.length);
  for (const [i, { path, title, passages }] of articles.entries()) {
    const dom = open(t, "docs/ru/" + path);
    const { document } = dom.window;
    assert.equal(document.querySelector("main h1").textContent, title);
    assert.equal(
      document.querySelector('.docs-tree a[aria-current="page"]').href,
      dom.window.location.href,
    );
    for (const { id } of passages) {
      if (id)
        assert.ok(document.getElementById(id), "missing passage anchor " + id);
    }
    for (const [selector, neighbor] of [
      [".docs-previous", articles[i - 1]],
      [".docs-next", articles[i + 1]],
    ]) {
      assert.equal(
        document.querySelector(selector)?.href,
        neighbor ? new URL("docs/ru/" + neighbor.path, site).href : undefined,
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
