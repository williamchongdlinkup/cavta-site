/* CAVTA search — live full-text + faceted filtering over the server-rendered result cards.
   Operates entirely client-side on the seeded corpus; facet counts recombine live. */
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.result'));
  var facets = Array.prototype.slice.call(document.querySelectorAll('.facet[data-group]'));
  var input = document.querySelector('.searchbar input');
  var chipsEl = document.getElementById('search-chips');
  var countEl = document.getElementById('results-count');
  var noResEl = document.getElementById('no-results');
  if (!cards.length) return;

  // facet group key -> card data-* attribute
  var attrOf = { type: 'type', collection: 'collection', script: 'script', language: 'language', school: 'school', title: 'titles' };
  var selected = {};     // group -> { value: true }
  var query = '';

  // cache each card's snippet element + its original plain text so we can
  // re-highlight (or restore) the current query on every apply()
  var snips = cards.map(function (card) {
    var el = card.querySelector('.snip');
    return el ? { el: el, text: el.textContent } : null;
  });
  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ── diacritic folding ─────────────────────────────────────────────────────
  // NFD-decompose, drop combining marks (ā→a, ṣ→s, ṇ→n, ś→s, g̱→g …), and map the
  // few letters that don't decompose (ø→o, ł→l, đ→d) so plain-ASCII queries match
  // accented transliteration. Lower-cased for case-insensitivity.
  function fold(s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u00f8\u00d8]/g, 'o').replace(/[\u0142\u0141]/g, 'l')
      .replace(/[\u0111\u0110]/g, 'd').toLowerCase();
  }
  var queryFold = '';   // folded form of `query`, kept in sync via setQuery()
  function setQuery(v) { query = v; queryFold = fold(v); }

  // Fold `text` while recording, for each folded-string index, the ORIGINAL index
  // it came from — so a match found in folded space can be re-projected onto the
  // real (accented) characters for highlighting. One source char may fold to 0
  // chars (a bare combining mark) or 1+ chars.
  function foldMap(text) {
    var folded = '', map = [];
    for (var i = 0; i < text.length; i++) {
      var f = fold(text[i]);
      for (var j = 0; j < f.length; j++) { folded += f[j]; map.push(i); }
    }
    return { folded: folded, map: map };
  }
  // Every [start,end) range (in ORIGINAL indices) where the folded query occurs.
  function matchRanges(text, fq) {
    var ranges = [];
    if (!fq) return ranges;
    var fm = foldMap(text), from = 0, idx;
    while ((idx = fm.folded.indexOf(fq, from)) !== -1) {
      var start = fm.map[idx], end = fm.map[idx + fq.length - 1] + 1;
      // absorb trailing combining marks that folded to nothing (e.g. the ̱ in g̱)
      while (end < text.length && fold(text[end]) === '') end++;
      ranges.push([start, end]);
      from = idx + fq.length;
    }
    return ranges;
  }
  function markRanges(text, ranges) {
    var out = '', last = 0;
    for (var k = 0; k < ranges.length; k++) {
      out += escapeHtml(text.slice(last, ranges[k][0])) +
        '<mark>' + escapeHtml(text.slice(ranges[k][0], ranges[k][1])) + '</mark>';
      last = ranges[k][1];
    }
    return out + escapeHtml(text.slice(last));
  }

  // highlight every diacritic-insensitive occurrence of the query; empty restores text
  function highlight(sn) {
    if (!sn) return;
    var ranges = queryFold ? matchRanges(sn.text, queryFold) : [];
    if (!ranges.length) { sn.el.textContent = sn.text; return; }
    sn.el.innerHTML = markRanges(sn.text, ranges);
  }

  // indexed-but-not-displayed fields (school, title/role, place, citation) per card,
  // + a lazily-created element to surface which of them a query matched
  var hidden = cards.map(function (card) {
    try { return JSON.parse(card.getAttribute('data-fields') || '[]'); } catch (e) { return []; }
  });
  var whyEls = cards.map(function () { return null; });

  // a highlighted excerpt around the (diacritic-insensitive) match, windowed so
  // long citations stay short
  function excerpt(v) {
    var ranges = queryFold ? matchRanges(v, queryFold) : [];
    if (!ranges.length) return null;
    var a = ranges[0][0], b = ranges[0][1];
    var start = Math.max(0, a - 24), end = Math.min(v.length, b + 24);
    return (start > 0 ? '…' : '') + escapeHtml(v.slice(start, a)) +
      '<mark>' + escapeHtml(v.slice(a, b)) + '</mark>' +
      escapeHtml(v.slice(b, end)) + (end < v.length ? '…' : '');
  }

  // show "matched in — School: Dharmaguptaka" when the hit is in a hidden field
  function updateWhy(i) {
    var el = whyEls[i], hits = [];
    if (query) {
      hidden[i].forEach(function (fld) {
        var ex = excerpt(fld.v);
        if (ex) hits.push('<span class="wm-k">' + escapeHtml(fld.k) + '</span> ' + ex);
      });
    }
    if (!hits.length) { if (el) el.style.display = 'none'; return; }
    if (!el) {
      el = document.createElement('div');
      el.className = 'whymatch';
      cards[i].children[1].appendChild(el);
      whyEls[i] = el;
    }
    el.style.display = '';
    el.innerHTML = '<span class="wm-lead">matched in</span> ' +
      hits.slice(0, 3).join('<span class="wm-sep">·</span>');
  }

  function cardValues(card, group) {
    var raw = card.getAttribute('data-' + attrOf[group]) || '';
    if (group === 'title') return raw ? raw.split('|').filter(Boolean) : [];
    return raw ? [raw] : [];
  }
  function selectedValues(group) {
    return selected[group] ? Object.keys(selected[group]) : [];
  }
  // folded copy of each card's full searchable text, computed once
  var foldedText = new Map();
  cards.forEach(function (card) { foldedText.set(card, fold(card.getAttribute('data-text') || '')); });
  function matchesQuery(card) {
    if (!queryFold) return true;
    return foldedText.get(card).indexOf(queryFold) !== -1;
  }
  function matchesFacets(card, exceptGroup) {
    for (var g in selected) {
      if (g === exceptGroup) continue;
      var sel = selectedValues(g);
      if (!sel.length) continue;
      var vals = cardValues(card, g);
      var hit = vals.some(function (v) { return sel.indexOf(v) !== -1; });
      if (!hit) return false;
    }
    return true;
  }

  function apply() {
    var shown = 0;
    cards.forEach(function (card, i) {
      var vis = matchesQuery(card) && matchesFacets(card, null);
      card.style.display = vis ? '' : 'none';
      highlight(snips[i]);
      updateWhy(i);
      if (vis) shown++;
    });
    // recombine facet counts (respect the query and the OTHER groups' selections)
    facets.forEach(function (f) {
      var g = f.getAttribute('data-group'), val = f.getAttribute('data-value');
      var c = 0;
      cards.forEach(function (card) {
        if (!matchesQuery(card)) return;
        if (!matchesFacets(card, g)) return;
        if (cardValues(card, g).indexOf(val) !== -1) c++;
      });
      var ct = f.querySelector('.ct');
      if (ct) ct.textContent = c;
      var isSel = selected[g] && selected[g][val];
      f.style.display = (c === 0 && !isSel) ? 'none' : '';
    });
    if (countEl) countEl.textContent = shown + ' record' + (shown === 1 ? '' : 's') + (query || hasFilters() ? ' shown' : '');
    if (noResEl) noResEl.style.display = shown === 0 ? '' : 'none';
    renderChips();
  }

  function hasFilters() {
    for (var g in selected) { if (selectedValues(g).length) return true; }
    return false;
  }

  function clearFacet(group, val) {
    if (selected[group]) { delete selected[group][val]; }
    facets.forEach(function (f) {
      if (f.getAttribute('data-group') === group && f.getAttribute('data-value') === val) {
        f.classList.remove('on');
        f.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function renderChips() {
    var parts = [];
    if (query) parts.push({ kind: 'q', label: '“' + query + '”' });
    for (var g in selected) {
      selectedValues(g).forEach(function (v) { parts.push({ kind: 'f', group: g, value: v, label: v }); });
    }
    if (!parts.length) { chipsEl.innerHTML = ''; return; }
    chipsEl.innerHTML = parts.map(function (p, i) {
      return '<span class="chip"><span class="chip-label">' + p.label +
        '</span> <button type="button" class="chip-x" data-i="' + i + '" aria-label="Remove filter ' + p.label + '">×</button></span>';
    }).join('');
    Array.prototype.slice.call(chipsEl.querySelectorAll('.chip-x')).forEach(function (b, i) {
      b.addEventListener('click', function () {
        var p = parts[i];
        if (p.kind === 'q') { setQuery(''); if (input) input.value = ''; }
        else { clearFacet(p.group, p.value); }
        apply();
      });
    });
  }

  function toggleFacet(f) {
    var g = f.getAttribute('data-group'), val = f.getAttribute('data-value');
    selected[g] = selected[g] || {};
    if (selected[g][val]) { delete selected[g][val]; f.classList.remove('on'); f.setAttribute('aria-pressed', 'false'); }
    else { selected[g][val] = true; f.classList.add('on'); f.setAttribute('aria-pressed', 'true'); }
    apply();
  }

  facets.forEach(function (f) {
    f.addEventListener('click', function () { toggleFacet(f); });
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); toggleFacet(f); }
    });
  });

  if (input) {
    input.value = '';
    input.addEventListener('input', function () { setQuery(input.value.trim().toLowerCase()); apply(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') e.preventDefault(); });
  }

  // The "Search" button mirrors the live field — search runs as you type, and the
  // button re-applies the current query so the control is never a dead end.
  var searchBtn = document.querySelector('.searchbar button');
  if (searchBtn) {
    searchBtn.addEventListener('click', function () {
      if (input) { setQuery(input.value.trim().toLowerCase()); input.focus(); }
      apply();
    });
  }

  apply();
})();
