/* ==========================================================================
   Fullscreen Interactive Guided Teaching Studio Controller (Từ Gốc Tới Ngọn)
   + Dedicated Bottom-Right Collapsible Gemini AI Tutor Drawer
   Zero-build, file:// safe IIFE module exposing window.TeachingStudioUI.
   ========================================================================== */
(function (global) {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function fmtMd(s) {
    return global.GeminiTutor ? global.GeminiTutor.formatMarkdown(s) : esc(s);
  }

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

  function renderTreeSummaryCompact(info) {
    if (!info) return '';
    const lvls = (info.levels || []).map((arr, i) =>
      `<span class="badge" style="background:var(--bg-elevated);border:1px solid var(--border);color:var(--text-primary)">L${i}: [${arr.join(', ')}] (Σ=${info.levelSums[i]})</span>`
    ).join(' ');
    return `
      <div class="callout" style="margin:8px 0 0">
        <div class="text-sm"><strong>NLR:</strong> <code class="mono">${esc((info.nlr || []).join(' '))}</code> · <strong>LNR:</strong> <code class="mono">${esc((info.lnr || []).join(' '))}</code></div>
        <div class="text-sm mt-1"><strong>LRN:</strong> <code class="mono">${esc((info.lrn || []).join(' '))}</code> · <strong>Lá (Σ=${info.leafSum}):</strong> <code class="mono">${esc((info.leaves || []).join(', '))}</code></div>
        <div class="flex flex-wrap gap-1 mt-2">${lvls}</div>
      </div>`;
  }

  function renderLinearVisualCompact(mode, sim, stepIdx) {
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
        <div class="callout" style="margin:0 0 8px">
          <div class="text-sm"><strong>Token:</strong> <span class="badge badge-amber mono">${esc(st.token)}</span> · <strong>Output:</strong> <code class="mono" style="color:var(--emerald)">${esc((st.output || []).join(' ') || '—')}</code></div>
        </div>
        <div class="text-sm fw-700 mb-1">Stack Toán tử (Đỉnh ở trên · Max = ${sim.maxStackTotal}):</div>
        <div class="stack-col">
          ${(st.stack || []).length
            ? [...st.stack].reverse().map((v, i) => `<div class="stack-item ${i === 0 ? 'is-top' : ''}">${esc(v)}${i === 0 ? ' ← TOP' : ''}</div>`).join('')
            : '<div class="text-muted text-sm" style="padding:8px">Stack rỗng</div>'}
        </div>
        <div class="callout callout-emerald mt-2 text-sm"><strong>Hậu tố:</strong> <code class="mono">${esc(sim.postfix)}</code> (viết liền: <code class="mono">${esc(sim.postfixCompact)}</code>)</div>`;
    }
    if (mode === 'eval-prefix' || mode === 'prefix-eval' || mode === 'postfix-eval') {
      const seq = (sim.steps || []).map(x => x.token);
      const isPref = sim.mode === 'prefix';
      const tapeHtml = seq.length ? `
        <div class="expr-token-tape">
          <span class="text-muted text-sm fw-700">${isPref ? 'Quét PHẢI→TRÁI:' : 'Quét TRÁI→PHẢI:'}</span>
          ${seq.map((tk, i) => `<span class="expr-tk-chip ${i === stepIdx ? 'is-cur' : (i < stepIdx ? 'is-done' : '')}">${esc(tk)}</span>`).join('')}
        </div>` : '';
      return `
        ${tapeHtml}
        <div class="callout" style="margin:0 0 8px">
          <div class="text-sm"><strong>Chế độ:</strong> <span class="badge badge-cyan">${esc((sim.mode || 'auto').toUpperCase())}</span> · <strong>Token:</strong> <span class="badge badge-amber mono">${esc(st.token)}</span> · <strong>Kết quả:</strong> <span class="badge badge-emerald mono">${esc(sim.result)}</span></div>
        </div>
        <div class="text-sm fw-700 mb-1">Stack Toán hạng:</div>
        <div class="stack-col">
          ${(st.stack || []).length
            ? [...st.stack].reverse().map((v, i) => `<div class="stack-item ${i === 0 ? 'is-top' : ''}">${esc(v)}${i === 0 ? ' ← TOP' : ''}</div>`).join('')
            : '<div class="text-muted text-sm" style="padding:8px">Stack rỗng</div>'}
        </div>`;
    }
    if (mode === 'brackets') {
      const chars = (sim.input || '').split('');
      return `
        <div class="arr-strip mb-2">
          ${chars.map((ch, i) => `<div class="arr-cell ${i === st.idx ? (st.valid ? 'hl-ok' : 'hl-swap') : (i < st.idx ? 'hl-dim' : '')}"><span class="arr-cell-idx">[${i}]</span><span class="arr-cell-val">${esc(ch)}</span></div>`).join('')}
        </div>
        <div class="text-sm fw-700 mb-1">Stack Ngoặc mở (Max = ${sim.maxSize} · ${sim.valid ? 'Hợp lệ ✓' : 'Sai ✗'}):</div>
        <div class="stack-col">
          ${(st.stack || []).length
            ? [...st.stack].reverse().map(v => `<div class="stack-item">${esc(v)}</div>`).join('')
            : '<div class="text-muted text-sm" style="padding:8px">Stack rỗng</div>'}
        </div>`;
    }
    if (mode === 'circular-queue') {
      const arr = st.arr || [];
      return `
        <div class="arr-strip">
          ${arr.map((v, i) => {
            const tags = [];
            if (i === st.front) tags.push('F');
            if (i === st.rear) tags.push('R');
            const cls = tags.length ? 'hl-ok' : (v === null ? 'hl-dim' : '');
            return `<div class="arr-cell ${cls}"><span class="arr-cell-idx">[${i}]</span><span class="arr-cell-val">${v === null ? '—' : esc(v)}</span>${tags.length ? `<span class="arr-cell-tag">${tags.join('/')}</span>` : ''}</div>`;
          }).join('')}
        </div>
        <div class="callout mt-2 text-sm mono">m = <strong>${sim.size}</strong> · front = <strong>${st.front}</strong> · rear = <strong>${st.rear}</strong> · count = <strong>${st.count}</strong></div>`;
    }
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
      else if (st.brokenAfter === i) arrow = '<span class="ll-arrow is-cut" title="Liên kết cũ đã bị cắt — chỉ còn nxt giữ đuôi!">✂</span>';
      else if (isRevPhase && i < revEnd) arrow = '<span class="ll-arrow is-rev" title="Mũi tên đã lật ngược sang trái">←</span>';
      return nodeBox + arrow;
    }).join('');
    const rightNull = `<span class="ll-arrow">${isRevPhase && revEnd === list.length - 1 ? '✂' : '→'}</span><div class="ll-slot">${renderTags(list.length)}<span class="badge">NULL</span></div>`;
    const legend = st.phase === 'reverse'
      ? `<div class="teach-legend-row mb-1">
          <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--violet)"></span><code>prev</code> (đã đảo ←)</span>
          <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span><code>cur</code> (đang lật)</span>
          <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--cyan)"></span><code>nxt</code> (giữ đuôi!)</span>
          <span class="text-sm text-muted">✂ = dây cũ đã cắt</span>
         </div>`
      : (st.phase === 'dedup'
        ? `<div class="teach-legend-row mb-1">
            <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span><code>cur</code> (mốc so sánh)</span>
            <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--rose)"></span><code>dup ✗</code> (nút trùng bị bỏ qua &amp; xóa)</span>
           </div>`
        : '');
    const codeTracer = st.codeLines
      ? `<div class="mt-2">${renderMiniCodeTracerHTML(st.codeLines, st.codeLine, st.phase === 'reverse' ? '💻 Dòng code reverseList() đang chạy' : '💻 Dòng code reduceDuplicate() đang chạy')}</div>`
      : '';
    return `${legend}<div class="ll-row ll-ptr-row">${leftNull}${bodyNodes}${rightNull}</div>${codeTracer}`;
  }

  /* ========================================================================
     REUSABLE DEEP VISUAL INSPECTORS FOR CLASSROOM RIGHT STAGE
     (Step Spotlight, Live FIFO Queue, Live LIFO Call Stack, Output Tape,
      Synchronized Mini C++ Code Tracer, Rotation / Formula / Index Anatomy)
     ======================================================================== */
  function renderStepSpotlight(stepIdx, total, title, badge, bodyMd, tone = '') {
    const cls = tone === 'ok' ? 'is-ok' : (tone === 'warn' ? 'is-warn' : '');
    return `
      <div class="teach-step-spotlight ${cls}">
        <div class="teach-spot-head">
          <span>💡 Bước ${stepIdx + 1}/${total}: ${esc(title)}</span>
          ${badge ? `<span class="badge ${tone === 'ok' ? 'badge-emerald' : (tone === 'warn' ? 'badge-amber' : 'badge-cyan')}">${esc(badge)}</span>` : ''}
        </div>
        <div>${fmtMd(bodyMd || '')}</div>
      </div>`;
  }

  function renderQueueTrayHTML(items, title = '📥 Hàng đợi FIFO Queue (Trái = FRONT ra trước · Phải = REAR vào sau)') {
    const list = items || [];
    return `
      <div class="teach-aux-box">
        <div class="teach-aux-head">
          <span>${esc(title)}</span>
          <span class="badge badge-violet">size = ${list.length}</span>
        </div>
        <div class="teach-queue-tray">
          <span class="teach-q-end front">FRONT ◀</span>
          ${list.length
            ? list.map((it, idx) => {
                const obj = typeof it === 'object' && it !== null ? it : { label: String(it), tag: idx === 0 ? 'ra kế' : '' };
                const cls = obj.state === 'new' ? 'is-new' : (idx === 0 ? 'is-front' : '');
                return `
                  <div class="teach-q-cell ${cls}">
                    <span class="teach-q-val">${esc(obj.label)}</span>
                    ${obj.tag ? `<span class="teach-q-tag">${esc(obj.tag)}</span>` : ''}
                  </div>`;
              }).join('')
            : '<span class="text-muted text-sm" style="padding:4px 8px">Queue đang rỗng (empty)</span>'}
          <span class="teach-q-end rear">◀ REAR</span>
        </div>
      </div>`;
  }

  function renderCallStackTrayHTML(items, title = '📚 Ngăn xếp Lời gọi (Call Stack — LIFO · Đỉnh ở trên)') {
    const list = items || [];
    const reversed = [...list].reverse();
    return `
      <div class="teach-aux-box">
        <div class="teach-aux-head">
          <span>${esc(title)}</span>
          <span class="badge badge-amber">depth = ${list.length}</span>
        </div>
        <div class="teach-cstack-tray">
          ${reversed.length
            ? reversed.map((it, i) => {
                const obj = typeof it === 'object' && it !== null ? it : { label: String(it), tag: i === 0 ? '← TOP' : '' };
                const isTop = i === 0;
                return `
                  <div class="teach-cs-frame ${isTop ? 'is-top' : ''}">
                    <span class="teach-cs-fn">${isTop ? '▶ ' : ''}${esc(obj.label)}</span>
                    <span class="teach-cs-phase">${esc(obj.tag || (isTop ? 'TOP' : 'đang chờ'))}</span>
                  </div>`;
              }).join('')
            : '<div class="text-muted text-sm" style="padding:8px;text-align:center">Call Stack rỗng (Đã thoát hết lời gọi!)</div>'}
        </div>
      </div>`;
  }

  function renderOutputTapeHTML(items, label = '🖨 Thứ tự đã thăm (Output):') {
    const list = items || [];
    return `
      <div class="teach-output-tape">
        <strong style="color:var(--text-secondary)">${esc(label)}</strong>
        ${list.length
          ? list.map((v, i) => `<span class="teach-out-chip ${i === list.length - 1 ? 'is-latest' : ''}">${esc(v)}</span>`).join('<span class="text-muted">→</span>')
          : '<span class="text-muted">Chưa in nút nào</span>'}
      </div>`;
  }

  function renderMiniCodeTracerHTML(lines, activeIdx, title = '💻 Dòng C++ đang thực thi') {
    if (!lines || !lines.length) return '';
    return `
      <div class="teach-code-tracer">
        <div class="teach-code-tracer-head">${esc(title)}</div>
        <div class="teach-code-tracer-body">
          ${lines.map((ln, idx) => `
            <div class="teach-ct-line ${idx === activeIdx ? 'is-cur' : ''}">
              <span class="teach-ct-num">${idx === activeIdx ? '▶' : (idx + 1)}</span>
              <span>${esc(ln)}</span>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function getRotationAnatomyHTML(rotRaw) {
    const r = String(rotRaw || '').toUpperCase();
    if (!r) return '';
    if (r.includes('LR')) {
      return `<div class="teach-formula-card"><strong>⚙️ Giải phẫu Xoay Kép LR (Left-Right):</strong> Nút lệch trái (<code>BF = +2</code>) nhưng con trái lại lệch phải (<code>BF = -1</code>) tạo đường gấp khúc. Phải thực hiện 2 bước: <strong>①</strong> Xoay Trái tại con trái để duỗi thẳng thành LL → <strong>②</strong> Xoay Phải tại nút lệch!<pre>node->left = rotateLeft(node->left);\nreturn rotateRight(node);</pre></div>`;
    }
    if (r.includes('RL')) {
      return `<div class="teach-formula-card"><strong>⚙️ Giải phẫu Xoay Kép RL (Right-Left):</strong> Nút lệch phải (<code>BF = -2</code>) nhưng con phải lại lệch trái (<code>BF = +1</code>) tạo đường gấp khúc. Thực hiện 2 bước: <strong>①</strong> Xoay Phải tại con phải để duỗi thẳng thành RR → <strong>②</strong> Xoay Trái tại nút lệch!<pre>node->right = rotateRight(node->right);\nreturn rotateLeft(node);</pre></div>`;
    }
    if (r.includes('LL')) {
      return `<div class="teach-formula-card"><strong>⚙️ Giải phẫu Xoay Đơn Phải (LL → rotateRight):</strong> Nút <code>y</code> lệch trái (<code>BF = +2</code>), con trái <code>x</code> có <code>BF ≥ 0</code>. Đưa <code>x</code> lên làm gốc mới, chuyển cây con <code>T2 = x->right</code> sang làm con trái của <code>y</code> (bảo toàn bất biến BST: <code>x &lt; T2 &lt; y</code>)!<pre>Node* x = y->left;  Node* T2 = x->right;\nx->right = y;       y->left = T2;</pre></div>`;
    }
    if (r.includes('RR')) {
      return `<div class="teach-formula-card"><strong>⚙️ Giải phẫu Xoay Đơn Trái (RR → rotateLeft):</strong> Nút <code>x</code> lệch phải (<code>BF = -2</code>), con phải <code>y</code> có <code>BF ≤ 0</code>. Đưa <code>y</code> lên làm gốc mới, chuyển cây con <code>T2 = y->left</code> sang làm con phải của <code>x</code> (bảo toàn <code>x &lt; T2 &lt; y</code>)!<pre>Node* y = x->right; Node* T2 = y->left;\ny->left = x;        x->right = T2;</pre></div>`;
    }
    if (r.includes('ZIG') || r.includes('ZAG')) {
      return `<div class="teach-formula-card"><strong>🌀 Giải phẫu Splay (${esc(rotRaw)}):</strong> Đẩy nút vừa truy cập lên thẳng <strong>GỐC</strong> theo từng cặp 2 tầng (<code>Zig-Zig</code> / <code>Zag-Zag</code>: xoay <strong>ông-cha trước</strong> rồi mới xoay cha-con; <code>Zig-Zag</code> / <code>Zag-Zig</code>: xoay cha-con 2 lần). Nhờ xoay ông-cha trước, chiều sâu nhánh dài giảm gần một nửa ⇒ Amortized <code>O(log n)</code>!</div>`;
    }
    return '';
  }

  function renderArrayListResizeVisual(sim, stepIdx) {
    const st = sim.steps[stepIdx] || sim.steps[0];
    if (!st) return '';
    const renderCells = (arr, isOld, hlIdx, copiedCount) => `
      <div class="arr-strip">
        ${arr.map((v, i) => {
          const isEmpty = v === null;
          let cls = isEmpty ? 'hl-dim' : '';
          if (!isOld && i === hlIdx) cls = 'hl-ok';
          else if (!isOld && copiedCount && i < copiedCount) cls = 'hl-warn';
          else if (isOld) cls = 'hl-swap';
          return `
            <div class="arr-cell ${cls}">
              <span class="arr-cell-idx">[${i}]</span>
              <span class="arr-cell-val">${isEmpty ? '∅' : esc(v)}</span>
              ${!isOld && i === hlIdx ? '<span class="arr-cell-tag">NEW</span>' : ''}
              ${!isOld && copiedCount && i < copiedCount ? '<span class="arr-cell-tag">COPIED</span>' : ''}
            </div>`;
        }).join('')}
      </div>`;

    const amortized = st.size > 0 ? (st.totalWrites / st.size).toFixed(2) : '0.00';
    return `
      <div class="flex flex-wrap gap-2 mb-2">
        <span class="badge badge-cyan">size = ${st.size}</span>
        <span class="badge badge-violet">capacity = ${st.cap}</span>
        <span class="badge badge-amber">Tổng ghi/copy: ${st.totalWrites} (${st.totalCopies} copy)</span>
        <span class="badge badge-emerald">Bình quân: ${amortized} op/pt (≤ 3 ⇒ O(1))</span>
      </div>
      ${st.oldArr ? `
        <div class="text-sm fw-700 mb-1" style="color:var(--rose)">📦 Khối RAM cũ (Đầy ${st.oldArr.length}/${st.oldArr.length} → chuẩn bị delete[]):</div>
        ${renderCells(st.oldArr, true, -1, 0)}
        <div class="text-sm fw-700 mt-2 mb-1" style="color:var(--emerald)">✨ Khối RAM mới cấp phát gấp đôi (capacity = ${st.cap}, chép ${st.copiedCount} phần tử sang):</div>
      ` : `<div class="text-sm fw-700 mb-1">📦 Khối RAM liên tiếp hiện tại (capacity = ${st.cap} · còn trống ${st.cap - st.size} ô):</div>`}
      ${renderCells(st.arr, false, st.hlIdx, st.copiedCount || 0)}
      ${renderStepSpotlight(stepIdx, sim.steps.length, st.op, st.badge, st.action, st.tone || '')}`;
  }

  /* ========================================================================
     SIMULATION ENGINE DISPATCHER FOR CLASSROOM RIGHT STAGE
     Computes a unified { totalSteps, renderVisual(stageEl, idx), stepsList, getSummary }
     ======================================================================== */
  function buildClassroomSim(cfg) {
    const CL = global.DSAComplexityLinearEngine;
    const SS = global.DSASortSearchEngine;
    const TE = global.DSATreeEngine;
    const HG = global.DSAHeapGraphEngine;
    const VR = global.DSAVisualRenderers;
    const mode = cfg.mode || 'avl';

    // 1. Complexity
    if (mode === 'complexity') {
      if (cfg.modeSel === 'bigo-rank') {
        const nn = Math.max(2, Math.min(1000, Number(cfg.n) || 64));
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
        return {
          totalSteps: 1,
          stepsList: [{ title: `So sánh tại N = ${nn}`, badge: 'Big-O', body: `Tại N = ${nn}: $\\log_2 n = ${Math.log2(nn).toFixed(1)}$, $n \\log_2 n = ${Math.round(nn * Math.log2(nn))}$, $n^2 = ${nn * nn}$, còn $2^n$ bùng nổ vượt ngưỡng tính toán!` }],
          renderVisual(el) {
            el.innerHTML = `
              <div class="callout" style="margin:0 0 10px"><strong>Biểu đồ tốc độ tăng trưởng (thang log₁₀) tại N = ${nn}:</strong></div>
              ${rows.map(r => {
                const pct = r.val === Infinity ? 100 : Math.min(100, Math.max(6, Math.round((Math.log10(Math.max(1, r.val) + 1) / maxLog) * 100)));
                const disp = r.val === Infinity ? '≫ 10⁹ (Tràn)' : (r.val >= 100 ? Math.round(r.val).toLocaleString('en-US') : r.val.toFixed(2));
                return `
                  <div class="bigo-bar-row">
                    <span class="mono fw-700">${r.name}</span>
                    <div class="bigo-bar-track"><div class="bigo-bar-fill" style="width:${pct}%;background:${r.cls}"></div></div>
                    <span class="mono text-sm" style="text-align:right">${disp}</span>
                  </div>`;
              }).join('')}
              ${renderStepSpotlight(0, 1, `Chênh lệch bậc tăng trưởng tại N = ${nn}`, 'Big-O', `Cùng một đầu vào $N = ${nn}$: $O(\\log_2 n)$ chỉ cần **${Math.round(Math.log2(nn))}** bước, $O(n \\log_2 n)$ cần **${Math.round(nn * Math.log2(nn))}** bước, $O(n^2)$ vọt lên **${nn * nn}** bước, còn $O(2^n)$ vượt qua $10^{19}$ bước (không thể chạy nổi trong đời người!).`)}`;
          },
          getSummary: () => `Biểu đồ so sánh Big-O tại N = ${nn}.`
        };
      }
      if (cfg.modeSel === 'loop' || cfg.loopKey) {
        const lp = CL.LOOP_PRESETS[cfg.loopKey] || CL.LOOP_PRESETS.halving_nested;
        const nTest = Number(cfg.n) || 64;
        const ev = typeof lp.evalFn === 'function' ? lp.evalFn(nTest, Number(cfg.k) || 2) : { exact: null, formula: lp.bigO, rows: [] };
        const rows = ev.rows && ev.rows.length ? ev.rows : [{ iter: `N = ${nTest}`, innerCount: ev.exact ?? '—', cum: ev.exact ?? '—' }];
        const maxCum = Math.max(1, Number(rows[rows.length - 1].cum) || 1);
        return {
          totalSteps: rows.length,
          stepsList: rows.map((r, i) => ({
            title: `Lượt ngoài #${i + 1}: ${r.iter}`,
            badge: `+${r.innerCount} bước`,
            body: `Vòng trong chạy **${r.innerCount}** lần ⇒ Cộng dồn đạt **${r.cum}** phép toán (${ev.formula}).`
          })),
          renderVisual(el, idx) {
            const cur = rows[idx] || rows[rows.length - 1];
            const pct = Math.min(100, Math.round((Number(cur.cum || 0) / maxCum) * 100));
            el.innerHTML = `
              <div class="callout" style="margin:0 0 8px">
                <div class="fw-700 mb-1">${esc(lp.name)} <span class="badge badge-emerald">${esc(lp.bigO)}</span></div>
                <pre style="margin:6px 0 0"><code>${esc(lp.code)}</code></pre>
              </div>
              <div class="callout callout-emerald mb-2">${fmtMd(`**Công thức tổng tại N = ${nTest}:** ${ev.formula} (Tổng = **${ev.exact}**)`)}</div>
              <div class="md-table-wrap">
                <table class="data-table mono" style="font-size:12px">
                  <thead><tr><th>Lượt</th><th>Biến vòng ngoài</th><th>Số bước vòng trong</th><th>Cộng dồn</th></tr></thead>
                  <tbody>${rows.map((r, i) => `<tr style="${i === idx ? 'background:var(--cyan-dim);font-weight:800' : (i > idx ? 'opacity:0.42' : '')}"><td>${i === idx ? '▶ ' : ''}${i + 1}</td><td>${esc(r.iter)}</td><td>+${esc(r.innerCount)}</td><td>${esc(r.cum)}</td></tr>`).join('')}</tbody>
                </table>
              </div>
              <div class="bigo-bar-row mt-2"><span class="mono fw-700">Tiến độ tổng</span><div class="bigo-bar-track"><div class="bigo-bar-fill" style="width:${pct}%;background:var(--emerald)"></div></div><span class="mono text-sm" style="text-align:right">${cur.cum}/${ev.exact}</span></div>
              ${renderStepSpotlight(idx, rows.length, `Lượt ngoài #${idx + 1} (${cur.iter})`, `+${cur.innerCount} bước`, `Ở lượt **\`${cur.iter}\`**, vòng lặp trong thực thi đúng **${cur.innerCount}** bước → nâng tổng số thao tác cộng dồn lên **${cur.cum} / ${ev.exact}**. Bấm \`Sau ▶\` để xem cách tổng tiến tới cận **\`${lp.bigO}\`**!`, idx === rows.length - 1 ? 'ok' : '')}`;
          },
          getSummary: (idx) => `Vòng lặp ${lp.name} tại N=${nTest} (bước ${idx + 1}/${rows.length}): ${lp.bigO}, exact=${ev.exact}.`
        };
      }
      if (cfg.modeSel === 'master' || cfg.masterA) {
        const a = Number(cfg.masterA || 2), b = Number(cfg.masterB || 2), d = Number(cfg.masterD ?? 1);
        const res = CL.analyzeMasterTheorem(a, b, d);
        return {
          totalSteps: 1,
          stepsList: [{ title: `Master Theorem Case ${res.caseNum}`, badge: res.bigO, body: res.explanation }],
          renderVisual(el) {
            el.innerHTML = `
              <div class="callout callout-emerald" style="margin:0">
                <div class="fw-700 mb-2">Phương trình: $T(n) = ${a}T(n/${b}) + \\Theta(n^{${d}})$ ⇒ <span class="badge badge-emerald">${esc(res.bigO)}</span></div>
                <div>${fmtMd(res.explanation)}</div>
                <div class="text-sm text-muted mt-2">Ngưỡng cân bằng: $\\log_{${b}}(${a}) = ${Number(res.logba).toFixed(3)}$ vs $d = ${d}$ (Trường hợp ${res.caseNum}).</div>
              </div>`;
          },
          getSummary: () => `Master Theorem T(n)=${a}T(n/${b})+n^${d} ⇒ ${res.bigO}.`
        };
      }
      const fn = resolveRecFn(cfg.fn || 'fibo');
      const res = CL.traceRecursion(fn, cfg.n ?? 5, cfg.k ?? 2);
      const steps = res.steps || [];
      return {
        totalSteps: Math.max(1, steps.length),
        stepsList: steps.map((st, idx) => ({
          title: `${idx + 1}. ${st.title}`,
          badge: st.badge || '',
          tone: st.phase === 'unwind' ? 'ok' : (st.phase === 'base' ? 'warn' : ''),
          body: st.body
        })),
        renderVisual(el, idx) {
          const cur = steps[idx] || steps[0] || {};
          const cs = cur.callStack || [];
          const stackIds = cs.map(f => f.id).filter(id => id !== undefined);
          const tone = cur.phase === 'unwind' ? 'ok' : (cur.phase === 'base' ? 'warn' : '');
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-emerald">Kết quả: ${esc(res.result)}</span>
              <span class="badge badge-cyan">Tổng lời gọi: ${res.totalCalls}</span>
              <span class="badge badge-violet">Max Call Stack: ${res.maxDepth}</span>
              <span class="badge badge-amber">${esc(res.complexity)}</span>
            </div>
            <div class="teach-legend-row">
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Đang thực thi (TOP)</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--violet)"></span>Đang treo trên Call Stack</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Base Case / Lá</span>
            </div>
            <div id="teach-sim-rec-svg"></div>
            ${renderStepSpotlight(idx, Math.max(1, steps.length), cur.title || 'Đệ quy', cur.badge || '', cur.body || '', tone)}
            <div class="teach-aux-grid single">
              ${renderCallStackTrayHTML(cs, '📚 Bộ nhớ Call Stack trực tiếp tại bước này (LIFO — Khung đang chạy ở ĐỈNH)')}
            </div>
            ${cur.outputSoFar ? `<div class="teach-output-tape"><strong>🖨 Kết quả / Output tính tới bước này:</strong> <span class="teach-out-chip is-latest">${esc(cur.outputSoFar)}</span></div>` : ''}
            ${res.formula ? `<div class="callout mt-2">${fmtMd(res.formula)}</div>` : ''}`;
          VR.renderRecursionTreeSVG($('teach-sim-rec-svg'), res, { activeNodeId: cur.activeNodeId, stackIds });
        },
        getSummary: (idx) => {
          const cur = steps[idx] || {};
          return `Đệ quy ${fn}(${cfg.n ?? 5}): kết quả=${res.result}, calls=${res.totalCalls}, bước ${idx + 1}/${steps.length} (${cur.title || ''}).`;
        }
      };
    }

    // 2. Linear (including NEW ArrayList RAM Doubling!)
    if (mode === 'linear') {
      const lm = cfg.linMode || 'infix-postfix';
      if (lm === 'arraylist-resize') {
        const sim = CL.simulateArrayListResize(cfg.input || '10,20,30,40,50,60');
        return {
          totalSteps: Math.max(1, sim.steps.length),
          stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.op}`, badge: st.badge || '', tone: st.tone || '', body: st.action })),
          renderVisual(el, idx) {
            el.innerHTML = renderArrayListResizeVisual(sim, idx);
          },
          getSummary: (idx) => {
            const st = sim.steps[idx];
            return `ArrayList Resize (bước ${idx + 1}/${sim.steps.length}): size=${st.size}, cap=${st.cap} — ${st.action}`;
          }
        };
      }
      let sim;
      if (lm === 'prefix-eval' || lm === 'postfix-eval' || lm === 'eval-prefix') {
        sim = CL.evaluatePrefixOrPostfix(cfg.input, lm === 'prefix-eval' ? 'prefix' : (lm === 'postfix-eval' ? 'postfix' : 'auto'));
      } else if (lm === 'brackets') {
        sim = CL.traceBrackets(cfg.input);
      } else if (lm === 'circular-queue') {
        const p = String(cfg.param || '6;0;-1;').split(';');
        sim = CL.simulateCircularQueue(Number(p[0]) || 6, Number(p[1]) || 0, Number(p[2]) ?? -1, p[3] ? p[3].split(',').map(x => x.trim()).filter(Boolean) : [], cfg.input);
      } else if (lm === 'linked-list') {
        sim = CL.simulateLinkedList(cfg.input);
      } else {
        sim = CL.infixToPostfix(cfg.input);
      }
      return {
        totalSteps: Math.max(1, (sim.steps || []).length),
        stepsList: (sim.steps || []).map((st, i) => ({ title: `${i + 1}. ${st.op || st.token || st.ch || 'Bước'}`, badge: '', body: st.action || '' })),
        renderVisual(el, idx) {
          const st = sim.steps[idx] || sim.steps[0] || {};
          el.innerHTML = renderLinearVisualCompact(lm, sim, idx) +
            renderStepSpotlight(idx, Math.max(1, sim.steps.length), st.op || `Xử lý token "${st.token || st.ch || ''}"`, lm.toUpperCase(), st.action || '', st.tone || '');
        },
        getSummary: (idx) => {
          const st = sim.steps[idx];
          return `Linear (${lm}, bước ${idx + 1}/${sim.steps.length}): ${st ? st.action : ''}`;
        }
      };
    }

    // 3. Sort
    if (mode === 'sort') {
      const sim = SS.simulateSort(cfg.algo || 'quick-mid', cfg.arr || '22,67,13,99,4,35,44,64,17,18', { gaps: cfg.gaps || '3,1' });
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.slice(0, 80).map((st, i) => ({ title: `${i + 1}. ${st.badge || 'Bước'}`, badge: '', body: `${st.desc}\n\`[${st.arr.join(', ')}]\`` })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          const tone = (cur.swap && cur.swap.length) ? 'warn' : ((cur.sorted && cur.sorted.length === cur.arr.length) ? 'ok' : '');
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">${esc(sim.algo)}</span>
              <span class="badge badge-amber">Tổng So sánh: ${sim.comparisons}</span>
              <span class="badge badge-rose">Tổng Hoán đổi: ${sim.swaps}</span>
            </div>
            <div id="teach-sim-bars"></div>
            ${renderStepSpotlight(idx, sim.steps.length, cur.badge || 'Trạng thái mảng', `Mảng [${cur.arr.length} pt]`, `${cur.desc}\n\n**Trạng thái hiện tại:** \`[${cur.arr.join(', ')}]\``, tone)}
            <div class="mt-2" id="teach-sim-passes"></div>`;
          VR.renderSortVisual($('teach-sim-bars'), $('teach-sim-passes'), sim, idx);
        },
        getSummary: (idx) => {
          const st = sim.steps[idx];
          return `Sorting (${sim.algo}, bước ${idx + 1}/${sim.steps.length}): [${st ? st.arr.join(', ') : ''}] — ${st ? st.desc : ''}`;
        }
      };
    }

    // 4. Search
    if (mode === 'search') {
      const sim = SS.simulateSearch(cfg.algo || 'interpolation', cfg.arr, cfg.target, cfg.block || 4);
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({ title: `Bước ${i + 1} (pos=${st.probe >= 0 ? st.probe : '—'})`, badge: st.hit ? 'FOUND ✓' : `#${st.comparisons} cmp`, body: st.desc })),
        renderVisual(el, idx) {
          const st = sim.steps[idx] || sim.steps[0] || {};
          const spanLen = (st.hi >= st.lo) ? (st.hi - st.lo + 1) : 0;
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">${esc(sim.algo.toUpperCase())}</span>
              <span class="badge badge-violet">Khoảng xét: [${st.lo ?? 0}..${st.hi ?? 0}] (${spanLen} ô)</span>
              <span class="badge ${sim.foundIdx >= 0 ? 'badge-emerald' : 'badge-rose'}">Tìm ${sim.target}: ${sim.foundIdx >= 0 ? `index ${sim.foundIdx}` : 'Không thấy'} (${sim.comparisons} so sánh)</span>
            </div>
            <div id="teach-sim-srch"></div>
            ${renderStepSpotlight(idx, Math.max(1, sim.steps.length), st.probe >= 0 ? `Dò vị trí pos = ${st.probe} (a[${st.probe}] = ${sim.arr[st.probe]})` : 'Kiểm tra biên', st.hit ? 'FOUND ✓' : `So sánh #${st.comparisons || idx + 1}`, st.desc || '', st.hit ? 'ok' : '')}`;
          VR.renderSearchVisual($('teach-sim-srch'), sim, idx);
        },
        getSummary: (idx) => {
          const st = sim.steps[idx];
          return `Search (${sim.algo}, target=${sim.target}, bước ${idx + 1}/${sim.steps.length}): ${st ? st.desc : ''}`;
        }
      };
    }

    // 5. Hash
    if (mode === 'hash') {
      const sim = SS.simulateHash(cfg);
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.op}`, badge: st.collided ? 'ĐỤNG ĐỘ' : (st.placedIdx >= 0 ? `Khe ${st.placedIdx}` : ''), body: st.desc })),
        renderVisual(el, idx) {
          const st = sim.steps[idx] || sim.steps[0] || {};
          const probes = st.probes || [];
          const occupiedCount = st.table ? st.table.filter(x => x !== null && x !== 'DEL').length : (st.buckets ? st.buckets.reduce((s, b) => s + b.length, 0) : 0);
          const alpha = (occupiedCount / Math.max(1, sim.M)).toFixed(2);
          const probeChain = probes.length
            ? `<div class="teach-output-tape"><strong>🔎 Chuỗi khe đã dò (Probe Sequence):</strong> ${probes.map((p, k) => `<span class="teach-out-chip ${p === st.placedIdx ? '' : 'is-latest'}">[${p}]${p === st.placedIdx ? ' ✓' : ' ⚡'}</span>`).join('<span class="text-muted">→</span>')}</div>`
            : '';
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">M = ${sim.M}</span>
              <span class="badge badge-violet">${esc(sim.method.toUpperCase())}</span>
              <span class="badge badge-emerald">α = ${occupiedCount}/${sim.M} = ${alpha}</span>
              <span class="badge badge-amber">Tổng đụng độ: ${sim.totalCollisions}</span>
            </div>
            <div id="teach-sim-hash"></div>
            ${probeChain}
            ${renderStepSpotlight(idx, Math.max(1, sim.steps.length), st.op || 'Băm khóa', st.collided ? '⚡ ĐỤNG ĐỘ' : (st.placedIdx >= 0 ? `✓ Khe ${st.placedIdx}` : ''), st.desc || '', st.collided ? 'warn' : 'ok')}`;
          VR.renderHashVisual($('teach-sim-hash'), sim, idx);
        },
        getSummary: (idx) => {
          const st = sim.steps[idx];
          return `Hash (${sim.method}, M=${sim.M}, bước ${idx + 1}/${sim.steps.length}): ${st ? st.desc : ''}`;
        }
      };
    }

    // 6A. NEW: Step-by-Step Tree Traversal (BFS + Live Queue & DFS NLR/LNR/LRN + Live Call Stack!)
    if (mode === 'tree-traversal') {
      const algo = String(cfg.algo || 'bfs').toLowerCase();
      const sim = TE.simulateTreeTraversal(cfg.tree || cfg.insert || '50,30,70,20,40,60,80', algo);
      const isBFS = algo === 'bfs';
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({
          title: `${i + 1}. ${st.op}`,
          badge: st.badge || '',
          tone: st.tone || '',
          body: st.detail || st.desc
        })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          const orderMap = {};
          (cur.output || []).forEach((k, i) => { orderMap[String(k)] = i + 1; });
          const auxTray = isBFS
            ? renderQueueTrayHTML(cur.auxItems, '📥 Hàng đợi FIFO Queue (Đẩy con vào REAR · Lấy cha từ FRONT)')
            : renderCallStackTrayHTML(cur.auxItems, `📚 Call Stack đệ quy ${algo.toUpperCase()} (Khung đang chạy ở ĐỈNH)`);
          const codeTitle = isBFS
            ? '💻 Dòng code BFS (Queue) đang chạy'
            : `💻 Dòng code Đệ quy ${algo.toUpperCase()} đang chạy`;

          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-violet">${isBFS ? '🌊 BFS — Level-Order (Queue FIFO)' : `📚 DFS Đệ quy ${algo.toUpperCase()} (Call Stack LIFO)`}</span>
              <span class="badge badge-cyan">Đã thăm: ${(cur.output || []).length} / ${sim.info.nodeCount} nút</span>
              <span class="badge badge-emerald">${isBFS ? `Max Queue: ${sim.maxAuxSize}` : `Max Call Stack: ${sim.maxAuxSize} (= H)`}</span>
            </div>
            <div class="teach-legend-row">
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Nút đang xử lý</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--violet)"></span>${isBFS ? 'Đang chờ trong Queue' : 'Đang đóng băng trên Call Stack'}</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Đã in ra Output (#thứ tự)</span>
            </div>
            <div class="dsa-svg-stage" id="teach-sim-svg"></div>
            ${renderOutputTapeHTML(cur.output, `🖨 Dãy kết quả ${algo.toUpperCase()} tính đến bước ${idx + 1}:`)}
            ${renderStepSpotlight(idx, sim.steps.length, cur.op, cur.badge, cur.detail || cur.desc, cur.tone || '')}
            <div class="teach-aux-grid">
              ${auxTray}
              ${renderMiniCodeTracerHTML(sim.codeLines, cur.codeLine, codeTitle)}
            </div>`;
          VR.renderBinaryTreeSVG($('teach-sim-svg'), sim.root, {
            active: cur.active || [],
            queued: cur.queued || [],
            visited: cur.visited || [],
            orderMap
          });
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          const auxStr = (cur.auxItems || []).map(x => x.label).join(', ');
          return `Tree ${algo.toUpperCase()} (bước ${idx + 1}/${sim.steps.length}): ${cur.op}. ${isBFS ? 'Queue' : 'Call Stack'}=[${auxStr}]. Output=[${(cur.output || []).join(' ')}].`;
        }
      };
    }

    // 6B. NEW: Step-by-Step BST Search with Visual Subtree Pruning!
    if (mode === 'bst-search') {
      const sim = TE.simulateBSTSearch(cfg.tree || cfg.insert || '50,30,70,20,40,60,80', cfg.target ?? 40);
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({
          title: `${i + 1}. ${st.op}`,
          badge: st.badge || '',
          tone: st.tone || '',
          body: st.detail || st.desc
        })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">🔍 Tìm target = ${esc(sim.target)}</span>
              <span class="badge ${sim.found ? 'badge-emerald' : 'badge-rose'}">${sim.found ? `TÌM THẤY (${sim.comparisons} so sánh)` : `KHÔNG THẤY (${sim.comparisons} so sánh)`}</span>
              <span class="badge badge-violet">Đường đi: ${(cur.path || []).join(' → ') || '—'}</span>
            </div>
            <div class="teach-legend-row">
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Nút đang so sánh (cur)</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Đường đi đã qua</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--text-muted);opacity:0.4"></span>Nhánh bị cắt bỏ (không cần xét!)</span>
            </div>
            <div class="dsa-svg-stage" id="teach-sim-svg"></div>
            ${renderStepSpotlight(idx, sim.steps.length, cur.op, cur.badge, cur.detail || cur.desc, cur.tone || '')}
            <div class="mt-2">${renderMiniCodeTracerHTML(sim.codeLines, cur.codeLine, '💻 Dòng code searchBST() đang thực thi')}</div>`;
          VR.renderBinaryTreeSVG($('teach-sim-svg'), sim.root, {
            active: cur.active || [],
            visited: cur.path || [],
            pruned: cur.pruned || []
          });
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          return `BST Search target=${sim.target} (bước ${idx + 1}/${sim.steps.length}): ${cur.op} — ${cur.desc}`;
        }
      };
    }

    // 6B-2. Step-by-Step BST 2-Child Delete Trace (1 Left -> All Right -> Copy -> Delete!)
    if (mode === 'bst-delete-trace') {
      const sim = TE.simulateBSTDeleteTrace(cfg.init || '50,30,70,20,40,60,80,35,45', cfg.target ?? 50);
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({
          title: `${i + 1}. ${st.op}`,
          badge: st.badge || '',
          tone: st.tone || '',
          body: st.desc
        })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-rose">✂ Xóa nút ${esc(sim.target)} (Max-Left Predecessor)</span>
              <span class="badge badge-cyan">Bước ${idx + 1}/${sim.steps.length}</span>
            </div>
            <div class="teach-legend-row">
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Con trỏ đang xét (<code>cur</code> / <code>pred</code>)</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Đường đi 1 Trái → Hết Phải</span>
            </div>
            <div class="dsa-svg-stage" id="teach-sim-svg"></div>
            ${renderStepSpotlight(idx, sim.steps.length, cur.op, cur.badge, cur.desc, cur.tone || '')}
            <div class="mt-2">${renderMiniCodeTracerHTML(sim.codeLines, cur.codeLine, '💻 Dòng code bstDelete(target) đang thực thi')}</div>`;
          VR.renderBinaryTreeSVG($('teach-sim-svg'), cur.tree, VR.treeStepOpts(cur));
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          return `BST Delete Trace (${sim.target}, bước ${idx + 1}/${sim.steps.length}): ${cur.op} — ${cur.desc}`;
        }
      };
    }

    // 6C. BST / Tree-Reconstruct (with Growing Partial Tree & Color-Coded Split Bar!)
    if (mode === 'bst' || mode === 'tree-reconstruct') {
      let sim;
      if (mode === 'tree-reconstruct') {
        const rt = cfg.rtype || 'pre-in';
        const res = rt === 'in-post'
          ? TE.reconstructFromInPost(cfg.seq1, cfg.seq2)
          : (rt === 'post-bst' ? TE.reconstructBSTFromPost(cfg.seq1) : TE.reconstructFromPreIn(cfg.seq1, cfg.seq2));
        sim = {
          steps: res.error
            ? [{ op: 'LỖI', tree: null, highlight: [], desc: res.error }]
            : (res.steps && res.steps.length
              ? res.steps
              : [{ op: rt.toUpperCase(), tree: res.root, highlight: res.root ? [res.root.key] : [], desc: `Khôi phục cây theo **${rt.toUpperCase()}**.` }])
        };
      } else if (cfg.submode === 'bracket' || cfg.bracket) {
        const root = TE.parseBracketTree(cfg.bracket);
        const info = TE.analyzeBinaryTree(root);
        sim = { steps: [{ op: 'Cấu trúc Cây', tree: root, highlight: root ? [root.key] : [], desc: `Cây gồm **${info.nodeCount}** nút, chiều cao **H = ${info.height}** (1-based), gồm **${info.leaves.length}** nút lá (\`${info.leaves.join(', ')}\`, tổng = **${info.leafSum}**).` }] };
      } else {
        sim = TE.simulateBST(cfg.insert || '50,30,70', cfg.del || '', cfg.strat || 'pred');
      }
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.op}`, badge: st.badge || '', tone: st.tone || '', body: st.desc })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBinaryTree(cur.tree);
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">N = ${info.nodeCount}</span>
              <span class="badge badge-emerald">H = ${info.height} (1-based)</span>
              <span class="badge ${info.isBST ? 'badge-emerald' : 'badge-rose'}">${info.isBST ? 'BST ✓' : 'Binary Tree'}</span>
            </div>
            <div class="dsa-svg-stage" id="teach-sim-svg"></div>
            ${VR.renderReconstructSplitHTML(cur)}
            ${renderStepSpotlight(idx, sim.steps.length, cur.op, cur.badge || `H = ${info.height}`, cur.desc || '', cur.tone || '')}
            ${renderTreeSummaryCompact(info)}`;
          VR.renderBinaryTreeSVG($('teach-sim-svg'), cur.tree, VR.treeStepOpts(cur));
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBinaryTree(cur.tree);
          return `BST/Tree (bước ${idx + 1}/${sim.steps.length}): N=${info.nodeCount}, H=${info.height}, NLR=[${info.nlr.join(' ')}]. ${cur.desc}`;
        }
      };
    }

    // 7. AVL & Splay (with Live Rotation Spine, Curved Pivot Arrows, Role Tags & Split Forest!)
    if (mode === 'avl' || mode === 'splay') {
      const isAVL = mode === 'avl';
      const sim = isAVL
        ? TE.simulateAVL(cfg.ops || '', cfg.del || '', cfg.init || '')
        : TE.simulateSplay(cfg.ops || '', cfg.del || '', cfg.init || '', cfg.splayMode || cfg.deleteMode || 'bottom-up');
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({
          title: `${i + 1}. ${st.op}`,
          badge: st.badge || st.rotation || '',
          tone: st.tone || (st.rotation ? 'warn' : ''),
          body: st.desc
        })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBinaryTree(cur.tree);
          const rotTag = cur.rotation || (cur.badge && /ZIG|ZAG|LL|RR|LR|RL/i.test(cur.badge) ? cur.badge : '');
          const legendHtml = isAVL
            ? `<div class="teach-legend-row">
                 <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--rose)"></span>Nút lệch <code>|BF|=2</code> (<code>z</code>)</span>
                 <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Trục xoay / Nút <code>y</code></span>
                 <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--violet)"></span>Cây con <code>T</code> dời cha</span>
                 <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Đỉnh mới / Cân bằng ✓</span>
               </div>`
            : `<div class="teach-legend-row">
                 <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--rose)"></span>Trục xoay (<code>g</code> hoặc <code>p</code>)</span>
                 <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Nút <code>x</code> đang đẩy lên Gốc</span>
                 <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Đã lên Gốc ✓</span>
               </div>`;
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">N = ${info.nodeCount} · H = ${info.height}</span>
              <span class="badge ${rotTag || cur.tone === 'warn' ? 'badge-amber' : 'badge-emerald'}">${esc(cur.badge || rotTag || (isAVL ? 'Cân bằng AVL ✓ (|BF| ≤ 1)' : 'Splay Tree'))}</span>
            </div>
            ${legendHtml}
            <div class="dsa-svg-stage" id="teach-sim-svg"></div>
            ${renderStepSpotlight(idx, sim.steps.length, cur.op, cur.badge || rotTag || (isAVL ? 'Cân bằng' : 'Splay'), cur.desc || '', cur.tone || (rotTag ? 'warn' : 'ok'))}
            ${getRotationAnatomyHTML(rotTag)}
            ${renderTreeSummaryCompact(info)}`;
          VR.renderBinaryTreeSVG($('teach-sim-svg'), cur.tree, VR.treeStepOpts(cur, { showBF: isAVL, showHeight: isAVL }));
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBinaryTree(cur.tree);
          return `${isAVL ? 'AVL' : 'Splay'} (bước ${idx + 1}/${sim.steps.length}): H=${info.height}, NLR=[${info.nlr.join(' ')}], rot=${cur.rotation || '—'}. ${cur.desc}`;
        }
      };
    }

    // 8. B-Tree / M-Way Tree (with Overflow/Median Split & Underflow/Borrow/Merge Frames!)
    if (mode === 'btree') {
      const order = Number(cfg.order) || 3;
      const rMin = cfg.rMin ?? 10, rMax = cfg.rMax ?? 30;
      const sim = TE.simulateBTree(order, cfg.insert ?? '', cfg.del || '', rMin, rMax, cfg.init || '');
      const minK = Math.ceil(order / 2) - 1;
      const maxK = order - 1;
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.op}`, badge: st.badge || (st.split ? 'SPLIT' : ''), tone: st.tone || (st.split ? 'warn' : ''), body: st.desc })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBTree(cur.tree, sim.order, rMin, rMax);
          const rKeys = (cur.tree && cur.tree.keys) ? cur.tree.keys : [];
          const rangeNodes = info.rangeNodes || [];
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-violet">B-Tree bậc m = ${sim.order} (khóa/nút: ${minK}..${maxK})</span>
              <span class="badge badge-emerald">h = ${info.height} · ${info.nodeCount} nút · ${info.keyCount ?? 0} khóa</span>
              <span class="badge badge-amber">Splits: ${sim.totalSplits}</span>
            </div>
            <div class="teach-legend-row">
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--rose)"></span>Nút TRÀN (&gt;${maxK}) / THIẾU (&lt;${minK})</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Trung vị đẩy lên (↑) / Cầu Cha</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Nút vừa chèn / tách / gộp ✓</span>
            </div>
            <div class="dsa-svg-stage" id="teach-sim-svg"></div>
            ${renderStepSpotlight(idx, sim.steps.length, cur.op, cur.badge || (cur.split ? '⚡ SPLIT' : `m=${sim.order}`), cur.desc || '', cur.tone || (cur.split ? 'warn' : ''))}
            ${cur.split ? `<div class="teach-formula-card"><strong>✂️ Cơ chế Tách nút (SPLIT) trên B-Tree m = ${sim.order}:</strong> Khi nút chạm ngưỡng tràn <strong>${sim.order} khóa</strong> (vượt tối đa ${maxK}), rút <strong>khóa trung vị (median ↑)</strong> đẩy lên Cha, chia 2 nửa còn lại thành nút Trái &amp; nút Phải (mỗi nửa ≥ ${minK} khóa) → cây chỉ tăng chiều cao khi chính <strong>Gốc</strong> bị tách!</div>` : ''}
            <div class="callout mt-2 text-sm">
              <div><strong>Gốc:</strong> <code>[${rKeys.join(', ')}]</code> · <strong>Lá:</strong> <code class="mono">${esc((info.leafKeys || []).join(', '))}</code></div>
              <div class="mt-1"><strong>Nút có tổng ∈ [${rMin}, ${rMax}] (${rangeNodes.length}):</strong> ${rangeNodes.map(n => `<code>[${n.keys.join(',')}]</code>(${n.sum})`).join(' · ') || '—'}</div>
            </div>`;
          VR.renderBTreeSVG($('teach-sim-svg'), cur.tree, VR.btreeStepOpts(cur));
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          return `B-Tree m=${sim.order} (bước ${idx + 1}/${sim.steps.length}): ${cur.op} — ${cur.desc}`;
        }
      };
    }

    // 9. Heap (with Live Index-Math Parent/Left/Right Inspector + Compare/Swap Legend!)
    if (mode === 'heap') {
      const sim = HG.simulateHeap(cfg.type || 'max', cfg.build || 'floyd', cfg.arr || '1,3,5,4,6', cfg.ops || '');
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.badge || st.op || 'Bước'}`, badge: (st.swap && st.swap.length) ? 'SWAP ⇅' : ((st.compare && st.compare.length) ? 'SO SÁNH' : ''), tone: st.tone || '', body: st.desc })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          const arr = cur.arr || [];
          const focusIdx = (cur.swap && cur.swap.length) ? cur.swap[0]
            : ((cur.compare && cur.compare.length) ? cur.compare[0]
            : ((cur.active && cur.active.length) ? cur.active[0] : 0));
          const pIdx = focusIdx > 0 ? Math.floor((focusIdx - 1) / 2) : -1;
          const lIdx = 2 * focusIdx + 1 < arr.length ? 2 * focusIdx + 1 : -1;
          const rIdx = 2 * focusIdx + 2 < arr.length ? 2 * focusIdx + 2 : -1;
          const mathCard = arr.length ? `
            <div class="teach-formula-card mono">
              <strong>🧮 Ánh xạ chỉ số đang xét tại <code>i = ${focusIdx}</code> (<code>a[${focusIdx}] = ${arr[focusIdx]}</code>):</strong><br>
              • Cha <code>⌊(i-1)/2⌋</code> = ${pIdx >= 0 ? `<code>a[${pIdx}] = ${arr[pIdx]}</code>` : '<code>— (là gốc)</code>'} ·
              Con trái <code>2i+1</code> = ${lIdx >= 0 ? `<code>a[${lIdx}] = ${arr[lIdx]}</code>` : '<code>NULL</code>'} ·
              Con phải <code>2i+2</code> = ${rIdx >= 0 ? `<code>a[${rIdx}] = ${arr[rIdx]}</code>` : '<code>NULL</code>'}
            </div>` : '';
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-emerald">${sim.type === 'max' ? 'Max-Heap' : 'Min-Heap'} (${sim.buildMode})</span>
              <span class="badge badge-amber">Tổng Swaps: ${sim.totalSwaps}</span>
            </div>
            <div class="teach-legend-row">
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Đang so sánh cha–con</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--rose)"></span>Hoán đổi (<code>⇅</code>)</span>
              <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Đã chuẩn Heap / Nút lá</span>
            </div>
            <div class="dsa-svg-stage mb-2" id="teach-sim-svg"></div>
            <div id="teach-sim-strip"></div>
            ${mathCard}
            ${renderStepSpotlight(idx, sim.steps.length, cur.badge || cur.op || 'Cập nhật Heap', (cur.swap && cur.swap.length) ? '⇅ SWAP' : ((cur.compare && cur.compare.length) ? 'SO SÁNH' : 'HEAPIFY'), cur.desc || '', cur.tone || ((cur.swap && cur.swap.length) ? 'warn' : 'ok'))}`;
          VR.renderHeapVisual($('teach-sim-svg'), $('teach-sim-strip'), cur);
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          return `${sim.type}-Heap (bước ${idx + 1}/${sim.steps.length}): mảng=[${cur.arr.join(', ')}] — ${cur.desc}`;
        }
      };
    }

    // 10. Graph (with LIVE Auxiliary Queue / Call Stack / DSU / Cut / Relaxed & Cycle Edges!)
    const sim = HG.simulateGraph(cfg.algo || 'kruskal', cfg.edges || 'A B 1\nB C 2', {
      directed: !!cfg.directed, start: cfg.start || '', target: cfg.target || ''
    });
    return {
      totalSteps: Math.max(1, sim.steps.length),
      stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.badge || 'Bước'}`, badge: '', tone: st.tone || '', body: st.desc })),
      renderVisual(el, idx) {
        const cur = sim.steps[idx] || sim.steps[0];
        const stateParts = [];
        const stepOrder = cur.order || [];
        if (stepOrder.length) stateParts.push(renderOutputTapeHTML(stepOrder, '🗺 Thứ tự duyệt / kết quả tới bước này:'));
        if (cur.dsuSets && cur.dsuSets.length) {
          stateParts.push(`<div class="callout text-sm mt-2" style="margin-bottom:0"><strong>🧩 Các thành phần DSU (Union-Find):</strong> <code class="mono">${esc(cur.dsuSets.join('  '))}</code></div>`);
        }
        if (cur.cutCandidates && cur.cutCandidates.length) {
          stateParts.push(`<div class="callout text-sm mt-2" style="margin-bottom:0"><strong>✂️ Cạnh ứng viên băng qua lát cắt Prim (tăng dần):</strong> <code class="mono">${esc(cur.cutCandidates.slice(0, 7).map(e => `(${e.u},${e.v}:${e.w})`).join(' · '))}${cur.cutCandidates.length > 7 ? ' …' : ''}</code></div>`);
        }
        if (sim.mstEdges && sim.mstEdges.length && (sim.algo === 'kruskal' || sim.algo === 'prim')) {
          const pickedCount = (cur.treeEdges || []).length;
          stateParts.push(`<div class="callout text-sm mt-2" style="margin-bottom:0"><strong>🌲 Tiến độ MST:</strong> Đã chọn <strong>${pickedCount} / ${Math.max(0, sim.graph.vertices.length - 1)}</strong> cạnh · Tổng trọng số MST cuối = <strong>${sim.mstWeight}</strong></div>`);
        }
        if (cur.dist) {
          const vs = Object.keys(cur.dist);
          stateParts.push(`<div class="md-table-wrap mt-2"><table class="data-table mono" style="font-size:11.5px"><thead><tr><th>Đỉnh</th>${vs.map(v => `<th>${esc(v)}</th>`).join('')}</tr></thead><tbody><tr><td><strong>dist</strong></td>${vs.map(v => `<td style="${(cur.activeNodes || []).includes(v) ? 'background:var(--amber-dim);font-weight:800' : ((cur.queuedNodes || []).includes(v) ? 'background:var(--cyan-dim);font-weight:800' : '')}">${cur.dist[v] === Infinity ? '∞' : cur.dist[v]}</td>`).join('')}</tr>${cur.prev ? `<tr><td><strong>prev</strong></td>${vs.map(v => `<td>${cur.prev[v] ? esc(cur.prev[v]) : '—'}</td>`).join('')}</tr>` : ''}</tbody></table></div>`);
        }
        if (cur.indeg) {
          const vs = Object.keys(cur.indeg);
          stateParts.push(`<div class="md-table-wrap mt-2"><table class="data-table mono" style="font-size:11.5px"><thead><tr><th>Đỉnh</th>${vs.map(v => `<th>${esc(v)}</th>`).join('')}</tr></thead><tbody><tr><td><strong>in-deg</strong></td>${vs.map(v => `<td style="${cur.indeg[v] === 0 ? 'color:var(--emerald);font-weight:800' : ''}">${cur.indeg[v]}</td>`).join('')}</tr></tbody></table></div>`);
        }

        let auxTrayHtml = '';
        if (cur.auxLabel) {
          const isQueue = /queue/i.test(cur.auxLabel);
          const items = (cur.auxData || []).map((v, i) => ({
            label: String(v),
            tag: isQueue ? (i === 0 ? 'FRONT' : (i === (cur.auxData.length - 1) ? 'REAR' : '')) : (i === cur.auxData.length - 1 ? 'TOP' : '')
          }));
          auxTrayHtml = `<div class="mt-2">${isQueue
            ? renderQueueTrayHTML(items, `📥 ${cur.auxLabel} (FIFO — Lấy từ đầu, đẩy vào cuối)`)
            : renderCallStackTrayHTML(items, `📚 ${cur.auxLabel} (LIFO — Khung đang chạy ở ĐỈNH)`)}</div>`;
        }

        el.innerHTML = `
          <div class="flex flex-wrap gap-2 mb-2">
            <span class="badge badge-violet">${esc(sim.algo.toUpperCase())}</span>
            <span class="badge badge-cyan">|V|=${sim.graph.vertices.length} · |E|=${sim.graph.edges.length} · ${sim.graph.directed ? 'Có hướng' : 'Vô hướng'}</span>
          </div>
          <div class="teach-legend-row">
            <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Đang xét</span>
            <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--violet)"></span>Chờ Queue / Stack / Vừa Relax</span>
            <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--emerald)"></span>Đã chốt / Cây duyệt &amp; MST (#thứ tự)</span>
            ${sim.algo === 'kruskal' ? '<span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--rose)"></span>Bỏ qua (tạo chu trình ✗)</span>' : ''}
          </div>
          <div class="dsa-svg-stage mb-2" id="teach-sim-svg"></div>
          ${renderStepSpotlight(idx, sim.steps.length, cur.badge || sim.algo.toUpperCase(), sim.algo.toUpperCase(), cur.desc || '', cur.tone || '')}
          ${auxTrayHtml}
          ${stateParts.join('')}`;
        VR.renderGraphSVG($('teach-sim-svg'), sim.graph, cur);
      },
      getSummary: (idx) => {
        const cur = sim.steps[idx] || sim.steps[0];
        return `Graph ${sim.algo.toUpperCase()} (bước ${idx + 1}/${sim.steps.length}): ${cur.desc}`;
      }
    };
  }

  /* ========================================================================
     MAIN CONTROLLER: FULLSCREEN CLASSROOM + BOTTOM-RIGHT GEMINI DRAWER
     ======================================================================== */
  function init() {
    const TC = global.TeachingCurriculumData;
    const GT = global.GeminiTutor;
    const CE = global.DSACodingExercises;
    const CR = global.DSACodeRunner;
    const VT = global.DSAVisualTips;
    const LC = global.DSALeetCodeData;
    const overlay = $('teach-overlay');
    if (!TC || !overlay) return;

    const CODE_SOLVED_KEY = 'hcmut_dsa_sim_code_solved_v1';
    const CODE_DRAFTS_KEY = 'hcmut_dsa_sim_code_drafts_v1';
    const LESSONS_DONE_KEY = 'hcmut_dsa_sim_lessons_done_v1';
    const TIPS_DONE_KEY = 'hcmut_dsa_sim_tips_done_v1';

    function loadJsonSet(key) {
      try {
        const raw = localStorage.getItem(key);
        const arr = raw ? JSON.parse(raw) : [];
        return new Set(Array.isArray(arr) ? arr : []);
      } catch (_) { return new Set(); }
    }
    function saveJsonSet(key, setObj) {
      try { localStorage.setItem(key, JSON.stringify([...setObj])); } catch (_) {}
    }
    function loadJsonObj(key) {
      try {
        const raw = localStorage.getItem(key);
        const obj = raw ? JSON.parse(raw) : {};
        return (obj && typeof obj === 'object') ? obj : {};
      } catch (_) { return {}; }
    }
    function saveJsonObj(key, obj) {
      try { localStorage.setItem(key, JSON.stringify(obj)); } catch (_) {}
    }

    const moduleSel = $('teach-module-select');
    const roadmapEl = $('teach-roadmap-bar');
    const lessonScroll = $('teach-lesson-scroll');
    const progressLabel = $('teach-progress-label');
    const prevStageBtn = $('teach-prev-stage-btn');
    const nextStageBtn = $('teach-next-stage-btn');
    const stageCodeCta = $('teach-stage-code-cta');
    const modeTipsBtn = $('teach-mode-tips-btn');
    const modeCodeBtn = $('teach-mode-code-btn');
    const modeLcBtn = $('teach-mode-lc-btn');
    const tipsTitleEl = $('teach-tips-title');
    const tipsCountBadge = $('teach-tips-count-badge');
    const tipsScrollEl = $('teach-tips-scroll');
    const lcTitleEl = $('teach-lc-title');
    const lcCountBadge = $('teach-lc-count-badge');
    const lcScrollEl = $('teach-lc-scroll');
    const simTitleEl = $('teach-sim-title');
    const simStepBadge = $('teach-sim-step-badge');
    const simAltBar = $('teach-alt-bar');
    const simWatchEl = $('teach-watch-box');
    const simStageEl = $('teach-sim-stage');
    const simTraceEl = $('teach-sim-trace');
    const simPlayBtn = $('teach-sim-play-btn');

    // Coding Practice Workspace elements
    const exSolvedBadge = $('teach-code-solved-badge');
    const exPillsEl = $('teach-ex-pills');
    const codePromptScroll = $('teach-code-prompt-scroll');
    const codeNextProbBtn = $('teach-code-next-prob-btn');
    const codeEditorEl = $('teach-code-editor');
    const editorFnHintEl = $('teach-editor-fn-hint');
    const resSummaryEl = $('teach-res-summary');
    const tcListEl = $('teach-tc-list');

    // Bottom-right Gemini Drawer inside Teaching Studio
    const aiFab = $('teach-ai-fab');
    const aiDrawer = $('teach-ai-drawer');
    const aiMsgsEl = $('teach-ai-messages');
    const aiInputEl = $('teach-ai-input');
    const aiSendBtn = $('teach-ai-send-btn');
    const aiCtxLabel = $('teach-ai-ctx-label');
    const aiModelSel = $('teach-ai-model-select');
    const aiKeyStatus = $('teach-ai-key-status');
    const aiKeyForm = $('teach-ai-key-form');
    const aiKeyInput = $('teach-ai-key-input');

    let isOpen = false;
    let isAiOpen = false;
    let isAiBusy = false;
    let activeViewMode = 'lesson'; // 'lesson' | 'code' | 'tips' | 'leetcode'
    let lcFilter = 'all'; // 'all' | 'Easy' | 'Medium' | 'Hard' | 'todo' | 'done'
    let curModIdx = 0;
    let curStepIdx = 0;
    let curCodeProbIdx = 0;
    let curCodeLang = 'cpp'; // 'cpp' | 'js'
    let lastRunResult = null;
    let activeSimCfg = null;
    let activeAltIdx = 0;
    let activeSimObj = null;
    let simStepIdx = 0;
    let playTimer = null;
    const visitedStages = loadJsonSet(LESSONS_DONE_KEY);
    const viewedTipIds = loadJsonSet(TIPS_DONE_KEY);
    const solvedCodeIds = loadJsonSet(CODE_SOLVED_KEY);
    const codeDrafts = loadJsonObj(CODE_DRAFTS_KEY);
    let aiHistory = GT ? GT.loadChatHistory('teach') : [];

    // Populate Module Select
    if (moduleSel) {
      moduleSel.innerHTML = TC.MODULES.map((m, i) =>
        `<option value="${m.id}">${m.icon} ${esc(m.title)}</option>`
      ).join('');
    }

    function getCurrentMod() { return TC.MODULES[curModIdx] || TC.MODULES[0]; }
    function getCurrentStage() {
      const m = getCurrentMod();
      return m.steps[curStepIdx] || m.steps[0];
    }
    function getModuleTips(modId) {
      const id = modId || getCurrentMod().id;
      return VT ? VT.getByModule(id) : [];
    }
    function getModuleProblems(modId) {
      const id = modId || getCurrentMod().id;
      return CE ? CE.getByModule(id) : [];
    }
    function getCurrentProblem() {
      const probs = getModuleProblems();
      if (!probs.length) return null;
      curCodeProbIdx = Math.max(0, Math.min(probs.length - 1, curCodeProbIdx));
      return probs[curCodeProbIdx];
    }
    function countSolvedInMod(modId) {
      const probs = getModuleProblems(modId);
      let c = 0;
      for (let i = 0; i < probs.length; i++) {
        if (solvedCodeIds.has(probs[i].id)) c++;
      }
      return { solved: c, total: probs.length };
    }
    function draftKey(prob, lang) { return `${prob.id}__${lang}`; }
    function getSavedOrStarterCode(prob, lang) {
      if (!prob) return '';
      const k = draftKey(prob, lang);
      if (Object.prototype.hasOwnProperty.call(codeDrafts, k)) return codeDrafts[k];
      return lang === 'cpp' ? (prob.starterCpp || '') : (prob.starterJs || '');
    }
    function saveCurrentDraft() {
      const prob = getCurrentProblem();
      if (!prob || !codeEditorEl) return;
      codeDrafts[draftKey(prob, curCodeLang)] = codeEditorEl.value;
      saveJsonObj(CODE_DRAFTS_KEY, codeDrafts);
      if (global.DSAExamCodingTests && typeof global.DSAExamCodingTests.syncDraftFromTeach === 'function') {
        global.DSAExamCodingTests.syncDraftFromTeach(prob.id, curCodeLang, codeEditorEl.value);
      }
    }

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if (simPlayBtn) simPlayBtn.textContent = '▶ Tự chạy';
    }

    function getModuleLeetCode(modId) {
      const id = modId || getCurrentMod().id;
      return LC ? LC.getByModule(id) : [];
    }
    function buildTeachingContext() {
      const m = getCurrentMod();
      if (activeViewMode === 'leetcode') {
        const list = getModuleLeetCode(m.id);
        const solvedSet = LC ? LC.getSolvedSet() : new Set();
        const done = list.filter(p => solvedSet.has(p.id)).length;
        return {
          badge: `🔥 LeetCode (NC) · ${m.shortTitle} (${done}/${list.length})`,
          summary:
            `[PHÒNG GIẢNG DẠY TOÀN MÀN HÌNH — BÀI TẬP LEETCODE NÂNG CAO (TÙY CHỌN)]\n` +
            `Chủ đề: ${m.title}\n` +
            `Lưu ý: Mục này tách biệt hoàn toàn với Tự luận/Code CO2003, chỉ tính vào Tiến độ Nâng cao.\n` +
            `Tiến độ LeetCode chủ đề này: ${done}/${list.length}\n` +
            `Danh sách bài gắn với chủ đề:\n` +
            list.map((p, i) => `${i + 1}. #${p.num} ${p.title} [${p.difficulty}] — ${p.tag} (${p.bigO}) ${solvedSet.has(p.id) ? '[ĐÃ XONG]' : '[CHƯA LÀM]'}`).join('\n')
        };
      }
      if (activeViewMode === 'tips') {
        const tips = getModuleTips(m.id);
        return {
          badge: `💡 Mẹo trực quan · ${m.shortTitle} (${tips.length} mẹo)`,
          summary:
            `[PHÒNG GIẢNG DẠY TOÀN MÀN HÌNH — MẸO HỌC & ĐỌC NHANH TRỰC QUAN]\n` +
            `Bài học: ${m.title}\n` +
            `Các mẹo sinh viên đang xem:\n` +
            tips.map((t, i) => `${i + 1}. ${t.title} — ${t.summary}`).join('\n')
        };
      }
      if (activeViewMode === 'code') {
        const prob = getCurrentProblem();
        if (prob) {
          const curCode = codeEditorEl ? codeEditorEl.value : getSavedOrStarterCode(prob, curCodeLang);
          let runSummary = 'Chưa bấm Run & Check.';
          let statusShort = '';
          if (lastRunResult) {
            if (lastRunResult.compileError) {
              statusShort = ' · Lỗi cú pháp';
              runSummary = `LỖI BIÊN DỊCH / CÚ PHÁP: ${lastRunResult.compileError}`;
            } else {
              statusShort = lastRunResult.ok ? ` · PASS ${lastRunResult.passed}/${lastRunResult.total}` : ` · ${lastRunResult.passed}/${lastRunResult.total}`;
              const failed = (lastRunResult.results || []).filter(r => !r.pass).slice(0, 3);
              runSummary = `KẾT QUẢ RUN & CHECK: Đạt ${lastRunResult.passed}/${lastRunResult.total} testcases (${lastRunResult.elapsedMs}ms).` +
                (failed.length
                  ? '\nCác testcase sai đầu tiên:\n' + failed.map(f =>
                      `- #${f.idx} (${f.label}): Input=${f.input} | Expected=${f.expected} | Actual=${f.actual}` +
                      (f.error ? ` | RuntimeError=${f.error}` : '')
                    ).join('\n')
                  : '\nToàn bộ testcase đã PASSED!');
            }
          }
          return {
            badge: `💻 Code · ${m.shortTitle}: ${prob.fnName}()${statusShort}`,
            summary:
              `[PHÒNG GIẢNG DẠY TOÀN MÀN HÌNH — THỰC HÀNH CODE & RUN CHECK]\n` +
              `Bài học: ${m.title}\n` +
              `Bài tập code: ${prob.title} (${prob.source})\n` +
              `Độ phức tạp mục tiêu: ${prob.expectedBigO}\n` +
              `Đề bài:\n${(prob.prompt || '').slice(0, 1000)}\n\n` +
              `Ngôn ngữ sinh viên đang chọn: ${curCodeLang === 'cpp' ? 'C++ (CO2003)' : 'JavaScript'}\n` +
              `Mã nguồn hiện tại trong Editor:\n\`\`\`${curCodeLang}\n${(curCode || '').slice(0, 1600)}\n\`\`\`\n\n` +
              runSummary
          };
        }
      }
      const st = getCurrentStage();
      const simSum = activeSimObj ? activeSimObj.getSummary(simStepIdx) : '';
      return {
        badge: `${m.shortTitle} · Chặng ${curStepIdx + 1}/${m.steps.length}: ${st.title.slice(0, 34)}`,
        summary:
          `[PHÒNG GIẢNG DẠY TOÀN MÀN HÌNH — TỪ GỐC TỚI NGỌN]\n` +
          `Bài học: ${m.title}\n` +
          `Chặng ${curStepIdx + 1}/${m.steps.length} (${st.stage}): ${st.title}\n` +
          `Nội dung bài giảng đang học:\n${(st.narrative || '').slice(0, 1400)}\n\n` +
          (st.code ? `Đoạn code C++ minh họa (${st.codeTitle || ''}):\n${st.code.slice(0, 900)}\n\n` : '') +
          `Mô phỏng trực quan đang hiển thị bên phải (Bước ${simStepIdx + 1}/${activeSimObj ? activeSimObj.totalSteps : 1}):\n${simSum}`
      };
    }

    function syncAiContextBar() {
      if (aiCtxLabel) {
        const ctx = buildTeachingContext();
        aiCtxLabel.textContent = `📍 ${ctx.badge}`;
      }
    }

    function loadSimulation(cfg) {
      stopPlay();
      activeSimCfg = cfg;
      activeSimObj = buildClassroomSim(cfg);
      const maxS = Math.max(0, activeSimObj.totalSteps - 1);
      simStepIdx = (cfg.stepIdx !== undefined && cfg.stepIdx !== null)
        ? Math.max(0, Math.min(maxS, cfg.stepIdx))
        : 0;
      renderSimulation();
    }

    function buildSimContextChips(cfg) {
      if (!cfg) return [];
      const chips = [];
      const push = (k, v) => { if (v !== undefined && v !== null && String(v).trim() !== '') chips.push({ k, v: String(v).trim() }); };
      const listFmt = (s) => `[${String(s || '').split(/[,\s]+/).filter(Boolean).join(', ')}]`;
      const m = cfg.mode;
      if (m === 'complexity') {
        if (cfg.modeSel === 'bigo-rank') {
          push('Chế độ', 'So sánh tốc độ tăng Big-O');
          push('Đầu vào', `N = ${cfg.n}`);
        } else if (cfg.modeSel === 'loop') {
          push('Chế độ', `Vòng lặp (${cfg.loopKey})`);
          push('Đầu vào', `N = ${cfg.n}${cfg.k ? `, k = ${cfg.k}` : ''}`);
        } else if (cfg.modeSel === 'master') {
          push('Định lý Thợ', `T(n) = ${cfg.masterA}·T(n/${cfg.masterB}) + Θ(n^${cfg.masterD})`);
        } else {
          push('Hàm đệ quy', cfg.fn || '—');
          push('Đầu vào', `n = ${cfg.n}`);
        }
      } else if (m === 'linear') {
        if (cfg.linMode === 'circular-queue') {
          const [cap, fr, rr, init] = String(cfg.param || '').split(';');
          push('Cấu trúc', 'Circular Queue (mảng vòng)');
          if (cap) push('Kích thước', `M = ${cap}, front = ${fr}, rear = ${rr}`);
          if (init) push('Mảng ban đầu', listFmt(init));
          push('Thao tác', cfg.input);
        } else if (cfg.linMode === 'arraylist-resize') {
          push('Cấu trúc', 'ArrayList (nhân đôi capacity)');
          push('Thứ tự thêm', listFmt(cfg.input));
        } else if (cfg.linMode === 'linked-list') {
          push('Cấu trúc', 'Singly Linked List (con trỏ)');
          push('Kịch bản', cfg.input);
        } else if (cfg.linMode === 'infix-postfix') {
          push('Chuyển đổi', 'Infix → Postfix (Shunting-Yard)');
          push('Biểu thức', cfg.input);
        } else if (cfg.linMode === 'prefix-eval') {
          push('Tính giá trị', 'Prefix (phải → trái)');
          push('Biểu thức', cfg.input);
        } else if (cfg.linMode === 'postfix-eval') {
          push('Tính giá trị', 'Postfix (trái → phải)');
          push('Biểu thức', cfg.input);
        } else if (cfg.linMode === 'brackets') {
          push('Kiểm tra ngoặc', 'Stack LIFO');
          push('Chuỗi ngoặc', cfg.input);
        }
      } else if (m === 'sort') {
        const algoNames = {
          insertion: 'Insertion Sort', selection: 'Selection Sort', bubble: 'Bubble Sort',
          shell: 'Shell Sort', merge: 'Merge Sort', heap: 'Heap Sort',
          'quick-mid': 'QuickSort Hoare (pivot a[N/2])',
          'quick-first': 'QuickSort Hoare (pivot a[low])',
          'quick-last': 'QuickSort Lomuto (pivot a[high])'
        };
        push('Thuật toán', algoNames[cfg.algo] || cfg.algo);
        const arrItems = String(cfg.arr || '').split(/[,\s]+/).filter(Boolean);
        push(`Mảng đầu vào (N = ${arrItems.length})`, `[${arrItems.join(', ')}]`);
        if (cfg.gaps) push('Dãy gap', listFmt(cfg.gaps));
      } else if (m === 'search') {
        const algoNames = { binary: 'Binary Search (lo ≤ hi)', 'binary-bug': 'Binary Search lỗi (lo < hi)', jump: 'Jump Search', interpolation: 'Interpolation Search' };
        const arrItems = String(cfg.arr || '').split(/[,\s]+/).filter(Boolean);
        push('Thuật toán', algoNames[cfg.algo] || cfg.algo);
        push(`Mảng đã sort (N = ${arrItems.length})`, `[${arrItems.join(', ')}]`);
        push('Khóa cần tìm', `target = ${cfg.target}`);
        if (cfg.algo === 'jump' && cfg.block) push('Bước nhảy', `m = ${cfg.block}`);
      } else if (m === 'hash') {
        const mNames = { chaining: 'Separate Chaining', linear: 'Linear Probing', quadratic: 'Quadratic Probing', double: 'Double Hashing' };
        push('Xử lý va chạm', mNames[cfg.method] || cfg.method);
        push('Kích thước bảng', `M = ${cfg.size}`);
        if (cfg.method === 'double') push('Hàm bước nhảy', `h₁ = k mod ${cfg.size}, h₂ = ${cfg.h2Type === '1_plus_mod' ? `1 + (k mod ${cfg.r2})` : `${cfg.r2} - (k mod ${cfg.r2})`}`);
        else if (cfg.method === 'quadratic') push('Công thức dò', `p(k,i) = (h(k) + ${cfg.b0 ? `${cfg.c1}i + ${cfg.b0}` : `${cfg.c1}i + ${cfg.c2}i²`}) mod ${cfg.size}`);
        else push('Hàm băm', `h(k) = k mod ${cfg.size}`);
        push('Dãy khóa chèn', listFmt(cfg.keys));
        if (cfg.delKeys) push('Khóa xóa (DEL)', listFmt(cfg.delKeys));
      } else if (m === 'bst' || m === 'bst-search' || m === 'bst-delete-trace' || m === 'tree-traversal') {
        if (cfg.bracket) {
          push('Cấu trúc', 'Cây nhị phân (ký pháp ngoặc)');
          push('Cây đầu vào', cfg.bracket);
        } else {
          const src = cfg.tree || cfg.init || cfg.insert || '';
          push('Thứ tự dựng cây', listFmt(src));
        }
        if (m === 'tree-traversal') push('Phép duyệt', String(cfg.algo || '').toUpperCase());
        if (cfg.target !== undefined) push('Khóa thao tác', `target = ${cfg.target}`);
      } else if (m === 'tree-reconstruct') {
        const rMap = { 'pre-in': 'PreOrder + InOrder', 'in-post': 'InOrder + PostOrder', 'post-bst': 'Chỉ từ PostOrder (BST)' };
        push('Khôi phục cây từ', rMap[cfg.rtype] || cfg.rtype);
        push(cfg.rtype === 'in-post' ? 'InOrder' : (cfg.rtype === 'post-bst' ? 'PostOrder' : 'PreOrder'), listFmt(cfg.seq1));
        if (cfg.seq2) push(cfg.rtype === 'in-post' ? 'PostOrder' : 'InOrder', listFmt(cfg.seq2));
      } else if (m === 'avl' || m === 'splay') {
        push('Loại cây', m === 'avl' ? 'AVL Tree' : 'Splay Tree');
        if (cfg.init) push('Cây ban đầu', cfg.init.includes('(') ? cfg.init : listFmt(cfg.init));
        if (cfg.ops) push('Thứ tự chèn / truy cập', listFmt(cfg.ops));
        if (cfg.del) push('Khóa xóa', cfg.del);
      } else if (m === 'btree') {
        const initArr = String(cfg.init || '').split(/[,\s]+/).filter(Boolean);
        const insArr = String(cfg.insert || '').split(/[,\s]+/).filter(Boolean);
        push('Cấu trúc', `B-Tree bậc m = ${cfg.order}`);
        if (initArr.length) push(`Cây dựng sẵn (${initArr.length} khóa)`, `[${initArr.join(', ')}]`);
        if (insArr.length) push(`Dãy chèn (${insArr.length} khóa)`, `[${insArr.join(', ')}]`);
        if (cfg.del) push('Khóa xóa', listFmt(cfg.del));
      } else if (m === 'heap') {
        const bMap = { floyd: 'Floyd bottom-up O(n)', sequential: 'Chèn tuần tự ReHeapUp', given: 'Dùng nguyên mảng có sẵn' };
        const arrItems = String(cfg.arr || '').split(/[,\s]+/).filter(Boolean);
        push('Loại Heap', cfg.type === 'min' ? 'Min-Heap' : 'Max-Heap');
        push('Cách dựng', bMap[cfg.build] || cfg.build);
        push(`Mảng đầu vào (N = ${arrItems.length})`, `[${arrItems.join(', ')}]`);
        if (cfg.ops) push('Thao tác tiếp theo', cfg.ops);
      } else if (m === 'graph') {
        const eLines = String(cfg.edges || '').split('\n').map(x => x.trim()).filter(Boolean);
        push('Thuật toán', `${String(cfg.algo || '').toUpperCase()} (${cfg.directed ? 'Có hướng' : 'Vô hướng'})`);
        push('Xuất phát / Đích', cfg.target ? `${cfg.start} → ${cfg.target}` : `Từ ${cfg.start}`);
        push(`Các cạnh (${eLines.length})`, eLines.map(l => l.split(/\s+/).length >= 3 ? `${l.split(/\s+/)[0]}${cfg.directed ? '→' : '—'}${l.split(/\s+/)[1]}(${l.split(/\s+/)[2]})` : l.replace(/\s+/, cfg.directed ? '→' : '—')).join(', '));
      }
      return chips;
    }

    function renderSimContextBox(cfg) {
      if (!simWatchEl || !simWatchEl.parentElement) return;
      let box = $('teach-sim-ctx-box');
      if (!box) {
        box = document.createElement('div');
        box.id = 'teach-sim-ctx-box';
        box.className = 'teach-sim-ctx-box';
        simWatchEl.parentElement.insertBefore(box, simWatchEl);
      }
      const chips = buildSimContextChips(cfg);
      if (!chips.length) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
      }
      box.style.display = 'flex';
      box.innerHTML = `<span class="teach-sim-ctx-head">📋 Ngữ cảnh mô phỏng:</span>` +
        chips.map(c => `<span class="teach-sim-ctx-chip"><strong>${esc(c.k)}:</strong> <code>${esc(c.v)}</code></span>`).join('');
    }

    function renderSimulation() {
      if (!activeSimObj) return;
      const total = activeSimObj.totalSteps;
      simStepIdx = Math.max(0, Math.min(total - 1, simStepIdx));
      if (simTitleEl) simTitleEl.textContent = (activeSimCfg && activeSimCfg.title) || 'Mô phỏng Trực quan Từng bước';
      if (simStepBadge) simStepBadge.textContent = `Bước ${simStepIdx + 1} / ${total}`;
      renderSimContextBox(activeSimCfg);
      if (simStageEl) activeSimObj.renderVisual(simStageEl, simStepIdx);

      if (simTraceEl && global.AppBridge) {
        global.AppBridge.renderWalkthroughBox(simTraceEl, {
          title: 'Diễn giải Chi tiết Từng bước Mô phỏng',
          subtitle: `Bước ${simStepIdx + 1}/${total}`,
          onStepClick: (i) => { stopPlay(); simStepIdx = i; renderSimulation(); },
          steps: activeSimObj.stepsList.map((it, idx) => ({
            title: it.title,
            badge: it.badge || (idx === simStepIdx ? 'Đang chiếu' : ''),
            badgeCls: idx === simStepIdx ? 'badge-emerald' : (it.tone === 'warn' ? 'badge-amber' : 'badge-cyan'),
            tone: idx === simStepIdx ? 'active' : (it.tone || ''),
            body: it.body
          }))
        });
      }
      syncAiContextBar();
    }

    function renderLesson() {
      const m = getCurrentMod();
      const st = getCurrentStage();
      if (!visitedStages.has(st.id)) {
        visitedStages.add(st.id);
        saveJsonSet(LESSONS_DONE_KEY, visitedStages);
        if (global.AppBridge && global.AppBridge.notifyProgressChanged) global.AppBridge.notifyProgressChanged();
      }

      if (moduleSel && moduleSel.value !== m.id) moduleSel.value = m.id;

      // Roadmap Pills + Coding Practice Tab Pill
      renderRoadmapBar();

      // Left Lesson Narrative + Annotated C++ Code + Checkpoint + Bridge
      if (lessonScroll) {
        const codeHtml = st.code ? `
          <div class="teach-code-card">
            <div class="teach-code-head">
              <div class="flex flex-wrap items-center gap-2">
                <span class="teach-code-title">💻 ${esc(st.codeTitle || 'code.cpp')}</span>
                ${st.codeComplexity ? `<span class="badge badge-emerald">${esc(st.codeComplexity)}</span>` : ''}
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" class="btn btn-sm" id="teach-copy-code-btn">📋 Copy Code</button>
                <button type="button" class="btn btn-sm btn-primary" id="teach-ask-code-btn">✨ Hỏi Gemini về code</button>
              </div>
            </div>
            <pre class="teach-code-pre"><code>${esc(st.code)}</code></pre>
            ${(st.codeNotes && st.codeNotes.length) ? `
              <div class="teach-code-notes">
                ${st.codeNotes.map(n => `
                  <div class="teach-code-note-item">
                    <span class="teach-code-line-tag">${esc(n.tag)}</span>
                    <div>${fmtMd(n.text)}</div>
                  </div>`).join('')}
              </div>` : ''}
          </div>` : '';

        const ckHtml = st.checkpoint ? `
          <div class="teach-checkpoint">
            <div class="teach-checkpoint-q">💡 Tự kiểm tra tư duy: ${fmtMd(st.checkpoint.q)}</div>
            <details>
              <summary>👁 Xem giải đáp &amp; giải thích sâu</summary>
              <div class="teach-checkpoint-ans">${fmtMd(st.checkpoint.a)}</div>
            </details>
          </div>` : '';

        const bridgeHtml = st.bridgeNext ? `
          <div class="teach-bridge-box">
            <strong>🔗 Mạch kết nối kiến thức:</strong> ${fmtMd(st.bridgeNext)}
          </div>` : '';

        const stageTips = VT ? VT.getForStage(m.id, st.id) : [];
        const inlineTipHtml = stageTips.length ? (() => {
          const t0 = stageTips[0];
          const hasInt = Array.isArray(t0.interactiveModes) && typeof t0.renderInteractiveSVG === 'function';
          const defaultMode = hasInt
            ? ((t0.stageDefaultMode && t0.stageDefaultMode[st.id]) || t0.interactiveModes[0].id)
            : null;
          const modeBar = hasInt
            ? `<div class="teach-tip-mode-bar" id="teach-inline-tip-modes">
                ${t0.interactiveModes.map(mm => `<button type="button" class="btn btn-sm ${mm.id === defaultMode ? 'btn-primary' : ''}" data-inline-tip-mode="${esc(mm.id)}" data-inline-tip-id="${esc(t0.id)}">${esc(mm.label)}</button>`).join('')}
               </div>`
            : '';
          const svgBody = hasInt ? t0.renderInteractiveSVG(defaultMode) : (t0.svg || '');
          return `
            <div class="teach-inline-tip-card">
              <div class="teach-inline-tip-head">
                <div style="flex:1;min-width:220px">
                  <strong>💡 Minh họa trực quan:</strong> ${esc(t0.title).replace(/`([^`]+)`/g, '<code>$1</code>')}
                  ${stageTips.length > 1 ? `<span class="text-muted"> (+${stageTips.length - 1} mẹo khác)</span>` : ''}
                </div>
                <button type="button" class="btn btn-amber btn-sm" id="teach-inline-open-tip-btn" data-tip-id="${esc(t0.id)}">📖 Mở đủ bộ mẹo →</button>
              </div>
              ${modeBar}
              <div class="dsa-svg-stage" id="teach-inline-tip-svg">${svgBody}</div>
            </div>`;
        })() : '';

        lessonScroll.innerHTML = `
          <div class="teach-stage-header">
            <div class="teach-stage-kicker">
              <span class="badge badge-cyan">${esc(st.stage)}</span>
              <span class="badge badge-violet">Bài ${m.number} / ${TC.MODULES.length}</span>
              <span class="badge badge-emerald">Chặng ${curStepIdx + 1} / ${m.steps.length}</span>
            </div>
            <h2 class="teach-stage-title">${esc(st.title).replace(/`([^`]+)`/g, '<code>$1</code>')}</h2>
            ${st.subtitle ? `<div class="teach-stage-subtitle">${esc(st.subtitle).replace(/`([^`]+)`/g, '<code>$1</code>')}</div>` : ''}
          </div>
          <div class="teach-prose">${fmtMd(st.narrative)}</div>
          ${inlineTipHtml}
          ${codeHtml}
          ${ckHtml}
          ${bridgeHtml}
        `;
        lessonScroll.scrollTop = 0;

        $('teach-inline-open-tip-btn')?.addEventListener('click', (e) => {
          setViewMode('tips', e.currentTarget.dataset.tipId);
        });
        lessonScroll.querySelectorAll('[data-inline-tip-mode]').forEach(btn => {
          btn.addEventListener('click', () => {
            const tipObj = VT ? VT.getById(btn.dataset.inlineTipId) : null;
            if (!tipObj || typeof tipObj.renderInteractiveSVG !== 'function') return;
            lessonScroll.querySelectorAll('[data-inline-tip-mode]').forEach(b => b.classList.toggle('btn-primary', b === btn));
            const svgWrap = $('teach-inline-tip-svg');
            if (svgWrap) svgWrap.innerHTML = tipObj.renderInteractiveSVG(btn.dataset.inlineTipMode);
          });
        });

        $('teach-copy-code-btn')?.addEventListener('click', (e) => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(st.code).catch(() => {});
          }
          const b = e.currentTarget;
          b.textContent = '✓ Đã copy';
          setTimeout(() => { b.textContent = '📋 Copy Code'; }, 1200);
        });
        $('teach-ask-code-btn')?.addEventListener('click', () => {
          setAiOpen(true);
          if (aiInputEl) {
            aiInputEl.value = `Hãy giải thích từng dòng đoạn code "${st.codeTitle || st.title}" và chỉ rõ các bẫy hay gặp khi lập trình C++!`;
            aiInputEl.focus();
          }
        });
      }

      // Bottom Nav buttons
      const hasPrev = curStepIdx > 0 || curModIdx > 0;
      const hasNextStep = curStepIdx < m.steps.length - 1;
      const hasNextMod = curModIdx < TC.MODULES.length - 1;
      if (prevStageBtn) {
        prevStageBtn.disabled = !hasPrev;
        prevStageBtn.textContent = curStepIdx > 0 ? '◀ Chặng trước' : (curModIdx > 0 ? `◀ Về Bài ${curModIdx}` : '◀ Chặng trước');
      }
      if (nextStageBtn) {
        nextStageBtn.disabled = !hasNextStep && !hasNextMod;
        nextStageBtn.textContent = hasNextStep
          ? 'Chặng tiếp theo ▶'
          : (hasNextMod ? `Sang Bài ${curModIdx + 2}: ${TC.MODULES[curModIdx + 1].shortTitle} ▶` : '✓ Đã hoàn thành 9 Bài');
      }
      if (progressLabel) {
        progressLabel.textContent = `Bài ${m.number} · Chặng ${curStepIdx + 1} / ${m.steps.length}`;
      }
      if (stageCodeCta) {
        const modStats = countSolvedInMod(m.id);
        if (modStats.total > 0 && !hasNextStep) {
          stageCodeCta.style.display = 'inline-flex';
          stageCodeCta.textContent = `💻 Thực hành Code (${modStats.solved}/${modStats.total})`;
        } else {
          stageCodeCta.style.display = 'none';
        }
      }

      // Spotlight Watch Box
      if (simWatchEl) {
        simWatchEl.innerHTML = `<strong>🔎 Quan sát điều gì trên mô phỏng?</strong> ${fmtMd(st.simWatch || '')}`;
      }

      // Alternate Comparison Presets Bar
      activeAltIdx = 0;
      if (simAltBar) {
        const alts = st.altSimConfigs || [];
        if (alts.length > 0) {
          simAltBar.style.display = 'flex';
          simAltBar.innerHTML = alts.map((a, idx) =>
            `<button type="button" class="btn btn-sm ${idx === 0 ? 'btn-primary' : ''}" data-teach-alt="${idx}">${esc(a.label)}</button>`
          ).join('');
          simAltBar.querySelectorAll('[data-teach-alt]').forEach(btn => {
            btn.addEventListener('click', () => {
              activeAltIdx = Number(btn.dataset.teachAlt);
              simAltBar.querySelectorAll('[data-teach-alt]').forEach((b, i) => b.classList.toggle('btn-primary', i === activeAltIdx));
              loadSimulation(alts[activeAltIdx].cfg);
            });
          });
        } else {
          simAltBar.style.display = 'none';
          simAltBar.innerHTML = '';
        }
      }

      loadSimulation(st.simConfig);
    }

    function renderRoadmapBar() {
      const m = getCurrentMod();
      const modStats = countSolvedInMod(m.id);
      const tips = getModuleTips(m.id);
      const lcList = getModuleLeetCode(m.id);
      const lcSolvedSet = LC ? LC.getSolvedSet() : new Set();
      const lcDone = lcList.filter(p => lcSolvedSet.has(p.id)).length;
      if (modeTipsBtn) {
        if (!tips.length) {
          modeTipsBtn.style.display = 'none';
        } else {
          modeTipsBtn.style.display = 'inline-flex';
          modeTipsBtn.textContent = activeViewMode === 'tips'
            ? '📖 Quay lại Bài giảng'
            : `💡 Mẹo nhanh (${tips.length})`;
        }
      }
      if (modeCodeBtn) {
        if (modStats.total === 0) {
          modeCodeBtn.style.display = 'none';
        } else {
          modeCodeBtn.style.display = 'inline-flex';
          if (activeViewMode === 'code') {
            modeCodeBtn.textContent = '📖 Quay lại Bài giảng';
            modeCodeBtn.classList.remove('btn-primary');
            modeCodeBtn.classList.add('btn-emerald');
          } else {
            const doneMark = modStats.solved === modStats.total ? ' ✓' : '';
            modeCodeBtn.textContent = `💻 Thực hành Code (${modStats.solved}/${modStats.total}${doneMark})`;
            modeCodeBtn.classList.remove('btn-emerald');
            modeCodeBtn.classList.add('btn-primary');
          }
        }
      }
      if (modeLcBtn) {
        if (!lcList.length) {
          modeLcBtn.style.display = 'none';
        } else {
          modeLcBtn.style.display = 'inline-flex';
          if (activeViewMode === 'leetcode') {
            modeLcBtn.textContent = '📖 Quay lại Bài giảng';
            modeLcBtn.classList.add('is-active');
          } else {
            const lcMark = lcDone === lcList.length ? ' ✓' : '';
            modeLcBtn.textContent = `🔥 LeetCode (${lcDone}/${lcList.length}${lcMark})`;
            modeLcBtn.classList.remove('is-active');
          }
        }
      }
      if (!roadmapEl) return;
      const stagePills = m.steps.map((item, idx) => {
        const isAct = activeViewMode === 'lesson' && idx === curStepIdx;
        const isDone = !isAct && visitedStages.has(item.id);
        const cls = isAct ? 'active' : (isDone ? 'done' : '');
        const mark = isDone ? '✓' : String(idx + 1);
        return `
          <button type="button" class="teach-step-pill ${cls}" data-teach-step="${idx}">
            <span class="teach-step-num">${mark}</span>
            <span>${esc(item.stage.replace(/^[^\s]+\s+/, ''))}</span>
          </button>`;
      }).join('');
      const tipsPill = tips.length
        ? `<span class="teach-roadmap-divider" aria-hidden="true"></span>
           <button type="button" class="teach-step-pill tips-pill ${activeViewMode === 'tips' ? 'active' : ''}" id="teach-roadmap-tips-pill">
             <span class="teach-step-num">💡</span>
             <span>Mẹo trực quan (${tips.length})</span>
           </button>`
        : '';
      const codePill = modStats.total > 0
        ? `${tips.length ? '' : '<span class="teach-roadmap-divider" aria-hidden="true"></span>'}
           <button type="button" class="teach-step-pill code-pill ${activeViewMode === 'code' ? 'active' : ''}" id="teach-roadmap-code-pill">
             <span class="teach-step-num">${modStats.solved === modStats.total ? '✓' : '💻'}</span>
             <span>Thực hành Code (${modStats.solved}/${modStats.total})</span>
           </button>`
        : '';
      const lcPill = lcList.length > 0
        ? `${tips.length || modStats.total > 0 ? '' : '<span class="teach-roadmap-divider" aria-hidden="true"></span>'}
           <button type="button" class="teach-step-pill lc-pill ${activeViewMode === 'leetcode' ? 'active' : ''}" id="teach-roadmap-lc-pill" title="Bài tập LeetCode nâng cao (tùy chọn — tách riêng khỏi Code CO2003)">
             <span class="teach-step-num">${lcDone === lcList.length ? '✓' : '🔥'}</span>
             <span>LeetCode (${lcDone}/${lcList.length})</span>
           </button>`
        : '';
      roadmapEl.innerHTML = stagePills + tipsPill + codePill + lcPill;
      roadmapEl.querySelectorAll('[data-teach-step]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (activeViewMode === 'code') saveCurrentDraft();
          curStepIdx = Number(btn.dataset.teachStep);
          setViewMode('lesson');
        });
      });
      $('teach-roadmap-tips-pill')?.addEventListener('click', () => {
        setViewMode('tips');
      });
      $('teach-roadmap-code-pill')?.addEventListener('click', () => {
        setViewMode('code');
      });
      $('teach-roadmap-lc-pill')?.addEventListener('click', () => {
        setViewMode('leetcode');
      });
    }

    function renderLeetCodeWorkspace(preserveScroll = false) {
      const m = getCurrentMod();
      const list = getModuleLeetCode(m.id);
      const solvedSet = LC ? LC.getSolvedSet() : new Set();
      const done = list.filter(p => solvedSet.has(p.id)).length;
      const pct = list.length ? Math.round((done / list.length) * 100) : 0;

      if (moduleSel && moduleSel.value !== m.id) moduleSel.value = m.id;
      renderRoadmapBar();

      if (lcTitleEl) lcTitleEl.textContent = `🔥 LeetCode Nâng cao (Tùy chọn) — ${m.title}`;
      if (lcCountBadge) lcCountBadge.textContent = `${done} / ${list.length} bài (${pct}%)`;
      if (!lcScrollEl) return;

      const prevScroll = preserveScroll ? lcScrollEl.scrollTop : 0;

      if (!list.length) {
        lcScrollEl.innerHTML = `<div class="callout">Chuyên đề này hiện chưa có bài LeetCode nâng cao gắn kèm.</div>`;
        syncAiContextBar();
        return;
      }

      const diffCounts = { Easy: 0, Medium: 0, Hard: 0 };
      list.forEach(p => { if (diffCounts[p.difficulty] !== undefined) diffCounts[p.difficulty]++; });

      const filtered = list.filter(p => {
        if (lcFilter === 'all') return true;
        if (lcFilter === 'done') return solvedSet.has(p.id);
        if (lcFilter === 'todo') return !solvedSet.has(p.id);
        return p.difficulty === lcFilter;
      });

      const filters = [
        { id: 'all', label: `Tất cả (${list.length})` },
        { id: 'todo', label: `Chưa làm (${list.length - done})` },
        { id: 'done', label: `Đã xong (${done})` },
        { id: 'Easy', label: `Easy (${diffCounts.Easy})` },
        { id: 'Medium', label: `Medium (${diffCounts.Medium})` },
        { id: 'Hard', label: `Hard (${diffCounts.Hard})` }
      ];

      const filterBar = `
        <div class="teach-lc-filter-bar" role="group" aria-label="Lọc bài LeetCode">
          ${filters.map(f => `<button type="button" class="btn btn-sm ${lcFilter === f.id ? 'btn-rose' : ''}" data-teach-lc-filter="${f.id}">${esc(f.label)}</button>`).join('')}
        </div>`;

      const progressBanner = `
        <div class="teach-lc-banner">
          <div class="teach-lc-banner-top">
            <div>
              <strong>🎯 Lộ trình luyện thêm nâng cao (tách riêng khỏi Tự luận / Code CO2003)</strong>
              <div class="text-muted text-sm" style="margin-top:2px">Hoàn thành bài ở đây <strong>không ảnh hưởng Thanh Tiến độ Cơ bản</strong> thi cuối kỳ — chỉ cộng <strong>20% vào Thanh Tiến độ Nâng cao</strong>. Tự tích dấu khi bạn đã AC trên LeetCode!</div>
            </div>
            <div class="teach-lc-banner-stat mono">${done}/${list.length} (${pct}%)</div>
          </div>
          <div class="pt-bar-track" style="height:8px;margin-top:8px"><div class="pt-bar-fill" style="width:${pct}%;background:${pct >= 100 ? 'var(--emerald)' : 'var(--rose)'}"></div></div>
        </div>`;

      const cardsHtml = filtered.length
        ? `<div class="teach-lc-grid">${filtered.map(p => {
            const isDone = solvedSet.has(p.id);
            const diffCls = `lc-diff-${(p.difficulty || 'medium').toLowerCase()}`;
            const url = LC ? LC.getUrl(p) : '#';
            return `
              <article class="teach-lc-card ${isDone ? 'is-done' : ''}" data-teach-lc-card="${esc(p.id)}">
                <div class="teach-lc-card-head">
                  <label class="lc-check-wrap" title="Đánh dấu đã hoàn thành bài LeetCode #${p.num}">
                    <input type="checkbox" class="lc-checkbox" data-teach-lc-toggle="${esc(p.id)}" ${isDone ? 'checked' : ''}>
                    <span class="lc-check-label">${isDone ? 'Đã xong' : 'Đánh dấu AC'}</span>
                  </label>
                  <div class="flex flex-wrap items-center gap-1">
                    <span class="badge ${diffCls}">${esc(p.difficulty)}</span>
                    <span class="badge lc-bigo-badge mono">${esc(p.bigO)}</span>
                  </div>
                </div>
                <div class="teach-lc-card-title">
                  <span class="lc-num mono">#${p.num}</span>
                  <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="lc-title-link">${esc(p.title)}</a>
                </div>
                <div class="lc-tag-row"><span class="lc-tag-pill">🏷 ${esc(p.tag)}</span></div>
                <div class="lc-hint-box"><strong>Liên hệ CO2003:</strong> ${esc(p.hint)}</div>
                <div class="teach-lc-card-actions">
                  <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-rose">Mở LeetCode ↗</a>
                  <button type="button" class="btn btn-sm" data-teach-lc-ask-ai="${esc(p.id)}">✨ Hỏi Gemini gợi ý</button>
                </div>
              </article>`;
          }).join('')}</div>`
        : `<div class="callout">Không có bài LeetCode nào khớp bộ lọc hiện tại.</div>`;

      lcScrollEl.innerHTML = progressBanner + filterBar + cardsHtml;

      lcScrollEl.querySelectorAll('[data-teach-lc-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          lcFilter = btn.dataset.teachLcFilter;
          renderLeetCodeWorkspace(false);
        });
      });

      lcScrollEl.querySelectorAll('[data-teach-lc-toggle]').forEach(chk => {
        chk.addEventListener('change', () => {
          if (!LC) return;
          LC.toggleSolved(chk.dataset.teachLcToggle);
          if (global.AppBridge && global.AppBridge.notifyProgressChanged) {
            global.AppBridge.notifyProgressChanged();
          } else {
            renderLeetCodeWorkspace(true);
          }
        });
      });

      lcScrollEl.querySelectorAll('[data-teach-lc-ask-ai]').forEach(btn => {
        btn.addEventListener('click', () => {
          const prob = list.find(x => x.id === btn.dataset.teachLcAskAi);
          setAiOpen(true);
          if (aiInputEl && prob) {
            aiInputEl.value = `Gợi ý từng bước (chưa lộ code full ngay) cho bài LeetCode #${prob.num} "${prob.title}" [${prob.difficulty}] liên hệ với chủ đề "${m.shortTitle}" (mục tiêu ${prob.bigO})!`;
            aiInputEl.focus();
          }
        });
      });

      lcScrollEl.scrollTop = prevScroll;
      syncAiContextBar();
    }

    function renderTipsWorkspace(focusTipId) {
      const m = getCurrentMod();
      const tips = getModuleTips(m.id);
      if (moduleSel && moduleSel.value !== m.id) moduleSel.value = m.id;
      renderRoadmapBar();

      if (tipsTitleEl) tipsTitleEl.textContent = `💡 Mẹo học & Đọc nhanh Trực quan — ${m.title}`;
      if (tipsCountBadge) tipsCountBadge.textContent = `${tips.length} mẹo trực quan`;
      if (!tipsScrollEl) return;

      if (!tips.length) {
        tipsScrollEl.innerHTML = `<div class="callout">Chuyên đề này hiện chưa có mẹo trực quan riêng.</div>`;
        syncAiContextBar();
        return;
      }

      // Persist all tips displayed in this module as viewed
      let tipChanged = false;
      tips.forEach(t => {
        if (!viewedTipIds.has(t.id)) { viewedTipIds.add(t.id); tipChanged = true; }
      });
      if (tipChanged) {
        saveJsonSet(TIPS_DONE_KEY, viewedTipIds);
        if (global.AppBridge && global.AppBridge.notifyProgressChanged) global.AppBridge.notifyProgressChanged();
      }

      tipsScrollEl.innerHTML = tips.map((t, idx) => {
        const hasInteractive = Array.isArray(t.interactiveModes) && typeof t.renderInteractiveSVG === 'function';
        const modeBarHtml = hasInteractive
          ? `<div class="teach-tip-mode-bar" data-tip-modes="${esc(t.id)}">
               ${t.interactiveModes.map((mm, j) => `
                 <button type="button" class="btn btn-sm ${j === 0 ? 'btn-primary' : ''}" data-tip-mode-btn="${esc(mm.id)}" data-tip-target="${esc(t.id)}">${esc(mm.label)}</button>
               `).join('')}
             </div>`
          : '';
        const svgContent = hasInteractive ? t.renderInteractiveSVG(t.interactiveModes[0].id) : (t.svg || '');
        const stepsHtml = (t.steps || []).map(s => `<li>${fmtMd(s)}</li>`).join('');
        return `
          <article class="teach-tip-card" id="tip-card-${esc(t.id)}">
            <div class="teach-tip-visual">
              ${modeBarHtml}
              <div class="dsa-svg-stage" id="tip-svg-${esc(t.id)}">${svgContent}</div>
            </div>
            <div class="teach-tip-body">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="badge badge-amber">${esc(t.badge || `Mẹo #${idx + 1}`)}</span>
                  <span class="badge badge-violet">Mẹo ${idx + 1} / ${tips.length}</span>
                </div>
                <button type="button" class="btn btn-sm btn-primary" data-tip-ask-ai="${esc(t.id)}">✨ Nhờ Gemini ra đề thử mẹo này</button>
              </div>
              <h3 class="teach-tip-title">${esc(t.title).replace(/`([^`]+)`/g, '<code>$1</code>')}</h3>
              <div class="teach-prose">${fmtMd(t.summary)}</div>
              <ul class="teach-tip-steps">${stepsHtml}</ul>
              ${t.example ? `<div class="teach-tip-example"><strong>🎯 Áp dụng ngay:</strong> ${fmtMd(t.example)}</div>` : ''}
            </div>
          </article>`;
      }).join('');

      tipsScrollEl.querySelectorAll('[data-tip-mode-btn]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tipId = btn.dataset.tipTarget;
          const modeId = btn.dataset.tipModeBtn;
          const tipObj = VT ? VT.getById(tipId) : null;
          if (!tipObj || typeof tipObj.renderInteractiveSVG !== 'function') return;
          const bar = tipsScrollEl.querySelector(`[data-tip-modes="${tipId}"]`);
          bar?.querySelectorAll('[data-tip-mode-btn]').forEach(b => b.classList.toggle('btn-primary', b === btn));
          const svgWrap = $(`tip-svg-${tipId}`);
          if (svgWrap) svgWrap.innerHTML = tipObj.renderInteractiveSVG(modeId);
        });
      });

      tipsScrollEl.querySelectorAll('[data-tip-ask-ai]').forEach(btn => {
        btn.addEventListener('click', () => {
          const tipObj = VT ? VT.getById(btn.dataset.tipAskAi) : null;
          setAiOpen(true);
          if (aiInputEl && tipObj) {
            aiInputEl.value = `Hãy cho mình 1 bài tập mini để thực hành ngay mẹo "${tipObj.title}" rồi chấm đáp án giúp mình nhé!`;
            aiInputEl.focus();
          }
        });
      });

      if (focusTipId) {
        const targetCard = $(`tip-card-${focusTipId}`);
        if (targetCard) targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else tipsScrollEl.scrollTop = 0;
      } else {
        tipsScrollEl.scrollTop = 0;
      }
      syncAiContextBar();
    }

    function renderCodeTestResults(prob, res) {
      if (!resSummaryEl || !tcListEl || !prob) return;
      resSummaryEl.className = 'teach-res-summary';

      if (!res) {
        const n = prob.testCases.length;
        resSummaryEl.innerHTML = `
          <span>🧪 Sẵn sàng chấm tự động (${n} Testcases chuẩn CO2003) — Bấm <strong>▶ Run &amp; Check</strong> hoặc <kbd>Ctrl+Enter</kbd></span>
          <span class="badge badge-cyan">0 / ${n}</span>`;
        tcListEl.innerHTML = prob.testCases.map((tc, i) => `
          <div class="teach-tc-card">
            <div class="teach-tc-head">
              <span>#${i + 1}. ${esc(tc.label || `Testcase ${i + 1}`)}</span>
              <span class="badge">Chưa chạy</span>
            </div>
            <div class="teach-tc-grid">
              <span class="teach-tc-key">Input:</span>
              <span class="teach-tc-val">${esc(tc.inputDisplay)}</span>
              <span class="teach-tc-key">Expected:</span>
              <span class="teach-tc-val">${esc(tc.expectedDisplay || (CR ? CR.formatVal(tc.expected) : JSON.stringify(tc.expected)))}</span>
            </div>
          </div>`).join('');
        return;
      }

      if (res.compileError) {
        resSummaryEl.classList.add('is-err');
        resSummaryEl.innerHTML = `
          <span>⚠️ Lỗi biên dịch / cú pháp (${curCodeLang === 'cpp' ? 'C++' : 'JS'})</span>
          <span class="badge badge-rose">0 / ${res.total}</span>`;
        tcListEl.innerHTML = `
          <div class="teach-tc-card fail">
            <div class="teach-tc-head">
              <span>Chi tiết lỗi cú pháp</span>
              <span class="badge badge-rose">COMPILE ERROR</span>
            </div>
            <div class="teach-tc-err">${esc(res.compileError)}</div>
            <div class="text-sm text-muted mt-2">
              💡 <strong>Mẹo sửa nhanh:</strong> Kiểm tra dấu ngoặc <code>{ }</code>, dấu chấm phẩy <code>;</code>, giữ nguyên tên hàm <code>${esc(prob.fnName)}</code>, hoặc bấm <strong>✨ Nhờ Gemini kiểm tra</strong> ở góc trên để AI chỉ đúng dòng lỗi!
            </div>
          </div>`;
        return;
      }

      if (res.ok) {
        resSummaryEl.classList.add('is-pass');
        resSummaryEl.innerHTML = `
          <span>🎉 ACCEPTED — Xuất sắc! Vượt qua toàn bộ ${res.passed} / ${res.total} Testcases!</span>
          <span class="badge badge-emerald">${res.passed} / ${res.total} · ${res.elapsedMs} ms</span>`;
      } else {
        resSummaryEl.classList.add('is-fail');
        resSummaryEl.innerHTML = `
          <span>❌ CHƯA ĐẠT — Đúng ${res.passed} / ${res.total} Testcases (xem diff chi tiết bên dưới)</span>
          <span class="badge badge-amber">${res.passed} / ${res.total} · ${res.elapsedMs} ms</span>`;
      }

      tcListEl.innerHTML = (res.results || []).map(r => `
        <div class="teach-tc-card ${r.pass ? 'pass' : 'fail'}">
          <div class="teach-tc-head">
            <span>#${r.idx}. ${esc(r.label)}</span>
            <span class="badge ${r.pass ? 'badge-emerald' : 'badge-rose'}">${r.pass ? '✓ PASS' : '✗ FAIL'}</span>
          </div>
          <div class="teach-tc-grid">
            <span class="teach-tc-key">Input:</span>
            <span class="teach-tc-val">${esc(r.input)}</span>
            <span class="teach-tc-key">Expected:</span>
            <span class="teach-tc-val" style="color:var(--emerald)">${esc(r.expected)}</span>
            <span class="teach-tc-key">Actual:</span>
            <span class="teach-tc-val" style="color:${r.pass ? 'var(--emerald)' : 'var(--rose)'}">${esc(r.actual)}</span>
            ${r.stdout ? `<span class="teach-tc-key">Stdout:</span><span class="teach-tc-val">${esc(r.stdout)}</span>` : ''}
          </div>
          ${r.error ? `<div class="teach-tc-err">⚠️ Runtime Error: ${esc(r.error)}</div>` : ''}
        </div>`).join('');
    }

    function renderCodingWorkspace() {
      const m = getCurrentMod();
      const probs = getModuleProblems(m.id);
      if (moduleSel && moduleSel.value !== m.id) moduleSel.value = m.id;
      renderRoadmapBar();

      if (!probs.length) {
        if (exPillsEl) exPillsEl.innerHTML = '';
        if (codePromptScroll) {
          codePromptScroll.innerHTML = `<div class="callout">Chuyên đề này hiện chưa có bài thực hành code tự động. Bạn có thể bấm <strong>◀ Quay lại Bài giảng &amp; Mô phỏng</strong>.</div>`;
        }
        syncAiContextBar();
        return;
      }

      const prob = getCurrentProblem();
      const modStats = countSolvedInMod(m.id);
      const totalAll = CE ? CE.PROBLEMS.length : probs.length;

      if (exSolvedBadge) {
        exSolvedBadge.textContent = `Đã đạt ${modStats.solved} / ${modStats.total} bài`;
        exSolvedBadge.title = `Tổng tiến độ toàn khóa CO2003: ${solvedCodeIds.size} / ${totalAll} bài đã vượt qua`;
      }

      if (exPillsEl) {
        exPillsEl.innerHTML = probs.map((p, idx) => {
          const isSolved = solvedCodeIds.has(p.id);
          const isAct = idx === curCodeProbIdx;
          return `
            <button type="button" class="teach-ex-pill ${isAct ? 'active' : ''} ${isSolved ? 'solved' : ''}" data-ex-idx="${idx}">
              <span class="teach-ex-check">${isSolved ? '✓' : `${idx + 1}.`}</span>
              <span>${esc(p.fnName)}()</span>
            </button>`;
        }).join('');
        exPillsEl.querySelectorAll('[data-ex-idx]').forEach(btn => {
          btn.addEventListener('click', () => {
            saveCurrentDraft();
            curCodeProbIdx = Number(btn.dataset.exIdx);
            lastRunResult = null;
            renderCodingWorkspace();
          });
        });
      }

      // Language Switcher sync
      overlay.querySelectorAll('[data-teach-lang]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.teachLang === curCodeLang);
      });

      const isSolved = solvedCodeIds.has(prob.id);
      const diffCls = prob.difficulty === 'Cơ bản' ? 'badge-cyan' : (prob.difficulty === 'Vận dụng' ? 'badge-violet' : 'badge-amber');
      const solCode = curCodeLang === 'cpp' ? (prob.solutionCpp || '') : (prob.solutionJs || '');
      const sharedLink = (global.DSAExamCodingTests && typeof global.DSAExamCodingTests.getLinkByTeachId === 'function')
        ? global.DSAExamCodingTests.getLinkByTeachId(prob.id)
        : null;

      if (codePromptScroll) {
        codePromptScroll.innerHTML = `
          <div class="flex flex-wrap items-center gap-2">
            <span class="badge ${diffCls}">${esc(prob.difficulty || 'Trung bình')}</span>
            <span class="badge badge-violet">${esc(prob.source || 'HCMUT CO2003')}</span>
            <span class="badge badge-emerald">${esc(prob.expectedBigO || '')}</span>
            ${sharedLink ? `<span class="badge badge-cyan" title="${sharedLink.sameFnName ? 'Đồng bộ tự động trạng thái PASS &amp; bản nháp code với câu đề gốc ở Tab 2' : 'Đồng bộ tự động trạng thái PASS với câu đề tương đương ở Tab 2'}">🔗 Đồng bộ Tab 2</span>` : ''}
            ${isSolved ? '<span class="badge badge-emerald" data-solved-pill="1">✓ ĐÃ ĐẠT</span>' : ''}
          </div>
          <h3 class="teach-code-prob-title">${esc(prob.title)}</h3>
          ${sharedLink ? `
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <button type="button" class="btn btn-sm" id="teach-jump-exam-btn">📝 Mở câu đề gốc ở Tab 2 →</button>
              <span class="text-sm text-muted">${sharedLink.sameFnName ? 'PASS hoặc gõ code ở đây sẽ tự động đồng bộ sang Tab 2.' : 'PASS ở đây sẽ tự động đánh dấu đạt câu tương đương ở Tab 2.'}</span>
            </div>` : ''}
          <div class="teach-prose">${fmtMd(prob.prompt)}</div>

          ${prob.hint ? `
            <details class="teach-code-hint">
              <summary>💡 Gợi ý tư duy (Mở khi cần hướng đi)</summary>
              <div class="teach-code-hint-body">${fmtMd(prob.hint)}</div>
            </details>` : ''}

          <details class="teach-code-sol">
            <summary>👁 Xem lời giải chuẩn (${curCodeLang === 'cpp' ? 'C++ CO2003' : 'JavaScript ES6'})</summary>
            <div class="teach-code-sol-body">
              <pre class="teach-code-pre"><code>${esc(solCode)}</code></pre>
              <div class="flex flex-wrap items-center gap-2 mt-2">
                <button type="button" class="btn btn-sm btn-emerald" id="teach-load-sol-btn">📥 Nạp lời giải vào Editor</button>
                <button type="button" class="btn btn-sm" id="teach-copy-sol-btn">📋 Copy lời giải</button>
              </div>
            </div>
          </details>
        `;
        codePromptScroll.scrollTop = 0;

        $('teach-jump-exam-btn')?.addEventListener('click', () => {
          saveCurrentDraft();
          const link = global.DSAExamCodingTests && global.DSAExamCodingTests.getLinkByTeachId
            ? global.DSAExamCodingTests.getLinkByTeachId(prob.id)
            : null;
          if (link && global.AppBridge && global.AppBridge.openExamQuestion) {
            close();
            global.AppBridge.openExamQuestion(link.examQid);
          }
        });

        $('teach-load-sol-btn')?.addEventListener('click', () => {
          if (codeEditorEl) {
            codeEditorEl.value = solCode;
            if (global.DSACodeIDE) global.DSACodeIDE.refresh(codeEditorEl);
            saveCurrentDraft();
            lastRunResult = null;
            renderCodeTestResults(prob, null);
            codeEditorEl.focus();
          }
        });
        $('teach-copy-sol-btn')?.addEventListener('click', (e) => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(solCode).catch(() => {});
          }
          const b = e.currentTarget;
          b.textContent = '✓ Đã copy';
          setTimeout(() => { b.textContent = '📋 Copy lời giải'; }, 1200);
        });
      }

      if (editorFnHintEl) {
        editorFnHintEl.textContent = `Hàm mục tiêu: ${prob.fnName}() · ${curCodeLang === 'cpp' ? 'C++ (CO2003 Offline Runner)' : 'JavaScript (ES6)'}`;
      }
      if (codeEditorEl) {
        codeEditorEl.value = getSavedOrStarterCode(prob, curCodeLang);
        if (global.DSACodeIDE) {
          global.DSACodeIDE.setLanguage(codeEditorEl, curCodeLang);
          global.DSACodeIDE.refresh(codeEditorEl);
        }
      }

      if (codeNextProbBtn) {
        if (curCodeProbIdx < probs.length - 1) {
          codeNextProbBtn.textContent = `Bài tiếp: ${probs[curCodeProbIdx + 1].fnName}() ▶`;
        } else if (curModIdx < TC.MODULES.length - 1) {
          codeNextProbBtn.textContent = `Sang Code Bài ${curModIdx + 2}: ${TC.MODULES[curModIdx + 1].shortTitle} ▶`;
        } else {
          codeNextProbBtn.textContent = '↺ Về bài code đầu tiên';
        }
      }

      renderCodeTestResults(prob, lastRunResult);
      syncAiContextBar();
    }

    function runCurrentCode() {
      const prob = getCurrentProblem();
      if (!prob || !CR || !codeEditorEl) return;
      saveCurrentDraft();
      const res = CR.runCodeTests(prob, codeEditorEl.value, curCodeLang);
      lastRunResult = res;
      if (res.ok) {
        if (!solvedCodeIds.has(prob.id)) {
          solvedCodeIds.add(prob.id);
          saveJsonSet(CODE_SOLVED_KEY, solvedCodeIds);
          const badgeRow = codePromptScroll?.querySelector('.flex.flex-wrap.items-center.gap-2');
          if (badgeRow && !badgeRow.querySelector('[data-solved-pill]')) {
            const sp = document.createElement('span');
            sp.className = 'badge badge-emerald';
            sp.setAttribute('data-solved-pill', '1');
            sp.textContent = '✓ ĐÃ ĐẠT';
            badgeRow.appendChild(sp);
          }
        }
        if (global.DSAExamCodingTests && typeof global.DSAExamCodingTests.syncPassFromTeach === 'function') {
          global.DSAExamCodingTests.syncPassFromTeach(prob.id);
        }
        if (global.AppBridge && global.AppBridge.notifyProgressChanged) global.AppBridge.notifyProgressChanged();
      }
      renderCodeTestResults(prob, res);
      // Refresh solved checkmarks without clobbering editor focus/scroll
      const m = getCurrentMod();
      const modStats = countSolvedInMod(m.id);
      if (exSolvedBadge) exSolvedBadge.textContent = `Đã đạt ${modStats.solved} / ${modStats.total} bài`;
      renderRoadmapBar();
      const probs = getModuleProblems(m.id);
      exPillsEl?.querySelectorAll('[data-ex-idx]').forEach((btn, idx) => {
        const p = probs[idx];
        if (!p) return;
        const ok = solvedCodeIds.has(p.id);
        btn.classList.toggle('solved', ok);
        const chk = btn.querySelector('.teach-ex-check');
        if (chk) chk.textContent = ok ? '✓' : `${idx + 1}.`;
      });
      syncAiContextBar();
    }

    function setViewMode(mode, focusTipId) {
      if (activeViewMode === 'code' && mode !== 'code') saveCurrentDraft();
      if (mode === 'code') {
        stopPlay();
        activeViewMode = 'code';
        overlay.classList.remove('tips-mode');
        overlay.classList.remove('leetcode-mode');
        overlay.classList.add('code-mode');
        renderCodingWorkspace();
      } else if (mode === 'tips') {
        stopPlay();
        activeViewMode = 'tips';
        overlay.classList.remove('code-mode');
        overlay.classList.remove('leetcode-mode');
        overlay.classList.add('tips-mode');
        renderTipsWorkspace(focusTipId);
      } else if (mode === 'leetcode') {
        stopPlay();
        activeViewMode = 'leetcode';
        overlay.classList.remove('code-mode');
        overlay.classList.remove('tips-mode');
        overlay.classList.add('leetcode-mode');
        renderLeetCodeWorkspace(false);
      } else {
        activeViewMode = 'lesson';
        overlay.classList.remove('code-mode');
        overlay.classList.remove('tips-mode');
        overlay.classList.remove('leetcode-mode');
        renderLesson();
      }
    }

    function open(moduleId, stepIdx = 0, startMode = 'lesson', focusProbId = null) {
      if (moduleId) {
        const idx = TC.MODULES.findIndex(m => m.id === moduleId);
        if (idx >= 0) curModIdx = idx;
      } else if (global.AppBridge && global.AppBridge.activeSubTab) {
        const idx = TC.MODULES.findIndex(m => m.id === global.AppBridge.activeSubTab);
        if (idx >= 0) curModIdx = idx;
      }
      curStepIdx = Math.max(0, Math.min(getCurrentMod().steps.length - 1, Number(stepIdx) || 0));
      curCodeProbIdx = 0;
      if (focusProbId) {
        const probs = getModuleProblems(getCurrentMod().id);
        const pIdx = probs.findIndex(p => p.id === focusProbId);
        if (pIdx >= 0) curCodeProbIdx = pIdx;
      }
      lastRunResult = null;
      // Close outer drawers cleanly
      if (global.AppBridge) {
        if (global.AppBridge.closeAiDrawer) global.AppBridge.closeAiDrawer();
        if (global.AppBridge.closeTheoryDrawer) global.AppBridge.closeTheoryDrawer();
        if (global.AppBridge.closeDsaRefDrawer) global.AppBridge.closeDsaRefDrawer();
      }
      isOpen = true;
      overlay.classList.add('open');
      document.body.classList.add('teach-open');
      const resolvedMode = (startMode === 'code' || startMode === 'tips' || startMode === 'leetcode') ? startMode : 'lesson';
      setViewMode(resolvedMode);
      syncAiKeyStatus();
    }

    function close() {
      if (activeViewMode === 'code') saveCurrentDraft();
      stopPlay();
      setAiOpen(false);
      isOpen = false;
      overlay.classList.remove('open');
      document.body.classList.remove('teach-open');
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    /* ---------------- Bottom-Right Collapsible Gemini Drawer ---------------- */
    function syncAiModelSelect() {
      if (!aiModelSel || !GT) return;
      const savedModel = GT.getSavedModel();
      const models = (typeof GT.getModelList === 'function') ? GT.getModelList() : [savedModel];
      aiModelSel.innerHTML = models.map(id => `<option value="${esc(id)}">${esc(id)}</option>`).join('');
      if (![...aiModelSel.options].some(o => o.value === savedModel)) {
        const opt = document.createElement('option');
        opt.value = savedModel;
        opt.textContent = savedModel;
        aiModelSel.appendChild(opt);
      }
      aiModelSel.value = savedModel;
    }

    function syncAiKeyStatus() {
      if (!GT) return;
      const k = GT.getSavedKey();
      syncAiModelSelect();
      if (aiKeyStatus) {
        aiKeyStatus.textContent = k ? '✅ Đã kết nối Gemini API Key' : 'Chưa có API Key (đang ở chế độ Demo bài giảng)';
        aiKeyStatus.style.color = k ? 'var(--emerald)' : 'var(--text-muted)';
      }
      if (aiKeyInput) aiKeyInput.value = k;
    }

    function setAiOpen(openFlag) {
      isAiOpen = !!openFlag;
      if (aiDrawer) aiDrawer.classList.toggle('open', isAiOpen);
      if (aiFab) aiFab.classList.toggle('hidden', isAiOpen);
      if (isAiOpen) {
        syncAiContextBar();
        syncAiKeyStatus();
        setTimeout(() => aiInputEl?.focus(), 160);
      }
    }

    function appendAiMsg(role, text, switchMeta = null) {
      if (!aiMsgsEl) return null;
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
      wrap.appendChild(meta);
      wrap.appendChild(bubble);
      aiMsgsEl.appendChild(wrap);
      aiMsgsEl.scrollTop = aiMsgsEl.scrollHeight;
      return bubble;
    }

    function renderAiHistory() {
      if (!aiMsgsEl) return;
      aiMsgsEl.innerHTML = '';
      if (!aiHistory.length) {
        appendAiMsg('ai', 'Chào bạn! Mình là **Gia sư Gemini đồng hành trong Phòng Giảng dạy**. Mình đang đọc trực tiếp **chặng bài giảng, đoạn code C++ và trạng thái mô phỏng** bạn đang xem — cứ bấm gợi ý phía trên hoặc đặt bất kỳ câu hỏi nào nhé!');
      } else {
        aiHistory.forEach(m => {
          const sw = (m.switchedFrom && m.usedModel) ? { switchedFrom: m.switchedFrom, usedModel: m.usedModel } : null;
          appendAiMsg(m.role, m.text, sw);
        });
      }
    }

    function buildOfflineTeachingDemo(userMsg) {
      const m = getCurrentMod();
      if (activeViewMode === 'leetcode') {
        const list = getModuleLeetCode(m.id);
        return `**[Chế độ Demo — Gợi ý LeetCode nâng cao cho ${m.shortTitle}]**\n\n` +
          list.map((p, i) => `${i + 1}. **#${p.num} ${p.title}** (${p.difficulty} · \`${p.bigO}\`): ${p.hint}`).join('\n') +
          `\n\n*(Dán Gemini API Key ở nút **🔑 Cài Key** phía trên để AI gợi ý từng bước không lộ code & review độ phức tạp giúp bạn!)*`;
      }
      if (activeViewMode === 'tips') {
        const tips = getModuleTips(m.id);
        return `**[Chế độ Demo — Mẹo học & đọc nhanh cho ${m.shortTitle}]**\n\n` +
          tips.map((t, i) => `${i + 1}. **${t.title}** — ${t.summary}`).join('\n') +
          `\n\n*(Dán Gemini API Key ở nút **🔑 Cài Key** phía trên để AI tạo câu đố thực hành không giới hạn ngay theo từng mẹo này!)*`;
      }
      if (activeViewMode === 'code') {
        const prob = getCurrentProblem();
        if (prob) {
          if (lastRunResult && lastRunResult.compileError) {
            return `**[Chế độ Demo — Gợi ý sửa lỗi cú pháp cho \`${prob.fnName}()\`]**\n\n` +
              `- **Lỗi hiện tại:** \`${lastRunResult.compileError}\`\n` +
              `- **Hướng xử lý:** Kiểm tra đủ cặp ngoặc \`{}\`, dấu \`;\`, và đảm bảo giữ nguyên tên hàm \`${prob.fnName}\`.\n` +
              `- **Gợi ý thuật toán:** ${prob.hint}\n\n` +
              `*(Dán Gemini API Key ở nút **🔑 Cài Key** phía trên để AI đọc trực tiếp từng dòng code bạn viết và chỉ lỗi chi tiết!)*`;
          }
          if (lastRunResult && lastRunResult.ok) {
            return `**[Chế độ Demo — Chúc mừng bạn đã PASS \`${prob.fnName}()\` (${lastRunResult.passed}/${lastRunResult.total})!]**\n\n` +
              `- **Mục tiêu Big-O của đề:** \`${prob.expectedBigO}\`.\n` +
              `- Bạn có thể tự kiểm tra xem lời giải của mình đã đạt đúng độ phức tạp này chưa, hoặc đối chiếu với mục **👁 Xem lời giải chuẩn** ở cột bên trái!\n\n` +
              `*(Dán Gemini API Key để Gemini review code & tối ưu sâu hơn cho bài thi CO2003!)*`;
          }
          const firstFail = lastRunResult && (lastRunResult.results || []).find(r => !r.pass);
          const failNote = firstFail
            ? `\n- **Testcase sai đầu tiên (#${firstFail.idx}):** Input \`${firstFail.input}\` → Mong đợi \`${firstFail.expected}\`, nhưng code trả về \`${firstFail.actual}\`${firstFail.error ? ` (Lỗi: ${firstFail.error})` : ''}.`
            : '\n- Hãy bấm **▶ Run & Check** trước để xem kết quả trên 5 testcase chuẩn HCMUT.';
          return `**[Chế độ Demo — Hỗ trợ thực hành \`${prob.fnName}()\` (${m.shortTitle})]**\n` +
            failNote +
            `\n- **Gợi ý tư duy:** ${prob.hint}\n` +
            `- **Độ phức tạp mục tiêu:** \`${prob.expectedBigO}\`\n\n` +
            `*(Dán Gemini API Key ở nút **🔑 Cài Key** ngay phía trên để Gemini phân tích chi tiết chính xác từng dòng code trong Editor của bạn!)*`;
        }
      }
      const st = getCurrentStage();
      const q = (userMsg || '').toLowerCase();
      if (q.includes('code') || q.includes('dòng')) {
        const notes = (st.codeNotes || []).map(n => `- **${n.tag}:** ${n.text}`).join('\n');
        return `**[Chế độ Demo — Phân tích code của chặng "${st.title}"]**\n\nĐộ phức tạp: **\`${st.codeComplexity || 'Xem bài giảng'}\`**\n${notes || 'Hãy chú ý điều kiện dừng và thứ tự cập nhật con trỏ trong đoạn code mẫu.'}\n\n*(Dán Gemini API Key ở nút 🔑 Cài Key phía trên để hỏi đáp sâu từng dòng code theo ý bạn!)*`;
      }
      if (q.includes('câu hỏi') || q.includes('kiểm tra') || q.includes('quiz')) {
        return st.checkpoint
          ? `**[Chế độ Demo — Câu hỏi kiểm tra nhanh cho chặng hiện tại]**\n\n${st.checkpoint.q}\n\n*(Thử tự suy nghĩ trước, hoặc mở hộp **"💡 Tự kiểm tra tư duy"** ở cột bên trái để đối chiếu lời giải chi tiết!)*`
          : `**[Chế độ Demo]** Bạn hãy thử tự giải thích lại bất biến chính của **${st.title}** rồi dán API Key để Gemini chấm chi tiết!`;
      }
      return `**[Chế độ Demo — Đồng bộ Bài ${m.number}, Chặng ${curStepIdx + 1}/${m.steps.length}]**\n\nBạn đang học: **${st.title}**.\n- **Điểm cốt lõi cần quan sát trên mô phỏng:** ${st.simWatch}\n- **Trạng thái mô phỏng hiện tại:** ${activeSimObj ? activeSimObj.getSummary(simStepIdx) : 'Đã sẵn sàng.'}\n\n*(Dán Gemini API Key miễn phí tại Google AI Studio qua nút **🔑 Cài Key** ngay phía trên để Gemini giải đáp không giới hạn mọi câu hỏi sâu về bài giảng này!)*`;
    }

    async function sendAi(promptText) {
      const msg = (promptText ?? (aiInputEl ? aiInputEl.value : '')).trim();
      if (!msg || isAiBusy || !GT) return;
      isAiBusy = true;
      if (aiInputEl) aiInputEl.value = '';
      if (aiSendBtn) aiSendBtn.disabled = true;

      appendAiMsg('user', msg);
      const typing = appendAiMsg('ai', '⏳ Gia sư đang đọc bài giảng & trạng thái mô phỏng...');
      const ctx = buildTeachingContext().summary;
      const apiKey = GT.getSavedKey();

      try {
        let replyText;
        let switchMeta = null;
        if (!apiKey) {
          await new Promise(r => setTimeout(r, 220));
          replyText = buildOfflineTeachingDemo(msg);
        } else {
          const r = await GT.callGemini({
            apiKey,
            model: GT.getSavedModel(),
            history: aiHistory.slice(-10),
            userMessage: msg,
            simContext: ctx,
            onStatus: (s) => { if (typing) typing.innerHTML = fmtMd(s); }
          });
          replyText = r.cleanText;
          if (r.switchedFrom && r.usedModel) {
            GT.saveModel(r.usedModel);
            if (global.AppBridge) global.AppBridge.notifyKeyChanged();
            switchMeta = { switchedFrom: r.switchedFrom, usedModel: r.usedModel };
          }
        }
        if (typing && typing.parentElement) typing.parentElement.remove();
        appendAiMsg('ai', replyText, switchMeta);
        aiHistory.push({ role: 'user', text: msg });
        aiHistory.push({ role: 'ai', text: replyText, ...(switchMeta || {}) });
        GT.saveChatHistory('teach', aiHistory);
      } catch (err) {
        if (typing) typing.innerHTML = fmtMd(`⚠️ **Lỗi Gemini:** ${err.message}`);
      } finally {
        isAiBusy = false;
        if (aiSendBtn) aiSendBtn.disabled = false;
        aiInputEl?.focus();
      }
    }

    // Wire Classroom Controls
    moduleSel?.addEventListener('change', () => {
      if (activeViewMode === 'code') saveCurrentDraft();
      const idx = TC.MODULES.findIndex(m => m.id === moduleSel.value);
      if (idx >= 0) {
        curModIdx = idx;
        curStepIdx = 0;
        curCodeProbIdx = 0;
        lcFilter = 'all';
        lastRunResult = null;
        if (activeViewMode === 'code') renderCodingWorkspace();
        else if (activeViewMode === 'tips') renderTipsWorkspace();
        else if (activeViewMode === 'leetcode') renderLeetCodeWorkspace(false);
        else renderLesson();
      }
    });
    modeTipsBtn?.addEventListener('click', () => {
      setViewMode(activeViewMode === 'tips' ? 'lesson' : 'tips');
    });
    modeLcBtn?.addEventListener('click', () => {
      setViewMode(activeViewMode === 'leetcode' ? 'lesson' : 'leetcode');
    });
    $('teach-lc-back-lesson-btn')?.addEventListener('click', () => {
      setViewMode('lesson');
    });
    $('teach-lc-goto-code-btn')?.addEventListener('click', () => {
      setViewMode('code');
    });
    $('teach-tips-back-lesson-btn')?.addEventListener('click', () => {
      setViewMode('lesson');
    });
    $('teach-tips-goto-code-btn')?.addEventListener('click', () => {
      setViewMode('code');
    });
    modeCodeBtn?.addEventListener('click', () => {
      setViewMode(activeViewMode === 'code' ? 'lesson' : 'code');
    });
    stageCodeCta?.addEventListener('click', () => {
      setViewMode('code');
    });
    $('teach-code-back-lesson-btn')?.addEventListener('click', () => {
      setViewMode('lesson');
    });
    codeNextProbBtn?.addEventListener('click', () => {
      saveCurrentDraft();
      const probs = getModuleProblems();
      if (curCodeProbIdx < probs.length - 1) {
        curCodeProbIdx++;
        lastRunResult = null;
        renderCodingWorkspace();
      } else if (curModIdx < TC.MODULES.length - 1) {
        curModIdx++;
        curStepIdx = 0;
        curCodeProbIdx = 0;
        lastRunResult = null;
        renderCodingWorkspace();
      } else {
        curCodeProbIdx = 0;
        lastRunResult = null;
        renderCodingWorkspace();
      }
    });

    // Coding Editor & Language Switcher Controls
    overlay.querySelectorAll('[data-teach-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.teachLang === 'js' ? 'js' : 'cpp';
        if (nextLang === curCodeLang) return;
        saveCurrentDraft();
        curCodeLang = nextLang;
        lastRunResult = null;
        renderCodingWorkspace();
      });
    });
    $('teach-code-run-btn')?.addEventListener('click', runCurrentCode);
    $('teach-code-reset-btn')?.addEventListener('click', () => {
      const prob = getCurrentProblem();
      if (!prob || !codeEditorEl) return;
      delete codeDrafts[draftKey(prob, curCodeLang)];
      saveJsonObj(CODE_DRAFTS_KEY, codeDrafts);
      codeEditorEl.value = curCodeLang === 'cpp' ? (prob.starterCpp || '') : (prob.starterJs || '');
      if (global.DSACodeIDE) global.DSACodeIDE.refresh(codeEditorEl);
      lastRunResult = null;
      renderCodeTestResults(prob, null);
      syncAiContextBar();
      codeEditorEl.focus();
    });
    $('teach-code-ask-ai-btn')?.addEventListener('click', () => {
      const prob = getCurrentProblem();
      saveCurrentDraft();
      setAiOpen(true);
      if (aiInputEl && prob) {
        if (lastRunResult && lastRunResult.compileError) {
          aiInputEl.value = `Code ${curCodeLang.toUpperCase()} bài ${prob.fnName}() của mình bị lỗi biên dịch. Hãy chỉ rõ lỗi ở dòng nào và cách sửa!`;
        } else if (lastRunResult && lastRunResult.ok) {
          aiInputEl.value = `Mình đã PASS 100% bài ${prob.fnName}()! Hãy review code của mình về độ phức tạp Big-O, edge cases và phong cách chuẩn CO2003 nhé!`;
        } else if (lastRunResult && !lastRunResult.ok) {
          aiInputEl.value = `Code ${curCodeLang.toUpperCase()} bài ${prob.fnName}() của mình mới đạt ${lastRunResult.passed}/${lastRunResult.total} testcase. Hãy gợi ý lỗi tư duy (đừng vội chép trọn lời giải) để mình tự sửa!`;
        } else {
          aiInputEl.value = `Hãy gợi ý hướng tư duy và các bẫy edge case cho bài code ${prob.fnName}() mà chưa lộ hết code mẫu!`;
        }
        aiInputEl.focus();
      }
    });
    if (codeEditorEl && global.DSACodeIDE) {
      global.DSACodeIDE.attach(codeEditorEl, {
        lang: curCodeLang,
        fillHeight: true,
        onRun: runCurrentCode
      });
    }
    codeEditorEl?.addEventListener('input', () => {
      saveCurrentDraft();
    });
    if (!global.DSACodeIDE) {
      codeEditorEl?.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          runCurrentCode();
          return;
        }
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = codeEditorEl.selectionStart;
          const end = codeEditorEl.selectionEnd;
          const val = codeEditorEl.value;
          codeEditorEl.value = val.slice(0, start) + '  ' + val.slice(end);
          codeEditorEl.selectionStart = codeEditorEl.selectionEnd = start + 2;
          saveCurrentDraft();
        }
      });
    }
    prevStageBtn?.addEventListener('click', () => {
      if (curStepIdx > 0) { curStepIdx--; renderLesson(); }
      else if (curModIdx > 0) { curModIdx--; curStepIdx = getCurrentMod().steps.length - 1; renderLesson(); }
    });
    nextStageBtn?.addEventListener('click', () => {
      const m = getCurrentMod();
      if (curStepIdx < m.steps.length - 1) { curStepIdx++; renderLesson(); }
      else if (curModIdx < TC.MODULES.length - 1) { curModIdx++; curStepIdx = 0; renderLesson(); }
    });

    $('teach-sim-first-btn')?.addEventListener('click', () => { stopPlay(); simStepIdx = 0; renderSimulation(); });
    $('teach-sim-prev-btn')?.addEventListener('click', () => { stopPlay(); if (simStepIdx > 0) { simStepIdx--; renderSimulation(); } });
    $('teach-sim-next-btn')?.addEventListener('click', () => { stopPlay(); if (activeSimObj && simStepIdx < activeSimObj.totalSteps - 1) { simStepIdx++; renderSimulation(); } });
    $('teach-sim-last-btn')?.addEventListener('click', () => { stopPlay(); if (activeSimObj) { simStepIdx = Math.max(0, activeSimObj.totalSteps - 1); renderSimulation(); } });
    simPlayBtn?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      if (!activeSimObj || activeSimObj.totalSteps <= 1) return;
      if (simStepIdx >= activeSimObj.totalSteps - 1) simStepIdx = 0;
      renderSimulation();
      simPlayBtn.textContent = '⏸ Dừng';
      playTimer = setInterval(() => {
        if (activeSimObj && simStepIdx < activeSimObj.totalSteps - 1) { simStepIdx++; renderSimulation(); }
        else stopPlay();
      }, 950);
    });

    $('teach-goto-lab-btn')?.addEventListener('click', () => {
      const modId = getCurrentMod().id;
      close();
      if (global.AppBridge) {
        if (global.AppBridge.switchMainTab) global.AppBridge.switchMainTab('theory');
        if (global.AppBridge.switchSubTab) global.AppBridge.switchSubTab(modId);
      }
    });
    $('teach-goto-exam-btn')?.addEventListener('click', () => {
      const topic = getCurrentMod().examTopic || 'all';
      close();
      if (global.AppBridge && global.AppBridge.openExamTopic) global.AppBridge.openExamTopic(topic);
    });
    $('teach-fullscreen-btn')?.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        if (overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    });
    $('teach-close-btn')?.addEventListener('click', close);

    // Wire Bottom-Right Gemini Drawer Controls
    aiFab?.addEventListener('click', () => setAiOpen(true));
    $('teach-ai-close-btn')?.addEventListener('click', () => setAiOpen(false));
    $('teach-ai-clear-btn')?.addEventListener('click', () => {
      aiHistory = [];
      if (GT) GT.clearChatHistory('teach');
      renderAiHistory();
    });
    $('teach-ai-toggle-key-btn')?.addEventListener('click', () => {
      if (aiKeyForm) aiKeyForm.style.display = aiKeyForm.style.display === 'none' ? 'flex' : 'none';
    });
    $('teach-ai-save-key-btn')?.addEventListener('click', () => {
      if (GT && aiKeyInput) {
        const k = aiKeyInput.value.trim();
        GT.saveKey(k);
        if (aiKeyForm) aiKeyForm.style.display = 'none';
        if (global.AppBridge) global.AppBridge.notifyKeyChanged();
        syncAiKeyStatus();
        if (k) {
          GT.listAvailableModels(k).then(models => {
            if (models.length) {
              if (global.AppBridge) global.AppBridge.notifyKeyChanged();
              else syncAiModelSelect();
            }
          }).catch(() => {});
        }
      }
    });
    aiModelSel?.addEventListener('change', () => {
      if (!GT) return;
      GT.saveModel(aiModelSel.value);
      if (global.AppBridge) global.AppBridge.notifyKeyChanged();
      else syncAiModelSelect();
    });
    $('teach-ai-fetch-models-btn')?.addEventListener('click', async () => {
      if (!GT) return;
      const k = (aiKeyInput?.value || GT.getSavedKey()).trim();
      if (!k) {
        if (aiKeyStatus) { aiKeyStatus.textContent = '⚠️ Hãy dán API Key trước khi tải DS Model.'; aiKeyStatus.style.color = 'var(--amber)'; }
        return;
      }
      GT.saveKey(k);
      if (aiKeyStatus) { aiKeyStatus.textContent = '🔄 Đang tải danh sách model...'; aiKeyStatus.style.color = 'var(--cyan)'; }
      try {
        const models = await GT.listAvailableModels(k);
        if (models.length) {
          if (typeof GT.saveModelList === 'function') GT.saveModelList(models);
          const cur = GT.getSavedModel();
          const pick = models.some(m => m.id === cur) ? cur : models[0].id;
          GT.saveModel(pick);
          if (global.AppBridge) global.AppBridge.notifyKeyChanged();
          else syncAiModelSelect();
          if (aiKeyStatus) { aiKeyStatus.textContent = `✅ Đã tải ${models.length} model khả dụng!`; aiKeyStatus.style.color = 'var(--emerald)'; }
        } else if (aiKeyStatus) {
          aiKeyStatus.textContent = 'Không tìm thấy model phù hợp cho key này.';
          aiKeyStatus.style.color = 'var(--amber)';
        }
      } catch (e) {
        if (aiKeyStatus) { aiKeyStatus.textContent = `⚠️ Lỗi tải model: ${e.message}`; aiKeyStatus.style.color = 'var(--rose)'; }
      }
    });
    aiSendBtn?.addEventListener('click', () => sendAi());
    aiInputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAi(); }
    });
    overlay.querySelectorAll('[data-teach-ai-chip]').forEach(btn => {
      btn.addEventListener('click', () => sendAi(btn.dataset.teachAiChip));
    });

    // Global Launch Triggers (Header button + Theory Handbook Bar button)
    $('teach-open-header-btn')?.addEventListener('click', () => open());
    $('teach-open-lab-bar-btn')?.addEventListener('click', () => open());

    // Keyboard shortcuts inside Fullscreen Classroom
    document.addEventListener('keydown', (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        if (isAiOpen) { e.stopPropagation(); setAiOpen(false); }
        else { e.stopPropagation(); close(); }
        return;
      }
      const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (activeViewMode !== 'lesson') return;
      if (e.altKey && e.key === 'ArrowRight') { nextStageBtn?.click(); }
      else if (e.altKey && e.key === 'ArrowLeft') { prevStageBtn?.click(); }
      else if (e.key === 'ArrowRight') { $('teach-sim-next-btn')?.click(); }
      else if (e.key === 'ArrowLeft') { $('teach-sim-prev-btn')?.click(); }
    });

    if (global.AppBridge) {
      global.AppBridge.onKeyChanged.push(syncAiKeyStatus);
      global.AppBridge.openTeachingStudio = open;
      global.AppBridge.closeTeachingStudio = close;
      if (Array.isArray(global.AppBridge.onSharedCodeSync)) {
        global.AppBridge.onSharedCodeSync.push((source) => {
          const freshSolved = loadJsonSet(CODE_SOLVED_KEY);
          solvedCodeIds.clear();
          freshSolved.forEach(id => solvedCodeIds.add(id));
          const freshDrafts = loadJsonObj(CODE_DRAFTS_KEY);
          Object.keys(codeDrafts).forEach(k => delete codeDrafts[k]);
          Object.assign(codeDrafts, freshDrafts);
          if (source === 'exam' && isOpen) {
            if (activeViewMode === 'code') renderCodingWorkspace();
            else renderRoadmapBar();
          }
        });
      }
      if (Array.isArray(global.AppBridge.onProgressChanged)) {
        global.AppBridge.onProgressChanged.push(() => {
          if (!isOpen) return;
          if (activeViewMode === 'leetcode') renderLeetCodeWorkspace(true);
          else renderRoadmapBar();
        });
      }
      if (Array.isArray(global.AppBridge.onProgressReset)) {
        global.AppBridge.onProgressReset.push(() => {
          visitedStages.clear();
          viewedTipIds.clear();
          solvedCodeIds.clear();
          if (isOpen) {
            if (activeViewMode === 'code') renderCodingWorkspace();
            else if (activeViewMode === 'tips') renderTipsWorkspace();
            else if (activeViewMode === 'leetcode') renderLeetCodeWorkspace(false);
            else renderLesson();
          }
        });
      }
    }

    renderAiHistory();
    syncAiKeyStatus();

    // Auto-open if dedicated entry page sets data-default-teach="true"
    if (document.body.dataset.defaultTeach === 'true') {
      open(document.body.dataset.defaultSubtab || 'complexity', 0);
    }
  }

  global.TeachingStudioUI = { init };
})(window);
