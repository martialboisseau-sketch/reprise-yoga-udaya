(function () {
  'use strict';

  const STORAGE_KEY = 'udaya_reprise_state_v1';
  const CLASSES = window.UDAYA_CLASSES || [];
  const WEEKS = window.PROGRAM_WEEKS || [];
  const NEXT_PROGRAMS = window.NEXT_PROGRAMS || [];
  const MED_CLASSES = window.MEDITATION_CLASSES || [];
  const MED_WEEKS = window.MEDITATION_WEEKS || [];
  const NEXT_MED_PROGRAMS = window.NEXT_MEDITATION_PROGRAMS || [];

  const CLASS_MAP = new Map(CLASSES.map((c) => [c.id, c]));
  const MED_CLASS_MAP = new Map(MED_CLASSES.map((c) => [c.id, c]));

  const LEVEL_LABELS = {
    1: 'Level 1 (Beginner)',
    2: 'Level 2 (Moderate)',
    3: 'Level 3 (Intermediate)',
    4: 'Level 4 (Advanced)'
  };

  let state = loadState();
  let currentView = 'programme';
  let replaceTarget = null; // { week, slotKey, label } ou null
  let addExtraWeek = null; // 1..8 ou null
  let selectedTargetWeek = String(state.activeWeek || 1);
  let historyFilter = 'all';
  let todayFilters = {
    energy: 'normal',
    duration: 'short',
    focus: 'all'
  };
  let toastTimer = null;

  // Eléments DOM
  const navButtons = document.querySelectorAll('.seg-btn[data-view]');
  const brandHome = document.getElementById('brand-home');
  const viewSections = {
    programme: document.getElementById('view-programme'),
    meditation: document.getElementById('view-meditation'),
    aujourdhui: document.getElementById('view-aujourdhui'),
    historique: document.getElementById('view-historique')
  };

  const headerProgressText = document.getElementById('header-progress-text');
  const progSummaryLabel = document.getElementById('prog-summary-label');
  const progSummaryPct = document.getElementById('prog-summary-pct');
  const progTrack = document.getElementById('prog-track');
  const progFill = document.getElementById('prog-fill');
  const weekTabsEl = document.getElementById('week-tabs');
  const weekTitleEl = document.getElementById('week-title');
  const weekMetaEl = document.getElementById('week-meta');
  const weekCountEl = document.getElementById('week-count');
  const weekTipEl = document.getElementById('week-tip');
  const sessionListEl = document.getElementById('session-list');
  const addExtraWeekBtn = document.getElementById('add-extra-week-btn');
  const nextProgramsListEl = document.getElementById('next-programs-list');

  const medSummaryLabel = document.getElementById('med-summary-label');
  const medSummaryPct = document.getElementById('med-summary-pct');
  const medTrack = document.getElementById('med-track');
  const medFill = document.getElementById('med-fill');
  const medWeekTabsEl = document.getElementById('med-week-tabs');
  const medWeekTitleEl = document.getElementById('med-week-title');
  const medWeekMetaEl = document.getElementById('med-week-meta');
  const medWeekCountEl = document.getElementById('med-week-count');
  const medWeekTipEl = document.getElementById('med-week-tip');
  const medSessionListEl = document.getElementById('med-session-list');
  const medExtraSelect = document.getElementById('med-extra-select');
  const medAddExtraBtn = document.getElementById('med-add-extra-btn');
  const nextMedProgramsListEl = document.getElementById('next-med-programs-list');

  const historyFilterBtns = document.querySelectorAll('#history-filter-control .seg-option');

  const replaceBannerEl = document.getElementById('replace-banner');
  const replaceBannerTextEl = document.getElementById('replace-banner-text');
  const cancelReplaceBtn = document.getElementById('cancel-replace-btn');
  const energyBtns = document.querySelectorAll('#energy-control .seg-option');
  const durationBtns = document.querySelectorAll('#duration-control .seg-option');
  const focusSelect = document.getElementById('focus-select');
  const weekTargetGroup = document.getElementById('week-target-group');
  const weekTargetSelect = document.getElementById('week-target-select');
  const resultsCountEl = document.getElementById('results-count');
  const resultsNoteEl = document.getElementById('results-note');
  const recommendationsListEl = document.getElementById('recommendations-list');

  const statTotalSessionsEl = document.getElementById('stat-total-sessions');
  const statExtraSessionsEl = document.getElementById('stat-extra-sessions');
  const statTotalMinutesEl = document.getElementById('stat-total-minutes');
  const statWeeksDoneEl = document.getElementById('stat-weeks-done');
  const historyEmptyEl = document.getElementById('history-empty');
  const historyListEl = document.getElementById('history-list');
  const historyAddExtraBtn = document.getElementById('history-add-extra-btn');
  const exportBtn = document.getElementById('export-btn');
  const importInput = document.getElementById('import-input');
  const resetBtn = document.getElementById('reset-btn');
  const toastEl = document.getElementById('toast');

  function getDefaultState() {
    return {
      completedSlots: {},
      replacedSlots: {},
      freeLogs: [],
      activeWeek: null,
      medCompletedSlots: {},
      medExtraLogs: [],
      activeMedWeek: null
    };
  }

  function normalizeFreeLogs(logs, maxWeek = 8) {
    if (!Array.isArray(logs)) return [];
    return logs
      .filter((entry) => entry && typeof entry === 'object' && typeof entry.classId === 'string')
      .map((entry) => ({
        id: typeof entry.id === 'string' ? entry.id : `extra-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        date: typeof entry.date === 'string' ? entry.date : new Date().toISOString(),
        classId: entry.classId,
        week: typeof entry.week === 'number' && entry.week >= 1 && entry.week <= maxWeek ? entry.week : null,
        completed: entry.completed !== false
      }));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = getDefaultState();
        fresh.activeWeek = detectFirstIncompleteWeek(fresh);
        fresh.activeMedWeek = detectFirstIncompleteMedWeek(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const merged = {
        completedSlots: parsed.completedSlots && typeof parsed.completedSlots === 'object' ? parsed.completedSlots : {},
        replacedSlots: parsed.replacedSlots && typeof parsed.replacedSlots === 'object' ? parsed.replacedSlots : {},
        freeLogs: normalizeFreeLogs(parsed.freeLogs, 8),
        activeWeek: typeof parsed.activeWeek === 'number' && parsed.activeWeek >= 1 && parsed.activeWeek <= 8
          ? parsed.activeWeek
          : null,
        medCompletedSlots: parsed.medCompletedSlots && typeof parsed.medCompletedSlots === 'object' ? parsed.medCompletedSlots : {},
        medExtraLogs: normalizeFreeLogs(parsed.medExtraLogs, 4),
        activeMedWeek: typeof parsed.activeMedWeek === 'number' && parsed.activeMedWeek >= 1 && parsed.activeMedWeek <= 4
          ? parsed.activeMedWeek
          : null
      };
      if (merged.activeWeek === null) {
        merged.activeWeek = detectFirstIncompleteWeek(merged);
      }
      if (merged.activeMedWeek === null) {
        merged.activeMedWeek = detectFirstIncompleteMedWeek(merged);
      }
      return merged;
    } catch (err) {
      const fallback = getDefaultState();
      fallback.activeWeek = 1;
      fallback.activeMedWeek = 1;
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast('Impossible d’enregistrer localement dans le navigateur.');
    }
  }

  function detectFirstIncompleteWeek(targetState) {
    for (const weekObj of WEEKS) {
      const coreSlots = weekObj.slots.filter((s) => !s.optional);
      const allDone = coreSlots.every((s) => Boolean(targetState.completedSlots[s.key]));
      if (!allDone) return weekObj.week;
    }
    return 8;
  }

  function detectFirstIncompleteMedWeek(targetState) {
    for (const weekObj of MED_WEEKS) {
      const allDone = weekObj.slots.every((s) => Boolean(targetState.medCompletedSlots[s.key]));
      if (!allDone) return weekObj.week;
    }
    return 4;
  }

  function getEffectiveClassForSlot(slot) {
    const customId = state.replacedSlots[slot.key];
    return CLASS_MAP.get(customId || slot.classId) || CLASS_MAP.get(slot.classId);
  }

  function getCoreStats() {
    let totalCore = 0;
    let doneCore = 0;
    let weeksDone = 0;

    for (const weekObj of WEEKS) {
      const core = weekObj.slots.filter((s) => !s.optional);
      totalCore += core.length;
      const completedInWeek = core.filter((s) => Boolean(state.completedSlots[s.key])).length;
      doneCore += completedInWeek;
      if (completedInWeek === core.length && core.length > 0) {
        weeksDone += 1;
      }
    }

    return { totalCore, doneCore, weeksDone };
  }

  function getExtraStats() {
    const doneLogs = state.freeLogs.filter((log) => log.completed !== false);
    return {
      doneExtraTotal: doneLogs.length,
      getDoneExtraForWeek: (weekNum) => doneLogs.filter((log) => log.week === weekNum).length
    };
  }

  function getMedCoreStats() {
    let totalMed = 0;
    let doneMed = 0;
    let medWeeksDone = 0;

    for (const weekObj of MED_WEEKS) {
      totalMed += weekObj.slots.length;
      const completedInWeek = weekObj.slots.filter((s) => Boolean(state.medCompletedSlots[s.key])).length;
      doneMed += completedInWeek;
      if (completedInWeek === weekObj.slots.length && weekObj.slots.length > 0) {
        medWeeksDone += 1;
      }
    }

    return { totalMed, doneMed, medWeeksDone };
  }

  function getMedExtraStats() {
    const doneLogs = state.medExtraLogs.filter((log) => log.completed !== false);
    return {
      doneMedExtraTotal: doneLogs.length,
      getDoneMedExtraForWeek: (weekNum) => doneLogs.filter((log) => log.week === weekNum).length
    };
  }

  function parseTargetWeek(value) {
    if (value === 'none' || value === '' || value === null || value === undefined) return null;
    const num = Number(value);
    return Number.isInteger(num) && num >= 1 && num <= 8 ? num : null;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function formatDateFR(isoString) {
    try {
      const d = new Date(isoString);
      return new Intl.DateTimeFormat('fr-FR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(d);
    } catch (err) {
      return isoString;
    }
  }

  function switchView(viewName) {
    if (!viewSections[viewName]) return;
    currentView = viewName;
    if (viewName !== 'aujourdhui') {
      replaceTarget = null;
      addExtraWeek = null;
    }

    navButtons.forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    Object.entries(viewSections).forEach(([key, section]) => {
      const active = key === viewName;
      section.hidden = !active;
      section.classList.toggle('is-active', active);
    });

    if (viewName === 'programme') renderProgramme();
    if (viewName === 'meditation') renderMeditation();
    if (viewName === 'aujourdhui') renderToday();
    if (viewName === 'historique') renderHistory();
  }

  function renderHeaderProgress() {
    if (currentView === 'meditation') {
      const { totalMed, doneMed } = getMedCoreStats();
      const { doneMedExtraTotal } = getMedExtraStats();
      const extraSuffix = doneMedExtraTotal > 0 ? ` (+${doneMedExtraTotal} supp.)` : '';
      headerProgressText.textContent = `${doneMed} / ${totalMed} médit.${extraSuffix}`;
      return;
    }
    const { totalCore, doneCore } = getCoreStats();
    const { doneExtraTotal } = getExtraStats();
    const extraSuffix = doneExtraTotal > 0 ? ` (+${doneExtraTotal} supp.)` : '';
    headerProgressText.textContent = `${doneCore} / ${totalCore} yoga${extraSuffix}`;
  }

  function createCheckSvg() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M3.5 8.5L6.5 11.5L12.5 4.5');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  function createProgrammeSessionRow({ cls, slotLabel, isChecked, note, onToggle, actions }) {
    const li = document.createElement('li');
    li.className = 'session-item';
    if (isChecked) li.classList.add('is-completed');

    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'check-btn';
    if (isChecked) checkBtn.classList.add('is-checked');
    checkBtn.setAttribute('aria-label', isChecked ? `Décocher ${cls.title}` : `Cocher ${cls.title}`);
    checkBtn.setAttribute('aria-pressed', isChecked ? 'true' : 'false');
    checkBtn.appendChild(createCheckSvg());
    checkBtn.addEventListener('click', onToggle);

    const body = document.createElement('div');
    body.className = 'session-body';

    const slotLine = document.createElement('p');
    slotLine.className = 'session-slot-line';
    slotLine.textContent = slotLabel;

    const title = document.createElement('h3');
    title.className = 'session-title';
    title.textContent = cls.title;

    const meta = document.createElement('p');
    meta.className = 'session-meta';
    meta.textContent = `${cls.duration} min · ${LEVEL_LABELS[cls.level] || `Level ${cls.level}`} · ${cls.style} · ${cls.teacher}`;

    const desc = document.createElement('p');
    desc.className = 'session-desc';
    desc.textContent = cls.description;

    body.appendChild(slotLine);
    body.appendChild(title);
    body.appendChild(meta);
    body.appendChild(desc);

    if (note) {
      const noteEl = document.createElement('p');
      noteEl.className = 'session-note';
      noteEl.textContent = note;
      body.appendChild(noteEl);
    }

    const actionsEl = document.createElement('div');
    actionsEl.className = 'session-actions';
    actions.forEach((node) => actionsEl.appendChild(node));

    li.appendChild(checkBtn);
    li.appendChild(body);
    li.appendChild(actionsEl);
    return li;
  }

  function createOpenUdayaLink(url) {
    const openLink = document.createElement('a');
    openLink.href = url;
    openLink.target = '_blank';
    openLink.rel = 'noopener noreferrer';
    openLink.className = 'btn-primary';
    openLink.textContent = 'Ouvrir sur Udaya';
    return openLink;
  }

  function renderProgramme() {
    renderHeaderProgress();

    const { totalCore, doneCore } = getCoreStats();
    const { doneExtraTotal, getDoneExtraForWeek } = getExtraStats();
    const pct = totalCore > 0 ? Math.round((doneCore / totalCore) * 100) : 0;

    const extraSummarySuffix = doneExtraTotal > 0 ? ` · +${doneExtraTotal} supp.` : '';
    progSummaryLabel.textContent = `Progression socle : ${doneCore} sur ${totalCore} séances validées${extraSummarySuffix}`;
    progSummaryPct.textContent = `${pct} %`;
    progTrack.setAttribute('aria-valuenow', String(doneCore));
    progFill.style.width = `${pct}%`;

    // Onglets S1 - S8
    weekTabsEl.innerHTML = '';
    WEEKS.forEach((weekObj) => {
      const core = weekObj.slots.filter((s) => !s.optional);
      const isWeekDone = core.every((s) => Boolean(state.completedSlots[s.key]));
      const isActive = weekObj.week === state.activeWeek;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'week-tab';
      if (isActive) btn.classList.add('is-active');
      if (isWeekDone) btn.classList.add('is-done');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.textContent = `S${weekObj.week}`;

      if (isWeekDone) {
        const dot = document.createElement('span');
        dot.className = 'week-tab-dot';
        dot.setAttribute('aria-hidden', 'true');
        btn.appendChild(dot);
      }

      btn.addEventListener('click', () => {
        state.activeWeek = weekObj.week;
        saveState();
        renderProgramme();
      });

      weekTabsEl.appendChild(btn);
    });

    // Détails de la semaine active
    const weekObj = WEEKS.find((w) => w.week === state.activeWeek) || WEEKS[0];
    const coreSlots = weekObj.slots.filter((s) => !s.optional);
    const doneInWeek = coreSlots.filter((s) => Boolean(state.completedSlots[s.key])).length;
    const extraDoneInWeek = getDoneExtraForWeek(weekObj.week);

    weekTitleEl.textContent = `Semaine ${weekObj.week}`;
    weekMetaEl.textContent = `${weekObj.phase} · ${weekObj.levelLabel}`;
    weekCountEl.textContent = `${doneInWeek} / ${coreSlots.length} séances socles${extraDoneInWeek > 0 ? ` · +${extraDoneInWeek} supp.` : ''}`;
    weekTipEl.textContent = weekObj.tip;

    sessionListEl.innerHTML = '';
    weekObj.slots.forEach((slot) => {
      const cls = getEffectiveClassForSlot(slot);
      if (!cls) return;

      const isChecked = Boolean(state.completedSlots[slot.key]);
      const isReplaced = Boolean(state.replacedSlots[slot.key]);
      const actions = [createOpenUdayaLink(cls.url)];

      const altBtn = document.createElement('button');
      altBtn.type = 'button';
      altBtn.className = 'text-action';
      altBtn.textContent = 'Alternative';
      altBtn.addEventListener('click', () => startReplaceSlot(weekObj.week, slot, cls));
      actions.push(altBtn);

      if (isReplaced) {
        const restoreBtn = document.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'text-action';
        restoreBtn.textContent = 'Rétablir l’originale';
        restoreBtn.addEventListener('click', () => {
          delete state.replacedSlots[slot.key];
          if (state.completedSlots[slot.key]) {
            state.completedSlots[slot.key].classId = slot.classId;
          }
          saveState();
          renderProgramme();
          showToast('Séance d’origine rétablie.');
        });
        actions.push(restoreBtn);
      }

      sessionListEl.appendChild(createProgrammeSessionRow({
        cls,
        slotLabel: isReplaced ? `${slot.label} (remplacée)` : slot.label,
        isChecked,
        note: slot.note && !isReplaced ? slot.note : '',
        onToggle: () => toggleSlotCompletion(slot, cls),
        actions
      }));
    });

    // Séances supplémentaires rattachées à la semaine
    const extraLogsForWeek = state.freeLogs.filter((log) => log.week === weekObj.week);
    extraLogsForWeek.forEach((log) => {
      const cls = CLASS_MAP.get(log.classId);
      if (!cls) return;

      const isChecked = log.completed !== false;
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'text-action danger-text';
      removeBtn.textContent = 'Retirer';
      removeBtn.addEventListener('click', () => {
        state.freeLogs = state.freeLogs.filter((item) => item.id !== log.id);
        saveState();
        renderProgramme();
        showToast('Séance supplémentaire retirée.');
      });

      sessionListEl.appendChild(createProgrammeSessionRow({
        cls,
        slotLabel: 'Séance supplémentaire',
        isChecked,
        note: '',
        onToggle: () => toggleExtraLogCompletion(log, cls),
        actions: [createOpenUdayaLink(cls.url), removeBtn]
      }));
    });

    addExtraWeekBtn.textContent = `Ajouter une séance supplémentaire à la semaine ${weekObj.week}`;
    renderProgramList(nextProgramsListEl, NEXT_PROGRAMS);
  }

  function renderProgramList(containerEl, programs) {
    containerEl.innerHTML = '';
    programs.forEach((prog) => {
      const li = document.createElement('li');
      li.className = 'program-row';

      const info = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.textContent = prog.title;

      const meta = document.createElement('p');
      meta.textContent = `${prog.teacher} · ${prog.level} · ${prog.style} · ${prog.duration}`;

      const desc = document.createElement('p');
      desc.textContent = prog.description;

      info.appendChild(h3);
      info.appendChild(meta);
      info.appendChild(desc);

      const link = document.createElement('a');
      link.href = prog.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'btn-secondary';
      link.textContent = 'Voir sur Udaya';

      li.appendChild(info);
      li.appendChild(link);
      containerEl.appendChild(li);
    });
  }

  function populateMedExtraSelect() {
    if (medExtraSelect.options.length > 0) return;
    MED_CLASSES.forEach((cls) => {
      const opt = document.createElement('option');
      opt.value = cls.id;
      opt.textContent = `${cls.title} (${cls.duration} min · ${cls.teacher})`;
      medExtraSelect.appendChild(opt);
    });
  }

  function toggleMedSlotCompletion(slot, cls) {
    if (state.medCompletedSlots[slot.key]) {
      delete state.medCompletedSlots[slot.key];
      saveState();
      renderMeditation();
      showToast(`Méditation décochée : ${cls.title}`);
    } else {
      state.medCompletedSlots[slot.key] = {
        completedAt: new Date().toISOString(),
        classId: cls.id
      };
      saveState();
      renderMeditation();
      showToast(`Méditation validée : ${cls.title}`);
    }
  }

  function toggleMedExtraCompletion(log, cls) {
    const nextCompleted = log.completed === false;
    log.completed = nextCompleted;
    if (nextCompleted) {
      log.date = new Date().toISOString();
    }
    saveState();
    renderMeditation();
    showToast(nextCompleted ? `Méditation validée : ${cls.title}` : `Méditation décochée : ${cls.title}`);
  }

  function renderMeditation() {
    renderHeaderProgress();
    populateMedExtraSelect();

    const { totalMed, doneMed } = getMedCoreStats();
    const { doneMedExtraTotal, getDoneMedExtraForWeek } = getMedExtraStats();
    const pct = totalMed > 0 ? Math.round((doneMed / totalMed) * 100) : 0;

    const extraSummarySuffix = doneMedExtraTotal > 0 ? ` · +${doneMedExtraTotal} supp.` : '';
    medSummaryLabel.textContent = `Progression méditation : ${doneMed} sur ${totalMed} séances validées${extraSummarySuffix}`;
    medSummaryPct.textContent = `${pct} %`;
    medTrack.setAttribute('aria-valuenow', String(doneMed));
    medFill.style.width = `${pct}%`;

    medWeekTabsEl.innerHTML = '';
    MED_WEEKS.forEach((weekObj) => {
      const isWeekDone = weekObj.slots.every((s) => Boolean(state.medCompletedSlots[s.key]));
      const isActive = weekObj.week === state.activeMedWeek;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'week-tab';
      if (isActive) btn.classList.add('is-active');
      if (isWeekDone) btn.classList.add('is-done');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.textContent = `S${weekObj.week}`;

      if (isWeekDone) {
        const dot = document.createElement('span');
        dot.className = 'week-tab-dot';
        dot.setAttribute('aria-hidden', 'true');
        btn.appendChild(dot);
      }

      btn.addEventListener('click', () => {
        state.activeMedWeek = weekObj.week;
        saveState();
        renderMeditation();
      });

      medWeekTabsEl.appendChild(btn);
    });

    const weekObj = MED_WEEKS.find((w) => w.week === state.activeMedWeek) || MED_WEEKS[0];
    const doneInWeek = weekObj.slots.filter((s) => Boolean(state.medCompletedSlots[s.key])).length;
    const extraDoneInWeek = getDoneMedExtraForWeek(weekObj.week);

    medWeekTitleEl.textContent = `Semaine ${weekObj.week}`;
    medWeekMetaEl.textContent = `${weekObj.phase} · ${weekObj.durationRange}`;
    medWeekCountEl.textContent = `${doneInWeek} / ${weekObj.slots.length} séances${extraDoneInWeek > 0 ? ` · +${extraDoneInWeek} supp.` : ''}`;
    medWeekTipEl.textContent = weekObj.tip;

    medSessionListEl.innerHTML = '';
    weekObj.slots.forEach((slot) => {
      const cls = MED_CLASS_MAP.get(slot.classId);
      if (!cls) return;

      const isChecked = Boolean(state.medCompletedSlots[slot.key]);
      medSessionListEl.appendChild(createProgrammeSessionRow({
        cls,
        slotLabel: `${slot.label} · ${cls.category}`,
        isChecked,
        note: '',
        onToggle: () => toggleMedSlotCompletion(slot, cls),
        actions: [createOpenUdayaLink(cls.url)]
      }));
    });

    const extraLogsForWeek = state.medExtraLogs.filter((log) => log.week === weekObj.week);
    extraLogsForWeek.forEach((log) => {
      const cls = MED_CLASS_MAP.get(log.classId);
      if (!cls) return;

      const isChecked = log.completed !== false;
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'text-action danger-text';
      removeBtn.textContent = 'Retirer';
      removeBtn.addEventListener('click', () => {
        state.medExtraLogs = state.medExtraLogs.filter((item) => item.id !== log.id);
        saveState();
        renderMeditation();
        showToast('Séance supplémentaire retirée.');
      });

      medSessionListEl.appendChild(createProgrammeSessionRow({
        cls,
        slotLabel: `Séance supplémentaire · ${cls.category}`,
        isChecked,
        note: '',
        onToggle: () => toggleMedExtraCompletion(log, cls),
        actions: [createOpenUdayaLink(cls.url), removeBtn]
      }));
    });

    renderProgramList(nextMedProgramsListEl, NEXT_MED_PROGRAMS);
  }

  function toggleSlotCompletion(slot, cls) {
    if (state.completedSlots[slot.key]) {
      delete state.completedSlots[slot.key];
      saveState();
      renderProgramme();
      showToast(`Séance décochée : ${cls.title}`);
    } else {
      state.completedSlots[slot.key] = {
        completedAt: new Date().toISOString(),
        classId: cls.id
      };
      saveState();
      renderProgramme();
      showToast(`Séance validée : ${cls.title}`);
    }
  }

  function toggleExtraLogCompletion(log, cls) {
    const nextCompleted = log.completed === false;
    log.completed = nextCompleted;
    if (nextCompleted) {
      log.date = new Date().toISOString();
    }
    saveState();
    renderProgramme();
    showToast(nextCompleted ? `Séance validée : ${cls.title}` : `Séance décochée : ${cls.title}`);
  }

  function startReplaceSlot(weekNumber, slot, currentClass) {
    addExtraWeek = null;
    replaceTarget = {
      week: weekNumber,
      slotKey: slot.key,
      label: slot.label,
      originalTitle: currentClass.title
    };
    todayFilters.duration = currentClass.durationBucket || 'short';
    if (todayFilters.energy === 'tired') {
      todayFilters.energy = 'normal';
    }
    syncFilterControls();
    switchView('aujourdhui');
  }

  function startAddExtraForWeek(weekNumber) {
    replaceTarget = null;
    addExtraWeek = weekNumber;
    selectedTargetWeek = String(weekNumber || state.activeWeek || 1);
    syncFilterControls();
    switchView('aujourdhui');
  }

  function addExtraSession(classId, weekVal, returnToProgramme) {
    const cls = CLASS_MAP.get(classId);
    if (!cls) return;

    state.freeLogs.push({
      id: `extra-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toISOString(),
      classId,
      week: weekVal,
      completed: true
    });

    if (returnToProgramme && typeof weekVal === 'number') {
      replaceTarget = null;
      addExtraWeek = null;
      state.activeWeek = weekVal;
      saveState();
      switchView('programme');
      showToast(`Séance supplémentaire ajoutée à la semaine ${weekVal}.`);
    } else {
      saveState();
      renderToday();
      renderHeaderProgress();
      showToast(weekVal ? `Séance enregistrée en Semaine ${weekVal} : ${cls.title}` : `Séance libre enregistrée : ${cls.title}`);
    }
  }

  function syncFilterControls() {
    energyBtns.forEach((btn) => {
      const active = btn.dataset.energy === todayFilters.energy;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    durationBtns.forEach((btn) => {
      const active = btn.dataset.duration === todayFilters.duration;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    focusSelect.value = todayFilters.focus;
    weekTargetSelect.value = selectedTargetWeek;
  }

  function getTargetLevelForWeek(weekNum) {
    if (weekNum <= 2) return 1;
    if (weekNum <= 6) return 2;
    return 3;
  }

  function getRecentlyDoneClassIds() {
    const ids = new Set();
    Object.values(state.completedSlots).forEach((entry) => {
      if (entry && entry.classId) ids.add(entry.classId);
    });
    state.freeLogs.slice(-8).forEach((entry) => {
      if (entry && entry.completed !== false && entry.classId) ids.add(entry.classId);
    });
    return ids;
  }

  function getRecommendedClasses() {
    const { energy, duration, focus } = todayFilters;
    let note = '';

    let matches = CLASSES.filter((c) => {
      const matchDuration = c.durationBucket === duration;
      const matchEnergy = c.energy.includes(energy);
      const matchFocus = focus === 'all' || c.focus.includes(focus);
      return matchDuration && matchEnergy && matchFocus;
    });

    if (matches.length === 0 && focus !== 'all') {
      matches = CLASSES.filter((c) => c.durationBucket === duration && c.energy.includes(energy));
      if (matches.length > 0) {
        note = 'Aucun cours ne cumule exactement cette priorité sur ce créneau : voici toutes les options adaptées à ton énergie et à ta durée.';
      }
    }

    if (matches.length === 0) {
      matches = CLASSES.filter((c) => c.durationBucket === duration);
      if (matches.length > 0) {
        note = 'Filtre élargi à la durée choisie pour te proposer des séances disponibles sur ce format.';
      }
    }

    const targetLevel = getTargetLevelForWeek(state.activeWeek || 1);
    const recentIds = getRecentlyDoneClassIds();

    matches.sort((a, b) => {
      // 1. Prioriser les cours dont l'énergie primaire correspond en premier dans le tableau energy
      const aPrimaryEnergy = a.energy[0] === energy ? 0 : 1;
      const bPrimaryEnergy = b.energy[0] === energy ? 0 : 1;
      if (aPrimaryEnergy !== bPrimaryEnergy) return aPrimaryEnergy - bPrimaryEnergy;

      // 2. Prioriser la proximité avec le niveau de la semaine active (sauf si fatigué où Level 1-2 est idéal)
      const desiredLevel = energy === 'tired' ? 1 : targetLevel;
      const aLevelDiff = Math.abs(a.level - desiredLevel);
      const bLevelDiff = Math.abs(b.level - desiredLevel);
      if (aLevelDiff !== bLevelDiff) return aLevelDiff - bLevelDiff;

      // 3. Mettre en avant ce qui n'a pas déjà été fait récemment
      const aRecent = recentIds.has(a.id) ? 1 : 0;
      const bRecent = recentIds.has(b.id) ? 1 : 0;
      if (aRecent !== bRecent) return aRecent - bRecent;

      return a.duration - b.duration;
    });

    return { matches, note };
  }

  function renderToday() {
    syncFilterControls();

    const targetWeekVal = parseTargetWeek(selectedTargetWeek);

    if (replaceTarget) {
      replaceBannerEl.hidden = false;
      replaceBannerTextEl.textContent = `Mode remplacement pour Semaine ${replaceTarget.week}, ${replaceTarget.label} (actuellement : ${replaceTarget.originalTitle}).`;
      cancelReplaceBtn.textContent = 'Annuler le remplacement';
      weekTargetGroup.hidden = true;
    } else if (addExtraWeek !== null) {
      replaceBannerEl.hidden = false;
      replaceBannerTextEl.textContent = targetWeekVal
        ? `Ajout d’une séance supplémentaire pour la Semaine ${targetWeekVal}.`
        : 'Ajout d’une séance supplémentaire hors semaine.';
      cancelReplaceBtn.textContent = 'Retour au programme';
      weekTargetGroup.hidden = false;
    } else {
      replaceBannerEl.hidden = true;
      weekTargetGroup.hidden = false;
    }

    const { matches, note } = getRecommendedClasses();
    resultsCountEl.textContent = `${matches.length} séance${matches.length > 1 ? 's' : ''} proposée${matches.length > 1 ? 's' : ''}`;
    resultsNoteEl.textContent = note;

    recommendationsListEl.innerHTML = '';
    matches.forEach((cls) => {
      const li = document.createElement('li');
      li.className = 'session-item';

      const iconWrap = document.createElement('div');
      iconWrap.style.width = '24px';
      iconWrap.style.paddingTop = '2px';
      iconWrap.style.color = 'var(--accent)';
      iconWrap.style.fontWeight = '700';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.textContent = `${cls.duration}'`;

      const body = document.createElement('div');
      body.className = 'session-body';

      const title = document.createElement('h3');
      title.className = 'session-title';
      title.textContent = cls.title;

      const meta = document.createElement('p');
      meta.className = 'session-meta';
      meta.textContent = `${cls.duration} min · ${LEVEL_LABELS[cls.level] || `Level ${cls.level}`} · ${cls.style} · ${cls.teacher}`;

      const desc = document.createElement('p');
      desc.className = 'session-desc';
      desc.textContent = cls.description;

      body.appendChild(title);
      body.appendChild(meta);
      body.appendChild(desc);

      const alreadyLogged = !replaceTarget && addExtraWeek === null && state.freeLogs.some(
        (log) => log.completed !== false && log.classId === cls.id && log.week === targetWeekVal
      );

      if (alreadyLogged) {
        const statusEl = document.createElement('p');
        statusEl.className = 'logged-status';
        statusEl.textContent = targetWeekVal ? `Enregistrée en Semaine ${targetWeekVal}` : 'Enregistrée aujourd’hui';
        body.appendChild(statusEl);
      }

      const actions = document.createElement('div');
      actions.className = 'session-actions';
      actions.appendChild(createOpenUdayaLink(cls.url));

      if (replaceTarget) {
        const replaceBtn = document.createElement('button');
        replaceBtn.type = 'button';
        replaceBtn.className = 'btn-secondary';
        replaceBtn.textContent = 'Remplacer la séance';
        replaceBtn.addEventListener('click', () => {
          state.replacedSlots[replaceTarget.slotKey] = cls.id;
          if (state.completedSlots[replaceTarget.slotKey]) {
            state.completedSlots[replaceTarget.slotKey].classId = cls.id;
          }
          const targetWeek = replaceTarget.week;
          replaceTarget = null;
          state.activeWeek = targetWeek;
          saveState();
          switchView('programme');
          showToast(`Séance remplacée par ${cls.title}`);
        });
        actions.appendChild(replaceBtn);

        const addExtraAlsoBtn = document.createElement('button');
        addExtraAlsoBtn.type = 'button';
        addExtraAlsoBtn.className = 'text-action';
        addExtraAlsoBtn.textContent = `Ajouter en plus (S${replaceTarget.week})`;
        addExtraAlsoBtn.addEventListener('click', () => {
          addExtraSession(cls.id, replaceTarget.week, true);
        });
        actions.appendChild(addExtraAlsoBtn);
      } else if (addExtraWeek !== null) {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn-secondary';
        addBtn.textContent = targetWeekVal ? `Ajouter à la Semaine ${targetWeekVal}` : 'Ajouter en séance libre';
        addBtn.addEventListener('click', () => {
          addExtraSession(cls.id, targetWeekVal, Boolean(targetWeekVal));
        });
        actions.appendChild(addBtn);
      } else {
        const logBtn = document.createElement('button');
        logBtn.type = 'button';
        logBtn.className = 'text-action';
        logBtn.textContent = targetWeekVal ? `Enregistrer en Semaine ${targetWeekVal}` : 'Enregistrer en séance libre';
        logBtn.addEventListener('click', () => {
          addExtraSession(cls.id, targetWeekVal, false);
        });
        actions.appendChild(logBtn);
      }

      li.appendChild(iconWrap);
      li.appendChild(body);
      li.appendChild(actions);
      recommendationsListEl.appendChild(li);
    });
  }

  function buildHistoryEntries(filter) {
    const entries = [];

    if (filter === 'all' || filter === 'yoga') {
      WEEKS.forEach((weekObj) => {
        weekObj.slots.forEach((slot) => {
          const record = state.completedSlots[slot.key];
          if (!record) return;
          const cls = CLASS_MAP.get(record.classId) || getEffectiveClassForSlot(slot);
          if (!cls) return;
          entries.push({
            type: 'yoga-slot',
            discipline: 'yoga',
            isExtra: false,
            key: slot.key,
            date: record.completedAt,
            context: `Yoga · Semaine ${weekObj.week}, ${slot.label}`,
            cls
          });
        });
      });

      state.freeLogs.forEach((log) => {
        if (log.completed === false) return;
        const cls = CLASS_MAP.get(log.classId);
        if (!cls) return;
        entries.push({
          type: 'yoga-extra',
          discipline: 'yoga',
          isExtra: true,
          id: log.id,
          date: log.date,
          context: log.week ? `Yoga · Semaine ${log.week}, Séance supplémentaire` : 'Yoga · Séance supplémentaire',
          cls
        });
      });
    }

    if (filter === 'all' || filter === 'meditation') {
      MED_WEEKS.forEach((weekObj) => {
        weekObj.slots.forEach((slot) => {
          const record = state.medCompletedSlots[slot.key];
          if (!record) return;
          const cls = MED_CLASS_MAP.get(record.classId);
          if (!cls) return;
          entries.push({
            type: 'med-slot',
            discipline: 'meditation',
            isExtra: false,
            key: slot.key,
            date: record.completedAt,
            context: `Méditation · Semaine ${weekObj.week}, ${slot.label}`,
            cls
          });
        });
      });

      state.medExtraLogs.forEach((log) => {
        if (log.completed === false) return;
        const cls = MED_CLASS_MAP.get(log.classId);
        if (!cls) return;
        entries.push({
          type: 'med-extra',
          discipline: 'meditation',
          isExtra: true,
          id: log.id,
          date: log.date,
          context: log.week ? `Méditation · Semaine ${log.week}, Séance supplémentaire` : 'Méditation · Séance supplémentaire',
          cls
        });
      });
    }

    entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return entries;
  }

  function renderHistory() {
    renderHeaderProgress();

    historyFilterBtns.forEach((btn) => {
      const active = btn.dataset.discipline === historyFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const entries = buildHistoryEntries(historyFilter);
    const totalMinutes = entries.reduce((sum, item) => sum + (item.cls.duration || 0), 0);
    const extraCount = entries.filter((item) => item.isExtra).length;
    const { weeksDone } = getCoreStats();
    const { medWeeksDone } = getMedCoreStats();

    statTotalSessionsEl.textContent = String(entries.length);
    statExtraSessionsEl.textContent = String(extraCount);
    statTotalMinutesEl.textContent = `${totalMinutes} min`;

    if (historyFilter === 'yoga') {
      statWeeksDoneEl.textContent = `${weeksDone} / 8`;
    } else if (historyFilter === 'meditation') {
      statWeeksDoneEl.textContent = `${medWeeksDone} / 4`;
    } else {
      statWeeksDoneEl.textContent = `${weeksDone}/8 yoga · ${medWeeksDone}/4 médit.`;
    }

    historyListEl.innerHTML = '';
    if (entries.length === 0) {
      historyEmptyEl.hidden = false;
      historyListEl.hidden = true;
      return;
    }

    historyEmptyEl.hidden = true;
    historyListEl.hidden = false;

    entries.forEach((entry) => {
      const li = document.createElement('li');
      li.className = 'history-row';

      const info = document.createElement('div');
      const title = document.createElement('p');
      title.className = 'history-row-title';

      const link = document.createElement('a');
      link.href = entry.cls.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = entry.cls.title;
      title.appendChild(link);

      const meta = document.createElement('p');
      meta.className = 'history-row-meta';
      meta.textContent = `${formatDateFR(entry.date)} · ${entry.cls.duration} min · ${entry.cls.teacher} · ${entry.context}`;

      info.appendChild(title);
      info.appendChild(meta);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'text-action danger-text';
      removeBtn.textContent = 'Retirer';
      removeBtn.addEventListener('click', () => {
        if (entry.type === 'yoga-slot') {
          delete state.completedSlots[entry.key];
        } else if (entry.type === 'yoga-extra') {
          state.freeLogs = state.freeLogs.filter((l) => l.id !== entry.id);
        } else if (entry.type === 'med-slot') {
          delete state.medCompletedSlots[entry.key];
        } else if (entry.type === 'med-extra') {
          state.medExtraLogs = state.medExtraLogs.filter((l) => l.id !== entry.id);
        }
        saveState();
        renderHistory();
        showToast('Entrée retirée de l’historique.');
      });

      li.appendChild(info);
      li.appendChild(removeBtn);
      historyListEl.appendChild(li);
    });
  }

  // Ecouteurs d'événements
  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.view === 'aujourdhui' && currentView !== 'aujourdhui' && !replaceTarget && addExtraWeek === null) {
        selectedTargetWeek = String(state.activeWeek || 1);
      }
      switchView(btn.dataset.view);
    });
  });

  brandHome.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('programme');
  });

  addExtraWeekBtn.addEventListener('click', () => {
    startAddExtraForWeek(state.activeWeek || 1);
  });

  medAddExtraBtn.addEventListener('click', () => {
    const classId = medExtraSelect.value;
    const cls = MED_CLASS_MAP.get(classId);
    if (!cls) return;
    const weekNum = state.activeMedWeek || 1;
    state.medExtraLogs.push({
      id: `med-extra-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toISOString(),
      classId,
      week: weekNum,
      completed: true
    });
    saveState();
    renderMeditation();
    showToast(`Méditation ajoutée à la semaine ${weekNum} : ${cls.title}`);
  });

  historyFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      historyFilter = btn.dataset.discipline || 'all';
      renderHistory();
    });
  });

  historyAddExtraBtn.addEventListener('click', () => {
    startAddExtraForWeek(state.activeWeek || 1);
  });

  cancelReplaceBtn.addEventListener('click', () => {
    replaceTarget = null;
    addExtraWeek = null;
    switchView('programme');
  });

  energyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      todayFilters.energy = btn.dataset.energy;
      renderToday();
    });
  });

  durationBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      todayFilters.duration = btn.dataset.duration;
      renderToday();
    });
  });

  focusSelect.addEventListener('change', () => {
    todayFilters.focus = focusSelect.value;
    renderToday();
  });

  weekTargetSelect.addEventListener('change', () => {
    selectedTargetWeek = weekTargetSelect.value;
    renderToday();
  });

  exportBtn.addEventListener('click', () => {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'suivi-yoga-udaya.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Sauvegarde exportée (suivi-yoga-udaya.json).');
  });

  importInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || typeof parsed.completedSlots !== 'object') {
          throw new Error('Format invalide');
        }
        state = {
          completedSlots: parsed.completedSlots || {},
          replacedSlots: parsed.replacedSlots && typeof parsed.replacedSlots === 'object' ? parsed.replacedSlots : {},
          freeLogs: normalizeFreeLogs(parsed.freeLogs, 8),
          activeWeek: typeof parsed.activeWeek === 'number' && parsed.activeWeek >= 1 && parsed.activeWeek <= 8
            ? parsed.activeWeek
            : detectFirstIncompleteWeek(parsed),
          medCompletedSlots: parsed.medCompletedSlots && typeof parsed.medCompletedSlots === 'object' ? parsed.medCompletedSlots : {},
          medExtraLogs: normalizeFreeLogs(parsed.medExtraLogs, 4),
          activeMedWeek: typeof parsed.activeMedWeek === 'number' && parsed.activeMedWeek >= 1 && parsed.activeMedWeek <= 4
            ? parsed.activeMedWeek
            : detectFirstIncompleteMedWeek(parsed)
        };
        selectedTargetWeek = String(state.activeWeek || 1);
        saveState();
        renderHistory();
        showToast('Sauvegarde importée avec succès.');
      } catch (err) {
        showToast('Fichier JSON invalide.');
      } finally {
        importInput.value = '';
      }
    };
    reader.readAsText(file);
  });

  resetBtn.addEventListener('click', () => {
    const ok = window.confirm('Réinitialiser toutes les séances cochées (yoga et méditation), remplacements et l’historique ?');
    if (!ok) return;
    state = getDefaultState();
    state.activeWeek = 1;
    state.activeMedWeek = 1;
    selectedTargetWeek = '1';
    saveState();
    renderHistory();
    showToast('Suivi réinitialisé.');
  });

  // Initialisation
  renderProgramme();
})();
