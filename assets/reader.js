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
      themeBtn.textContent = mode === 'dark' ? '浅色模式' : '深色模式';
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

  const talkCards = Array.from(document.querySelectorAll('.talk-card'));
  const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
  const catalogEmpty = document.getElementById('catalog-empty');
  if (talkCards.length && filterChips.length) {
    let activeTag = 'all';

    function applyTagFilter() {
      let visible = 0;
      document.querySelectorAll('.talk-card').forEach(function (card) {
        const tags = (card.getAttribute('data-tags') || '').split(',').filter(Boolean);
        const show = activeTag === 'all' || tags.indexOf(activeTag) !== -1;
        card.classList.toggle('is-hidden', !show);
        if (show) visible += 1;
      });
      if (catalogEmpty) {
        catalogEmpty.style.display = visible === 0 ? 'block' : 'none';
      }
    }

    filterChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeTag = chip.getAttribute('data-filter') || 'all';
        filterChips.forEach(function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        applyTagFilter();
      });
    });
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
        if (catalogEmpty && document.querySelectorAll('.talk-card:not(.is-hidden)').length === 0) {
          catalogEmpty.style.display = 'block';
        }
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
  if (!isReadonly && pageType === 'reader' && talkSlug) {
    let annotations = [];
    let pendingSelection = null;
    let activeAnnId = null;
    let activeAnchorRect = null;
    let selectionTimer = null;
    const MAX_QUOTE_LEN = 2000;

    const selPill = document.createElement('div');
    selPill.className = 'ann-sel-pill';
    selPill.setAttribute('role', 'toolbar');
    selPill.setAttribute('aria-label', '选中批注');
    selPill.hidden = true;

    const selBtn = document.createElement('button');
    selBtn.type = 'button';
    selBtn.className = 'ann-sel-btn';
    selBtn.textContent = '✎ 批注';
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

    function hidePill() {
      selPill.hidden = true;
      pendingSelection = null;
    }

    function setActiveMark(annId) {
      document.querySelectorAll('.ann-mark.is-active').forEach(function (el) {
        el.classList.remove('is-active');
      });
      if (!annId) return;
      document
        .querySelectorAll('.ann-mark[data-ann-id="' + CSS.escape(annId) + '"]')
        .forEach(function (el) {
          el.classList.add('is-active');
        });
    }

    function hidePopover() {
      popover.hidden = true;
      popover.innerHTML = '';
      activeAnnId = null;
      activeAnchorRect = null;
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
      if (!popover.hidden) return;
      const ctx = getSelectionContext();
      if (!ctx) {
        hidePill();
        return;
      }
      pendingSelection = ctx;
      positionFloating(selPill, ctx.rect);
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

    function wrapQuoteInContainer(container, quote, annId) {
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
        mark.className = 'ann-mark';
        mark.setAttribute('data-ann-id', annId);
        targetNode.parentNode.insertBefore(mark, targetNode);
        mark.appendChild(targetNode);
      }
      return true;
    }

    function wrapQuoteInBlock(blockEl, quote, annId) {
      if (!blockEl || !quote) return false;
      const lang = document.documentElement.getAttribute('data-lang') || 'zh';
      const zhEl = blockEl.querySelector('.prose-zh, .lang-zh');
      const enEl = blockEl.querySelector('.prose-en, .lang-en');
      if (zhEl || enEl) {
        const ordered =
          lang === 'en' ? [enEl, zhEl] : [zhEl, enEl];
        for (let i = 0; i < ordered.length; i += 1) {
          if (ordered[i] && wrapQuoteInContainer(ordered[i], quote, annId)) {
            return true;
          }
        }
        return false;
      }
      return wrapQuoteInContainer(blockEl, quote, annId);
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
        const matched = ann.quote ? wrapQuoteInBlock(blockEl, ann.quote, ann.id) : false;
        if (!matched) {
          appendLegacyDot(blockEl, ann);
        }
      });
      if (activeAnnId) {
        setActiveMark(activeAnnId);
      }
    }

    function openComposer(ctx) {
      hidePill();
      activeAnnId = null;
      activeAnchorRect = ctx.rect;
      popover.innerHTML = '';

      const form = document.createElement('form');
      form.className = 'ann-composer';

      if (ctx.quote) {
        const q = document.createElement('blockquote');
        q.className = 'ann-quote';
        q.textContent = ctx.quote;
        form.appendChild(q);
      }

      const noteArea = document.createElement('textarea');
      noteArea.className = 'ann-textarea';
      noteArea.name = 'note';
      noteArea.placeholder = '写下你的批注...';
      noteArea.required = true;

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
        if (!note) return;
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

    function openViewer(ann, anchorRect) {
      hidePill();
      activeAnnId = ann.id;
      activeAnchorRect = anchorRect;
      setActiveMark(ann.id);
      popover.innerHTML = '';

      if (ann.quote) {
        const q = document.createElement('blockquote');
        q.className = 'ann-quote';
        q.textContent = ann.quote;
        popover.appendChild(q);
      }

      const body = document.createElement('p');
      body.className = 'ann-note-text';
      body.textContent = ann.note || '';
      popover.appendChild(body);

      const foot = document.createElement('div');
      foot.className = 'ann-card-foot';

      const timeEl = document.createElement('span');
      timeEl.textContent = formatShortTime(ann.updated_at || ann.created_at);

      const actions = document.createElement('div');
      actions.className = 'ann-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'ann-action-btn';
      editBtn.textContent = '编辑';
      editBtn.addEventListener('click', function () {
        openEditor(ann, anchorRect);
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'ann-action-btn is-danger';
      delBtn.textContent = '删除';
      delBtn.addEventListener('click', async function () {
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
      activeAnnId = ann.id;
      activeAnchorRect = anchorRect;
      popover.innerHTML = '';

      const form = document.createElement('form');
      form.className = 'ann-composer';

      if (ann.quote) {
        const q = document.createElement('blockquote');
        q.className = 'ann-quote';
        q.textContent = ann.quote;
        form.appendChild(q);
      }

      const noteArea = document.createElement('textarea');
      noteArea.className = 'ann-textarea';
      noteArea.value = ann.note || '';
      noteArea.required = true;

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
        openViewer(ann, anchorRect);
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
          openViewer(ann, anchorRect);
        }
      });

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const nextNote = noteArea.value.trim();
        if (!nextNote) return;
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
          openViewer(data.annotation, anchorRect);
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

    document.addEventListener('selectionchange', function () {
      if (!popover.hidden) return;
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
      const ann = annotations.find(function (item) {
        return item.id === annId;
      });
      if (!ann) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = trigger.getBoundingClientRect();
      openViewer(ann, rect);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!popover.hidden) hidePopover();
        if (!selPill.hidden) hidePill();
      }
    });

    window.addEventListener('scroll', function () {
      if (!selPill.hidden) {
        const ctx = getSelectionContext();
        if (ctx) {
          pendingSelection = ctx;
          positionFloating(selPill, ctx.rect);
        } else {
          hidePill();
        }
      }
    }, { passive: true });

    window.addEventListener('resize', function () {
      if (!selPill.hidden) {
        const ctx = getSelectionContext();
        if (ctx) {
          pendingSelection = ctx;
          positionFloating(selPill, ctx.rect);
        } else {
          hidePill();
        }
      }
      if (!popover.hidden && activeAnchorRect) {
        positionFloating(popover, activeAnchorRect);
      }
    });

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
      const barHeight = readerBar ? readerBar.getBoundingClientRect().height : 56;
      const triggerY = barHeight + 56;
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
    window.addEventListener('resize', scheduleOutlineUpdate, { passive: true });
    updateActiveOutline();
  }
})();
