/**
 * theme.js — 自包含主题脚本（代理 A）
 * 功能：暗色模式切换 / 移动端导航 / 阅读进度条 / 文章目录（TOC）/ 图片懒加载 + 灯箱
 * 不依赖任何 CDN；GitHub Pages 白名单环境可用。
 */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- 1. 主题切换（localStorage 持久化，默认跟随系统） ---------- */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
  }

  function currentTheme() {
    var t = null;
    try { t = localStorage.getItem("theme"); } catch (e) {}
    if (t === "light" || t === "dark") return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  applyTheme(currentTheme());

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // 跟随系统（当用户未手动指定时）
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    function onSystemChange(e) {
      var stored = null;
      try { stored = localStorage.getItem("theme"); } catch (err) {}
      if (stored !== "light" && stored !== "dark") applyTheme(e.matches ? "dark" : "light");
    }
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
    else if (mq.addListener) mq.addListener(onSystemChange);
  }

  /* ---------- 2. 移动端导航（纯 class 切换） ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    });
    // 点击导航项后自动收起（窄屏）
    siteNav.addEventListener("click", function (ev) {
      if (ev.target && ev.target.tagName === "A" && window.matchMedia("(max-width: 1024px)").matches) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 3. 阅读进度条 ---------- */
  var progress = document.querySelector(".reading-progress");
  function setProgress() {
    if (!progress) return;
    var h = document.documentElement;
    var scrollTop = window.pageYOffset || h.scrollTop || 0;
    var height = h.scrollHeight - h.clientHeight;
    var ratio = height > 0 ? scrollTop / height : 0;
    if (ratio < 0) ratio = 0;
    if (ratio > 1) ratio = 1;
    progress.style.width = (ratio * 100).toFixed(2) + "%";
  }
  window.addEventListener("scroll", setProgress, { passive: true });
  window.addEventListener("resize", setProgress, { passive: true });
  setProgress();

  /* ---------- 4. 文章目录（TOC）：扫描 h2/h3，自动加 id，嵌套，滚动高亮 ---------- */
  function slugify(text, index, used) {
    // 中文 slug 去重：非 ASCII 字符退化为编号
    var base = text
      .toLowerCase()
      .replace(/[^\w\u4e00-\u9fa5]+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (!base) base = "sec";
    // 去掉中文，保留纯数字/字母前缀作为可读性；同时用编号兜底
    var ascii = base.replace(/[\u4e00-\u9fa5]/g, "");
    var id = ascii || ("sec-" + index);
    // 去重
    var candidate = id;
    var n = 1;
    while (used[candidate]) {
      candidate = id + "-" + n;
      n++;
    }
    used[candidate] = true;
    return candidate;
  }

  function buildTOC() {
    var contentEl = document.querySelector(".post-content");
    var tocRoot = document.querySelector("[data-toc-root]");
    if (!contentEl || !tocRoot) return;

    var headings = contentEl.querySelectorAll("h2, h3");
    if (headings.length === 0) {
      tocRoot.innerHTML = '<li class="toc-loading">本文暂无章节</li>';
      return;
    }

    var used = {};
    var items = [];
    headings.forEach(function (h, i) {
      var id = h.id || slugify(h.textContent.trim(), i, used);
      if (!h.id) h.id = id;
      items.push({
        id: id,
        level: h.tagName.toLowerCase() === "h3" ? 3 : 2,
        text: h.textContent.trim()
      });
    });

    // 渲染嵌套列表（h2 -> ol, h3 -> 子 ol）
    var html = '<ol class="toc-list">';
    var lastLevel = 0;
    items.forEach(function (it) {
      if (it.level === 2) {
        if (lastLevel === 3) html += "</ol>";
        lastLevel = 2;
        html += '<li class="toc-l2"><a href="#' + it.id + '">' + escapeHtml(it.text) + "</a>";
      } else {
        if (lastLevel === 2) html += "<ol>";
        lastLevel = 3;
        html += '<li class="toc-l3"><a href="#' + it.id + '">' + escapeHtml(it.text) + "</a></li>";
      }
    });
    if (lastLevel === 3) html += "</ol></li>";
    else html += "</li>";
    html += "</ol>";
    tocRoot.outerHTML = html;

    var panel = document.getElementById("post-toc");
    var navEl = document.querySelector(".toc-nav");
    var links = document.querySelectorAll(".toc-list a");
    var linkMap = {};
    links.forEach(function (a) {
      var id = (a.getAttribute("href") || "").replace(/^#/, "");
      linkMap[id] = a;
    });
    var ids = items.map(function (i) { return i.id; });

    /* ---------- 4.1 当前章节高亮（滚动跟随） ---------- */
    var current = null;
    var ticking = false;

    function ensureVisible(a) {
      if (!navEl) return;
      if (navEl.scrollHeight <= navEl.clientHeight + 4) return;
      var ar = a.getBoundingClientRect();
      var nr = navEl.getBoundingClientRect();
      if (ar.top < nr.top + 6) {
        navEl.scrollTop -= nr.top + 6 - ar.top;
      } else if (ar.bottom > nr.bottom - 6) {
        navEl.scrollTop += ar.bottom - (nr.bottom - 6);
      }
    }

    function highlight() {
      // 判定线：粘性页头 76px + 标题 scroll-margin-top 84px，留一点余量
      var line = 190;
      var active = ids[0];
      for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= line) active = ids[i];
        else break;
      }
      // 滚到底部时锁定最后一节，避免最后一节永远高亮不到
      var docH = document.documentElement.scrollHeight;
      if (window.innerHeight + (window.pageYOffset || 0) >= docH - 6) {
        active = ids[ids.length - 1];
      }
      if (active === current) return;
      if (current && linkMap[current]) {
        linkMap[current].classList.remove("is-current");
        linkMap[current].removeAttribute("aria-current");
      }
      var a = linkMap[active];
      if (a) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "true");
        ensureVisible(a);
      }
      current = active;
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        highlight();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    highlight();

    /* ---------- 4.2 收起 / 展开 ---------- */
    var toggles = document.querySelectorAll("[data-toc-toggle]");
    var narrow = window.matchMedia("(max-width: 960px)");

    function isNarrow() { return narrow.matches; }

    function syncAria() {
      var collapsed = document.body.classList.contains("toc-collapsed");
      toggles.forEach(function (b) {
        var open = isNarrow()
          ? document.body.classList.contains("toc-open")
          : !collapsed;
        b.setAttribute("aria-expanded", open ? "true" : "false");
        if (b.classList.contains("toc-collapse")) {
          b.setAttribute("aria-label", "收起目录");
          b.setAttribute("title", "收起目录");
        } else {
          b.setAttribute("aria-label", "展开目录");
          b.setAttribute("title", "展开目录");
        }
      });
    }

    // 记住上次状态（宽屏下默认展开）
    var saved = null;
    try { saved = localStorage.getItem("toc-collapsed"); } catch (e) {}
    if (saved === "1") document.body.classList.add("toc-collapsed");

    function toggle() {
      if (isNarrow()) {
        document.body.classList.toggle("toc-open");
      } else {
        var collapsed = document.body.classList.toggle("toc-collapsed");
        try { localStorage.setItem("toc-collapsed", collapsed ? "1" : "0"); } catch (e) {}
      }
      syncAria();
      if (!isNarrow()) highlight();
    }

    toggles.forEach(function (b) { b.addEventListener("click", toggle); });

    // 窄屏：点条目后自动收起浮层
    Array.prototype.forEach.call(links, function (a) {
      a.addEventListener("click", function () {
        if (isNarrow()) {
          document.body.classList.remove("toc-open");
          syncAria();
        }
      });
    });

    // 窄屏：点浮层外部 / 按 Esc 收起
    document.addEventListener("click", function (ev) {
      if (!isNarrow() || !document.body.classList.contains("toc-open")) return;
      var t = ev.target;
      if (t && (t.closest && (t.closest(".post-toc") || t.closest(".toc-fab")))) return;
      document.body.classList.remove("toc-open");
      syncAria();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && document.body.classList.contains("toc-open")) {
        document.body.classList.remove("toc-open");
        syncAria();
      }
    });

    // 断点切换时清理浮层状态
    function onBreak() {
      if (!isNarrow()) document.body.classList.remove("toc-open");
      syncAria();
      highlight();
    }
    if (narrow.addEventListener) narrow.addEventListener("change", onBreak);
    else if (narrow.addListener) narrow.addListener(onBreak);

    syncAria();
    if (panel) panel.removeAttribute("hidden");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- 5. 图片懒加载 + 灯箱 ---------- */
  function setupImages() {
    var imgs = document.querySelectorAll(".post-content img");
    imgs.forEach(function (img) {
      if (!img.getAttribute("loading")) img.setAttribute("loading", "lazy");
      // 灯箱
      img.style.cursor = "zoom-in";
      img.addEventListener("click", function () {
        openLightbox(img);
      });
    });
  }

  var lightbox = null;
  function openLightbox(img) {
    if (!lightbox) {
      lightbox = document.createElement("div");
      lightbox.className = "lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.setAttribute("aria-label", "图片预览");
      lightbox.innerHTML =
        '<button class="lightbox-close" aria-label="关闭">×</button>' +
        '<img alt="" />' +
        '<span class="lightbox-caption"></span>';
      document.body.appendChild(lightbox);
      lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
      });
    }
    var big = lightbox.querySelector("img");
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || "";
    var cap = lightbox.querySelector(".lightbox-caption");
    cap.textContent = img.alt || "";
    cap.style.display = img.alt ? "" : "none";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  /* ---------- 5b. 正文外链：target=_blank rel=noopener ---------- */
  function setupExternalLinks() {
    var content = document.querySelector(".post-content");
    if (!content) return;
    var host = location.hostname || "localhost";
    content.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var abs;
      try { abs = new URL(href, location.href); } catch (e) { return; }
      var isExternal = abs.protocol === "http:" || abs.protocol === "https:";
      if (!isExternal) return;
      var sameHost = abs.hostname === host;
      if (!sameHost) {
        a.setAttribute("target", "_blank");
        var rel = a.getAttribute("rel") || "";
        if (rel.indexOf("noopener") === -1) a.setAttribute("rel", (rel + " noopener").trim());
      }
    });
  }

  /* ---------- 5c. 代码块右上角「复制」按钮（clipboard API，失败静默） ---------- */
  function setupCodeCopy() {
    var pres = document.querySelectorAll(".post-content pre, pre:not(.pre-code-wrap > pre)");
    pres.forEach(function (pre) {
      if (pre.parentElement && pre.parentElement.classList.contains("pre-code-wrap")) return;
      // 包一层 relative 容器
      var wrap = document.createElement("div");
      wrap.className = "pre-code-wrap";
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      btn.setAttribute("aria-label", "复制代码");
      btn.textContent = "复制";
      pre.appendChild(btn);

      btn.addEventListener("click", function () {
        var code = pre.querySelector("code");
        var text = (code ? code.textContent : pre.textContent).replace(/\n$/, "");
        var done = function (ok) {
          btn.textContent = ok ? "已复制" : "复制";
          if (ok) {
            btn.classList.add("is-copied");
            setTimeout(function () {
              btn.classList.remove("is-copied");
              btn.textContent = "复制";
            }, 1500);
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
        } else {
          // 兜底：execCommand（失败静默）
          try {
            var ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            var ok = document.execCommand("copy");
            document.body.removeChild(ta);
            done(ok);
          } catch (e) { done(false); }
        }
      });
    });
  }

  /* ---------- 5d. 回到顶部按钮（代理 G1）：滚动 > 600px 淡入，点击平滑滚回顶部 ---------- */
  function setupBackToTop() {
    var btn = document.getElementById("back-to-top");
    if (!btn) return;
    var THRESHOLD = 600;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      if (y > THRESHOLD) {
        btn.removeAttribute("hidden");
        btn.classList.add("is-visible");
      } else {
        btn.classList.remove("is-visible");
        // 淡出完成后移除 hidden，保证键盘/AT 不聚焦不可见按钮；
        // 这里等 transitionend 或直接延迟移除，避免闪烁
        setTimeout(function () {
          if (!(window.scrollY > THRESHOLD)) btn.setAttribute("hidden", "");
        }, 220);
      }
    }

    var queued = false;
    function onScroll() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(function () {
        queued = false;
        update();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    update();
  }

  /* ---------- 5e. 全局快捷搜索浮层（Ctrl+K / Cmd+K / /） ---------- */
  function setupQuickSearch() {
    var INDEX_URL = "/assets/data/site-index.json";
    var modal = null;
    var input = null;
    var listEl = null;
    var footLink = null;
    var statusEl = null;
    var posts = null;
    var seriesMap = {};
    var loading = false;
    var activeIdx = -1;
    var currentItems = [];

    function stripTitlePrefix(t) {
      var s = String(t || "");
      if (s.indexOf("[") === 0 && s.indexOf("]") !== -1) {
        s = s.slice(s.lastIndexOf("]") + 1);
      }
      return s.trim();
    }

    function escapeRegExp(s) {
      return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function safeHighlight(text, terms) {
      var src = String(text || "");
      if (!src || !terms.length) return escapeHtml(src);
      var re;
      try {
        re = new RegExp(terms.map(escapeRegExp).join("|"), "gi");
      } catch (e) {
        return escapeHtml(src);
      }
      var out = "";
      var last = 0;
      var m;
      while ((m = re.exec(src)) !== null) {
        if (m[0].length === 0) { re.lastIndex++; continue; }
        if (m.index > last) out += escapeHtml(src.slice(last, m.index));
        out += "<mark>" + escapeHtml(m[0]) + "</mark>";
        last = m.index + m[0].length;
      }
      if (last < src.length) out += escapeHtml(src.slice(last));
      return out;
    }

    function ensureModal() {
      if (modal) return;
      modal = document.createElement("div");
      modal.className = "qs-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "快捷搜索");
      modal.hidden = true;
      modal.innerHTML =
        '<div class="qs-dialog" role="document">' +
          '<div class="qs-head">' +
            '<svg class="qs-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">' +
              '<circle cx="10.5" cy="10.5" r="7" fill="none" stroke="currentColor" stroke-width="2"/>' +
              '<path d="M16 16l5 5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>' +
            '</svg>' +
            '<input class="qs-input" type="search" autocomplete="off" spellcheck="false" placeholder="搜索标题、关键词、标签、专题或摘要…" aria-label="快捷搜索输入框" />' +
            '<button class="qs-close" type="button" aria-label="关闭搜索">Esc</button>' +
          '</div>' +
          '<div class="qs-status" hidden></div>' +
          '<div class="qs-results" role="listbox"></div>' +
          '<div class="qs-foot">' +
            '<span class="qs-keys"><kbd>↑</kbd><kbd>↓</kbd> 选择 · <kbd>Enter</kbd> 打开 · <kbd>Esc</kbd> 关闭</span>' +
            '<a class="qs-full-link" href="/search/">进入全文搜索 →</a>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      input = modal.querySelector(".qs-input");
      listEl = modal.querySelector(".qs-results");
      statusEl = modal.querySelector(".qs-status");
      footLink = modal.querySelector(".qs-full-link");

      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeModal();
      });
      modal.querySelector(".qs-close").addEventListener("click", closeModal);
      input.addEventListener("input", renderResults);
      input.addEventListener("keydown", onInputKeydown);
    }

    function loadData() {
      if (posts || loading) return;
      loading = true;
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = "正在加载索引…";
      }
      var xhr = new XMLHttpRequest();
      xhr.open("GET", INDEX_URL, true);
      xhr.responseType = "json";
      xhr.onload = function () {
        loading = false;
        if (xhr.status >= 200 && xhr.status < 300 && xhr.response) {
          var data = xhr.response;
          (data.series || []).forEach(function (s) {
            seriesMap[s.slug] = s.name;
          });
          posts = (data.posts || []).map(function (p) {
            var cleanTitle = stripTitlePrefix(p.title);
            var sName = p.series ? (seriesMap[p.series] || p.series) : "";
            return {
              url: p.url || "/",
              title: cleanTitle,
              date: p.date || "",
              type: p.type || "",
              series: sName,
              summary: p.summary || "",
              hayTitle: cleanTitle.toLowerCase(),
              hayKw: (p.keywords || []).join(" ").toLowerCase(),
              hayTag: (p.tags || []).join(" ").toLowerCase(),
              haySeries: (sName + " " + (p.series || "")).toLowerCase(),
              haySum: (p.summary || "").toLowerCase()
            };
          });
          if (statusEl) statusEl.hidden = true;
          renderResults();
        } else if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = "索引加载失败，请点击下方进入全文搜索。";
        }
      };
      xhr.onerror = function () {
        loading = false;
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = "网络错误，无法加载索引。";
        }
      };
      xhr.send();
    }

    function renderResults() {
      if (!listEl || !input) return;
      var q = input.value.trim();
      if (footLink) {
        footLink.href = q ? ("/search/?q=" + encodeURIComponent(q)) : "/search/";
      }
      if (!posts) return;

      var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      var ranked = [];
      if (!terms.length) {
        ranked = posts.slice(0, 8).map(function (p) { return { post: p, score: 0 }; });
      } else {
        for (var i = 0; i < posts.length; i++) {
          var p = posts[i];
          var total = 0;
          var ok = true;
          for (var j = 0; j < terms.length; j++) {
            var t = terms[j];
            var pts = 0;
            if (p.hayTitle.indexOf(t) !== -1) pts += 100;
            if (p.hayKw.indexOf(t) !== -1) pts += 50;
            if (p.hayTag.indexOf(t) !== -1) pts += 30;
            if (p.haySeries.indexOf(t) !== -1) pts += 25;
            if (p.haySum.indexOf(t) !== -1) pts += 12;
            if (pts === 0) { ok = false; break; }
            total += pts;
          }
          if (ok) ranked.push({ post: p, score: total });
        }
        ranked.sort(function (a, b) { return b.score - a.score; });
        ranked = ranked.slice(0, 8);
      }

      currentItems = ranked;
      activeIdx = ranked.length ? 0 : -1;

      if (!ranked.length) {
        listEl.innerHTML = '<div class="qs-empty">未找到匹配结果，按 Enter 或点击下方链接进入全文搜索。</div>';
        return;
      }

      var hlTerms = terms.slice().sort(function (a, b) { return b.length - a.length; });
      listEl.innerHTML = ranked.map(function (item, idx) {
        var p = item.post;
        var metaParts = [];
        if (p.type) metaParts.push('<span class="qs-badge">' + escapeHtml(p.type) + '</span>');
        if (p.series) metaParts.push('<span class="qs-series">' + escapeHtml(p.series) + '</span>');
        if (p.date) metaParts.push('<span class="qs-date">' + escapeHtml(p.date) + '</span>');
        return (
          '<a class="qs-item' + (idx === 0 ? " is-active" : "") + '" href="' + escapeHtml(p.url) + '" role="option" data-idx="' + idx + '">' +
            '<div class="qs-item-title">' + safeHighlight(p.title, hlTerms) + '</div>' +
            (metaParts.length ? '<div class="qs-item-meta">' + metaParts.join("") + '</div>' : "") +
          '</a>'
        );
      }).join("");

      listEl.querySelectorAll(".qs-item").forEach(function (el) {
        el.addEventListener("mouseenter", function () {
          setActive(parseInt(el.getAttribute("data-idx"), 10));
        });
      });
    }

    function setActive(idx) {
      if (!listEl) return;
      var items = listEl.querySelectorAll(".qs-item");
      if (!items.length) { activeIdx = -1; return; }
      activeIdx = Math.max(0, Math.min(idx, items.length - 1));
      items.forEach(function (el, i) {
        el.classList.toggle("is-active", i === activeIdx);
      });
      if (items[activeIdx]) items[activeIdx].scrollIntoView({ block: "nearest" });
    }

    function onInputKeydown(ev) {
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        setActive(activeIdx + 1);
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        setActive(activeIdx - 1);
      } else if (ev.key === "Enter") {
        ev.preventDefault();
        if (activeIdx >= 0 && currentItems[activeIdx]) {
          window.location.href = currentItems[activeIdx].post.url;
        } else if (footLink) {
          window.location.href = footLink.href;
        }
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        closeModal();
      }
    }

    function openModal() {
      ensureModal();
      modal.hidden = false;
      modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
      loadData();
      setTimeout(function () {
        if (input) { input.focus(); input.select(); }
      }, 10);
    }

    function closeModal() {
      if (!modal || modal.hidden) return;
      modal.classList.remove("is-open");
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    function isEditableTarget(el) {
      if (!el) return false;
      var tag = (el.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return true;
      if (el.isContentEditable) return true;
      return false;
    }

    document.addEventListener("keydown", function (ev) {
      var isCmdK = (ev.ctrlKey || ev.metaKey) && (ev.key === "k" || ev.key === "K");
      if (isCmdK) {
        ev.preventDefault();
        if (modal && !modal.hidden) closeModal();
        else openModal();
        return;
      }
      if (ev.key === "/" && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        if (isEditableTarget(ev.target)) return;
        // 若已在站内搜索页，直接聚焦主搜索框
        var pageInput = document.getElementById("search-input");
        if (pageInput) {
          ev.preventDefault();
          pageInput.focus();
          return;
        }
        ev.preventDefault();
        openModal();
        return;
      }
      if (ev.key === "Escape" && modal && !modal.hidden) {
        closeModal();
      }
    });

    // 点击顶部搜索按钮打开快捷浮层（保留 ctrl/cmd 新标签页打开 /search/）
    document.querySelectorAll("[data-quick-search-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        // 在 /search/ 页直接聚焦主搜索框
        var pageInput = document.getElementById("search-input");
        if (pageInput) {
          ev.preventDefault();
          pageInput.focus();
          return;
        }
        ev.preventDefault();
        openModal();
      });
    });
  }

  /* ---------- 启动 ---------- */
  function init() {
    buildTOC();
    setupImages();
    setupExternalLinks();
    setupCodeCopy();
    setupBackToTop();
    setupQuickSearch();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
