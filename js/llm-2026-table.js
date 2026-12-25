(function () {
  "use strict";
  var root = document.getElementById("llm2026");
  if (!root) return;
  var src = root.getAttribute("data-src");
  var status = root.querySelector(".llm2026__status");
  var lang = root.getAttribute("data-lang") === "en" ? "en" : "ja";
  var T = {
    ja: {
      search: "モデル名・開発元で検索",
      providerLabel: "開発元で絞り込み",
      providerAll: "開発元: すべて",
      weightsLabel: "公開形態で絞り込み",
      weightsAll: "公開形態: すべて",
      open: "オープンウェイト",
      prop: "プロプライエタリ",
      openShort: "オープン",
      region: "2026年に出たLLMとベンチマークの一覧（横にスクロールできます）",
      failed: "表のデータを読み込めませんでした。下のCSVからご覧ください。",
      count: function (a, b) { return a + " / " + b + " 件"; },
      cols: { name: "モデル", provider: "開発元", release_date: "公開日", open_weights: "公開形態", params_b: "パラメータ数 (B)", arena_text: "LMArena テキスト" }
    },
    en: {
      search: "Search by model or provider",
      providerLabel: "Filter by provider",
      providerAll: "Provider: all",
      weightsLabel: "Filter by weights",
      weightsAll: "Weights: all",
      open: "Open weights",
      prop: "Proprietary",
      openShort: "Open",
      region: "LLMs released in 2026 and their benchmarks (scroll sideways to see more)",
      failed: "The table data could not be loaded. Please use the CSV linked below.",
      count: function (a, b) { return a + " / " + b + " models"; },
      cols: { name: "Model", provider: "Provider", release_date: "Release date", open_weights: "Weights", params_b: "Parameters (B)", arena_text: "LMArena Text" }
    }
  }[lang];

  var COLS = [
    { key: "name", label: T.cols.name, type: "text", sticky: true },
    { key: "provider", label: T.cols.provider, type: "text" },
    { key: "release_date", label: T.cols.release_date, type: "text" },
    { key: "open_weights", label: T.cols.open_weights, type: "weights" },
    { key: "params_b", label: T.cols.params_b, type: "num" },
    { key: "aa_progress_index", label: "AA Progress Index", type: "num" },
    { key: "aa_gpqa_diamond", label: "GPQA Diamond (AA) %", type: "num" },
    { key: "epoch_gpqa_diamond", label: "GPQA Diamond (Epoch) %", type: "num" },
    { key: "aa_hle", label: "HLE %", type: "num" },
    { key: "aa_hle_diamond", label: "HLE-Diamond %", type: "num" },
    { key: "aa_terminal_bench_4_1", label: "Terminal-Bench 4.1 %", type: "num" },
    { key: "aa_scicode", label: "SciCode %", type: "num" },
    { key: "epoch_otis_aime", label: "OTIS Mock AIME %", type: "num" },
    { key: "epoch_simpleqa_verified", label: "SimpleQA Verified %", type: "num" },
    { key: "arc_agi_2", label: "ARC-AGI-2 %", type: "num" },
    { key: "epoch_eci", label: "Epoch Capabilities Index", type: "num" },
    { key: "arena_text", label: T.cols.arena_text, type: "num" }
  ];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function fmt(v, col) {
    if (v == null || v === "") return "—";
    if (col.type === "weights") return v ? T.openShort : T.prop;
    if (col.type === "num") {
      var n = Number(v);
      if (col.key === "params_b") return String(Math.round(n * 100) / 100);
      return Number.isInteger(n) ? String(n) : n.toFixed(1);
    }
    return String(v);
  }

  fetch(src, { credentials: "same-origin" })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(init)
    .catch(function () {
      if (status) status.textContent = T.failed;
    });

  function init(data) {
    var keys = data.columns;
    var rows = data.models.map(function (arr) {
      var o = {};
      keys.forEach(function (k, i) { o[k] = arr[i]; });
      return o;
    });
    var state = { q: "", provider: "", weights: "", sortKey: "release_date", sortDir: 1 };

    var controls = el("div", "llm2026__controls");
    var search = el("input", "llm2026__search");
    search.type = "search";
    search.placeholder = T.search;
    search.setAttribute("aria-label", T.search);

    var provSel = el("select", "llm2026__select");
    provSel.setAttribute("aria-label", T.providerLabel);
    provSel.appendChild(new Option(T.providerAll, ""));
    var providers = [];
    rows.forEach(function (r) { if (providers.indexOf(r.provider) < 0) providers.push(r.provider); });
    providers.sort(function (a, b) { return a.localeCompare(b, "en"); });
    providers.forEach(function (p) {
      var n = rows.filter(function (r) { return r.provider === p; }).length;
      provSel.appendChild(new Option(p + " (" + n + ")", p));
    });

    var wSel = el("select", "llm2026__select");
    wSel.setAttribute("aria-label", T.weightsLabel);
    wSel.appendChild(new Option(T.weightsAll, ""));
    wSel.appendChild(new Option(T.open, "open"));
    wSel.appendChild(new Option(T.prop, "prop"));

    var count = el("span", "llm2026__count");
    count.setAttribute("aria-live", "polite");
    controls.appendChild(search);
    controls.appendChild(provSel);
    controls.appendChild(wSel);
    controls.appendChild(count);

    var wrap = el("div", "llm2026__scroll");
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", T.region);
    var table = el("table", "llm2026__table");
    var thead = el("thead");
    var hr = el("tr");
    var buttons = {};
    COLS.forEach(function (c) {
      var th = el("th", c.sticky ? "llm2026__sticky" : (c.type === "num" ? "llm2026__num" : ""));
      th.scope = "col";
      var b = el("button", "llm2026__sort", c.label);
      b.type = "button";
      b.setAttribute("data-key", c.key);
      th.appendChild(b);
      hr.appendChild(th);
      buttons[c.key] = { button: b, th: th, col: c };
    });
    thead.appendChild(hr);
    table.appendChild(thead);
    var tbody = el("tbody");
    table.appendChild(tbody);
    wrap.appendChild(table);

    function cmp(a, b, col) {
      var va = a[col.key], vb = b[col.key];
      var na = va == null || va === "", nb = vb == null || vb === "";
      if (na && nb) return 0;
      if (na) return 1; // missing values always last
      if (nb) return -1;
      var r;
      if (col.type === "num") r = Number(va) - Number(vb);
      else if (col.type === "weights") r = (va === vb) ? 0 : (va ? -1 : 1);
      else r = String(va).localeCompare(String(vb), "en", { sensitivity: "base", numeric: true });
      return r * state.sortDir;
    }

    function render() {
      var q = state.q.trim().toLowerCase();
      var list = rows.filter(function (r) {
        if (state.provider && r.provider !== state.provider) return false;
        if (state.weights === "open" && !r.open_weights) return false;
        if (state.weights === "prop" && r.open_weights) return false;
        if (q && (String(r.name).toLowerCase().indexOf(q) < 0 && String(r.provider).toLowerCase().indexOf(q) < 0)) return false;
        return true;
      });
      var col = COLS.filter(function (c) { return c.key === state.sortKey; })[0];
      list.sort(function (a, b) {
        var r = cmp(a, b, col);
        if (r !== 0) return r;
        return String(a.release_date).localeCompare(String(b.release_date)) || String(a.name).localeCompare(String(b.name));
      });
      tbody.textContent = "";
      var frag = document.createDocumentFragment();
      list.forEach(function (r) {
        var tr = el("tr");
        COLS.forEach(function (c) {
          var td = el(c.key === "name" ? "th" : "td", c.sticky ? "llm2026__sticky" : (c.type === "num" ? "llm2026__num" : ""));
          if (c.key === "name") td.scope = "row";
          var v = r[c.key];
          td.textContent = fmt(v, c);
          if (v == null || v === "") td.classList.add("llm2026__na");
          tr.appendChild(td);
        });
        frag.appendChild(tr);
      });
      tbody.appendChild(frag);
      count.textContent = T.count(list.length, rows.length);
      COLS.forEach(function (c) {
        var x = buttons[c.key];
        var active = c.key === state.sortKey;
        x.th.setAttribute("aria-sort", active ? (state.sortDir === 1 ? "ascending" : "descending") : "none");
        x.button.textContent = c.label + (active ? (state.sortDir === 1 ? " ▲" : " ▼") : "");
      });
    }

    Object.keys(buttons).forEach(function (k) {
      buttons[k].button.addEventListener("click", function () {
        if (state.sortKey === k) state.sortDir = -state.sortDir;
        else { state.sortKey = k; state.sortDir = buttons[k].col.type === "num" ? -1 : 1; }
        render();
      });
    });
    search.addEventListener("input", function () { state.q = search.value; render(); });
    provSel.addEventListener("change", function () { state.provider = provSel.value; render(); });
    wSel.addEventListener("change", function () { state.weights = wSel.value; render(); });

    root.textContent = "";
    root.appendChild(controls);
    root.appendChild(wrap);
    render();
  }
})();
