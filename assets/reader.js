(function () {
  const root = document.documentElement;
  const isReadonly = root.getAttribute('data-readonly') === 'true';
  const THEME_KEY = 'talk-library-theme';
  const LANG_KEY = 'talk-library-lang';

  const themeBtn = document.getElementById('theme-toggle');
  function applyTheme(mode, persist) {
    if (mode === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    if (themeBtn) {
      const label = mode === 'dark' ? '切换浅色模式' : '切换深色模式';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, mode);
      } catch (_) {}
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_KEY);
  } catch (_) {}
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light', false);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  const copyAiLinkBtn = document.getElementById('copy-ai-link');
  if (copyAiLinkBtn) {
    let copyResetTimer = null;
    const defaultAriaLabel =
      copyAiLinkBtn.getAttribute('aria-label') || '分享链接（复制 AI 可读 Markdown 链接）';
    const defaultTitle = copyAiLinkBtn.getAttribute('title') || '复制分享链接 (Markdown)';
    function fallbackCopyText(text) {
      return new Promise(function (resolve, reject) {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-9999px';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(ta);
          if (ok) {
            resolve();
          } else {
            reject(new Error('copy failed'));
          }
        } catch (err) {
          reject(err);
        }
      });
    }
    function copyText(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(text).catch(function () {
          return fallbackCopyText(text);
        });
      }
      return fallbackCopyText(text);
    }
    copyAiLinkBtn.addEventListener('click', function () {
      const url = copyAiLinkBtn.getAttribute('data-ai-url');
      if (!url) return;
      copyText(url)
        .then(function () {
          copyAiLinkBtn.classList.add('is-copied');
          copyAiLinkBtn.setAttribute('aria-label', '已复制分享链接');
          copyAiLinkBtn.setAttribute('title', '已复制');
          if (copyResetTimer) clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(function () {
            copyAiLinkBtn.classList.remove('is-copied');
            copyAiLinkBtn.setAttribute('aria-label', defaultAriaLabel);
            copyAiLinkBtn.setAttribute('title', defaultTitle);
            copyResetTimer = null;
          }, 1500);
        })
        .catch(function () {});
    });
  }

  const PROGRESS_STORAGE_KEY = 'talk-library-progress-v1';

  function readLocalProgressMap() {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function writeLocalProgressMap(map) {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function deriveProgressStatus(progress, chapters) {
    if (progress >= 90) return 'read';
    if (progress >= 10) return 'reading';
    if (chapters && typeof chapters === 'object') {
      const vals = Object.values(chapters);
      for (let i = 0; i < vals.length; i += 1) {
        if (Number(vals[i]) >= 10) return 'reading';
      }
    }
    return 'unread';
  }

  function mergeLocalProgress(slug, payload) {
    const map = readLocalProgressMap();
    const existing = map[slug] && typeof map[slug] === 'object' ? map[slug] : {};
    const force = Boolean(payload.force);
    const prevProgress = Number(existing.progress || 0);
    const prevSeconds = Number(existing.read_seconds || 0);
    const prevStatus = existing.status || 'unread';
    let mergedChapters =
      existing.chapters && typeof existing.chapters === 'object'
        ? Object.assign({}, existing.chapters)
        : null;

    let newSeconds = prevSeconds;
    if (typeof payload.read_seconds_delta === 'number') {
      newSeconds = prevSeconds + Math.max(0, Math.round(payload.read_seconds_delta));
    } else if (typeof payload.read_seconds === 'number') {
      const reqSec = Math.max(0, Math.round(payload.read_seconds));
      newSeconds = force ? reqSec : Math.max(prevSeconds, reqSec);
    }

    if (payload.chapters && typeof payload.chapters === 'object') {
      if (!mergedChapters) mergedChapters = {};
      Object.keys(payload.chapters).forEach(function (ch) {
        const val = Math.max(0, Math.min(100, Math.round(Number(payload.chapters[ch]) || 0)));
        mergedChapters[ch] = force ? val : Math.max(Number(mergedChapters[ch] || 0), val);
      });
    } else if (payload.status === 'unread' && mergedChapters) {
      mergedChapters = {};
    }

    const totalChapters =
      payload.total_chapters ||
      existing.total_chapters ||
      (mergedChapters ? Object.keys(mergedChapters).length : 0);

    let newProgress = prevProgress;
    let newStatus = prevStatus;

    if (payload.chapters && !payload.status) {
      const denom = Math.max(1, totalChapters || Object.keys(mergedChapters || {}).length || 1);
      let sum = 0;
      const chVals = Object.values(mergedChapters || {});
      chVals.forEach(function (v) {
        const n = Number(v) || 0;
        sum += n >= 90 ? 100 : n;
      });
      let rolled = Math.min(100, Math.round(sum / denom));
      if (rolled === 0 && chVals.some(function (v) { return Number(v) >= 10; })) {
        rolled = 1;
      }
      if (force) {
        newProgress = rolled;
        newStatus = deriveProgressStatus(newProgress, mergedChapters);
      } else {
        newProgress = Math.max(prevProgress, rolled);
        newStatus = prevStatus === 'read' ? 'read' : deriveProgressStatus(newProgress, mergedChapters);
      }
    } else if (payload.status) {
      newStatus = payload.status;
      if (typeof payload.progress === 'number') {
        newProgress = Math.max(0, Math.min(100, Math.round(payload.progress)));
      } else if (payload.status === 'read') {
        newProgress = 100;
      } else if (payload.status === 'unread') {
        newProgress = 0;
      }
    } else {
      if (typeof payload.progress === 'number') {
        const p = Math.max(0, Math.min(100, Math.round(payload.progress)));
        newProgress = force ? p : Math.max(prevProgress, p);
      }
      newStatus =
        !force && prevStatus === 'read'
          ? 'read'
          : deriveProgressStatus(newProgress, mergedChapters);
    }

    const hasOwn = Object.prototype.hasOwnProperty;
    const prevSectionId =
      typeof existing.last_section_id === 'string' && existing.last_section_id.trim()
        ? existing.last_section_id.trim()
        : '';
    const prevScrollPct =
      typeof existing.scroll_pct === 'number' && Number.isFinite(existing.scroll_pct)
        ? Math.max(0, Math.min(1, Math.round(existing.scroll_pct * 10000) / 10000))
        : null;
    const prevChapterSlug =
      typeof existing.last_chapter_slug === 'string' && existing.last_chapter_slug.trim()
        ? existing.last_chapter_slug.trim()
        : '';
    const prevChapterTitle =
      typeof existing.last_chapter_title === 'string' && existing.last_chapter_title.trim()
        ? existing.last_chapter_title.trim()
        : '';

    let nextSectionId = '';
    let nextScrollPct = null;
    let nextChapterSlug = '';
    let nextChapterTitle = '';

    if (newStatus !== 'unread') {
      if (hasOwn.call(payload, 'last_section_id')) {
        nextSectionId =
          typeof payload.last_section_id === 'string' ? payload.last_section_id.trim() : '';
      } else {
        nextSectionId = prevSectionId;
      }

      if (hasOwn.call(payload, 'scroll_pct')) {
        nextScrollPct =
          typeof payload.scroll_pct === 'number' && Number.isFinite(payload.scroll_pct)
            ? Math.max(0, Math.min(1, Math.round(payload.scroll_pct * 10000) / 10000))
            : null;
      } else {
        nextScrollPct = prevScrollPct;
      }

      if (hasOwn.call(payload, 'last_chapter_slug')) {
        nextChapterSlug =
          typeof payload.last_chapter_slug === 'string' ? payload.last_chapter_slug.trim() : '';
      } else {
        nextChapterSlug = prevChapterSlug;
      }

      if (hasOwn.call(payload, 'last_chapter_title')) {
        nextChapterTitle =
          typeof payload.last_chapter_title === 'string'
            ? payload.last_chapter_title.trim().slice(0, 200)
            : '';
      } else if (
        hasOwn.call(payload, 'last_chapter_slug') &&
        nextChapterSlug !== prevChapterSlug
      ) {
        nextChapterTitle = '';
      } else {
        nextChapterTitle = prevChapterTitle;
      }
    }

    const lastReadAt =
      typeof payload.last_read_at === 'string' && payload.last_read_at.trim()
        ? payload.last_read_at.trim()
        : new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

    const record = {
      status: newStatus,
      progress: newProgress,
      read_seconds: newSeconds,
      last_read_at: lastReadAt,
    };
    if (mergedChapters !== null) {
      record.chapters = mergedChapters;
      if (totalChapters > 0) record.total_chapters = totalChapters;
    }
    if (nextSectionId) record.last_section_id = nextSectionId;
    if (nextScrollPct !== null) record.scroll_pct = nextScrollPct;
    if (nextChapterSlug) record.last_chapter_slug = nextChapterSlug;
    if (nextChapterTitle) record.last_chapter_title = nextChapterTitle;

    map[slug] = record;
    writeLocalProgressMap(map);
    return record;
  }

  async function fetchProgressMap() {
    if (isReadonly) {
      return readLocalProgressMap();
    }
    try {
      const resp = await fetch('/api/progress', { cache: 'no-store' });
      if (!resp.ok) return {};
      const data = await resp.json();
      return data && typeof data === 'object' ? data : {};
    } catch (_) {
      return {};
    }
  }

  async function saveProgress(slug, payload, opts) {
    if (!slug) return null;
    if (isReadonly) {
      return mergeLocalProgress(slug, payload);
    }
    try {
      const fetchOpts = {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      };
      if (opts && opts.keepalive) {
        fetchOpts.keepalive = true;
      }
      const resp = await fetch('/api/progress/' + encodeURIComponent(slug), fetchOpts);
      if (!resp.ok) return null;
      return await resp.json().catch(function () { return null; });
    } catch (_) {
      return null;
    }
  }

  function formatReadingMinutes(seconds) {
    const mins = Math.floor((Number(seconds) || 0) / 60);
    return mins >= 1 ? '已阅读 ' + mins + ' 分钟' : '';
  }

  function formatRelativeTime(isoStr) {
    if (!isoStr || typeof isoStr !== 'string') return '';
    const ts = Date.parse(isoStr);
    if (Number.isNaN(ts)) return '';
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return '刚刚';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return diffMin + ' 分钟前';
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return diffHr + ' 小时前';
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 30) return diffDay + ' 天前';
    const diffMon = Math.floor(diffDay / 30);
    if (diffMon < 12) return diffMon + ' 个月前';
    return Math.floor(diffDay / 365) + ' 年前';
  }

  const SAFE_SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
  const SORT_STORAGE_KEY = 'talk-library-sort-v1';
  const VALID_SORTS = { published: true, recent_read: true, unread_first: true, added: true };

  const catalogEmpty = document.getElementById('catalog-empty');
  let refreshCatalogFilters = function () {};

  if (document.body.getAttribute('data-page') === 'index') {
    const topicChips = Array.from(document.querySelectorAll('.filter-chip[data-topic-filter]'));
    const catalogGrid = document.querySelector('.catalog-grid');
    const sortControl = document.querySelector('[data-sort-control]');
    const sortTrigger = document.getElementById('catalog-sort');
    const sortMenu = document.getElementById('catalog-sort-menu');
    const sortOptions = sortMenu
      ? Array.from(sortMenu.querySelectorAll('.sort-option[data-sort-option]'))
      : [];
    const continueShelf = document.getElementById('continue-shelf');
    const continueShelfGrid = document.getElementById('continue-shelf-grid');
    let activeTopic = 'all';
    let activeSort = 'published';
    let progressMap = {};
    let lastContinueSignature = null;
    let catalogOrderDirty = true;
    let sortResizeRaf = false;

    try {
      const savedSort = localStorage.getItem(SORT_STORAGE_KEY);
      if (savedSort && VALID_SORTS[savedSort]) {
        activeSort = savedSort;
      }
    } catch (_) {}

    function syncSortControlUI() {
      if (!sortTrigger) return;
      sortTrigger.setAttribute('data-sort-value', activeSort);
      let activeLabel = '';
      sortOptions.forEach(function (opt) {
        const val = opt.getAttribute('data-sort-option') || '';
        const isSel = val === activeSort;
        opt.classList.toggle('is-selected', isSel);
        opt.setAttribute('aria-selected', isSel ? 'true' : 'false');
        if (isSel) {
          const labelEl = opt.querySelector('.sort-option-label');
          activeLabel = labelEl ? labelEl.textContent.trim() : opt.textContent.trim();
        }
      });
      const triggerLabel = sortTrigger.querySelector('.sort-trigger-label');
      if (triggerLabel && activeLabel) {
        triggerLabel.textContent = activeLabel;
      }
    }

    function positionSortMenu() {
      if (!sortTrigger || !sortMenu || sortMenu.hidden) return;
      sortMenu.classList.remove('sort-menu--align-left');
      const trigRect = sortTrigger.getBoundingClientRect();
      const menuRect = sortMenu.getBoundingClientRect();
      const viewportW = window.innerWidth || document.documentElement.clientWidth || 0;
      if (
        trigRect.right - menuRect.width < 8 &&
        trigRect.left + menuRect.width <= viewportW - 8
      ) {
        sortMenu.classList.add('sort-menu--align-left');
      }
    }

    function setSortMenuOpen(open, restoreFocus) {
      if (!sortTrigger || !sortMenu) return;
      sortMenu.hidden = !open;
      sortTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        positionSortMenu();
      } else {
        sortMenu.classList.remove('sort-menu--align-left');
        if (restoreFocus) {
          sortTrigger.focus();
        }
      }
    }

    syncSortControlUI();

    function cmpStrDesc(a, b) {
      if (a === b) return 0;
      return a > b ? -1 : 1;
    }

    function cmpSlugAsc(a, b) {
      if (a === b) return 0;
      return a < b ? -1 : 1;
    }

    function cardSortMeta(card) {
      const slug = card.getAttribute('data-slug') || '';
      const addedAt = card.getAttribute('data-added-at') || '';
      const publishedAt = card.getAttribute('data-published-at') || addedAt;
      const status = card.getAttribute('data-status') || 'unread';
      const entry = progressMap[slug];
      const lastReadAt =
        entry && typeof entry.last_read_at === 'string' ? entry.last_read_at : '';
      const hasReadHistory = (status === 'reading' || status === 'read') && Boolean(lastReadAt);
      return {
        card: card,
        slug: slug,
        addedAt: addedAt,
        publishedAt: publishedAt,
        status: status,
        lastReadAt: lastReadAt,
        hasReadHistory: hasReadHistory,
      };
    }

    function cmpPublished(a, b) {
      return (
        cmpStrDesc(a.publishedAt, b.publishedAt) ||
        cmpStrDesc(a.addedAt, b.addedAt) ||
        cmpSlugAsc(a.slug, b.slug)
      );
    }

    function sortCatalogCards() {
      if (!catalogGrid) return;
      const cards = Array.from(catalogGrid.querySelectorAll('.talk-card'));
      if (cards.length <= 1) return;
      const mode = activeSort;
      const items = cards.map(cardSortMeta);

      items.sort(function (a, b) {
        if (mode === 'added') {
          return (
            cmpStrDesc(a.addedAt, b.addedAt) ||
            cmpStrDesc(a.publishedAt, b.publishedAt) ||
            cmpSlugAsc(a.slug, b.slug)
          );
        }
        if (mode === 'recent_read') {
          if (a.hasReadHistory !== b.hasReadHistory) {
            return a.hasReadHistory ? -1 : 1;
          }
          if (a.hasReadHistory) {
            return cmpStrDesc(a.lastReadAt, b.lastReadAt) || cmpPublished(a, b);
          }
          return cmpPublished(a, b);
        }
        if (mode === 'unread_first') {
          const rank = function (st) {
            if (st === 'reading') return 0;
            if (st === 'unread') return 1;
            return 2;
          };
          const ra = rank(a.status);
          const rb = rank(b.status);
          if (ra !== rb) return ra - rb;
          if (ra === 0 || ra === 2) {
            return cmpStrDesc(a.lastReadAt, b.lastReadAt) || cmpPublished(a, b);
          }
          return cmpPublished(a, b);
        }
        return cmpPublished(a, b);
      });

      let changed = false;
      for (let i = 0; i < items.length; i += 1) {
        if (items[i].card !== cards[i]) {
          changed = true;
          break;
        }
      }
      if (!changed) return;
      const frag = document.createDocumentFragment();
      items.forEach(function (item) {
        frag.appendChild(item.card);
      });
      catalogGrid.appendChild(frag);
    }

    function renderContinueShelf() {
      if (!continueShelf || !continueShelfGrid) return;
      const candidates = [];
      document.querySelectorAll('.talk-card').forEach(function (card) {
        const slug = card.getAttribute('data-slug') || '';
        const entry = progressMap[slug];
        if (!entry || entry.status !== 'reading') return;
        const pct = Math.max(1, Math.min(99, Math.round(Number(entry.progress) || 0)));
        const title =
          card.getAttribute('data-title') ||
          (card.querySelector('.card-title') ? card.querySelector('.card-title').textContent.trim() : slug);
        const kind = card.getAttribute('data-kind') || 'talk';
        const baseHref =
          card.getAttribute('data-href') ||
          (kind === 'book' ? 'books/' + slug + '/index.html' : 'talks/' + slug + '.html');
        const lastChSlug =
          typeof entry.last_chapter_slug === 'string' && SAFE_SLUG_RE.test(entry.last_chapter_slug)
            ? entry.last_chapter_slug
            : '';
        const href =
          kind === 'book' && lastChSlug ? 'books/' + slug + '/' + lastChSlug + '.html' : baseHref;
        const chapterLabel =
          kind === 'book'
            ? (typeof entry.last_chapter_title === 'string' && entry.last_chapter_title.trim()) ||
              lastChSlug
            : '';
        const addedAt = card.getAttribute('data-added-at') || '';
        const publishedAt = card.getAttribute('data-published-at') || addedAt;
        candidates.push({
          slug: slug,
          title: title,
          href: href,
          pct: pct,
          chapterLabel: chapterLabel,
          lastReadAt: typeof entry.last_read_at === 'string' ? entry.last_read_at : '',
          publishedAt: publishedAt,
        });
      });

      if (!candidates.length) {
        if (lastContinueSignature === '') return;
        lastContinueSignature = '';
        continueShelf.hidden = true;
        continueShelfGrid.removeAttribute('data-count');
        continueShelfGrid.innerHTML = '';
        return;
      }

      candidates.sort(function (a, b) {
        return (
          cmpStrDesc(a.lastReadAt, b.lastReadAt) ||
          cmpStrDesc(a.publishedAt, b.publishedAt) ||
          cmpSlugAsc(a.slug, b.slug)
        );
      });

      const topItems = candidates.slice(0, 3);
      const signature = topItems
        .map(function (item) {
          return [
            item.slug,
            item.href,
            item.pct,
            item.chapterLabel,
            formatRelativeTime(item.lastReadAt),
          ].join('|');
        })
        .join(';;');
      if (signature === lastContinueSignature) return;
      lastContinueSignature = signature;

      continueShelfGrid.setAttribute('data-count', String(topItems.length));
      continueShelfGrid.innerHTML = '';
      const frag = document.createDocumentFragment();
      topItems.forEach(function (item) {
        const link = document.createElement('a');
        link.className = 'continue-card';
        link.href = item.href;
        link.setAttribute('data-slug', item.slug);

        const main = document.createElement('span');
        main.className = 'continue-card-main';

        const titleEl = document.createElement('span');
        titleEl.className = 'continue-card-title';
        titleEl.textContent = item.title;
        main.appendChild(titleEl);

        if (item.chapterLabel) {
          const chEl = document.createElement('span');
          chEl.className = 'continue-card-chapter';
          chEl.textContent = item.chapterLabel;
          main.appendChild(chEl);
        }
        link.appendChild(main);

        const meta = document.createElement('span');
        meta.className = 'continue-card-meta';

        const pctEl = document.createElement('span');
        pctEl.className = 'continue-card-pct';
        pctEl.textContent = item.pct + '%';
        meta.appendChild(pctEl);

        const relTime = formatRelativeTime(item.lastReadAt);
        if (relTime) {
          const sep = document.createElement('span');
          sep.className = 'continue-card-sep';
          sep.setAttribute('aria-hidden', 'true');
          sep.textContent = '·';
          const timeEl = document.createElement('span');
          timeEl.className = 'continue-card-time';
          timeEl.textContent = relTime;
          meta.append(sep, timeEl);
        }

        const arrow = document.createElement('span');
        arrow.className = 'continue-card-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '→';
        meta.appendChild(arrow);
        link.appendChild(meta);

        const bar = document.createElement('span');
        bar.className = 'continue-card-bar';
        bar.setAttribute('aria-hidden', 'true');
        const fill = document.createElement('span');
        fill.className = 'continue-card-bar-fill';
        fill.style.width = Math.max(4, item.pct) + '%';
        bar.appendChild(fill);
        link.appendChild(bar);

        frag.appendChild(link);
      });
      continueShelfGrid.appendChild(frag);
      continueShelf.hidden = false;
    }

    function applyProgressToCards() {
      document.querySelectorAll('.talk-card').forEach(function (card) {
        const slug = card.getAttribute('data-slug') || '';
        const entry = progressMap[slug];
        const status =
          entry && (entry.status === 'reading' || entry.status === 'read')
            ? entry.status
            : 'unread';
        const pct = entry
          ? Math.max(0, Math.min(100, Math.round(Number(entry.progress) || 0)))
          : 0;

        card.setAttribute('data-status', status);

        const pill = card.querySelector('.card-status-pill');
        if (pill) {
          if (status === 'reading') {
            pill.hidden = false;
            pill.className = 'card-status-pill card-status-pill--reading';
            pill.textContent = '在读 · ' + Math.max(1, pct) + '%';
          } else if (status === 'read') {
            pill.hidden = false;
            pill.className = 'card-status-pill card-status-pill--read';
            pill.textContent = '已读 ✓';
          } else {
            pill.hidden = true;
            pill.className = 'card-status-pill';
            pill.textContent = '';
          }
        }

        const track = card.querySelector('.card-progress-track');
        const fill = card.querySelector('.card-progress-fill');
        if (track && fill) {
          if (status === 'reading') {
            track.hidden = false;
            fill.style.width = Math.max(4, Math.min(99, pct)) + '%';
          } else {
            track.hidden = true;
            fill.style.width = '0%';
          }
        }
      });
    }

    function cardMatchesTopic(card, topic) {
      if (topic === 'all') return true;
      const topics = (card.getAttribute('data-topics') || '').split(',').filter(Boolean);
      return topics.indexOf(topic) !== -1;
    }

    function applyCatalogFilters(opts) {
      const refreshData = !opts || opts.refreshData !== false;
      if (refreshData) {
        renderContinueShelf();
      }
      if (catalogOrderDirty) {
        sortCatalogCards();
        catalogOrderDirty = false;
      }
      let visible = 0;
      document.querySelectorAll('.talk-card').forEach(function (card) {
        const show = cardMatchesTopic(card, activeTopic);
        card.classList.toggle('is-hidden', !show);
        if (show) visible += 1;
      });
      if (catalogEmpty) {
        catalogEmpty.style.display = visible === 0 ? 'block' : 'none';
      }
    }

    refreshCatalogFilters = applyCatalogFilters;

    topicChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeTopic = chip.getAttribute('data-topic-filter') || 'all';
        topicChips.forEach(function (c) {
          const isAct = c === chip;
          c.classList.toggle('is-active', isAct);
          c.setAttribute('aria-pressed', isAct ? 'true' : 'false');
        });
        applyCatalogFilters({ refreshData: false });
      });
    });

    if (sortTrigger && sortMenu) {
      function selectSortMode(nextSort) {
        if (!VALID_SORTS[nextSort]) return;
        activeSort = nextSort;
        try {
          localStorage.setItem(SORT_STORAGE_KEY, activeSort);
        } catch (_) {}
        syncSortControlUI();
        catalogOrderDirty = false;
        sortCatalogCards();
      }

      sortTrigger.addEventListener('click', function () {
        const willOpen = sortMenu.hidden;
        setSortMenuOpen(willOpen, false);
        if (willOpen) {
          const activeOpt =
            sortOptions.find(function (o) {
              return o.getAttribute('data-sort-option') === activeSort;
            }) || sortOptions[0];
          if (activeOpt) activeOpt.focus();
        }
      });

      sortTrigger.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          setSortMenuOpen(true, false);
          const idx = e.key === 'ArrowUp' ? sortOptions.length - 1 : 0;
          if (sortOptions[idx]) sortOptions[idx].focus();
        }
      });

      sortOptions.forEach(function (opt, idx) {
        opt.addEventListener('click', function () {
          const nextSort = opt.getAttribute('data-sort-option') || '';
          selectSortMode(nextSort);
          setSortMenuOpen(false, true);
        });
        opt.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') {
            e.preventDefault();
            setSortMenuOpen(false, true);
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            const next = sortOptions[(idx + 1) % sortOptions.length];
            if (next) next.focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const prev = sortOptions[(idx - 1 + sortOptions.length) % sortOptions.length];
            if (prev) prev.focus();
          } else if (e.key === 'Home') {
            e.preventDefault();
            if (sortOptions[0]) sortOptions[0].focus();
          } else if (e.key === 'End') {
            e.preventDefault();
            if (sortOptions[sortOptions.length - 1]) sortOptions[sortOptions.length - 1].focus();
          } else if (e.key === 'Tab') {
            setSortMenuOpen(false, false);
          }
        });
      });

      document.addEventListener('click', function (e) {
        if (!sortMenu.hidden && sortControl && !sortControl.contains(e.target)) {
          setSortMenuOpen(false, false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !sortMenu.hidden) {
          setSortMenuOpen(false, true);
        }
      });

      window.addEventListener(
        'resize',
        function () {
          if (sortMenu.hidden || sortResizeRaf) return;
          sortResizeRaf = true;
          window.requestAnimationFrame(function () {
            sortResizeRaf = false;
            positionSortMenu();
          });
        },
        { passive: true }
      );
    }

    async function syncIndexProgress() {
      progressMap = await fetchProgressMap();
      applyProgressToCards();
      catalogOrderDirty = true;
      applyCatalogFilters({ refreshData: true });
    }

    syncIndexProgress();
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) syncIndexProgress();
    });
  }

  const pageKind = document.body.getAttribute('data-page') || '';
  if (pageKind === 'reader' || pageKind === 'book-toc') {
    const readToggleBtn = document.getElementById('read-status-toggle');
    const readTimeNote = document.getElementById('read-time-note');
    const bookContinueLink = document.getElementById('book-continue-link');
    const bookStartLink = document.getElementById('book-start-link');
    const readerBarEl = document.querySelector('.reader-bar');
    const bookSlug = document.body.getAttribute('data-book-slug') || '';
    const chapterSlug = document.body.getAttribute('data-chapter-slug') || '';
    const chapterTitle = document.body.getAttribute('data-chapter-title') || '';
    const totalChapters = parseInt(document.body.getAttribute('data-total-chapters') || '0', 10) || 0;
    const isBookChapter = pageKind === 'reader' && Boolean(bookSlug && chapterSlug);
    const isBookToc = pageKind === 'book-toc';
    const progressSlug = isBookChapter
      ? bookSlug
      : (document.body.getAttribute('data-slug') || '');

    let currentStatus = 'unread';
    let currentProgress = 0;
    let currentSectionId = '';
    let currentScrollPct = 0;
    let savedSeconds = 0;
    let pendingSeconds = 0;
    let dirtyProgress = false;
    let dirtyPosition = false;
    let progressLoaded = false;
    let isAutoResuming = false;
    let hashAnchorScrollY = null;
    let autoTrackPaused = false;
    let activeSince =
      pageKind === 'reader' && document.visibilityState === 'visible' ? Date.now() : null;
    let scrollSaveTimer = null;
    let scrollRaf = false;
    const articleEl = document.querySelector('.editorial-article');
    let cachedBarHeight = readerBarEl ? readerBarEl.offsetHeight || 56 : 56;

    function getTrackableSections() {
      if (isBookChapter) {
        const blocks = Array.from(
          document.querySelectorAll('.book-prose .book-block[id], .book-prose .book-subheading[id]')
        );
        if (blocks.length) return blocks;
        return Array.from(document.querySelectorAll('.book-prose .book-section[id]'));
      }
      return Array.from(document.querySelectorAll('.editorial-article section.entry[id]'));
    }

    const trackableSections = getTrackableSections();

    function detectVisibleSectionId() {
      if (!trackableSections.length) return '';
      const triggerY = cachedBarHeight + 48;
      let visibleId = '';
      for (let i = 0; i < trackableSections.length; i += 1) {
        if (trackableSections[i].getBoundingClientRect().top <= triggerY) {
          visibleId = trackableSections[i].id;
        } else {
          break;
        }
      }
      return visibleId;
    }

    function showResumeToast() {
      const existing = document.getElementById('resume-toast');
      if (existing) existing.remove();

      const toast = document.createElement('div');
      toast.className = 'resume-toast';
      toast.id = 'resume-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');

      const text = document.createElement('span');
      text.className = 'resume-toast-text';
      text.textContent = '已回到上次阅读位置';

      const sep = document.createElement('span');
      sep.className = 'resume-toast-sep';
      sep.setAttribute('aria-hidden', 'true');

      const topBtn = document.createElement('button');
      topBtn.type = 'button';
      topBtn.className = 'resume-toast-action';
      topBtn.textContent = '回到顶部';

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'resume-toast-close';
      closeBtn.setAttribute('aria-label', '关闭提示');
      closeBtn.innerHTML =
        '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
        '<path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg>';

      toast.append(text, sep, topBtn, closeBtn);
      document.body.appendChild(toast);

      let hideTimer = null;
      let dismissed = false;

      function dismiss(immediate) {
        if (dismissed) return;
        dismissed = true;
        if (hideTimer) {
          clearTimeout(hideTimer);
          hideTimer = null;
        }
        if (immediate) {
          toast.remove();
          return;
        }
        toast.classList.add('is-leaving');
        window.setTimeout(function () {
          toast.remove();
        }, 220);
      }

      function armAutoDismiss() {
        if (dismissed) return;
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = window.setTimeout(function () {
          dismiss(false);
        }, 5500);
      }

      topBtn.addEventListener('click', function () {
        dismiss(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      closeBtn.addEventListener('click', function () {
        dismiss(true);
      });

      toast.addEventListener('mouseenter', function () {
        if (hideTimer) {
          clearTimeout(hideTimer);
          hideTimer = null;
        }
      });
      toast.addEventListener('mouseleave', armAutoDismiss);
      toast.addEventListener('focusin', function () {
        if (hideTimer) {
          clearTimeout(hideTimer);
          hideTimer = null;
        }
      });
      toast.addEventListener('focusout', armAutoDismiss);

      armAutoDismiss();
    }

    function renderReadControls() {
      if (readToggleBtn) {
        const isRead = currentStatus === 'read';
        readToggleBtn.classList.toggle('is-read', isRead);
        readToggleBtn.setAttribute('aria-pressed', isRead ? 'true' : 'false');
        if (isBookChapter) {
          readToggleBtn.textContent = isRead ? '✓ 本章已读 · 标为未读' : '本章标为已读';
        } else {
          readToggleBtn.textContent = isRead ? '✓ 已读 · 标为未读' : '标为已读';
        }
      }
      if (readTimeNote) {
        const label = formatReadingMinutes(savedSeconds + pendingSeconds);
        if (label) {
          readTimeNote.textContent = label;
          readTimeNote.hidden = false;
        } else {
          readTimeNote.textContent = '';
          readTimeNote.hidden = true;
        }
      }
    }

    function renderBookTocChapters(entry) {
      if (!isBookToc) return;
      const chaptersMap =
        entry && entry.chapters && typeof entry.chapters === 'object' ? entry.chapters : {};
      const wholeBookRead = entry && entry.status === 'read';
      const lastChSlug =
        entry &&
        entry.status === 'reading' &&
        typeof entry.last_chapter_slug === 'string' &&
        SAFE_SLUG_RE.test(entry.last_chapter_slug)
          ? entry.last_chapter_slug
          : '';
      let matchedContinueItem = null;

      document.querySelectorAll('.book-toc-item[data-chapter-slug]').forEach(function (item) {
        const ch = item.getAttribute('data-chapter-slug') || '';
        const isLast = Boolean(lastChSlug && ch === lastChSlug);
        item.classList.toggle('is-last-read', isLast);
        if (isLast) matchedContinueItem = item;
        const badge = item.querySelector('.book-toc-status');
        if (!badge) return;
        const pct = Math.max(0, Math.min(100, Math.round(Number(chaptersMap[ch]) || 0)));
        if (pct >= 90 || wholeBookRead) {
          badge.hidden = false;
          badge.className = 'book-toc-status book-toc-status--read';
          badge.textContent = '已读 ✓';
        } else if (pct >= 10) {
          badge.hidden = false;
          badge.className = 'book-toc-status book-toc-status--reading';
          badge.textContent = pct + '%';
        } else {
          badge.hidden = true;
          badge.className = 'book-toc-status';
          badge.textContent = '';
        }
      });

      if (bookContinueLink) {
        if (matchedContinueItem && lastChSlug) {
          const titleEl = matchedContinueItem.querySelector('.book-toc-title');
          const chLabel =
            (titleEl ? titleEl.textContent.trim() : '') ||
            (entry && typeof entry.last_chapter_title === 'string' ? entry.last_chapter_title.trim() : '') ||
            lastChSlug;
          bookContinueLink.href = lastChSlug + '.html';
          bookContinueLink.innerHTML = '';

          const body = document.createElement('span');
          body.className = 'book-continue-body';

          const kicker = document.createElement('span');
          kicker.className = 'book-continue-kicker';
          kicker.textContent = '继续阅读';

          const chSpan = document.createElement('span');
          chSpan.className = 'book-continue-chapter';
          chSpan.textContent = chLabel;

          body.append(kicker, chSpan);

          const arrow = document.createElement('span');
          arrow.className = 'book-continue-arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.textContent = '→';

          bookContinueLink.append(body, arrow);
          bookContinueLink.hidden = false;
          if (bookStartLink) {
            bookStartLink.classList.remove('btn-primary', 'btn-ghost');
            bookStartLink.classList.add('book-restart-link');
            bookStartLink.textContent = '从头阅读';
          }
        } else {
          bookContinueLink.hidden = true;
          bookContinueLink.innerHTML = '';
          if (bookStartLink) {
            bookStartLink.classList.remove('btn-ghost', 'book-restart-link');
            bookStartLink.classList.add('btn-primary');
            bookStartLink.textContent = '开始阅读 →';
          }
        }
      }
    }

    function harvestActiveSeconds() {
      if (pageKind !== 'reader' || activeSince === null) return;
      const now = Date.now();
      const elapsed = Math.floor((now - activeSince) / 1000);
      if (elapsed > 0) {
        pendingSeconds += elapsed;
        activeSince += elapsed * 1000;
      }
    }

    function computeScrollRatio() {
      if (!articleEl) return 0;
      const rect = articleEl.getBoundingClientRect();
      const articleTop = rect.top + window.scrollY;
      const articleHeight = articleEl.offsetHeight;
      const vh = window.innerHeight;
      if (articleHeight <= vh) {
        return window.scrollY > 0 ? 1 : 0;
      }
      const startY = Math.max(0, articleTop - 80);
      const endY = Math.max(startY + 1, articleTop + articleHeight - vh);
      const ratio = (window.scrollY - startY) / (endY - startY);
      return Math.max(0, Math.min(1, Math.round(ratio * 10000) / 10000));
    }

    async function flushProgress(useKeepalive) {
      if (!progressSlug) return;
      harvestActiveSeconds();
      if (!dirtyProgress && !dirtyPosition && pendingSeconds <= 0) return;

      const delta = pendingSeconds;
      const payload = { read_seconds_delta: delta };
      if (dirtyProgress || dirtyPosition) {
        if (isBookChapter) {
          payload.chapters = {};
          payload.chapters[chapterSlug] = currentProgress;
          if (totalChapters > 0) payload.total_chapters = totalChapters;
          payload.last_chapter_slug = chapterSlug;
          if (chapterTitle) payload.last_chapter_title = chapterTitle;
        } else {
          payload.progress = currentProgress;
        }
        payload.scroll_pct = currentScrollPct;
        if (currentSectionId) {
          payload.last_section_id = currentSectionId;
        }
      }
      pendingSeconds = 0;
      dirtyProgress = false;
      dirtyPosition = false;

      const res = await saveProgress(progressSlug, payload, { keepalive: Boolean(useKeepalive) });
      if (res && typeof res.read_seconds === 'number') {
        savedSeconds = res.read_seconds;
        renderReadControls();
      } else {
        savedSeconds += delta;
      }
    }

    function scheduleProgressFlush(delayMs) {
      if (scrollSaveTimer) clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(function () {
        scrollSaveTimer = null;
        flushProgress(false);
      }, delayMs);
    }

    function handleReaderScroll() {
      scrollRaf = false;
      if (!progressLoaded || autoTrackPaused || isAutoResuming || window.scrollY <= 24) return;
      if (hashAnchorScrollY !== null) {
        if (Math.abs(window.scrollY - hashAnchorScrollY) < 48) return;
        hashAnchorScrollY = null;
      }
      const ratio = computeScrollRatio();
      const pct = Math.round(ratio * 100);
      const secId = detectVisibleSectionId();

      const prevStatus = currentStatus;
      let statusChanged = false;
      if (pct > currentProgress) {
        currentProgress = pct;
        if (pct >= 90) {
          currentStatus = 'read';
        } else if (pct >= 10 && currentStatus !== 'read') {
          currentStatus = 'reading';
        }
        dirtyProgress = true;
        statusChanged = currentStatus !== prevStatus;
      }

      if (currentStatus === 'reading' || dirtyProgress) {
        if (secId !== currentSectionId || Math.abs(ratio - currentScrollPct) >= 0.02) {
          currentSectionId = secId;
          currentScrollPct = ratio;
          dirtyPosition = true;
        }
      }

      if (!dirtyProgress && !dirtyPosition) return;
      if (statusChanged) {
        renderReadControls();
        scheduleProgressFlush(250);
      } else {
        scheduleProgressFlush(1200);
      }
    }

    function tryAutoResume(entry) {
      if (pageKind !== 'reader') return;
      if (window.location.hash || window.scrollY >= 40) return;
      if (currentStatus !== 'reading') return;
      if (isBookChapter && entry.status === 'read') return;

      let savedSectionId = '';
      let savedScrollPct = 0;
      if (isBookChapter) {
        if (entry.last_chapter_slug === chapterSlug) {
          savedSectionId =
            typeof entry.last_section_id === 'string' ? entry.last_section_id.trim() : '';
          savedScrollPct =
            typeof entry.scroll_pct === 'number' && Number.isFinite(entry.scroll_pct)
              ? entry.scroll_pct
              : currentProgress / 100;
        } else {
          savedScrollPct = currentProgress / 100;
        }
      } else {
        savedSectionId =
          typeof entry.last_section_id === 'string' ? entry.last_section_id.trim() : '';
        savedScrollPct =
          typeof entry.scroll_pct === 'number' && Number.isFinite(entry.scroll_pct)
            ? entry.scroll_pct
            : currentProgress / 100;
      }

      const sections = getTrackableSections();
      const firstSectionId = sections.length ? sections[0].id : '';
      const targetEl = savedSectionId ? document.getElementById(savedSectionId) : null;
      const hasSectionBeyondFirst = Boolean(
        targetEl && savedSectionId && savedSectionId !== firstSectionId
      );
      if (!hasSectionBeyondFirst && savedScrollPct < 0.03) return;

      window.requestAnimationFrame(function () {
        if (window.location.hash || window.scrollY >= 40) return;
        let targetY = 0;
        if (hasSectionBeyondFirst && targetEl) {
          const barHeight = readerBarEl ? readerBarEl.getBoundingClientRect().height : 56;
          targetY = Math.max(
            0,
            Math.round(targetEl.getBoundingClientRect().top + window.scrollY - barHeight - 20)
          );
        } else {
          const article = document.querySelector('.editorial-article');
          if (!article) return;
          const rect = article.getBoundingClientRect();
          const articleTop = rect.top + window.scrollY;
          const startY = Math.max(0, articleTop - 80);
          const endY = Math.max(
            startY + 1,
            articleTop + article.offsetHeight - window.innerHeight
          );
          targetY = Math.max(
            0,
            Math.round(startY + Math.min(0.98, savedScrollPct) * (endY - startY))
          );
        }
        if (targetY < 40) return;
        isAutoResuming = true;
        window.scrollTo({ top: targetY, behavior: 'auto' });
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            isAutoResuming = false;
          });
        });
        showResumeToast();
      });
    }

    async function initReaderProgress() {
      if (!progressSlug) return;
      const map = await fetchProgressMap();
      const entry = map[progressSlug] || {};
      savedSeconds = Number(entry.read_seconds || 0);
      if (isBookChapter) {
        const chMap =
          entry.chapters && typeof entry.chapters === 'object' ? entry.chapters : {};
        currentProgress = Math.max(0, Math.min(100, Math.round(Number(chMap[chapterSlug]) || 0)));
        currentStatus =
          currentProgress >= 90 ? 'read' : currentProgress >= 10 ? 'reading' : 'unread';
        if (entry.last_chapter_slug === chapterSlug) {
          currentSectionId =
            typeof entry.last_section_id === 'string' ? entry.last_section_id.trim() : '';
          currentScrollPct =
            typeof entry.scroll_pct === 'number' && Number.isFinite(entry.scroll_pct)
              ? entry.scroll_pct
              : currentProgress / 100;
        } else {
          currentScrollPct = currentProgress / 100;
        }
      } else {
        currentProgress = Math.max(0, Math.min(100, Math.round(Number(entry.progress) || 0)));
        currentStatus =
          entry.status === 'read' || entry.status === 'reading' ? entry.status : 'unread';
        currentSectionId =
          typeof entry.last_section_id === 'string' ? entry.last_section_id.trim() : '';
        currentScrollPct =
          typeof entry.scroll_pct === 'number' && Number.isFinite(entry.scroll_pct)
            ? entry.scroll_pct
            : currentProgress / 100;
      }
      if (pageKind === 'reader' && window.location.hash) {
        hashAnchorScrollY = window.scrollY;
      }
      progressLoaded = true;
      renderReadControls();
      renderBookTocChapters(entry);
      tryAutoResume(entry);
    }

    if (readToggleBtn && progressSlug) {
      readToggleBtn.addEventListener('click', async function () {
        harvestActiveSeconds();
        const markRead = currentStatus !== 'read';
        const delta = pendingSeconds;
        pendingSeconds = 0;
        dirtyProgress = false;
        dirtyPosition = false;
        if (scrollSaveTimer) {
          clearTimeout(scrollSaveTimer);
          scrollSaveTimer = null;
        }

        if (markRead) {
          autoTrackPaused = false;
          currentProgress = 100;
          currentStatus = 'read';
          currentScrollPct = 1;
        } else {
          autoTrackPaused = true;
          currentProgress = 0;
          currentStatus = 'unread';
          currentSectionId = '';
          currentScrollPct = 0;
        }
        renderReadControls();

        let payload;
        if (isBookChapter) {
          payload = {
            chapters: {},
            total_chapters: totalChapters || undefined,
            last_chapter_slug: markRead ? chapterSlug : '',
            last_chapter_title: markRead ? chapterTitle : '',
            last_section_id: '',
            scroll_pct: currentScrollPct,
            read_seconds_delta: delta,
            force: true,
          };
          payload.chapters[chapterSlug] = currentProgress;
        } else {
          payload = {
            status: currentStatus,
            progress: currentProgress,
            read_seconds_delta: delta,
            force: true,
          };
          if (isBookToc && totalChapters > 0) {
            payload.total_chapters = totalChapters;
          }
        }
        const updated = await saveProgress(progressSlug, payload);
        if (updated) {
          if (typeof updated.read_seconds === 'number') {
            savedSeconds = updated.read_seconds;
          }
          renderReadControls();
          if (isBookToc) {
            renderBookTocChapters(updated);
          }
        }
      });
    }

    if (pageKind === 'reader' && progressSlug) {
      window.addEventListener(
        'scroll',
        function () {
          if (scrollRaf) return;
          scrollRaf = true;
          window.requestAnimationFrame(handleReaderScroll);
        },
        { passive: true }
      );

      if (readerBarEl) {
        window.addEventListener(
          'resize',
          function () {
            cachedBarHeight = readerBarEl.offsetHeight || 56;
          },
          { passive: true }
        );
      }

      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') {
          harvestActiveSeconds();
          flushProgress(true);
          activeSince = null;
        } else {
          activeSince = Date.now();
        }
      });

      window.addEventListener('pagehide', function () {
        harvestActiveSeconds();
        flushProgress(true);
      });

      setInterval(function () {
        if (document.visibilityState !== 'visible') return;
        harvestActiveSeconds();
        renderReadControls();
        if (pendingSeconds >= 10 || dirtyProgress || dirtyPosition) {
          flushProgress(false);
        }
      }, 10000);
    }

    initReaderProgress();
  }

  const langBtns = Array.from(document.querySelectorAll('.lang-btn[data-lang-set]'));
  if (langBtns.length) {
    function applyLang(mode, persist) {
      root.setAttribute('data-lang', mode);
      langBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-lang-set') === mode);
      });
      if (persist) {
        try {
          localStorage.setItem(LANG_KEY, mode);
        } catch (_) {}
      }
    }

    let savedLang = null;
    try {
      savedLang = localStorage.getItem(LANG_KEY);
    } catch (_) {}
    if (savedLang && ['both', 'zh', 'en'].indexOf(savedLang) !== -1) {
      applyLang(savedLang, false);
    }
    langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang-set') || 'both', true);
      });
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  const shotBtns = Array.from(document.querySelectorAll('button.shot'));

  if (lightbox && lbImg && shotBtns.length) {
    let lbIdx = 0;

    function openLightbox(idx) {
      const total = shotBtns.length;
      lbIdx = ((idx % total) + total) % total;
      const btn = shotBtns[lbIdx];
      const img = btn.querySelector('img');
      if (!img) return;
      lbImg.src = img.getAttribute('src') || '';
      lbImg.alt = img.getAttribute('alt') || '';
      if (lbCap) {
        lbCap.textContent = btn.getAttribute('data-caption') || '';
      }
      if (lbPrev) lbPrev.hidden = total <= 1;
      if (lbNext) lbNext.hidden = total <= 1;
      lightbox.hidden = false;
    }

    function closeLightbox() {
      lightbox.hidden = true;
    }

    shotBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        openLightbox(idx);
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { openLightbox(lbIdx - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { openLightbox(lbIdx + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') openLightbox(lbIdx - 1);
      else if (e.key === 'ArrowRight') openLightbox(lbIdx + 1);
    });
  }

  function updateArchiveNavCount(count) {
    const link = document.getElementById('archive-link');
    if (!link) return;
    let badge = document.getElementById('archive-count');
    if (typeof count === 'number' && count > 0) {
      if (!badge) {
        link.appendChild(document.createTextNode(' '));
        badge = document.createElement('span');
        badge.className = 'archive-count';
        badge.id = 'archive-count';
        link.appendChild(badge);
      }
      badge.textContent = String(count);
    } else if (badge) {
      badge.remove();
    }
  }

  function updateArchivePageState(count) {
    const pageCount = document.getElementById('archive-page-count');
    if (pageCount && typeof count === 'number') {
      pageCount.textContent = count + ' 篇';
    }
    const emptyEl = document.getElementById('archive-empty');
    if (emptyEl && document.querySelectorAll('.archive-item').length === 0) {
      emptyEl.style.display = 'block';
    }
  }

  if (!isReadonly) {
    document.addEventListener('click', async function (e) {
      const btn = e.target.closest('.js-archive-item');
      if (!btn || btn.disabled) return;
      e.preventDefault();
      const slug = btn.getAttribute('data-slug') || '';
      if (!slug) return;
      const origLabel = btn.textContent;
      btn.disabled = true;
      btn.textContent = '归档中...';
      try {
        const resp = await fetch('/api/archive/' + encodeURIComponent(slug), {
          method: 'POST',
        });
        const data = await resp.json().catch(function () { return {}; });
        if (!resp.ok) {
          throw new Error(data.error || '归档失败（HTTP ' + resp.status + '）');
        }
        const card = document.querySelector('.talk-card[data-slug="' + CSS.escape(slug) + '"]');
        if (card) card.remove();
        const countBadge = document.getElementById('talk-count');
        if (countBadge && typeof data.remaining === 'number') {
          countBadge.textContent = data.remaining + ' 篇';
        }
        updateArchiveNavCount(data.archived_count);
        refreshCatalogFilters();
      } catch (err) {
        btn.disabled = false;
        btn.textContent = origLabel;
        window.alert(err && err.message ? err.message : '无法连接本地服务');
      }
    });

    document.addEventListener('click', async function (e) {
      const btn = e.target.closest('.js-restore-item');
      if (!btn || btn.disabled) return;
      e.preventDefault();
      const slug = btn.getAttribute('data-slug') || '';
      if (!slug) return;
      const origLabel = btn.textContent;
      btn.disabled = true;
      btn.textContent = '还原中...';
      try {
        const resp = await fetch('/api/archive/' + encodeURIComponent(slug) + '/restore', {
          method: 'POST',
        });
        const data = await resp.json().catch(function () { return {}; });
        if (!resp.ok) {
          throw new Error(data.error || '还原失败（HTTP ' + resp.status + '）');
        }
        const row = document.querySelector('.archive-item[data-slug="' + CSS.escape(slug) + '"]');
        if (row) row.remove();
        updateArchivePageState(data.archived_count);
      } catch (err) {
        btn.disabled = false;
        btn.textContent = origLabel;
        window.alert(err && err.message ? err.message : '无法连接本地服务');
      }
    });
  }

  const deleteModal = document.getElementById('delete-modal');
  const deleteBody = document.getElementById('delete-modal-body');
  const deleteError = document.getElementById('delete-modal-error');
  const deleteCancel = document.getElementById('delete-cancel');
  const deleteConfirm = document.getElementById('delete-confirm');

  if (!isReadonly && deleteModal && deleteBody && deleteConfirm) {
    let pendingDelete = null;

    function openDeleteModal(slug, title) {
      pendingDelete = { slug: slug, title: title };
      deleteBody.textContent =
        '确认永久删除《' + title + '》？删除后资料将移至回收站并从归档列表移除。';
      if (deleteError) {
        deleteError.hidden = true;
        deleteError.textContent = '';
      }
      deleteConfirm.disabled = false;
      deleteConfirm.textContent = '永久删除';
      deleteModal.hidden = false;
    }

    function closeDeleteModal() {
      pendingDelete = null;
      deleteModal.hidden = true;
    }

    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.js-perm-delete-item');
      if (!btn) return;
      e.preventDefault();
      openDeleteModal(
        btn.getAttribute('data-slug') || '',
        btn.getAttribute('data-title') || ''
      );
    });

    if (deleteCancel) deleteCancel.addEventListener('click', closeDeleteModal);
    deleteModal.addEventListener('click', function (e) {
      if (e.target === deleteModal) closeDeleteModal();
    });
    document.addEventListener('keydown', function (e) {
      if (!deleteModal.hidden && e.key === 'Escape') closeDeleteModal();
    });

    deleteConfirm.addEventListener('click', async function () {
      if (!pendingDelete || !pendingDelete.slug) return;
      const target = pendingDelete;
      deleteConfirm.disabled = true;
      deleteConfirm.textContent = '删除中...';
      if (deleteError) {
        deleteError.hidden = true;
        deleteError.textContent = '';
      }

      try {
        const resp = await fetch('/api/archive/' + encodeURIComponent(target.slug), {
          method: 'DELETE',
        });
        const data = await resp.json().catch(function () { return {}; });
        if (!resp.ok) {
          throw new Error(data.error || '删除失败（HTTP ' + resp.status + '）');
        }
        closeDeleteModal();
        const row = document.querySelector(
          '.archive-item[data-slug="' + CSS.escape(target.slug) + '"]'
        );
        if (row) row.remove();
        updateArchivePageState(data.archived_count);
      } catch (err) {
        deleteConfirm.disabled = false;
        deleteConfirm.textContent = '永久删除';
        if (deleteError) {
          deleteError.textContent = err && err.message ? err.message : '无法连接本地服务';
          deleteError.hidden = false;
        }
      }
    });
  }

  const pageType = document.body.getAttribute('data-page');
  const talkSlug = document.body.getAttribute('data-slug');
  if (!isReadonly && (pageType === 'reader' || pageType === 'book-toc') && talkSlug) {
    let annotations = [];
    let pendingSelection = null;
    let activeAnnId = null;
    let activeAnchorRect = null;
    let popoverMode = 'closed';
    let selectionTimer = null;
    let hoverOpenTimer = null;
    let hoverCloseTimer = null;
    let pendingHoverAnnId = null;
    const MAX_QUOTE_LEN = 2000;
    const HOVER_OPEN_DELAY_MS = 100;
    const HOVER_CLOSE_DELAY_MS = 200;

    const selPill = document.createElement('div');
    selPill.className = 'ann-sel-pill';
    selPill.setAttribute('role', 'toolbar');
    selPill.setAttribute('aria-label', '选中批注');
    selPill.hidden = true;

    const selBtn = document.createElement('button');
    selBtn.type = 'button';
    selBtn.className = 'ann-sel-btn';
    selBtn.textContent = '批注';

    selPill.appendChild(selBtn);
    document.body.appendChild(selPill);

    const popover = document.createElement('div');
    popover.className = 'ann-popover';
    popover.setAttribute('role', 'dialog');
    popover.setAttribute('aria-label', '批注');
    popover.hidden = true;
    document.body.appendChild(popover);

    function formatShortTime(iso) {
      if (!iso) return '';
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      return y + '-' + m + '-' + day + ' ' + hh + ':' + mm;
    }

    function headerBottomOffset() {
      const bar = document.querySelector('.reader-bar');
      if (!bar) return 10;
      const rect = bar.getBoundingClientRect();
      return Math.max(10, Math.ceil(rect.bottom) + 8);
    }

    function positionFloating(el, anchorRect) {
      if (!anchorRect) return;
      const margin = 10;
      const topLimit = headerBottomOffset();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const prevVis = el.style.visibility;
      el.style.visibility = 'hidden';
      el.hidden = false;
      const er = el.getBoundingClientRect();
      let left = anchorRect.left + anchorRect.width / 2 - er.width / 2;
      left = Math.max(margin, Math.min(vw - er.width - margin, left));
      let top = anchorRect.top - er.height - 8;
      if (top < topLimit) {
        top = anchorRect.bottom + 8;
      }
      top = Math.max(margin, Math.min(vh - er.height - margin, top));
      el.style.left = Math.round(left) + 'px';
      el.style.top = Math.round(top) + 'px';
      el.style.visibility = prevVis;
    }

    function positionSelectionPill(anchorRect) {
      if (!anchorRect) return;
      const margin = 12;
      const topLimit = headerBottomOffset();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isTouchOrNarrow =
        vw <= 780 ||
        (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      const gap = isTouchOrNarrow ? 12 : 10;
      const prevVis = selPill.style.visibility;
      selPill.style.visibility = 'hidden';
      selPill.hidden = false;
      const er = selPill.getBoundingClientRect();
      let left = anchorRect.left + anchorRect.width / 2 - er.width / 2;
      left = Math.max(margin, Math.min(vw - er.width - margin, left));
      const overflowsBottom = anchorRect.bottom + er.height + 16 > vh;
      let top = overflowsBottom
        ? anchorRect.top - er.height - 10
        : anchorRect.bottom + gap;
      if (top < topLimit) {
        top = overflowsBottom
          ? topLimit
          : Math.min(vh - er.height - margin, anchorRect.bottom + gap);
      }
      top = Math.max(margin, Math.min(vh - er.height - margin, top));

      if (vw <= 780) {
        const outlineBtn = document.getElementById('outline-toggle');
        if (outlineBtn && !outlineBtn.hidden) {
          const or = outlineBtn.getBoundingClientRect();
          const pad = 8;
          const overlapsX = left + er.width + pad > or.left && left < or.right + pad;
          const overlapsY = top + er.height + pad > or.top && top < or.bottom + pad;
          if (overlapsX && overlapsY) {
            left = Math.max(margin, or.left - er.width - pad);
          }
        }
      }

      selPill.style.left = Math.round(left) + 'px';
      selPill.style.top = Math.round(top) + 'px';
      selPill.style.visibility = prevVis;
    }

    function hidePill() {
      selPill.hidden = true;
      pendingSelection = null;
    }

    function clearHoverOpenTimer() {
      if (hoverOpenTimer) {
        window.clearTimeout(hoverOpenTimer);
        hoverOpenTimer = null;
      }
      pendingHoverAnnId = null;
    }

    function clearHoverCloseTimer() {
      if (hoverCloseTimer) {
        window.clearTimeout(hoverCloseTimer);
        hoverCloseTimer = null;
      }
    }

    function clearHoverTimers() {
      clearHoverOpenTimer();
      clearHoverCloseTimer();
    }

    function setPopoverMode(mode) {
      popoverMode = mode;
      if (mode === 'closed') {
        popover.removeAttribute('data-mode');
      } else {
        popover.setAttribute('data-mode', mode);
      }
    }

    function isHoverCapableMouse(e) {
      if (!e || e.pointerType !== 'mouse') return false;
      if (window.matchMedia && !window.matchMedia('(any-hover: hover)').matches) {
        return false;
      }
      return true;
    }

    function findAnnotationById(annId) {
      if (!annId) return null;
      return (
        annotations.find(function (item) {
          return item.id === annId;
        }) || null
      );
    }

    function hasSelectionOutsidePopover() {
      const sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return false;
      if (sel.toString().trim().length === 0) return false;
      const range = sel.getRangeAt(0);
      const startEl =
        range.startContainer.nodeType === Node.ELEMENT_NODE
          ? range.startContainer
          : range.startContainer.parentElement;
      if (startEl && startEl.closest('.ann-popover')) return false;
      return true;
    }

    function canTriggerHoverPreview() {
      if (popoverMode !== 'closed' && popoverMode !== 'hover-view') return false;
      if (!selPill.hidden) return false;
      if (hasSelectionOutsidePopover()) return false;
      return true;
    }

    function setActiveMark(annId) {
      document
        .querySelectorAll('.ann-mark.is-active, .ann-legacy-dot.is-active')
        .forEach(function (el) {
          el.classList.remove('is-active');
        });
      if (!annId) return;
      const escaped = CSS.escape(annId);
      document
        .querySelectorAll(
          '.ann-mark[data-ann-id="' + escaped + '"], .ann-legacy-dot[data-ann-id="' + escaped + '"]'
        )
        .forEach(function (el) {
          el.classList.add('is-active');
        });
    }

    function hidePopover() {
      clearHoverTimers();
      popover.hidden = true;
      popover.innerHTML = '';
      activeAnnId = null;
      activeAnchorRect = null;
      setPopoverMode('closed');
      setActiveMark(null);
    }

    function closestBlock(node) {
      if (!node) return null;
      const el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
      return el ? el.closest('[data-block-id]') : null;
    }

    function getSelectionContext() {
      const sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
      const range = sel.getRangeAt(0);
      const startEl =
        range.startContainer.nodeType === Node.ELEMENT_NODE
          ? range.startContainer
          : range.startContainer.parentElement;
      if (!startEl) return null;
      if (
        startEl.closest('.ann-popover, .ann-sel-pill, input, textarea, [contenteditable="true"]')
      ) {
        return null;
      }
      const startBlock = closestBlock(range.startContainer);
      const endBlock = closestBlock(range.endContainer);
      if (!startBlock || (endBlock && endBlock !== startBlock)) return null;
      const blockId = startBlock.getAttribute('data-block-id');
      if (!blockId) return null;
      const quote = sel.toString().trim().slice(0, MAX_QUOTE_LEN);
      if (!quote) return null;
      let rect = range.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) {
        const rects = range.getClientRects();
        rect = rects && rects.length ? rects[0] : null;
      }
      if (!rect || (rect.width === 0 && rect.height === 0)) return null;
      return {
        blockId: blockId,
        quote: quote,
        rect: {
          top: rect.top,
          bottom: rect.bottom,
          left: rect.left,
          right: rect.right,
          width: rect.width,
          height: rect.height,
        },
      };
    }

    function checkSelectionAndShowPill() {
      if (!popover.hidden && popoverMode !== 'hover-view') return;
      const ctx = getSelectionContext();
      if (!ctx) {
        hidePill();
        return;
      }
      if (popoverMode === 'hover-view') {
        hidePopover();
      }
      pendingSelection = ctx;
      positionSelectionPill(ctx.rect);
    }

    function scheduleSelectionCheck(delayMs) {
      if (selectionTimer) window.clearTimeout(selectionTimer);
      selectionTimer = window.setTimeout(function () {
        selectionTimer = null;
        checkSelectionAndShowPill();
      }, delayMs);
    }

    function unwrapHighlights() {
      const parents = new Set();
      document.querySelectorAll('.ann-legacy-dot').forEach(function (dot) {
        if (dot.parentElement) parents.add(dot.parentElement);
        dot.remove();
      });
      document.querySelectorAll('mark.ann-mark').forEach(function (mark) {
        const parent = mark.parentNode;
        if (!parent) return;
        parents.add(parent);
        while (mark.firstChild) {
          parent.insertBefore(mark.firstChild, mark);
        }
        parent.removeChild(mark);
      });
      parents.forEach(function (p) {
        if (p && p.normalize) p.normalize();
      });
    }

    function wrapQuoteInContainer(container, quote, annId, isHighlightOnly) {
      if (!container || !quote) return false;
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (
            parent.closest('.ann-legacy-dot, .ann-popover, .ann-sel-pill, script, style')
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      const segments = [];
      let fullText = '';
      let current;
      while ((current = walker.nextNode())) {
        const value = current.nodeValue || '';
        if (!value) continue;
        segments.push({ node: current, start: fullText.length, end: fullText.length + value.length });
        fullText += value;
      }
      const matchStart = fullText.indexOf(quote);
      if (matchStart === -1) return false;
      const matchEnd = matchStart + quote.length;

      for (let i = segments.length - 1; i >= 0; i -= 1) {
        const seg = segments[i];
        if (seg.end <= matchStart || seg.start >= matchEnd) continue;
        const localStart = Math.max(0, matchStart - seg.start);
        const localEnd = Math.min(seg.node.nodeValue.length, matchEnd - seg.start);
        if (localEnd <= localStart) continue;
        let targetNode = seg.node;
        if (localEnd < targetNode.nodeValue.length) {
          targetNode.splitText(localEnd);
        }
        if (localStart > 0) {
          targetNode = targetNode.splitText(localStart);
        }
        const mark = document.createElement('mark');
        mark.className = isHighlightOnly ? 'ann-mark is-highlight-only' : 'ann-mark';
        mark.setAttribute('data-ann-id', annId);
        targetNode.parentNode.insertBefore(mark, targetNode);
        mark.appendChild(targetNode);
      }
      return true;
    }

    function wrapQuoteInBlock(blockEl, quote, annId, isHighlightOnly) {
      if (!blockEl || !quote) return false;
      const lang = document.documentElement.getAttribute('data-lang') || 'zh';
      const zhEl = blockEl.querySelector('.prose-zh, .lang-zh');
      const enEl = blockEl.querySelector('.prose-en, .lang-en');
      if (zhEl || enEl) {
        const ordered =
          lang === 'en' ? [enEl, zhEl] : [zhEl, enEl];
        for (let i = 0; i < ordered.length; i += 1) {
          if (ordered[i] && wrapQuoteInContainer(ordered[i], quote, annId, isHighlightOnly)) {
            return true;
          }
        }
        return false;
      }
      return wrapQuoteInContainer(blockEl, quote, annId, isHighlightOnly);
    }

    function appendLegacyDot(blockEl, ann) {
      const target =
        blockEl.querySelector('.prose-zh p:last-child, .prose-en p:last-child, p:last-child, li:last-child') ||
        blockEl;
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'ann-legacy-dot';
      dot.setAttribute('data-ann-id', ann.id);
      dot.setAttribute('title', '查看批注');
      dot.setAttribute('aria-label', '查看批注');
      target.appendChild(dot);
    }

    function renderHighlights() {
      unwrapHighlights();
      annotations.forEach(function (ann) {
        const blockEl = document.querySelector(
          '[data-block-id="' + CSS.escape(ann.block_id) + '"]'
        );
        if (!blockEl) return;
        const isHighlightOnly = !(ann.note || '').trim();
        const matched = ann.quote ? wrapQuoteInBlock(blockEl, ann.quote, ann.id, isHighlightOnly) : false;
        if (!matched) {
          appendLegacyDot(blockEl, ann);
        }
      });
      if (activeAnnId) {
        setActiveMark(activeAnnId);
      }
    }

    function openComposer(ctx) {
      clearHoverTimers();
      hidePill();
      activeAnnId = null;
      activeAnchorRect = ctx.rect;
      setActiveMark(null);
      setPopoverMode('compose');
      popover.innerHTML = '';

      const form = document.createElement('form');
      form.className = 'ann-composer';

      if (ctx.quote) {
        const q = document.createElement('blockquote');
        q.className = 'ann-quote';
        q.textContent = ctx.quote;
        form.appendChild(q);
      }

      const hasQuote = Boolean((ctx.quote || '').trim());
      const noteArea = document.createElement('textarea');
      noteArea.className = 'ann-textarea';
      noteArea.name = 'note';
      noteArea.placeholder = hasQuote ? '写下批注（可留空直接保存）…' : '写下你的批注…';
      noteArea.required = !hasQuote;

      const errEl = document.createElement('p');
      errEl.className = 'ann-error';
      errEl.hidden = true;

      const actions = document.createElement('div');
      actions.className = 'ann-composer-actions';

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn-ghost';
      cancelBtn.textContent = '取消';
      cancelBtn.addEventListener('click', function () {
        hidePopover();
      });

      const saveBtn = document.createElement('button');
      saveBtn.type = 'submit';
      saveBtn.className = 'btn-primary';
      saveBtn.textContent = '保存';

      actions.append(cancelBtn, saveBtn);
      form.append(noteArea, errEl, actions);

      noteArea.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          if (typeof form.requestSubmit === 'function') {
            form.requestSubmit();
          } else {
            saveBtn.click();
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          hidePopover();
        }
      });

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const note = noteArea.value.trim();
        const quote = (ctx.quote || '').trim();
        if (!note && !quote) return;
        saveBtn.disabled = true;
        errEl.hidden = true;
        try {
          const resp = await fetch('/api/annotations/' + encodeURIComponent(talkSlug), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              block_id: ctx.blockId,
              quote: ctx.quote || '',
              note: note,
            }),
          });
          const data = await resp.json().catch(function () { return {}; });
          if (!resp.ok || !data.annotation) {
            throw new Error(data.error || '保存失败（HTTP ' + resp.status + '）');
          }
          annotations.push(data.annotation);
          renderHighlights();
          hidePopover();
          const sel = window.getSelection ? window.getSelection() : null;
          if (sel) sel.removeAllRanges();
        } catch (err) {
          errEl.textContent = err && err.message ? err.message : '无法连接本地服务';
          errEl.hidden = false;
          saveBtn.disabled = false;
        }
      });

      popover.appendChild(form);
      positionFloating(popover, activeAnchorRect);
      noteArea.focus();
    }

    function openViewer(ann, anchorRect, mode) {
      clearHoverTimers();
      hidePill();
      activeAnnId = ann.id;
      activeAnchorRect = anchorRect;
      setPopoverMode(mode === 'hover-view' ? 'hover-view' : 'pinned-view');
      setActiveMark(ann.id);
      popover.innerHTML = '';

      if (ann.quote) {
        const q = document.createElement('blockquote');
        q.className = 'ann-quote';
        q.textContent = ann.quote;
        popover.appendChild(q);
      }

      const isHighlightOnly = !(ann.note || '').trim();
      if (!isHighlightOnly) {
        const body = document.createElement('p');
        body.className = 'ann-note-text';
        body.textContent = ann.note;
        popover.appendChild(body);
      }

      const foot = document.createElement('div');
      foot.className = 'ann-card-foot';

      const timeEl = document.createElement('span');
      timeEl.textContent = formatShortTime(ann.updated_at || ann.created_at);

      const actions = document.createElement('div');
      actions.className = 'ann-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'ann-action-btn';
      editBtn.textContent = isHighlightOnly ? '添加批注' : '编辑';
      editBtn.addEventListener('click', function () {
        openEditor(ann, anchorRect);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'ann-action-btn is-danger';
      delBtn.textContent = '删除';
      delBtn.addEventListener('click', async function () {
        clearHoverTimers();
        setPopoverMode('pinned-view');
        delBtn.disabled = true;
        try {
          const resp = await fetch(
            '/api/annotations/' + encodeURIComponent(talkSlug) + '/' + encodeURIComponent(ann.id),
            { method: 'DELETE' }
          );
          const data = await resp.json().catch(function () { return {}; });
          if (!resp.ok) throw new Error(data.error || '删除失败');
          annotations = annotations.filter(function (item) {
            return item.id !== ann.id;
          });
          renderHighlights();
          hidePopover();
        } catch (err) {
          delBtn.disabled = false;
          const errEl = document.createElement('p');
          errEl.className = 'ann-error';
          errEl.textContent = err && err.message ? err.message : '删除失败';
          popover.appendChild(errEl);
        }
      });

      actions.append(editBtn, delBtn);
      foot.append(timeEl, actions);
      popover.appendChild(foot);
      positionFloating(popover, activeAnchorRect);
    }

    function openEditor(ann, anchorRect) {
      clearHoverTimers();
      activeAnnId = ann.id;
      activeAnchorRect = anchorRect;
      setPopoverMode('edit');
      setActiveMark(ann.id);
      popover.innerHTML = '';

      const form = document.createElement('form');
      form.className = 'ann-composer';

      if (ann.quote) {
        const q = document.createElement('blockquote');
        q.className = 'ann-quote';
        q.textContent = ann.quote;
        form.appendChild(q);
      }

      const hasQuote = Boolean((ann.quote || '').trim());
      const noteArea = document.createElement('textarea');
      noteArea.className = 'ann-textarea';
      noteArea.value = ann.note || '';
      noteArea.placeholder = hasQuote ? '写下批注（可留空直接保存）…' : '写下你的批注…';
      noteArea.required = !hasQuote;

      const errEl = document.createElement('p');
      errEl.className = 'ann-error';
      errEl.hidden = true;

      const actions = document.createElement('div');
      actions.className = 'ann-composer-actions';

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn-ghost';
      cancelBtn.textContent = '取消';
      cancelBtn.addEventListener('click', function () {
        openViewer(ann, anchorRect, 'pinned-view');
      });

      const saveBtn = document.createElement('button');
      saveBtn.type = 'submit';
      saveBtn.className = 'btn-primary';
      saveBtn.textContent = '保存';

      actions.append(cancelBtn, saveBtn);
      form.append(noteArea, errEl, actions);

      noteArea.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          if (typeof form.requestSubmit === 'function') {
            form.requestSubmit();
          } else {
            saveBtn.click();
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          openViewer(ann, anchorRect, 'pinned-view');
        }
      });

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const nextNote = noteArea.value.trim();
        if (!nextNote && !hasQuote) return;
        saveBtn.disabled = true;
        errEl.hidden = true;
        try {
          const resp = await fetch(
            '/api/annotations/' + encodeURIComponent(talkSlug) + '/' + encodeURIComponent(ann.id),
            {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ note: nextNote, quote: ann.quote || '' }),
            }
          );
          const data = await resp.json().catch(function () { return {}; });
          if (!resp.ok || !data.annotation) {
            throw new Error(data.error || '更新失败（HTTP ' + resp.status + '）');
          }
          annotations = annotations.map(function (item) {
            return item.id === ann.id ? data.annotation : item;
          });
          renderHighlights();
          openViewer(data.annotation, anchorRect, 'pinned-view');
        } catch (err) {
          errEl.textContent = err && err.message ? err.message : '无法连接本地服务';
          errEl.hidden = false;
          saveBtn.disabled = false;
        }
      });

      popover.appendChild(form);
      positionFloating(popover, activeAnchorRect);
      noteArea.focus();
      noteArea.setSelectionRange(noteArea.value.length, noteArea.value.length);
    }

    selBtn.addEventListener('mousedown', function (e) {
      e.preventDefault();
    });

    selBtn.addEventListener('click', function () {
      const ctx = pendingSelection || getSelectionContext();
      if (!ctx) {
        hidePill();
        return;
      }
      openComposer(ctx);
    });

    document.addEventListener('mouseup', function (e) {
      if (e.target.closest('.ann-sel-pill, .ann-popover')) return;
      scheduleSelectionCheck(12);
    });

    function scheduleHoverClose() {
      clearHoverCloseTimer();
      if (popoverMode !== 'hover-view') return;
      hoverCloseTimer = window.setTimeout(function () {
        hoverCloseTimer = null;
        if (popoverMode === 'hover-view') {
          hidePopover();
        }
      }, HOVER_CLOSE_DELAY_MS);
    }

    function openHoverViewerForTrigger(trigger, annId) {
      if (!canTriggerHoverPreview()) return;
      if (!trigger || !trigger.isConnected) return;
      const ann = findAnnotationById(annId);
      if (!ann) return;
      const rect = trigger.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) return;
      openViewer(ann, rect, 'hover-view');
    }

    function scheduleHoverOpen(trigger, annId) {
      clearHoverCloseTimer();
      if (!canTriggerHoverPreview()) return;
      if (popoverMode === 'hover-view' && activeAnnId === annId && !popover.hidden) {
        clearHoverOpenTimer();
        return;
      }
      if (popoverMode === 'hover-view' && !popover.hidden) {
        clearHoverOpenTimer();
        openHoverViewerForTrigger(trigger, annId);
        return;
      }
      if (pendingHoverAnnId === annId && hoverOpenTimer) {
        return;
      }
      clearHoverOpenTimer();
      pendingHoverAnnId = annId;
      hoverOpenTimer = window.setTimeout(function () {
        hoverOpenTimer = null;
        pendingHoverAnnId = null;
        openHoverViewerForTrigger(trigger, annId);
      }, HOVER_OPEN_DELAY_MS);
    }

    document.addEventListener(
      'pointerover',
      function (e) {
        if (!isHoverCapableMouse(e)) return;
        if (e.buttons !== 0) return;
        const trigger =
          e.target && e.target.closest ? e.target.closest('.ann-mark, .ann-legacy-dot') : null;
        if (!trigger) return;
        const annId = trigger.getAttribute('data-ann-id');
        if (!annId) return;
        scheduleHoverOpen(trigger, annId);
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerout',
      function (e) {
        if (!isHoverCapableMouse(e)) return;
        const trigger =
          e.target && e.target.closest ? e.target.closest('.ann-mark, .ann-legacy-dot') : null;
        if (!trigger) return;
        const annId = trigger.getAttribute('data-ann-id');
        const related = e.relatedTarget;
        if (related && related.closest) {
          if (related.closest('.ann-popover')) return;
          const relatedTrigger = related.closest('.ann-mark, .ann-legacy-dot');
          if (relatedTrigger && relatedTrigger.getAttribute('data-ann-id') === annId) {
            return;
          }
        }
        if (pendingHoverAnnId === annId) {
          clearHoverOpenTimer();
        }
        if (popoverMode === 'hover-view' && activeAnnId === annId) {
          scheduleHoverClose();
        }
      },
      { passive: true }
    );

    popover.addEventListener(
      'pointerenter',
      function (e) {
        if (!isHoverCapableMouse(e)) return;
        clearHoverCloseTimer();
      },
      { passive: true }
    );

    popover.addEventListener(
      'pointerleave',
      function (e) {
        if (!isHoverCapableMouse(e)) return;
        if (popoverMode !== 'hover-view') return;
        const related = e.relatedTarget;
        if (related && related.closest) {
          const relatedTrigger = related.closest('.ann-mark, .ann-legacy-dot');
          if (relatedTrigger && relatedTrigger.getAttribute('data-ann-id') === activeAnnId) {
            return;
          }
        }
        scheduleHoverClose();
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerdown',
      function () {
        clearHoverOpenTimer();
      },
      { passive: true }
    );

    document.addEventListener('selectionchange', function () {
      if (!popover.hidden && popoverMode !== 'hover-view') return;
      scheduleSelectionCheck(150);
    });

    document.addEventListener('mousedown', function (e) {
      if (e.target.closest('.ann-sel-pill, .ann-popover, .ann-mark, .ann-legacy-dot')) {
        return;
      }
      if (!popover.hidden) hidePopover();
      if (!selPill.hidden) hidePill();
    });

    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('.ann-mark, .ann-legacy-dot');
      if (!trigger) return;
      const sel = window.getSelection ? window.getSelection() : null;
      if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
      const annId = trigger.getAttribute('data-ann-id');
      if (!annId) return;
      const ann = findAnnotationById(annId);
      if (!ann) return;
      e.preventDefault();
      e.stopPropagation();
      if (!popover.hidden && activeAnnId === ann.id && popoverMode === 'hover-view') {
        clearHoverTimers();
        setPopoverMode('pinned-view');
        return;
      }
      const rect = trigger.getBoundingClientRect();
      openViewer(ann, rect, 'pinned-view');
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!popover.hidden) hidePopover();
        if (!selPill.hidden) hidePill();
      }
    });

    let annScrollRaf = false;
    let annResizeRaf = false;

    window.addEventListener(
      'scroll',
      function () {
        if (hoverOpenTimer) clearHoverOpenTimer();
        if (popoverMode === 'hover-view') {
          hidePopover();
        }
        if (selPill.hidden || annScrollRaf) return;
        annScrollRaf = true;
        window.requestAnimationFrame(function () {
          annScrollRaf = false;
          if (selPill.hidden) return;
          const ctx = getSelectionContext();
          if (ctx) {
            pendingSelection = ctx;
            positionSelectionPill(ctx.rect);
          } else {
            hidePill();
          }
        });
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      function () {
        if ((selPill.hidden && popover.hidden) || annResizeRaf) return;
        annResizeRaf = true;
        window.requestAnimationFrame(function () {
          annResizeRaf = false;
          if (!selPill.hidden) {
            const ctx = getSelectionContext();
            if (ctx) {
              pendingSelection = ctx;
              positionSelectionPill(ctx.rect);
            } else {
              hidePill();
            }
          }
          if (!popover.hidden && activeAnchorRect) {
            positionFloating(popover, activeAnchorRect);
          }
        });
      },
      { passive: true }
    );

    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      fetch('/api/annotations/' + encodeURIComponent(talkSlug))
        .then(function (resp) {
          if (!resp.ok) return null;
          return resp.json();
        })
        .then(function (data) {
          if (data && Array.isArray(data.annotations)) {
            annotations = data.annotations;
            renderHighlights();
          }
        })
        .catch(function () {});
    }
  }

  const outlineToggle = document.getElementById('outline-toggle');
  const outlineDrawer = document.getElementById('outline-drawer');
  const outlineClose = document.getElementById('outline-close');
  if (outlineToggle && outlineDrawer) {
    const outlineLinks = Array.from(outlineDrawer.querySelectorAll('.outline-link'));
    const readerBar = document.querySelector('.reader-bar');
    let outlineBarHeight = readerBar ? readerBar.offsetHeight || 56 : 56;
    const trackedSections = outlineLinks
      .map(function (link) {
        const targetId = link.getAttribute('data-target') || '';
        const el = targetId ? document.getElementById(targetId) : null;
        return el ? { id: targetId, el: el, link: link } : null;
      })
      .filter(Boolean);
    let activeOutlineId = '';
    let scrollTicking = false;

    function setActiveOutline(id, scrollIntoDrawer) {
      if (!id || id === activeOutlineId) return;
      activeOutlineId = id;
      let activeLink = null;
      outlineLinks.forEach(function (link) {
        const isCurrent = link.getAttribute('data-target') === id;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'location');
          activeLink = link;
        } else {
          link.removeAttribute('aria-current');
        }
      });
      if (scrollIntoDrawer && activeLink && !outlineDrawer.hidden) {
        activeLink.scrollIntoView({ block: 'nearest' });
      }
    }

    function updateActiveOutline() {
      scrollTicking = false;
      if (!trackedSections.length) return;
      const triggerY = outlineBarHeight + 56;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      let currentId = trackedSections[0].id;
      if (nearBottom) {
        currentId = trackedSections[trackedSections.length - 1].id;
      } else {
        for (let i = 0; i < trackedSections.length; i += 1) {
          if (trackedSections[i].el.getBoundingClientRect().top <= triggerY) {
            currentId = trackedSections[i].id;
          } else {
            break;
          }
        }
      }
      setActiveOutline(currentId, false);
    }

    function scheduleOutlineUpdate() {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(updateActiveOutline);
    }

    function setOutlineOpen(open) {
      outlineDrawer.hidden = !open;
      outlineToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        updateActiveOutline();
        const activeLink =
          outlineDrawer.querySelector('.outline-link.is-active') ||
          outlineDrawer.querySelector('.outline-chapter-link.is-current');
        if (activeLink) activeLink.scrollIntoView({ block: 'nearest' });
      }
    }

    outlineToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setOutlineOpen(outlineDrawer.hidden);
    });

    if (outlineClose) {
      outlineClose.addEventListener('click', function () {
        setOutlineOpen(false);
      });
    }

    outlineLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        const targetId = link.getAttribute('data-target') || '';
        const targetEl = targetId ? document.getElementById(targetId) : null;
        if (!targetEl) return;
        e.preventDefault();
        setActiveOutline(targetId, false);
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        try {
          window.history.replaceState(null, '', '#' + targetId);
        } catch (_) {}
        if (window.innerWidth <= 780) {
          setOutlineOpen(false);
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (outlineDrawer.hidden) return;
      if (!outlineDrawer.contains(e.target) && !outlineToggle.contains(e.target)) {
        setOutlineOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || outlineDrawer.hidden) return;
      const lb = document.getElementById('lightbox');
      const dm = document.getElementById('delete-modal');
      if ((lb && !lb.hidden) || (dm && !dm.hidden)) return;
      setOutlineOpen(false);
    });

    window.addEventListener('scroll', scheduleOutlineUpdate, { passive: true });
    window.addEventListener(
      'resize',
      function () {
        if (readerBar) outlineBarHeight = readerBar.offsetHeight || 56;
        scheduleOutlineUpdate();
      },
      { passive: true }
    );
    updateActiveOutline();
  }

  (function initIntentPrefetch() {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && (conn.saveData || /(^|-)2g/i.test(conn.effectiveType || ''))) return;

    const PREFETCH_SELECTOR = [
      '.talk-card .card-thumb-wrap[href]',
      '.talk-card .card-title a[href]',
      '.talk-card .card-title-zh a[href]',
      '.continue-card[href]',
      '.book-toc-link[href]',
      '.book-continue-link[href]',
      '#book-start-link[href]',
      '.chapter-nav-link[href]',
      '.outline-chapter-link[href]',
    ].join(', ');
    const prefetched = new Set();
    const MAX_PREFETCH = 24;
    const HOVER_DELAY_MS = 65;
    let hoverTimer = null;
    let hoveredLink = null;

    function resolvePrefetchUrl(anchor) {
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return '';
      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref || rawHref.charAt(0) === '#') return '';
      let url;
      try {
        url = new URL(rawHref, window.location.href);
      } catch (_) {
        return '';
      }
      if (url.origin !== window.location.origin) return '';
      if (url.pathname === window.location.pathname) return '';
      if (url.pathname.indexOf('/api/') !== -1) return '';
      if (!url.pathname.endsWith('.html') && !url.pathname.endsWith('/')) return '';
      url.hash = '';
      return url.href;
    }

    function prefetchUrl(href) {
      if (!href || prefetched.has(href) || prefetched.size >= MAX_PREFETCH) return;
      prefetched.add(href);
      const linkEl = document.createElement('link');
      linkEl.rel = 'prefetch';
      linkEl.as = 'document';
      linkEl.href = href;
      document.head.appendChild(linkEl);
    }

    function clearHoverPrefetch() {
      if (hoverTimer) {
        window.clearTimeout(hoverTimer);
        hoverTimer = null;
      }
      hoveredLink = null;
    }

    document.addEventListener(
      'pointerover',
      function (e) {
        if (e.pointerType !== 'mouse') return;
        const anchor =
          e.target && e.target.closest ? e.target.closest(PREFETCH_SELECTOR) : null;
        if (!anchor || anchor === hoveredLink) return;
        clearHoverPrefetch();
        const href = resolvePrefetchUrl(anchor);
        if (!href || prefetched.has(href)) return;
        hoveredLink = anchor;
        hoverTimer = window.setTimeout(function () {
          hoverTimer = null;
          prefetchUrl(href);
        }, HOVER_DELAY_MS);
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerout',
      function (e) {
        if (!hoveredLink) return;
        const related = e.relatedTarget;
        if (related && hoveredLink.contains(related)) return;
        clearHoverPrefetch();
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerdown',
      function () {
        clearHoverPrefetch();
      },
      { passive: true }
    );

    document.addEventListener(
      'touchstart',
      function (e) {
        const anchor =
          e.target && e.target.closest ? e.target.closest(PREFETCH_SELECTOR) : null;
        if (!anchor) return;
        const href = resolvePrefetchUrl(anchor);
        if (href) prefetchUrl(href);
      },
      { passive: true }
    );
  })();

  window.addEventListener('pageswap', function (event) {
    if (!event.viewTransition) return;
    const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
    for (let i = 0; i < lazyImgs.length; i += 1) {
      if (!lazyImgs[i].complete) {
        event.viewTransition.skipTransition();
        return;
      }
    }
  });

  function getSiteRootPrefix() {
    const page = document.body ? document.body.getAttribute('data-page') || '' : '';
    const bookSlug = document.body ? document.body.getAttribute('data-book-slug') || '' : '';
    if (page === 'book-toc' || (page === 'reader' && bookSlug)) {
      return '../../';
    }
    if (page === 'reader') {
      return '../';
    }
    return './';
  }

  if (
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' || window.location.protocol === 'http:')
  ) {
    window.addEventListener('load', function () {
      const rootPrefix = getSiteRootPrefix();
      navigator.serviceWorker
        .register(rootPrefix + 'sw.js', { scope: rootPrefix })
        .catch(function () {});
    });
  }
})();
