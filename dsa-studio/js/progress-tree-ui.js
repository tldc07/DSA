/* ==========================================================================
   DSA Visual Studio — Learning Progress Tracking Tree (Cây Tiến Độ CO2003)
   Tracks 5 persistent localStorage progress streams across all 9 modules:
     1. Lessons visited     : hcmut_dsa_sim_lessons_done_v1   (45 stages)
     2. Coding tests passed : hcmut_dsa_sim_code_solved_v1    (CO2003 core)
     3. Exam / Quiz answers : hcmut_dsa_sim_exam_answers_v1   (195 questions)
     4. Visual tips viewed  : hcmut_dsa_sim_tips_done_v1      (21 tips)
     5. LeetCode (OPTIONAL) : hcmut_dsa_sim_leetcode_done_v1  (45 problems)
   Maintains TWO distinct progress metrics:
     - Basic (Cơ bản)    : 40% Giảng · 30% Code CO2003 · 20% Đề · 10% Mẹo
     - Advanced (Nâng cao): 80% Cơ bản + 20% LeetCode (tùy chọn nâng cao)
   Zero-build, 100% file:// safe IIFE exposing window.ProgressTreeUI.
   ========================================================================== */
(function (global) {
  'use strict';

  const KEYS = {
    lessons: 'hcmut_dsa_sim_lessons_done_v1',
    code: 'hcmut_dsa_sim_code_solved_v1',
    examCode: 'hcmut_dsa_sim_exam_code_passed_v1',
    shortGrades: 'hcmut_dsa_sim_exam_short_grades_v1',
    tips: 'hcmut_dsa_sim_tips_done_v1',
    exam: 'hcmut_dsa_sim_exam_answers_v1',
    leetcode: 'hcmut_dsa_sim_leetcode_done_v1'
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function readSet(key) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) { return new Set(); }
  }
  function readObj(key) {
    try {
      const obj = JSON.parse(localStorage.getItem(key) || '{}');
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (_) { return {}; }
  }

  /* Skill-Tree DAG layout (nodes mapped 1-to-1 to TeachingCurriculumData.MODULES) */
  const TREE_LAYOUT = [
    { id: 'complexity', short: '1. Big-O',   x: 250, y: 90  },
    { id: 'linear',     short: '2. Linear',  x: 92,  y: 158 },
    { id: 'sorting',    short: '3. Sorting', x: 250, y: 158 },
    { id: 'hashing',    short: '4. Hashing', x: 408, y: 158 },
    { id: 'bst',        short: '5. BST',     x: 162, y: 228 },
    { id: 'heap',       short: '8. Heap',    x: 348, y: 228 },
    { id: 'avl-splay',  short: '6. AVL',     x: 78,  y: 298 },
    { id: 'btree',      short: '7. B-Tree',  x: 204, y: 298 },
    { id: 'graph',      short: '9. Đồ thị',  x: 348, y: 298 }
  ];
  const TREE_EDGES = [
    ['root', 'complexity'],
    ['complexity', 'linear'],
    ['complexity', 'sorting'],
    ['complexity', 'hashing'],
    ['linear', 'bst'],
    ['hashing', 'bst'],
    ['sorting', 'heap'],
    ['bst', 'avl-splay'],
    ['bst', 'btree'],
    ['bst', 'graph'],
    ['heap', 'graph']
  ];

  function computeProgressSnapshot() {
    const TC = global.TeachingCurriculumData;
    const CE = global.DSACodingExercises;
    const VT = global.DSAVisualTips;
    const EB = global.ExamBank;
    const LC = global.DSALeetCodeData;

    const lessonsDone = readSet(KEYS.lessons);
    const codeDone = readSet(KEYS.code);
    const examCodeDoneSet = readSet(KEYS.examCode);
    const tipsDone = readSet(KEYS.tips);
    const lcDoneSet = LC ? LC.getSolvedSet() : readSet(KEYS.leetcode);
    const examAns = (global.AppBridge && global.AppBridge.examAnswers && Object.keys(global.AppBridge.examAnswers).length)
      ? global.AppBridge.examAnswers
      : readObj(KEYS.exam);

    // Read-only union view for the 7 shared CO2003 problems (strictly excludes optional LeetCode!)
    const sharedPairs = (global.DSAExamCodingTests && Array.isArray(global.DSAExamCodingTests.SHARED_PAIRS))
      ? global.DSAExamCodingTests.SHARED_PAIRS
      : [];
    let sharedSyncedDone = 0;
    for (const p of sharedPairs) {
      const doneEither = codeDone.has(p.teachId) || examCodeDoneSet.has(p.examTaskId);
      if (doneEither) {
        codeDone.add(p.teachId);
        examCodeDoneSet.add(p.examTaskId);
        sharedSyncedDone++;
      }
    }

    const modules = (TC && TC.MODULES) ? TC.MODULES : [];
    const questions = (EB && Array.isArray(EB.QUESTIONS)) ? EB.QUESTIONS : [];

    let totalLessons = 0, doneLessons = 0;
    let totalCode = 0, doneCode = 0;
    let totalTips = 0, doneTips = 0;
    let totalLC = 0, doneLC = 0;
    const lcDiff = { Easy: { done: 0, total: 0 }, Medium: { done: 0, total: 0 }, Hard: { done: 0, total: 0 } };

    const perModule = modules.map(m => {
      const mStages = m.steps || [];
      const lDone = mStages.filter(st => lessonsDone.has(st.id)).length;
      const lTot = mStages.length;

      const mCode = CE ? CE.getByModule(m.id) : [];
      const cDone = mCode.filter(p => codeDone.has(p.id)).length;
      const cTot = mCode.length;

      const mTips = VT ? VT.getByModule(m.id) : [];
      const tDone = mTips.filter(t => tipsDone.has(t.id)).length;
      const tTot = mTips.length;

      const mLC = LC ? LC.getByModule(m.id) : [];
      let lcD = 0;
      for (const lp of mLC) {
        const solved = lcDoneSet.has(lp.id);
        if (solved) lcD++;
        if (lcDiff[lp.difficulty]) {
          lcDiff[lp.difficulty].total++;
          if (solved) lcDiff[lp.difficulty].done++;
        }
      }
      const lcTot = mLC.length;

      const mQs = questions.filter(q => q.topic === (m.examTopic || m.id));
      let eDone = 0, eCorrect = 0;
      for (const q of mQs) {
        if (Object.prototype.hasOwnProperty.call(examAns, q.id)) {
          eDone++;
          const a = examAns[q.id];
          if ((q.qtype || 'mcq') === 'mcq') {
            if (a === q.correct) eCorrect++;
          } else if (a === 'correct') {
            eCorrect++;
          }
        }
      }
      const eTot = mQs.length;

      totalLessons += lTot; doneLessons += lDone;
      totalCode += cTot; doneCode += cDone;
      totalTips += tTot; doneTips += tDone;
      totalLC += lcTot; doneLC += lcD;

      // Basic CO2003 score (NO LeetCode): 40% Lesson + 30% Coding + 20% Exam + 10% Tips
      let weightedSum = 0, weightTotal = 0;
      if (lTot > 0) { weightedSum += (lDone / lTot) * 40; weightTotal += 40; }
      if (cTot > 0) { weightedSum += (cDone / cTot) * 30; weightTotal += 30; }
      if (eTot > 0) { weightedSum += (eDone / eTot) * 20; weightTotal += 20; }
      if (tTot > 0) { weightedSum += (tDone / tTot) * 10; weightTotal += 10; }
      const basicPct = weightTotal > 0 ? Math.round((weightedSum / weightTotal) * 100) : 0;

      // Advanced score (INCLUDES optional LeetCode): 80% Basic + 20% LeetCode
      const lcRatio = lcTot > 0 ? (lcD / lcTot) : 0;
      const advPct = lcTot > 0
        ? Math.round((basicPct * 0.8) + (lcRatio * 20))
        : basicPct;

      return {
        id: m.id,
        number: m.number,
        icon: m.icon,
        title: m.title,
        shortTitle: m.shortTitle,
        examTopic: m.examTopic || m.id,
        pct: basicPct,
        basicPct,
        advPct,
        lessons: { done: lDone, total: lTot },
        code: { done: cDone, total: cTot },
        tips: { done: tDone, total: tTot },
        leetcode: { done: lcD, total: lcTot },
        exam: { done: eDone, correct: eCorrect, total: eTot }
      };
    });

    // Global Exam counts (strictly CO2003, no LeetCode!)
    let examAnsweredAll = 0, examCorrectAll = 0;
    const essayQs = questions.filter(q => q.topic === 'coding');
    let essayDone = 0, essayCorrect = 0;
    for (const q of questions) {
      if (Object.prototype.hasOwnProperty.call(examAns, q.id)) {
        examAnsweredAll++;
        const a = examAns[q.id];
        const ok = (q.qtype || 'mcq') === 'mcq' ? (a === q.correct) : (a === 'correct');
        if (ok) examCorrectAll++;
        if (q.topic === 'coding') { essayDone++; if (ok) essayCorrect++; }
      }
    }
    const allExamSubTasks = (global.DSAExamCodingTests && typeof global.DSAExamCodingTests.getAllSubTasks === 'function')
      ? global.DSAExamCodingTests.getAllSubTasks()
      : [];
    const examCodePassedCnt = allExamSubTasks.filter(t => examCodeDoneSet.has(t.id)).length;
    const uniqueTotalCode = totalCode + allExamSubTasks.length - sharedPairs.length;
    const uniqueDoneCode = doneCode + examCodePassedCnt - sharedSyncedDone;

    const basicPct = perModule.length
      ? Math.round(perModule.reduce((s, x) => s + x.basicPct, 0) / perModule.length)
      : 0;
    const advPct = perModule.length
      ? Math.round(perModule.reduce((s, x) => s + x.advPct, 0) / perModule.length)
      : 0;

    return {
      overallPct: basicPct,
      basicPct,
      advPct,
      perModule,
      totals: {
        lessons: { done: doneLessons, total: totalLessons },
        code: { done: doneCode, total: totalCode },
        tips: { done: doneTips, total: totalTips },
        leetcode: { done: doneLC, total: totalLC, byDiff: lcDiff },
        exam: { done: examAnsweredAll, correct: examCorrectAll, total: questions.length },
        essay: { done: essayDone, correct: essayCorrect, total: essayQs.length },
        examCode: { done: examCodePassedCnt, total: allExamSubTasks.length },
        sharedCode: { done: sharedSyncedDone, total: sharedPairs.length },
        uniqueCode: { done: uniqueDoneCode, total: uniqueTotalCode }
      }
    };
  }

  function renderSkillTreeSVG(snap, selectedModId, treeMode = 'basic') {
    const isAdv = treeMode === 'adv';
    const byId = {};
    snap.perModule.forEach(m => { byId[m.id] = m; });
    const pickPct = (m) => m ? (isAdv ? m.advPct : m.basicPct) : 0;
    const rootPct = isAdv ? snap.advPct : snap.basicPct;

    const pos = { root: { x: 250, y: 30, pct: rootPct, short: isAdv ? 'Nâng cao' : 'Cơ bản' } };
    TREE_LAYOUT.forEach(n => {
      pos[n.id] = { x: n.x, y: n.y, pct: pickPct(byId[n.id]), short: n.short, id: n.id };
    });

    const W = 500, H = 342;
    const r = 21;

    const edgeSvg = TREE_EDGES.map(([a, b]) => {
      const p1 = pos[a], p2 = pos[b];
      if (!p1 || !p2) return '';
      const active = p2.pct >= 100 || (p1.pct >= 50 && p2.pct > 0);
      const partial = !active && (p1.pct > 0 || p2.pct > 0);
      const stroke = active ? (isAdv ? 'var(--svg-stroke-rose)' : 'var(--svg-stroke-emerald)') : (partial ? 'var(--svg-stroke-amber)' : 'var(--svg-edge)');
      const sw = active ? 2.6 : (partial ? 2.1 : 1.5);
      const dash = active ? '' : 'stroke-dasharray="4 3"';
      return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>`;
    }).join('');

    const nodeEntries = [
      { key: 'root', x: 250, y: 30, r: 22, label: isAdv ? 'NC' : 'CB', sub: `${rootPct}%`, pct: rootPct, clickable: false },
      ...TREE_LAYOUT.map(n => {
        const pct = pickPct(byId[n.id]);
        return { key: n.id, x: n.x, y: n.y, r, label: `${n.short}`, sub: pct >= 100 ? '✓ 100%' : `${pct}%`, pct, clickable: true };
      })
    ];

    const nodesSvg = nodeEntries.map(nd => {
      const isSel = selectedModId && nd.key === selectedModId;
      const isDone = nd.pct >= 100;
      const isProg = nd.pct > 0 && nd.pct < 100;
      const fill = isDone ? 'var(--svg-node-visited)' : (isProg ? 'var(--svg-node-active)' : 'var(--svg-node-bg)');
      const stroke = isDone ? 'var(--svg-stroke-emerald)' : (isProg ? 'var(--svg-stroke-amber)' : (isAdv ? 'var(--svg-stroke-rose)' : 'var(--svg-stroke-cyan)'));
      const ringR = nd.r + 4;
      const ringC = 2 * Math.PI * ringR;
      const offset = ringC * (1 - Math.max(0, Math.min(100, nd.pct)) / 100);
      const ringColor = isDone ? 'var(--svg-stroke-emerald)' : (isAdv ? 'var(--svg-stroke-rose)' : 'var(--svg-stroke-amber)');
      const badgeW = Math.max(54, nd.label.length * 6.4 + 10);
      return `
        <g class="pt-tree-node ${nd.clickable ? 'is-clickable' : ''} ${isSel ? 'is-selected' : ''}" ${nd.clickable ? `data-pt-node="${esc(nd.key)}" tabindex="0" role="button" aria-label="Xem tiến độ ${esc(nd.label)}: ${nd.pct}%"` : ''}>
          ${isSel ? `<circle cx="${nd.x}" cy="${nd.y}" r="${ringR + 4}" fill="none" stroke="var(--svg-stroke-cyan)" stroke-width="2" stroke-dasharray="3 2"/>` : ''}
          <circle cx="${nd.x}" cy="${nd.y}" r="${ringR}" fill="none" stroke="var(--svg-edge)" stroke-width="3.2" opacity="0.35"/>
          ${nd.pct > 0 ? `<circle cx="${nd.x}" cy="${nd.y}" r="${ringR}" fill="none" stroke="${ringColor}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="${ringC.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 ${nd.x} ${nd.y})"/>` : ''}
          <circle cx="${nd.x}" cy="${nd.y}" r="${nd.r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
          <text x="${nd.x}" y="${nd.y}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="${nd.key === 'root' ? 10 : 11}" font-weight="800" font-family="var(--font-mono)">${esc(nd.sub)}</text>
          ${nd.key !== 'root' ? `
            <rect x="${nd.x - badgeW / 2}" y="${nd.y + nd.r + 5}" width="${badgeW}" height="15" rx="4" fill="var(--svg-bg, #0f172a)" fill-opacity="0.92"/>
            <text x="${nd.x}" y="${nd.y + nd.r + 12.5}" text-anchor="middle" dominant-baseline="central" fill="${isDone ? 'var(--svg-label-emerald)' : (isProg ? 'var(--svg-label-amber)' : (isAdv ? 'var(--svg-label-rose)' : 'var(--svg-label-cyan)'))}" font-size="9.5" font-weight="800" font-family="var(--font-mono)">${esc(nd.label)}</text>` : ''}
        </g>`;
    }).join('');

    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Cây Tiến độ Học tập CO2003 (${isAdv ? 'Nâng cao' : 'Cơ bản'})">${edgeSvg}${nodesSvg}</svg>`;
  }

  function miniBarRow(icon, label, done, total, colorVar, extraText, btnLabel, btnAttr) {
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return `
      <div class="pt-mini-row">
        <span class="pt-mini-label">${icon} ${esc(label)}</span>
        <div class="pt-bar-track"><div class="pt-bar-fill" style="width:${pct}%;background:${colorVar}"></div></div>
        <span class="pt-mini-val mono">${done}/${total}${extraText ? ` <span class="text-muted">${esc(extraText)}</span>` : ''}</span>
        <button type="button" class="btn btn-sm pt-jump-btn" ${btnAttr}>${esc(btnLabel)}</button>
      </div>`;
  }

  function init() {
    const drawer = $('progress-tree-drawer');
    const bodyEl = $('pt-body');
    const headerBtn = $('pt-header-btn');
    const teachBtn = $('teach-progress-tree-btn');
    const totalBadge = $('pt-total-badge');
    const closeBtn = $('pt-close-btn');
    const resetBtn = $('pt-reset-btn');
    if (!drawer || !bodyEl) return;

    let isOpen = false;
    let selectedModId = null;
    let treeMode = 'basic'; // 'basic' (no LeetCode) | 'adv' (includes LeetCode)

    function updateBadges(snap) {
      const s = snap || computeProgressSnapshot();
      if (headerBtn) headerBtn.textContent = `🌳 CB ${s.basicPct}% · NC ${s.advPct}%`;
      if (teachBtn) teachBtn.textContent = `🌳 CB ${s.basicPct}% | NC ${s.advPct}%`;
      if (totalBadge) totalBadge.textContent = `CB ${s.basicPct}% · NC ${s.advPct}%`;
      return s;
    }

    function render() {
      const snap = updateBadges();
      const t = snap.totals;
      const examAcc = t.exam.done > 0 ? Math.round((t.exam.correct / t.exam.done) * 100) : 0;
      const lcPct = t.leetcode.total > 0 ? Math.round((t.leetcode.done / t.leetcode.total) * 100) : 0;

      const cardsHtml = snap.perModule.map(m => {
        const isSel = selectedModId === m.id;
        const isDoneAll = m.basicPct >= 100 && m.advPct >= 100;
        return `
          <div class="pt-module-card ${isSel ? 'is-selected' : ''} ${isDoneAll ? 'is-done' : ''}" id="pt-card-${esc(m.id)}">
            <div class="pt-mod-head">
              <strong class="pt-mod-title">${m.icon} ${esc(m.shortTitle)}</strong>
              <div class="flex items-center gap-1" style="flex-shrink:0">
                <span class="badge ${m.basicPct >= 100 ? 'badge-emerald' : 'badge-cyan'}" title="Tiến độ Cơ bản (không gồm LeetCode)">CB ${m.basicPct}%</span>
                <span class="badge ${m.advPct >= 100 ? 'badge-emerald' : 'badge-rose'}" title="Tiến độ Nâng cao (gồm cả LeetCode)">NC ${m.advPct}%</span>
              </div>
            </div>
            <div class="pt-mod-dual-tracks">
              <div class="pt-bar-track pt-mod-track" title="Cơ bản: ${m.basicPct}%"><div class="pt-bar-fill" style="width:${m.basicPct}%;background:${m.basicPct >= 100 ? 'var(--emerald)' : 'var(--cyan)'}"></div></div>
              <div class="pt-bar-track pt-mod-track" title="Nâng cao (+LeetCode): ${m.advPct}%"><div class="pt-bar-fill" style="width:${m.advPct}%;background:${m.advPct >= 100 ? 'var(--emerald)' : 'var(--rose)'}"></div></div>
            </div>
            <div class="pt-mini-list">
              ${miniBarRow('📖', 'Bài giảng', m.lessons.done, m.lessons.total, 'var(--cyan)', '', 'Học', `data-pt-go="lesson" data-pt-mod="${esc(m.id)}"`)}
              ${m.code.total > 0 ? miniBarRow('💻', 'Code CO2003', m.code.done, m.code.total, 'var(--emerald)', '', 'Code', `data-pt-go="code" data-pt-mod="${esc(m.id)}"`) : ''}
              ${m.exam.total > 0 ? miniBarRow('📝', 'Đề thi & Quiz', m.exam.done, m.exam.total, 'var(--violet)', `(${m.exam.correct}✓)`, 'Luyện', `data-pt-go="exam" data-pt-topic="${esc(m.examTopic)}"`) : ''}
              ${m.tips.total > 0 ? miniBarRow('💡', 'Mẹo trực quan', m.tips.done, m.tips.total, 'var(--amber)', '', 'Mẹo', `data-pt-go="tips" data-pt-mod="${esc(m.id)}"`) : ''}
              ${m.leetcode.total > 0 ? miniBarRow('🔥', 'LeetCode (NC)', m.leetcode.done, m.leetcode.total, 'var(--rose)', 'tùy chọn', 'LC', `data-pt-go="leetcode" data-pt-mod="${esc(m.id)}"`) : ''}
            </div>
          </div>`;
      }).join('');

      const essayCard = t.essay.total > 0 ? `
        <div class="pt-module-card ${t.essay.correct === t.essay.total && t.essay.total > 0 ? 'is-done' : ''}" id="pt-card-essay">
          <div class="pt-mod-head">
            <strong class="pt-mod-title">✍️ Tự luận Code C++ CO2003 (Cơ bản — Riêng biệt với LeetCode)</strong>
            <span class="badge badge-violet">${t.essay.done}/${t.essay.total} câu</span>
          </div>
          <div class="pt-mini-list">
            ${t.examCode && t.examCode.total > 0 ? miniBarRow('🧪', 'Hàm Run-Check', t.examCode.done, t.examCode.total, 'var(--emerald)', 'PASS', 'Code', 'data-pt-go="exam" data-pt-topic="coding"') : ''}
            ${miniBarRow('📝', 'Câu hoàn thành', t.essay.done, t.essay.total, 'var(--violet)', `(${t.essay.correct}✓)`, 'Mở đề', 'data-pt-go="exam" data-pt-topic="coding"')}
            ${t.sharedCode && t.sharedCode.total > 0 ? `<div class="pt-sync-note">🔗 <strong>${t.sharedCode.done}/${t.sharedCode.total}</strong> bài trùng với Phòng Giảng dạy đã tự đồng bộ 2 chiều · Tổng bài code CO2003 duy nhất: <strong>${t.uniqueCode.done}/${t.uniqueCode.total}</strong></div>` : ''}
          </div>
        </div>` : '';

      const lcCard = t.leetcode.total > 0 ? `
        <div class="pt-module-card pt-lc-summary-card ${t.leetcode.done === t.leetcode.total ? 'is-done' : ''}" id="pt-card-leetcode">
          <div class="pt-mod-head">
            <strong class="pt-mod-title">🔥 LeetCode Nâng cao (Tùy chọn — Tách riêng khỏi Tự luận C++)</strong>
            <span class="badge badge-rose">${t.leetcode.done}/${t.leetcode.total} bài (${lcPct}%)</span>
          </div>
          <div class="pt-bar-track pt-mod-track"><div class="pt-bar-fill" style="width:${lcPct}%;background:var(--rose)"></div></div>
          <div class="pt-mini-list">
            ${miniBarRow('🟢', 'Easy', t.leetcode.byDiff.Easy.done, t.leetcode.byDiff.Easy.total, 'var(--emerald)', '', 'Mở', 'data-pt-go="leetcode" data-pt-mod="complexity"')}
            ${miniBarRow('🟡', 'Medium', t.leetcode.byDiff.Medium.done, t.leetcode.byDiff.Medium.total, 'var(--amber)', '', 'Mở', 'data-pt-go="leetcode" data-pt-mod="linear"')}
            ${miniBarRow('🔴', 'Hard', t.leetcode.byDiff.Hard.done, t.leetcode.byDiff.Hard.total, 'var(--rose)', '', 'Mở', 'data-pt-go="leetcode" data-pt-mod="heap"')}
            <div class="pt-sync-note">🚀 Chỉ cộng vào <strong>Thanh Tiến độ Nâng cao</strong> (20%) — không ảnh hưởng <strong>Thanh Cơ bản</strong> thi cuối kỳ CO2003!</div>
          </div>
        </div>` : '';

      bodyEl.innerHTML = `
        <div class="pt-dual-bars" role="region" aria-label="Hai thanh tiến độ Cơ bản và Nâng cao">
          <div class="pt-dual-bar-card is-basic">
            <div class="pt-dual-bar-head">
              <strong>📘 Tiến độ Cơ bản (Không gồm LeetCode)</strong>
              <span class="badge badge-cyan mono">${snap.basicPct}%</span>
            </div>
            <div class="pt-bar-track pt-dual-track"><div class="pt-bar-fill" style="width:${snap.basicPct}%;background:var(--cyan)"></div></div>
            <div class="pt-dual-meta">40% Bài giảng · 30% Code CO2003 · 20% Đề thi &amp; Quiz · 10% Mẹo trực quan</div>
          </div>
          <div class="pt-dual-bar-card is-adv">
            <div class="pt-dual-bar-head">
              <strong>🚀 Tiến độ Nâng cao (Gồm cả LeetCode)</strong>
              <span class="badge badge-rose mono">${snap.advPct}%</span>
            </div>
            <div class="pt-bar-track pt-dual-track"><div class="pt-bar-fill" style="width:${snap.advPct}%;background:var(--rose)"></div></div>
            <div class="pt-dual-meta">80% Tiến độ Cơ bản + <strong>20% LeetCode nâng cao (${t.leetcode.done}/${t.leetcode.total} bài)</strong></div>
          </div>
        </div>

        <div class="pt-kpi-grid pt-kpi-5">
          <div class="pt-kpi-card">
            <div class="pt-kpi-val" style="color:var(--cyan)">${t.lessons.done}/${t.lessons.total}</div>
            <div class="pt-kpi-lbl">📖 Chặng giảng</div>
          </div>
          <div class="pt-kpi-card">
            <div class="pt-kpi-val" style="color:var(--emerald)">${t.uniqueCode ? t.uniqueCode.done : t.code.done}/${t.uniqueCode ? t.uniqueCode.total : t.code.total}</div>
            <div class="pt-kpi-lbl">💻 Code CO2003</div>
          </div>
          <div class="pt-kpi-card">
            <div class="pt-kpi-val" style="color:var(--violet)">${t.exam.done}/${t.exam.total}</div>
            <div class="pt-kpi-lbl">📝 Câu đề (${examAcc}%✓)</div>
          </div>
          <div class="pt-kpi-card">
            <div class="pt-kpi-val" style="color:var(--amber)">${t.tips.done}/${t.tips.total}</div>
            <div class="pt-kpi-lbl">💡 Mẹo đã xem</div>
          </div>
          <div class="pt-kpi-card pt-kpi-lc">
            <div class="pt-kpi-val" style="color:var(--rose)">${t.leetcode.done}/${t.leetcode.total}</div>
            <div class="pt-kpi-lbl">🔥 LeetCode (NC)</div>
          </div>
        </div>

        <div class="pt-svg-wrap">
          <div class="pt-svg-head">
            <span>🌳 Cây Tri Thức &amp; Tiến Độ CO2003</span>
            <div class="pt-tree-mode-switch" role="group" aria-label="Chế độ hiển thị cây tiến độ">
              <button type="button" class="btn btn-sm ${treeMode === 'basic' ? 'btn-primary' : ''}" data-pt-tree-mode="basic">📘 Cơ bản</button>
              <button type="button" class="btn btn-sm ${treeMode === 'adv' ? 'btn-rose' : ''}" data-pt-tree-mode="adv">🚀 Nâng cao</button>
            </div>
          </div>
          <div class="dsa-svg-stage" id="pt-tree-svg">${renderSkillTreeSVG(snap, selectedModId, treeMode)}</div>
        </div>

        <div class="pt-section-label">📚 Chi tiết từng nhánh học tập (9 Chuyên đề)</div>
        <div class="pt-cards-list">${cardsHtml}${essayCard}${lcCard}</div>
      `;

      bodyEl.querySelectorAll('[data-pt-tree-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          treeMode = btn.dataset.ptTreeMode;
          render();
        });
      });

      bodyEl.querySelectorAll('[data-pt-node]').forEach(el => {
        const activate = () => {
          const modId = el.dataset.ptNode;
          selectedModId = modId;
          render();
          const card = $(`pt-card-${modId}`);
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };
        el.addEventListener('click', activate);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
        });
      });

      bodyEl.querySelectorAll('[data-pt-go]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.ptGo;
          const modId = btn.dataset.ptMod;
          const topic = btn.dataset.ptTopic;
          setOpen(false);
          if (target === 'exam') {
            if (global.AppBridge && global.AppBridge.closeTeachingStudio) global.AppBridge.closeTeachingStudio();
            if (global.AppBridge && global.AppBridge.openExamTopic) global.AppBridge.openExamTopic(topic || 'all');
          } else if (global.AppBridge && global.AppBridge.openTeachingStudio) {
            global.AppBridge.openTeachingStudio(modId, 0, target);
          }
        });
      });
    }

    function setOpen(flag) {
      isOpen = !!flag;
      drawer.classList.toggle('open', isOpen);
      document.body.classList.toggle('pt-drawer-open', isOpen);
      if (isOpen) {
        if (global.AppBridge && global.AppBridge.closeDsaRefDrawer) global.AppBridge.closeDsaRefDrawer();
        render();
      }
    }

    headerBtn?.addEventListener('click', () => setOpen(!isOpen));
    teachBtn?.addEventListener('click', () => setOpen(!isOpen));
    closeBtn?.addEventListener('click', () => setOpen(false));
    resetBtn?.addEventListener('click', () => {
      if (!global.confirm || global.confirm('Bạn có chắc muốn đặt lại TOÀN BỘ tiến độ học (bài giảng, code CO2003, mẹo đã xem, đáp án đề thi và tiến độ LeetCode)?')) {
        try {
          Object.values(KEYS).forEach(k => localStorage.removeItem(k));
        } catch (_) {}
        if (global.AppBridge) {
          global.AppBridge.examAnswers = {};
          if (Array.isArray(global.AppBridge.onProgressReset)) {
            global.AppBridge.onProgressReset.forEach(fn => fn());
          }
          global.AppBridge.notifyExamAnswers();
          if (global.AppBridge.notifyProgressChanged) global.AppBridge.notifyProgressChanged();
        }
        selectedModId = null;
        render();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        e.stopPropagation();
        setOpen(false);
      }
    }, true);

    if (global.AppBridge) {
      global.AppBridge.onExamAnswersChanged.push(() => { if (isOpen) render(); else updateBadges(); });
      global.AppBridge.onProgressChanged = global.AppBridge.onProgressChanged || [];
      global.AppBridge.onProgressChanged.push(() => { if (isOpen) render(); else updateBadges(); });
      global.AppBridge.openProgressTree = () => setOpen(true);
      global.AppBridge.closeProgressTree = () => setOpen(false);
      global.AppBridge.refreshProgressBadges = () => updateBadges();
    }

    updateBadges();
  }

  global.ProgressTreeUI = {
    init,
    computeProgressSnapshot,
    renderSkillTreeSVG,
    KEYS
  };
})(window);
