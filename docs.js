"use strict";

(() => {
  const root = document.documentElement;

  const normalize = (value) =>
    value.normalize("NFKC").toLowerCase().replaceAll("ё", "е");

  function search(articles, query) {
    const phrase = normalize(query.trim());
    const terms = [...new Set(phrase.match(/[\p{L}\p{N}]+/gu) ?? [])];
    if (!terms.length) return [];
    const found = [];
    for (const article of articles) {
      const title = normalize(article.title);
      const section = normalize(article.section);
      const passages = article.passages.map((passage) => ({
        ...passage,
        label: normalize(passage.heading),
        body: normalize(passage.text),
      }));
      if (
        !terms.every(
          (term) =>
            title.includes(term) ||
            section.includes(term) ||
            passages.some(
              ({ label, body }) => label.includes(term) || body.includes(term),
            ),
        )
      ) {
        continue;
      }
      let best = { rating: -1, passage: passages[0] };
      for (const passage of passages) {
        let rating = passage.label.includes(phrase) ? 10 : 0;
        if (passage.body.includes(phrase)) rating += 4;
        for (const term of terms) {
          if (passage.label.includes(term)) rating += 3;
          if (passage.body.includes(term)) rating += 1;
        }
        if (rating > best.rating) best = { rating, passage };
      }
      const rating = terms.reduce(
        (score, term) =>
          score +
          (title.includes(term) ? 8 : 0) +
          (section.includes(term) ? 2 : 0),
        Math.max(0, best.rating) + (title.includes(phrase) ? 20 : 0),
      );
      found.push({ article, passage: best.passage, rating });
    }
    return found.sort((a, b) => b.rating - a.rating);
  }

  function excerpt(passage, query) {
    if (!passage?.text) return "";
    const term = (normalize(query).match(/[\p{L}\p{N}]+/gu) ?? []).find(
      (word) => passage.body.includes(word),
    );
    const match = term ? passage.body.indexOf(term) : 0;
    const start = Math.max(0, match - 48);
    const end = Math.min(passage.text.length, start + 185);
    return (
      (start > 0 ? "…" : "") +
      passage.text.slice(start, end) +
      (end < passage.text.length ? "…" : "")
    );
  }

  function enableSearch() {
    const widget = document.getElementById("docs-search");
    if (!widget) return;
    const input = document.getElementById("docs-query");
    const panel = document.getElementById("docs-search-panel");
    const results = widget.querySelector(".docs-search-results");
    const status = widget.querySelector(".docs-search-status");
    const index = new URL(widget.dataset.index, document.baseURI);
    let request;
    let pending = 0;
    let updateTimer;
    let listedQuery;

    function load() {
      request ??= fetch(index)
        .then((response) => {
          if (!response.ok) throw new Error("Search index unavailable");
          return response.json();
        })
        .then((data) => data.articles)
        .catch((error) => {
          request = undefined;
          throw error;
        });
      return request;
    }

    function resultRow({ article, passage }, query) {
      const row = document.createElement("li");
      const link = document.createElement("a");
      const destination = new URL(article.path, index);
      if (passage?.id) destination.hash = passage.id;
      link.href = destination;
      const context = document.createElement("span");
      context.className = "docs-result-section";
      context.textContent = passage?.heading
        ? [article.section, passage.heading].join(" / ")
        : article.section;
      const title = document.createElement("strong");
      title.textContent = article.title;
      link.append(context, title);
      const snippet = excerpt(passage, query);
      if (snippet) {
        const summary = document.createElement("span");
        summary.className = "docs-result-excerpt";
        summary.textContent = snippet;
        link.append(summary);
      }
      row.append(link);
      return row;
    }

    async function update(query, sequence) {
      try {
        const hits = search(await load(), query);
        if (sequence !== pending) return;
        listedQuery = query;
        results.replaceChildren(...hits.map((hit) => resultRow(hit, query)));
        status.textContent = hits.length
          ? widget.dataset.results + " (" + hits.length + ")"
          : widget.dataset.empty;
      } catch {
        if (sequence === pending) status.textContent = widget.dataset.error;
      }
    }

    function collapse() {
      clearTimeout(updateTimer);
      ++pending;
      panel.hidden = true;
    }

    function schedule() {
      const query = input.value.trim();
      if (!query) {
        collapse();
        return;
      }
      panel.hidden = false;
      if (query === listedQuery) return;
      clearTimeout(updateTimer);
      const sequence = ++pending;
      listedQuery = undefined;
      results.replaceChildren();
      status.textContent = widget.dataset.loading;
      updateTimer = setTimeout(() => void update(query, sequence), 110);
    }

    function reopen() {
      if (panel.hidden) schedule();
    }

    widget.hidden = false;
    input.addEventListener("focus", reopen);
    input.addEventListener("click", reopen);
    input.addEventListener("input", (event) => {
      if (!event.isComposing) schedule();
    });
    input.addEventListener("compositionend", schedule);
    widget.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !widget.contains(event.relatedTarget))
        collapse();
    });
    document.addEventListener("pointerdown", (event) => {
      if (!panel.hidden && !widget.contains(event.target)) collapse();
    });
    widget.addEventListener("keydown", (event) => {
      if (panel.hidden || event.isComposing) return;
      if (event.key === "Escape") {
        event.preventDefault();
        input.focus();
        collapse();
        return;
      }
      const links = [...results.querySelectorAll("a")];
      if (!links.length) return;
      const position = links.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        links[Math.min(links.length - 1, position + 1)].focus();
      } else if (event.key === "ArrowUp" && position >= 0) {
        event.preventDefault();
        (links[position - 1] ?? input).focus();
      } else if (event.key === "Enter" && document.activeElement === input) {
        event.preventDefault();
        links[0].click();
      }
    });
    results.addEventListener("click", (event) => {
      if (event.target.closest("a")) collapse();
    });
    document.addEventListener("keydown", (event) => {
      if (
        !event.defaultPrevented &&
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        !event.isComposing &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        input.focus();
        input.select();
        reopen();
      }
    });
  }

  function keepLanguageAnchor() {
    if (!location.hash) return;
    for (const selector of document.querySelectorAll(
      ".languages a[data-docs-article]",
    )) {
      if (selector.getAttribute("aria-current") === "page") continue;
      selector.hash = location.hash;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    keepLanguageAnchor();
    window.addEventListener("hashchange", keepLanguageAnchor);
    const toggle = document.querySelector(".docs-tree-toggle");
    const tree = document.getElementById("docs-tree");
    if (toggle && tree) {
      root.classList.add("docs-ready");
      toggle.hidden = false;
      function revealCurrent() {
        const current = tree.querySelector('[aria-current="page"]');
        if (!current || !tree.clientHeight) return;
        const overflow =
          current.getBoundingClientRect().bottom -
          tree.getBoundingClientRect().bottom;
        if (overflow > 0) tree.scrollTop += overflow + 16;
      }
      function showTree(open) {
        tree.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        if (open) revealCurrent();
      }
      toggle.addEventListener("click", () =>
        showTree(!tree.classList.contains("is-open")),
      );
      document.addEventListener("keydown", (event) => {
        if (
          !event.defaultPrevented &&
          event.key === "Escape" &&
          tree.classList.contains("is-open")
        ) {
          showTree(false);
          if (tree.contains(document.activeElement)) toggle.focus();
        }
      });
      revealCurrent();
    }
    const toc = document.querySelector(".docs-toc details");
    if (toc) {
      if (
        typeof matchMedia === "function" &&
        matchMedia("(max-width: 680px)").matches
      ) {
        toc.open = false;
      }
      const links = [...toc.querySelectorAll("a")];
      function markHeading() {
        for (const link of links) {
          if (link.hash === location.hash) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        }
      }
      markHeading();
      window.addEventListener("hashchange", markHeading);
    }
    enableSearch();
  });
})();
