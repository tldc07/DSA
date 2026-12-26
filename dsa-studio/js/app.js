/* ==========================================================================
   Main Application Controller — DSA Visual Studio (HCMUT CO2003)
   Powers:
   - Tab 1: 9 Interactive DSA Simulation Labs (Labs 1–4 here, Labs 5–9 in ExtendedLabsUI)
   - Tab 2: 154-Question HCMUT Exam / Quiz / Lab Bank + Live Side Visualizer
   - Tab 3: Gemini AI Tutor + Live Synchronized DSA Visualizer
   - 3 Non-Blocking Drawers: Theory Handbook, Global DSA Reference, Floating AI
   - 4-Axis Appearance & Theme Studio (5 Styles × 8 Palettes × 6 Fonts × 3 Sizes)
   ========================================================================== */

(function () {
  'use strict';

  const CL = window.DSAComplexityLinearEngine;
  const SS = window.DSASortSearchEngine;
  const TE = window.DSATreeEngine;
  const HG = window.DSAHeapGraphEngine;
  const VR = window.DSAVisualRenderers;
  const EB = window.ExamBank;
  const GT = window.GeminiTutor;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function fmtMd(s) {
    return GT ? GT.formatMarkdown(s) : esc(s);
  }
  function renderMetrics(el, list) {
    if (!el) return;
    el.innerHTML = list.map(m => `
      <div class="metric-box">
        <div class="metric-label">${esc(m.label)}</div>
        <div class="metric-val ${m.cls || ''}">${esc(m.val)}</div>
        ${m.sub ? `<div class="metric-sub">${esc(m.sub)}</div>` : ''}
      </div>`).join('');
  }

  /* ------------------------------------------------------------------------
     Shared App Bridge for Live Screen Context -> Floating Gemini AI Drawer
     ------------------------------------------------------------------------ */
  const appBridge = {
    activeMainTab: 'theory',
    activeSubTab: 'complexity',
    providers: {},
    onContextChanged: [],
    onKeyChanged: [],
    examAnswers: {},
    onExamAnswersChanged: [],
    onProgressChanged: [],
    onProgressReset: [],
    onSharedCodeSync: [],
    notifySharedCodeSync(source, pair, autoGradedQid) {
      this.onSharedCodeSync.forEach(fn => {
        try { fn(source, pair, autoGradedQid); } catch (_) {}
      });
    },
    switchMainTab: null,
    switchSubTab: null,
    openExamQuestion: null,
    openExamTopic: null,
    closeAiDrawer: null,
    closeTheoryDrawer: null,
    closeDsaRefDrawer: null,
    openTheoryHandbook: null,
    openDsaRef: null,
    openAiDrawerWithPrompt: null,
    getTheoryDrawerState: null,
    getDsaRefDrawerState: null,
    tab3SideViz: null,

    navigateStudyLink(link) {
      if (!link || typeof link !== 'object') return;
      if (this.closeDsaRefDrawer) this.closeDsaRefDrawer();
      if (link.type === 'dsa-ref' || link.type === 'mips-ref') {
        if (this.openDsaRef) this.openDsaRef(link.query || '');
        return;
      }
      if (link.type === 'exam') {
        if (this.closeAiDrawer && window.innerWidth < 1280) this.closeAiDrawer();
        if (this.openExamTopic) this.openExamTopic(link.examTopic || 'all');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (link.type === 'handbook') {
        if (this.closeAiDrawer && window.innerWidth < 1500) this.closeAiDrawer();
        if (this.switchMainTab) this.switchMainTab('theory');
        if (link.subTab && this.switchSubTab) this.switchSubTab(link.subTab);
        if (this.openTheoryHandbook) this.openTheoryHandbook(link.drawerTab || 'theory');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (link.type === 'theory') {
        if (this.closeAiDrawer && window.innerWidth < 1280) this.closeAiDrawer();
        if (this.closeTheoryDrawer) this.closeTheoryDrawer();
        if (this.switchMainTab) this.switchMainTab('theory');
        if (link.subTab && this.switchSubTab) this.switchSubTab(link.subTab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },

    buildStudyLinksElement(links) {
      if (!Array.isArray(links) || links.length === 0) return null;
      const card = document.createElement('div');
      card.className = 'study-links-card';
      card.innerHTML = `
        <div class="study-links-title">🧭 Gợi ý ôn tập thêm để nắm vững phần này:</div>
        <div class="study-links-list">
          ${links.map((lk, idx) => `
            <button type="button" class="study-link-btn" data-sl-idx="${idx}">
              <span class="study-link-main">
                <span class="study-link-label">${esc(lk.label)}</span>
                ${lk.reason ? `<span class="study-link-reason">${esc(lk.reason)}</span>` : ''}
              </span>
              <span class="study-link-arrow">→</span>
            </button>
          `).join('')}
        </div>
      `;
      card.querySelectorAll('[data-sl-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = links[Number(btn.dataset.slIdx)];
          if (item) this.navigateStudyLink(item);
        });
      });
      return card;
    },

    getOpenDrawersContext() {
      const badges = [];
      const blocks = [];
      if (this.getTheoryDrawerState) {
        const td = this.getTheoryDrawerState();
        if (td && td.isOpen) {
          badges.push(`📖 Sổ tay: ${td.shortLabel} (${td.tabLabel})`);
          blocks.push(`[SỔ TAY LÝ THUYẾT ĐANG MỞ (${td.side === 'right' ? 'bên phải' : 'bên trái'})]\nPhần: ${td.sectionTitle}\nTab đang mở: ${td.tabLabel}\nNội dung hiện tại:\n${td.excerpt}`);
        }
      }
      if (this.getDsaRefDrawerState) {
        const dr = this.getDsaRefDrawerState();
        if (dr && dr.isOpen) {
          badges.push(`📋 Tra cứu DSA (${dr.tabLabel}${dr.query ? ': ' + dr.query : ''})`);
          blocks.push(`[BẢNG TRA CỨU DSA ĐANG MỞ]\nTab: ${dr.tabLabel}, Nhóm: ${dr.catLabel}${dr.query ? `, Từ khóa: "${dr.query}"` : ''}${dr.topMatches ? `\nĐang hiển thị: ${dr.topMatches}` : ''}`);
        }
      }
      return {
        badges,
        summary: blocks.length ? '\n\n' + blocks.join('\n\n') : ''
      };
    },

    getActiveContext() {
      const key = this.activeMainTab === 'theory' ? this.activeSubTab : this.activeMainTab;
      const fn = this.providers[key];
      const base = fn
        ? fn()
        : { badge: 'DSA Visual Studio', summary: 'Người dùng đang xem ứng dụng ôn thi DSA (CO2003).' };
      const drawers = this.getOpenDrawersContext();
      return {
        badge: drawers.badges.length ? `${drawers.badges.join(' + ')} · ${base.badge}` : base.badge,
        summary: base.summary + drawers.summary
      };
    },

    notifyContext() {
      const ctx = this.getActiveContext();
      this.onContextChanged.forEach(fn => fn(ctx));
    },
    notifyKeyChanged() {
      this.onKeyChanged.forEach(fn => fn());
    },
    notifyExamAnswers() {
      try { localStorage.setItem('hcmut_dsa_sim_exam_answers_v1', JSON.stringify(this.examAnswers || {})); } catch (_) {}
      this.onExamAnswersChanged.forEach(fn => fn());
    },
    notifyProgressChanged() {
      this.onProgressChanged.forEach(fn => fn());
    },

    renderWalkthroughBox(containerEl, { title, subtitle, steps, onStepClick }) {
      if (!containerEl) return;
      const clickable = typeof onStepClick === 'function';
      const wasExpanded = !!containerEl.querySelector('.sim-walkthrough-box.expanded');
      const prevScroll = containerEl.querySelector('.sim-walkthrough-scroll')?.scrollTop || 0;
      const skipAutoScroll = containerEl.dataset.wtFromClick === '1';
      delete containerEl.dataset.wtFromClick;
      const items = (steps || []).map((st, idx) => {
        const stepIdxVal = st.stepIndex !== undefined ? st.stepIndex : idx;
        const cls = (st.tone === 'active' ? ' wt-step-active' : (st.tone === 'warn' ? ' wt-step-warn' : (st.tone === 'ok' ? ' wt-step-ok' : '')))
          + (clickable ? ' wt-step-clickable' : '');
        const attrs = clickable
          ? ` data-wt-step="${stepIdxVal}" role="button" tabindex="0" aria-pressed="${st.tone === 'active' ? 'true' : 'false'}" title="Bấm để xem hình ảnh trực quan của bước này"`
          : '';
        return `
          <div class="wt-step${cls}"${attrs}>
            <div class="wt-step-head">
              <span>${esc(st.title)}</span>
              ${st.badge ? `<span class="badge ${st.badgeCls || 'badge-cyan'}">${esc(st.badge)}</span>` : ''}
            </div>
            <div class="wt-step-body">${fmtMd(st.body)}</div>
          </div>`;
      }).join('');

      containerEl.innerHTML = `
        <div class="sim-walkthrough-box${wasExpanded ? ' expanded' : ''}">
          <div class="sim-walkthrough-header">
            <div class="sim-walkthrough-title">📖 ${esc(title)}</div>
            <div class="flex flex-wrap items-center gap-2">
              ${clickable ? `<span class="wt-click-hint">👆 Bấm bước để xem</span>` : ''}
              ${subtitle ? `<span class="badge badge-emerald">${esc(subtitle)}</span>` : ''}
              <button type="button" class="btn btn-sm" data-wt-toggle>${wasExpanded ? '⤡ Thu gọn' : '⤢ Mở rộng'}</button>
            </div>
          </div>
          <div class="sim-walkthrough-scroll">${items}</div>
        </div>`;

      const box = containerEl.querySelector('.sim-walkthrough-box');
      const scrollEl = containerEl.querySelector('.sim-walkthrough-scroll');
      if (scrollEl) {
        scrollEl.scrollTop = prevScroll;
        if (clickable && !skipAutoScroll) {
          const activeEl = scrollEl.querySelector('.wt-step-active');
          if (activeEl) {
            const top = activeEl.offsetTop - scrollEl.offsetTop;
            const bottom = top + activeEl.offsetHeight;
            if (top < scrollEl.scrollTop) scrollEl.scrollTop = Math.max(0, top - 8);
            else if (bottom > scrollEl.scrollTop + scrollEl.clientHeight) {
              scrollEl.scrollTop = bottom - scrollEl.clientHeight + 8;
            }
          }
        }
      }
      containerEl.querySelector('[data-wt-toggle]')?.addEventListener('click', (e) => {
        const exp = box.classList.toggle('expanded');
        e.currentTarget.textContent = exp ? '⤡ Thu gọn' : '⤢ Mở rộng';
      });
      if (clickable) {
        containerEl.querySelectorAll('[data-wt-step]').forEach(el => {
          const jump = () => {
            const targetIdx = Number(el.dataset.wtStep);
            if (Number.isNaN(targetIdx)) return;
            containerEl.dataset.wtFromClick = '1';
            onStepClick(targetIdx);
          };
          el.addEventListener('click', (e) => {
            if (e.target && e.target.closest('a, button')) return;
            jump();
          });
          el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              jump();
            }
          });
        });
      }
    }
  };
  window.AppBridge = appBridge;

  /* ========================================================================
     HELPER: NORMALIZE RECURSION FN ALIASES
     ======================================================================== */
  function resolveRecFn(raw) {
    const map = {
      fibo: 'fibo', fibo_5: 'fibo',
      toBinary: 'toBinary', bin_301: 'toBinary', binary: 'toBinary',
      fun3: 'fun3', fun3_3_7: 'fun3',
      fooPow2: 'fooPow2', foo_1024: 'fooPow2',
      hailstone: 'hailstone', hailstone_32: 'hailstone',
      cmpCount: 'cmpCount', cmp_func_n: 'cmpCount', func221: 'cmpCount',
      hanoi: 'hanoi', hanoi_4: 'hanoi', doubleRec: 'hanoi'
    };
    return map[raw] || 'fibo';
  }

  /* ========================================================================
     LAB 1: COMPLEXITY & RECURSION (#sub-complexity)
     ======================================================================== */
  function initComplexityLab() {
    const presetSel = $('cx-preset-select');
    const modeSel = $('cx-mode-select');
    const nIn = $('cx-n-input');
    const kIn = $('cx-k-input');
    if (!CL || !presetSel || !modeSel) return;

    const CX_PRESETS = [
      { id: 'rec:fibo_5', mode: 'recursion', recKey: 'fibo_5', label: '🌳 HK232 GK Q13 — fibo(5) (Đếm lời gọi = 9)' },
      { id: 'rec:bin_301', mode: 'recursion', recKey: 'bin_301', label: '🌳 HK232 GK Q12 — func(301) (In nhị phân 100101101)' },
      { id: 'rec:fun3_3_7', mode: 'recursion', recKey: 'fun3_3_7', label: '🌳 HK232 GK Q10 — fun3(3, 7) (Tích 360)' },
      { id: 'rec:foo_1024', mode: 'recursion', recKey: 'foo_1024', label: '🌳 CK171/193 — foo(1024) = 2⁵⁵' },
      { id: 'rec:hailstone_32', mode: 'recursion', recKey: 'hailstone_32', label: '🌳 CK HK203 Q1 — printHailstone(5)' },
      { id: 'rec:cmp_func_n', mode: 'recursion', recKey: 'cmp_func_n', label: '🌳 CK221 Q12 — func(N) đếm 2N + 1 so sánh' },
      { id: 'rec:hanoi_4', mode: 'recursion', recKey: 'hanoi_4', label: '🌳 CK181 Q10 — Tháp Hà Nội T(n) = 2T(n-1)+1' },
      { id: 'loop:halving_nested', mode: 'loop', loopKey: 'halving_nested', n: 64, k: 2, label: '🔁 Midterm Review — i/=2 lồng j=0..i ⇒ O(n)' },
      { id: 'loop:triangle_m', mode: 'loop', loopKey: 'triangle_m', n: 10, k: 2, label: '🔁 HK232 Q6 — i=1..m-1, j=0..i ⇒ (m+2)(m-1)/2' },
      { id: 'loop:ck182_shrink', mode: 'loop', loopKey: 'ck182_shrink', n: 64, k: 2, label: '🔁 CK182 — Vòng lặp thu hẹp / logarit' },
      { id: 'loop:ck171_acc', mode: 'loop', loopKey: 'ck171_acc', n: 100, k: 2, label: '🔁 CK171 — Vòng lặp điều kiện phụ acc < 1000 ⇒ O(1)' },
      { id: 'loop:ck221_logk', mode: 'loop', loopKey: 'ck221_logk', n: 1000, k: 3, label: '🔁 CK221 — Vòng lặp nhân k ⇒ O(log_k n)' },
      { id: 'loop:break_trap', mode: 'loop', loopKey: 'break_trap', n: 50, k: 2, label: '🔁 Bẫy break ngay vòng trong ⇒ O(n)' },
      { id: 'master:merge', mode: 'master', n: 2, k: 2, d: 1, label: '📐 Master Theorem — Merge Sort T(n) = 2T(n/2) + n' },
      { id: 'master:binsearch', mode: 'master', n: 1, k: 2, d: 0, label: '📐 Master Theorem — Binary Search T(n) = T(n/2) + 1' },
      { id: 'master:karatsuba', mode: 'master', n: 3, k: 2, d: 1, label: '📐 Master Theorem — T(n) = 3T(n/2) + n ⇒ Θ(n^1.585)' },
      { id: 'bigo:rank', mode: 'bigo-rank', n: 64, k: 2, label: '📈 So sánh Tốc độ tăng Big-O & Quy tắc Thực nghiệm' }
    ];

    presetSel.innerHTML = CX_PRESETS.map(p => `<option value="${p.id}">${esc(p.label)}</option>`).join('');

    let activeRecKey = 'fibo_5';
    let activeLoopKey = 'halving_nested';
    let masterD = 1;
    let lastSummary = '';

    function run() {
      const mode = modeSel.value;
      const nVal = Number(nIn.value) || 5;
      const kVal = Number(kIn.value) || 2;
      const vizEl = $('cx-visual-output');
      const wtEl = $('cx-walkthrough');

      if (mode === 'recursion') {
        const preset = CL.RECURSION_PRESETS[activeRecKey] || CL.RECURSION_PRESETS.fibo_5;
        const res = CL.traceRecursion(preset.fn, nVal, kVal);
        renderMetrics($('cx-metrics'), [
          { label: 'Kết quả trả về / In ra', val: String(res.result ?? '—'), cls: 'emerald' },
          { label: 'Tổng số lời gọi', val: res.totalCalls, cls: 'cyan' },
          { label: 'Độ sâu Call Stack', val: res.maxDepth, cls: 'violet' },
          { label: 'Độ phức tạp', val: res.complexity || 'O(n)', cls: 'amber' }
        ]);
        vizEl.innerHTML = `
          <div class="callout" style="margin-top:0"><strong>Mã C++ đang mô phỏng:</strong><pre style="margin-top:6px"><code>${esc(preset.code)}</code></pre></div>
          <div id="cx-rec-svg" class="mt-2"></div>
          ${res.formula ? `<div class="callout callout-emerald mt-2">${fmtMd(`**Công thức kiểm chứng:** ${res.formula}`)}</div>` : ''}
        `;
        let recStepIdx = 0;
        const recSteps = (res.steps || []).slice(0, 60);
        const renderRecStep = () => {
          const curSt = recSteps[recStepIdx] || {};
          const stackIds = (curSt.callStack || []).map(f => f.id).filter(id => id !== undefined);
          VR.renderRecursionTreeSVG($('cx-rec-svg'), res, { activeNodeId: curSt.activeNodeId, stackIds });
          appBridge.renderWalkthroughBox(wtEl, {
            title: `Truy vết Call Stack (${preset.fn})`,
            subtitle: `Bước ${recStepIdx + 1}/${Math.max(1, recSteps.length)} · ${res.totalCalls} lời gọi`,
            onStepClick: (i) => { recStepIdx = i; renderRecStep(); },
            steps: recSteps.map((st, idx) => ({
              title: `${idx + 1}. ${st.title}`,
              badge: idx === recStepIdx ? 'Đang xem' : (st.badge || ''),
              badgeCls: idx === recStepIdx ? 'badge-emerald' : 'badge-cyan',
              tone: idx === recStepIdx ? 'active' : '',
              body: st.body
            }))
          });
        };
        renderRecStep();
        lastSummary = `Đệ quy ${preset.fn}(n=${nVal}, k=${kVal}): kết quả=${res.result}, tổng lời gọi=${res.totalCalls}, độ sâu=${res.maxDepth}, Big-O=${res.complexity}.`;
      } else if (mode === 'loop') {
        const lp = CL.LOOP_PRESETS[activeLoopKey] || CL.LOOP_PRESETS.halving_nested;
        const nTest = Math.max(1, Math.min(10000, nVal));
        const evalRes = typeof lp.evalFn === 'function' ? lp.evalFn(nTest, kVal) : { exact: null, formula: lp.bigO, rows: [] };
        renderMetrics($('cx-metrics'), [
          { label: 'Độ phức tạp Big-O', val: lp.bigO || 'O(n)', cls: 'emerald' },
          { label: `Tham số N đang thử`, val: nTest, cls: 'cyan' },
          { label: 'Số bước thực tế (tại N)', val: evalRes.exact !== null ? evalRes.exact : 'Xem công thức', cls: 'amber' },
          { label: 'Loại mẫu', val: 'Loop Analysis', cls: 'violet' }
        ]);
        const loopBtns = Object.entries(CL.LOOP_PRESETS).map(([lk, lv]) =>
          `<button class="btn btn-sm ${lk === activeLoopKey ? 'btn-primary' : ''}" data-cx-loop="${lk}">${esc(lv.bigO)} — ${esc(lk)}</button>`
        ).join('');
        const rowsHtml = (evalRes.rows && evalRes.rows.length) ? `
          <div class="md-table-wrap mt-2">
            <table class="data-table mono" style="font-size:12px">
              <thead><tr><th>Vòng lặp ngoài</th><th>Bước vòng trong</th><th>Cộng dồn</th></tr></thead>
              <tbody>${evalRes.rows.map(r => `<tr><td>${esc(r.iter)}</td><td>${esc(r.innerCount)}</td><td>${esc(r.cum)}</td></tr>`).join('')}</tbody>
            </table>
          </div>` : '';
        vizEl.innerHTML = `
          <div class="flex flex-wrap gap-2 mb-3">${loopBtns}</div>
          <div class="callout" style="margin-top:0">
            <div class="fw-700 mb-2">${esc(lp.name)}</div>
            <pre><code>${esc(lp.code)}</code></pre>
          </div>
          <div class="callout callout-emerald mt-2">${fmtMd(`**Phân tích chính xác:** ${evalRes.formula || lp.bigO}`)}</div>
          ${rowsHtml}
        `;
        vizEl.querySelectorAll('[data-cx-loop]').forEach(b => {
          b.addEventListener('click', () => { activeLoopKey = b.dataset.cxLoop; run(); });
        });
        appBridge.renderWalkthroughBox(wtEl, {
          title: 'Quy trình Đếm Phép toán Vòng lặp chuẩn CO2003',
          subtitle: lp.bigO,
          steps: [
            { title: '1. Nhận diện bước nhảy biến lặp', badge: 'Bước 1', tone: 'active', body: 'Tăng/giảm theo hằng số (`i++`, `i+=c`) ⇒ tuyến tính $O(n)$. Nhân/chia hằng số (`i*=k`, `i/=k`) ⇒ logarit $O(\\log_k n)$.' },
            { title: '2. Kiểm tra điều kiện dừng & lệnh nhảy', badge: 'Bước 2', body: 'Soi kỹ `break`, `return`, hoặc cận hằng số (như `acc < 1000`) — bẫy kinh điển của đề HCMUT làm sập bậc xuống $O(1)$ hoặc $O(n)$!' },
            { title: '3. Lập tổng Σ & Rút gọn Big-O', badge: lp.bigO, tone: 'ok', body: evalRes.formula || `Kết luận: **${lp.bigO}**.` }
          ]
        });
        lastSummary = `Phân tích vòng lặp "${lp.name}" (N=${nTest}): Big-O=${lp.bigO}, exact=${evalRes.exact}.`;
      } else if (mode === 'master') {
        const a = Math.max(1, nVal);
        const b = Math.max(2, kVal);
        const res = CL.analyzeMasterTheorem(a, b, masterD);
        renderMetrics($('cx-metrics'), [
          { label: 'Phương trình truy hồi', val: `T(n)=${a}T(n/${b})+n^${masterD}`, cls: 'cyan' },
          { label: 'log_b(a)', val: Number(res.logba).toFixed(3), cls: 'violet' },
          { label: 'Trường hợp Master', val: `Case ${res.caseNum}`, cls: 'amber' },
          { label: 'Kết quả Θ(...)', val: res.bigO, cls: 'emerald' }
        ]);
        vizEl.innerHTML = `
          <div class="callout" style="margin-top:0">
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <strong class="text-sm">Chọn số mũ d của phần cộng thêm $O(n^d)$:</strong>
              ${[0, 0.5, 1, 2, 3].map(dv => `<button class="btn btn-sm ${masterD === dv ? 'btn-primary' : ''}" data-cx-d="${dv}">d = ${dv}</button>`).join('')}
            </div>
            <div class="text-sm text-muted">Ô <strong>Tham số N</strong> = hệ số <code>a</code> (số bài toán con); ô <strong>Tham số phụ</strong> = hệ số <code>b</code> (tỉ lệ chia kích thước).</div>
          </div>
          <div class="callout callout-emerald mt-2">${fmtMd(res.explanation)}</div>
          <div class="md-table-wrap mt-3">
            <table class="data-table">
              <thead><tr><th>Trường hợp</th><th>Điều kiện</th><th>Kết quả Master Theorem</th><th>Ví dụ CO2003</th></tr></thead>
              <tbody>
                <tr><td><strong>Case 1</strong></td><td>$d &lt; \\log_b a$</td><td>$\\Theta(n^{\\log_b a})$</td><td>Karatsuba ($a=3, b=2, d=1$)</td></tr>
                <tr><td><strong>Case 2</strong></td><td>$d = \\log_b a$</td><td>$\\Theta(n^d \\log n)$</td><td>Merge Sort ($2,2,1$), Binary Search ($1,2,0$)</td></tr>
                <tr><td><strong>Case 3</strong></td><td>$d &gt; \\log_b a$</td><td>$\\Theta(n^d)$</td><td>$T(n)=2T(n/2)+n^2$</td></tr>
              </tbody>
            </table>
          </div>
        `;
        vizEl.querySelectorAll('[data-cx-d]').forEach(btn => {
          btn.addEventListener('click', () => { masterD = Number(btn.dataset.cxD); run(); });
        });
        appBridge.renderWalkthroughBox(wtEl, {
          title: 'Chi tiết Áp dụng Định lý Thợ (Master Theorem)',
          subtitle: res.bigO,
          steps: [
            { title: '1. Xác định (a, b, d)', badge: `(${a}, ${b}, ${masterD})`, body: `Số nhánh đệ quy $a = ${a}$, hệ số chia nhỏ $b = ${b}$, công tách/gộp $f(n) = \\Theta(n^{${masterD}})$.` },
            { title: '2. Tính ngưỡng cân bằng log_b(a)', badge: Number(res.logba).toFixed(3), tone: 'active', body: `$\\log_{${b}}(${a}) \\approx ${Number(res.logba).toFixed(3)}$. So sánh với $d = ${masterD}$.` },
            { title: `3. Kết luận Case ${res.caseNum}`, badge: res.bigO, tone: 'ok', body: res.explanation }
          ]
        });
        lastSummary = `Master Theorem T(n)=${a}T(n/${b})+n^${masterD}: Case ${res.caseNum} ⇒ ${res.bigO}.`;
      } else {
        const nn = Math.max(2, Math.min(1000, nVal));
        const rows = [
          { name: 'O(1)', val: 1, cls: 'var(--emerald)' },
          { name: 'O(log₂ n)', val: Math.log2(nn), cls: 'var(--cyan)' },
          { name: 'O(√n)', val: Math.sqrt(nn), cls: 'var(--cyan)' },
          { name: 'O(n)', val: nn, cls: 'var(--amber)' },
          { name: 'O(n log₂ n)', val: nn * Math.log2(nn), cls: 'var(--amber)' },
          { name: 'O(n²)', val: nn * nn, cls: 'var(--rose)' },
          { name: 'O(2ⁿ)', val: nn <= 30 ? Math.pow(2, nn) : Infinity, cls: 'var(--violet)' }
        ];
        const maxLog = Math.log10(Math.max(10, nn * nn));
        renderMetrics($('cx-metrics'), [
          { label: 'Giá trị N đang so', val: nn, cls: 'cyan' },
          { label: 'n log₂ n', val: Math.round(nn * Math.log2(nn)), cls: 'emerald' },
          { label: 'n²', val: nn * nn, cls: 'amber' },
          { label: 'Quy tắc Thực nghiệm', val: 'p = log(T₂/T₁) / log(N₂/N₁)', cls: 'violet' }
        ]);
        vizEl.innerHTML = `
          <div class="callout" style="margin-top:0"><strong>So sánh tốc độ tăng trưởng (thang log₁₀) tại N = ${nn}:</strong></div>
          <div class="mt-2">
            ${rows.map(r => {
              const pct = r.val === Infinity ? 100 : Math.min(100, Math.max(6, Math.round((Math.log10(Math.max(1, r.val) + 1) / maxLog) * 100)));
              const disp = r.val === Infinity ? '≫ 10⁹ (Tràn)' : (r.val >= 100 ? Math.round(r.val).toLocaleString('en-US') : r.val.toFixed(2));
              return `
                <div class="bigo-bar-row">
                  <span class="mono fw-700" style="width:96px;flex-shrink:0">${r.name}</span>
                  <div class="bigo-bar-track"><div class="bigo-bar-fill" style="width:${pct}%;background:${r.cls}"></div></div>
                  <span class="mono text-sm" style="width:95px;text-align:right;flex-shrink:0">${disp}</span>
                </div>`;
            }).join('')}
          </div>
          <div class="callout callout-emerald mt-3">
            ${fmtMd('**Ví dụ kinh điển HCMUT:**\n• **Đề CK182 A2:** $N$ tăng $8\\times$ ($1000 \\to 8000$), thời gian tăng $32\\times$ ($1s \\to 32s$) ⇒ $p = \\log_8 32 = \\frac{5}{3}$.\n• **Quiz Sorting Bảo Duy:** Merge Sort $n=64$ tốn 30s ($64 \\times 6 = 384$) ⇒ tốn 6 phút ($12\\times$) ứng với $n \\log_2 n = 4608 \\implies n = \\mathbf{512}$!')}
          </div>
        `;
        appBridge.renderWalkthroughBox(wtEl, {
          title: 'Thang So sánh Big-O chuẩn CO2003',
          subtitle: `N = ${nn}`,
          steps: [
            { title: 'Thứ tự tăng dần bắt buộc nhớ', badge: 'L.O.1', tone: 'active', body: '$O(1) < O(\\log n) < O(\\sqrt{n}) < O(n) < O(n \\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$.' },
            { title: 'Loại bỏ hằng số & hạng tử nhỏ', badge: 'Quy tắc', body: '$3n^2 + 50n \\log n + 1000 = O(n^2)$. Với mọi $a, b > 1$: $\\log_a n = \\Theta(\\log_b n)$.' }
          ]
        });
        lastSummary = `So sánh Big-O tại N=${nn} (n log n = ${Math.round(nn * Math.log2(nn))}, n² = ${nn * nn}).`;
      }
      appBridge.notifyContext();
    }

    presetSel.addEventListener('change', () => {
      const p = CX_PRESETS.find(x => x.id === presetSel.value);
      if (!p) return;
      modeSel.value = p.mode;
      if (p.recKey) {
        activeRecKey = p.recKey;
        const rp = CL.RECURSION_PRESETS[p.recKey];
        if (rp) { nIn.value = rp.n; kIn.value = rp.k; }
      }
      if (p.loopKey) { activeLoopKey = p.loopKey; nIn.value = p.n || 64; kIn.value = p.k || 2; }
      if (p.mode === 'master') { nIn.value = p.n; kIn.value = p.k; masterD = p.d; }
      if (p.mode === 'bigo-rank') { nIn.value = p.n; kIn.value = p.k; }
      run();
    });
    modeSel.addEventListener('change', run);
    $('cx-run-btn')?.addEventListener('click', run);

    appBridge.providers['complexity'] = () => ({
      badge: `Lab 1: Độ phức tạp & Đệ quy (${modeSel.value})`,
      summary: `Tab 1.1 — Complexity & Recursion\n${lastSummary}`
    });

    run();
  }

  /* ========================================================================
     LAB 2: LINKED LIST, STACK & CIRCULAR QUEUE (#sub-linear)
     ======================================================================== */
  function renderLinearVisualHTML(mode, sim, stepIdx) {
    const st = sim.steps[stepIdx] || sim.steps[0];
    if (!st) return '';
    if (mode === 'infix-postfix') {
      const tks = sim.tokens || [];
      const tapeHtml = tks.length ? `
        <div class="expr-token-tape">
          <span class="text-muted text-sm fw-700">Đầu vào:</span>
          ${tks.map((tk, i) => `<span class="expr-tk-chip ${i === stepIdx ? 'is-cur' : (i < stepIdx ? 'is-done' : '')}">${esc(tk)}</span>`).join('')}
        </div>` : '';
      return `
        ${tapeHtml}
        <div class="callout" style="margin-top:0">
          <div class="text-sm"><strong>Token đang đọc:</strong> <span class="badge badge-amber mono">${esc(st.token)}</span> · <strong>Output hiện tại:</strong> <code class="mono" style="color:var(--emerald)">${esc((st.output || []).join(' ') || '—')}</code></div>
        </div>
        <div class="mt-2">
          <div class="text-sm fw-700 mb-1">Ngăn xếp Toán tử (Stack — Đỉnh ở trên):</div>
          <div class="stack-col">
            ${(st.stack || []).length
              ? [...st.stack].reverse().map((v, i) => `<div class="stack-item ${i === 0 ? 'is-top' : ''}">${esc(v)}${i === 0 ? ' ← TOP' : ''}</div>`).join('')
              : '<div class="text-muted text-sm" style="padding:8px">Stack rỗng</div>'}
          </div>
        </div>
        <div class="callout callout-emerald mt-2">${fmtMd(`**Hậu tố cuối cùng:** \`${sim.postfix}\` (viết liền: \`${sim.postfixCompact}\`) · Max Stack tổng = **${sim.maxStackTotal}**, Max toán tử = **${sim.maxStackOps}**`)}</div>`;
    }
    if (mode === 'eval-prefix') {
      const seq = (sim.steps || []).map(x => x.token);
      const isPref = sim.mode === 'prefix';
      const tapeHtml = seq.length ? `
        <div class="expr-token-tape">
          <span class="text-muted text-sm fw-700">${isPref ? 'Quét PHẢI→TRÁI:' : 'Quét TRÁI→PHẢI:'}</span>
          ${seq.map((tk, i) => `<span class="expr-tk-chip ${i === stepIdx ? 'is-cur' : (i < stepIdx ? 'is-done' : '')}">${esc(tk)}</span>`).join('')}
        </div>` : '';
      return `
        ${tapeHtml}
        <div class="callout" style="margin-top:0">
          <div class="text-sm"><strong>Chế độ:</strong> <span class="badge badge-cyan">${esc((sim.mode || 'auto').toUpperCase())}</span> · <strong>Token:</strong> <span class="badge badge-amber mono">${esc(st.token)}</span></div>
        </div>
        <div class="mt-2">
          <div class="text-sm fw-700 mb-1">Ngăn xếp Toán hạng (Stack):</div>
          <div class="stack-col">
            ${(st.stack || []).length
              ? [...st.stack].reverse().map((v, i) => `<div class="stack-item ${i === 0 ? 'is-top' : ''}">${esc(v)}${i === 0 ? ' ← TOP' : ''}</div>`).join('')
              : '<div class="text-muted text-sm" style="padding:8px">Stack rỗng</div>'}
          </div>
        </div>
        <div class="callout callout-emerald mt-2">${fmtMd(`**Giá trị biểu thức:** **\`${sim.result}\`**`)}</div>`;
    }
    if (mode === 'brackets') {
      const chars = (sim.input || '').split('');
      return `
        <div class="arr-strip mb-2">
          ${chars.map((ch, i) => `<div class="arr-cell ${i === st.idx ? (st.valid ? 'hl-ok' : 'hl-swap') : (i < st.idx ? 'hl-dim' : '')}"><span class="arr-cell-idx">[${i}]</span><span class="arr-cell-val">${esc(ch)}</span></div>`).join('')}
        </div>
        <div class="text-sm fw-700 mb-1">Ngăn xếp Ngoặc mở (Hiện tại: ${(st.stack || []).length}, Max: ${sim.maxSize}):</div>
        <div class="stack-col">
          ${(st.stack || []).length
            ? [...st.stack].reverse().map((v, i) => `<div class="stack-item ${i === 0 ? 'is-top' : ''}">${esc(v)}</div>`).join('')
            : '<div class="text-muted text-sm" style="padding:8px">Stack rỗng</div>'}
        </div>`;
    }
    if (mode === 'circular-queue') {
      const arr = st.arr || [];
      return `
        <div class="text-sm fw-700 mb-2">Mảng Hàng đợi vòng (Circular Queue <code>m = ${sim.size}</code>):</div>
        <div class="arr-strip">
          ${arr.map((v, i) => {
            const tags = [];
            if (i === st.front) tags.push('F');
            if (i === st.rear) tags.push('R');
            const cls = tags.length ? 'hl-ok' : (v === null ? 'hl-dim' : '');
            return `<div class="arr-cell ${cls}"><span class="arr-cell-idx">[${i}]</span><span class="arr-cell-val">${v === null ? '—' : esc(v)}</span>${tags.length ? `<span class="arr-cell-tag">${tags.join('/')}</span>` : ''}</div>`;
          }).join('')}
        </div>
        <div class="callout mt-2 text-sm mono">front = <strong>${st.front}</strong> · rear = <strong>${st.rear}</strong> · count = <strong>${st.count}</strong> / ${sim.size}</div>`;
    }
    // linked-list (with full pointer tags, reverse arrows, cut/bypass & code tracer!)
    const list = st.list || [];
    const hl = new Set(st.hl || []);
    const ptrs = st.ptrs || {};
    const revEnd = typeof st.reversedEnd === 'number' ? st.reversedEnd : -2;
    const isRevPhase = st.phase === 'reverse' && revEnd >= -1;
    const tagCls = (t) => {
      const s = String(t).toLowerCase();
      if (s.includes('dup')) return 'is-dup';
      if (s.includes('prev')) return 'is-prev';
      if (s.includes('nxt')) return 'is-nxt';
      if (s.includes('cur')) return 'is-cur';
      return 'is-head';
    };
    const renderTags = (idx) => {
      const arr = ptrs[idx] || [];
      if (!arr.length) return '<span class="ll-ptr-tags is-empty">&nbsp;</span>';
      return `<span class="ll-ptr-tags">${arr.map(t => `<span class="ll-tag ${tagCls(t)}">${esc(t)}</span>`).join('')}</span>`;
    };
    const leftNull = isRevPhase
      ? `<div class="ll-slot">${renderTags(-1)}<span class="badge">NULL</span></div><span class="ll-arrow ${revEnd >= 0 ? 'is-rev' : 'is-cut'}">${revEnd >= 0 ? '←' : ' '}</span>`
      : `<div class="ll-slot"><span class="ll-ptr-tags is-empty">&nbsp;</span><span class="badge badge-cyan">HEAD</span></div><span class="ll-arrow">→</span>`;
    const bodyNodes = list.map((v, i) => {
      const isDel = st.deletedIdx === i;
      const isRevNode = isRevPhase && i <= revEnd;
      const cls = isDel ? 'is-del' : (isRevNode ? 'hl-warn' : (hl.has(i) ? 'hl' : ''));
      const nodeBox = `<div class="ll-slot">${renderTags(i)}<span class="ll-node ${cls}"><span class="ll-data">${esc(v)}</span><span class="ll-ptr">${isRevNode ? '←prev' : (isDel ? 'del!' : 'next')}</span></span></div>`;
      if (i === list.length - 1) return nodeBox;
      let arrow = '<span class="ll-arrow">→</span>';
      if (st.bypassAfter === i) arrow = '<span class="ll-arrow is-bypass" title="Nối tắt bỏ qua nút trùng">⤵</span>';
      else if (st.brokenAfter === i) arrow = '<span class="ll-arrow is-cut" title="Liên kết cũ đã bị cắt">✂</span>';
      else if (isRevPhase && i < revEnd) arrow = '<span class="ll-arrow is-rev" title="Mũi tên đã lật ngược sang trái">←</span>';
      return nodeBox + arrow;
    }).join('');
    const rightNull = `<span class="ll-arrow">${isRevPhase && revEnd === list.length - 1 ? '✂' : '→'}</span><div class="ll-slot">${renderTags(list.length)}<span class="badge">NULL</span></div>`;
    const codeTracer = st.codeLines
      ? `<div class="teach-code-tracer mt-2"><div class="teach-code-tracer-head">💻 Dòng C++ đang thực thi</div><div class="teach-code-tracer-body">${st.codeLines.map((ln, idx) => `<div class="teach-ct-line ${idx === st.codeLine ? 'is-cur' : ''}"><span class="teach-ct-num">${idx === st.codeLine ? '▶' : (idx + 1)}</span><span>${esc(ln)}</span></div>`).join('')}</div></div>`
      : '';
    return `
      <div class="text-sm fw-700 mb-2">Trạng thái Danh sách Liên kết (<code>${list.length}</code> nút):</div>
      <div class="ll-row ll-ptr-row">${leftNull}${bodyNodes}${rightNull}</div>
      ${codeTracer}`;
  }

  function initLinearLab() {
    const presetSel = $('lin-preset-select');
    const modeSel = $('lin-mode-select');
    const inEl = $('lin-input');
    const paramEl = $('lin-param');
    if (!CL || !presetSel || !modeSel) return;

    const LIN_PRESETS = {
      ck221_q16: {
        name: 'CK221 Q16 — Infix→Postfix 4 + 3 * (6 * 3 - 12) (Max Stack = 4)',
        mode: 'infix-postfix', input: '4 + 3 * (6 * 3 - 12)', param: ''
      },
      ck202_dt_q12: {
        name: 'CK202 DT Q12 — Infix→Postfix có ^ liên kết PHẢI: a + b * c - d ^ e ^ f',
        mode: 'infix-postfix', input: 'a + b * c - d ^ e ^ f', param: ''
      },
      ck201_q12: {
        name: 'CK201 Q12 — Tính Tiền tố (Prefix): - + * 8 - 3 12 * + 2 9 7 3 (= 2)',
        mode: 'eval-prefix', input: '- + * 8 - 3 12 * + 2 9 7 3', param: 'prefix'
      },
      gk232_q23: {
        name: 'HK232 GK Q23 — Tính Hậu tố (Postfix): 1 2 + 3 * 15 3 / 6 + - 7 * (= -14)',
        mode: 'eval-prefix', input: '1 2 + 3 * 15 3 / 6 + - 7 *', param: 'postfix'
      },
      ck193_brackets: {
        name: 'CK193 Q1 — Kiểm tra ngoặc & kích thước Stack cực đại: ((()(()))())',
        mode: 'brackets', input: '((()(()))())', param: ''
      },
      ck171_cqueue: {
        name: 'CK171 Q1 — Circular Queue m=6, front=2, rear=5, [3,5,1,8]',
        mode: 'circular-queue', input: 'deq, deq, enq 5, enq 2, enq 6', param: '6;2;5;3,5,1,8'
      },
      ll_reverse_dedup: {
        name: 'Lab HK203/241 — Linked List: reduceDuplicate & reverseList từng con trỏ',
        mode: 'linked-list', input: 'init 1 2 2 3 4 4, dedup, reverse', param: ''
      }
    };

    presetSel.innerHTML = Object.entries(LIN_PRESETS)
      .map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');

    let sim = null;
    let stepIdx = 0;
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if ($('lin-play-btn')) $('lin-play-btn').textContent = '▶ Tự chạy';
    }

    function run() {
      stopPlay();
      const mode = modeSel.value;
      const inp = inEl.value;
      const prm = (paramEl.value || '').trim();
      if (mode === 'infix-postfix') {
        sim = CL.infixToPostfix(inp);
      } else if (mode === 'eval-prefix') {
        sim = CL.evaluatePrefixOrPostfix(inp, prm || 'auto');
      } else if (mode === 'brackets') {
        sim = CL.traceBrackets(inp);
      } else if (mode === 'circular-queue') {
        const parts = prm.split(';');
        const sz = Number(parts[0]) || 6;
        const f0 = parts[1] !== undefined && parts[1] !== '' ? Number(parts[1]) : 0;
        const r0 = parts[2] !== undefined && parts[2] !== '' ? Number(parts[2]) : -1;
        const initArr = parts[3] ? parts[3].split(',').map(x => x.trim()).filter(Boolean) : [];
        sim = CL.simulateCircularQueue(sz, f0, r0, initArr, inp);
      } else {
        sim = CL.simulateLinkedList(inp);
      }
      stepIdx = 0;
      render();
    }

    function render() {
      if (!sim || !sim.steps || !sim.steps.length) return;
      stepIdx = Math.max(0, Math.min(sim.steps.length - 1, stepIdx));
      const mode = modeSel.value;
      if ($('lin-step-badge')) $('lin-step-badge').textContent = `Bước ${stepIdx + 1} / ${sim.steps.length}`;

      if (mode === 'infix-postfix') {
        renderMetrics($('lin-metrics'), [
          { label: 'Kết quả Hậu tố', val: sim.postfixCompact || sim.postfix, cls: 'emerald' },
          { label: 'Max Stack (tổng)', val: sim.maxStackTotal, cls: 'amber' },
          { label: 'Max Toán tử trên Stack', val: sim.maxStackOps, cls: 'cyan' },
          { label: 'Tổng bước', val: sim.steps.length, cls: 'violet' }
        ]);
      } else if (mode === 'eval-prefix') {
        renderMetrics($('lin-metrics'), [
          { label: 'Kiểu biểu thức', val: (sim.mode || 'auto').toUpperCase(), cls: 'cyan' },
          { label: 'Giá trị kết quả', val: String(sim.result ?? 'Lỗi'), cls: 'emerald' },
          { label: 'Tổng bước', val: sim.steps.length, cls: 'violet' }
        ]);
      } else if (mode === 'brackets') {
        renderMetrics($('lin-metrics'), [
          { label: 'Hợp lệ?', val: sim.valid ? 'Hợp lệ ✓' : 'Không hợp lệ ✗', cls: sim.valid ? 'emerald' : 'rose' },
          { label: 'Max Stack Size', val: sim.maxSize, cls: 'amber' },
          { label: 'Tổng ký tự', val: (sim.input || '').length, cls: 'cyan' }
        ]);
      } else if (mode === 'circular-queue') {
        const cur = sim.steps[stepIdx];
        renderMetrics($('lin-metrics'), [
          { label: 'Kích thước m', val: sim.size, cls: 'cyan' },
          { label: 'front / rear', val: `${cur.front} / ${cur.rear}`, cls: 'amber' },
          { label: 'Số phần tử', val: `${cur.count} / ${sim.size}`, cls: 'emerald' }
        ]);
      } else {
        const cur = sim.steps[stepIdx];
        renderMetrics($('lin-metrics'), [
          { label: 'Số nút hiện tại', val: (cur.list || []).length, cls: 'cyan' },
          { label: 'HEAD', val: cur.list && cur.list.length ? cur.list[0] : 'NULL', cls: 'emerald' },
          { label: 'TAIL', val: cur.list && cur.list.length ? cur.list[cur.list.length - 1] : 'NULL', cls: 'amber' }
        ]);
      }

      if ($('lin-visual-output')) $('lin-visual-output').innerHTML = renderLinearVisualHTML(mode, sim, stepIdx);

      appBridge.renderWalkthroughBox($('lin-walkthrough'), {
        title: 'Truy vết Từng bước (List / Stack / Queue)',
        subtitle: `Bước ${stepIdx + 1}/${sim.steps.length}`,
        onStepClick: (i) => { stopPlay(); stepIdx = i; render(); },
        steps: sim.steps.map((st, idx) => ({
          title: `${idx + 1}. ${st.op || st.token || st.ch || 'Bước'}`,
          badge: idx === stepIdx ? 'Đang xem' : '',
          badgeCls: idx === stepIdx ? 'badge-emerald' : 'badge-cyan',
          tone: idx === stepIdx ? 'active' : (st.valid === false ? 'warn' : ''),
          body: st.action || ''
        }))
      });
      appBridge.notifyContext();
    }

    presetSel.addEventListener('change', () => {
      const p = LIN_PRESETS[presetSel.value];
      if (!p) return;
      modeSel.value = p.mode;
      inEl.value = p.input;
      paramEl.value = p.param;
      run();
    });
    modeSel.addEventListener('change', run);
    $('lin-run-btn')?.addEventListener('click', run);
    $('lin-prev-btn')?.addEventListener('click', () => { stopPlay(); if (stepIdx > 0) { stepIdx--; render(); } });
    $('lin-next-btn')?.addEventListener('click', () => { stopPlay(); if (sim && stepIdx < sim.steps.length - 1) { stepIdx++; render(); } });
    $('lin-play-btn')?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      if (!sim || !sim.steps.length) return;
      if (stepIdx >= sim.steps.length - 1) stepIdx = 0;
      render();
      $('lin-play-btn').textContent = '⏸ Dừng';
      playTimer = setInterval(() => {
        if (stepIdx < sim.steps.length - 1) { stepIdx++; render(); }
        else stopPlay();
      }, 850);
    });

    appBridge.providers['linear'] = () => {
      const cur = sim && sim.steps[stepIdx];
      return {
        badge: `Lab 2: ${modeSel.value} (Bước ${stepIdx + 1}/${sim ? sim.steps.length : 1})`,
        summary: `Tab 1.2 — List / Stack / Queue (${modeSel.value}), input="${inEl.value}"\n` +
          (cur ? `Bước đang xem: ${cur.action}` : '')
      };
    };

    run();
  }

  /* ========================================================================
     LAB 3: SORTING ALGORITHMS (#sub-sorting)
     ======================================================================== */
  function initSortingLab() {
    const presetSel = $('sort-preset-select');
    const algoSel = $('sort-algo-select');
    const arrIn = $('sort-array-input');
    const gapsIn = $('sort-gaps-input');
    if (!SS || !VR || !presetSel || !algoSel) return;

    const SORT_PRESETS = {
      ck221_q38: {
        name: 'CK221 Q38/50 — QuickSort Hoare pivot a[N/2] (10 phần tử)',
        algo: 'quick-mid', arr: '22, 67, 13, 99, 4, 35, 44, 64, 17, 18', gaps: '3, 1'
      },
      ck193_q6: {
        name: 'CK193 Q6 / HK232 Q33 — QuickSort Hoare pivot a[low]',
        algo: 'quick-first', arr: '42, 23, 74, 11, 65, 58, 94, 36, 99, 87', gaps: '3, 1'
      },
      ck182_e3: {
        name: 'CK182 E3 — QuickSort Lomuto pivot a[high]',
        algo: 'quick-last', arr: '10, 80, 30, 90, 40, 50, 70', gaps: '3, 1'
      },
      ck231_q20: {
        name: 'CK231 Q20 — Shell Sort với bước nhảy (gaps = 3, 1)',
        algo: 'shell', arr: '23, 12, 1, 8, 34, 54, 2, 3', gaps: '3, 1'
      },
      ck181_ins: {
        name: 'CK181 / HK232 — Straight Insertion Sort (đếm so sánh & dịch)',
        algo: 'insertion', arr: '12, 11, 13, 5, 6, 7', gaps: '3, 1'
      },
      sel_basic: {
        name: 'Selection Sort — Luôn Θ(n²) so sánh ở mọi trường hợp',
        algo: 'selection', arr: '64, 25, 12, 22, 11', gaps: '3, 1'
      },
      bub_early: {
        name: 'Bubble Sort (Cải tiến sớm dừng khi không đổi chỗ)',
        algo: 'bubble', arr: '5, 1, 4, 2, 8', gaps: '3, 1'
      },
      merge_classic: {
        name: 'Merge Sort — Ổn định, luôn O(n log n)',
        algo: 'merge', arr: '38, 27, 43, 3, 9, 82, 10', gaps: '3, 1'
      },
      heap_sort: {
        name: 'Heap Sort — In-place O(n log n), không ổn định',
        algo: 'heap', arr: '4, 10, 3, 5, 1, 8, 2', gaps: '3, 1'
      }
    };

    presetSel.innerHTML = Object.entries(SORT_PRESETS)
      .map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');

    let sim = null;
    let stepIdx = 0;
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if ($('sort-play-btn')) $('sort-play-btn').textContent = '▶ Tự chạy';
    }

    function run() {
      stopPlay();
      sim = SS.simulateSort(algoSel.value, arrIn.value, { gaps: gapsIn.value });
      stepIdx = 0;
      render();
    }

    function render() {
      if (!sim || !sim.steps || !sim.steps.length) return;
      stepIdx = Math.max(0, Math.min(sim.steps.length - 1, stepIdx));
      const meta = (SS.SORT_META && SS.SORT_META[sim.algo]) || { best: '—', avg: '—', worst: '—', stable: 'Không' };
      const isStable = meta.stable === true || String(meta.stable).startsWith('Có');
      if ($('sort-step-badge')) $('sort-step-badge').textContent = `Bước ${stepIdx + 1} / ${sim.steps.length}`;

      renderMetrics($('sort-metrics'), [
        { label: 'Best / Avg / Worst', val: `${meta.best} / ${meta.worst}`, cls: 'cyan', sub: `Avg: ${meta.avg}` },
        { label: 'Tổng So sánh / Hoán đổi', val: `${sim.comparisons} / ${sim.swaps}`, cls: 'amber' },
        { label: 'Ổn định (Stable)', val: isStable ? 'Có (Stable) ✓' : 'Không', cls: isStable ? 'emerald' : 'rose' },
        { label: 'Kết quả cuối', val: `[${(sim.finalArr || []).slice(0, 6).join(', ')}${(sim.finalArr || []).length > 6 ? '…' : ''}]`, cls: 'violet' }
      ]);

      VR.renderSortVisual($('sort-bars-container'), $('sort-passes-container'), sim, stepIdx);

      appBridge.renderWalkthroughBox($('sort-walkthrough'), {
        title: `Truy vết ${meta.name || sim.algo}`,
        subtitle: `Bước ${stepIdx + 1}/${sim.steps.length}`,
        onStepClick: (i) => { stopPlay(); stepIdx = i; render(); },
        steps: sim.steps.slice(0, 80).map((st, idx) => ({
          title: `${idx + 1}. ${st.badge || 'Bước'}`,
          badge: idx === stepIdx ? 'Đang xem' : '',
          badgeCls: idx === stepIdx ? 'badge-emerald' : 'badge-cyan',
          tone: idx === stepIdx ? 'active' : (st.tone || ''),
          body: `${st.desc}\n\`[${st.arr.join(', ')}]\``
        }))
      });
      appBridge.notifyContext();
    }

    function runPivotCheck() {
      const inp = $('sort-pivot-check-input')?.value || '';
      const out = $('sort-pivot-check-result');
      if (!out) return;
      const pivs = SS.findPossiblePivots(inp);
      out.innerHTML = pivs.length
        ? `<div class="callout callout-emerald" style="margin:0"><strong>Tìm thấy ${pivs.length} ứng cử viên Pivot:</strong> ${pivs.map(p => `<code>a[${p.index}] = ${p.value}</code>`).join(', ')} <br><span class="text-muted">(Điều kiện: max trái ≤ a[i] ≤ min phải)</span></div>`
        : `<div class="callout callout-rose" style="margin:0">Không có phần tử nào thỏa điều kiện làm Pivot sau Partition!</div>`;
    }

    presetSel.addEventListener('change', () => {
      const p = SORT_PRESETS[presetSel.value];
      if (!p) return;
      algoSel.value = p.algo;
      arrIn.value = p.arr;
      gapsIn.value = p.gaps;
      run();
    });
    algoSel.addEventListener('change', run);
    $('sort-run-btn')?.addEventListener('click', run);
    $('sort-prev-btn')?.addEventListener('click', () => { stopPlay(); if (stepIdx > 0) { stepIdx--; render(); } });
    $('sort-next-btn')?.addEventListener('click', () => { stopPlay(); if (sim && stepIdx < sim.steps.length - 1) { stepIdx++; render(); } });
    $('sort-play-btn')?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      if (!sim || !sim.steps.length) return;
      if (stepIdx >= sim.steps.length - 1) stepIdx = 0;
      render();
      $('sort-play-btn').textContent = '⏸ Dừng';
      playTimer = setInterval(() => {
        if (stepIdx < sim.steps.length - 1) { stepIdx++; render(); }
        else stopPlay();
      }, 750);
    });
    $('sort-pivot-check-btn')?.addEventListener('click', runPivotCheck);

    appBridge.providers['sorting'] = () => {
      const cur = sim && sim.steps[stepIdx];
      return {
        badge: `Lab 3: Sorting ${algoSel.value} (Bước ${stepIdx + 1}/${sim ? sim.steps.length : 1})`,
        summary: `Tab 1.3 — Sorting (${algoSel.value}), input=[${arrIn.value}], comparisons=${sim ? sim.comparisons : 0}, swaps=${sim ? sim.swaps : 0}\n` +
          (cur ? `Bước đang xem: ${cur.desc} | mảng=[${cur.arr.join(', ')}]` : '')
      };
    };

    run();
    runPivotCheck();
  }

  /* ========================================================================
     LAB 4: HASHING & SEARCHING (#sub-hashing)
     ======================================================================== */
  function initHashingLab() {
    const hPresetSel = $('hash-preset-select');
    const sPresetSel = $('srch-preset-select');
    if (!SS || !VR || !hPresetSel || !sPresetSel) return;

    const HASH_PRESETS = {
      ck221_q2: {
        name: 'CK221 Q2 — Custom Probing p(k,i)=h(k)+2i+1 (M=11, k=58 → khe 6)',
        size: 11, hashFn: 'mod', a: 3, b: 1, method: 'quadratic', c1: 2, c2: 0, b0: 1, h2Type: '1_plus_mod', keys: '5, 7, 12, 25, 36, 58', delKeys: ''
      },
      ck201_q11: {
        name: 'CK201 Q11 — Quadratic (h(k)+i+3i²) mod 11 → GCTC tại 4, 6, 10, 9',
        size: 11, hashFn: 'mod', a: 3, b: 1, method: 'quadratic', c1: 1, c2: 3, b0: 0, h2Type: '1_plus_mod', keys: '10, 22, 31, 4, 15, 28, 17, 88, 59', delKeys: ''
      },
      ck201_q17: {
        name: 'CK201 Q17 — h(k)=(3k+1) mod 16, Linear Probing',
        size: 16, hashFn: 'linear-ab', a: 3, b: 1, method: 'linear', c1: 1, c2: 0, b0: 0, h2Type: '1_plus_mod', keys: '8, 12, 40, 13, 88, 45, 29, 20, 23, 77', delKeys: ''
      },
      ck211_q10: {
        name: 'CK211 Q10 — Double Hashing M=19, h2=1+(k%17) → Tổng 5 khe đầu = 232',
        size: 19, hashFn: 'mod', a: 3, b: 1, method: 'double', c1: 1, c2: 17, b0: 0, h2Type: '1_plus_mod', keys: '78, 56, 25, 19, 38, 57, 76, 34, 53, 72', delKeys: ''
      },
      ck211_q11: {
        name: 'CK211 Q11 — Chaining M=10 (12,18,13,2,3,23,5,15)',
        size: 10, hashFn: 'mod', a: 3, b: 1, method: 'chaining', c1: 1, c2: 0, b0: 0, h2Type: '1_plus_mod', keys: '12, 18, 13, 2, 3, 23, 5, 15', delKeys: ''
      },
      ck231_tombstone: {
        name: 'CK231 Q14 — Linear Probing + Xóa Tombstone (DEL)',
        size: 11, hashFn: 'mod', a: 3, b: 1, method: 'linear', c1: 1, c2: 0, b0: 0, h2Type: '1_plus_mod', keys: '10, 21, 32, 43, 5', delKeys: '21'
      },
      ck202_dt_mult: {
        name: 'CK202 DT Q4 — Multiplication Hash M=100, A=0.618033, k=123456 → 88',
        size: 100, hashFn: 'mult', a: 3, b: 1, method: 'chaining', c1: 1, c2: 0, b0: 0, h2Type: '1_plus_mod', keys: '123456', delKeys: '', multA: 0.618033
      }
    };

    const SRCH_PRESETS = {
      ck201_q6: {
        name: 'CK201 Q6 — Interpolation Search tìm 49 (2 lần dò)',
        algo: 'interpolation', arr: '1, 5, 7, 8, 16, 30, 33, 35, 41, 49, 51, 52, 59, 61, 65, 68, 69, 71, 72, 75, 76, 83, 85, 89, 97', target: 49, block: 4
      },
      ck211_q8: {
        name: 'CK211 Q8 — Jump Search block m=4 tìm 55 (6 so sánh)',
        algo: 'jump', arr: '0, 1, 1, 2, 3, 5, 8, 13, 21, 55, 77, 89, 101, 201, 256, 780', target: 55, block: 4
      },
      ck221_q5: {
        name: 'CK221 Q5 — Binary Search biến thể (low < high) tìm 48',
        algo: 'binary-bug', arr: '1, 5, 8, 11, 19, 22, 31, 35, 40, 45, 48, 49, 50', target: 48, block: 4
      },
      bin_std: {
        name: 'Binary Search chuẩn (low ≤ high) tìm 48',
        algo: 'binary', arr: '1, 5, 8, 11, 19, 22, 31, 35, 40, 45, 48, 49, 50', target: 48, block: 4
      }
    };

    hPresetSel.innerHTML = Object.entries(HASH_PRESETS).map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');
    sPresetSel.innerHTML = Object.entries(SRCH_PRESETS).map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');

    let hSim = null, hIdx = 0, activeMultA = null;
    let sSim = null, sIdx = 0;

    function runHash() {
      hSim = SS.simulateHash({
        size: Number($('hash-size').value) || 11,
        hashFn: $('hash-fn').value,
        a: Number($('hash-a').value),
        b: Number($('hash-b').value),
        method: $('hash-method').value,
        c1: Number($('hash-c1').value),
        c2: Number($('hash-c2').value),
        r2: Number($('hash-c2').value) || 7,
        b0: Number($('hash-b0').value),
        h2Type: $('hash-h2type').value,
        keys: $('hash-keys-input').value,
        delKeys: $('hash-del-input').value,
        multA: activeMultA
      });
      hIdx = 0;
      renderHash();
    }

    function renderHash() {
      if (!hSim || !hSim.steps || !hSim.steps.length) return;
      hIdx = Math.max(0, Math.min(hSim.steps.length - 1, hIdx));
      if ($('hash-step-badge')) $('hash-step-badge').textContent = `Bước ${hIdx + 1}/${hSim.steps.length}`;
      const occ = hSim.method === 'chaining'
        ? (hSim.buckets || []).reduce((s, b) => s + b.length, 0)
        : (hSim.table || []).filter(v => v !== null && v !== 'DEL').length;
      const loadFactor = (occ / hSim.M).toFixed(2);
      renderMetrics($('hash-metrics'), [
        { label: 'Kích thước M', val: hSim.M, cls: 'cyan' },
        { label: 'Hệ số tải α = n/M', val: loadFactor, cls: Number(loadFactor) > 0.7 ? 'amber' : 'emerald', sub: `${occ} khóa` },
        { label: 'Tổng đụng độ', val: hSim.totalCollisions, cls: hSim.totalCollisions > 0 ? 'rose' : 'emerald' },
        { label: 'Phương pháp', val: hSim.method.toUpperCase(), cls: 'violet' }
      ]);
      VR.renderHashVisual($('hash-visual-output'), hSim, hIdx);
      appBridge.renderWalkthroughBox($('hash-walkthrough'), {
        title: `Truy vết Bảng Băm (${hSim.method}, M=${hSim.M})`,
        subtitle: `Bước ${hIdx + 1}/${hSim.steps.length}`,
        onStepClick: (i) => { hIdx = i; renderHash(); },
        steps: hSim.steps.map((st, idx) => ({
          title: `${idx + 1}. ${st.op}`,
          badge: st.collided ? 'ĐỤNG ĐỘ' : (st.placedIdx >= 0 ? `Khe ${st.placedIdx}` : ''),
          badgeCls: st.collided ? 'badge-amber' : 'badge-emerald',
          tone: idx === hIdx ? 'active' : (st.warn ? 'warn' : ''),
          body: st.desc
        }))
      });
      appBridge.notifyContext();
    }

    function runSearch() {
      sSim = SS.simulateSearch($('srch-algo-select').value, $('srch-array-input').value, $('srch-target').value, $('srch-block').value);
      sIdx = 0;
      renderSearch();
    }

    function renderSearch() {
      if (!sSim) return;
      const len = (sSim.steps || []).length;
      sIdx = len ? Math.max(0, Math.min(len - 1, sIdx)) : 0;
      if ($('srch-step-badge')) $('srch-step-badge').textContent = len ? `Bước ${sIdx + 1}/${len}` : '0/0';
      VR.renderSearchVisual($('srch-visual-output'), sSim, sIdx);
      appBridge.renderWalkthroughBox($('srch-walkthrough'), {
        title: `Truy vết ${sSim.algo.toUpperCase()} (Tìm ${sSim.target})`,
        subtitle: sSim.foundIdx >= 0 ? `Thấy tại [${sSim.foundIdx}] • ${sSim.comparisons} so sánh` : `Không thấy • ${sSim.comparisons} so sánh`,
        onStepClick: (i) => { sIdx = i; renderSearch(); },
        steps: (sSim.steps || []).map((st, idx) => ({
          title: `Bước ${idx + 1} (pos = ${st.probe >= 0 ? st.probe : '—'})`,
          badge: st.hit ? 'FOUND ✓' : `#${st.comparisons} cmp`,
          badgeCls: st.hit ? 'badge-emerald' : 'badge-cyan',
          tone: idx === sIdx ? 'active' : (st.warn ? 'warn' : ''),
          body: st.desc
        }))
      });
      appBridge.notifyContext();
    }

    hPresetSel.addEventListener('change', () => {
      const p = HASH_PRESETS[hPresetSel.value];
      if (!p) return;
      $('hash-size').value = p.size;
      $('hash-fn').value = p.hashFn;
      $('hash-a').value = p.a;
      $('hash-b').value = p.b;
      $('hash-method').value = p.method;
      $('hash-c1').value = p.c1;
      $('hash-c2').value = p.c2;
      $('hash-b0').value = p.b0;
      $('hash-h2type').value = p.h2Type;
      $('hash-keys-input').value = p.keys;
      $('hash-del-input').value = p.delKeys || '';
      activeMultA = p.multA || null;
      runHash();
    });
    $('hash-run-btn')?.addEventListener('click', () => { activeMultA = null; runHash(); });
    $('hash-prev-btn')?.addEventListener('click', () => { if (hIdx > 0) { hIdx--; renderHash(); } });
    $('hash-next-btn')?.addEventListener('click', () => { if (hSim && hIdx < hSim.steps.length - 1) { hIdx++; renderHash(); } });

    sPresetSel.addEventListener('change', () => {
      const p = SRCH_PRESETS[sPresetSel.value];
      if (!p) return;
      $('srch-algo-select').value = p.algo;
      $('srch-array-input').value = p.arr;
      $('srch-target').value = p.target;
      $('srch-block').value = p.block;
      runSearch();
    });
    $('srch-run-btn')?.addEventListener('click', runSearch);
    $('srch-prev-btn')?.addEventListener('click', () => { if (sIdx > 0) { sIdx--; renderSearch(); } });
    $('srch-next-btn')?.addEventListener('click', () => { if (sSim && sIdx < sSim.steps.length - 1) { sIdx++; renderSearch(); } });

    appBridge.providers['hashing'] = () => {
      const hCur = hSim && hSim.steps[hIdx];
      return {
        badge: `Lab 4: Hash (${hSim ? hSim.method : 'quadratic'} M=${hSim ? hSim.M : 11}) & Search`,
        summary: `Tab 1.4 — Hashing & Searching\nHash: method=${hSim ? hSim.method : ''}, M=${hSim ? hSim.M : 11}, collisions=${hSim ? hSim.totalCollisions : 0}${hCur ? `, bước hiện tại: ${hCur.desc}` : ''}\nSearch: algo=${sSim ? sSim.algo : ''}, target=${sSim ? sSim.target : ''}, foundIdx=${sSim ? sSim.foundIdx : -1}, comparisons=${sSim ? sSim.comparisons : 0}.`
      };
    };

    runHash();
    runSearch();
  }

  /* ========================================================================
     UNIVERSAL SIDE VISUALIZER (Tab 2 Exam & Tab 3 Gemini AI)
     Supports all 12 DSA modes!
     ======================================================================== */
  function createSideVisualizer(prefix) {
    const root = $(`${prefix}-viz-root`);
    const titleEl = $(`${prefix}-viz-title`);
    const body = $(`${prefix}-viz-body`);
    if (!root || !body) {
      return { loadConfig() {}, getContextInfo() { return { mode: 'avl', title: '' }; }, getContextSummary() { return ''; } };
    }

    const MODE_DEFAULTS = {
      complexity: { mode: 'complexity', title: 'Đệ quy fibo(5)', fn: 'fibo', n: 5, k: 2 },
      linear: { mode: 'linear', title: 'Infix → Postfix (CK221 Q16)', linMode: 'infix-postfix', input: '4 + 3 * (6 * 3 - 12)' },
      sort: { mode: 'sort', title: 'QuickSort Hoare a[N/2]', algo: 'quick-mid', arr: '22, 67, 13, 99, 4, 35, 44, 64, 17, 18', gaps: '3, 1' },
      search: { mode: 'search', title: 'Interpolation Search (CK201 Q6)', algo: 'interpolation', arr: '1,5,7,8,16,30,33,35,41,49,51,52,59,61,65,68,69,71,72,75,76,83,85,89,97', target: 49, block: 4 },
      hash: { mode: 'hash', title: 'Quadratic Probing (CK201 Q11)', size: 11, hashFn: 'mod', method: 'quadratic', c1: 1, c2: 3, b0: 0, keys: '10,22,31,4,15,28,17,88,59' },
      bst: { mode: 'bst', title: 'Xây dựng & Xóa BST', submode: 'build', insert: '50,30,70,20,40,60,80', del: '50' },
      'tree-reconstruct': { mode: 'tree-reconstruct', title: 'Khôi phục cây Pre+In', rtype: 'pre-in', seq1: 'A,B,C,D,E,K,F,G', seq2: 'B,C,A,D,K,E,F,G' },
      avl: { mode: 'avl', title: 'Cây AVL (CK201 Q13)', ops: '2, 1, 4, 5, 9, 3, 6, 7', del: '', init: '' },
      splay: { mode: 'splay', title: 'Cây Splay (CK201 Q10)', ops: '7, 15, 6, 16, 9, 11, 4', del: '', init: '' },
      btree: { mode: 'btree', title: 'B-Tree m=5 (CK201 Q15)', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', del: '', rMin: 10, rMax: 30 },
      heap: { mode: 'heap', title: 'Max-Heap BuildHeap O(n)', type: 'max', build: 'floyd', arr: '1,3,5,4,6,11,10,8,7,13,15', ops: '' },
      graph: { mode: 'graph', title: 'MST Kruskal (CK201 Q4)', algo: 'kruskal', directed: false, start: 'A', edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6' }
    };

    let state = { ...MODE_DEFAULTS.avl };

    function syncModeButtons() {
      const m = state.mode === 'splay' ? 'avl' : (state.mode === 'tree-reconstruct' ? 'bst' : state.mode);
      root.querySelectorAll('.viz-mode-btn').forEach(b => {
        b.classList.toggle('btn-primary', b.dataset.mode === m);
      });
    }

    function render() {
      syncModeButtons();
      if (titleEl) titleEl.textContent = state.title || `Mô phỏng ${String(state.mode || 'DSA').toUpperCase()}`;

      // Delegate Tree / Heap / Graph modes to ExtendedLabsUI
      if (window.ExtendedLabsUI && window.ExtendedLabsUI.renderExtendedSideViz(prefix, body, state, render)) {
        appBridge.notifyContext();
        return;
      }

      const mode = state.mode;

      if (mode === 'complexity') {
        if (state.masterA || state.modeSel === 'master') {
          const a = Number(state.masterA || 2), b = Number(state.masterB || 2), d = Number(state.masterD ?? 1);
          const res = CL.analyzeMasterTheorem(a, b, d);
          body.innerHTML = `
            <div class="callout callout-emerald" style="margin-top:0">
              <div class="fw-700 mb-1">Master Theorem: $T(n) = ${a}T(n/${b}) + O(n^{${d}})$ → ${esc(res.bigO)}</div>
              <div>${fmtMd(res.explanation)}</div>
            </div>`;
          state._lastSummary = `Master Theorem (${a},${b},${d}) ⇒ ${res.bigO}.`;
        } else if (state.loopKey || state.modeSel === 'loop') {
          const lp = CL.LOOP_PRESETS[state.loopKey] || CL.LOOP_PRESETS.halving_nested;
          const ev = typeof lp.evalFn === 'function' ? lp.evalFn(state.n || 64, state.k || 2) : { formula: lp.bigO };
          body.innerHTML = `
            <div class="callout" style="margin-top:0">
              <div class="fw-700 mb-1">${esc(lp.name)} — <span class="badge badge-emerald">${esc(lp.bigO)}</span></div>
              <pre><code>${esc(lp.code)}</code></pre>
            </div>
            <div class="callout callout-emerald mt-2">${fmtMd(ev.formula || lp.bigO)}</div>`;
          state._lastSummary = `Loop Complexity: ${lp.name} ⇒ ${lp.bigO}.`;
        } else {
          const fn = resolveRecFn(state.fn || 'fibo');
          const res = CL.traceRecursion(fn, state.n ?? 5, state.k ?? 2);
          body.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-emerald">Kết quả: ${esc(res.result)}</span>
              <span class="badge badge-cyan">Lời gọi: ${res.totalCalls}</span>
              <span class="badge badge-violet">Độ sâu: ${res.maxDepth}</span>
              <span class="badge badge-amber">${esc(res.complexity)}</span>
            </div>
            <div id="${prefix}-rec-svg"></div>
            ${res.formula ? `<div class="callout mt-2">${fmtMd(res.formula)}</div>` : ''}`;
          VR.renderRecursionTreeSVG($(`${prefix}-rec-svg`), res);
          state._lastSummary = `Đệ quy ${fn}(${state.n ?? 5}): kết quả=${res.result}, calls=${res.totalCalls}, ${res.complexity}.`;
        }
      } else if (mode === 'linear') {
        const lm = state.linMode || 'infix-postfix';
        let sim;
        if (lm === 'prefix-eval' || lm === 'postfix-eval' || lm === 'eval-prefix') {
          sim = CL.evaluatePrefixOrPostfix(state.input || '- + * 8 - 3 12 * + 2 9 7 3', lm === 'prefix-eval' ? 'prefix' : (lm === 'postfix-eval' ? 'postfix' : 'auto'));
        } else if (lm === 'brackets') {
          sim = CL.traceBrackets(state.input || '((()(()))())');
        } else if (lm === 'circular-queue') {
          const prm = String(state.param || '6;2;5;3,5,1,8').split(';');
          sim = CL.simulateCircularQueue(Number(prm[0]) || 6, Number(prm[1]) || 0, Number(prm[2]) ?? -1, prm[3] ? prm[3].split(',').map(x => x.trim()).filter(Boolean) : [], state.input || 'enq 5, deq');
        } else if (lm === 'linked-list') {
          sim = CL.simulateLinkedList(state.input || 'addtail 1, addtail 2, addtail 3, reverse');
        } else {
          sim = CL.infixToPostfix(state.input || '4 + 3 * (6 * 3 - 12)');
        }
        const maxIdx = Math.max(0, (sim.steps || []).length - 1);
        if (state.stepIdx === undefined || state.stepIdx === null) state.stepIdx = 0;
        state.stepIdx = Math.max(0, Math.min(maxIdx, state.stepIdx));
        const cur = sim.steps[state.stepIdx];
        const normMode = (lm === 'prefix-eval' || lm === 'postfix-eval') ? 'eval-prefix' : lm;
        body.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex items-center gap-2">
              <button class="btn btn-sm" id="${prefix}-prev">◀</button>
              <span class="badge badge-cyan">Bước ${state.stepIdx + 1}/${sim.steps.length}</span>
              <button class="btn btn-sm" id="${prefix}-next">▶</button>
            </div>
            <span class="badge badge-violet">${esc(lm.toUpperCase())}</span>
          </div>
          ${renderLinearVisualHTML(normMode, sim, state.stepIdx)}
          ${cur ? `<div class="callout mt-2">${fmtMd(cur.action)}</div>` : ''}`;
        $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; render(); } });
        $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; render(); } });
        state._lastSummary = `Linear (${lm}, bước ${state.stepIdx + 1}/${sim.steps.length}): ${cur ? cur.action : ''}`;
      } else if (mode === 'sort') {
        const sim = SS.simulateSort(state.algo || 'quick-mid', state.arr || '22,67,13,99,4,35,44,64,17,18', { gaps: state.gaps || '3,1' });
        const maxIdx = Math.max(0, sim.steps.length - 1);
        if (state.stepIdx === undefined || state.stepIdx === null) state.stepIdx = 0;
        state.stepIdx = Math.max(0, Math.min(maxIdx, state.stepIdx));
        const cur = sim.steps[state.stepIdx];
        body.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex items-center gap-2">
              <button class="btn btn-sm" id="${prefix}-prev">◀</button>
              <span class="badge badge-cyan">Bước ${state.stepIdx + 1}/${sim.steps.length}</span>
              <button class="btn btn-sm" id="${prefix}-next">▶</button>
            </div>
            <span class="badge badge-amber">Cmp: ${sim.comparisons} · Swap: ${sim.swaps}</span>
          </div>
          <div id="${prefix}-bars"></div>
          <div class="callout mt-2">${fmtMd(cur.desc)}</div>
          <div class="mt-2" id="${prefix}-passes"></div>`;
        VR.renderSortVisual($(`${prefix}-bars`), $(`${prefix}-passes`), sim, state.stepIdx);
        $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; render(); } });
        $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; render(); } });
        state._lastSummary = `Sort ${sim.algo} (bước ${state.stepIdx + 1}/${sim.steps.length}): [${cur.arr.join(', ')}] — ${cur.desc}`;
      } else if (mode === 'search') {
        const sim = SS.simulateSearch(state.algo || 'interpolation', state.arr || '1,5,8,11,19,22,31,35,40,45,48,49,50', state.target ?? 48, state.block ?? 4);
        const maxIdx = Math.max(0, sim.steps.length - 1);
        if (state.stepIdx === undefined || state.stepIdx === null) state.stepIdx = 0;
        state.stepIdx = Math.max(0, Math.min(maxIdx, state.stepIdx));
        const cur = sim.steps[state.stepIdx];
        body.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex items-center gap-2">
              <button class="btn btn-sm" id="${prefix}-prev">◀</button>
              <span class="badge badge-cyan">Bước ${sim.steps.length ? state.stepIdx + 1 : 0}/${sim.steps.length}</span>
              <button class="btn btn-sm" id="${prefix}-next">▶</button>
            </div>
            <span class="badge ${sim.foundIdx >= 0 ? 'badge-emerald' : 'badge-rose'}">Tìm ${sim.target}: ${sim.foundIdx >= 0 ? `index ${sim.foundIdx}` : 'Không thấy'} (${sim.comparisons} cmp)</span>
          </div>
          <div id="${prefix}-srch"></div>
          ${cur ? `<div class="callout mt-2">${fmtMd(cur.desc)}</div>` : ''}`;
        VR.renderSearchVisual($(`${prefix}-srch`), sim, state.stepIdx);
        $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; render(); } });
        $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; render(); } });
        state._lastSummary = `Search ${sim.algo} tìm ${sim.target}: found=${sim.foundIdx}, comparisons=${sim.comparisons}.`;
      } else {
        // hash
        const sim = SS.simulateHash(state);
        const maxIdx = Math.max(0, sim.steps.length - 1);
        if (state.stepIdx === undefined || state.stepIdx === null) state.stepIdx = 0;
        state.stepIdx = Math.max(0, Math.min(maxIdx, state.stepIdx));
        const cur = sim.steps[state.stepIdx];
        body.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex items-center gap-2">
              <button class="btn btn-sm" id="${prefix}-prev">◀</button>
              <span class="badge badge-cyan">Bước ${sim.steps.length ? state.stepIdx + 1 : 0}/${sim.steps.length}</span>
              <button class="btn btn-sm" id="${prefix}-next">▶</button>
            </div>
            <span class="badge badge-amber">M=${sim.M} · ${sim.method} · ${sim.totalCollisions} đụng độ</span>
          </div>
          <div id="${prefix}-hash"></div>
          ${cur ? `<div class="callout mt-2">${fmtMd(cur.desc)}</div>` : ''}`;
        VR.renderHashVisual($(`${prefix}-hash`), sim, state.stepIdx);
        $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; render(); } });
        $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; render(); } });
        state._lastSummary = `Hash ${sim.method} M=${sim.M} (bước ${state.stepIdx + 1}/${sim.steps.length}): ${cur ? cur.desc : ''}`;
      }
      appBridge.notifyContext();
    }

    root.querySelectorAll('.viz-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.mode;
        state = { ...(MODE_DEFAULTS[m] || MODE_DEFAULTS.avl), stepIdx: null };
        render();
      });
    });

    function loadConfig(cfg) {
      if (!cfg || !cfg.mode) return;
      const base = MODE_DEFAULTS[cfg.mode] || {};
      state = { ...base, ...cfg, stepIdx: cfg.stepIdx ?? null };
      render();
    }

    render();
    return {
      loadConfig,
      getContextInfo: () => ({ mode: state.mode, title: state.title || '' }),
      getContextSummary: () => state._lastSummary || `Cửa sổ mô phỏng bên phải (${state.mode}).`
    };
  }

  /* ========================================================================
     TAB 2: EXAM BANK + LIVE SIDE VISUALIZER (#tab-exam)
     ======================================================================== */
  function initExamTab() {
    if (!EB || !Array.isArray(EB.QUESTIONS)) return;
    // Hydrate persisted exam answers & reconcile shared coding progress bidirectionally!
    try {
      const savedAns = JSON.parse(localStorage.getItem('hcmut_dsa_sim_exam_answers_v1') || '{}');
      if (savedAns && typeof savedAns === 'object') appBridge.examAnswers = savedAns;
    } catch (_) {}
    if (window.DSAExamCodingTests && typeof window.DSAExamCodingTests.reconcileSharedProgress === 'function') {
      window.DSAExamCodingTests.reconcileSharedProgress();
    }
    const setSel = $('exam-set-select');
    const qtypeSel = $('exam-qtype-select');
    const searchIn = $('exam-search-input');
    const listEl = $('exam-list');
    const cardEl = $('exam-question-card');
    const scoreBadge = $('exam-score-badge');
    const countBadge = $('exam-count-badge');
    if (!listEl || !cardEl) return;

    const examViz = createSideVisualizer('exam');

    if (setSel && Array.isArray(EB.EXAM_SETS)) {
      setSel.innerHTML = EB.EXAM_SETS.map(s => {
        const cnt = s.id === 'all' ? EB.QUESTIONS.length : EB.QUESTIONS.filter(q => q.examSet === s.id).length;
        return `<option value="${s.id}">${esc(s.name)} (${cnt} câu)</option>`;
      }).join('');
    }

    let activeSet = 'all';
    let activeTopic = 'all';
    let activeQType = 'all';
    let searchQuery = '';
    let activeQId = EB.QUESTIONS[0] ? EB.QUESTIONS[0].id : null;
    const revealedSet = new Set();
    const SHOW_TITLES_KEY = 'hcmut_dsa_sim_exam_show_titles_v1';
    let showAllTitles = false;
    try { showAllTitles = localStorage.getItem(SHOW_TITLES_KEY) === '1'; } catch (_) {}
    const revealedTitleIds = new Set();

    function isTitleVisible(qid) {
      return showAllTitles || revealedTitleIds.has(qid);
    }
    function getSafeSourceLabel(q, visible) {
      if (visible || !q || !q.source) return q ? q.source : '';
      // Mask topic hint suffix inside Gemini HK261 source while title is hidden
      if (q.examSet === 'gemini_hk261') {
        return q.source.replace(/\s*\(Buổi\s+\d+:[^)]*\)\s*$/, '').trim();
      }
      return q.source;
    }
    function getListTitleLabel(item, idx) {
      if (isTitleVisible(item.id)) return `${idx + 1}. ${item.title}`;
      const srcShort = item.examSet === 'gemini_hk261' ? ' · Gemini HK261' : '';
      return `Câu ${idx + 1}${srcShort} (đã ẩn tựa đề)`;
    }
    function getVizTitleForQuestion(q, idx) {
      if (!q) return 'Cửa sổ Trực quan hóa Câu hỏi';
      return isTitleVisible(q.id) ? q.title : `Câu ${idx + 1} — Trực quan hóa (đang ẩn tựa đề)`;
    }

    // Add global title toggle button right beside #exam-count-badge (no HTML duplication across 13 pages)
    let toggleAllTitlesBtn = $('exam-toggle-all-titles-btn');
    if (!toggleAllTitlesBtn && countBadge && countBadge.parentElement) {
      const wrap = document.createElement('div');
      wrap.className = 'flex items-center gap-2 flex-wrap';
      countBadge.parentElement.insertBefore(wrap, countBadge);
      toggleAllTitlesBtn = document.createElement('button');
      toggleAllTitlesBtn.type = 'button';
      toggleAllTitlesBtn.id = 'exam-toggle-all-titles-btn';
      toggleAllTitlesBtn.className = 'btn btn-sm exam-toggle-all-btn';
      wrap.appendChild(toggleAllTitlesBtn);
      wrap.appendChild(countBadge);
    }
    function syncToggleAllTitlesBtn() {
      if (!toggleAllTitlesBtn) return;
      toggleAllTitlesBtn.textContent = showAllTitles ? '🙈 Ẩn tất cả tựa đề' : '👁 Hiện tất cả tựa đề';
      toggleAllTitlesBtn.title = showAllTitles
        ? 'Ẩn tựa đề gợi ý để luyện thi giống đề thật hơn'
        : 'Hiện tựa đề tất cả câu hỏi trong danh sách và khung câu hỏi';
      toggleAllTitlesBtn.classList.toggle('is-active', showAllTitles);
    }
    syncToggleAllTitlesBtn();

    // Persistent Tab-2 Exam Coding Runner & Short-Answer Grading state
    const EXAM_CODE_PASSED_KEY = 'hcmut_dsa_sim_exam_code_passed_v1';
    const EXAM_CODE_DRAFTS_KEY = 'hcmut_dsa_sim_exam_code_drafts_v1';
    const EXAM_SHORT_DRAFTS_KEY = 'hcmut_dsa_sim_exam_short_drafts_v1';
    const EXAM_SHORT_GRADES_KEY = 'hcmut_dsa_sim_exam_short_grades_v1';
    function loadExamPassedSet() {
      try {
        const arr = JSON.parse(localStorage.getItem(EXAM_CODE_PASSED_KEY) || '[]');
        return new Set(Array.isArray(arr) ? arr : []);
      } catch (_) { return new Set(); }
    }
    function saveExamPassedSet(setObj) {
      try { localStorage.setItem(EXAM_CODE_PASSED_KEY, JSON.stringify([...setObj])); } catch (_) {}
    }
    function loadExamDrafts() {
      try {
        const obj = JSON.parse(localStorage.getItem(EXAM_CODE_DRAFTS_KEY) || '{}');
        return (obj && typeof obj === 'object') ? obj : {};
      } catch (_) { return {}; }
    }
    function saveExamDrafts(obj) {
      try { localStorage.setItem(EXAM_CODE_DRAFTS_KEY, JSON.stringify(obj || {})); } catch (_) {}
    }
    function loadShortDrafts() {
      try {
        const obj = JSON.parse(localStorage.getItem(EXAM_SHORT_DRAFTS_KEY) || '{}');
        return (obj && typeof obj === 'object') ? obj : {};
      } catch (_) { return {}; }
    }
    function saveShortDrafts(obj) {
      try { localStorage.setItem(EXAM_SHORT_DRAFTS_KEY, JSON.stringify(obj || {})); } catch (_) {}
    }
    function loadShortGrades() {
      try {
        const obj = JSON.parse(localStorage.getItem(EXAM_SHORT_GRADES_KEY) || '{}');
        return (obj && typeof obj === 'object') ? obj : {};
      } catch (_) { return {}; }
    }
    function saveShortGrades(obj) {
      try { localStorage.setItem(EXAM_SHORT_GRADES_KEY, JSON.stringify(obj || {})); } catch (_) {}
    }

    let examCodePassed = loadExamPassedSet();
    let examCodeDrafts = loadExamDrafts();
    let examShortDrafts = loadShortDrafts();
    let examShortGrades = loadShortGrades();

    function renderShortGradeBannerHTML(grade) {
      if (!grade) return '';
      const cls = grade.verdict === 'correct' ? 'is-correct' : (grade.verdict === 'partial' ? 'is-partial' : (grade.verdict === 'loading' ? 'is-loading' : 'is-wrong'));
      const icon = grade.verdict === 'correct' ? '✅ ĐÚNG' : (grade.verdict === 'partial' ? '🟡 ĐÚNG MỘT PHẦN' : (grade.verdict === 'loading' ? '⏳ Đang chấm...' : (grade.verdict === 'empty' ? '⚠️ Chưa nhập đáp án' : '❌ CHƯA ĐÚNG')));
      const modeLbl = grade.mode === 'gemini'
        ? `🤖 Gemini (${esc(grade.model || GT?.getSavedModel?.() || '')})`
        : (grade.mode === 'demo' ? '⚡ Offline Demo' : (grade.verdict === 'loading' ? '🤖 Gemini AI' : '⚡ Auto-Check Offline'));
      const switchBanner = (grade.mode === 'gemini' && grade.switchedFrom && grade.model)
        ? `<div class="ai-switch-notice">⚡ Model <code>${esc(grade.switchedFrom)}</code> đang quá tải — hệ thống đã tự động chuyển sang <code>${esc(grade.model)}</code> và cập nhật lựa chọn mặc định.</div>`
        : '';
      return `
        <div class="exam-grade-result ${cls}">
          <div class="exam-grade-head">
            <strong>${icon}${grade.score && grade.verdict !== 'loading' && grade.verdict !== 'empty' ? ` · ${esc(grade.score)}` : ''}</strong>
            <span class="badge ${grade.verdict === 'correct' ? 'badge-emerald' : (grade.verdict === 'partial' ? 'badge-amber' : 'badge-cyan')}">${modeLbl}</span>
          </div>
          ${switchBanner}
          <div class="exam-grade-body">${fmtMd(grade.feedback || '')}</div>
        </div>`;
    }
    let examCodeLang = 'cpp';
    const activeSubTaskByQid = {};
    const lastRunByTaskId = {};

    function getExamTasks(qid) {
      return (window.DSAExamCodingTests && typeof window.DSAExamCodingTests.getForExamQuestion === 'function')
        ? window.DSAExamCodingTests.getForExamQuestion(qid)
        : [];
    }

    function renderExamRunResultHTML(task, res, allSubPassed) {
      if (!res) {
        const previewCards = (task.testCases || []).map((tc, i) => `
          <div class="teach-tc-card exam-cr-tc-preview">
            <div class="teach-tc-head">
              <span>Test ${i + 1}: ${esc(tc.label || `Case ${i + 1}`)}</span>
              <span class="badge badge-cyan">Chưa chạy</span>
            </div>
            <div class="teach-tc-grid">
              <span class="teach-tc-key">Input:</span>
              <span class="teach-tc-val">${esc(tc.inputDisplay || '')}</span>
              <span class="teach-tc-key">Expected:</span>
              <span class="teach-tc-val">${esc(tc.expectedDisplay !== undefined ? tc.expectedDisplay : (window.DSACodeRunner ? window.DSACodeRunner.formatVal(tc.expected) : JSON.stringify(tc.expected)))}</span>
            </div>
          </div>`).join('');
        return `
          <div class="teach-res-summary">
            <span>🧪 ${(task.testCases || []).length} testcases tự động sẵn sàng — nhấn <strong>▶ Run &amp; Check</strong> để chấm ngay!</span>
          </div>
          <div class="exam-cr-tc-list">${previewCards}</div>`;
      }

      if (res.compileError) {
        return `
          <div class="teach-res-summary is-err">
            <span>⚠️ LỖI BIÊN DỊCH / CÚ PHÁP (${res.elapsedMs} ms)</span>
          </div>
          <div class="exam-cr-tc-list">
            <div class="teach-tc-card fail">
              <div class="teach-tc-head"><span>Chi tiết lỗi cú pháp</span><span class="badge badge-rose">ERROR</span></div>
              <div class="teach-tc-err">${esc(res.compileError)}</div>
            </div>
          </div>`;
      }

      const cls = res.ok ? 'is-pass' : 'is-fail';
      const headline = res.ok
        ? `🎉 ACCEPTED — Đạt ${res.passed}/${res.total} testcases (${res.elapsedMs} ms)`
        : `❌ CHƯA ĐẠT — Đạt ${res.passed}/${res.total} testcases (${res.elapsedMs} ms)`;
      const cardsHtml = (res.results || []).map(r => `
        <div class="teach-tc-card ${r.pass ? 'pass' : 'fail'}">
          <div class="teach-tc-head">
            <span>${r.pass ? '✅' : '❌'} Test ${r.idx}: ${esc(r.label)}</span>
            <span class="badge ${r.pass ? 'badge-emerald' : 'badge-rose'}">${r.pass ? 'PASS' : 'FAIL'}</span>
          </div>
          <div class="teach-tc-grid">
            <span class="teach-tc-key">Input:</span>
            <span class="teach-tc-val">${esc(r.input)}</span>
            <span class="teach-tc-key">Expected:</span>
            <span class="teach-tc-val">${esc(r.expected)}</span>
            <span class="teach-tc-key">Actual:</span>
            <span class="teach-tc-val">${esc(r.actual)}</span>
            ${r.stdout ? `<span class="teach-tc-key">Stdout:</span><span class="teach-tc-val">${esc(r.stdout)}</span>` : ''}
          </div>
          ${r.error ? `<div class="teach-tc-err">⚠️ ${esc(r.error)}</div>` : ''}
        </div>`).join('');

      return `
        <div class="teach-res-summary ${cls}">
          <span>${headline}</span>
          ${res.ok && allSubPassed ? `<span class="badge badge-emerald">✓ Đã tự động chấm ĐÚNG câu này!</span>` : ''}
        </div>
        <div class="exam-cr-tc-list">${cardsHtml}</div>`;
    }

    const EF = window.ExamFlags;
    // Inject "🚩 Đã đánh dấu" filter pill right inside Tab 2's topic filter bar
    let flaggedFilterBtn = document.querySelector('[data-exam-filter="__flagged__"]');
    const firstTopicBtn = document.querySelector('[data-exam-filter="coding"]');
    if (!flaggedFilterBtn && firstTopicBtn && firstTopicBtn.parentElement) {
      flaggedFilterBtn = document.createElement('button');
      flaggedFilterBtn.type = 'button';
      flaggedFilterBtn.className = 'sub-tab-btn exam-flagged-filter-pill';
      flaggedFilterBtn.dataset.examFilter = '__flagged__';
      firstTopicBtn.parentElement.appendChild(flaggedFilterBtn);
    }
    function syncFlaggedFilterPill() {
      if (!flaggedFilterBtn) return;
      const cnt = EF ? EB.QUESTIONS.filter(x => EF.has(x.id)).length : 0;
      flaggedFilterBtn.textContent = `🚩 Đã đánh dấu (${cnt})`;
    }
    syncFlaggedFilterPill();

    function getFiltered() {
      const q = searchQuery.trim().toLowerCase();
      return EB.QUESTIONS.filter(item => {
        if (activeSet !== 'all' && item.examSet !== activeSet) return false;
        if (activeTopic === '__flagged__') {
          if (!EF || !EF.has(item.id)) return false;
        } else if (activeTopic !== 'all' && item.topic !== activeTopic) {
          return false;
        }
        const qt = item.qtype || 'mcq';
        if (activeQType !== 'all' && qt !== activeQType) return false;
        if (q) {
          const note = EF && EF.get(item.id) ? EF.get(item.id).note : '';
          const hay = [item.title, item.source, item.prompt, item.shortAnswer || '', item.lo || '', item.topic, note].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function updateScore() {
      const answeredIds = Object.keys(appBridge.examAnswers);
      let correctCnt = 0;
      for (const id of answeredIds) {
        const q = EB.QUESTIONS.find(x => x.id === id);
        if (!q) continue;
        const ans = appBridge.examAnswers[id];
        if ((q.qtype || 'mcq') === 'mcq') {
          if (ans === q.correct) correctCnt++;
        } else if (ans === 'correct') {
          correctCnt++;
        }
      }
      if (scoreBadge) scoreBadge.textContent = `Điểm: ${correctCnt}/${answeredIds.length}`;
    }

    function renderList() {
      const items = getFiltered();
      if (countBadge) countBadge.textContent = `${items.length} / ${EB.QUESTIONS.length} câu`;
      if (!items.length) {
        listEl.innerHTML = `<div class="text-muted text-sm" style="padding:16px;text-align:center">Không có câu hỏi nào khớp bộ lọc hiện tại.</div>`;
        cardEl.innerHTML = `<div class="text-muted" style="padding:20px;text-align:center">Hãy đổi bộ đề, dạng câu hoặc xóa từ khóa tìm kiếm.</div>`;
        return;
      }
      if (!items.some(x => x.id === activeQId)) activeQId = items[0].id;

      listEl.innerHTML = items.map((item, idx) => {
        const qt = item.qtype || 'mcq';
        const ans = appBridge.examAnswers[item.id];
        let stMark = '';
        if (ans !== undefined) {
          const ok = qt === 'mcq' ? ans === item.correct : ans === 'correct';
          stMark = ok ? '<span class="badge badge-emerald">✓</span>' : '<span class="badge badge-rose">✗</span>';
        } else if (qt === 'coding') {
          const itemTasks = getExamTasks(item.id);
          if (itemTasks.length) {
            const pCnt = itemTasks.filter(t => examCodePassed.has(t.id)).length;
            if (pCnt > 0) stMark = `<span class="badge badge-amber">${pCnt}/${itemTasks.length}✓</span>`;
          }
        }
        const typeTag = qt === 'coding' ? 'Code C++' : (qt === 'short' ? 'Điền số' : 'MCQ');
        const labelTxt = getListTitleLabel(item, idx);
        const titleVis = isTitleVisible(item.id);
        const flagMark = EF && EF.has(item.id) ? '<span class="exam-list-flag" title="Đã đánh dấu lưu ý (Lưu trữ)">🚩</span>' : '';
        return `
          <button class="exam-list-item ${item.id === activeQId ? 'active' : ''}" data-qid="${esc(item.id)}">
            <span class="badge ${qt === 'coding' ? 'badge-violet' : (qt === 'short' ? 'badge-amber' : 'badge-cyan')}" style="flex-shrink:0">${typeTag}</span>
            <span class="exam-list-label ${titleVis ? '' : 'is-masked'}" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(labelTxt)}</span>
            ${flagMark}
            ${stMark}
          </button>`;
      }).join('');

      listEl.querySelectorAll('[data-qid]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeQId = btn.dataset.qid;
          renderList();
          renderQuestion();
        });
      });
    }

    function renderQuestion() {
      const items = getFiltered();
      const idx = items.findIndex(x => x.id === activeQId);
      const q = items[idx] || items[0];
      if (!q) return;
      activeQId = q.id;
      const qt = q.qtype || 'mcq';
      const userAns = appBridge.examAnswers[q.id];
      const isRevealed = userAns !== undefined || revealedSet.has(q.id);

      const examTasks = qt === 'coding' ? getExamTasks(q.id) : [];
      const activeTaskIdx = examTasks.length ? Math.min(activeSubTaskByQid[q.id] || 0, examTasks.length - 1) : 0;
      const activeTask = examTasks.length ? examTasks[activeTaskIdx] : null;

      let interactionHtml = '';
      if (qt === 'mcq') {
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        interactionHtml = `
          <div class="exam-choices mt-3">
            ${(q.choices || []).map((ch, ci) => {
              let cls = '';
              if (userAns !== undefined) {
                if (ci === q.correct) cls = 'correct';
                else if (ci === userAns && ci !== q.correct) cls = 'wrong';
              }
              return `
                <button class="choice-btn ${cls}" data-choice-idx="${ci}">
                  <span class="choice-letter">${letters[ci] || ci + 1}</span>
                  <span>${fmtMd(ch)}</span>
                </button>`;
            }).join('')}
          </div>`;
      } else if (qt === 'coding' && activeTask) {
        const passedSubCnt = examTasks.filter(t => examCodePassed.has(t.id)).length;
        const allSubPassed = passedSubCnt === examTasks.length;
        const draftKey = `${activeTask.id}::${examCodeLang}`;
        const codeVal = Object.prototype.hasOwnProperty.call(examCodeDrafts, draftKey)
          ? examCodeDrafts[draftKey]
          : (examCodeLang === 'cpp' ? activeTask.starterCpp : activeTask.starterJs);
        const lastRes = lastRunByTaskId[activeTask.id] || null;
        const sharedLink = (window.DSAExamCodingTests && typeof window.DSAExamCodingTests.getLinkByExamTaskId === 'function')
          ? window.DSAExamCodingTests.getLinkByExamTaskId(activeTask.id)
          : null;

        const subTabsHtml = examTasks.length > 1
          ? `<div class="exam-cr-subtabs" role="tablist" aria-label="Chọn hàm cần chạy kiểm tra">
              ${examTasks.map((t, ti) => {
                const solved = examCodePassed.has(t.id);
                return `
                  <button type="button" class="teach-ex-pill ${ti === activeTaskIdx ? 'active' : ''} ${solved ? 'solved' : ''}" data-exam-subidx="${ti}">
                    ${solved ? '<span class="teach-ex-check">✓</span>' : ''}
                    <span>${esc(t.label)}</span>
                  </button>`;
              }).join('')}
            </div>`
          : '';

        interactionHtml = `
          <div class="exam-selfcheck-box exam-code-runner mt-3" id="exam-code-runner">
            <div class="exam-cr-head">
              <div class="flex flex-wrap items-center gap-2">
                <strong class="exam-cr-title">🧪 Trình chấm Code C++ / JS tự động</strong>
                <span class="badge ${allSubPassed ? 'badge-emerald' : 'badge-cyan'}" id="exam-cr-progress-badge">${passedSubCnt}/${examTasks.length} hàm PASS</span>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="badge badge-violet">${esc(activeTask.expectedBigO)}</span>
                <span class="badge badge-amber">${(activeTask.testCases || []).length} testcases</span>
              </div>
            </div>

            ${subTabsHtml}

            <div class="exam-cr-spec">
              <div>${fmtMd(activeTask.spec)}</div>
              <div class="flex flex-wrap items-center justify-between gap-2 mt-1">
                <div class="exam-cr-fn-hint" style="margin-top:0">Hàm cần giữ nguyên tên: <code>${esc(activeTask.fnName)}(...)</code></div>
                ${sharedLink ? `
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="badge badge-cyan" title="${sharedLink.sameFnName ? 'Đồng bộ tự động trạng thái PASS &amp; bản nháp code với Phòng Giảng dạy' : 'Đồng bộ tự động trạng thái PASS với bài tương đương trong Phòng Giảng dạy'}">🔗 Đồng bộ Bài giảng</span>
                    <button type="button" class="btn btn-sm" id="exam-cr-jump-teach" style="padding:2px 8px;font-size:11.5px">🎓 Mở bài giảng gốc →</button>
                  </div>` : ''}
              </div>
            </div>

            <div class="teach-editor-toolbar exam-cr-toolbar">
              <div class="teach-lang-group" role="group" aria-label="Ngôn ngữ lập trình">
                <button type="button" class="teach-lang-btn ${examCodeLang === 'cpp' ? 'active' : ''}" data-exam-lang="cpp">C++ (CO2003)</button>
                <button type="button" class="teach-lang-btn ${examCodeLang === 'js' ? 'active' : ''}" data-exam-lang="js">JavaScript</button>
              </div>
              <div class="teach-editor-actions">
                <button type="button" class="btn btn-sm" id="exam-cr-reset" title="Khôi phục khung hàm mẫu">↺ Reset mẫu</button>
                <button type="button" class="btn btn-sm" id="exam-cr-load-sol" title="Nạp lời giải chuẩn vào khung code để chạy thử">📥 Nạp lời giải chuẩn</button>
                <button type="button" class="btn btn-sm btn-emerald" id="exam-cr-run" title="Chạy và chấm tự động toàn bộ testcase (Ctrl/⌘ + Enter)">▶ Run &amp; Check</button>
              </div>
            </div>

            <div class="exam-cr-editor-wrap">
              <div class="teach-editor-subbar">
                <span id="exam-cr-filename">${esc(activeTask.fnName)}.${examCodeLang === 'cpp' ? 'cpp' : 'js'}</span>
                <span>Tab / Shift+Tab: thụt lề · Ctrl/⌘+/: comment · Ctrl/⌘+Enter: Run</span>
              </div>
              <textarea id="exam-code-editor" class="teach-code-textarea exam-cr-textarea" spellcheck="false" autocomplete="off" autocapitalize="off">${esc(codeVal)}</textarea>
            </div>

            <div class="exam-cr-results" id="exam-cr-results-wrap">
              ${renderExamRunResultHTML(activeTask, lastRes, allSubPassed)}
            </div>

            <div class="exam-cr-actions">
              <button type="button" class="btn btn-primary btn-sm" id="exam-reveal-btn">${isRevealed ? '✓ Đang hiện lời giải &amp; phân tích' : '👁 Xem Đáp án &amp; Lời giải chi tiết'}</button>
              <button type="button" class="btn btn-emerald btn-sm ${userAns === 'correct' ? 'active' : ''}" id="exam-self-ok">✓ Tôi làm đúng</button>
              <button type="button" class="btn btn-rose btn-sm ${userAns === 'wrong' ? 'active' : ''}" id="exam-self-no">✗ Cần ôn lại</button>
            </div>
            ${isRevealed && q.shortAnswer ? `<div class="callout callout-emerald mt-2"><strong>Đáp án chuẩn:</strong> <span class="mono">${esc(q.shortAnswer)}</span></div>` : ''}
          </div>`;
      } else {
        const savedShortVal = examShortDrafts[q.id] || '';
        const savedGrade = examShortGrades[q.id] || null;
        const activeModelShort = GT ? GT.getSavedModel() : 'gemini-3.5-flash-lite';
        const shortModels = (GT && typeof GT.getModelList === 'function') ? GT.getModelList() : [activeModelShort];
        const shortModelOptions = shortModels.map(id => `<option value="${esc(id)}"${id === activeModelShort ? ' selected' : ''}>${esc(id)}</option>`).join('');
        interactionHtml = `
          <div class="exam-selfcheck-box mt-3">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div class="fw-700 text-sm">${qt === 'coding' ? '💻 Khu vực phác thảo ý tưởng / Code C++ của bạn:' : '✍️ Nhập đáp án của bạn — Chấm nhanh Offline hoặc ✨ Chấm bằng Gemini:'}</div>
              ${qt === 'short' ? `<select id="exam-short-model-select" class="ai-drawer-model-select" style="flex:0 1 auto;max-width:210px" title="Đổi model Gemini để chấm bài (đồng bộ toàn hệ thống)" aria-label="Chọn model Gemini chấm bài">${shortModelOptions}</select>` : ''}
            </div>
            ${qt === 'coding'
              ? `<textarea id="exam-short-input" class="code-editor w-full mb-2" style="min-height:96px" placeholder="// Phác thảo hàm C++ hoặc ghi chú độ phức tạp trước khi xem lời giải chuẩn...">${esc(savedShortVal)}</textarea>`
              : `<input type="text" id="exam-short-input" class="w-full mono mb-2" value="${esc(savedShortVal)}" placeholder="Nhập đáp án ngắn của bạn (VD: 105, 411, 232, O(n log n), 57,55,13,59...) — Enter để chấm nhanh">`}
            <div class="flex flex-wrap items-center gap-2">
              ${qt === 'short' ? `
                <button type="button" class="btn btn-emerald btn-sm" id="exam-short-check-btn" title="Tự kiểm tra nhanh offline và đánh giá đúng/sai (Enter)">⚡ Chấm nhanh (Offline)</button>
                <button type="button" class="btn btn-primary btn-sm" id="exam-short-gemini-btn" title="Gửi câu trả lời cho Gemini AI chấm linh hoạt và nhận xét chi tiết">✨ Chấm bằng Gemini</button>
              ` : ''}
              <button type="button" class="btn ${qt === 'short' ? '' : 'btn-primary'} btn-sm" id="exam-reveal-btn">${isRevealed ? '✓ Đang hiện lời giải chuẩn' : '👁 Xem Đáp án & Lời giải chi tiết'}</button>
              <button type="button" class="btn btn-emerald btn-sm ${userAns === 'correct' ? 'active' : ''}" id="exam-self-ok">✓ Tôi làm đúng</button>
              <button type="button" class="btn btn-rose btn-sm ${userAns === 'wrong' ? 'active' : ''}" id="exam-self-no">✗ Cần ôn lại</button>
            </div>
            <div id="exam-short-grade-wrap">${qt === 'short' ? renderShortGradeBannerHTML(savedGrade) : ''}</div>
            ${isRevealed && q.shortAnswer ? `<div class="callout callout-emerald mt-2"><strong>Đáp án chuẩn:</strong> <span class="mono">${esc(q.shortAnswer)}</span></div>` : ''}
          </div>`;
      }

      const titleVis = isTitleVisible(q.id);
      const flagEntry = EF ? EF.get(q.id) : null;
      const isFlagged = !!flagEntry;
      cardEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="badge badge-amber" id="exam-q-source-badge">${esc(getSafeSourceLabel(q, titleVis))}</span>
            ${q.lo ? `<span class="badge badge-cyan">${esc(q.lo)}</span>` : ''}
            <span class="badge badge-violet">${esc(q.topic)}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="btn btn-sm exam-flag-btn ${isFlagged ? 'is-flagged' : ''}" id="exam-flag-btn" title="${isFlagged ? 'Gỡ khỏi Kho lưu trữ câu cần lưu ý' : 'Đánh dấu và lưu vào Kho lưu trữ câu cần lưu ý'}">${isFlagged ? '🚩 Đã lưu (Lưu trữ)' : '⚐ Đánh dấu lưu ý'}</button>
            <span class="text-sm text-muted">Câu ${idx + 1} / ${items.length}</span>
          </div>
        </div>
        ${isFlagged ? `<div class="exam-flag-note-wrap" style="margin-bottom:8px"><input type="text" class="exam-flag-note-input" id="exam-flag-note-input" value="${esc(flagEntry.note || '')}" placeholder="📝 Ghi chú lưu ý cho câu này (tự lưu vào Kho lưu trữ)..."></div>` : ''}
        <div class="exam-title-toggle-wrap">
          <button type="button" class="exam-title-toggle ${titleVis ? 'is-open' : ''}" id="exam-title-toggle-btn" aria-expanded="${titleVis ? 'true' : 'false'}" aria-controls="exam-title-panel">
            <span class="exam-title-caret" aria-hidden="true">${titleVis ? '▾' : '▸'}</span>
            <span>${titleVis ? '🙈 Ẩn tựa đề câu hỏi' : '👁 Hiện tựa đề câu hỏi (đang ẩn để tránh lộ gợi ý)'}</span>
          </button>
          <h3 class="exam-title-revealed ${titleVis ? 'is-open' : ''}" id="exam-title-panel" ${titleVis ? '' : 'hidden'}>${esc(q.title)}</h3>
        </div>
        <div class="exam-prompt">${fmtMd(q.prompt)}</div>
        ${interactionHtml}
        ${isRevealed ? `
          <div class="callout callout-emerald mt-3">
            <div class="fw-700 mb-1">💡 Giải thích &amp; Lời giải chi tiết:</div>
            <div>${fmtMd(q.explanation || '')}</div>
          </div>` : ''}
        <div class="flex flex-wrap items-center justify-between gap-2 mt-3" style="padding-top:10px;border-top:1px solid var(--border)">
          <div class="flex gap-2">
            <button class="btn btn-sm" id="exam-prev-q" ${idx <= 0 ? 'disabled' : ''}>◀ Câu trước</button>
            <button class="btn btn-sm" id="exam-next-q" ${idx >= items.length - 1 ? 'disabled' : ''}>Câu sau ▶</button>
          </div>
          <div class="flex flex-wrap gap-2">
            ${qt === 'mcq' && !isRevealed ? `<button class="btn btn-sm" id="exam-peek-btn">👁 Xem gợi ý / giải thích</button>` : ''}
            <button class="btn btn-sm btn-primary" id="exam-ask-ai-btn">✨ Hỏi Gemini câu này</button>
          </div>
        </div>
      `;

      // Wire flag & archive note button in Tab 2
      $('exam-flag-btn')?.addEventListener('click', () => {
        if (!EF) return;
        const prevListScroll = listEl.scrollTop;
        EF.toggle(q, 'quiz');
        syncFlaggedFilterPill();
        renderList();
        listEl.scrollTop = prevListScroll;
        renderQuestion();
      });
      $('exam-flag-note-input')?.addEventListener('input', (e) => {
        if (!EF) return;
        EF.setNote(q.id, e.target.value);
      });

      // Wire per-question title toggle in-place (preserves inputs, code draft & simulator step!)
      $('exam-title-toggle-btn')?.addEventListener('click', () => {
        const nowVis = !isTitleVisible(q.id);
        if (nowVis) revealedTitleIds.add(q.id);
        else {
          revealedTitleIds.delete(q.id);
          if (showAllTitles) {
            showAllTitles = false;
            try { localStorage.setItem(SHOW_TITLES_KEY, '0'); } catch (_) {}
            syncToggleAllTitlesBtn();
          }
        }
        const btn = $('exam-title-toggle-btn');
        const panel = $('exam-title-panel');
        const srcBadge = $('exam-q-source-badge');
        if (btn) {
          btn.classList.toggle('is-open', nowVis);
          btn.setAttribute('aria-expanded', nowVis ? 'true' : 'false');
          btn.innerHTML = `<span class="exam-title-caret" aria-hidden="true">${nowVis ? '▾' : '▸'}</span><span>${nowVis ? '🙈 Ẩn tựa đề câu hỏi' : '👁 Hiện tựa đề câu hỏi (đang ẩn để tránh lộ gợi ý)'}</span>`;
        }
        if (panel) {
          panel.classList.toggle('is-open', nowVis);
          if (nowVis) panel.removeAttribute('hidden');
          else panel.setAttribute('hidden', '');
        }
        if (srcBadge) srcBadge.textContent = getSafeSourceLabel(q, nowVis);
        const vizTitleEl = $('exam-viz-title');
        if (vizTitleEl) vizTitleEl.textContent = getVizTitleForQuestion(q, idx);
        // Update matching row in list without resetting list scroll
        listEl.querySelectorAll('[data-qid]').forEach((rowBtn, rIdx) => {
          const item = items[rIdx];
          if (!item) return;
          const lbl = rowBtn.querySelector('.exam-list-label');
          if (lbl) {
            const v = isTitleVisible(item.id);
            lbl.textContent = getListTitleLabel(item, rIdx);
            lbl.classList.toggle('is-masked', !v);
          }
        });
      });

      // Wire events
      cardEl.querySelectorAll('[data-choice-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          appBridge.examAnswers[q.id] = Number(btn.dataset.choiceIdx);
          revealedSet.add(q.id);
          updateScore();
          renderList();
          renderQuestion();
          appBridge.notifyExamAnswers();
        });
      });

      $('exam-reveal-btn')?.addEventListener('click', () => {
        revealedSet.add(q.id);
        renderQuestion();
      });
      $('exam-peek-btn')?.addEventListener('click', () => {
        revealedSet.add(q.id);
        renderQuestion();
      });
      $('exam-self-ok')?.addEventListener('click', () => {
        appBridge.examAnswers[q.id] = 'correct';
        revealedSet.add(q.id);
        updateScore();
        renderList();
        renderQuestion();
        appBridge.notifyExamAnswers();
      });
      $('exam-self-no')?.addEventListener('click', () => {
        appBridge.examAnswers[q.id] = 'wrong';
        revealedSet.add(q.id);
        updateScore();
        renderList();
        renderQuestion();
        appBridge.notifyExamAnswers();
      });

      // Wire Short-Answer draft persistence + Offline Auto-Check + Gemini AI Grading
      if (qt === 'short') {
        const shortIn = $('exam-short-input');
        const gradeWrap = $('exam-short-grade-wrap');
        const gemBtn = $('exam-short-gemini-btn');
        const offBtn = $('exam-short-check-btn');

        const applyShortGrade = (grade) => {
          if (grade.mode === 'gemini' && grade.switchedFrom && grade.model && GT) {
            GT.saveModel(grade.model);
            appBridge.notifyKeyChanged();
          }
          examShortGrades[q.id] = grade;
          saveShortGrades(examShortGrades);
          if (grade.verdict === 'correct' || grade.verdict === 'wrong') {
            appBridge.examAnswers[q.id] = grade.verdict;
            revealedSet.add(q.id);
            updateScore();
            renderList();
            renderQuestion();
            appBridge.notifyExamAnswers();
            return;
          }
          if (grade.verdict === 'partial') {
            revealedSet.add(q.id);
          }
          if (gradeWrap) gradeWrap.innerHTML = renderShortGradeBannerHTML(grade);
          appBridge.notifyContext();
        };

        const runOfflineShortCheck = () => {
          const val = shortIn ? shortIn.value : '';
          examShortDrafts[q.id] = val;
          saveShortDrafts(examShortDrafts);
          if (!GT || typeof GT.gradeShortAnswerLocally !== 'function') return;
          const res = GT.gradeShortAnswerLocally(val, q.shortAnswer || '');
          applyShortGrade(res);
        };

        const runGeminiShortCheck = async () => {
          const val = shortIn ? shortIn.value : '';
          examShortDrafts[q.id] = val;
          saveShortDrafts(examShortDrafts);
          if (!val.trim()) {
            if (gradeWrap) gradeWrap.innerHTML = renderShortGradeBannerHTML({ verdict: 'empty', mode: 'offline', score: '0/10', feedback: 'Hãy nhập đáp án của bạn vào ô trên trước khi bấm **✨ Chấm bằng Gemini**!' });
            return;
          }
          if (!GT || typeof GT.gradeShortAnswerWithGemini !== 'function') return;
          if (gemBtn) gemBtn.disabled = true;
          if (offBtn) offBtn.disabled = true;
          if (gradeWrap) gradeWrap.innerHTML = renderShortGradeBannerHTML({ verdict: 'loading', mode: 'gemini', feedback: `Đang gửi bài làm cho **${GT.getSavedModel()}** chấm điểm...` });
          try {
            const res = await GT.gradeShortAnswerWithGemini({
              apiKey: GT.getSavedKey(),
              model: GT.getSavedModel(),
              question: q,
              userAnswer: val,
              onStatus: (st) => {
                if (gradeWrap) gradeWrap.innerHTML = renderShortGradeBannerHTML({ verdict: 'loading', mode: 'gemini', feedback: st });
              }
            });
            applyShortGrade(res);
          } catch (err) {
            if (gradeWrap) {
              gradeWrap.innerHTML = renderShortGradeBannerHTML({
                verdict: 'wrong',
                mode: 'gemini',
                score: '',
                feedback: `⚠️ Lỗi gọi Gemini API: ${err.message}. Bạn có thể thử đổi model ở nút **✨ Gemini** hoặc bấm **⚡ Chấm nhanh (Offline)**!`
              });
            }
          } finally {
            if (gemBtn) gemBtn.disabled = false;
            if (offBtn) offBtn.disabled = false;
          }
        };

        shortIn?.addEventListener('input', () => {
          examShortDrafts[q.id] = shortIn.value;
          saveShortDrafts(examShortDrafts);
        });
        shortIn?.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            if (e.ctrlKey || e.metaKey) runGeminiShortCheck();
            else runOfflineShortCheck();
          }
        });
        $('exam-short-model-select')?.addEventListener('change', (e) => {
          if (!GT) return;
          GT.saveModel(e.target.value);
          appBridge.notifyKeyChanged();
        });
        offBtn?.addEventListener('click', runOfflineShortCheck);
        gemBtn?.addEventListener('click', runGeminiShortCheck);
      }

      // Upgrade coding sketch textarea (without testcase runner) into C++ IDE
      if (qt === 'coding' && !activeTask) {
        const sketchEl = $('exam-short-input');
        if (sketchEl && sketchEl.tagName === 'TEXTAREA') {
          sketchEl.addEventListener('input', () => {
            examShortDrafts[q.id] = sketchEl.value;
            saveShortDrafts(examShortDrafts);
          });
          if (window.DSACodeIDE) {
            window.DSACodeIDE.attach(sketchEl, { lang: 'cpp', resizable: true, compact: true });
          }
        }
      }

      // Wire Tab-2 Exam Code Runner events (if coding question has automated testcases)
      if (qt === 'coding' && activeTask) {
        const editorEl = $('exam-code-editor');
        const resultsWrap = $('exam-cr-results-wrap');
        const draftKey = `${activeTask.id}::${examCodeLang}`;

        const syncDraftBoth = (val) => {
          examCodeDrafts[draftKey] = val;
          saveExamDrafts(examCodeDrafts);
          if (window.DSAExamCodingTests && typeof window.DSAExamCodingTests.syncDraftFromExam === 'function') {
            window.DSAExamCodingTests.syncDraftFromExam(activeTask.id, examCodeLang, val);
          }
        };

        const runCheckNow = () => {
          if (!editorEl || !window.DSACodeRunner) return;
          const code = editorEl.value;
          syncDraftBoth(code);

          const res = window.DSACodeRunner.runCodeTests(activeTask, code, examCodeLang);
          lastRunByTaskId[activeTask.id] = res;

          let newlyAutoGraded = false;
          if (res.ok) {
            if (!examCodePassed.has(activeTask.id)) {
              examCodePassed.add(activeTask.id);
              saveExamPassedSet(examCodePassed);
            }
            if (window.DSAExamCodingTests && typeof window.DSAExamCodingTests.syncPassFromExam === 'function') {
              window.DSAExamCodingTests.syncPassFromExam(activeTask.id);
            }
            const allNowPassed = examTasks.every(t => examCodePassed.has(t.id));
            if (allNowPassed && appBridge.examAnswers[q.id] !== 'correct') {
              appBridge.examAnswers[q.id] = 'correct';
              revealedSet.add(q.id);
              newlyAutoGraded = true;
            }
          }

          const passedNow = examTasks.filter(t => examCodePassed.has(t.id)).length;
          const allNow = passedNow === examTasks.length;

          if (newlyAutoGraded) {
            updateScore();
            renderList();
            renderQuestion();
            appBridge.notifyExamAnswers();
            appBridge.notifyProgressChanged();
            return;
          }

          if (resultsWrap) {
            resultsWrap.innerHTML = renderExamRunResultHTML(activeTask, res, allNow);
          }
          const progBadge = $('exam-cr-progress-badge');
          if (progBadge) {
            progBadge.textContent = `${passedNow}/${examTasks.length} hàm PASS`;
            progBadge.className = `badge ${allNow ? 'badge-emerald' : 'badge-cyan'}`;
          }
          if (res.ok) {
            cardEl.querySelectorAll('[data-exam-subidx]').forEach(btn => {
              const ti = Number(btn.dataset.examSubidx);
              if (ti === activeTaskIdx && !btn.classList.contains('solved')) {
                btn.classList.add('solved');
                if (!btn.querySelector('.teach-ex-check')) {
                  btn.insertAdjacentHTML('afterbegin', '<span class="teach-ex-check">✓</span>');
                }
              }
            });
            renderList();
            appBridge.notifyProgressChanged();
          }
          appBridge.notifyContext();
        };

        cardEl.querySelectorAll('[data-exam-subidx]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (editorEl) {
              examCodeDrafts[draftKey] = editorEl.value;
              saveExamDrafts(examCodeDrafts);
            }
            activeSubTaskByQid[q.id] = Number(btn.dataset.examSubidx);
            renderQuestion();
          });
        });

        cardEl.querySelectorAll('[data-exam-lang]').forEach(btn => {
          btn.addEventListener('click', () => {
            const nextLang = btn.dataset.examLang;
            if (nextLang === examCodeLang) return;
            if (editorEl) {
              examCodeDrafts[draftKey] = editorEl.value;
              saveExamDrafts(examCodeDrafts);
            }
            examCodeLang = nextLang;
            delete lastRunByTaskId[activeTask.id];
            renderQuestion();
          });
        });

        if (editorEl && window.DSACodeIDE) {
          window.DSACodeIDE.attach(editorEl, {
            lang: examCodeLang,
            resizable: true,
            onRun: runCheckNow
          });
        }
        editorEl?.addEventListener('input', () => {
          syncDraftBoth(editorEl.value);
        });

        if (!window.DSACodeIDE) {
          editorEl?.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              runCheckNow();
              return;
            }
            if (e.key === 'Tab') {
              e.preventDefault();
              const start = editorEl.selectionStart;
              const end = editorEl.selectionEnd;
              editorEl.value = editorEl.value.slice(0, start) + '  ' + editorEl.value.slice(end);
              editorEl.selectionStart = editorEl.selectionEnd = start + 2;
              syncDraftBoth(editorEl.value);
            }
          });
        }

        $('exam-cr-jump-teach')?.addEventListener('click', () => {
          if (editorEl) syncDraftBoth(editorEl.value);
          const link = window.DSAExamCodingTests && window.DSAExamCodingTests.getLinkByExamTaskId
            ? window.DSAExamCodingTests.getLinkByExamTaskId(activeTask.id)
            : null;
          if (link && appBridge.openTeachingStudio) {
            appBridge.openTeachingStudio(link.moduleId, 0, 'code', link.teachId);
          }
        });

        $('exam-cr-reset')?.addEventListener('click', () => {
          const starter = examCodeLang === 'cpp' ? activeTask.starterCpp : activeTask.starterJs;
          if (editorEl) {
            editorEl.value = starter;
            if (window.DSACodeIDE) window.DSACodeIDE.refresh(editorEl);
          }
          syncDraftBoth(starter);
          delete lastRunByTaskId[activeTask.id];
          if (resultsWrap) resultsWrap.innerHTML = renderExamRunResultHTML(activeTask, null, examTasks.every(t => examCodePassed.has(t.id)));
          appBridge.notifyContext();
        });

        $('exam-cr-load-sol')?.addEventListener('click', () => {
          const sol = examCodeLang === 'cpp' ? activeTask.solutionCpp : activeTask.solutionJs;
          if (editorEl) {
            editorEl.value = sol;
            if (window.DSACodeIDE) window.DSACodeIDE.refresh(editorEl);
          }
          syncDraftBoth(sol);
          delete lastRunByTaskId[activeTask.id];
          if (resultsWrap) resultsWrap.innerHTML = renderExamRunResultHTML(activeTask, null, examTasks.every(t => examCodePassed.has(t.id)));
          appBridge.notifyContext();
        });

        $('exam-cr-run')?.addEventListener('click', runCheckNow);
      }

      $('exam-prev-q')?.addEventListener('click', () => {
        if (idx > 0) { activeQId = items[idx - 1].id; renderList(); renderQuestion(); }
      });
      $('exam-next-q')?.addEventListener('click', () => {
        if (idx < items.length - 1) { activeQId = items[idx + 1].id; renderList(); renderQuestion(); }
      });
      $('exam-ask-ai-btn')?.addEventListener('click', () => {
        if (appBridge.openAiDrawerWithPrompt) {
          appBridge.openAiDrawerWithPrompt(`Hãy giải thích thật dễ hiểu câu "${q.title}" (${q.source}) và chỉ ra bẫy thường gặp trong đề thi CO2003!`);
        }
      });

      // Auto-sync Side Visualizer! (Mask title when hidden so it doesn't spoil the question!)
      if (q.simConfig) {
        examViz.loadConfig({ ...q.simConfig, title: getVizTitleForQuestion(q, idx) });
      }
      appBridge.notifyContext();
    }

    toggleAllTitlesBtn?.addEventListener('click', () => {
      showAllTitles = !showAllTitles;
      if (!showAllTitles) revealedTitleIds.clear();
      try { localStorage.setItem(SHOW_TITLES_KEY, showAllTitles ? '1' : '0'); } catch (_) {}
      syncToggleAllTitlesBtn();
      const prevListScroll = listEl.scrollTop;
      renderList();
      listEl.scrollTop = prevListScroll;
      // Update current question title toggle, source badge & viz title in-place without losing drafts!
      const items = getFiltered();
      const idx = items.findIndex(x => x.id === activeQId);
      const q = items[idx];
      if (!q) return;
      const nowVis = isTitleVisible(q.id);
      const btn = $('exam-title-toggle-btn');
      const panel = $('exam-title-panel');
      const srcBadge = $('exam-q-source-badge');
      const vizTitleEl = $('exam-viz-title');
      if (btn) {
        btn.classList.toggle('is-open', nowVis);
        btn.setAttribute('aria-expanded', nowVis ? 'true' : 'false');
        btn.innerHTML = `<span class="exam-title-caret" aria-hidden="true">${nowVis ? '▾' : '▸'}</span><span>${nowVis ? '🙈 Ẩn tựa đề câu hỏi' : '👁 Hiện tựa đề câu hỏi (đang ẩn để tránh lộ gợi ý)'}</span>`;
      }
      if (panel) {
        panel.classList.toggle('is-open', nowVis);
        if (nowVis) panel.removeAttribute('hidden');
        else panel.setAttribute('hidden', '');
      }
      if (srcBadge) srcBadge.textContent = getSafeSourceLabel(q, nowVis);
      if (vizTitleEl) vizTitleEl.textContent = getVizTitleForQuestion(q, idx);
    });

    if (EF && typeof EF.onChanged === 'function') {
      EF.onChanged(() => {
        syncFlaggedFilterPill();
        if (activeTopic === '__flagged__') {
          const prevScroll = listEl.scrollTop;
          renderList();
          listEl.scrollTop = prevScroll;
        } else {
          listEl.querySelectorAll('[data-qid]').forEach(rowBtn => {
            const rid = rowBtn.dataset.qid;
            const has = EF.has(rid);
            const oldFlag = rowBtn.querySelector('.exam-list-flag');
            if (has && !oldFlag) {
              const span = document.createElement('span');
              span.className = 'exam-list-flag';
              span.title = 'Đã đánh dấu lưu ý (Lưu trữ)';
              span.textContent = '🚩';
              const lbl = rowBtn.querySelector('.exam-list-label');
              if (lbl && lbl.nextSibling) rowBtn.insertBefore(span, lbl.nextSibling);
              else rowBtn.appendChild(span);
            } else if (!has && oldFlag) {
              oldFlag.remove();
            }
          });
        }
        // Keep active question card's flag button & note box in sync after Archive changes
        const fBtn = $('exam-flag-btn');
        if (fBtn && activeQId) {
          const activeFlag = EF.get(activeQId);
          const nowFlag = !!activeFlag;
          fBtn.classList.toggle('is-flagged', nowFlag);
          fBtn.textContent = nowFlag ? '🚩 Đã lưu (Lưu trữ)' : '⚐ Đánh dấu lưu ý';
          fBtn.title = nowFlag ? 'Gỡ khỏi Kho lưu trữ câu cần lưu ý' : 'Đánh dấu và lưu vào Kho lưu trữ câu cần lưu ý';
          const noteWrap = $('exam-flag-note-input')?.parentElement;
          if (!nowFlag && noteWrap) noteWrap.remove();
          else if (nowFlag && noteWrap && document.activeElement !== $('exam-flag-note-input')) {
            $('exam-flag-note-input').value = activeFlag.note || '';
          }
        }
      });
    }

    setSel?.addEventListener('change', () => { activeSet = setSel.value; renderList(); renderQuestion(); });
    qtypeSel?.addEventListener('change', () => { activeQType = qtypeSel.value; renderList(); renderQuestion(); });
    searchIn?.addEventListener('input', () => { searchQuery = searchIn.value || ''; renderList(); renderQuestion(); });
    document.querySelectorAll('[data-exam-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.examFilter;
        document.querySelectorAll('[data-exam-filter]').forEach(b => b.classList.toggle('active', b.dataset.examFilter === activeTopic));
        renderList();
        renderQuestion();
      });
    });
    $('exam-reset-btn')?.addEventListener('click', () => {
      appBridge.examAnswers = {};
      revealedSet.clear();
      examCodePassed = new Set();
      saveExamPassedSet(examCodePassed);
      examShortGrades = {};
      saveShortGrades(examShortGrades);
      Object.keys(lastRunByTaskId).forEach(k => delete lastRunByTaskId[k]);
      updateScore();
      renderList();
      renderQuestion();
      appBridge.notifyExamAnswers();
      appBridge.notifyProgressChanged();
    });

    appBridge.openExamQuestion = (qid) => {
      if (!EB.QUESTIONS.some(x => x.id === qid)) return;
      activeSet = 'all';
      activeTopic = 'all';
      activeQType = 'all';
      searchQuery = '';
      if (setSel) setSel.value = 'all';
      if (qtypeSel) qtypeSel.value = 'all';
      if (searchIn) searchIn.value = '';
      document.querySelectorAll('[data-exam-filter]').forEach(b => b.classList.toggle('active', b.dataset.examFilter === 'all'));
      activeQId = qid;
      if (appBridge.switchMainTab) appBridge.switchMainTab('exam');
      renderList();
      renderQuestion();
    };

    appBridge.openExamTopic = (topic) => {
      activeSet = 'all';
      activeQType = 'all';
      searchQuery = '';
      activeTopic = topic || 'all';
      if (setSel) setSel.value = 'all';
      if (qtypeSel) qtypeSel.value = 'all';
      if (searchIn) searchIn.value = '';
      document.querySelectorAll('[data-exam-filter]').forEach(b => b.classList.toggle('active', b.dataset.examFilter === activeTopic));
      if (appBridge.switchMainTab) appBridge.switchMainTab('exam');
      renderList();
      renderQuestion();
    };

    appBridge.providers['exam'] = () => {
      const q = EB.QUESTIONS.find(x => x.id === activeQId);
      let codeSummary = '';
      if (q && q.qtype === 'coding') {
        const tasks = getExamTasks(q.id);
        const tIdx = tasks.length ? Math.min(activeSubTaskByQid[q.id] || 0, tasks.length - 1) : 0;
        const activeT = tasks[tIdx];
        if (activeT) {
          const dk = `${activeT.id}::${examCodeLang}`;
          const curCode = examCodeDrafts[dk] || (examCodeLang === 'cpp' ? activeT.starterCpp : activeT.starterJs);
          const lr = lastRunByTaskId[activeT.id];
          const resStr = lr
            ? (lr.compileError ? `Compile Error: ${lr.compileError}` : `Run & Check: ${lr.passed}/${lr.total} PASS`)
            : 'Chưa chạy Run & Check';
          codeSummary = `\nHàm đang code (${examCodeLang.toUpperCase()}): ${activeT.label} [${resStr}]\nCode hiện tại của sinh viên:\n\`\`\`${examCodeLang}\n${curCode}\n\`\`\``;
        }
      }
      return {
        badge: q ? `Đề thi: ${q.title.slice(0, 42)}` : 'Tab 2: Ngân hàng Đề thi',
        summary: q
          ? `Tab 2 — Đang làm câu: ${q.title} (${q.source})\nĐề bài: ${q.prompt}${codeSummary}\nMô phỏng bên phải: ${examViz.getContextSummary()}`
          : 'Tab 2 — Ngân hàng Đề thi CO2003.'
      };
    };

    appBridge.onSharedCodeSync.push((source) => {
      examCodeDrafts = loadExamDrafts();
      examCodePassed = loadExamPassedSet();
      if (source === 'teach') {
        updateScore();
        renderList();
        renderQuestion();
        appBridge.notifyExamAnswers();
      }
    });

    appBridge.onProgressReset.push(() => {
      revealedSet.clear();
      examCodePassed = new Set();
      examShortGrades = {};
      saveShortGrades(examShortGrades);
      Object.keys(lastRunByTaskId).forEach(k => delete lastRunByTaskId[k]);
      updateScore();
      renderList();
      renderQuestion();
    });

    appBridge.onKeyChanged.push(() => {
      const sel = $('exam-short-model-select');
      if (sel && GT) {
        const cur = GT.getSavedModel();
        const models = (typeof GT.getModelList === 'function') ? GT.getModelList() : [cur];
        sel.innerHTML = models.map(id => `<option value="${esc(id)}">${esc(id)}</option>`).join('');
        if (![...sel.options].some(o => o.value === cur)) {
          const opt = document.createElement('option');
          opt.value = cur;
          opt.textContent = cur;
          sel.appendChild(opt);
        }
        sel.value = cur;
      }
    });

    updateScore();
    renderList();
    renderQuestion();
  }

  /* ========================================================================
     TAB 3: GEMINI AI TUTOR + LIVE VISUALIZER (#tab-gemini)
     ======================================================================== */
  function initGeminiTab() {
    if (!GT) return;
    const keyIn = $('gemini-api-key');
    const modelSel = $('gemini-model-select');
    const statusEl = $('gemini-status-msg');
    const msgsEl = $('ai-chat-messages');
    const inputEl = $('ai-user-input');
    const sendBtn = $('ai-send-btn');
    const ctxLabel = $('ai-tab3-ctx-label');
    if (!msgsEl || !inputEl) return;

    const aiViz = createSideVisualizer('ai');
    appBridge.tab3SideViz = aiViz;

    if (keyIn) keyIn.value = GT.getSavedKey();
    function syncModelSelectOptions(selEl) {
      if (!selEl) return;
      const savedModel = GT.getSavedModel();
      const models = (typeof GT.getModelList === 'function') ? GT.getModelList() : [savedModel];
      selEl.innerHTML = models.map(id => {
        const lbl = id === 'gemini-3.5-flash-lite' ? `${id} (Khuyên dùng)` : id;
        return `<option value="${esc(id)}">${esc(lbl)}</option>`;
      }).join('');
      if (![...selEl.options].some(o => o.value === savedModel)) {
        const opt = document.createElement('option');
        opt.value = savedModel;
        opt.textContent = savedModel;
        selEl.appendChild(opt);
      }
      selEl.value = savedModel;
    }
    syncModelSelectOptions(modelSel);

    let chatHistory = GT.loadChatHistory('tab3');
    let isBusy = false;

    function setStatus(msg, color) {
      if (!statusEl) return;
      statusEl.innerHTML = msg;
      if (color) statusEl.style.color = color;
    }

    function updateTab3ContextBar() {
      if (!ctxLabel) return;
      const info = aiViz.getContextInfo();
      const drawers = appBridge.getOpenDrawersContext();
      const extra = drawers.badges.length ? ` + ${drawers.badges.join(' + ')}` : '';
      ctxLabel.textContent = `📍 Đồng bộ: ${info.title || info.mode.toUpperCase()}${extra}`;
    }

    function appendMessage(role, text, action = null, autoLoadViz = true, studyLinks = null, switchMeta = null) {
      const wrap = document.createElement('div');
      wrap.className = `chat-msg ${role}`;
      const meta = document.createElement('div');
      meta.className = 'chat-meta';
      meta.innerHTML = role === 'user'
        ? `<span class="chat-sender">Bạn</span><span class="chat-avatar" aria-hidden="true">👤</span>`
        : `<span class="chat-avatar" aria-hidden="true">✦</span><span class="chat-sender">Gemini AI</span>`;
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      const switchHtml = (role === 'ai' && switchMeta && switchMeta.switchedFrom && switchMeta.usedModel)
        ? `<div class="ai-switch-notice">⚡ Model <code>${esc(switchMeta.switchedFrom)}</code> đang quá tải — hệ thống đã tự động chuyển sang <code>${esc(switchMeta.usedModel)}</code> và cập nhật lựa chọn mặc định.</div>`
        : '';
      bubble.innerHTML = role === 'user' ? esc(text).replace(/\n/g, '<br>') : (switchHtml + fmtMd(text));

      if (action && role === 'ai') {
        const actBtn = document.createElement('button');
        actBtn.type = 'button';
        actBtn.className = 'btn btn-sm btn-emerald mt-2';
        actBtn.textContent = `🔬 Nạp mô phỏng: ${action.title || action.mode}`;
        actBtn.addEventListener('click', () => aiViz.loadConfig(action));
        bubble.appendChild(actBtn);
        if (autoLoadViz) aiViz.loadConfig(action);
      }

      if (role === 'ai' && studyLinks && studyLinks.length) {
        const slEl = appBridge.buildStudyLinksElement(studyLinks);
        if (slEl) bubble.appendChild(slEl);
      }

      wrap.appendChild(meta);
      wrap.appendChild(bubble);
      msgsEl.appendChild(wrap);
      msgsEl.scrollTop = msgsEl.scrollHeight;
      return bubble;
    }

    function renderInitialChat() {
      msgsEl.innerHTML = '';
      if (chatHistory.length === 0) {
        appendMessage(
          'ai',
          'Chào bạn! Mình là **Gia sư Gemini AI môn Cấu trúc Dữ liệu & Giải thuật (HCMUT CO2003)**.\n\nBạn có thể hỏi bất kỳ phần nào từ **Big-O, Stack/Queue, Sorting, Searching, Hash Table, BST, AVL, Splay, B-Tree, Heap, Đồ thị đến Code C++ tự luận**! Mỗi khi mình giải thích hoặc ra Quiz, cửa sổ mô phỏng bên phải sẽ **tự động cập nhật**.\n\n*(Mẹo: Dán Gemini API Key miễn phí ở thanh trên, hoặc bấm các nút gợi ý bên trên để thử ngay ở Chế độ Demo!)*',
          null,
          false,
          GT.inferStudyLinks('avl', '', '')
        );
      } else {
        chatHistory.forEach(m => {
          const sw = (m.switchedFrom && m.usedModel) ? { switchedFrom: m.switchedFrom, usedModel: m.usedModel } : null;
          appendMessage(m.role, m.text, m.action || null, false, m.studyLinks || null, sw);
        });
      }
    }

    async function send(text) {
      const msg = (text ?? inputEl.value).trim();
      if (!msg || isBusy) return;
      isBusy = true;
      inputEl.value = '';
      if (sendBtn) sendBtn.disabled = true;

      appendMessage('user', msg);
      const typing = appendMessage('ai', '⏳ Đang phân tích & đồng bộ mô phỏng DSA...');
      const simContext = appBridge.getActiveContext().summary;
      const apiKey = GT.getSavedKey();
      const model = modelSel ? modelSel.value : GT.getSavedModel();

      try {
        let reply;
        if (!apiKey) {
          await new Promise(r => setTimeout(r, 240));
          reply = GT.getDemoResponse(msg, simContext);
        } else {
          reply = await GT.callGemini({
            apiKey,
            model,
            history: chatHistory.slice(-12),
            userMessage: msg,
            simContext,
            onStatus: (st) => { typing.innerHTML = fmtMd(st); }
          });
          if (reply.switchedFrom && reply.usedModel) {
            GT.saveModel(reply.usedModel);
            appBridge.notifyKeyChanged();
            setStatus(`⚡ Model <code>${esc(reply.switchedFrom)}</code> đang quá tải — đã tự động chuyển sang <code>${esc(reply.usedModel)}</code> và cập nhật mặc định.`, 'var(--amber)');
          }
        }

        const switchMeta = (reply.switchedFrom && reply.usedModel)
          ? { switchedFrom: reply.switchedFrom, usedModel: reply.usedModel }
          : null;
        typing.parentElement.remove();
        appendMessage('ai', reply.cleanText, reply.action, true, reply.studyLinks, switchMeta);
        chatHistory.push({ role: 'user', text: msg });
        chatHistory.push({
          role: 'ai',
          text: reply.cleanText,
          rawText: reply.rawText || reply.cleanText,
          action: reply.action,
          studyLinks: reply.studyLinks,
          ...(switchMeta || {})
        });
        GT.saveChatHistory('tab3', chatHistory);
      } catch (err) {
        typing.innerHTML = fmtMd(`⚠️ **Lỗi kết nối Gemini:** ${err.message}\n\nHãy kiểm tra lại API Key hoặc bấm **🔄 DS Model** để chọn model khác.`);
      } finally {
        isBusy = false;
        if (sendBtn) sendBtn.disabled = false;
        inputEl.focus();
      }
    }

    async function autoRefreshModelsSilently(apiKey, reportStatus = false) {
      const k = String(apiKey || '').trim();
      if (!k) return;
      try {
        const models = await GT.listAvailableModels(k);
        if (models.length) {
          if (typeof GT.saveModelList === 'function') GT.saveModelList(models);
          const cur = GT.getSavedModel();
          if (!models.some(m => m.id === cur)) GT.saveModel(models[0].id);
          appBridge.notifyKeyChanged();
          if (reportStatus) setStatus(`✅ Đã lưu Key & tự động nạp ${models.length} model Gemini khả dụng!`, 'var(--emerald)');
        }
      } catch {}
    }

    $('gemini-save-key-btn')?.addEventListener('click', () => {
      GT.saveKey(keyIn.value);
      if (modelSel) GT.saveModel(modelSel.value);
      setStatus('✅ Đã lưu Gemini API Key! Đang tự động tải toàn bộ danh sách model...', 'var(--emerald)');
      appBridge.notifyKeyChanged();
      autoRefreshModelsSilently(keyIn.value, true);
    });
    $('gemini-clear-key-btn')?.addEventListener('click', () => {
      GT.saveKey('');
      if (keyIn) keyIn.value = '';
      setStatus('Đã xóa API Key (chuyển về Chế độ Demo offline).', 'var(--amber)');
      appBridge.notifyKeyChanged();
    });
    modelSel?.addEventListener('change', () => {
      GT.saveModel(modelSel.value);
      appBridge.notifyKeyChanged();
    });
    $('gemini-fetch-models-btn')?.addEventListener('click', async () => {
      const k = (keyIn?.value || GT.getSavedKey()).trim();
      if (!k) { setStatus('⚠️ Hãy dán API Key trước khi tải danh sách model.', 'var(--amber)'); return; }
      GT.saveKey(k);
      setStatus('🔄 Đang tải danh sách model khả dụng...', 'var(--cyan)');
      try {
        const models = await GT.listAvailableModels(k);
        if (models.length && modelSel) {
          const cur = modelSel.value;
          if (typeof GT.saveModelList === 'function') GT.saveModelList(models);
          const pick = models.some(m => m.id === cur) ? cur : models[0].id;
          GT.saveModel(pick);
          syncModelSelectOptions(modelSel);
          appBridge.notifyKeyChanged();
          setStatus(`✅ Tìm thấy ${models.length} model Gemini khả dụng!`, 'var(--emerald)');
        } else {
          setStatus('Không tìm thấy model phù hợp cho key này.', 'var(--amber)');
        }
      } catch (e) {
        setStatus(`⚠️ Lỗi tải model: ${esc(e.message)}`, 'var(--rose)');
      }
    });
    $('gemini-test-btn')?.addEventListener('click', async () => {
      const k = (keyIn?.value || GT.getSavedKey()).trim();
      if (!k) { setStatus('⚠️ Chưa có API Key để kiểm tra.', 'var(--amber)'); return; }
      GT.saveKey(k);
      setStatus('🔌 Đang kiểm tra kết nối Gemini API...', 'var(--cyan)');
      try {
        const r = await GT.callGemini({
          apiKey: k,
          model: modelSel ? modelSel.value : GT.getSavedModel(),
          history: [],
          userMessage: 'Trả lời ngắn 1 dòng: Xin chào CO2003!',
          simContext: '',
          onStatus: (st) => setStatus(esc(st).replace(/`([^`]+)`/g, '<code>$1</code>'), 'var(--amber)')
        });
        if (r.switchedFrom && r.usedModel) {
          GT.saveModel(r.usedModel);
          appBridge.notifyKeyChanged();
          setStatus(`⚡ Model <code>${esc(r.switchedFrom)}</code> đang quá tải — đã tự động chuyển sang <code>${esc(r.usedModel)}</code> và kết nối thành công!`, 'var(--amber)');
        } else {
          setStatus(`✅ Kết nối thành công với <code>${esc(r.usedModel)}</code>!`, 'var(--emerald)');
        }
      } catch (e) {
        setStatus(`⚠️ Kết nối thất bại: ${esc(e.message)}`, 'var(--rose)');
      }
    });

    $('ai-clear-chat-btn')?.addEventListener('click', () => {
      chatHistory = [];
      GT.clearChatHistory('tab3');
      renderInitialChat();
    });
    sendBtn?.addEventListener('click', () => send());
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    });
    document.querySelectorAll('[data-ai-chip]').forEach(btn => {
      btn.addEventListener('click', () => send(btn.dataset.aiChip));
    });

    appBridge.onKeyChanged.push(() => {
      if (keyIn) keyIn.value = GT.getSavedKey();
      syncModelSelectOptions(modelSel);
    });

    appBridge.providers['gemini'] = () => ({
      badge: `Tab 3: Gia sư AI (${aiViz.getContextInfo().mode})`,
      summary: `Tab 3 — Gia sư Gemini AI\nCửa sổ mô phỏng bên phải: ${aiViz.getContextSummary()}`
    });
    appBridge.onContextChanged.push(updateTab3ContextBar);

    renderInitialChat();
    updateTab3ContextBar();
    if (GT.getSavedKey()) autoRefreshModelsSilently(GT.getSavedKey(), false);
  }

  /* ========================================================================
     FLOATING GEMINI AI SLIDE-OVER DRAWER (Non-blocking Right Drawer)
     ======================================================================== */
  function initFloatingDrawer() {
    if (!GT) return;
    const fab = $('ai-drawer-fab');
    const drawer = $('ai-drawer');
    const msgsEl = $('drawer-chat-messages');
    const inputEl = $('drawer-user-input');
    const sendBtn = $('drawer-send-btn');
    const ctxLabel = $('drawer-context-label');
    const keyStatus = $('drawer-key-status');
    const keyForm = $('drawer-key-form');
    const keyInput = $('drawer-api-key-input');
    const modelSel = $('drawer-model-select');
    if (!drawer || !msgsEl || !inputEl) return;

    let isOpen = false;
    let isBusy = false;
    let history = GT.loadChatHistory('drawer');

    function syncModelSelect() {
      if (!modelSel) return;
      const savedModel = GT.getSavedModel();
      const models = (typeof GT.getModelList === 'function') ? GT.getModelList() : [savedModel];
      modelSel.innerHTML = models.map(id => `<option value="${esc(id)}">${esc(id)}</option>`).join('');
      if (![...modelSel.options].some(o => o.value === savedModel)) {
        const opt = document.createElement('option');
        opt.value = savedModel;
        opt.textContent = savedModel;
        modelSel.appendChild(opt);
      }
      modelSel.value = savedModel;
    }

    function syncKeyStatus() {
      const k = GT.getSavedKey();
      syncModelSelect();
      if (keyStatus) {
        keyStatus.textContent = k ? '✅ Đã kết nối Gemini API Key' : 'Chưa có API Key (đang ở chế độ Demo)';
        keyStatus.style.color = k ? 'var(--emerald)' : 'var(--text-muted)';
      }
      if (keyInput) keyInput.value = k;
    }

    function setOpen(open) {
      isOpen = open;
      if (isOpen && appBridge.closeDsaRefDrawer) appBridge.closeDsaRefDrawer();
      if (isOpen && window.innerWidth < 1500 && appBridge.closeTheoryDrawer) appBridge.closeTheoryDrawer();
      drawer.classList.toggle('open', isOpen);
      document.body.classList.toggle('ai-drawer-open', isOpen);
      updateFabVisibility();
      if (isOpen) setTimeout(() => inputEl.focus(), 160);
    }
    appBridge.closeAiDrawer = () => { if (isOpen) setOpen(false); };
    appBridge.openAiDrawerWithPrompt = (promptText) => {
      if (appBridge.activeMainTab === 'gemini') {
        const mainIn = $('ai-user-input');
        if (mainIn) { mainIn.value = promptText; mainIn.focus(); }
        return;
      }
      setOpen(true);
      inputEl.value = promptText;
      inputEl.focus();
    };

    function updateFabVisibility() {
      if (!fab) return;
      const hide = appBridge.activeMainTab === 'gemini' || isOpen;
      fab.classList.toggle('hidden', hide);
    }

    function appendDrawerMsg(role, text, studyLinks = null, switchMeta = null) {
      const wrap = document.createElement('div');
      wrap.className = `chat-msg ${role}`;
      const meta = document.createElement('div');
      meta.className = 'chat-meta';
      meta.innerHTML = role === 'user'
        ? `<span class="chat-sender">Bạn</span><span class="chat-avatar" aria-hidden="true">👤</span>`
        : `<span class="chat-avatar" aria-hidden="true">✦</span><span class="chat-sender">Gemini AI</span>`;
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      const switchHtml = (role === 'ai' && switchMeta && switchMeta.switchedFrom && switchMeta.usedModel)
        ? `<div class="ai-switch-notice">⚡ Model <code>${esc(switchMeta.switchedFrom)}</code> đang quá tải — hệ thống đã tự động chuyển sang <code>${esc(switchMeta.usedModel)}</code> và cập nhật lựa chọn mặc định.</div>`
        : '';
      bubble.innerHTML = role === 'user' ? esc(text).replace(/\n/g, '<br>') : (switchHtml + fmtMd(text));
      if (role === 'ai' && studyLinks && studyLinks.length) {
        const slEl = appBridge.buildStudyLinksElement(studyLinks);
        if (slEl) bubble.appendChild(slEl);
      }
      wrap.appendChild(meta);
      wrap.appendChild(bubble);
      msgsEl.appendChild(wrap);
      msgsEl.scrollTop = msgsEl.scrollHeight;
      return bubble;
    }

    function renderHistory() {
      msgsEl.innerHTML = '';
      if (!history.length) {
        appendDrawerMsg('ai', 'Chào bạn! Mình đang đọc trực tiếp trạng thái màn hình DSA bên trái. Bấm gợi ý phía trên hoặc đặt câu hỏi nhanh nhé!');
      } else {
        history.forEach(m => {
          const sw = (m.switchedFrom && m.usedModel) ? { switchedFrom: m.switchedFrom, usedModel: m.usedModel } : null;
          appendDrawerMsg(m.role, m.text, m.studyLinks || null, sw);
        });
      }
    }

    async function send(text) {
      const msg = (text ?? inputEl.value).trim();
      if (!msg || isBusy) return;
      isBusy = true;
      inputEl.value = '';
      if (sendBtn) sendBtn.disabled = true;

      appendDrawerMsg('user', msg);
      const typing = appendDrawerMsg('ai', '⏳ Đang đọc màn hình & trả lời...');
      const simContext = appBridge.getActiveContext().summary;
      const apiKey = GT.getSavedKey();

      try {
        let reply;
        if (!apiKey) {
          await new Promise(r => setTimeout(r, 220));
          reply = GT.getDemoResponse(msg, simContext);
        } else {
          reply = await GT.callGemini({
            apiKey,
            model: GT.getSavedModel(),
            history: history.slice(-8),
            userMessage: msg,
            simContext,
            onStatus: (st) => { typing.innerHTML = fmtMd(st); }
          });
          if (reply.switchedFrom && reply.usedModel) {
            GT.saveModel(reply.usedModel);
            appBridge.notifyKeyChanged();
          }
        }
        const switchMeta = (reply.switchedFrom && reply.usedModel)
          ? { switchedFrom: reply.switchedFrom, usedModel: reply.usedModel }
          : null;
        typing.parentElement.remove();
        appendDrawerMsg('ai', reply.cleanText, reply.studyLinks, switchMeta);
        history.push({ role: 'user', text: msg });
        history.push({
          role: 'ai',
          text: reply.cleanText,
          rawText: reply.rawText || reply.cleanText,
          studyLinks: reply.studyLinks,
          ...(switchMeta || {})
        });
        GT.saveChatHistory('drawer', history);
      } catch (err) {
        typing.innerHTML = fmtMd(`⚠️ **Lỗi:** ${err.message}`);
      } finally {
        isBusy = false;
        if (sendBtn) sendBtn.disabled = false;
      }
    }

    fab?.addEventListener('click', () => setOpen(true));
    $('drawer-close-btn')?.addEventListener('click', () => setOpen(false));
    $('drawer-goto-tab3-btn')?.addEventListener('click', () => {
      setOpen(false);
      if (appBridge.switchMainTab) appBridge.switchMainTab('gemini');
    });
    $('drawer-clear-btn')?.addEventListener('click', () => {
      history = [];
      GT.clearChatHistory('drawer');
      renderHistory();
    });
    $('drawer-toggle-key-btn')?.addEventListener('click', () => {
      if (keyForm) keyForm.style.display = keyForm.style.display === 'none' ? 'flex' : 'none';
    });
    $('drawer-save-key-btn')?.addEventListener('click', () => {
      const k = (keyInput?.value || '').trim();
      GT.saveKey(k);
      if (keyForm) keyForm.style.display = 'none';
      appBridge.notifyKeyChanged();
      if (k) {
        GT.listAvailableModels(k).then(models => {
          if (models.length) appBridge.notifyKeyChanged();
        }).catch(() => {});
      }
    });
    modelSel?.addEventListener('change', () => {
      GT.saveModel(modelSel.value);
      appBridge.notifyKeyChanged();
    });
    $('drawer-fetch-models-btn')?.addEventListener('click', async () => {
      const k = (keyInput?.value || GT.getSavedKey()).trim();
      if (!k) {
        if (keyStatus) { keyStatus.textContent = '⚠️ Hãy dán API Key trước khi tải DS Model.'; keyStatus.style.color = 'var(--amber)'; }
        return;
      }
      GT.saveKey(k);
      if (keyStatus) { keyStatus.textContent = '🔄 Đang tải danh sách model...'; keyStatus.style.color = 'var(--cyan)'; }
      try {
        const models = await GT.listAvailableModels(k);
        if (models.length) {
          if (typeof GT.saveModelList === 'function') GT.saveModelList(models);
          const cur = GT.getSavedModel();
          const pick = models.some(m => m.id === cur) ? cur : models[0].id;
          GT.saveModel(pick);
          appBridge.notifyKeyChanged();
          if (keyStatus) { keyStatus.textContent = `✅ Đã tải ${models.length} model khả dụng!`; keyStatus.style.color = 'var(--emerald)'; }
        } else if (keyStatus) {
          keyStatus.textContent = 'Không tìm thấy model phù hợp cho key này.';
          keyStatus.style.color = 'var(--amber)';
        }
      } catch (e) {
        if (keyStatus) { keyStatus.textContent = `⚠️ Lỗi tải model: ${e.message}`; keyStatus.style.color = 'var(--rose)'; }
      }
    });
    sendBtn?.addEventListener('click', () => send());
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    });
    document.querySelectorAll('[data-drawer-chip]').forEach(btn => {
      btn.addEventListener('click', () => send(btn.dataset.drawerChip));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) setOpen(false);
    });

    appBridge.onContextChanged.push((ctx) => {
      updateFabVisibility();
      if (ctxLabel) ctxLabel.textContent = `📍 ${ctx.badge}`;
      if (appBridge.activeMainTab === 'gemini' && isOpen) setOpen(false);
    });
    appBridge.onKeyChanged.push(syncKeyStatus);

    syncKeyStatus();
    renderHistory();
    updateFabVisibility();
  }

  /* ========================================================================
     LEFT/RIGHT COLLAPSIBLE THEORY HANDBOOK DRAWER
     ======================================================================== */
  function initTheoryDrawer() {
    const TN = window.TheoryNotesData;
    const fab = $('theory-drawer-fab');
    const drawer = $('theory-drawer');
    const bodyEl = $('theory-drawer-body');
    const titleEl = $('td-header-title');
    const selEl = $('td-section-select');
    const exCountEl = $('td-ex-count');
    const lcCountEl = $('td-lc-count');
    const barTitleEl = $('theory-bar-title');
    const barStatsEl = $('theory-bar-stats');
    const footerInfoEl = $('td-footer-info');
    if (!TN || !TN.SECTIONS || !drawer || !bodyEl) return;

    const sectionKeys = Object.keys(TN.SECTIONS);
    let isOpen = false;
    let activeTab = 'theory';
    let renderedSection = null;
    let renderedTab = null;
    let renderedMode = null;

    if (selEl) {
      selEl.innerHTML = sectionKeys.map(k =>
        `<option value="${k}">${esc(TN.SECTIONS[k].title)}</option>`
      ).join('');
      selEl.addEventListener('change', () => {
        if (appBridge.switchSubTab && selEl.value !== appBridge.activeSubTab) {
          appBridge.switchSubTab(selEl.value);
        }
      });
    }

    function getCurrentSection() {
      const key = TN.SECTIONS[appBridge.activeSubTab] ? appBridge.activeSubTab : sectionKeys[0];
      return { key, sec: TN.SECTIONS[key] };
    }

    function getMatchingExamQuestions(sec) {
      if (!EB || !Array.isArray(EB.QUESTIONS) || !sec || !Array.isArray(sec.examTopics)) return [];
      return EB.QUESTIONS.filter(q => sec.examTopics.includes(q.topic));
    }

    function setOpen(open, targetTab) {
      if (targetTab) activeTab = targetTab;
      isOpen = open;
      const isRightMode = appBridge.activeMainTab === 'gemini';
      if (isOpen && isRightMode && appBridge.closeDsaRefDrawer) appBridge.closeDsaRefDrawer();
      if (isOpen && !isRightMode && window.innerWidth < 1500 && appBridge.closeAiDrawer) appBridge.closeAiDrawer();
      if (isOpen && !isRightMode && window.innerWidth < 1500 && appBridge.closeDsaRefDrawer) appBridge.closeDsaRefDrawer();
      drawer.classList.toggle('open', isOpen);
      drawer.classList.toggle('side-right', isRightMode);
      document.body.classList.toggle('theory-drawer-open', isOpen && !isRightMode);
      document.body.classList.toggle('theory-drawer-open-right', isOpen && isRightMode);
      updateVisibility();
      updateTabButtons();
      if (isOpen) renderDrawerBody(true);
      appBridge.notifyContext();
    }
    appBridge.closeTheoryDrawer = () => { if (isOpen) setOpen(false); };
    appBridge.openTheoryHandbook = (targetTab) => { setOpen(true, targetTab || 'theory'); };

    appBridge.getTheoryDrawerState = () => {
      const { key, sec } = getCurrentSection();
      const LC = window.DSALeetCodeData;
      const tabMap = { theory: 'Hệ thống Lý thuyết', formulas: 'Công thức', exercises: 'Dạng bài & Ví dụ', leetcode: 'LeetCode Nâng cao (Tùy chọn)' };
      let excerpt = '';
      if (isOpen && sec) {
        if (activeTab === 'theory') excerpt = (sec.theory || '').slice(0, 1600);
        else if (activeTab === 'formulas') excerpt = (sec.formulas || '').slice(0, 1600);
        else if (activeTab === 'leetcode' && LC) {
          const solved = LC.getSolvedSet();
          excerpt = LC.getByModule(key).map((p, i) =>
            `${i + 1}. #${p.num} ${p.title} [${p.difficulty}] (${p.bigO}) ${solved.has(p.id) ? '[Đã xong]' : '[Chưa làm]'}`
          ).join('\n').slice(0, 1600);
        } else {
          excerpt = (sec.exerciseTypes || []).map((et, i) =>
            `${i + 1}. ${et.name}\n- Phương pháp: ${(et.method || '').slice(0, 220)}\n- Ví dụ: ${(et.example || '').slice(0, 180)}`
          ).join('\n').slice(0, 1800);
        }
      }
      return {
        isOpen,
        side: appBridge.activeMainTab === 'gemini' ? 'right' : 'left',
        sectionKey: key,
        sectionTitle: sec ? sec.title : '',
        shortLabel: sec ? sec.shortLabel : '',
        activeTab,
        tabLabel: tabMap[activeTab] || activeTab,
        excerpt
      };
    };

    function updateVisibility() {
      const canUse = appBridge.activeMainTab === 'theory' || appBridge.activeMainTab === 'gemini';
      const isRightMode = appBridge.activeMainTab === 'gemini';
      drawer.classList.toggle('side-right', isRightMode);
      if (fab) {
        fab.classList.toggle('side-right', isRightMode);
        fab.classList.toggle('hidden', !canUse || isOpen);
      }
      const aiOpenBtn = $('ai-open-theory-drawer-btn');
      if (aiOpenBtn) aiOpenBtn.classList.toggle('btn-primary', isOpen && isRightMode);
      if (!canUse && isOpen) {
        isOpen = false;
        drawer.classList.remove('open');
      }
      document.body.classList.toggle('theory-drawer-open', isOpen && !isRightMode);
      document.body.classList.toggle('theory-drawer-open-right', isOpen && isRightMode);
    }

    function updateTabButtons() {
      drawer.querySelectorAll('[data-td-tab]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tdTab === activeTab);
      });
    }

    function updateBannerAndHeader() {
      const { key, sec } = getCurrentSection();
      const matchedQs = getMatchingExamQuestions(sec);
      const typesCount = (sec.exerciseTypes || []).length;
      const LC = window.DSALeetCodeData;
      const lcStat = LC ? LC.countForModule(key) : { done: 0, total: 0 };
      if (barTitleEl) barTitleEl.textContent = sec.shortLabel;
      if (barStatsEl) barStatsEl.textContent = `• ${typesCount} dạng bài tập & ví dụ • ${matchedQs.length} câu thực chiến ở Tab Đề thi${lcStat.total ? ` • ${lcStat.done}/${lcStat.total} LeetCode (NC)` : ''}`;
      if (titleEl) titleEl.textContent = '📖 ' + sec.shortLabel;
      if (selEl && selEl.value !== key) selEl.value = key;
      if (exCountEl) exCountEl.textContent = String(typesCount);
      if (lcCountEl) lcCountEl.textContent = lcStat.total ? `${lcStat.done}/${lcStat.total}` : '0';
      if (footerInfoEl) footerInfoEl.textContent = `${typesCount} dạng bài chuẩn thi • ${matchedQs.length} câu ở Tab 2`;
    }

    function renderExerciseTypesHTML(sec) {
      const types = sec.exerciseTypes || [];
      if (!types.length) return `<div class="text-muted" style="padding:14px;text-align:center">Chưa có dạng bài cho phần này.</div>`;
      const quickPills = `
        <div class="ex-type-pills">
          ${types.map((_, idx) => `<button class="ex-type-pill" data-td-scroll-type="td-type-${idx}">Dạng ${idx + 1}</button>`).join('')}
        </div>`;
      const cardsHTML = types.map((et, idx) => `
        <article class="ex-type-card" id="td-type-${idx}">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <span class="badge badge-amber">${esc(et.tag || 'Dạng bài trọng tâm')}</span>
            <span class="text-muted text-sm">Dạng ${idx + 1} / ${types.length}</span>
          </div>
          <div class="ex-type-title">${fmtMd(et.name)}</div>
          <div class="ex-type-box ex-type-method">
            <div class="ex-type-box-label">🧭 Nhận biết &amp; Phương pháp giải</div>
            <div>${fmtMd(et.method)}</div>
          </div>
          <div class="ex-type-box ex-type-example">
            <div class="ex-type-box-label">📌 Ví dụ điển hình</div>
            <div>${fmtMd(et.example)}</div>
          </div>
          <details class="slide-ex-answer">
            <summary>✅ Xem lời giải chi tiết từng bước</summary>
            <div>${fmtMd(et.solution)}</div>
          </details>
          ${et.relatedExamId || appBridge.activeMainTab === 'gemini' ? `
            <div class="ex-type-footer" style="gap:6px;flex-wrap:wrap">
              ${appBridge.activeMainTab === 'gemini' ? `<button class="btn btn-sm btn-primary" data-td-ask-gemini="${esc(et.name)}">✨ Hỏi Gemini dạng này</button>` : ''}
              ${et.relatedExamId ? `<button class="btn btn-sm btn-emerald" data-td-jump-exam="${esc(et.relatedExamId)}">🔬 Luyện dạng này ở Tab Đề thi →</button>` : ''}
            </div>` : ''}
        </article>`).join('');
      return `
        <div class="td-section-heading">
          <span>🎯 Tổng hợp các Dạng bài tập sẽ gặp (${types.length} dạng)</span>
          <button class="btn btn-sm" id="td-toggle-all-slide-ans">👁 Mở/Đóng tất cả lời giải</button>
        </div>
        ${quickPills}
        ${cardsHTML}`;
    }

    function wireExerciseEvents() {
      $('td-toggle-all-slide-ans')?.addEventListener('click', () => {
        const all = [...bodyEl.querySelectorAll('.slide-ex-answer')];
        const anyClosed = all.some(d => !d.open);
        all.forEach(d => { d.open = anyClosed; });
      });
      bodyEl.querySelectorAll('[data-td-scroll-type]').forEach(btn => {
        btn.addEventListener('click', () => $(btn.dataset.tdScrollType)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      });
      bodyEl.querySelectorAll('[data-td-jump-exam]').forEach(btn => {
        btn.addEventListener('click', () => { if (appBridge.openExamQuestion) appBridge.openExamQuestion(btn.dataset.tdJumpExam); });
      });
      bodyEl.querySelectorAll('[data-td-ask-gemini]').forEach(btn => {
        btn.addEventListener('click', () => askGeminiAboutTopic(btn.dataset.tdAskGemini));
      });
    }

    function askGeminiAboutTopic(subTopicTitle) {
      const { sec } = getCurrentSection();
      const inputEl = $('ai-user-input');
      if (!inputEl) return;
      const snippet = subTopicTitle
        ? `Mình đang dò phần "${subTopicTitle}" (${sec.shortLabel}) trong Sổ tay Lý thuyết. Chỗ này mình chưa rõ, giải thích kỹ giúp mình về: `
        : `Mình đang xem phần "${sec.title}" trong Sổ tay Lý thuyết. Giải thích giúp mình chỗ mình chưa rõ về: `;
      inputEl.value = snippet;
      inputEl.focus();
      inputEl.setSelectionRange(snippet.length, snippet.length);
      inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (window.innerWidth < 1020) setOpen(false);
    }

    function enhanceHeadingsForGeminiAsk() {
      if (appBridge.activeMainTab !== 'gemini') return;
      bodyEl.querySelectorAll('h3.md-h3').forEach((h3, idx) => {
        if (h3.parentElement?.classList.contains('td-ask-heading-wrap')) return;
        const wrap = document.createElement('div');
        wrap.className = 'td-ask-heading-wrap' + (idx === 0 && !h3.previousElementSibling ? ' first-child' : '');
        h3.parentNode.insertBefore(wrap, h3);
        wrap.appendChild(h3);
        const askBtn = document.createElement('button');
        askBtn.type = 'button';
        askBtn.className = 'btn btn-sm btn-primary td-ask-mini-btn';
        askBtn.textContent = '✨ Hỏi Gemini';
        askBtn.addEventListener('click', () => askGeminiAboutTopic(h3.textContent.trim()));
        wrap.appendChild(askBtn);
      });
    }

    function buildTheoryVisualsHTML(modKey) {
      const VT = window.DSAVisualTips;
      if (!VT || typeof VT.getByModule !== 'function') return '';
      const tips = VT.getByModule(modKey) || [];
      if (!tips.length) return '';
      return `
        <section class="td-visual-strip" aria-label="Hình minh họa trực quan">
          <div class="td-visual-heading">
            <span>🖼 Hình minh họa trực quan (${tips.length} sơ đồ)</span>
          </div>
          ${tips.map(t => {
            const hasInt = Array.isArray(t.interactiveModes) && typeof t.renderInteractiveSVG === 'function';
            const modeBar = hasInt
              ? `<div class="teach-tip-mode-bar" data-td-tip-modes="${esc(t.id)}">
                  ${t.interactiveModes.map((mm, j) => `<button type="button" class="btn btn-sm ${j === 0 ? 'btn-primary' : ''}" data-td-tip-mode="${esc(mm.id)}" data-td-tip-id="${esc(t.id)}">${esc(mm.label)}</button>`).join('')}
                 </div>`
              : '';
            const svgHtml = hasInt ? t.renderInteractiveSVG(t.interactiveModes[0].id) : (t.svg || '');
            return `
              <div class="td-tip-box">
                <div class="td-tip-title">${esc(t.title).replace(/`([^`]+)`/g, '<code>$1</code>')}</div>
                ${modeBar}
                <div class="dsa-svg-stage" id="td-tip-svg-${esc(t.id)}">${svgHtml}</div>
              </div>`;
          }).join('')}
        </section>`;
    }

    function wireTheoryVisualEvents() {
      const VT = window.DSAVisualTips;
      if (!VT) return;
      bodyEl.querySelectorAll('[data-td-tip-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tipId = btn.dataset.tdTipId;
          const modeId = btn.dataset.tdTipMode;
          const tipObj = VT.getById(tipId);
          if (!tipObj || typeof tipObj.renderInteractiveSVG !== 'function') return;
          const bar = bodyEl.querySelector(`[data-td-tip-modes="${tipId}"]`);
          if (bar) bar.querySelectorAll('button').forEach(b => b.classList.toggle('btn-primary', b === btn));
          const svgBox = bodyEl.querySelector(`#td-tip-svg-${tipId}`);
          if (svgBox) svgBox.innerHTML = tipObj.renderInteractiveSVG(modeId);
        });
      });
    }

    function renderLeetCodeDrawerHTML(modKey, sec) {
      const LC = window.DSALeetCodeData;
      if (!LC) return `<div class="text-muted" style="padding:14px;text-align:center">Chưa tải được dữ liệu LeetCode.</div>`;
      const list = LC.getByModule(modKey);
      if (!list.length) return `<div class="text-muted" style="padding:14px;text-align:center">Chủ đề này chưa có bài LeetCode gắn kèm.</div>`;
      const solved = LC.getSolvedSet();
      const done = list.filter(p => solved.has(p.id)).length;
      const pct = Math.round((done / list.length) * 100);
      return `
        <div class="td-section-heading">
          <span>🔥 LeetCode Nâng cao (${done}/${list.length})</span>
          <button type="button" class="btn btn-sm btn-rose" id="td-open-lc-full-btn">⤢ Toàn màn hình</button>
        </div>
        <div class="td-lc-note">
          Tùy chọn luyện thêm — <strong>tách riêng khỏi Tự luận / Code C++ CO2003</strong>. Chỉ tính vào <strong>Thanh Tiến độ Nâng cao</strong> (20%), không ảnh hưởng Thanh Cơ bản!
          <div class="pt-bar-track" style="height:6px;margin-top:7px"><div class="pt-bar-fill" style="width:${pct}%;background:${pct >= 100 ? 'var(--emerald)' : 'var(--rose)'}"></div></div>
        </div>
        <div class="td-lc-list">
          ${list.map(p => {
            const isDone = solved.has(p.id);
            const diffCls = `lc-diff-${(p.difficulty || 'medium').toLowerCase()}`;
            const url = LC.getUrl(p);
            return `
              <article class="td-lc-card ${isDone ? 'is-done' : ''}">
                <div class="td-lc-head">
                  <label class="lc-check-wrap" title="Đánh dấu đã hoàn thành #${p.num}">
                    <input type="checkbox" class="lc-checkbox" data-td-lc-toggle="${esc(p.id)}" ${isDone ? 'checked' : ''}>
                    <span class="lc-num mono">#${p.num}</span>
                  </label>
                  <div class="flex flex-wrap items-center gap-1">
                    <span class="badge ${diffCls}">${esc(p.difficulty)}</span>
                    <span class="badge lc-bigo-badge mono">${esc(p.bigO)}</span>
                  </div>
                </div>
                <div class="td-lc-title">
                  <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="lc-title-link">${esc(p.title)}</a>
                </div>
                <div class="lc-tag-row"><span class="lc-tag-pill">🏷 ${esc(p.tag)}</span></div>
                <div class="td-lc-hint">${esc(p.hint)}</div>
                <div class="td-lc-actions">
                  <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-rose">Mở LeetCode ↗</a>
                  ${appBridge.activeMainTab === 'gemini' ? `<button type="button" class="btn btn-sm btn-primary" data-td-ask-lc="${esc(`Bài LeetCode #${p.num} ${p.title}`)}">✨ Hỏi Gemini</button>` : ''}
                </div>
              </article>`;
          }).join('')}
        </div>`;
    }

    function wireLeetCodeDrawerEvents(modKey) {
      const LC = window.DSALeetCodeData;
      $('td-open-lc-full-btn')?.addEventListener('click', () => {
        if (appBridge.openTeachingStudio) {
          setOpen(false);
          appBridge.openTeachingStudio(modKey, 0, 'leetcode');
        }
      });
      bodyEl.querySelectorAll('[data-td-lc-toggle]').forEach(chk => {
        chk.addEventListener('change', () => {
          if (!LC) return;
          LC.toggleSolved(chk.dataset.tdLcToggle);
          appBridge.notifyProgressChanged();
        });
      });
      bodyEl.querySelectorAll('[data-td-ask-lc]').forEach(btn => {
        btn.addEventListener('click', () => askGeminiAboutTopic(btn.dataset.tdAskLc));
      });
    }

    function renderDrawerBody(force = false, preserveScroll = false) {
      const { key, sec } = getCurrentSection();
      const curMode = appBridge.activeMainTab === 'gemini' ? 'right' : 'left';
      updateBannerAndHeader();
      if (!force && renderedSection === key && renderedTab === activeTab && renderedMode === curMode) return;
      const prevScroll = bodyEl.scrollTop;
      renderedSection = key;
      renderedTab = activeTab;
      renderedMode = curMode;
      if (activeTab === 'theory') {
        const visualHtml = buildTheoryVisualsHTML(key);
        const putTop = key === 'avl-splay' || key === 'bst' || key === 'btree';
        bodyEl.innerHTML = putTop
          ? (visualHtml + fmtMd(sec.theory))
          : (fmtMd(sec.theory) + visualHtml);
        wireTheoryVisualEvents();
        enhanceHeadingsForGeminiAsk();
      } else if (activeTab === 'formulas') {
        bodyEl.innerHTML = fmtMd(sec.formulas);
        enhanceHeadingsForGeminiAsk();
      } else if (activeTab === 'leetcode') {
        bodyEl.innerHTML = renderLeetCodeDrawerHTML(key, sec);
        wireLeetCodeDrawerEvents(key);
      } else {
        bodyEl.innerHTML = renderExerciseTypesHTML(sec);
        wireExerciseEvents();
      }
      bodyEl.scrollTop = preserveScroll ? prevScroll : 0;
    }

    document.querySelectorAll('[data-open-theory-drawer]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.openTheoryDrawer || 'theory';
        if (isOpen && activeTab === tab) setOpen(false);
        else setOpen(true, tab);
      });
    });
    $('ai-open-theory-drawer-btn')?.addEventListener('click', () => setOpen(!isOpen));
    $('td-ask-gemini-section-btn')?.addEventListener('click', () => askGeminiAboutTopic(''));
    fab?.addEventListener('click', () => setOpen(true));
    $('td-close-btn')?.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen) setOpen(false); });
    drawer.querySelectorAll('[data-td-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tdTab;
        updateTabButtons();
        renderDrawerBody(true);
        appBridge.notifyContext();
      });
    });
    $('td-goto-exam-btn')?.addEventListener('click', () => {
      const { sec } = getCurrentSection();
      const firstTopic = sec.examTopics && sec.examTopics[0] ? sec.examTopics[0] : 'all';
      if (appBridge.openExamTopic) appBridge.openExamTopic(firstTopic);
    });

    appBridge.onContextChanged.push(() => {
      updateVisibility();
      updateBannerAndHeader();
      if (isOpen) renderDrawerBody(false, true);
    });
    appBridge.onProgressChanged.push(() => {
      updateBannerAndHeader();
      if (isOpen && activeTab === 'leetcode') renderDrawerBody(true, true);
    });

    updateVisibility();
    updateBannerAndHeader();
  }

  /* ========================================================================
     GLOBAL NON-BLOCKING DSA REFERENCE DRAWER (Accessible from ANY Tab!)
     ======================================================================== */
  function initDsaRefDrawer() {
    const DR = window.DSAReferenceData;
    const openBtn = $('dsa-ref-open-btn');
    const drawer = $('dsa-ref-drawer');
    const backdrop = $('dsa-ref-backdrop');
    const bodyEl = $('mr-body');
    const controlsEl = $('mr-controls');
    const searchEl = $('mr-search-input');
    const clearBtn = $('mr-clear-search-btn');
    const chipsEl = $('mr-category-chips');
    const matchBadge = $('mr-match-count');
    const totalBadge = $('mr-total-badge');
    if (!DR || !drawer || !bodyEl) return;

    let isOpen = false;
    let activeTab = 'complexity'; // 'complexity' | 'templates' | 'rules'
    let activeCat = 'all';
    let query = '';

    if (totalBadge) totalBadge.textContent = `${DR.ITEMS.length} mục`;

    function setOpen(open) {
      isOpen = open;
      if (isOpen && appBridge.closeAiDrawer) appBridge.closeAiDrawer();
      if (isOpen && (appBridge.activeMainTab === 'gemini' || window.innerWidth < 1500) && appBridge.closeTheoryDrawer) {
        appBridge.closeTheoryDrawer();
      }
      drawer.classList.toggle('open', isOpen);
      document.body.classList.toggle('dsa-ref-open', isOpen);
      if (backdrop) backdrop.classList.remove('open'); // Non-blocking!
      if (openBtn) openBtn.classList.toggle('btn-primary', isOpen);
      if (isOpen) {
        renderBody();
        if (activeTab === 'complexity') setTimeout(() => searchEl?.focus(), 160);
      }
      appBridge.notifyContext();
    }
    appBridge.closeDsaRefDrawer = () => { if (isOpen) setOpen(false); };
    appBridge.openDsaRef = (searchQuery = '') => {
      activeTab = 'complexity';
      drawer.querySelectorAll('[data-mr-tab]').forEach(b => b.classList.toggle('active', b.dataset.mrTab === 'complexity'));
      activeCat = 'all';
      query = searchQuery || '';
      if (searchEl) searchEl.value = query;
      renderChips();
      setOpen(true);
    };

    appBridge.getDsaRefDrawerState = () => {
      const tabMap = { complexity: 'Big-O & Giải thuật', templates: 'Code C++ Mẫu', rules: 'Công thức & Quy ước' };
      const catObj = DR.CATEGORIES.find(c => c.id === activeCat);
      let topMatches = '';
      if (isOpen && activeTab === 'complexity') {
        const q = query.trim().toLowerCase();
        topMatches = DR.ITEMS.filter(it => {
          if (activeCat !== 'all' && it.category !== activeCat) return false;
          if (q && ![it.name, it.badge, it.best, it.avg, it.worst, it.space, it.desc, it.note].join(' ').toLowerCase().includes(q)) return false;
          return true;
        }).slice(0, 8).map(x => `${x.name} (${x.avg}/${x.worst})`).join(', ');
      }
      return {
        isOpen,
        activeTab,
        tabLabel: tabMap[activeTab] || activeTab,
        activeCat,
        catLabel: catObj ? catObj.label : 'Tất cả',
        query: query.trim(),
        topMatches
      };
    };

    function renderChips() {
      if (!chipsEl) return;
      chipsEl.innerHTML = DR.CATEGORIES.map(c => {
        const cnt = c.id === 'all' ? DR.ITEMS.length : DR.ITEMS.filter(x => x.category === c.id).length;
        return `<button class="mr-chip ${activeCat === c.id ? 'active' : ''}" data-mr-cat="${c.id}">${esc(c.label)} (${cnt})</button>`;
      }).join('');
      chipsEl.querySelectorAll('[data-mr-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.mrCat;
          renderChips();
          renderBody();
        });
      });
    }

    function renderComplexityTab() {
      const q = query.trim().toLowerCase();
      const filtered = DR.ITEMS.filter(it => {
        if (activeCat !== 'all' && it.category !== activeCat) return false;
        if (q) {
          const hay = [it.name, it.badge, it.best, it.avg, it.worst, it.space, it.desc, it.note].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      if (matchBadge) matchBadge.textContent = `${filtered.length}/${DR.ITEMS.length}`;
      if (!filtered.length) {
        bodyEl.innerHTML = `<div class="text-muted" style="padding:28px;text-align:center">Không tìm thấy mục DSA nào khớp <strong>"${esc(query)}"</strong>.</div>`;
        return;
      }
      bodyEl.innerHTML = filtered.map(it => `
        <div class="mr-inst-card">
          <div class="mr-inst-top">
            <div class="mr-inst-left">
              <span class="mr-mnemonic">${esc(it.name)}</span>
              <span class="badge badge-cyan">${esc(it.badge || it.category)}</span>
            </div>
            ${it.simTab ? `<button class="btn btn-sm btn-emerald" data-dr-jump="${esc(it.simTab)}">🔬 Mô phỏng</button>` : ''}
          </div>
          <div class="mr-code-row">
            <span class="mr-syntax-pill">Best: ${esc(it.best)}</span>
            <span class="mr-syntax-pill">Avg: ${esc(it.avg)}</span>
            <span class="mr-rtl-pill">Worst: ${esc(it.worst)}</span>
            <span class="mr-syntax-pill">Space: ${esc(it.space)}</span>
          </div>
          <div class="mr-desc">${esc(it.desc)}</div>
          ${it.note ? `<div class="mr-note">⚠ ${esc(it.note)}</div>` : ''}
        </div>`).join('');

      bodyEl.querySelectorAll('[data-dr-jump]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (appBridge.switchMainTab) appBridge.switchMainTab('theory');
          if (appBridge.switchSubTab) appBridge.switchSubTab(btn.dataset.drJump);
        });
      });
    }

    function renderTemplatesTab() {
      bodyEl.innerHTML = (DR.TEMPLATES || []).map((tpl, idx) => `
        <div class="ref-code-card">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <strong style="font-size:13px">${esc(tpl.title)}</strong>
              <span class="badge badge-violet" style="margin-left:6px">${esc(tpl.topic)}</span>
            </div>
            <button class="btn btn-sm" data-tpl-copy="${idx}">📋 Copy</button>
          </div>
          <pre style="margin:0"><code>${esc(tpl.code)}</code></pre>
        </div>`).join('');

      bodyEl.querySelectorAll('[data-tpl-copy]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tpl = DR.TEMPLATES[Number(btn.dataset.tplCopy)];
          if (tpl && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(tpl.code).catch(() => {});
          }
          const orig = btn.textContent;
          btn.textContent = '✓ Đã copy';
          setTimeout(() => { btn.textContent = orig; }, 1100);
        });
      });
    }

    function renderRulesTab() {
      bodyEl.innerHTML = fmtMd(DR.RULES_MARKDOWN || '');
    }

    function renderBody() {
      if (controlsEl) controlsEl.style.display = activeTab === 'complexity' ? 'block' : 'none';
      if (activeTab === 'complexity') renderComplexityTab();
      else if (activeTab === 'templates') renderTemplatesTab();
      else renderRulesTab();
    }

    openBtn?.addEventListener('click', () => setOpen(!isOpen));
    $('mr-close-btn')?.addEventListener('click', () => setOpen(false));
    backdrop?.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen) setOpen(false); });
    drawer.querySelectorAll('[data-mr-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.mrTab;
        drawer.querySelectorAll('[data-mr-tab]').forEach(b => b.classList.toggle('active', b.dataset.mrTab === activeTab));
        renderBody();
        bodyEl.scrollTop = 0;
        appBridge.notifyContext();
      });
    });
    searchEl?.addEventListener('input', (e) => {
      query = e.target.value || '';
      renderBody();
      appBridge.notifyContext();
    });
    clearBtn?.addEventListener('click', () => {
      query = '';
      if (searchEl) searchEl.value = '';
      activeCat = 'all';
      renderChips();
      renderBody();
      searchEl?.focus();
      appBridge.notifyContext();
    });

    renderChips();
  }

  /* ========================================================================
     GLOBAL TAB NAVIGATION
     ======================================================================== */
  function initNavigation() {
    const tabBtns = document.querySelectorAll('[data-main-tab]');
    const tabPanels = document.querySelectorAll('.tab-panel');
    function switchMainTab(tabId) {
      appBridge.activeMainTab = tabId;
      tabBtns.forEach(b => b.classList.toggle('active', b.dataset.mainTab === tabId));
      tabPanels.forEach(p => p.classList.toggle('active', p.id === 'tab-' + tabId));
      appBridge.notifyContext();
    }
    appBridge.switchMainTab = switchMainTab;
    tabBtns.forEach(b => b.addEventListener('click', () => switchMainTab(b.dataset.mainTab)));

    const subBtns = document.querySelectorAll('[data-sub-tab]');
    const subPanels = document.querySelectorAll('.sub-panel');
    function switchSubTab(subId) {
      appBridge.activeSubTab = subId;
      subBtns.forEach(b => b.classList.toggle('active', b.dataset.subTab === subId));
      subPanels.forEach(p => p.classList.toggle('active', p.id === 'sub-' + subId));
      appBridge.notifyContext();
    }
    appBridge.switchSubTab = switchSubTab;
    subBtns.forEach(b => b.addEventListener('click', () => switchSubTab(b.dataset.subTab)));

    const defaultMain = document.body.dataset.defaultTab;
    const defaultSub = document.body.dataset.defaultSubtab;
    if (defaultMain) switchMainTab(defaultMain);
    if (defaultSub) switchSubTab(defaultSub);
  }

  /* ========================================================================
     4-AXIS APPEARANCE & THEME STUDIO
     ======================================================================== */
  function initThemeStudio() {
    const STORAGE_KEY = 'dsa_studio_appearance_v1';
    const btn = $('theme-studio-btn');
    const panel = $('theme-studio-panel');
    if (!btn || !panel) return;

    const STYLES = [
      { id: 'modern', icon: '⚡', name: 'Hiện đại' },
      { id: 'cartoon', icon: '🎨', name: 'Hoạt hình' },
      { id: 'minimal', icon: '◻', name: 'Minimalism' },
      { id: 'sketch', icon: '✏️', name: 'Tranh vẽ' },
      { id: 'technical', icon: '📐', name: 'Technical' }
    ];

    const PALETTES = [
      { id: 'midnight', name: 'Midnight Tech', light: false, swatches: ['#0a0f1d', '#38bdf8', '#6366f1'] },
      { id: 'blueprint', name: 'CAD Blueprint', light: false, swatches: ['#07142b', '#5eead4', '#3466ad'] },
      { id: 'dracula', name: 'Cyber Violet', light: false, swatches: ['#12101c', '#e879f9', '#50fa7b'] },
      { id: 'matrix', name: 'Terminal Hacker', light: false, swatches: ['#050d0a', '#22c55e', '#facc15'] },
      { id: 'daylight', name: 'Daylight Clean', light: true, swatches: ['#f1f5f9', '#0284c7', '#0f172a'] },
      { id: 'parchment', name: 'Giấy Vintage', light: true, swatches: ['#f4ecdc', '#a8500c', '#2b2118'] },
      { id: 'pastel', name: 'Pastel Hoạt hình', light: true, swatches: ['#fff7ed', '#f97316', '#7c3aed'] },
      { id: 'nord-light', name: 'Nordic Minimal', light: true, swatches: ['#eef1f5', '#2563eb', '#1e293b'] }
    ];

    const FONTS = [
      { id: 'sans', title: 'Inter / Sans', sub: 'Hiện đại, sắc nét', preview: "'Inter', -apple-system, sans-serif" },
      { id: 'comic', title: 'Baloo 2 / Comic', sub: 'Tròn trịa, hoạt hình', preview: "'Baloo 2', 'Chalkboard SE', cursive" },
      { id: 'handwritten', title: 'Patrick Hand', sub: 'Nét viết tay sổ vở', preview: "'Patrick Hand', 'Bradley Hand', cursive" },
      { id: 'serif', title: 'Merriweather', sub: 'Sách giáo khoa cổ điển', preview: "'Merriweather', Georgia, serif" },
      { id: 'mono', title: 'JetBrains Mono', sub: 'Kỹ thuật / Lập trình', preview: "'JetBrains Mono', monospace" },
      { id: 'geometric', title: 'Be Vietnam Pro', sub: 'Tối giản, thanh thoát', preview: "'Be Vietnam Pro', sans-serif" }
    ];

    const PRESETS = [
      { label: '⚡ Chuẩn Studio', style: 'modern', palette: 'midnight', font: 'sans' },
      { label: '🎨 Hoạt hình Comic', style: 'cartoon', palette: 'pastel', font: 'comic' },
      { label: '✏️ Tranh vẽ Sổ tay', style: 'sketch', palette: 'parchment', font: 'handwritten' },
      { label: '📐 Blueprint Kỹ thuật', style: 'technical', palette: 'blueprint', font: 'mono' },
      { label: '◻ Minimal Tối giản', style: 'minimal', palette: 'nord-light', font: 'geometric' },
      { label: '🟢 Hacker Terminal', style: 'technical', palette: 'matrix', font: 'mono' }
    ];

    const DEFAULT_CFG = { style: 'modern', palette: 'midnight', font: 'sans', fontsize: 'md' };
    let cfg = { ...DEFAULT_CFG };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        if (STYLES.some(x => x.id === saved.style)) cfg.style = saved.style;
        if (PALETTES.some(x => x.id === saved.palette)) cfg.palette = saved.palette;
        if (FONTS.some(x => x.id === saved.font)) cfg.font = saved.font;
        if (['sm', 'md', 'lg'].includes(saved.fontsize)) cfg.fontsize = saved.fontsize;
      }
    } catch {}

    function saveCfg() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch {}
    }

    function applyCfg() {
      const pal = PALETTES.find(p => p.id === cfg.palette) || PALETTES[0];
      const sty = STYLES.find(s => s.id === cfg.style) || STYLES[0];

      document.body.dataset.style = cfg.style;
      document.body.dataset.palette = cfg.palette;
      document.body.dataset.font = cfg.font;
      document.body.dataset.fontsize = cfg.fontsize;
      document.body.classList.toggle('light-theme', !!pal.light);

      btn.textContent = `${sty.icon} Giao diện`;
      if ($('ts-style-cur')) $('ts-style-cur').textContent = sty.name;
      if ($('ts-palette-cur')) $('ts-palette-cur').textContent = pal.name;

      panel.querySelectorAll('[data-ts-style]').forEach(el => el.classList.toggle('active', el.dataset.tsStyle === cfg.style));
      panel.querySelectorAll('[data-ts-palette]').forEach(el => el.classList.toggle('active', el.dataset.tsPalette === cfg.palette));
      panel.querySelectorAll('[data-ts-font]').forEach(el => el.classList.toggle('active', el.dataset.tsFont === cfg.font));
      panel.querySelectorAll('[data-ts-size]').forEach(el => el.classList.toggle('active', el.dataset.tsSize === cfg.fontsize));
      saveCfg();
    }

    const presetsRow = $('ts-presets-row');
    if (presetsRow) {
      presetsRow.innerHTML = PRESETS.map((p, i) => `<button class="ts-preset-btn" data-ts-preset="${i}">${esc(p.label)}</button>`).join('');
      presetsRow.querySelectorAll('[data-ts-preset]').forEach(el => {
        el.addEventListener('click', () => {
          const p = PRESETS[Number(el.dataset.tsPreset)];
          if (!p) return;
          cfg.style = p.style; cfg.palette = p.palette; cfg.font = p.font;
          applyCfg();
        });
      });
    }

    const stylesGrid = $('ts-styles-grid');
    if (stylesGrid) {
      stylesGrid.innerHTML = STYLES.map(s => `
        <button class="ts-style-card" data-ts-style="${s.id}">
          <span class="ts-style-icon">${s.icon}</span>
          <span class="ts-style-name">${esc(s.name)}</span>
        </button>`).join('');
      stylesGrid.querySelectorAll('[data-ts-style]').forEach(el => {
        el.addEventListener('click', () => { cfg.style = el.dataset.tsStyle; applyCfg(); });
      });
    }

    const palettesGrid = $('ts-palettes-grid');
    if (palettesGrid) {
      palettesGrid.innerHTML = PALETTES.map(p => `
        <button class="ts-pal-btn" data-ts-palette="${p.id}">
          <span class="ts-swatches">${p.swatches.map(c => `<span class="ts-dot" style="background:${c}"></span>`).join('')}</span>
          <span>${esc(p.name)}</span>
        </button>`).join('');
      palettesGrid.querySelectorAll('[data-ts-palette]').forEach(el => {
        el.addEventListener('click', () => { cfg.palette = el.dataset.tsPalette; applyCfg(); });
      });
    }

    const fontsGrid = $('ts-fonts-grid');
    if (fontsGrid) {
      fontsGrid.innerHTML = FONTS.map(f => `
        <button class="ts-font-btn" data-ts-font="${f.id}">
          <span class="ts-font-title" style="font-family:${f.preview}">${esc(f.title)}</span>
          <span class="ts-font-sub">${esc(f.sub)}</span>
        </button>`).join('');
      fontsGrid.querySelectorAll('[data-ts-font]').forEach(el => {
        el.addEventListener('click', () => { cfg.font = el.dataset.tsFont; applyCfg(); });
      });
    }

    panel.querySelectorAll('[data-ts-size]').forEach(el => {
      el.addEventListener('click', () => { cfg.fontsize = el.dataset.tsSize; applyCfg(); });
    });

    $('ts-reset-btn')?.addEventListener('click', () => { cfg = { ...DEFAULT_CFG }; applyCfg(); });

    function setOpen(open) {
      panel.classList.toggle('open', open);
      btn.classList.toggle('btn-primary', open);
    }

    btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(!panel.classList.contains('open')); });
    $('ts-close-btn')?.addEventListener('click', () => setOpen(false));
    document.addEventListener('click', (e) => {
      if (panel.classList.contains('open') && !panel.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) setOpen(false); });

    applyCfg();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initThemeStudio();
    initComplexityLab();
    initLinearLab();
    initSortingLab();
    initHashingLab();
    if (window.ExtendedLabsUI) window.ExtendedLabsUI.initAll();
    initExamTab();
    initGeminiTab();
    initTheoryDrawer();
    initDsaRefDrawer();
    initFloatingDrawer();
    if (window.TeachingStudioUI) window.TeachingStudioUI.init();
    if (window.ProgressTreeUI) window.ProgressTreeUI.init();
    appBridge.notifyContext();
  });
})();
