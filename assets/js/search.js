/**
 * 站内搜索（升级版：全文语料按需加载 + 年份/专题筛选 + 安全单遍高亮）
 * 数据源：
 *   1) /assets/data/site-index.json（首屏秒开）
 *   2) /assets/data/search-corpus.json（后台异步加载全文，最多 20000 字/篇）
 * 纯 vanilla JS，无第三方依赖。
 */
(function () {
  'use strict';

  var INDEX_URL = '/assets/data/site-index.json';
  var CORPUS_URL = '/assets/data/search-corpus.json';

  var state = {
    posts: [],
    tags: [],
    tagByName: {},
    seriesList: [],
    seriesBySlug: {},
    typeSet: {},
    catSet: {},
    yearSet: {},
    seriesCount: {},
    tagCount: {},

    // 当前查询
    rawQuery: '',
    groups: [],          // 空格分隔的词组（组间 AND）
    highlightTokens: [], // 用于 <mark> 的去重词表（按长度降序）
    activeCat: null,
    activeType: null,
    activeYear: null,
    activeSeries: null,
    activeTags: [],

    // 渲染与加载状态
    results: [],
    activeIndex: -1,
    loading: false,
    corpusReady: false
  };

  /* ---------------- 工具 ---------------- */

  function $(sel) { return document.querySelector(sel); }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      var ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  }

  /* 展示层标题：剥掉开头的 [类型] 前缀（与 _includes/post-title.html 同规则） */
  function stripPrefix(title) {
    var s = String(title || '');
    if (s.indexOf('[') === 0 && s.indexOf(']') !== -1) {
      var i = s.lastIndexOf(']');
      s = s.slice(i + 1);
    }
    return s.trim();
  }

  /**
   * 词法切分（修 Bug 1 & Bug 2）：
   * - 西文/数字词使用贪婪匹配，保留 VO2、VO₂、CMA-ES、SUNDIAL、222nm 等完整词；
   * - 空白分隔的各查询项作为独立 group（组间 AND）；
   * - 长中文词（>= 3 字）保留完整词并附带 2-gram，评分时整词命中有高加分，
   *   未整词命中但 2-gram 覆盖率达标（>= 50%）也可召回，不再强求整串+全部 2-gram 同时命中。
   */
  function tokenize(input) {
    var text = String(input || '').toLowerCase().trim();
    if (!text) return [];
    var parts = text.split(/\s+/);
    var out = {};
    var latRe = /[a-z0-9][a-z0-9\u00b2\u00b3\u2080-\u2089_-]*/g;
    var cjkRe = /[\u4e00-\u9fff\u3400-\u4dbf]+/g;

    parts.forEach(function (part) {
      var m;
      latRe.lastIndex = 0;
      while ((m = latRe.exec(part)) !== null) {
        var w = m[0].replace(/^[-_]+|[-_]+$/g, '');
        if (w) out[w] = true;
      }
      cjkRe.lastIndex = 0;
      while ((m = cjkRe.exec(part)) !== null) {
        var s = m[0];
        out[s] = true;
        if (s.length > 2) {
          for (var i = 0; i + 2 <= s.length; i++) out[s.slice(i, i + 2)] = true;
        }
      }
    });
    return Object.keys(out).sort(function (a, b) { return b.length - a.length; });
  }

  function parseQuery(input) {
    var text = String(input || '').toLowerCase().trim();
    if (!text) return { groups: [], highlightTokens: [] };

    var rawParts = text.split(/\s+/).filter(Boolean);
    var groups = [];
    var hlMap = {};
    var latRe = /[a-z0-9][a-z0-9\u00b2\u00b3\u2080-\u2089_-]*/g;
    var cjkRe = /[\u4e00-\u9fff\u3400-\u4dbf]+/g;

    rawParts.forEach(function (part) {
      var atoms = [];
      var m;
      latRe.lastIndex = 0;
      while ((m = latRe.exec(part)) !== null) {
        var w = m[0].replace(/^[-_]+|[-_]+$/g, '');
        if (!w) continue;
        atoms.push({ raw: w, isCjkLong: false, grams: [] });
        hlMap[w] = true;
      }
      cjkRe.lastIndex = 0;
      while ((m = cjkRe.exec(part)) !== null) {
        var s = m[0];
        var grams = [];
        if (s.length > 2) {
          for (var i = 0; i + 2 <= s.length; i++) {
            var g = s.slice(i, i + 2);
            if (grams.indexOf(g) === -1) grams.push(g);
            hlMap[g] = true;
          }
        }
        atoms.push({ raw: s, isCjkLong: s.length > 2, grams: grams });
        hlMap[s] = true;
      }
      if (!atoms.length) {
        atoms.push({ raw: part, isCjkLong: false, grams: [] });
        hlMap[part] = true;
      }
      // 一个空格分隔词可能同时含西文和中文（如 VO2薄膜），拆成 AND 原子
      atoms.forEach(function (a) { groups.push(a); });
    });

    var highlightTokens = Object.keys(hlMap).sort(function (a, b) {
      return b.length - a.length;
    });
    return { groups: groups, highlightTokens: highlightTokens };
  }

  function normalizePost(p) {
    var title = stripPrefix(p.title || '');
    var kw = (p.keywords || []).join(' ');
    var tags = (p.tags || []).join(' ');
    var summary = p.summary || '';
    var text = p.text || '';
    var year = p.year || (p.date ? String(p.date).slice(0, 4) : '');
    var series = p.series || '';
    return {
      title: title,
      kw: kw,
      tags: tags,
      summary: summary,
      text: text,
      fullText: text,
      year: year,
      series: series,
      raw: p,
      hay: {
        title: title.toLowerCase(),
        kw: kw.toLowerCase(),
        tags: tags.toLowerCase(),
        summary: summary.toLowerCase(),
        body: text.toLowerCase()
      }
    };
  }

  function updatePostBody(norm, fullBody) {
    if (!fullBody) return;
    norm.fullText = fullBody;
    norm.hay.body = fullBody.toLowerCase();
  }

  /* ---------------- 评分 ---------------- */

  var W_TITLE = 100, W_KW = 50, W_TAG = 30, W_SUM = 12, W_BODY = 4;

  function scoreExact(hay, tok) {
    var pts = 0;
    if (hay.title.indexOf(tok) !== -1) pts += W_TITLE;
    if (hay.kw.indexOf(tok) !== -1) pts += W_KW;
    if (hay.tags.indexOf(tok) !== -1) pts += W_TAG;
    if (hay.summary.indexOf(tok) !== -1) pts += W_SUM;
    if (hay.body.indexOf(tok) !== -1) pts += W_BODY;
    return pts;
  }

  /**
   * 组间 AND，组内长中文词支持「整词高权重 + 2-gram 覆盖率召回」。
   */
  function scorePost(norm, groups) {
    if (!groups.length) return 0;
    var hay = norm.hay;
    var total = 0;

    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      var exactPts = scoreExact(hay, g.raw);

      if (!g.isCjkLong) {
        if (exactPts === 0) return 0;
        total += exactPts;
        continue;
      }

      // 长中文词（>= 3 字）
      if (exactPts > 0) {
        // 整词命中给足加成（+40% 奖励）
        total += exactPts * 1.4;
        continue;
      }

      // 未整词命中 → 2-gram 覆盖率召回（>= 0.5 放行）
      var hitCount = 0;
      var gramPts = 0;
      for (var j = 0; j < g.grams.length; j++) {
        var gp = scoreExact(hay, g.grams[j]);
        if (gp > 0) {
          hitCount++;
          gramPts += gp;
        }
      }
      var coverage = g.grams.length ? (hitCount / g.grams.length) : 0;
      if (coverage < 0.5) return 0;
      total += (gramPts / g.grams.length) * coverage;
    }
    return total;
  }

  /* ---------------- 窗口截取与安全单遍高亮 ---------------- */

  function findFirstHit(lowerText, tokens) {
    var best = -1;
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (!tok) continue;
      var idx = lowerText.indexOf(tok);
      if (idx !== -1 && (best === -1 || idx < best)) best = idx;
    }
    return best;
  }

  /**
   * 优先定位正文命中的上下文窗口：
   * - 如果查询词命中了 summary，优先用 summary；
   * - 否则若命中了正文（fullText/text），从正文里截取命中点前后约 160 字窗口。
   */
  function hitWindow(norm, groups, highlightTokens) {
    var sumSrc = norm.summary || '';
    var sumLow = norm.hay.summary;
    var bodySrc = norm.fullText || norm.text || '';
    var bodyLow = norm.hay.body;

    // 优先检查完整查询词组是否命中 summary vs body
    var exactTerms = groups.map(function (g) { return g.raw; });
    var sumExactIdx = findFirstHit(sumLow, exactTerms);
    var bodyExactIdx = findFirstHit(bodyLow, exactTerms);

    var useBody = false;
    var hitIdx = -1;
    if (sumExactIdx !== -1) {
      useBody = false;
      hitIdx = sumExactIdx;
    } else if (bodyExactIdx !== -1) {
      useBody = true;
      hitIdx = bodyExactIdx;
    } else {
      var sumAnyIdx = findFirstHit(sumLow, highlightTokens);
      var bodyAnyIdx = findFirstHit(bodyLow, highlightTokens);
      if (sumAnyIdx !== -1) {
        useBody = false;
        hitIdx = sumAnyIdx;
      } else if (bodyAnyIdx !== -1) {
        useBody = true;
        hitIdx = bodyAnyIdx;
      } else {
        useBody = sumSrc.length < 20;
        hitIdx = 0;
      }
    }

    var src = useBody ? bodySrc : sumSrc;
    var winRadiusBefore = 55;
    var winLen = 165;
    var winStart = hitIdx > winRadiusBefore ? (hitIdx - winRadiusBefore) : 0;
    var winEnd = Math.min(src.length, winStart + winLen);
    var slice = src.slice(winStart, winEnd);
    return {
      text: slice,
      wasTrimmedHead: winStart > 0,
      wasTrimmedTail: winEnd < src.length,
      fromBody: useBody
    };
  }

  /**
   * 安全单遍高亮：把全部 token 合并为一个正则，按原始纯文本分段转义后包裹 <mark>，
   * 绝不会二次替换破坏已有 <mark> HTML 标签。
   */
  function highlightText(plainText, tokens) {
    var src = String(plainText == null ? '' : plainText);
    if (!src || !tokens || !tokens.length) return escapeHtml(src);

    var valid = [];
    var seen = {};
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (!t || seen[t]) continue;
      seen[t] = true;
      valid.push(t);
    }
    valid.sort(function (a, b) { return b.length - a.length; });
    if (!valid.length) return escapeHtml(src);

    var re;
    try {
      re = new RegExp(valid.map(escapeRegExp).join('|'), 'gi');
    } catch (e) {
      return escapeHtml(src);
    }

    var out = '';
    var last = 0;
    var m;
    while ((m = re.exec(src)) !== null) {
      if (m[0].length === 0) {
        re.lastIndex++;
        continue;
      }
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      out += '<mark>' + escapeHtml(m[0]) + '</mark>';
      last = m.index + m[0].length;
    }
    if (last < src.length) out += escapeHtml(src.slice(last));
    return out;
  }

  function highlightWindow(norm, highlightTokens, win) {
    var titleHtml = highlightText(norm.title, highlightTokens);
    var bodyHtml = (win.wasTrimmedHead ? '… ' : '') +
      highlightText(win.text, highlightTokens) +
      (win.wasTrimmedTail ? ' …' : '');
    return { titleHtml: titleHtml, bodyHtml: bodyHtml };
  }

  /* ---------------- 索引与全文语料加载 ---------------- */

  function loadIndex() {
    state.loading = true;
    var xhr = new XMLHttpRequest();
    xhr.open('GET', INDEX_URL, true);
    xhr.responseType = 'json';
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300 && xhr.response) {
        applyIndex(xhr.response);
        loadCorpus();
      } else {
        showFatal('索引加载失败（' + xhr.status + '），请刷新重试。');
      }
      state.loading = false;
    };
    xhr.onerror = function () {
      state.loading = false;
      showFatal('索引加载失败，请刷新重试。');
    };
    xhr.send();
  }

  function loadCorpus() {
    if (state.corpusReady) return;
    var xhr = new XMLHttpRequest();
    xhr.open('GET', CORPUS_URL, true);
    xhr.responseType = 'json';
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300 && xhr.response) {
        var corpus = xhr.response;
        state.posts.forEach(function (n) {
          var id = n.raw && n.raw.id;
          if (id && corpus[id]) updatePostBody(n, corpus[id]);
        });
        state.corpusReady = true;
        // 如果当前已有查询词，无缝刷新为全文命中结果
        if (state.rawQuery.trim()) rerender(false);
      }
    };
    xhr.send();
  }

  function applyIndex(data) {
    state.posts = (data.posts || []).map(normalizePost);

    // 专题元数据
    state.seriesList = data.series || [];
    state.seriesBySlug = {};
    state.seriesCount = {};
    state.seriesList.forEach(function (s) {
      state.seriesBySlug[s.slug] = s;
      state.seriesCount[s.slug] = 0;
    });

    // 标签元数据 + 统计
    state.tags = data.tags || [];
    state.tagCount = {};
    state.tagByName = {};
    state.typeSet = {};
    state.catSet = {};
    state.yearSet = {};
    state.tags.forEach(function (t) {
      state.tagByName[t.name] = t;
      state.tagCount[t.name] = 0;
    });
    state.posts.forEach(function (n) {
      (n.raw.tags || []).forEach(function (tn) {
        state.tagCount[tn] = (state.tagCount[tn] || 0) + 1;
      });
      if (n.raw.type) state.typeSet[n.raw.type] = true;
      if (n.raw.cat) state.catSet[n.raw.cat] = true;
      if (n.year) state.yearSet[n.year] = true;
      if (n.series) {
        state.seriesCount[n.series] = (state.seriesCount[n.series] || 0) + 1;
      }
    });

    // 解析 URL 深链：?q=&tag=&year=&series=
    var params = new URLSearchParams(location.search);
    var q = params.get('q');
    var tag = params.get('tag');
    var year = params.get('year');
    var series = params.get('series');
    if (tag) {
      tag.split(',').forEach(function (rawTag) {
        var trimmed = rawTag.trim();
        if (!trimmed) return;
        var match = state.tagByName[trimmed] ? trimmed : null;
        if (!match) {
          for (var k in state.tagByName) {
            if (state.tagByName[k].slug === trimmed) { match = k; break; }
          }
        }
        if (match && state.activeTags.indexOf(match) === -1) state.activeTags.push(match);
      });
    }
    if (year && state.yearSet[year]) state.activeYear = year;
    if (series && (state.seriesBySlug[series] || state.seriesCount[series])) state.activeSeries = series;
    if (q != null) {
      state.rawQuery = q;
      var inp = $('#search-input');
      var clearBtn = $('#search-clear');
      if (inp) inp.value = q;
      if (clearBtn) clearBtn.hidden = !q.length;
    }

    buildFilters();
    buildIdleState();
    rerender(false);
  }

  function showFatal(msg) {
    var meta = $('#search-meta');
    if (!meta) return;
    meta.hidden = false;
    meta.textContent = msg;
  }

  /* ---------------- 过滤区 ---------------- */

  function buildFilters() {
    buildFilterRow('cat', Object.keys(state.catSet).sort(), function (val) { return val; });
    buildFilterRow('type', Object.keys(state.typeSet).sort(), function (val) { return val; });
    buildFilterRow('year', Object.keys(state.yearSet).sort().reverse(), function (val) { return val; });
    buildSeriesChips();
    buildTagChips();
    syncChips('cat');
    syncChips('type');
    syncChips('year');
    syncChips('series');
    syncTagChips();
  }

  function buildFilterRow(kind, values, labelFn) {
    var row = document.querySelector('.filter-row[data-filter="' + kind + '"]');
    if (!row) return;
    var box = row.querySelector('.filter-opts');
    box.innerHTML = '';

    var all = mkChip('全部', function () { clearKind(kind); rerender(false); syncUrl(); });
    all.dataset.value = '';
    box.appendChild(all);

    values.forEach(function (v) {
      var chip = mkChip(labelFn(v), function () {
        singleSelect(kind, v);
        rerender(false);
        syncUrl();
      });
      chip.dataset.value = String(v);
      box.appendChild(chip);
    });
  }

  function buildSeriesChips() {
    var row = document.querySelector('.filter-row[data-filter="series"]');
    if (!row) return;
    var box = row.querySelector('.filter-opts');
    box.innerHTML = '';

    var all = mkChip('全部', function () { clearKind('series'); rerender(false); syncUrl(); });
    all.dataset.value = '';
    box.appendChild(all);

    var slugs = state.seriesList.length
      ? state.seriesList.map(function (s) { return s.slug; })
      : Object.keys(state.seriesCount).sort();

    slugs.forEach(function (slug) {
      var cnt = state.seriesCount[slug] || 0;
      if (!cnt && !state.seriesBySlug[slug]) return;
      var meta = state.seriesBySlug[slug];
      var label = (meta ? meta.name : slug) + (cnt ? ' ' + cnt : '');
      var chip = mkChip(label, function () {
        singleSelect('series', slug);
        rerender(false);
        syncUrl();
      });
      chip.dataset.value = slug;
      if (meta && meta.color) chip.style.setProperty('--tag-color', meta.color);
      box.appendChild(chip);
    });
  }

  function buildTagChips() {
    var row = document.querySelector('.filter-row[data-filter="tag"]');
    if (!row) return;
    var box = row.querySelector('.filter-opts');
    box.innerHTML = '';

    var all = mkChip('全部', function () {
      state.activeTags = [];
      syncTagChips();
      rerender(false);
      syncUrl();
    });
    all.dataset.value = '';
    box.appendChild(all);

    var names = Object.keys(state.tagCount).sort(function (a, b) {
      return state.tagCount[b] - state.tagCount[a];
    });
    names.forEach(function (n) {
      var meta = state.tagByName[n];
      var chip = mkChip(n + ' ' + state.tagCount[n], function () {
        toggleTag(n);
        rerender(false);
        syncUrl();
      });
      chip.dataset.value = n;
      if (meta && meta.color) chip.style.setProperty('--tag-color', meta.color);
      box.appendChild(chip);
    });
  }

  function mkChip(label, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'fchip';
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }

  function singleSelect(kind, value) {
    if (kind === 'cat') state.activeCat = (state.activeCat === value ? null : value);
    if (kind === 'type') state.activeType = (state.activeType === value ? null : value);
    if (kind === 'year') state.activeYear = (state.activeYear === value ? null : value);
    if (kind === 'series') state.activeSeries = (state.activeSeries === value ? null : value);
    syncChips(kind);
  }

  function clearKind(kind) {
    if (kind === 'cat') state.activeCat = null;
    if (kind === 'type') state.activeType = null;
    if (kind === 'year') state.activeYear = null;
    if (kind === 'series') state.activeSeries = null;
    if (kind === 'tag') state.activeTags = [];
    syncChips(kind);
  }

  function toggleTag(name) {
    var i = state.activeTags.indexOf(name);
    if (i === -1) state.activeTags.push(name);
    else state.activeTags.splice(i, 1);
    syncTagChips();
  }

  function syncChips(kind) {
    var row = document.querySelector('.filter-row[data-filter="' + kind + '"]');
    if (!row) return;
    var activeVal = null;
    if (kind === 'cat') activeVal = state.activeCat;
    else if (kind === 'type') activeVal = state.activeType;
    else if (kind === 'year') activeVal = state.activeYear;
    else if (kind === 'series') activeVal = state.activeSeries;

    row.querySelectorAll('.fchip').forEach(function (chip) {
      var v = chip.dataset.value || '';
      if (v === '') {
        chip.classList.toggle('is-on', kind === 'tag' ? state.activeTags.length === 0 : !activeVal);
      } else if (kind === 'tag') {
        chip.classList.toggle('is-on', state.activeTags.indexOf(v) !== -1);
      } else {
        chip.classList.toggle('is-on', activeVal === v);
      }
    });
  }

  function syncTagChips() { syncChips('tag'); }

  /* ---------------- 空态 ---------------- */

  function buildIdleState() {
    var recent = $('#idle-recent');
    if (recent) {
      recent.innerHTML = '';
      state.posts.slice(0, 6).forEach(function (p) {
        var raw = p.raw;
        var el = document.createElement('a');
        el.href = raw.url || '/';
        el.className = 'idle-recent-item';
        var badge = raw.type ? '<span class="sr-badge">' + escapeHtml(raw.type) + '</span>' : '';
        el.innerHTML = badge +
          '<span class="ir-title">' + escapeHtml(stripPrefix(raw.title || '')) + '</span>' +
          '<time class="ir-date">' + escapeHtml(raw.date || '') + '</time>';
        recent.appendChild(el);
      });
    }

    var hot = $('#idle-hot-tags');
    if (hot) {
      hot.innerHTML = '';
      var top = state.tags.slice().sort(function (a, b) {
        return (state.tagCount[b.name] || b.count || 0) - (state.tagCount[a.name] || a.count || 0);
      }).slice(0, 10);
      top.forEach(function (t) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'hot-tag';
        if (t.color) b.style.setProperty('--tag-color', t.color);
        b.innerHTML = '<span class="ht-dot"></span>' + escapeHtml(t.name);
        b.addEventListener('click', function () {
          toggleTag(t.name);
          rerender(false);
          syncUrl();
          var inp = $('#search-input');
          if (inp) inp.focus();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        hot.appendChild(b);
      });
    }

    document.querySelectorAll('#idle-suggest .ss-chip, #search-suggest .ss-chip').forEach(function (chip) {
      if (chip.dataset.wired) return;
      chip.dataset.wired = '1';
      chip.addEventListener('click', function () {
        var q = chip.getAttribute('data-q') || '';
        var input = $('#search-input');
        var clearBtn = $('#search-clear');
        if (input) { input.value = q; state.rawQuery = q; }
        if (clearBtn) clearBtn.hidden = !q.length;
        rerender(false);
        syncUrl();
        if (input) input.focus();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function suggestNearTags() {
    var box = $('#near-tags');
    if (!box) return;
    box.innerHTML = '';
    var hits = {};
    state.posts.forEach(function (p) {
      if (state.groups.length === 0 || scorePost(p, state.groups) > 0) {
        (p.raw.tags || []).forEach(function (tn) { hits[tn] = (hits[tn] || 0) + 1; });
      }
    });
    var names = Object.keys(hits).sort(function (a, b) { return hits[b] - hits[a]; }).slice(0, 8);
    if (!names.length) {
      names = state.tags.slice().sort(function (a, b) {
        return (state.tagCount[b.name] || b.count || 0) - (state.tagCount[a.name] || a.count || 0);
      }).map(function (t) { return t.name; }).slice(0, 6);
    }
    names.forEach(function (n) {
      var meta = state.tagByName[n];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hot-tag';
      if (meta && meta.color) b.style.setProperty('--tag-color', meta.color);
      b.innerHTML = '<span class="ht-dot"></span>' + escapeHtml(n);
      b.addEventListener('click', function () {
        var input = $('#search-input');
        var clearBtn = $('#search-clear');
        if (input) input.value = '';
        if (clearBtn) clearBtn.hidden = true;
        state.rawQuery = '';
        state.activeTags = [n];
        syncTagChips();
        rerender(false);
        syncUrl();
      });
      box.appendChild(b);
    });
  }

  /* ---------------- 过滤与渲染 ---------------- */

  function filteredRanked(applyQuery) {
    var out = [];
    for (var i = 0; i < state.posts.length; i++) {
      var p = state.posts[i];
      var raw = p.raw;

      if (state.activeCat && raw.cat !== state.activeCat) continue;
      if (state.activeType && raw.type !== state.activeType) continue;
      if (state.activeYear && p.year !== state.activeYear) continue;
      if (state.activeSeries && p.series !== state.activeSeries) continue;
      if (state.activeTags.length) {
        var ok = state.activeTags.every(function (tn) { return (raw.tags || []).indexOf(tn) !== -1; });
        if (!ok) continue;
      }

      if (!applyQuery || !state.groups.length) {
        out.push({ post: p, score: 0 });
        continue;
      }

      var s = scorePost(p, state.groups);
      if (s > 0) out.push({ post: p, score: s });
    }

    out.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      var at = (a.post && a.post.raw && a.post.raw.ts) || 0;
      var bt = (b.post && b.post.raw && b.post.raw.ts) || 0;
      if (bt !== at) return bt - at;
      var ati = String((a.post && a.post.raw && a.post.raw.title) || '');
      var bti = String((b.post && b.post.raw && b.post.raw.title) || '');
      return ati.localeCompare(bti, 'zh-Hans-CN');
    });
    return out;
  }

  function rerender(fast) {
    var t0 = performance.now();
    var parsed = parseQuery(state.rawQuery);
    state.groups = parsed.groups;
    state.highlightTokens = parsed.highlightTokens;

    var list = filteredRanked(true);
    state.results = list;

    var resultsBox = $('#search-results');
    var metaBox = $('#search-meta');
    var emptyBox = $('#search-empty');
    var idleBox = $('#search-idle');
    var hasQuery = state.groups.length > 0;
    var hasFilter = !!(state.activeCat || state.activeType || state.activeYear || state.activeSeries || state.activeTags.length);

    if (!hasQuery && !hasFilter) {
      if (resultsBox) resultsBox.innerHTML = '';
      if (metaBox) metaBox.hidden = true;
      if (emptyBox) emptyBox.hidden = true;
      if (idleBox) idleBox.hidden = false;
      state.activeIndex = -1;
      return;
    }
    if (idleBox) idleBox.hidden = true;

    if (list.length === 0) {
      if (resultsBox) resultsBox.innerHTML = '';
      if (emptyBox) emptyBox.hidden = false;
      if (metaBox) metaBox.hidden = true;
      suggestNearTags();
      state.activeIndex = -1;
      return;
    }
    if (emptyBox) emptyBox.hidden = true;

    if (metaBox && !fast && (hasQuery || hasFilter)) {
      metaBox.hidden = false;
      var ms = Math.round(performance.now() - t0);
      var scopeNote = hasQuery
        ? (state.corpusReady ? ' · 全文检索' : ' · 摘要快搜（正文加载中…）')
        : '（仅按过滤条件）';
      metaBox.innerHTML =
        '共 <strong>' + list.length + '</strong> 条结果' + scopeNote + ' · 耗时 ' + ms + ' ms';
    } else if (metaBox && fast) {
      metaBox.hidden = true;
    }

    if (!resultsBox) return;
    var frag = document.createDocumentFragment();
    var showN = Math.min(list.length, 50);
    for (var i = 0; i < showN; i++) {
      frag.appendChild(renderCard(list[i], i));
    }
    resultsBox.innerHTML = '';
    resultsBox.appendChild(frag);

    if (list.length > 50) {
      var more = document.createElement('p');
      more.className = 'search-more';
      more.style.cssText = 'font-size:13px;color:var(--ink-3);text-align:center;margin:8px 0;';
      more.textContent = '… 其余 ' + (list.length - 50) + ' 条已省略，请缩小关键词范围';
      resultsBox.appendChild(more);
    }

    if (state.activeIndex >= 0 && state.activeIndex < showN) {
      markActive(state.activeIndex);
    } else {
      state.activeIndex = -1;
    }
  }

  function renderCard(item, idx) {
    var p = item.post;
    var raw = p.raw;
    var wrap = document.createElement('article');
    wrap.className = 'card search-result';
    wrap.dataset.index = idx;

    var hasQuery = state.groups.length > 0;
    var win = hitWindow(p, state.groups, state.highlightTokens);
    var hl = hasQuery
      ? highlightWindow(p, state.highlightTokens, win)
      : { titleHtml: escapeHtml(p.title), bodyHtml: escapeHtml((raw.summary || win.text).slice(0, 140)) };

    var seriesBadge = '';
    if (p.series) {
      var sMeta = state.seriesBySlug[p.series];
      var sName = sMeta ? sMeta.name : p.series;
      seriesBadge = '<span class="sr-series">' + escapeHtml(sName) + '</span>';
    }

    var tagEls = (raw.tags || []).map(function (tn) {
      var meta = state.tagByName[tn];
      var style = meta && meta.color ? ' style="--tag-color:' + meta.color + '"' : '';
      return '<button type="button" class="sr-tag" data-tag="' + escapeHtml(tn) + '"' + style + '>'
        + escapeHtml(tn) + '</button>';
    }).join('');

    wrap.innerHTML =
      '<div class="sr-top">' +
        (raw.type ? '<span class="sr-badge">' + escapeHtml(raw.type) + '</span>' : '') +
        (raw.cat ? '<span class="sr-cat">' + escapeHtml(raw.cat) + '</span>' : '') +
        seriesBadge +
        '<time class="sr-date">' + escapeHtml(raw.date || '') + '</time>' +
      '</div>' +
      '<h3 class="sr-title"><a href="' + escapeHtml(raw.url) + '">' + hl.titleHtml + '</a></h3>' +
      '<p class="sr-excerpt">' + (win.fromBody && hasQuery ? '<span class="sr-hit-src">正文</span> ' : '') + hl.bodyHtml + '</p>' +
      (tagEls ? '<div class="sr-tags">' + tagEls + '</div>' : '');

    wrap.querySelectorAll('.sr-tag').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var tn = b.dataset.tag;
        toggleTag(tn);
        rerender(false);
        syncUrl();
        var box = $('#search-results');
        if (box) box.scrollTop = 0;
      });
    });

    return wrap;
  }

  function markActive(idx) {
    var box = $('#search-results');
    if (!box) return;
    var cards = box.querySelectorAll('.search-result');
    cards.forEach(function (c, i) { c.classList.toggle('is-active', i === idx); });
    if (idx >= 0 && cards[idx]) {
      cards[idx].scrollIntoView({ block: 'nearest' });
    }
  }

  /* ---------------- 事件 ---------------- */

  function wire() {
    var input = $('#search-input');
    var clearBtn = $('#search-clear');
    if (!input) return;

    var runSearch = debounce(function (val) {
      state.rawQuery = val;
      state.activeIndex = -1;
      rerender(false);
      syncUrl();
    }, 150);

    input.addEventListener('input', function () {
      state.rawQuery = input.value;
      if (clearBtn) clearBtn.hidden = !input.value.length;
      runSearch(input.value);
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        state.rawQuery = '';
        clearBtn.hidden = true;
        rerender(false);
        syncUrl();
        input.focus();
      });
    }

    input.addEventListener('keydown', function (e) {
      var box = $('#search-results');
      var cards = box ? box.querySelectorAll('.search-result') : [];
      if (e.key === 'ArrowDown') {
        if (!cards.length) return;
        e.preventDefault();
        state.activeIndex = Math.min(state.activeIndex + 1, cards.length - 1);
        markActive(state.activeIndex);
      } else if (e.key === 'ArrowUp') {
        if (!cards.length) return;
        e.preventDefault();
        state.activeIndex = Math.max(state.activeIndex - 1, 0);
        markActive(state.activeIndex);
      } else if (e.key === 'Enter') {
        if (state.activeIndex >= 0 && cards[state.activeIndex]) {
          e.preventDefault();
          var link = cards[state.activeIndex].querySelector('.sr-title a');
          if (link) window.location.href = link.getAttribute('href');
        }
      } else if (e.key === 'Escape') {
        input.value = '';
        state.rawQuery = '';
        if (clearBtn) clearBtn.hidden = true;
        rerender(false);
        syncUrl();
      }
    });

    input.focus();
  }

  function syncUrl() {
    var params = new URLSearchParams();
    if (state.rawQuery.trim()) params.set('q', state.rawQuery.trim());
    if (state.activeTags.length) params.set('tag', state.activeTags.join(','));
    if (state.activeYear) params.set('year', state.activeYear);
    if (state.activeSeries) params.set('series', state.activeSeries);
    var qs = params.toString();
    var url = location.pathname + (qs ? '?' + qs : '');
    history.replaceState(null, '', url);
  }

  /* ---------------- 暴露最小测试钩子（仅供开发校验） ---------------- */
  window.__searchCore = {
    tokenize: tokenize,
    parseQuery: parseQuery,
    highlightText: highlightText
  };

  /* ---------------- 启动 ---------------- */

  document.addEventListener('DOMContentLoaded', function () {
    loadIndex();
    wire();
  });

})();
