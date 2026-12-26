/* ==========================================================================
   Extended Interactive Labs UI (Labs 5–9: BST, AVL & Splay, B-Tree, Heap, Graph)
   + Universal Side Visualizer Handlers for Tab 2 (Exam) & Tab 3 (Gemini AI)
   Zero-build, file:// safe IIFE module attaching window.ExtendedLabsUI.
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

  function renderMetrics(el, list) {
    if (!el) return;
    el.innerHTML = list.map(m => `
      <div class="metric-box">
        <div class="metric-label">${esc(m.label)}</div>
        <div class="metric-val ${m.cls || ''}">${esc(m.val)}</div>
        ${m.sub ? `<div class="metric-sub">${esc(m.sub)}</div>` : ''}
      </div>`).join('');
  }

  /* ==================== LAB 5: BINARY TREE & BST ==================== */

  const BST_PRESETS = {
    ck221_q25: {
      name: 'CK221 Q25 — Chèn 3, 7, 12, 5, 10, 2, 8, 9 vào BST',
      mode: 'build', insert: '3, 7, 12, 5, 10, 2, 8, 9', del: '', strat: 'pred'
    },
    gk212_q2: {
      name: 'GK212 Q2 — Chèn 71, 65, 84, 67, 69, 83 → Nút sâu nhất (69)',
      mode: 'build', insert: '71, 65, 84, 67, 69, 83', del: '', strat: 'pred'
    },
    bst_del_pred: {
      name: 'Xóa nút 2 con BST (Predecessor — Lớn nhất cây con trái)',
      mode: 'build', insert: '50, 30, 70, 20, 40, 60, 80, 35, 45', del: '50, 30', strat: 'pred'
    },
    ck221_pre_in: {
      name: 'CK221 Q18/20 — Dựng cây từ PreOrder + InOrder',
      mode: 'pre-in', seq1: 'A, B, C, D, E, K, F, G', seq2: 'B, C, A, D, K, E, F, G'
    },
    ck231_in_post: {
      name: 'CK231 Q46 — Dựng cây từ InOrder + PostOrder',
      mode: 'in-post', seq1: 'D, B, E, A, F, C, G', seq2: 'D, E, B, F, G, C, A'
    },
    ck231_post_bst: {
      name: 'CK231 Q52 — Dựng BST chỉ từ PostOrder (LRN)',
      mode: 'post-bst', seq1: '2, 5, 4, 9, 12, 10, 7', seq2: ''
    },
    ck211_bracket: {
      name: 'CK211 Q4 — Nhập cây dấu ngoặc 67(51(...),71(...))',
      mode: 'bracket', bracket: '67(51(47(44,N),56(N,63)),71(69,82(73,86)))'
    },
    ck181_bracket_dash: {
      name: 'CK181 — Nhập cây dấu ngoặc dấu gạch ngang 18 (12 44 (23 (20 -) 52))',
      mode: 'bracket', bracket: '18 (12 44 (23 (20 -) 52))'
    }
  };

  function renderTreeSummaryHTML(info) {
    if (!info) return '';
    const lvls = (info.levels || []).map((arr, i) =>
      `<span class="badge" style="background:var(--bg-elevated);border:1px solid var(--border);color:var(--text-primary)">L${i}: [${arr.join(', ')}] (Σ=${info.levelSums[i]})</span>`
    ).join(' ');
    return `
      <div class="callout" style="margin-top:0">
        <div class="text-sm"><strong>PreOrder (NLR):</strong> <code class="mono">${esc((info.nlr || []).join(' '))}</code></div>
        <div class="text-sm mt-1"><strong>InOrder (LNR):</strong> <code class="mono">${esc((info.lnr || []).join(' '))}</code></div>
        <div class="text-sm mt-1"><strong>PostOrder (LRN):</strong> <code class="mono">${esc((info.lrn || []).join(' '))}</code></div>
        <div class="text-sm mt-1"><strong>BFS (Theo mức):</strong> <code class="mono">${esc((info.bfs || []).join(' '))}</code></div>
        <div class="text-sm mt-2"><strong>Nút lá (${(info.leaves || []).length}):</strong> <code class="mono">${esc((info.leaves || []).join(', '))}</code> · <strong>Tổng lá:</strong> <code>${info.leafSum}</code></div>
        <div class="flex flex-wrap gap-1 mt-2">${lvls}</div>
        <div class="text-sm mt-2"><strong>Ký pháp ngoặc:</strong> <code class="mono" style="word-break:break-all">${esc(info.bracket || 'N')}</code></div>
      </div>`;
  }

  function initBSTLab() {
    const TE = global.DSATreeEngine;
    const VR = global.DSAVisualRenderers;
    const presetSel = $('bst-preset-select');
    const modeSel = $('bst-mode-select');
    if (!TE || !VR || !presetSel || !modeSel) return;

    presetSel.innerHTML = Object.entries(BST_PRESETS)
      .map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');

    let sim = null;
    let stepIdx = 0;

    function syncInputsVisibility() {
      const m = modeSel.value;
      if ($('bst-inputs-build')) $('bst-inputs-build').style.display = m === 'build' ? 'block' : 'none';
      if ($('bst-inputs-recon')) $('bst-inputs-recon').style.display = (m === 'pre-in' || m === 'in-post' || m === 'post-bst') ? 'block' : 'none';
      if ($('bst-inputs-bracket')) $('bst-inputs-bracket').style.display = m === 'bracket' ? 'block' : 'none';
      if ($('bst-seq1-label')) {
        $('bst-seq1-label').textContent = m === 'pre-in' ? 'Chuỗi 1 — PreOrder (NLR):'
          : (m === 'in-post' ? 'Chuỗi 1 — InOrder (LNR):' : 'Chuỗi PostOrder (LRN) của BST:');
      }
      if ($('bst-seq2-label')) {
        $('bst-seq2-label').style.display = m === 'post-bst' ? 'none' : 'block';
        $('bst-seq2-label').textContent = m === 'pre-in' ? 'Chuỗi 2 — InOrder (LNR):' : 'Chuỗi 2 — PostOrder (LRN):';
      }
      if ($('bst-seq2-input')) $('bst-seq2-input').style.display = m === 'post-bst' ? 'none' : 'block';
    }

    function run() {
      const m = modeSel.value;
      if (m === 'build') {
        sim = TE.simulateBST($('bst-insert-input').value, $('bst-delete-input').value, $('bst-del-strat').value);
      } else if (m === 'pre-in') {
        const res = TE.reconstructFromPreIn($('bst-seq1-input').value, $('bst-seq2-input').value);
        sim = {
          root: res.root,
          info: res.info,
          steps: res.error
            ? [{ op: 'LỖI', tree: null, highlight: [], desc: res.error }]
            : (res.steps || [])
        };
        if (!sim.steps.length) sim.steps.push({ op: 'HOÀN TẤT', tree: res.root, highlight: [], desc: 'Đã khôi phục cây từ PreOrder + InOrder.' });
      } else if (m === 'in-post') {
        const res = TE.reconstructFromInPost($('bst-seq1-input').value, $('bst-seq2-input').value);
        sim = {
          root: res.root,
          info: res.info,
          steps: res.error
            ? [{ op: 'LỖI', tree: null, highlight: [], desc: res.error }]
            : (res.steps || [])
        };
        if (!sim.steps.length) sim.steps.push({ op: 'HOÀN TẤT', tree: res.root, highlight: [], desc: 'Đã khôi phục cây từ InOrder + PostOrder.' });
      } else if (m === 'post-bst') {
        const res = TE.reconstructBSTFromPost($('bst-seq1-input').value);
        sim = {
          root: res.root,
          info: res.info,
          steps: res.error
            ? [{ op: 'LỖI', tree: null, highlight: [], desc: res.error }]
            : (res.steps && res.steps.length ? res.steps : [{ op: 'POST-BST', tree: res.root, highlight: res.root ? [res.root.key] : [], desc: `Khôi phục BST từ PostOrder.` }])
        };
      } else {
        const root = TE.parseBracketTree($('bst-bracket-input').value);
        const info = TE.analyzeBinaryTree(root);
        sim = {
          root,
          info,
          steps: [{ op: 'BRACKET', tree: root, highlight: root ? [root.key] : [], desc: root ? `Đã phân tích cây dấu ngoặc gồm **${info.nodeCount}** nút, chiều cao **H = ${info.height}**.` : 'Chuỗi dấu ngoặc rỗng hoặc chưa hợp lệ.' }]
        };
      }
      stepIdx = 0;
      render();
    }

    function render() {
      if (!sim || !sim.steps || !sim.steps.length) return;
      stepIdx = Math.max(0, Math.min(sim.steps.length - 1, stepIdx));
      const cur = sim.steps[stepIdx];
      const curInfo = TE.analyzeBinaryTree(cur.tree);

      if ($('bst-step-badge')) $('bst-step-badge').textContent = `Bước ${stepIdx + 1} / ${sim.steps.length}`;

      renderMetrics($('bst-metrics'), [
        { label: 'Số nút (N)', val: curInfo.nodeCount, cls: 'cyan' },
        { label: 'Chiều cao H (1-based)', val: curInfo.height, cls: 'emerald', sub: `Mức sâu nhất: L${Math.max(0, curInfo.height - 1)}` },
        { label: 'Số lá / Tổng lá', val: `${curInfo.leaves.length} / ${curInfo.leafSum}`, cls: 'amber' },
        { label: 'Kiểm tra BST / AVL', val: `${curInfo.isBST ? 'BST ✓' : 'Không BST'} · ${curInfo.isAVL ? 'AVL ✓' : 'Lệch'}`, cls: curInfo.isBST ? 'emerald' : 'rose' }
      ]);

      VR.renderBinaryTreeSVG($('bst-svg-container'), cur.tree, VR.treeStepOpts(cur, { showBF: false }));
      if ($('bst-traversals-box')) $('bst-traversals-box').innerHTML = VR.renderReconstructSplitHTML(cur) + renderTreeSummaryHTML(curInfo);

      if (global.AppBridge) {
        global.AppBridge.renderWalkthroughBox($('bst-walkthrough'), {
          title: 'Truy vết Dựng & Duyệt Cây từng Bước',
          subtitle: `Bước ${stepIdx + 1}/${sim.steps.length}`,
          onStepClick: (i) => { stepIdx = i; render(); },
          steps: sim.steps.map((st, idx) => ({
            title: `${idx + 1}. ${st.op}`,
            badge: idx === stepIdx ? 'Đang xem' : '',
            badgeCls: idx === stepIdx ? 'badge-emerald' : 'badge-cyan',
            tone: idx === stepIdx ? 'active' : '',
            body: st.desc
          }))
        });
        global.AppBridge.notifyContext();
      }
    }

    presetSel.addEventListener('change', () => {
      const p = BST_PRESETS[presetSel.value];
      if (!p) return;
      modeSel.value = p.mode;
      syncInputsVisibility();
      if (p.insert !== undefined) $('bst-insert-input').value = p.insert;
      if (p.del !== undefined) $('bst-delete-input').value = p.del;
      if (p.strat) $('bst-del-strat').value = p.strat;
      if (p.seq1 !== undefined) $('bst-seq1-input').value = p.seq1;
      if (p.seq2 !== undefined) $('bst-seq2-input').value = p.seq2;
      if (p.bracket !== undefined) $('bst-bracket-input').value = p.bracket;
      run();
    });
    modeSel.addEventListener('change', () => { syncInputsVisibility(); run(); });
    $('bst-run-btn')?.addEventListener('click', run);
    $('bst-prev-btn')?.addEventListener('click', () => { if (stepIdx > 0) { stepIdx--; render(); } });
    $('bst-next-btn')?.addEventListener('click', () => { if (sim && stepIdx < sim.steps.length - 1) { stepIdx++; render(); } });

    if (global.AppBridge) {
      global.AppBridge.providers['bst'] = () => {
        const cur = sim && sim.steps[stepIdx];
        const info = cur ? TE.analyzeBinaryTree(cur.tree) : null;
        return {
          badge: `Lab 5: Cây & BST (Bước ${stepIdx + 1}/${sim ? sim.steps.length : 1})`,
          summary: `Tab 1.5 — Binary Tree & BST (Chế độ: ${modeSel.value})\n` +
            (info ? `N=${info.nodeCount}, H=${info.height}, NLR=[${info.nlr.join(' ')}], LNR=[${info.lnr.join(' ')}], LRN=[${info.lrn.join(' ')}], Lá=[${info.leaves.join(', ')}] (tổng ${info.leafSum}).` : 'Chưa có cây.') +
            (cur ? `\nBước đang xem: ${cur.op} — ${cur.desc}` : '')
        };
      };
    }

    syncInputsVisibility();
    run();
  }

  /* ==================== LAB 6: AVL TREE & SPLAY TREE ==================== */

  const AVLS_PRESETS = {
    ck201_q13: {
      name: 'CK201 Q13 — AVL chèn 2, 1, 4, 5, 9, 3, 6, 7 → NLR: 4 2 1 3 6 5 9 7',
      type: 'avl', init: '', ops: '2, 1, 4, 5, 9, 3, 6, 7', del: ''
    },
    ck231_q37: {
      name: 'CK231 Q37 — AVL chèn 2, 8, 12, 3, 4 → NLR: 8 3 2 4 12',
      type: 'avl', init: '', ops: '2, 8, 12, 3, 4', del: ''
    },
    ck201_q14: {
      name: 'CK201 Q14 / CK221 Q49 — AVL 50 40 30 10 45 60 55 xóa 50 → L2 = 105',
      type: 'avl', init: '50 40 30 10 45 60 55', ops: '', del: '50'
    },
    ck231_q45: {
      name: 'CK231 Q45 — AVL xóa 13 → NLR: 25 20 15 22 40 30',
      type: 'avl', init: '25(13(10,20(15,22)),40(30,N))', ops: '', del: '13'
    },
    ck211_q4: {
      name: 'CK211 Q4 — AVL 67(51(...),71(...)) chèn 79, 68 → Tổng lá = 411',
      type: 'avl', init: '67(51(47(44,N),56(N,63)),71(69,82(73,86)))', ops: '79, 68', del: ''
    },
    ck211_q19: {
      name: 'CK211 Q19 — AVL 44(38(...),109(...)) xóa 19, 23, 83 → L1 = 113',
      type: 'avl', init: '44(38(19(N,23),N),109(83,167))', ops: '', del: '19, 23, 83'
    },
    ck202_cq_q2: {
      name: 'CK202 CQ Q2 — AVL 49(33(...),55(...)) xóa 55, 53, 51 → L1+L2 = 282',
      type: 'avl', init: '49(33(29(26,N),38(N,45)),55(51(50,53),64(61,68)))', ops: '', del: '55, 53, 51'
    },
    ck182_c2: {
      name: 'CK182 C2 — AVL xóa 1 gây xoay kép liên hoàn (Cascade)',
      type: 'avl', init: '5(2(1,3(N,4)),8(6(N,7),10(9,11(N,12))))', ops: '', del: '1'
    },
    ck201_q10_splay: {
      name: 'CK201 Q10 — Splay chèn 7, 15, 6, 16, 9, 11, 4 → H = 4',
      type: 'splay-bu', init: '', ops: '7, 15, 6, 16, 9, 11, 4', del: ''
    },
    ck211_q25_splay: {
      name: 'CK211 Q25 — Splay 30(29,31(N,32(N,35))) chèn 37, 33 → L2 có 3 nút',
      type: 'splay-bu', init: '30(29,31(N,32(N,35)))', ops: '37, 33', del: ''
    },
    ck231_q27_splay: {
      name: 'CK231 Q27 — Splay Bottom-Up Delete (chèn + xóa gốc)',
      type: 'splay-bu', init: '', ops: '10, 20, 30, 40, 50, S:20', del: '30'
    },
    quiz_splay_td: {
      name: 'Quiz Splay Q9 — Splay Top-Down Delete & Search không tìm thấy',
      type: 'splay-td', init: '', ops: '15, 10, 20, 8, 12, 17, 25, S:13', del: '15'
    }
  };

  function initAVLSplayLab() {
    const TE = global.DSATreeEngine;
    const VR = global.DSAVisualRenderers;
    const presetSel = $('avls-preset-select');
    const typeSel = $('avls-type-select');
    if (!TE || !VR || !presetSel || !typeSel) return;

    presetSel.innerHTML = Object.entries(AVLS_PRESETS)
      .map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');

    let sim = null;
    let stepIdx = 0;
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const b = $('avls-play-btn');
      if (b) b.textContent = '▶ Tự chạy';
    }

    function run() {
      stopPlay();
      const t = typeSel.value;
      const initStr = $('avls-init-input').value;
      const opsStr = $('avls-ops-input').value;
      const delStr = $('avls-del-input').value;
      if (t === 'avl') {
        sim = TE.simulateAVL(opsStr, delStr, initStr);
      } else {
        sim = TE.simulateSplay(opsStr, delStr, initStr, t === 'splay-td' ? 'top-down' : 'bottom-up');
      }
      stepIdx = 0;
      render();
    }

    function render() {
      if (!sim || !sim.steps || !sim.steps.length) return;
      stepIdx = Math.max(0, Math.min(sim.steps.length - 1, stepIdx));
      const cur = sim.steps[stepIdx];
      const isAVL = typeSel.value === 'avl';
      const curInfo = TE.analyzeBinaryTree(cur.tree);

      if ($('avls-step-badge')) $('avls-step-badge').textContent = `Bước ${stepIdx + 1} / ${sim.steps.length}`;

      const rotSummary = isAVL && sim.rotCounts
        ? `LL:${sim.rotCounts.LL} RR:${sim.rotCounts.RR} LR:${sim.rotCounts.LR} RL:${sim.rotCounts.RL}`
        : (cur.rotation || 'Splay');

      renderMetrics($('avls-metrics'), [
        { label: 'Gốc hiện tại', val: cur.tree ? cur.tree.key : 'NULL', cls: 'cyan' },
        { label: 'Chiều cao H (1-based)', val: curInfo.height, cls: 'emerald', sub: `${curInfo.nodeCount} nút` },
        { label: isAVL ? 'Tổng phép xoay AVL' : 'Thao tác bước này', val: rotSummary, cls: 'violet' },
        { label: 'Tổng lá / L1 / L2', val: `${curInfo.leafSum} / ${curInfo.levelSums[1] || 0} / ${curInfo.levelSums[2] || 0}`, cls: 'amber' }
      ]);

      VR.renderBinaryTreeSVG($('avls-svg-container'), cur.tree, VR.treeStepOpts(cur, { showBF: isAVL, showHeight: isAVL }));
      if ($('avls-summary-box')) $('avls-summary-box').innerHTML = renderTreeSummaryHTML(curInfo);

      if (global.AppBridge) {
        global.AppBridge.renderWalkthroughBox($('avls-walkthrough'), {
          title: isAVL ? 'Truy vết Chèn/Xóa & Xoay Cân bằng AVL' : 'Truy vết Splay Tree (Zig / Zag / Zig-Zig / Zig-Zag)',
          subtitle: `Bước ${stepIdx + 1}/${sim.steps.length}`,
          onStepClick: (i) => { stopPlay(); stepIdx = i; render(); },
          steps: sim.steps.map((st, idx) => ({
            title: `${idx + 1}. ${st.op}`,
            badge: st.badge || st.rotation || (idx === stepIdx ? 'Đang xem' : ''),
            badgeCls: st.rotation ? 'badge-amber' : (idx === stepIdx ? 'badge-emerald' : 'badge-cyan'),
            tone: idx === stepIdx ? 'active' : (st.tone || ''),
            body: st.desc
          }))
        });
        global.AppBridge.notifyContext();
      }
    }

    presetSel.addEventListener('change', () => {
      const p = AVLS_PRESETS[presetSel.value];
      if (!p) return;
      typeSel.value = p.type;
      $('avls-init-input').value = p.init;
      $('avls-ops-input').value = p.ops;
      $('avls-del-input').value = p.del;
      run();
    });
    typeSel.addEventListener('change', run);
    $('avls-run-btn')?.addEventListener('click', run);
    $('avls-prev-btn')?.addEventListener('click', () => { stopPlay(); if (stepIdx > 0) { stepIdx--; render(); } });
    $('avls-next-btn')?.addEventListener('click', () => { stopPlay(); if (sim && stepIdx < sim.steps.length - 1) { stepIdx++; render(); } });
    $('avls-play-btn')?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      if (!sim || !sim.steps.length) return;
      if (stepIdx >= sim.steps.length - 1) stepIdx = 0;
      render();
      $('avls-play-btn').textContent = '⏸ Dừng';
      playTimer = setInterval(() => {
        if (stepIdx < sim.steps.length - 1) { stepIdx++; render(); }
        else stopPlay();
      }, 950);
    });

    if (global.AppBridge) {
      global.AppBridge.providers['avl-splay'] = () => {
        const cur = sim && sim.steps[stepIdx];
        const info = cur ? TE.analyzeBinaryTree(cur.tree) : null;
        return {
          badge: `Lab 6: ${typeSel.value === 'avl' ? 'AVL' : 'Splay'} (Bước ${stepIdx + 1}/${sim ? sim.steps.length : 1})`,
          summary: `Tab 1.6 — ${typeSel.value === 'avl' ? 'Cây AVL' : 'Cây Splay'}\n` +
            (info ? `N=${info.nodeCount}, H=${info.height}, NLR=[${info.nlr.join(' ')}], LevelSums=[${info.levelSums.join(', ')}], LeafSum=${info.leafSum}.` : '') +
            (cur ? `\nBước đang xem: ${cur.op} (${cur.rotation || '—'}) — ${cur.desc}` : '')
        };
      };
    }

    run();
  }

  /* ==================== LAB 7: B-TREE ==================== */

  const BTREE_PRESETS = {
    ck201_q15: {
      name: 'CK201 Q15 — B-Tree m=5 chèn 18 khóa → Nút có tổng ∈ [10, 30]',
      order: 5, insert: '3, 7, 9, 23, 45, 1, 5, 14, 25, 24, 13, 11, 8, 19, 4, 31, 35, 56', del: '', rMin: 10, rMax: 30
    },
    ck231_q41: {
      name: 'CK231 Q41 — B-Tree m=3 chèn dãy tăng dần / kiểm tra Split',
      order: 3, insert: '10, 20, 30, 40, 50, 60, 70', del: '', rMin: 10, rMax: 50
    },
    quiz_btree_q9: {
      name: 'Quiz B-Tree Q9 — B-Tree m=3 chèn 1..15 rồi xóa 3, 12 (Borrow/Merge)',
      order: 3, insert: '1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12', del: '3, 12', rMin: 5, rMax: 20
    },
    ck221_q24: {
      name: 'CK221 Q24 — B-Tree m=4 (tối đa 3 khóa/nút, tối đa m^h - 1 entries)',
      order: 4, insert: '10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 15, 25, 35', del: '30, 60', rMin: 30, rMax: 100
    },
    ck211_btree_del: {
      name: 'CK211 / Quiz B-Tree — B-Tree m=3 xóa 62, 77, 79',
      order: 3, insert: '50, 62, 70, 77, 79, 85, 90, 40, 30, 65', del: '62, 77, 79', rMin: 50, rMax: 150
    }
  };

  function initBTreeLab() {
    const TE = global.DSATreeEngine;
    const VR = global.DSAVisualRenderers;
    const presetSel = $('bt-preset-select');
    if (!TE || !VR || !presetSel) return;

    presetSel.innerHTML = Object.entries(BTREE_PRESETS)
      .map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');

    let sim = null;
    let stepIdx = 0;
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if ($('bt-play-btn')) $('bt-play-btn').textContent = '▶ Tự chạy';
    }

    function run() {
      stopPlay();
      const order = Number($('bt-order-select').value) || 3;
      const rMin = Number($('bt-sum-min').value);
      const rMax = Number($('bt-sum-max').value);
      sim = TE.simulateBTree(order, $('bt-insert-input').value, $('bt-delete-input').value, rMin, rMax);
      stepIdx = 0;
      render();
    }

    function render() {
      if (!sim || !sim.steps || !sim.steps.length) return;
      stepIdx = Math.max(0, Math.min(sim.steps.length - 1, stepIdx));
      const cur = sim.steps[stepIdx];
      const rMin = Number($('bt-sum-min').value);
      const rMax = Number($('bt-sum-max').value);
      const info = TE.analyzeBTree(cur.tree, sim.order, rMin, rMax);

      if ($('bt-step-badge')) $('bt-step-badge').textContent = `Bước ${stepIdx + 1} / ${sim.steps.length}`;

      const rootKeys = (cur.tree && cur.tree.keys) ? cur.tree.keys : [];
      const rangeNodes = info.rangeNodes || [];
      renderMetrics($('bt-metrics'), [
        { label: `B-Tree bậc m = ${sim.order}`, val: `${sim.minKeys}..${sim.maxKeys} khóa/nút`, cls: 'cyan' },
        { label: 'Chiều cao h / Số nút', val: `h = ${info.height} · ${info.nodeCount} nút`, cls: 'emerald', sub: `Max entries: ${Math.pow(sim.order, info.height) - 1}` },
        { label: 'Tổng lần tách (Split)', val: sim.totalSplits, cls: 'violet' },
        { label: `Nút có tổng ∈ [${rMin}, ${rMax}]`, val: `${rangeNodes.length} nút`, cls: 'amber' }
      ]);

      VR.renderBTreeSVG($('bt-svg-container'), cur.tree, VR.btreeStepOpts(cur));
      if ($('bt-summary-box')) {
        const rangeList = rangeNodes.length
          ? rangeNodes.map(nd => `<code>[${nd.keys.join(', ')}]</code> (Σ=${nd.sum})`).join(' · ')
          : '<span class="text-muted">Không có nút nào</span>';
        $('bt-summary-box').innerHTML = `
          <div class="callout" style="margin-top:0">
            <div class="text-sm"><strong>Khóa ở gốc:</strong> <code>[${rootKeys.join(', ')}]</code> · <strong>Tổng số khóa:</strong> <code>${info.keyCount ?? 0}</code></div>
            <div class="text-sm mt-1"><strong>Khóa tầng lá:</strong> <code class="mono">${esc((info.leafKeys || []).join(', '))}</code></div>
            <div class="text-sm mt-1"><strong>Nút có tổng khóa ∈ [${rMin}, ${rMax}] (${rangeNodes.length}):</strong> ${rangeList}</div>
          </div>`;
      }

      if (global.AppBridge) {
        global.AppBridge.renderWalkthroughBox($('bt-walkthrough'), {
          title: `Truy vết B-Tree (m = ${sim.order})`,
          subtitle: `Bước ${stepIdx + 1}/${sim.steps.length}`,
          onStepClick: (i) => { stopPlay(); stepIdx = i; render(); },
          steps: sim.steps.map((st, idx) => ({
            title: `${idx + 1}. ${st.op}`,
            badge: st.badge || (st.split ? 'SPLIT' : (idx === stepIdx ? 'Đang xem' : '')),
            badgeCls: st.split ? 'badge-amber' : (idx === stepIdx ? 'badge-emerald' : 'badge-cyan'),
            tone: idx === stepIdx ? 'active' : (st.split ? 'warn' : ''),
            body: st.desc
          }))
        });
        global.AppBridge.notifyContext();
      }
    }

    presetSel.addEventListener('change', () => {
      const p = BTREE_PRESETS[presetSel.value];
      if (!p) return;
      $('bt-order-select').value = String(p.order);
      $('bt-insert-input').value = p.insert;
      $('bt-delete-input').value = p.del;
      $('bt-sum-min').value = p.rMin;
      $('bt-sum-max').value = p.rMax;
      run();
    });
    $('bt-order-select')?.addEventListener('change', run);
    $('bt-run-btn')?.addEventListener('click', run);
    $('bt-prev-btn')?.addEventListener('click', () => { stopPlay(); if (stepIdx > 0) { stepIdx--; render(); } });
    $('bt-next-btn')?.addEventListener('click', () => { stopPlay(); if (sim && stepIdx < sim.steps.length - 1) { stepIdx++; render(); } });
    $('bt-play-btn')?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      if (!sim || !sim.steps.length) return;
      if (stepIdx >= sim.steps.length - 1) stepIdx = 0;
      render();
      $('bt-play-btn').textContent = '⏸ Dừng';
      playTimer = setInterval(() => {
        if (stepIdx < sim.steps.length - 1) { stepIdx++; render(); }
        else stopPlay();
      }, 950);
    });

    if (global.AppBridge) {
      global.AppBridge.providers['btree'] = () => {
        const cur = sim && sim.steps[stepIdx];
        const info = cur ? TE.analyzeBTree(cur.tree, sim.order, Number($('bt-sum-min').value), Number($('bt-sum-max').value)) : null;
        const rKeys = (cur && cur.tree && cur.tree.keys) ? cur.tree.keys : [];
        return {
          badge: `Lab 7: B-Tree m=${sim ? sim.order : 3} (Bước ${stepIdx + 1}/${sim ? sim.steps.length : 1})`,
          summary: `Tab 1.7 — B-Tree bậc m=${sim ? sim.order : 3}\n` +
            (info ? `h=${info.height}, tổng ${info.nodeCount} nút, gốc=[${rKeys.join(',')}], lá=[${(info.leafKeys || []).join(',')}], nút có tổng trong đoạn=${(info.rangeNodes || []).length}.` : '') +
            (cur ? `\nBước đang xem: ${cur.op} — ${cur.desc}` : '')
        };
      };
    }

    // Default to CK201 Q15
    $('bt-order-select').value = '5';
    run();
  }

  /* ==================== LAB 8: BINARY HEAP ==================== */

  const HEAP_PRESETS = {
    ck231_q13: {
      name: 'CK231 Q13 — BuildHeap Floyd O(n): 1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15',
      type: 'max', build: 'floyd', arr: '1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15', ops: ''
    },
    ck201_q7_9: {
      name: 'CK201 Q7–9 — Chèn tuần tự 5, 10, 8, 3, 2, 14, 12, 13 rồi Pop Max',
      type: 'max', build: 'sequential', arr: '5, 10, 8, 3, 2, 14, 12, 13', ops: 'pop'
    },
    ck201_q16: {
      name: 'CK201 Q16 / CK221 Q45 — Pop tối đa m phần tử tổng ≤ 70 (m = 3)',
      type: 'max', build: 'given', arr: '29, 20, 10, 15, 18, 9, 5, 13, 2, 4, 15', ops: 'pop, pop, pop'
    },
    ck202_dt_q6: {
      name: 'CK202 DT Q6 — Max-Heap [25,14,16,13,10,8,12] sau 2 lần pop',
      type: 'max', build: 'given', arr: '25, 14, 16, 13, 10, 8, 12', ops: 'pop, pop'
    },
    quiz_bd_heap_q1: {
      name: 'Quiz Bảo Duy Q1 — Max-Heap [99,66,59,57,55,13] chèn 67',
      type: 'max', build: 'given', arr: '99, 66, 59, 57, 55, 13', ops: 'push 67'
    },
    ck231_q12: {
      name: 'CK231 Q12 — Min-Heap xóa giá trị bất kỳ (delval 12)',
      type: 'min', build: 'floyd', arr: '36, 12, 20, 5, 18, 25, 8', ops: 'delval 12'
    },
    ck182_d3: {
      name: 'CK182 D3 — Max-Heap thay đổi giá trị replace(idx, val)',
      type: 'max', build: 'given', arr: '50, 30, 40, 10, 20, 35, 25', ops: 'replace 3 45, replace 1 5'
    }
  };

  function initHeapLab() {
    const HG = global.DSAHeapGraphEngine;
    const VR = global.DSAVisualRenderers;
    const presetSel = $('hp-preset-select');
    if (!HG || !VR || !presetSel) return;

    presetSel.innerHTML = Object.entries(HEAP_PRESETS)
      .map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');

    let sim = null;
    let stepIdx = 0;
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if ($('hp-play-btn')) $('hp-play-btn').textContent = '▶ Tự chạy';
    }

    function run() {
      stopPlay();
      sim = HG.simulateHeap(
        $('hp-type-select').value,
        $('hp-build-select').value,
        $('hp-array-input').value,
        $('hp-ops-input').value
      );
      stepIdx = 0;
      render();
    }

    function render() {
      if (!sim || !sim.steps || !sim.steps.length) return;
      stepIdx = Math.max(0, Math.min(sim.steps.length - 1, stepIdx));
      const cur = sim.steps[stepIdx];
      const valid = HG.isHeapValid(cur.arr, sim.type);

      if ($('hp-step-badge')) $('hp-step-badge').textContent = `Bước ${stepIdx + 1} / ${sim.steps.length}`;

      renderMetrics($('hp-metrics'), [
        { label: 'Loại & Trạng thái', val: `${sim.type === 'max' ? 'Max-Heap' : 'Min-Heap'} · ${valid.valid ? 'Hợp lệ ✓' : 'Chưa chuẩn'}`, cls: valid.valid ? 'emerald' : 'amber' },
        { label: 'Gốc a[0] / Chiều cao', val: `${cur.arr.length ? cur.arr[0] : '∅'} / H=${cur.arr.length ? Math.floor(Math.log2(cur.arr.length)) + 1 : 0}`, cls: 'cyan' },
        { label: 'Tổng hoán đổi (Swaps)', val: sim.totalSwaps, cls: 'violet' },
        { label: 'Đã lấy ra (Extracted)', val: sim.extracted.length ? sim.extracted.join(', ') : '—', cls: 'amber', sub: sim.extracted.length ? `Tổng = ${sim.extracted.reduce((a, b) => a + b, 0)}` : '' }
      ]);

      VR.renderHeapVisual($('hp-svg-container'), $('hp-array-strip'), cur);

      if (global.AppBridge) {
        global.AppBridge.renderWalkthroughBox($('hp-walkthrough'), {
          title: `Truy vết ${sim.type === 'max' ? 'Max-Heap' : 'Min-Heap'} (${sim.buildMode})`,
          subtitle: `Bước ${stepIdx + 1}/${sim.steps.length}`,
          onStepClick: (i) => { stopPlay(); stepIdx = i; render(); },
          steps: sim.steps.map((st, idx) => ({
            title: `${idx + 1}. ${st.badge || st.op || 'Bước'}`,
            badge: (st.swap && st.swap.length) ? 'SWAP' : (idx === stepIdx ? 'Đang xem' : ''),
            badgeCls: (st.swap && st.swap.length) ? 'badge-rose' : (idx === stepIdx ? 'badge-emerald' : 'badge-cyan'),
            tone: idx === stepIdx ? 'active' : (st.tone || ''),
            body: st.desc
          }))
        });
        global.AppBridge.notifyContext();
      }
    }

    presetSel.addEventListener('change', () => {
      const p = HEAP_PRESETS[presetSel.value];
      if (!p) return;
      $('hp-type-select').value = p.type;
      $('hp-build-select').value = p.build;
      $('hp-array-input').value = p.arr;
      $('hp-ops-input').value = p.ops;
      run();
    });
    $('hp-type-select')?.addEventListener('change', run);
    $('hp-build-select')?.addEventListener('change', run);
    $('hp-run-btn')?.addEventListener('click', run);
    $('hp-prev-btn')?.addEventListener('click', () => { stopPlay(); if (stepIdx > 0) { stepIdx--; render(); } });
    $('hp-next-btn')?.addEventListener('click', () => { stopPlay(); if (sim && stepIdx < sim.steps.length - 1) { stepIdx++; render(); } });
    $('hp-play-btn')?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      if (!sim || !sim.steps.length) return;
      if (stepIdx >= sim.steps.length - 1) stepIdx = 0;
      render();
      $('hp-play-btn').textContent = '⏸ Dừng';
      playTimer = setInterval(() => {
        if (stepIdx < sim.steps.length - 1) { stepIdx++; render(); }
        else stopPlay();
      }, 900);
    });

    if (global.AppBridge) {
      global.AppBridge.providers['heap'] = () => {
        const cur = sim && sim.steps[stepIdx];
        return {
          badge: `Lab 8: ${sim ? (sim.type === 'max' ? 'Max' : 'Min') : 'Max'}-Heap (Bước ${stepIdx + 1}/${sim ? sim.steps.length : 1})`,
          summary: `Tab 1.8 — Binary Heap (${sim ? sim.type : 'max'}, ${sim ? sim.buildMode : 'floyd'})\n` +
            (cur ? `Mảng hiện tại: [${cur.arr.join(', ')}]\nBước đang xem: ${cur.desc}` : '')
        };
      };
    }

    run();
  }

  /* ==================== LAB 9: GRAPH ALGORITHMS ==================== */

  const GRAPH_PRESETS = {
    ck201_q4_mst: {
      name: 'CK201 Q4 — MST Kruskal / Prim 7 đỉnh A..G (Tổng trọng số = 11)',
      algo: 'kruskal', directed: false, start: 'A', target: '',
      edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6'
    },
    ck231_q18_bfs: {
      name: 'CK231 Q18 — BFS Có hướng tìm đường A → F (A B C E D F)',
      algo: 'bfs', directed: true, start: 'A', target: 'F',
      edges: 'A B\nA C\nB E\nC D\nC E\nD E\nD F\nE A\nE B'
    },
    ck201_q1_topo: {
      name: 'CK201 Q1 — Topological Sort Kahn (O U P H W S B T J)',
      algo: 'topo-kahn', directed: true, start: 'O', target: '',
      edges: 'U P\nU H\nP B\nP H\nB J\nS B\nS T\nT J\nO H\nW'
    },
    ck221_q33_dfs: {
      name: 'CK221 Q33 — DFS Đệ quy vs Stack trên đồ thị 7 đỉnh A..G',
      algo: 'dfs-rec', directed: false, start: 'A', target: '',
      edges: 'A B\nA C\nA D\nB E\nC E\nC F\nD F\nE G\nF G'
    },
    ck211_q22_kruskal: {
      name: 'CK211 Q22 — Kruskal phá hòa ưu tiên tổng 2 đỉnh nhỏ hơn',
      algo: 'kruskal', directed: false, start: '1', target: '',
      edges: '1 2 2\n1 3 4\n2 3 2\n2 4 5\n3 4 3\n3 5 4\n4 5 2'
    },
    ck182_g1_mst: {
      name: 'CK182 G1 — Cây khung nhỏ nhất Prim / Kruskal (Tổng = 20)',
      algo: 'prim', directed: false, start: 'A', target: '',
      edges: 'A B 4\nA C 2\nB C 1\nB D 5\nC D 8\nC E 10\nD E 2\nD F 6\nE F 3'
    },
    dijkstra_classic: {
      name: 'Dijkstra chuẩn CO2003 — Tìm đường đi ngắn nhất từ A',
      algo: 'dijkstra', directed: true, start: 'A', target: 'F',
      edges: 'A B 4\nA C 2\nB C 1\nB D 5\nC D 8\nC E 10\nD E 2\nD F 6\nE F 3'
    }
  };

  function renderGraphStateHTML(sim, cur) {
    const parts = [];
    if (sim.order && sim.order.length) {
      parts.push(`<div class="text-sm"><strong>Thứ tự duyệt (${sim.algo.toUpperCase()}):</strong> <code class="mono" style="color:var(--emerald)">${esc(sim.order.join(' → '))}</code></div>`);
    }
    if (sim.mstEdges && sim.mstEdges.length) {
      parts.push(`<div class="text-sm mt-1"><strong>Cạnh MST (${sim.mstEdges.length} cạnh, Tổng = ${sim.mstWeight}):</strong> <code class="mono">${esc(sim.mstEdges.map(e => `(${e.u},${e.v}:${e.w})`).join(' · '))}</code></div>`);
    }
    if (cur && cur.dist) {
      const verts = Object.keys(cur.dist);
      parts.push(`
        <div class="md-table-wrap mt-2">
          <table class="data-table mono" style="font-size:12px">
            <thead><tr><th>Đỉnh</th>${verts.map(v => `<th>${esc(v)}</th>`).join('')}</tr></thead>
            <tbody>
              <tr><td><strong>dist</strong></td>${verts.map(v => `<td>${cur.dist[v] === Infinity ? '∞' : cur.dist[v]}</td>`).join('')}</tr>
            </tbody>
          </table>
        </div>`);
    }
    if (cur && cur.indeg) {
      const verts = Object.keys(cur.indeg);
      parts.push(`
        <div class="md-table-wrap mt-2">
          <table class="data-table mono" style="font-size:12px">
            <thead><tr><th>Đỉnh</th>${verts.map(v => `<th>${esc(v)}</th>`).join('')}</tr></thead>
            <tbody>
              <tr><td><strong>in-deg</strong></td>${verts.map(v => `<td>${cur.indeg[v]}</td>`).join('')}</tr>
            </tbody>
          </table>
        </div>`);
    }
    if (cur && cur.dsuSets && cur.dsuSets.length) {
      parts.push(`<div class="text-sm mt-2"><strong>Các thành phần DSU (Union-Find):</strong> <code class="mono">${esc(cur.dsuSets.join('  '))}</code></div>`);
    }
    if (cur && cur.cutCandidates && cur.cutCandidates.length) {
      parts.push(`<div class="text-sm mt-2"><strong>Cạnh ứng viên lát cắt Prim:</strong> <code class="mono">${esc(cur.cutCandidates.slice(0, 7).map(e => `(${e.u},${e.v}:${e.w})`).join(' · '))}</code></div>`);
    }
    if (cur && cur.auxLabel && cur.auxData) {
      parts.push(`<div class="text-sm mt-2"><strong>${esc(cur.auxLabel)}:</strong> <code class="mono">[${esc(cur.auxData.join(', '))}]</code></div>`);
    }
    return parts.length ? `<div class="callout" style="margin-top:0">${parts.join('')}</div>` : '';
  }

  function initGraphLab() {
    const HG = global.DSAHeapGraphEngine;
    const VR = global.DSAVisualRenderers;
    const presetSel = $('gr-preset-select');
    if (!HG || !VR || !presetSel) return;

    presetSel.innerHTML = Object.entries(GRAPH_PRESETS)
      .map(([k, v]) => `<option value="${k}">${esc(v.name)}</option>`).join('');

    let sim = null;
    let stepIdx = 0;
    let playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if ($('gr-play-btn')) $('gr-play-btn').textContent = '▶ Tự chạy';
    }

    function run() {
      stopPlay();
      sim = HG.simulateGraph($('gr-algo-select').value, $('gr-edges-input').value, {
        directed: $('gr-directed-check').checked,
        start: ($('gr-start-input').value || '').trim(),
        target: ($('gr-target-input').value || '').trim()
      });
      stepIdx = 0;
      render();
    }

    function render() {
      if (!sim || !sim.steps || !sim.steps.length) return;
      stepIdx = Math.max(0, Math.min(sim.steps.length - 1, stepIdx));
      const cur = sim.steps[stepIdx];

      if ($('gr-step-badge')) $('gr-step-badge').textContent = `Bước ${stepIdx + 1} / ${sim.steps.length}`;

      const resVal = (sim.algo === 'prim' || sim.algo === 'kruskal')
        ? `Tổng MST = ${sim.mstWeight}`
        : (sim.algo === 'dijkstra'
          ? (sim.target && sim.distMap && sim.distMap[sim.target] !== undefined ? `dist(${sim.target}) = ${sim.distMap[sim.target] === Infinity ? '∞' : sim.distMap[sim.target]}` : `${sim.graph.vertices.length} đỉnh`)
          : `${(sim.order || []).length} đỉnh`);

      renderMetrics($('gr-metrics'), [
        { label: 'Đồ thị |V| / |E|', val: `${sim.graph.vertices.length} / ${sim.graph.edges.length}`, cls: 'cyan', sub: sim.graph.directed ? 'Có hướng' : 'Vô hướng' },
        { label: 'Giải thuật', val: sim.algo.toUpperCase(), cls: 'violet', sub: `Xuất phát: ${sim.start || '—'}` },
        { label: 'Kết quả chính', val: resVal, cls: 'emerald' },
        { label: 'Bước truy vết', val: `${stepIdx + 1} / ${sim.steps.length}`, cls: 'amber' }
      ]);

      VR.renderGraphSVG($('gr-svg-container'), sim.graph, cur);
      if ($('gr-state-table')) $('gr-state-table').innerHTML = renderGraphStateHTML(sim, cur);

      if (global.AppBridge) {
        global.AppBridge.renderWalkthroughBox($('gr-walkthrough'), {
          title: `Truy vết Giải thuật Đồ thị (${sim.algo.toUpperCase()})`,
          subtitle: `Bước ${stepIdx + 1}/${sim.steps.length}`,
          onStepClick: (i) => { stopPlay(); stepIdx = i; render(); },
          steps: sim.steps.map((st, idx) => ({
            title: `${idx + 1}. ${st.badge || 'Bước'}`,
            badge: idx === stepIdx ? 'Đang xem' : '',
            badgeCls: idx === stepIdx ? 'badge-emerald' : 'badge-cyan',
            tone: idx === stepIdx ? 'active' : (st.tone || ''),
            body: st.desc
          }))
        });
        global.AppBridge.notifyContext();
      }
    }

    presetSel.addEventListener('change', () => {
      const p = GRAPH_PRESETS[presetSel.value];
      if (!p) return;
      $('gr-algo-select').value = p.algo;
      $('gr-directed-check').checked = !!p.directed;
      $('gr-start-input').value = p.start || '';
      $('gr-target-input').value = p.target || '';
      $('gr-edges-input').value = p.edges;
      run();
    });
    $('gr-algo-select')?.addEventListener('change', run);
    $('gr-directed-check')?.addEventListener('change', run);
    $('gr-run-btn')?.addEventListener('click', run);
    $('gr-prev-btn')?.addEventListener('click', () => { stopPlay(); if (stepIdx > 0) { stepIdx--; render(); } });
    $('gr-next-btn')?.addEventListener('click', () => { stopPlay(); if (sim && stepIdx < sim.steps.length - 1) { stepIdx++; render(); } });
    $('gr-play-btn')?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      if (!sim || !sim.steps.length) return;
      if (stepIdx >= sim.steps.length - 1) stepIdx = 0;
      render();
      $('gr-play-btn').textContent = '⏸ Dừng';
      playTimer = setInterval(() => {
        if (stepIdx < sim.steps.length - 1) { stepIdx++; render(); }
        else stopPlay();
      }, 900);
    });

    if (global.AppBridge) {
      global.AppBridge.providers['graph'] = () => {
        const cur = sim && sim.steps[stepIdx];
        return {
          badge: `Lab 9: Graph ${sim ? sim.algo.toUpperCase() : 'MST'} (Bước ${stepIdx + 1}/${sim ? sim.steps.length : 1})`,
          summary: `Tab 1.9 — Đồ thị (${sim ? sim.algo : 'kruskal'}, ${sim && sim.graph.directed ? 'Có hướng' : 'Vô hướng'}, |V|=${sim ? sim.graph.vertices.length : 0}, |E|=${sim ? sim.graph.edges.length : 0})\n` +
            (sim && sim.order && sim.order.length ? `Thứ tự: ${sim.order.join(' → ')}\n` : '') +
            (sim && sim.mstEdges && sim.mstEdges.length ? `MST tổng = ${sim.mstWeight}\n` : '') +
            (cur ? `Bước đang xem: ${cur.desc}` : '')
        };
      };
    }

    run();
  }

  /* ========================================================================
     UNIVERSAL SIDE VISUALIZER EXTENSIONS (Tab 2 Exam & Tab 3 Gemini AI)
     Handles: bst, tree-reconstruct, avl, splay, btree, heap, graph
     ======================================================================== */

  function renderExtendedSideViz(prefix, body, state, rerender) {
    const TE = global.DSATreeEngine;
    const HG = global.DSAHeapGraphEngine;
    const VR = global.DSAVisualRenderers;
    if (!body || !TE || !HG || !VR) return false;

    const mode = state.mode;

    // 1. BST & Tree Reconstruct
    if (mode === 'bst' || mode === 'tree-reconstruct') {
      let sim = null;
      if (mode === 'tree-reconstruct' || state.submode === 'pre-in' || state.submode === 'in-post' || state.submode === 'post-bst') {
        const rt = state.rtype || state.reconType || state.submode || 'pre-in';
        const res = rt === 'in-post'
          ? TE.reconstructFromInPost(state.seq1 || 'D,B,E,A,F,C,G', state.seq2 || 'D,E,B,F,G,C,A')
          : (rt === 'post-bst'
            ? TE.reconstructBSTFromPost(state.seq1 || '2,5,4,9,12,10,7')
            : TE.reconstructFromPreIn(state.seq1 || 'A,B,C,D,E,K,F,G', state.seq2 || 'B,C,A,D,K,E,F,G'));
        sim = {
          root: res.root,
          steps: res.error
            ? [{ op: 'LỖI', tree: null, highlight: [], desc: res.error }]
            : (res.steps && res.steps.length ? res.steps : [{ op: rt.toUpperCase(), tree: res.root, highlight: res.root ? [res.root.key] : [], desc: `Khôi phục cây theo **${rt.toUpperCase()}**.` }])
        };
      } else if (state.submode === 'bracket' || state.bracket) {
        const root = TE.parseBracketTree(state.bracket || '67(51(47(44,N),56(N,63)),71(69,82(73,86)))');
        sim = {
          root,
          steps: [{ op: 'BRACKET', tree: root, highlight: root ? [root.key] : [], desc: 'Phân tích trực quan từ chuỗi dấu ngoặc.' }]
        };
      } else {
        sim = TE.simulateBST(state.insert || '50,30,70,20,40,60,80', state.del || '', state.strat || 'pred');
      }

      const maxIdx = Math.max(0, sim.steps.length - 1);
      if (state.stepIdx === undefined || state.stepIdx === null) state.stepIdx = 0;
      state.stepIdx = Math.max(0, Math.min(maxIdx, state.stepIdx));
      const cur = sim.steps[state.stepIdx];
      const info = TE.analyzeBinaryTree(cur.tree);

      body.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <button class="btn btn-sm" id="${prefix}-prev">◀</button>
            <span class="badge badge-cyan">Bước ${state.stepIdx + 1}/${sim.steps.length}</span>
            <button class="btn btn-sm" id="${prefix}-next">▶</button>
          </div>
          <span class="badge badge-emerald">N=${info.nodeCount} · H=${info.height} · Σlá=${info.leafSum}</span>
        </div>
        <div class="dsa-svg-stage mb-2" id="${prefix}-svg"></div>
        ${VR.renderReconstructSplitHTML(cur)}
        <div class="callout" style="margin:8px 0">${fmtMd(`**${cur.op}:** ${cur.desc}`)}</div>
        ${renderTreeSummaryHTML(info)}
      `;
      VR.renderBinaryTreeSVG($(`${prefix}-svg`), cur.tree, VR.treeStepOpts(cur));
      $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; rerender(); } });
      $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; rerender(); } });
      state._lastSummary = `BST/Tree (Bước ${state.stepIdx + 1}/${sim.steps.length}): N=${info.nodeCount}, H=${info.height}, NLR=[${info.nlr.join(' ')}], LNR=[${info.lnr.join(' ')}], LRN=[${info.lrn.join(' ')}], LeafSum=${info.leafSum}. ${cur.desc}`;
      return true;
    }

    // 2. AVL & Splay Tree
    if (mode === 'avl' || mode === 'splay') {
      const isAVL = mode === 'avl';
      const delMode = state.splayMode || state.deleteMode || 'bottom-up';
      const sim = isAVL
        ? TE.simulateAVL(state.ops || '', state.del || '', state.init || '')
        : TE.simulateSplay(state.ops || '', state.del || '', state.init || '', delMode);
      const maxIdx = Math.max(0, sim.steps.length - 1);
      if (state.stepIdx === undefined || state.stepIdx === null) state.stepIdx = 0;
      state.stepIdx = Math.max(0, Math.min(maxIdx, state.stepIdx));
      const cur = sim.steps[state.stepIdx];
      const info = TE.analyzeBinaryTree(cur.tree);

      body.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <button class="btn btn-sm" id="${prefix}-prev">◀</button>
            <span class="badge badge-cyan">Bước ${state.stepIdx + 1}/${sim.steps.length}</span>
            <button class="btn btn-sm" id="${prefix}-next">▶</button>
          </div>
          <span class="badge ${cur.rotation ? 'badge-amber' : 'badge-emerald'}">${esc(cur.rotation || (isAVL ? `H=${info.height} · AVL ✓` : `H=${info.height} · Splay`))}</span>
        </div>
        <div class="dsa-svg-stage mb-2" id="${prefix}-svg"></div>
        <div class="callout ${cur.rotation ? 'callout-emerald' : ''}" style="margin:8px 0">${fmtMd(`**${cur.op}:** ${cur.desc}`)}</div>
        ${renderTreeSummaryHTML(info)}
      `;
      VR.renderBinaryTreeSVG($(`${prefix}-svg`), cur.tree, VR.treeStepOpts(cur, { showBF: isAVL, showHeight: isAVL }));
      $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; rerender(); } });
      $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; rerender(); } });
      state._lastSummary = `${isAVL ? 'AVL' : 'Splay'} (Bước ${state.stepIdx + 1}/${sim.steps.length}): N=${info.nodeCount}, H=${info.height}, NLR=[${info.nlr.join(' ')}], LevelSums=[${info.levelSums.join(', ')}], LeafSum=${info.leafSum}. ${cur.op}: ${cur.desc}`;
      return true;
    }

    // 3. B-Tree
    if (mode === 'btree') {
      const order = Number(state.order) || 3;
      const rMin = state.rMin ?? state.rangeMin ?? 10;
      const rMax = state.rMax ?? state.rangeMax ?? 30;
      const sim = TE.simulateBTree(order, state.insert ?? '3,7,9,23,45,1,5,14,25', state.del || '', rMin, rMax, state.init || '');
      const maxIdx = Math.max(0, sim.steps.length - 1);
      if (state.stepIdx === undefined || state.stepIdx === null) state.stepIdx = 0;
      state.stepIdx = Math.max(0, Math.min(maxIdx, state.stepIdx));
      const cur = sim.steps[state.stepIdx];
      const info = TE.analyzeBTree(cur.tree, sim.order, rMin, rMax);
      const rKeys = (cur.tree && cur.tree.keys) ? cur.tree.keys : [];
      const rangeNodes = info.rangeNodes || [];

      body.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <button class="btn btn-sm" id="${prefix}-prev">◀</button>
            <span class="badge badge-cyan">Bước ${state.stepIdx + 1}/${sim.steps.length}</span>
            <button class="btn btn-sm" id="${prefix}-next">▶</button>
          </div>
          <span class="badge badge-violet">B-Tree m=${sim.order} · h=${info.height} · ${info.nodeCount} nút</span>
        </div>
        <div class="dsa-svg-stage mb-2" id="${prefix}-svg"></div>
        <div class="callout" style="margin:8px 0">${fmtMd(`**${cur.op}:** ${cur.desc}`)}</div>
        <div class="callout callout-emerald" style="margin:6px 0">
          <div class="text-sm"><strong>Gốc:</strong> <code>[${rKeys.join(', ')}]</code> · <strong>Lá:</strong> <code>${esc((info.leafKeys || []).join(', '))}</code></div>
          <div class="text-sm mt-1"><strong>Nút có tổng ∈ [${rMin}, ${rMax}] (${rangeNodes.length}):</strong> ${rangeNodes.map(n => `<code>[${n.keys.join(',')}]</code>(${n.sum})`).join(' · ') || '—'}</div>
        </div>
      `;
      VR.renderBTreeSVG($(`${prefix}-svg`), cur.tree, VR.btreeStepOpts(cur));
      $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; rerender(); } });
      $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; rerender(); } });
      state._lastSummary = `B-Tree m=${sim.order} (Bước ${state.stepIdx + 1}/${sim.steps.length}): h=${info.height}, ${info.nodeCount} nút, gốc=[${rKeys.join(',')}], lá=[${(info.leafKeys || []).join(',')}]. ${cur.desc}`;
      return true;
    }

    // 4. Heap
    if (mode === 'heap') {
      const sim = HG.simulateHeap(state.type || 'max', state.build || 'floyd', state.arr || '1,3,5,4,6,11,10,8,7,13,15', state.ops || '');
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
          <span class="badge badge-emerald">${sim.type === 'max' ? 'Max-Heap' : 'Min-Heap'} · Swaps: ${sim.totalSwaps}</span>
        </div>
        <div class="dsa-svg-stage mb-2" id="${prefix}-svg"></div>
        <div class="mb-2" id="${prefix}-strip"></div>
        <div class="callout" style="margin:6px 0">${fmtMd(cur.desc)}</div>
      `;
      VR.renderHeapVisual($(`${prefix}-svg`), $(`${prefix}-strip`), cur);
      $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; rerender(); } });
      $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; rerender(); } });
      state._lastSummary = `${sim.type === 'max' ? 'Max' : 'Min'}-Heap (Bước ${state.stepIdx + 1}/${sim.steps.length}): mảng=[${cur.arr.join(', ')}], swaps=${sim.totalSwaps}. ${cur.desc}`;
      return true;
    }

    // 5. Graph
    if (mode === 'graph') {
      const sim = HG.simulateGraph(state.algo || 'kruskal', state.edges || GRAPH_PRESETS.ck201_q4_mst.edges, {
        directed: !!state.directed,
        start: state.start || '',
        target: state.target || ''
      });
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
          <span class="badge badge-violet">${sim.algo.toUpperCase()} · ${sim.graph.directed ? 'Có hướng' : 'Vô hướng'}</span>
        </div>
        <div class="dsa-svg-stage mb-2" id="${prefix}-svg"></div>
        <div class="callout" style="margin:8px 0">${fmtMd(`**${cur.badge || 'Bước'}:** ${cur.desc}`)}</div>
        ${renderGraphStateHTML(sim, cur)}
      `;
      VR.renderGraphSVG($(`${prefix}-svg`), sim.graph, cur);
      $(`${prefix}-prev`)?.addEventListener('click', () => { if (state.stepIdx > 0) { state.stepIdx--; rerender(); } });
      $(`${prefix}-next`)?.addEventListener('click', () => { if (state.stepIdx < maxIdx) { state.stepIdx++; rerender(); } });
      state._lastSummary = `Graph ${sim.algo.toUpperCase()} (Bước ${state.stepIdx + 1}/${sim.steps.length}): |V|=${sim.graph.vertices.length}, |E|=${sim.graph.edges.length}, order=[${(sim.order || []).join(',')}], mstW=${sim.mstWeight || 0}. ${cur.desc}`;
      return true;
    }

    return false;
  }

  function initAll() {
    initBSTLab();
    initAVLSplayLab();
    initBTreeLab();
    initHeapLab();
    initGraphLab();
  }

  global.ExtendedLabsUI = {
    initAll,
    renderExtendedSideViz
  };
})(window);
