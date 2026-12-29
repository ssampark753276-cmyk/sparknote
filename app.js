(() => {
  const STORAGE_KEY = 'sparknote_data_v1';
  const INSTALL_DISMISS_KEY = 'sparknote_install_dismissed_v1';

  const COLORS = [
    { id: 'coral',   name: '코랄',   hex: '#ff5c6c' },
    { id: 'orange',  name: '탠저린', hex: '#ff9440' },
    { id: 'amber',   name: '앰버',   hex: '#f5b925' },
    { id: 'mint',    name: '민트',   hex: '#12b886' },
    { id: 'sky',     name: '스카이', hex: '#22b8cf' },
    { id: 'cobalt',  name: '코발트', hex: '#4263eb' },
    { id: 'berry',   name: '베리',   hex: '#e64980' },
    { id: 'neutral', name: '기본',   hex: '#868e96' },
  ];

  const SUGGESTED_TAGS = ['아이디어', '할일', '영감', '일상', '업무', '독서', '여행', '쇼핑'];

  const createId = () => 'n_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);

  const getSampleNotes = () => {
    const now = Date.now();
    const m = 60 * 1000;
    const h = 60 * m;
    const d = 24 * h;
    return [
      {
        id: createId(),
        title: '주말에 해보고 싶은 작은 프로젝트',
        body: '요즘 떠오른 아이디어를 한곳에 모아두기! 아침 산책할 때 가볍게 메모하고 저녁에 태그별로 정리하는 루틴을 만들어보자.',
        tags: ['아이디어', '할일'],
        color: 'coral',
        pinned: true,
        archived: false,
        trashed: false,
        checklist: [
          { id: createId(), text: '영감 레퍼런스 링크 5개 수집', done: true },
          { id: createId(), text: '핵심 기능 3가지로 스케치하기', done: false },
          { id: createId(), text: '토요일 오전 카페에서 초안 완성', done: false },
        ],
        createdAt: now - 3 * h,
        updatedAt: now - 18 * m,
      },
      {
        id: createId(),
        title: '마음에 남은 한 문장',
        body: '완벽하게 시작하려고 기다리기보다, 오늘의 작은 한 줄이 내일의 큰 아이디어가 된다.\n\n“작은 기록이 쌓이면 취향이 되고, 취향이 쌓이면 나의 색깔이 된다.”',
        tags: ['영감', '독서'],
        color: 'cobalt',
        pinned: true,
        archived: false,
        trashed: false,
        checklist: [],
        createdAt: now - 1 * d,
        updatedAt: now - 5 * h,
      },
      {
        id: createId(),
        title: '가보고 싶은 동네 카페 & 맛집',
        body: '햇살 잘 드는 창가 자리가 있는 곳 위주로 리스트업. 필터 커피 맛있는 곳 발견하면 꼭 추가하기!',
        tags: ['일상', '여행'],
        color: 'mint',
        pinned: false,
        archived: false,
        trashed: false,
        checklist: [
          { id: createId(), text: '연남동 로스터리 드립커피', done: false },
          { id: createId(), text: '성수동 소금빵 베이커리', done: true },
          { id: createId(), text: '서촌 조용한 북카페', done: false },
        ],
        createdAt: now - 2 * d,
        updatedAt: now - 1 * d,
      },
      {
        id: createId(),
        title: '이번 주 집중 메모 & 체크',
        body: '중요한 일은 오전에 먼저 끝내고, 오후에는 협업과 커뮤니케이션에 집중하자.',
        tags: ['업무', '할일'],
        color: 'orange',
        pinned: false,
        archived: false,
        trashed: false,
        checklist: [
          { id: createId(), text: '주간 목표 3줄 요약 정리', done: true },
          { id: createId(), text: '미팅 안건 미리 공유하기', done: true },
          { id: createId(), text: '다음 달 일정 미리 점검', done: false },
        ],
        createdAt: now - 3 * d,
        updatedAt: now - 2 * d,
      },
      {
        id: createId(),
        title: '장보기 & 필요한 물건',
        body: '주말 요리용 재료랑 책상 정리 소품 챙기기.',
        tags: ['쇼핑', '일상'],
        color: 'amber',
        pinned: false,
        archived: false,
        trashed: false,
        checklist: [
          { id: createId(), text: '방울토마토, 바질, 올리브오일', done: false },
          { id: createId(), text: '무선 충전 케이블 2m', done: false },
          { id: createId(), text: '드립백 커피 선물세트', done: true },
        ],
        createdAt: now - 4 * d,
        updatedAt: now - 3 * d,
      },
      {
        id: createId(),
        title: 'SparkNote 활용 꿀팁 ✨',
        body: '• 위 입력창에 #태그를 함께 적어 빠르게 기록하세요\n• 색상 도트를 눌러 나만의 컬러로 분류할 수 있어요\n• 모든 내용은 핸드폰에 자동 저장되어 오프라인에서도 쓸 수 있어요\n• 태그·통계 탭에서 JSON/마크다운 백업을 지원해요!',
        tags: ['아이디어', '영감'],
        color: 'berry',
        pinned: false,
        archived: false,
        trashed: false,
        checklist: [],
        createdAt: now - 5 * d,
        updatedAt: now - 4 * d,
      }
    ];
  };

  const defaultState = () => ({
    notes: getSampleNotes(),
    tab: 'notes',
    selectedTag: 'ALL',
    selectedColor: 'ALL',
    search: '',
    sortBy: 'updatedDesc',
    layout: 'grid',
    quickColor: 'coral',
    theme: 'system',
  });

  let state = loadState();
  let editingId = null;
  let toastTimer = null;
  let undoCallback = null;
  let deferredInstallPrompt = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.notes)) return defaultState();
      return {
        ...defaultState(),
        notes: parsed.notes,
        sortBy: parsed.sortBy || 'updatedDesc',
        layout: parsed.layout || 'grid',
        quickColor: parsed.quickColor || 'coral',
        theme: parsed.theme || 'system',
      };
    } catch {
      return defaultState();
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        notes: state.notes,
        sortBy: state.sortBy,
        layout: state.layout,
        quickColor: state.quickColor,
        theme: state.theme,
      }));
    } catch {}
  }

  function applyTheme() {
    const root = document.documentElement;
    if (state.theme === 'light' || state.theme === 'dark') {
      root.setAttribute('data-theme', state.theme);
    } else {
      root.removeAttribute('data-theme');
    }
    const meta = document.getElementById('themeColorMeta');
    const isDark = state.theme === 'dark' || (state.theme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (meta) meta.setAttribute('content', isDark ? '#101218' : '#ff5c6c');
  }

  // Utils
  const escapeHtml = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');

  const highlightText = (text, query) => {
    const safe = escapeHtml(text);
    if (!query) return safe;
    const q = query.trim();
    if (!q) return safe;
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try {
      return safe.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark class="search-mark">$1</mark>');
    } catch {
      return safe;
    }
  };

  const colorMeta = (id) => COLORS.find((c) => c.id === id) || COLORS[COLORS.length - 1];

  const relativeTime = (ts) => {
    const diff = Date.now() - ts;
    const min = Math.floor(diff / 60000);
    if (min < 1) return '방금 전';
    if (min < 60) return `${min}분 전`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}시간 전`;
    const day = Math.floor(hr / 24);
    if (day === 1) return '어제';
    if (day < 7) return `${day}일 전`;
    const d = new Date(ts);
    return `${d.getMonth() + 1}월 ${d.getDate()}일`;
  };

  const formatFullTime = (ts) => {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${hh}:${mm}`;
  };

  function showToast(message, undoFn = null) {
    const el = document.getElementById('toast');
    const msgEl = document.getElementById('toastMessage');
    const undoBtn = document.getElementById('toastUndoBtn');
    msgEl.textContent = message;
    undoCallback = undoFn;
    undoBtn.classList.toggle('hidden', !undoFn);
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
      undoCallback = null;
    }, undoFn ? 4500 : 2200);
  }

  document.getElementById('toastUndoBtn').addEventListener('click', () => {
    if (typeof undoCallback === 'function') {
      undoCallback();
      undoCallback = null;
    }
    document.getElementById('toast').classList.add('hidden');
  });

  // PWA Install Banner Logic
  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function isIOS() {
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
  }

  function setupInstallBanner() {
    const banner = document.getElementById('installBanner');
    const title = document.getElementById('installBannerTitle');
    const desc = document.getElementById('installBannerDesc');
    const btn = document.getElementById('installActionBtn');
    const closeBtn = document.getElementById('installCloseBtn');

    if (isStandalone() || localStorage.getItem(INSTALL_DISMISS_KEY) === '1') {
      banner.classList.add('hidden');
      return;
    }

    if (deferredInstallPrompt) {
      title.textContent = '바탕화면에 앱 설치';
      desc.textContent = '한 번 누르면 진짜 앱처럼 홈 화면에 추가돼요';
      btn.classList.remove('hidden');
      banner.classList.remove('hidden');
    } else if (isIOS()) {
      title.textContent = '아이폰 바탕화면에 추가하기';
      desc.textContent = 'Safari 하단 공유 버튼(□↑) → ‘홈 화면에 추가’를 눌러주세요';
      btn.classList.add('hidden');
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    btn.onclick = async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const result = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (result.outcome === 'accepted') {
        banner.classList.add('hidden');
        showToast('SparkNote가 바탕화면에 설치되었습니다!');
      }
    };

    closeBtn.onclick = () => {
      localStorage.setItem(INSTALL_DISMISS_KEY, '1');
      banner.classList.add('hidden');
    };
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    setupInstallBanner();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    document.getElementById('installBanner').classList.add('hidden');
    showToast('홈 화면에 앱이 설치되었습니다 ✨');
  });

  // Data helpers
  function getScopedNotes(tab = state.tab) {
    if (tab === 'archive') return state.notes.filter((n) => n.archived && !n.trashed);
    if (tab === 'trash') return state.notes.filter((n) => n.trashed);
    return state.notes.filter((n) => !n.archived && !n.trashed);
  }

  function getAllTags(notes) {
    const map = new Map();
    for (const n of notes) {
      for (const t of (n.tags || [])) map.set(t, (map.get(t) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko'));
  }

  function getFilteredNotes() {
    let list = getScopedNotes();
    const q = state.search.trim().toLowerCase();

    if (state.selectedTag === 'PINNED') {
      list = list.filter((n) => n.pinned);
    } else if (state.selectedTag !== 'ALL') {
      list = list.filter((n) => (n.tags || []).includes(state.selectedTag));
    }

    if (state.selectedColor !== 'ALL') {
      list = list.filter((n) => n.color === state.selectedColor);
    }

    if (q) {
      const cleanTagQ = q.startsWith('#') ? q.slice(1) : q;
      list = list.filter((n) => {
        const hayTitle = (n.title || '').toLowerCase();
        const hayBody = (n.body || '').toLowerCase();
        const hayTags = (n.tags || []).join(' ').toLowerCase();
        const hayChecks = (n.checklist || []).map((c) => c.text).join(' ').toLowerCase();
        return hayTitle.includes(q) || hayBody.includes(q) || hayTags.includes(cleanTagQ) || hayChecks.includes(q);
      });
    }

    list.sort((a, b) => {
      if (state.sortBy === 'createdDesc') return b.createdAt - a.createdAt;
      if (state.sortBy === 'titleAsc') return (a.title || a.body || '').localeCompare(b.title || b.body || '', 'ko');
      return b.updatedAt - a.updatedAt;
    });

    return list;
  }

  // Renderers
  function renderHeader() {
    const scoped = getScopedNotes();
    document.getElementById('headerCountBadge').textContent = scoped.length;

    const now = new Date();
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const dateLabel = `${now.getMonth() + 1}월 ${now.getDate()}일 (${days[now.getDay()]})`;

    const sub = document.getElementById('headerSubtitle');
    if (state.tab === 'archive') sub.textContent = `${dateLabel} · 보관된 아이디어`;
    else if (state.tab === 'trash') sub.textContent = `${dateLabel} · 삭제 대기 중인 메모`;
    else if (state.tab === 'stats') sub.textContent = `${dateLabel} · 나의 기록 인사이트`;
    else sub.textContent = `${dateLabel} · 반짝이는 아이디어를 바로 기록`;

    const isGrid = state.layout === 'grid';
    document.getElementById('layoutIconGrid').classList.toggle('hidden', !isGrid);
    document.getElementById('layoutIconList').classList.toggle('hidden', isGrid);
  }

  function renderNav() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === state.tab);
    });
  }

  function renderFilterStrip() {
    const wrap = document.getElementById('filterStripWrap');
    if (state.tab === 'stats') {
      wrap.classList.add('hidden');
      return;
    }
    wrap.classList.remove('hidden');

    const scoped = getScopedNotes();
    const tags = getAllTags(scoped);
    const pinnedCount = scoped.filter((n) => n.pinned).length;

    const chip = (id, label, count, active, dotColor = null) => `
      <button data-filter-tag="${escapeHtml(id)}" type="button" class="filter-chip ${active ? 'active' : ''}">
        ${dotColor ? `<span class="chip-dot" style="background:${dotColor}"></span>` : ''}
        <span>${escapeHtml(label)}</span>
        <span class="chip-count">${count}</span>
      </button>`;

    let html = chip('ALL', '전체', scoped.length, state.selectedTag === 'ALL');
    if (state.tab === 'notes' && pinnedCount > 0) {
      html += chip('PINNED', '고정됨', pinnedCount, state.selectedTag === 'PINNED', '#ff9440');
    }
    for (const [tag, count] of tags) {
      html += chip(tag, `#${tag}`, count, state.selectedTag === tag);
    }
    if (state.selectedColor !== 'ALL') {
      const cm = colorMeta(state.selectedColor);
      html += `
        <button id="clearColorFilterChip" type="button" class="filter-chip" style="background:${cm.hex}22; border-color:${cm.hex};">
          <span class="chip-dot" style="background:${cm.hex}"></span>
          <span>${cm.name}</span>
          <span aria-hidden="true">×</span>
        </button>`;
    }

    wrap.innerHTML = html;

    wrap.querySelectorAll('[data-filter-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedTag = btn.dataset.filterTag;
        render();
      });
    });

    const clearCol = document.getElementById('clearColorFilterChip');
    if (clearCol) {
      clearCol.addEventListener('click', () => {
        state.selectedColor = 'ALL';
        render();
      });
    }
  }

  function renderNoteCard(note, idx) {
    const cm = colorMeta(note.color);
    const q = state.search.trim();
    const isList = state.layout === 'list';
    const checks = note.checklist || [];
    const visibleChecks = checks.slice(0, isList ? 2 : 3);
    const extraChecks = checks.length - visibleChecks.length;
    const doneCount = checks.filter((c) => c.done).length;

    const tagsHtml = (note.tags || []).slice(0, 4).map((t) => `
      <button type="button" data-card-tag="${escapeHtml(t)}" class="tag-pill">
        #${highlightText(t, q.startsWith('#') ? q.slice(1) : q)}
      </button>`).join('');

    const checksHtml = visibleChecks.map((c) => `
      <div class="card-check-row">
        <button type="button" data-toggle-check="${escapeHtml(note.id)}::${escapeHtml(c.id)}" class="chk-box ${c.done ? 'done' : ''}" aria-label="체크 토글">
          ${c.done ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>' : ''}
        </button>
        <span class="chk-text ${c.done ? 'done' : ''}">${highlightText(c.text, q)}</span>
      </div>`).join('');

    const actionButtons = note.trashed
      ? `<div class="trash-actions" onclick="event.stopPropagation()">
          <button type="button" data-restore="${escapeHtml(note.id)}" class="btn-restore">복원</button>
          <button type="button" data-perm-delete="${escapeHtml(note.id)}" class="btn-perm-del">영구삭제</button>
        </div>`
      : `<div onclick="event.stopPropagation()">
          <button type="button" data-card-pin="${escapeHtml(note.id)}" class="card-pin-btn" style="color:${note.pinned ? cm.hex : 'var(--muted)'}" title="${note.pinned ? '고정 해제' : '상단 고정'}" aria-label="고정 토글">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${note.pinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>
          </button>
        </div>`;

    return `
      <article data-open-note="${escapeHtml(note.id)}" class="note-card accent-${escapeHtml(cm.id)}" style="animation-delay:${Math.min(idx * 26, 160)}ms">
        <div class="card-head">
          <div class="card-title-wrap">
            <span class="card-dot" style="background:${cm.hex}"></span>
            <h3 class="card-title">${note.title ? highlightText(note.title, q) : '<span style="opacity:0.55;font-weight:500">제목 없음</span>'}</h3>
          </div>
          ${actionButtons}
        </div>
        ${note.body ? `<p class="card-body ${isList ? 'clamp-2' : ''}">${highlightText(note.body, q)}</p>` : ''}
        ${visibleChecks.length ? `
          <div class="card-checks">
            ${checksHtml}
            ${extraChecks > 0 ? `<div class="card-more-checks">+ ${extraChecks}개 더 있음 (${doneCount}/${checks.length})</div>` : ''}
          </div>` : ''}
        <div class="card-footer">
          <div class="card-tags">${tagsHtml}</div>
          <span class="card-time">${relativeTime(note.updatedAt)}</span>
        </div>
      </article>
    `;
  }

  function bindCardEvents(container) {
    container.querySelectorAll('[data-open-note]').forEach((card) => {
      card.addEventListener('click', () => openEditor(card.dataset.openNote));
    });
    container.querySelectorAll('[data-card-tag]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.selectedTag = btn.dataset.cardTag;
        render();
      });
    });
    container.querySelectorAll('[data-card-pin]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const n = state.notes.find((x) => x.id === btn.dataset.cardPin);
        if (!n) return;
        n.pinned = !n.pinned;
        persist();
        render();
        showToast(n.pinned ? '상단에 고정했습니다' : '고정을 해제했습니다');
      });
    });
    container.querySelectorAll('[data-toggle-check]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const [noteId, checkId] = btn.dataset.toggleCheck.split('::');
        const n = state.notes.find((x) => x.id === noteId);
        if (!n) return;
        const item = (n.checklist || []).find((c) => c.id === checkId);
        if (!item) return;
        item.done = !item.done;
        n.updatedAt = Date.now();
        persist();
        render();
      });
    });
    container.querySelectorAll('[data-restore]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const n = state.notes.find((x) => x.id === btn.dataset.restore);
        if (!n) return;
        n.trashed = false;
        n.updatedAt = Date.now();
        persist();
        render();
        showToast('메모를 복원했습니다');
      });
    });
    container.querySelectorAll('[data-perm-delete]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.notes = state.notes.filter((x) => x.id !== btn.dataset.permDelete);
        persist();
        render();
        showToast('메모를 영구 삭제했습니다');
      });
    });
  }

  function renderNotesView() {
    const notesView = document.getElementById('notesView');
    const statsView = document.getElementById('statsView');
    const quickWrap = document.getElementById('quickCaptureWrap');
    const trashBanner = document.getElementById('trashBanner');

    if (state.tab === 'stats') {
      notesView.classList.add('hidden');
      quickWrap.classList.add('hidden');
      statsView.classList.remove('hidden');
      renderStatsView();
      return;
    }

    statsView.classList.add('hidden');
    notesView.classList.remove('hidden');
    quickWrap.classList.toggle('hidden', state.tab !== 'notes');
    trashBanner.classList.toggle('hidden', state.tab !== 'trash' || getScopedNotes('trash').length === 0);

    const filtered = getFilteredNotes();
    const pinned = state.tab === 'notes' ? filtered.filter((n) => n.pinned) : [];
    const regular = state.tab === 'notes' ? filtered.filter((n) => !n.pinned) : filtered;

    const gridClass = state.layout === 'list' ? 'notes-grid' : 'notes-grid mode-grid';
    const pinnedSection = document.getElementById('pinnedSection');
    const pinnedGrid = document.getElementById('pinnedGrid');
    const regularHeading = document.getElementById('regularHeading');
    const notesGrid = document.getElementById('notesGrid');
    const emptyState = document.getElementById('emptyState');

    pinnedGrid.className = gridClass;
    notesGrid.className = gridClass;

    if (pinned.length > 0) {
      pinnedSection.classList.remove('hidden');
      pinnedGrid.innerHTML = pinned.map((n, i) => renderNoteCard(n, i)).join('');
      bindCardEvents(pinnedGrid);
    } else {
      pinnedSection.classList.add('hidden');
      pinnedGrid.innerHTML = '';
    }

    if (regular.length > 0) {
      notesGrid.innerHTML = regular.map((n, i) => renderNoteCard(n, i)).join('');
      bindCardEvents(notesGrid);
      regularHeading.classList.toggle('hidden', pinned.length === 0);
    } else {
      notesGrid.innerHTML = '';
      regularHeading.classList.add('hidden');
    }

    document.getElementById('sortLabel').textContent = { updatedDesc: '최신 수정순', createdDesc: '최근 작성순', titleAsc: '가나다순' }[state.sortBy] || '최신 수정순';

    if (filtered.length === 0) {
      emptyState.classList.remove('hidden');
      const emptyTitle = document.getElementById('emptyTitle');
      const emptyDesc = document.getElementById('emptyDesc');
      const emptyBtn = document.getElementById('emptyActionBtn');

      if (state.search.trim()) {
        emptyTitle.textContent = `"${state.search.trim()}" 검색 결과가 없어요`;
        emptyDesc.innerHTML = '다른 키워드나 태그로 다시 찾아보세요.';
        emptyBtn.textContent = '검색 초기화';
        emptyBtn.classList.remove('hidden');
        emptyBtn.onclick = () => {
          state.search = '';
          document.getElementById('searchInput').value = '';
          document.getElementById('clearSearchBtn').classList.add('hidden');
          render();
        };
      } else if (state.tab === 'archive') {
        emptyTitle.textContent = '보관함이 비어 있어요';
        emptyDesc.innerHTML = '나중에 다시 보고 싶은 메모를 보관함에 모아두세요.';
        emptyBtn.classList.add('hidden');
      } else if (state.tab === 'trash') {
        emptyTitle.textContent = '휴지통이 깨끗해요';
        emptyDesc.innerHTML = '삭제한 메모는 이곳에 잠시 보관됩니다.';
        emptyBtn.classList.add('hidden');
      } else {
        emptyTitle.textContent = '아직 메모가 없어요';
        emptyDesc.innerHTML = '위 입력창에 한 줄을 적거나 아래 + 버튼으로<br/>새로운 아이디어를 만들어 보세요.';
        emptyBtn.textContent = '새 메모 작성하기';
        emptyBtn.classList.remove('hidden');
        emptyBtn.onclick = () => createAndOpenNote();
      }
    } else {
      emptyState.classList.add('hidden');
    }
  }

  function renderStatsView() {
    const active = state.notes.filter((n) => !n.trashed);
    const tags = getAllTags(active);
    let totalChecks = 0, doneChecks = 0;
    for (const n of active) {
      for (const c of (n.checklist || [])) {
        totalChecks++;
        if (c.done) doneChecks++;
      }
    }
    const rate = totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0;

    document.getElementById('statTotalNotes').textContent = active.length;
    document.getElementById('statTotalTags').textContent = tags.length;
    document.getElementById('statCheckRate').textContent = `${rate}%`;

    const counts = {};
    for (const c of COLORS) counts[c.id] = 0;
    for (const n of active) counts[n.color] = (counts[n.color] || 0) + 1;

    const bar = document.getElementById('colorBarChart');
    const legend = document.getElementById('colorLegend');

    if (active.length === 0) {
      bar.innerHTML = '';
      legend.innerHTML = '<div class="panel-sub">메모를 추가하면 색감 통계가 표시돼요.</div>';
    } else {
      bar.innerHTML = COLORS
        .filter((c) => counts[c.id] > 0)
        .map((c) => `<div style="width:${(counts[c.id] / active.length) * 100}%;background:${c.hex}"></div>`)
        .join('');
      legend.innerHTML = COLORS
        .filter((c) => counts[c.id] > 0)
        .map((c) => `
          <button type="button" data-stat-color="${c.id}" class="legend-item">
            <span class="chip-dot" style="background:${c.hex}"></span>
            <span>${c.name}</span>
            <strong>${counts[c.id]}</strong>
          </button>`).join('');
      legend.querySelectorAll('[data-stat-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.tab = 'notes';
          state.selectedTag = 'ALL';
          state.selectedColor = btn.dataset.statColor;
          render();
        });
      });
    }

    const tagList = document.getElementById('tagManageList');
    if (tags.length === 0) {
      tagList.innerHTML = '<div class="panel-sub">아직 등록된 태그가 없어요.</div>';
    } else {
      tagList.innerHTML = tags.map(([t, cnt]) => {
        const pct = Math.max(8, Math.round((cnt / active.length) * 100));
        return `
          <div class="tag-row">
            <button type="button" data-stat-tag="${escapeHtml(t)}" class="tag-row-btn">
              <div class="tag-row-top">
                <strong>#${escapeHtml(t)}</strong>
                <span class="panel-sub">${cnt}개</span>
              </div>
              <div class="tag-progress-track">
                <div class="tag-progress-fill" style="width:${pct}%"></div>
              </div>
            </button>
            <button type="button" data-del-tag="${escapeHtml(t)}" class="icon-btn" style="width:32px;height:32px;color:var(--muted)" aria-label="태그 삭제">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>`;
      }).join('');

      tagList.querySelectorAll('[data-stat-tag]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.tab = 'notes';
          state.selectedColor = 'ALL';
          state.selectedTag = btn.dataset.statTag;
          render();
        });
      });
      tagList.querySelectorAll('[data-del-tag]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.delTag;
          for (const n of state.notes) n.tags = (n.tags || []).filter((x) => x !== target);
          if (state.selectedTag === target) state.selectedTag = 'ALL';
          persist();
          render();
          showToast(`#${target} 태그를 정리했습니다`);
        });
      });
    }
  }

  function render() {
    applyTheme();
    document.getElementById('quickColorDot').style.background = colorMeta(state.quickColor).hex;
    renderHeader();
    renderNav();
    renderFilterStrip();
    renderNotesView();
  }

  // Editor Logic
  function createAndOpenNote(preset = {}) {
    const now = Date.now();
    const note = {
      id: createId(),
      title: preset.title || '',
      body: preset.body || '',
      tags: preset.tags ? [...preset.tags] : (state.selectedTag !== 'ALL' && state.selectedTag !== 'PINNED' ? [state.selectedTag] : []),
      color: preset.color || state.quickColor || 'coral',
      pinned: false,
      archived: false,
      trashed: false,
      checklist: preset.checklist || [],
      createdAt: now,
      updatedAt: now,
    };
    state.notes.unshift(note);
    if (state.tab !== 'notes') state.tab = 'notes';
    persist();
    render();
    openEditor(note.id);
  }

  function getEditingNote() {
    return state.notes.find((n) => n.id === editingId) || null;
  }

  function openEditor(id) {
    editingId = id;
    const n = getEditingNote();
    if (!n) return;
    document.getElementById('editorOverlay').classList.remove('hidden');
    document.getElementById('editorTitle').value = n.title || '';
    document.getElementById('editorBody').value = n.body || '';
    syncEditorUI();
    autoResizeBody();
    if (!n.title && !n.body) {
      setTimeout(() => document.getElementById('editorTitle').focus(), 80);
    }
  }

  function closeEditor() {
    const n = getEditingNote();
    if (n) {
      const hasText = (n.title || '').trim() || (n.body || '').trim();
      const hasChecks = (n.checklist || []).some((c) => c.text.trim());
      if (!hasText && !hasChecks && !n.trashed) {
        state.notes = state.notes.filter((x) => x.id !== n.id);
      } else {
        n.checklist = (n.checklist || []).filter((c) => c.text.trim());
      }
      persist();
    }
    editingId = null;
    document.getElementById('editorOverlay').classList.add('hidden');
    render();
  }

  function autoResizeBody() {
    const ta = document.getElementById('editorBody');
    ta.style.height = 'auto';
    ta.style.height = Math.max(130, ta.scrollHeight) + 'px';
  }

  function syncEditorUI() {
    const n = getEditingNote();
    if (!n) return;
    const cm = colorMeta(n.color);

    document.getElementById('editorColorStripe').style.background = cm.hex;

    const pinBtn = document.getElementById('editorPinBtn');
    pinBtn.style.color = n.pinned ? cm.hex : 'var(--muted)';
    pinBtn.querySelector('svg').setAttribute('fill', n.pinned ? 'currentColor' : 'none');

    const archBtn = document.getElementById('editorArchiveBtn');
    archBtn.style.color = n.archived ? '#12b886' : 'var(--muted)';

    const totalChars = ((n.title || '') + (n.body || '')).replace(/\s/g, '').length;
    document.getElementById('editorMeta').textContent = `${totalChars}자`;
    document.getElementById('editorUpdatedAt').textContent = `수정 ${formatFullTime(n.updatedAt)}`;

    const swWrap = document.getElementById('editorColorSwatches');
    swWrap.innerHTML = COLORS.map((c) => `
      <button type="button" data-pick-color="${c.id}" class="swatch ${n.color === c.id ? 'active' : ''}" style="background:${c.hex}" aria-label="${c.name}"></button>`).join('');
    swWrap.querySelectorAll('[data-pick-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        n.color = btn.dataset.pickColor;
        n.updatedAt = Date.now();
        persist();
        syncEditorUI();
      });
    });

    const tagWrap = document.getElementById('editorTagsList');
    tagWrap.innerHTML = (n.tags || []).map((t) => `
      <span class="tag-chip-edit" style="background:${cm.hex}22">
        <span>#${escapeHtml(t)}</span>
        <button type="button" data-remove-tag="${escapeHtml(t)}" aria-label="태그 제거">×</button>
      </span>`).join('');
    tagWrap.querySelectorAll('[data-remove-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        n.tags = (n.tags || []).filter((x) => x !== btn.dataset.removeTag);
        n.updatedAt = Date.now();
        persist();
        syncEditorUI();
      });
    });

    const existingTagNames = getAllTags(state.notes).map(([t]) => t);
    const candidates = Array.from(new Set([...existingTagNames, ...SUGGESTED_TAGS]))
      .filter((t) => !(n.tags || []).includes(t))
      .slice(0, 8);
    const sugWrap = document.getElementById('editorTagSuggestions');
    sugWrap.innerHTML = candidates.map((t) => `
      <button type="button" data-suggest-tag="${escapeHtml(t)}" class="tag-sug-btn">+#${escapeHtml(t)}</button>`).join('');
    sugWrap.querySelectorAll('[data-suggest-tag]').forEach((btn) => {
      btn.addEventListener('click', () => addTagToEditing(btn.dataset.suggestTag));
    });

    const checks = n.checklist || [];
    const doneCnt = checks.filter((c) => c.done).length;
    document.getElementById('editorCheckCount').textContent = checks.length ? `(${doneCnt}/${checks.length})` : '';
    const chkWrap = document.getElementById('editorChecklist');
    chkWrap.innerHTML = checks.map((c) => `
      <div class="checklist-row">
        <button type="button" data-ed-chk-toggle="${escapeHtml(c.id)}" class="chk-box ${c.done ? 'done' : ''}" style="--nc:${cm.hex};width:20px;height:20px;margin-top:0">
          ${c.done ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>' : ''}
        </button>
        <input type="text" data-ed-chk-text="${escapeHtml(c.id)}" value="${escapeHtml(c.text)}" placeholder="할 일을 입력하세요" class="chk-input ${c.done ? 'done' : ''}" />
        <button type="button" data-ed-chk-del="${escapeHtml(c.id)}" class="icon-btn" style="width:28px;height:28px;color:var(--muted)" aria-label="삭제">×</button>
      </div>`).join('');

    chkWrap.querySelectorAll('[data-ed-chk-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = checks.find((x) => x.id === btn.dataset.edChkToggle);
        if (!item) return;
        item.done = !item.done;
        n.updatedAt = Date.now();
        persist();
        syncEditorUI();
      });
    });
    chkWrap.querySelectorAll('[data-ed-chk-text]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const item = checks.find((x) => x.id === inp.dataset.edChkText);
        if (!item) return;
        item.text = inp.value;
        n.updatedAt = Date.now();
        persist();
        flashSaveStatus();
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addChecklistItem();
        }
      });
    });
    chkWrap.querySelectorAll('[data-ed-chk-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        n.checklist = checks.filter((x) => x.id !== btn.dataset.edChkDel);
        n.updatedAt = Date.now();
        persist();
        syncEditorUI();
      });
    });
  }

  let saveFlashTimer;
  function flashSaveStatus() {
    const el = document.getElementById('editorSaveStatus');
    el.textContent = '저장됨 ✓';
    clearTimeout(saveFlashTimer);
    saveFlashTimer = setTimeout(() => { el.textContent = '자동 저장'; }, 1200);
  }

  function addTagToEditing(raw) {
    const n = getEditingNote();
    if (!n) return;
    const clean = raw.replace(/^#+/, '').replace(/[,]/g, '').trim();
    if (!clean) return;
    n.tags = n.tags || [];
    if (!n.tags.includes(clean)) {
      n.tags.push(clean);
      n.updatedAt = Date.now();
      persist();
      syncEditorUI();
    }
    document.getElementById('editorTagInput').value = '';
  }

  function addChecklistItem() {
    const n = getEditingNote();
    if (!n) return;
    n.checklist = n.checklist || [];
    const newItem = { id: createId(), text: '', done: false };
    n.checklist.push(newItem);
    n.updatedAt = Date.now();
    persist();
    syncEditorUI();
    const inp = document.querySelector(`[data-ed-chk-text="${newItem.id}"]`);
    if (inp) inp.focus();
  }

  // Export Helpers
  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportJson() {
    const date = new Date().toISOString().slice(0, 10);
    downloadFile(JSON.stringify({ app: 'SparkNote', exportedAt: new Date().toISOString(), notes: state.notes }, null, 2), `sparknote-backup-${date}.json`, 'application/json');
    showToast('JSON 백업 파일을 저장했습니다');
  }

  function noteToMarkdown(n) {
    const lines = [];
    lines.push(`# ${n.title || '제목 없음'}`);
    if (n.tags?.length) lines.push(`태그: ${n.tags.map((t) => '#' + t).join(' ')}`);
    lines.push(`수정: ${formatFullTime(n.updatedAt)}`);
    lines.push('');
    if (n.body) lines.push(n.body, '');
    if (n.checklist?.length) {
      for (const c of n.checklist) lines.push(`- [${c.done ? 'x' : ' '}] ${c.text}`);
      lines.push('');
    }
    return lines.join('\n');
  }

  function exportMarkdown() {
    const date = new Date().toISOString().slice(0, 10);
    const active = state.notes.filter((n) => !n.trashed);
    downloadFile(active.map(noteToMarkdown).join('\n---\n\n'), `sparknote-notes-${date}.md`, 'text/markdown;charset=utf-8');
    showToast('마크다운 파일을 저장했습니다');
  }

  // Menu Sheet
  function openMenu() {
    const overlay = document.getElementById('menuOverlay');
    overlay.classList.remove('hidden');

    document.querySelectorAll('.theme-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeOpt === state.theme);
    });
    document.querySelectorAll('.sort-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sort === state.sortBy);
    });

    const cf = document.getElementById('menuColorFilter');
    cf.innerHTML = `<button type="button" data-mf-color="ALL" class="filter-chip ${state.selectedColor === 'ALL' ? 'active' : ''}">전체</button>` +
      COLORS.map((c) => `<button type="button" data-mf-color="${c.id}" class="swatch ${state.selectedColor === c.id ? 'active' : ''}" style="background:${c.hex}" aria-label="${c.name}"></button>`).join('');

    cf.querySelectorAll('[data-mf-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedColor = btn.dataset.mfColor;
        overlay.classList.add('hidden');
        if (state.tab === 'stats') state.tab = 'notes';
        render();
      });
    });
  }

  // Listeners
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      if (state.selectedTag === 'PINNED' && state.tab !== 'notes') state.selectedTag = 'ALL';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.getElementById('fabNewNote').addEventListener('click', () => createAndOpenNote());

  document.getElementById('quickColorDot').addEventListener('click', () => {
    const idx = COLORS.findIndex((c) => c.id === state.quickColor);
    state.quickColor = COLORS[(idx + 1) % (COLORS.length - 1)].id;
    persist();
    document.getElementById('quickColorDot').style.background = colorMeta(state.quickColor).hex;
  });

  document.getElementById('quickCaptureForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('quickInput');
    const text = input.value.trim();
    if (!text) return;

    const tagMatches = text.match(/#([^\s#]+)/g) || [];
    const tags = tagMatches.map((m) => m.slice(1)).filter(Boolean);
    if (state.selectedTag !== 'ALL' && state.selectedTag !== 'PINNED' && !tags.includes(state.selectedTag)) {
      tags.unshift(state.selectedTag);
    }
    const cleaned = text.replace(/#([^\s#]+)/g, '').trim();
    const now = Date.now();
    state.notes.unshift({
      id: createId(),
      title: cleaned.length <= 28 ? cleaned : cleaned.slice(0, 28) + '…',
      body: cleaned.length <= 28 ? '' : cleaned,
      tags,
      color: state.quickColor,
      pinned: false,
      archived: false,
      trashed: false,
      checklist: [],
      createdAt: now,
      updatedAt: now,
    });
    input.value = '';
    persist();
    render();
    showToast('아이디어를 빠르게 기록했습니다 ✨');
  });

  const searchBarWrap = document.getElementById('searchBarWrap');
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const toggleSearch = (forceOpen = null) => {
    const open = forceOpen !== null ? forceOpen : searchBarWrap.classList.contains('hidden');
    searchBarWrap.classList.toggle('hidden', !open);
    if (open) searchInput.focus();
  };

  document.getElementById('toggleSearchBtn').addEventListener('click', () => toggleSearch());
  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    clearSearchBtn.classList.toggle('hidden', !state.search);
    if (state.tab === 'stats') state.tab = 'notes';
    render();
  });
  clearSearchBtn.addEventListener('click', () => {
    state.search = '';
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    render();
    searchInput.focus();
  });

  document.getElementById('toggleLayoutBtn').addEventListener('click', () => {
    state.layout = state.layout === 'grid' ? 'list' : 'grid';
    persist();
    render();
  });

  document.getElementById('openMenuBtn').addEventListener('click', openMenu);
  document.getElementById('closeMenuBtn').addEventListener('click', () => document.getElementById('menuOverlay').classList.add('hidden'));
  document.getElementById('menuOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'menuOverlay') e.currentTarget.classList.add('hidden');
  });

  document.querySelectorAll('.theme-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.theme = btn.dataset.themeOpt;
      persist();
      document.querySelectorAll('.theme-opt').forEach((b) => b.classList.toggle('active', b === btn));
      applyTheme();
    });
  });

  document.querySelectorAll('.sort-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sortBy = btn.dataset.sort;
      persist();
      document.getElementById('menuOverlay').classList.add('hidden');
      render();
    });
  });

  document.getElementById('menuExportJsonBtn').addEventListener('click', exportJson);
  document.getElementById('menuExportMdBtn').addEventListener('click', exportMarkdown);
  document.getElementById('statsExportJsonBtn').addEventListener('click', exportJson);
  document.getElementById('statsExportMdBtn').addEventListener('click', exportMarkdown);

  document.getElementById('menuResetDemoBtn').addEventListener('click', () => {
    state.notes = [...getSampleNotes(), ...state.notes];
    persist();
    document.getElementById('menuOverlay').classList.add('hidden');
    state.tab = 'notes';
    render();
    showToast('샘플 메모 6개를 추가했습니다');
  });

  document.getElementById('importFileInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const incoming = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.notes) ? parsed.notes : null);
        if (!incoming) throw new Error('invalid');
        const existingIds = new Set(state.notes.map((n) => n.id));
        let added = 0;
        for (const n of incoming) {
          if (!n || typeof n !== 'object') continue;
          const id = n.id && !existingIds.has(n.id) ? n.id : createId();
          state.notes.push({
            id,
            title: String(n.title || ''),
            body: String(n.body || ''),
            tags: Array.isArray(n.tags) ? n.tags.map(String) : [],
            color: COLORS.some((c) => c.id === n.color) ? n.color : 'coral',
            pinned: Boolean(n.pinned),
            archived: Boolean(n.archived),
            trashed: Boolean(n.trashed),
            checklist: Array.isArray(n.checklist) ? n.checklist : [],
            createdAt: Number(n.createdAt) || Date.now(),
            updatedAt: Number(n.updatedAt) || Date.now(),
          });
          added++;
        }
        persist();
        state.tab = 'notes';
        render();
        showToast(`백업에서 메모 ${added}개를 불러왔습니다`);
      } catch {
        showToast('올바른 JSON 백업 파일이 아닙니다');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('emptyTrashBtn').addEventListener('click', () => {
    const removed = state.notes.filter((n) => n.trashed);
    if (!removed.length) return;
    state.notes = state.notes.filter((n) => !n.trashed);
    persist();
    render();
    showToast('휴지통을 비웠습니다', () => {
      state.notes = [...state.notes, ...removed];
      persist();
      render();
    });
  });

  document.getElementById('closeEditorBtn').addEventListener('click', closeEditor);
  document.getElementById('editorOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'editorOverlay') closeEditor();
  });

  document.getElementById('editorTitle').addEventListener('input', (e) => {
    const n = getEditingNote();
    if (!n) return;
    n.title = e.target.value;
    n.updatedAt = Date.now();
    persist();
    flashSaveStatus();
    document.getElementById('editorMeta').textContent = `${((n.title || '') + (n.body || '')).replace(/\s/g, '').length}자`;
  });

  document.getElementById('editorBody').addEventListener('input', (e) => {
    const n = getEditingNote();
    if (!n) return;
    n.body = e.target.value;
    n.updatedAt = Date.now();
    autoResizeBody();
    persist();
    flashSaveStatus();
    document.getElementById('editorMeta').textContent = `${((n.title || '') + (n.body || '')).replace(/\s/g, '').length}자`;
  });

  document.getElementById('editorTagInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTagToEditing(e.target.value);
    }
  });
  document.getElementById('editorAddTagBtn').addEventListener('click', () => addTagToEditing(document.getElementById('editorTagInput').value));
  document.getElementById('addChecklistBtn').addEventListener('click', addChecklistItem);

  document.getElementById('editorPinBtn').addEventListener('click', () => {
    const n = getEditingNote();
    if (!n) return;
    n.pinned = !n.pinned;
    persist();
    syncEditorUI();
    showToast(n.pinned ? '상단에 고정했습니다' : '고정을 해제했습니다');
  });

  document.getElementById('editorArchiveBtn').addEventListener('click', () => {
    const n = getEditingNote();
    if (!n) return;
    n.archived = !n.archived;
    if (n.archived) n.pinned = false;
    n.updatedAt = Date.now();
    persist();
    closeEditor();
    showToast(n.archived ? '보관함으로 이동했습니다' : '보관함에서 꺼냈습니다', () => {
      n.archived = !n.archived;
      persist();
      render();
    });
  });

  document.getElementById('editorDeleteBtn').addEventListener('click', () => {
    const n = getEditingNote();
    if (!n) return;
    if (n.trashed) {
      state.notes = state.notes.filter((x) => x.id !== n.id);
      persist();
      closeEditor();
      showToast('영구 삭제했습니다');
    } else {
      n.trashed = true;
      n.pinned = false;
      n.updatedAt = Date.now();
      persist();
      closeEditor();
      showToast('휴지통으로 이동했습니다', () => {
        n.trashed = false;
        persist();
        render();
      });
    }
  });

  document.getElementById('editorCopyBtn').addEventListener('click', async () => {
    const n = getEditingNote();
    if (!n) return;
    try {
      await navigator.clipboard.writeText(noteToMarkdown(n));
      showToast('마크다운으로 복사했습니다');
    } catch {
      showToast('복사에 실패했습니다');
    }
  });

  document.getElementById('editorDuplicateBtn').addEventListener('click', () => {
    const n = getEditingNote();
    if (!n) return;
    const now = Date.now();
    const copy = {
      ...JSON.parse(JSON.stringify(n)),
      id: createId(),
      title: (n.title || '제목 없음') + ' (사본)',
      pinned: false,
      createdAt: now,
      updatedAt: now,
    };
    state.notes.unshift(copy);
    persist();
    openEditor(copy.id);
    showToast('메모를 복제했습니다');
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      toggleSearch(true);
    } else if (e.key === 'Escape') {
      if (!document.getElementById('editorOverlay').classList.contains('hidden')) closeEditor();
      else if (!document.getElementById('menuOverlay').classList.contains('hidden')) document.getElementById('menuOverlay').classList.add('hidden');
    }
  });

  // Register Service Worker for Offline & Home Screen Install
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initial render
  render();
  setupInstallBanner();
})();
