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
    const openComposers = new Set();
    let editingId = null;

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

    function selectedTextWithin(el) {
      const sel = window.getSelection ? window.getSelection() : null;
      if (!sel || sel.isCollapsed) return '';
      const text = sel.toString().trim();
      if (!text) return '';
      if (el && sel.anchorNode && !el.contains(sel.anchorNode)) return '';
      return text.slice(0, 280);
    }

    function buildComposer(blockId, initialQuote) {
      const form = document.createElement('form');
      form.className = 'ann-composer';
      form.setAttribute('data-composer-for', blockId);

      const quoteInput = document.createElement('input');
      quoteInput.type = 'text';
      quoteInput.className = 'ann-input';
      quoteInput.name = 'quote';
      quoteInput.placeholder = '摘录片段（可选）';
      quoteInput.value = initialQuote || '';

      const noteArea = document.createElement('textarea');
      noteArea.className = 'ann-textarea';
      noteArea.name = 'note';
      noteArea.placeholder = '写下你的段落批注...';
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
        openComposers.delete(blockId);
        renderBlock(blockId);
      });

      const saveBtn = document.createElement('button');
      saveBtn.type = 'submit';
      saveBtn.className = 'btn-primary';
      saveBtn.textContent = '保存批注';

      actions.append(cancelBtn, saveBtn);
      form.append(quoteInput, noteArea, errEl, actions);

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const note = noteArea.value.trim();
        const quote = quoteInput.value.trim();
        if (!note) return;
        saveBtn.disabled = true;
        errEl.hidden = true;
        try {
          const resp = await fetch('/api/annotations/' + encodeURIComponent(talkSlug), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ block_id: blockId, quote: quote, note: note }),
          });
          const data = await resp.json().catch(function () { return {}; });
          if (!resp.ok || !data.annotation) {
            throw new Error(data.error || '保存失败（HTTP ' + resp.status + '）');
          }
          annotations.push(data.annotation);
          openComposers.delete(blockId);
          renderBlock(blockId);
        } catch (err) {
          saveBtn.disabled = false;
          errEl.textContent = err && err.message ? err.message : '保存批注失败';
          errEl.hidden = false;
        }
      });

      return form;
    }

    function buildAnnotationCard(ann) {
      const card = document.createElement('div');
      card.className = 'ann-card';
      card.setAttribute('data-ann-id', ann.id);

      if (editingId === ann.id) {
        const form = document.createElement('form');
        form.className = 'ann-composer';

        const quoteInput = document.createElement('input');
        quoteInput.type = 'text';
        quoteInput.className = 'ann-input';
        quoteInput.placeholder = '摘录片段（可选）';
        quoteInput.value = ann.quote || '';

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
          editingId = null;
          renderBlock(ann.block_id);
        });

        const saveBtn = document.createElement('button');
        saveBtn.type = 'submit';
        saveBtn.className = 'btn-primary';
        saveBtn.textContent = '保存修改';

        actions.append(cancelBtn, saveBtn);
        form.append(quoteInput, noteArea, errEl, actions);

        form.addEventListener('submit', async function (e) {
          e.preventDefault();
          const nextNote = noteArea.value.trim();
          const nextQuote = quoteInput.value.trim();
          if (!nextNote) return;
          saveBtn.disabled = true;
          errEl.hidden = true;
          try {
            const resp = await fetch(
              '/api/annotations/' + encodeURIComponent(talkSlug) + '/' + encodeURIComponent(ann.id),
              {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ note: nextNote, quote: nextQuote }),
              }
            );
            const data = await resp.json().catch(function () { return {}; });
            if (!resp.ok || !data.annotation) {
              throw new Error(data.error || '更新失败');
            }
            annotations = annotations.map(function (item) {
              return item.id === ann.id ? data.annotation : item;
            });
            editingId = null;
            renderBlock(ann.block_id);
          } catch (err) {
            saveBtn.disabled = false;
            errEl.textContent = err && err.message ? err.message : '更新批注失败';
            errEl.hidden = false;
          }
        });

        return form;
      }

      if (ann.quote) {
        const quoteEl = document.createElement('blockquote');
        quoteEl.className = 'ann-quote';
        quoteEl.textContent = ann.quote;
        card.appendChild(quoteEl);
      }

      const textEl = document.createElement('p');
      textEl.className = 'ann-note-text';
      textEl.textContent = ann.note;
      card.appendChild(textEl);

      const foot = document.createElement('div');
      foot.className = 'ann-card-foot';

      const timeEl = document.createElement('span');
      timeEl.textContent = formatShortTime(ann.updated_at || ann.created_at);

      const actions = document.createElement('div');
      actions.className = 'ann-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'ann-action-btn js-ann-edit';
      editBtn.textContent = '编辑';
      editBtn.addEventListener('click', function () {
        editingId = ann.id;
        renderBlock(ann.block_id);
        const ta = document.querySelector(
          '.annotations-slot[data-annotations-for="' + ann.block_id + '"] textarea'
        );
        if (ta) ta.focus();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'ann-action-btn is-danger js-ann-delete';
      delBtn.textContent = '删除';
      delBtn.addEventListener('click', async function () {
        delBtn.disabled = true;
        try {
          const resp = await fetch(
            '/api/annotations/' + encodeURIComponent(talkSlug) + '/' + encodeURIComponent(ann.id),
            { method: 'DELETE' }
          );
          if (!resp.ok) throw new Error('删除失败');
          annotations = annotations.filter(function (item) {
            return item.id !== ann.id;
          });
          renderBlock(ann.block_id);
        } catch (_) {
          delBtn.disabled = false;
        }
      });

      actions.append(editBtn, delBtn);
      foot.append(timeEl, actions);
      card.appendChild(foot);
      return card;
    }

    function renderBlock(blockId, prefillQuote) {
      const slot = document.querySelector('.annotations-slot[data-annotations-for="' + blockId + '"]');
      const toggleBtn = document.querySelector('.js-annotate-toggle[data-block-id="' + blockId + '"]');
      if (!slot || !toggleBtn) return;

      const blockNotes = annotations.filter(function (item) {
        return item.block_id === blockId;
      });
      const countEl = toggleBtn.querySelector('.ann-count');
      if (countEl) {
        countEl.textContent = String(blockNotes.length);
        countEl.hidden = blockNotes.length === 0;
      }
      toggleBtn.classList.toggle('has-notes', blockNotes.length > 0);
      toggleBtn.setAttribute('aria-expanded', openComposers.has(blockId) ? 'true' : 'false');

      slot.innerHTML = '';
      blockNotes.forEach(function (ann) {
        slot.appendChild(buildAnnotationCard(ann));
      });
      if (openComposers.has(blockId)) {
        const composer = buildComposer(blockId, prefillQuote);
        slot.appendChild(composer);
        const ta = composer.querySelector('textarea');
        if (ta) ta.focus();
      }
    }

    function renderAllBlocks() {
      document.querySelectorAll('.annotations-slot[data-annotations-for]').forEach(function (slot) {
        const blockId = slot.getAttribute('data-annotations-for');
        if (blockId) renderBlock(blockId);
      });
    }

    document.querySelectorAll('.js-annotate-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const blockId = btn.getAttribute('data-block-id');
        if (!blockId) return;
        const entry = document.getElementById(blockId);
        const quote = selectedTextWithin(entry);
        if (openComposers.has(blockId)) {
          openComposers.delete(blockId);
        } else {
          openComposers.add(blockId);
        }
        renderBlock(blockId, quote);
      });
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
            renderAllBlocks();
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
