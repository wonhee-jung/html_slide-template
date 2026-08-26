/* ============================================================
   deck.js — 렌더링 엔진 + 내비게이션
   콘텐츠는 data/slides.js 의 window.SLIDE_DATA 에서만 읽습니다.
   새 슬라이드 타입을 추가하려면 Deck.renderers 에 함수를 등록하세요.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 유틸 ---------------------------------------- */
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(v) {
    return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }
  /* 인라인 마크업: **강조**, `코드` 만 지원 (그 외는 전부 이스케이프) */
  function t(v) {
    return esc(v)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  function arr(v) { return Array.isArray(v) ? v : (v ? [v] : []); }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function cls(list) { return list.filter(Boolean).join(' '); }
  function titleBlock(s) {
    if (!s.title && !s.lead) return '';
    return '<div class="title-block">' +
      (s.title ? '<h2 class="slide-title">' + t(s.title) + '</h2>' : '') +
      (s.lead ? '<p class="slide-lead">' + t(s.lead) + '</p>' : '') +
      '</div>';
  }
  function dotList(items) {
    return '<ul class="dot-list">' + arr(items).map(function (i) {
      return '<li>' + t(i) + '</li>';
    }).join('') + '</ul>';
  }

  /* ============================================================
     타입별 렌더러
     bare: true  → header/footer 를 숨기는 전면 슬라이드
     body(s)     → .slide__body 내부 HTML 문자열 반환
     ============================================================ */
  var renderers = {

    /* ---- 1. cover --------------------------------------- */
    cover: {
      bare: true,
      body: function (s) {
        var meta = arr(s.meta).map(function (m) {
          return '<div><dt>' + t(m.label) + '</dt><dd>' + t(m.value) + '</dd></div>';
        }).join('');
        return (s.eyebrow ? '<p class="eyebrow cover__eyebrow">' + t(s.eyebrow) + '</p>' : '') +
          '<h1 class="cover__title">' + t(s.title) + '</h1>' +
          (s.subtitle ? '<p class="cover__subtitle">' + t(s.subtitle) + '</p>' : '') +
          (meta ? '<dl class="cover__meta">' + meta + '</dl>' : '');
      }
    },

    /* ---- 2. section ------------------------------------- */
    section: {
      bare: true,
      body: function (s, ctx) {
        return '<p class="section-no">' + t(s.number || ('Section ' + pad2(ctx.sectionSeq))) + '</p>' +
          '<h2 class="section-title">' + t(s.title) + '</h2>' +
          (s.summary ? '<p class="section-summary">' + t(s.summary) + '</p>' : '') +
          '<div class="section-rule"></div>';
      }
    },

    /* ---- 3. cards --------------------------------------- */
    cards: {
      body: function (s) {
        var items = arr(s.cards);
        var cols = s.columns || Math.min(items.length, 3);
        var html = items.map(function (c) {
          return '<article class="card">' +
            (c.icon ? '<div class="card__icon">' + t(c.icon) + '</div>' : '') +
            '<h3 class="card__title">' + t(c.title) + '</h3>' +
            (c.desc ? '<p class="card__desc">' + t(c.desc) + '</p>' : '') +
            (c.tags ? '<div class="card__tags">' + arr(c.tags).map(function (g) {
              return '<span class="tag">' + t(g) + '</span>';
            }).join('') + '</div>' : '') +
            '</article>';
        }).join('');
        return titleBlock(s) +
          '<div class="content"><div class="cards" style="--cols:' + cols + '">' + html + '</div></div>';
      }
    },

    /* ---- 4. pipeline ------------------------------------ */
    pipeline: {
      body: function (s) {
        var steps = arr(s.steps).map(function (st, i) {
          return '<div class="pipeline__step">' +
            '<span class="pipeline__no num">' + (i + 1) + '</span>' +
            '<h3 class="pipeline__title">' + t(st.title) + '</h3>' +
            (st.desc ? '<p class="pipeline__desc">' + t(st.desc) + '</p>' : '') +
            (st.badge ? '<p class="pipeline__badge">' + t(st.badge) + '</p>' : '') +
            '</div>';
        }).join('<div class="pipeline__arrow">→</div>');
        return titleBlock(s) +
          '<div class="content"><div class="pipeline">' + steps + '</div>' +
          (s.note ? '<p class="pipeline-note">' + t(s.note) + '</p>' : '') + '</div>';
      }
    },

    /* ---- 5. as-is-to-be --------------------------------- */
    'as-is-to-be': {
      body: function (s) {
        function panel(p, mod, badge) {
          p = p || {};
          return '<section class="' + cls(['aatb__panel', 'aatb__panel--' + mod]) + '">' +
            '<div class="aatb__head">' +
            '<span class="aatb__badge">' + t(p.badge || badge) + '</span>' +
            '<h3 class="aatb__title">' + t(p.title) + '</h3>' +
            '</div>' + dotList(p.items) + '</section>';
        }
        return titleBlock(s) +
          '<div class="content"><div class="aatb">' +
          panel(s.asIs, 'as', 'As-Is') +
          '<div class="aatb__arrow">→</div>' +
          panel(s.toBe, 'to', 'To-Be') +
          '</div>' +
          (s.note ? '<p class="aatb-note">' + t(s.note) + '</p>' : '') + '</div>';
      }
    },

    /* ---- 6. comparison-table ---------------------------- */
    'comparison-table': {
      body: function (s) {
        var hi = typeof s.highlightColumn === 'number' ? s.highlightColumn : -1;
        function cell(v) {
          if (v === true) return '<span class="cmp-mark cmp-mark--yes">●</span>';
          if (v === false) return '<span class="cmp-mark cmp-mark--no">○</span>';
          return t(v);
        }
        var head = '<tr>' + arr(s.columns).map(function (c, i) {
          return '<th scope="col" class="' + (i === hi ? 'is-highlight' : '') + '">' + t(c) + '</th>';
        }).join('') + '</tr>';
        var body = arr(s.rows).map(function (row) {
          return '<tr>' + arr(row).map(function (v, i) {
            var h = i === hi ? ' class="is-highlight"' : '';
            return i === 0
              ? '<th scope="row"' + h + '>' + cell(v) + '</th>'
              : '<td' + h + '>' + cell(v) + '</td>';
          }).join('') + '</tr>';
        }).join('');
        return titleBlock(s) +
          '<div class="content"><table class="cmp-table">' +
          '<thead>' + head + '</thead><tbody>' + body + '</tbody></table>' +
          (s.note ? '<p class="metrics-note">' + t(s.note) + '</p>' : '') + '</div>';
      }
    },

    /* ---- 7. metrics ------------------------------------- */
    metrics: {
      body: function (s) {
        var items = arr(s.metrics);
        var cols = s.columns || Math.min(items.length, 4);
        var html = items.map(function (m) {
          var trend = m.trend || 'flat';
          return '<div class="metric">' +
            '<p class="metric__value">' + t(m.value) +
            (m.unit ? '<span class="metric__unit">' + t(m.unit) + '</span>' : '') + '</p>' +
            '<p class="metric__label">' + t(m.label) + '</p>' +
            (m.delta ? '<span class="metric__delta metric__delta--' + esc(trend) + '">' + t(m.delta) + '</span>' : '') +
            '</div>';
        }).join('');
        return titleBlock(s) +
          '<div class="content"><div class="metrics" style="--cols:' + cols + '">' + html + '</div>' +
          (s.note ? '<p class="metrics-note">' + t(s.note) + '</p>' : '') + '</div>';
      }
    },

    /* ---- 8. case-study ---------------------------------- */
    'case-study': {
      body: function (s) {
        var facts = arr(s.facts).map(function (f) {
          return '<div><dt>' + t(f.label) + '</dt><dd>' + t(f.value) + '</dd></div>';
        }).join('');
        function block(title, content, mod) {
          if (!content) return '';
          var inner = Array.isArray(content) ? dotList(content) : '<p>' + t(content) + '</p>';
          return '<section class="' + cls(['case__block', mod && 'case__block--' + mod]) + '">' +
            '<h4>' + t(title) + '</h4>' + inner + '</section>';
        }
        return titleBlock(s) +
          '<div class="content"><div class="case">' +
          '<aside class="case__side">' +
          (s.client ? '<p class="case__client">' + t(s.client) + '</p>' : '') +
          (s.context ? '<p class="case__desc">' + t(s.context) + '</p>' : '') +
          (facts ? '<dl class="case__facts">' + facts + '</dl>' : '') +
          '</aside>' +
          '<div class="case__main">' +
          block(s.challengeLabel || 'Challenge', s.challenge) +
          block(s.approachLabel || 'Approach', s.approach) +
          block(s.resultLabel || 'Result', s.result, 'result') +
          '</div></div></div>';
      }
    },

    /* ---- 9. roadmap ------------------------------------- */
    roadmap: {
      body: function (s) {
        var phases = arr(s.phases);
        var cols = s.columns || Math.min(phases.length, 4);
        var html = phases.map(function (p) {
          return '<div class="' + cls(['phase', p.status && 'phase--' + p.status]) + '">' +
            '<p class="phase__period">' + t(p.period) + '</p>' +
            '<span class="phase__track"><span class="phase__marker"></span></span>' +
            '<h3 class="phase__title">' + t(p.title) + '</h3>' +
            (p.statusLabel ? '<span class="phase__status">' + t(p.statusLabel) + '</span>' : '') +
            (p.items ? '<ul class="phase__items">' + arr(p.items).map(function (i) {
              return '<li>' + t(i) + '</li>';
            }).join('') + '</ul>' : '') +
            '</div>';
        }).join('');
        return titleBlock(s) +
          '<div class="content"><div class="roadmap">' +
          '<div class="roadmap__phases" style="--cols:' + cols + '">' + html + '</div></div></div>';
      }
    },

    /* ---- 10. key-takeaways ------------------------------ */
    'key-takeaways': {
      body: function (s) {
        var html = arr(s.items).map(function (i, idx) {
          return '<article class="takeaway">' +
            '<span class="takeaway__no">' + pad2(idx + 1) + '</span>' +
            '<div><h3 class="takeaway__title">' + t(i.title) + '</h3>' +
            (i.desc ? '<p class="takeaway__desc">' + t(i.desc) + '</p>' : '') + '</div>' +
            '</article>';
        }).join('');
        return titleBlock(s) + '<div class="content"><div class="takeaways">' + html + '</div></div>';
      }
    },

    /* ---- 11. image -------------------------------------- */
    image: {
      body: function (s) {
        var img = s.image || {};
        var side = s.side || {};
        var sideHtml = side.title || side.items ?
          '<aside class="media-side">' +
          (side.kicker ? '<p class="media-side__kicker">' + t(side.kicker) + '</p>' : '') +
          (side.title ? '<h3 class="media-side__title">' + t(side.title) + '</h3>' : '') +
          (side.items ? dotList(side.items) : '') +
          (side.note ? '<p class="media-side__note">' + t(side.note) + '</p>' : '') +
          '</aside>' : '';
        return titleBlock(s) +
          '<div class="content"><div class="media-layout">' +
          '<figure class="media-slide">' +
          '<img class="media-slide__image" src="' + esc(img.src) + '" alt="' + esc(img.alt || '') + '">' +
          (img.caption ? '<figcaption class="media-slide__caption">' + t(img.caption) + '</figcaption>' : '') +
          '</figure>' + sideHtml + '</div></div>';
      }
    },

    /* ---- 12. qna ---------------------------------------- */
    qna: {
      bare: true,
      body: function (s) {
        var contact = arr(s.contact).map(function (c) {
          return '<div><dt>' + t(c.label) + '</dt><dd>' + t(c.value) + '</dd></div>';
        }).join('');
        return '<div>' +
          '<h2 class="qna__title">' + t(s.title || 'Q &amp; A') + '</h2>' +
          (s.subtitle ? '<p class="qna__subtitle">' + t(s.subtitle) + '</p>' : '') +
          (contact ? '<dl class="qna__contact">' + contact + '</dl>' : '') +
          '</div>';
      }
    }
  };

  /* ============================================================
     Deck
     ============================================================ */
  var el = {
    stage: document.getElementById('stage'),
    deck: document.getElementById('deck'),
    progressBar: document.getElementById('progressBar'),
    counter: document.getElementById('counter'),
    overview: document.getElementById('overview'),
    overviewGrid: document.getElementById('overviewGrid'),
    help: document.getElementById('help')
  };

  var meta = {};      // 덱 메타
  var slides = [];    // 콘텐츠 배열
  var nodes = [];     // 렌더된 .slide 엘리먼트
  var current = 0;
  var jumpBuffer = '';

  /* ---------- 렌더링 -------------------------------------- */
  function buildSlide(s, index, total, ctx) {
    var type = s.type || 'cards';
    var r = renderers[type];
    if (!r) {
      console.warn('[deck] 알 수 없는 슬라이드 타입: ' + type);
      r = { body: function () { return '<p class="slide-lead">Unknown slide type: ' + esc(type) + '</p>'; } };
    }
    var node = document.createElement('section');
    node.className = cls(['slide', 'slide--' + type, r.bare && 'slide--bare']);
    node.dataset.index = index;
    node.dataset.type = type;
    node.setAttribute('aria-hidden', 'true');

    var label = s.label || ctx.currentSection || meta.defaultLabel || '';
    var note = s.footnote || meta.footerNote || '';

    node.innerHTML =
      '<header class="slide__header">' +
      '<span class="slide__label">' + t(label) + '</span>' +
      '<span class="slide__deck-title">' + t(meta.title || '') + '</span>' +
      '</header>' +
      '<div class="slide__body">' + r.body(s, ctx) + '</div>' +
      '<footer class="slide__footer">' +
      '<span class="slide__note">' + t(note) + '</span>' +
      '<span class="slide__page"><b>' + pad2(index + 1) + '</b> / ' + pad2(total) + '</span>' +
      '</footer>';
    return node;
  }

  function render() {
    var ctx = { currentSection: '', sectionSeq: 0 };
    var frag = document.createDocumentFragment();
    nodes = slides.map(function (s, i) {
      if (s.type === 'section') {
        ctx.sectionSeq += 1;
        ctx.currentSection = s.label || s.title;   // 이후 슬라이드의 기본 섹션 라벨
      }
      var node = buildSlide(s, i, slides.length, ctx);
      frag.appendChild(node);
      return node;
    });
    el.deck.innerHTML = '';
    el.deck.appendChild(frag);
    buildOverview();
  }

  function buildOverview() {
    el.overviewGrid.innerHTML = slides.map(function (s, i) {
      var label = s.title || s.subtitle || '(제목 없음)';
      return '<button class="thumb" data-goto="' + i + '">' +
        '<span class="thumb__type">' + esc(s.type || '') + '</span>' +
        '<span class="thumb__title">' + esc(label) + '</span>' +
        '<span class="thumb__no num">' + pad2(i + 1) + ' / ' + pad2(slides.length) + '</span>' +
        '</button>';
    }).join('');
  }

  /* ---------- 내비게이션 ---------------------------------- */
  function go(index, opts) {
    opts = opts || {};
    var n = Math.max(0, Math.min(slides.length - 1, index));
    if (nodes[current]) {
      nodes[current].classList.remove('is-active');
      nodes[current].setAttribute('aria-hidden', 'true');
    }
    current = n;
    var node = nodes[current];
    if (node) {
      /* 재생성 없이 진입 애니메이션 재시작 */
      node.classList.add('is-active');
      node.setAttribute('aria-hidden', 'false');
    }
    el.counter.textContent = (current + 1) + ' / ' + slides.length;
    el.progressBar.style.width = (slides.length > 1 ? (current / (slides.length - 1)) * 100 : 100) + '%';
    document.title = (slides[current] && slides[current].title ? slides[current].title + ' — ' : '') + (meta.title || 'Presentation');
    Array.prototype.forEach.call(el.overviewGrid.children, function (c, i) {
      c.classList.toggle('is-current', i === current);
    });
    if (!opts.silent) history.replaceState(null, '', '#' + (current + 1));
  }
  function next() { go(current + 1); }
  function prev() { go(current - 1); }

  /* ---------- 무대 스케일 (16:9 유지) --------------------- */
  function fit() {
    var pad = 32;
    var w = window.innerWidth - pad;
    var h = window.innerHeight - pad;
    var scale = Math.min(w / el.stage.offsetWidth, h / el.stage.offsetHeight);
    el.stage.style.transform = 'scale(' + scale + ')';
  }

  /* ---------- 오버레이 ------------------------------------ */
  function toggleOverview(force) {
    var show = force !== undefined ? force : el.overview.hidden;
    el.overview.hidden = !show;
  }
  function toggleHelp(force) {
    var show = force !== undefined ? force : el.help.hidden;
    el.help.hidden = !show;
  }
  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  }

  /* ---------- 이벤트 -------------------------------------- */
  function bind() {
    document.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key;

      if (k === 'Escape') { toggleOverview(false); toggleHelp(false); return; }
      if (/^[0-9]$/.test(k)) { jumpBuffer += k; return; }
      if (k === 'Enter' && jumpBuffer) { go(parseInt(jumpBuffer, 10) - 1); jumpBuffer = ''; e.preventDefault(); return; }
      jumpBuffer = '';

      switch (k) {
        case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ':
          next(); e.preventDefault(); break;
        case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
          prev(); e.preventDefault(); break;
        case 'Home': go(0); e.preventDefault(); break;
        case 'End': go(slides.length - 1); e.preventDefault(); break;
        case 'o': case 'O': toggleOverview(); break;
        case 'f': case 'F': toggleFullscreen(); break;
        case 'p': case 'P': window.print(); break;
        case '?': case '/': toggleHelp(); break;
      }
    });

    document.querySelector('.controls').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;
      var a = btn.dataset.action;
      if (a === 'next') next();
      else if (a === 'prev') prev();
      else if (a === 'overview') toggleOverview();
      else if (a === 'fullscreen') toggleFullscreen();
    });

    el.overview.addEventListener('click', function (e) {
      var thumb = e.target.closest('[data-goto]');
      if (thumb) { go(parseInt(thumb.dataset.goto, 10)); toggleOverview(false); }
      else if (e.target === el.overview) toggleOverview(false);
    });

    el.help.addEventListener('click', function () { toggleHelp(false); });

    /* 클릭으로 넘기기 (무대 좌/우) */
    el.stage.addEventListener('click', function (e) {
      var rect = el.stage.getBoundingClientRect();
      (e.clientX - rect.left < rect.width * 0.25) ? prev() : next();
    });

    /* 터치 스와이프 */
    var x0 = null;
    el.stage.addEventListener('touchstart', function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
    el.stage.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) (dx < 0 ? next() : prev());
      x0 = null;
    }, { passive: true });

    window.addEventListener('resize', fit);
    window.addEventListener('hashchange', function () { go(hashIndex(), { silent: true }); });
  }

  function hashIndex() {
    var n = parseInt((location.hash || '').replace('#', ''), 10);
    return isNaN(n) ? 0 : n - 1;
  }

  /* ---------- 부트스트랩 ---------------------------------- */
  function start(data) {
    meta = data.deck || {};
    slides = arr(data.slides);
    if (meta.theme) document.body.dataset.theme = meta.theme;
    render();
    fit();
    bind();
    go(hashIndex(), { silent: true });
  }

  function boot() {
    if (window.SLIDE_DATA) { start(window.SLIDE_DATA); return; }
    /* data/slides.json 폴백 — file:// 에서는 CORS로 실패할 수 있음 */
    fetch('data/slides.json')
      .then(function (r) { return r.json(); })
      .then(start)
      .catch(function () {
        el.deck.innerHTML = '<section class="slide is-active"><div class="slide__body">' +
          '<h2 class="slide-title">콘텐츠를 불러오지 못했습니다</h2>' +
          '<p class="slide-lead">data/slides.js 가 window.SLIDE_DATA 를 정의하는지 확인하세요.</p>' +
          '</div></section>';
      });
  }

  /* 외부 확장/제어용 API */
  window.Deck = {
    renderers: renderers,
    go: go, next: next, prev: prev,
    get current() { return current; },
    get slides() { return slides; },
    helpers: { esc: esc, t: t, arr: arr, pad2: pad2, dotList: dotList, titleBlock: titleBlock }
  };

  document.addEventListener('DOMContentLoaded', boot);
}());
