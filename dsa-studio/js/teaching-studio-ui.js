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
      return `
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
      return `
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
    return `
      <div class="ll-row">
        <span class="badge badge-cyan">HEAD</span><span>→</span>
        ${list.map((v, i) => `<span class="ll-node ${hl.has(i) ? 'hl' : ''}"><span class="ll-data">${esc(v)}</span><span class="ll-ptr">next</span></span><span class="ll-arrow">→</span>`).join('')}
        <span class="badge">NULL</span>
      </div>`;
  }

  /* ========================================================================
     SIMULATION ENGINE DISPATCHER FOR CLASSROOM RIGHT STAGE
     Computes a unified { totalSteps, stepDesc, renderVisual(stageEl), stepsList, summary }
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
              }).join('')}`;
          },
          getSummary: () => `Biểu đồ so sánh Big-O tại N = ${nn}.`
        };
      }
      if (cfg.modeSel === 'loop' || cfg.loopKey) {
        const lp = CL.LOOP_PRESETS[cfg.loopKey] || CL.LOOP_PRESETS.halving_nested;
        const nTest = Number(cfg.n) || 64;
        const ev = typeof lp.evalFn === 'function' ? lp.evalFn(nTest, Number(cfg.k) || 2) : { exact: null, formula: lp.bigO, rows: [] };
        return {
          totalSteps: 1,
          stepsList: [{ title: `${lp.name}`, badge: lp.bigO, body: `${ev.formula} (tại N = ${nTest} ⇒ tổng thực tế = **${ev.exact}** bước).` }],
          renderVisual(el) {
            el.innerHTML = `
              <div class="callout" style="margin:0 0 8px">
                <div class="fw-700 mb-1">${esc(lp.name)} <span class="badge badge-emerald">${esc(lp.bigO)}</span></div>
                <pre style="margin:6px 0 0"><code>${esc(lp.code)}</code></pre>
              </div>
              <div class="callout callout-emerald mb-2">${fmtMd(`**Kết quả tại N = ${nTest}:** ${ev.formula} (Tổng = **${ev.exact}**)`)}</div>
              ${ev.rows && ev.rows.length ? `
                <div class="md-table-wrap">
                  <table class="data-table mono" style="font-size:12px">
                    <thead><tr><th>Vòng ngoài</th><th>Số bước vòng trong</th><th>Cộng dồn</th></tr></thead>
                    <tbody>${ev.rows.map(r => `<tr><td>${esc(r.iter)}</td><td>${esc(r.innerCount)}</td><td>${esc(r.cum)}</td></tr>`).join('')}</tbody>
                  </table>
                </div>` : ''}`;
          },
          getSummary: () => `Vòng lặp ${lp.name} tại N=${nTest}: ${lp.bigO}, exact=${ev.exact}.`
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
      return {
        totalSteps: Math.max(1, (res.steps || []).length),
        stepsList: (res.steps || []).map((st, idx) => ({ title: `${idx + 1}. ${st.title}`, badge: st.badge || '', body: st.body })),
        renderVisual(el) {
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-emerald">Kết quả: ${esc(res.result)}</span>
              <span class="badge badge-cyan">Tổng lời gọi: ${res.totalCalls}</span>
              <span class="badge badge-violet">Độ sâu Stack: ${res.maxDepth}</span>
              <span class="badge badge-amber">${esc(res.complexity)}</span>
            </div>
            <div id="teach-sim-rec-svg"></div>
            ${res.formula ? `<div class="callout mt-2">${fmtMd(res.formula)}</div>` : ''}`;
          VR.renderRecursionTreeSVG($('teach-sim-rec-svg'), res);
        },
        getSummary: (idx) => `Đệ quy ${fn}(${cfg.n ?? 5}): kết quả=${res.result}, calls=${res.totalCalls}, bước ${idx + 1}/${(res.steps || []).length}.`
      };
    }

    // 2. Linear
    if (mode === 'linear') {
      const lm = cfg.linMode || 'infix-postfix';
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
          el.innerHTML = renderLinearVisualCompact(lm, sim, idx);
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
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">${esc(sim.algo)}</span>
              <span class="badge badge-amber">So sánh: ${sim.comparisons}</span>
              <span class="badge badge-rose">Hoán đổi: ${sim.swaps}</span>
            </div>
            <div id="teach-sim-bars"></div>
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
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">${esc(sim.algo.toUpperCase())}</span>
              <span class="badge ${sim.foundIdx >= 0 ? 'badge-emerald' : 'badge-rose'}">Tìm ${sim.target}: ${sim.foundIdx >= 0 ? `index ${sim.foundIdx}` : 'Không thấy'} (${sim.comparisons} so sánh)</span>
            </div>
            <div id="teach-sim-srch"></div>`;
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
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">M = ${sim.M}</span>
              <span class="badge badge-violet">${esc(sim.method.toUpperCase())}</span>
              <span class="badge badge-amber">Tổng đụng độ: ${sim.totalCollisions}</span>
            </div>
            <div id="teach-sim-hash"></div>`;
          VR.renderHashVisual($('teach-sim-hash'), sim, idx);
        },
        getSummary: (idx) => {
          const st = sim.steps[idx];
          return `Hash (${sim.method}, M=${sim.M}, bước ${idx + 1}/${sim.steps.length}): ${st ? st.desc : ''}`;
        }
      };
    }

    // 6. BST / Tree-Reconstruct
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
              ? res.steps.map((s, i) => ({ op: `Bước ${i + 1}`, tree: res.root, highlight: s.key ? [s.key] : [], desc: s.desc || s }))
              : [{ op: rt.toUpperCase(), tree: res.root, highlight: res.root ? [res.root.key] : [], desc: `Khôi phục cây theo **${rt.toUpperCase()}**.` }])
        };
      } else if (cfg.submode === 'bracket' || cfg.bracket) {
        const root = TE.parseBracketTree(cfg.bracket);
        const info = TE.analyzeBinaryTree(root);
        sim = { steps: [{ op: 'BRACKET', tree: root, highlight: root ? [root.key] : [], desc: `Cây gồm **${info.nodeCount}** nút, chiều cao **H = ${info.height}** (1-based).` }] };
      } else {
        sim = TE.simulateBST(cfg.insert || '50,30,70', cfg.del || '', cfg.strat || 'pred');
      }
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.op}`, badge: '', body: st.desc })),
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
            ${renderTreeSummaryCompact(info)}`;
          VR.renderBinaryTreeSVG($('teach-sim-svg'), cur.tree, { highlight: cur.highlight || [] });
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBinaryTree(cur.tree);
          return `BST/Tree (bước ${idx + 1}/${sim.steps.length}): N=${info.nodeCount}, H=${info.height}, NLR=[${info.nlr.join(' ')}]. ${cur.desc}`;
        }
      };
    }

    // 7. AVL & Splay
    if (mode === 'avl' || mode === 'splay') {
      const isAVL = mode === 'avl';
      const sim = isAVL
        ? TE.simulateAVL(cfg.ops || '', cfg.del || '', cfg.init || '')
        : TE.simulateSplay(cfg.ops || '', cfg.del || '', cfg.init || '', cfg.splayMode || cfg.deleteMode || 'bottom-up');
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({
          title: `${i + 1}. ${st.op}`,
          badge: st.rotation || st.badge || '',
          tone: st.rotation ? 'warn' : '',
          body: st.desc
        })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBinaryTree(cur.tree);
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-cyan">N = ${info.nodeCount} · H = ${info.height}</span>
              <span class="badge ${cur.rotation ? 'badge-amber' : 'badge-emerald'}">${esc(cur.rotation || (isAVL ? 'Cân bằng AVL ✓' : 'Splay Tree'))}</span>
            </div>
            <div class="dsa-svg-stage" id="teach-sim-svg"></div>
            ${renderTreeSummaryCompact(info)}`;
          VR.renderBinaryTreeSVG($('teach-sim-svg'), cur.tree, { highlight: cur.highlight || [], showBF: isAVL });
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBinaryTree(cur.tree);
          return `${isAVL ? 'AVL' : 'Splay'} (bước ${idx + 1}/${sim.steps.length}): H=${info.height}, NLR=[${info.nlr.join(' ')}], rot=${cur.rotation || '—'}. ${cur.desc}`;
        }
      };
    }

    // 8. B-Tree
    if (mode === 'btree') {
      const order = Number(cfg.order) || 3;
      const rMin = cfg.rMin ?? 10, rMax = cfg.rMax ?? 30;
      const sim = TE.simulateBTree(order, cfg.insert || '1,2,3,4,5', cfg.del || '', rMin, rMax);
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.op}`, badge: st.split ? 'SPLIT' : (st.badge || ''), tone: st.split ? 'warn' : '', body: st.desc })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          const info = TE.analyzeBTree(cur.tree, sim.order, rMin, rMax);
          const rKeys = (cur.tree && cur.tree.keys) ? cur.tree.keys : [];
          const rangeNodes = info.rangeNodes || [];
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-violet">B-Tree m = ${sim.order}</span>
              <span class="badge badge-emerald">h = ${info.height} · ${info.nodeCount} nút · ${info.keyCount ?? 0} khóa</span>
              <span class="badge badge-amber">Splits: ${sim.totalSplits}</span>
            </div>
            <div class="dsa-svg-stage" id="teach-sim-svg"></div>
            <div class="callout mt-2 text-sm">
              <div><strong>Gốc:</strong> <code>[${rKeys.join(', ')}]</code> · <strong>Lá:</strong> <code class="mono">${esc((info.leafKeys || []).join(', '))}</code></div>
              <div class="mt-1"><strong>Nút có tổng ∈ [${rMin}, ${rMax}] (${rangeNodes.length}):</strong> ${rangeNodes.map(n => `<code>[${n.keys.join(',')}]</code>(${n.sum})`).join(' · ') || '—'}</div>
            </div>`;
          VR.renderBTreeSVG($('teach-sim-svg'), cur.tree, { highlight: cur.highlight || [] });
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          return `B-Tree m=${sim.order} (bước ${idx + 1}/${sim.steps.length}): ${cur.op} — ${cur.desc}`;
        }
      };
    }

    // 9. Heap
    if (mode === 'heap') {
      const sim = HG.simulateHeap(cfg.type || 'max', cfg.build || 'floyd', cfg.arr || '1,3,5,4,6', cfg.ops || '');
      return {
        totalSteps: Math.max(1, sim.steps.length),
        stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.badge || st.op || 'Bước'}`, badge: (st.swap && st.swap.length) ? 'SWAP' : '', body: st.desc })),
        renderVisual(el, idx) {
          const cur = sim.steps[idx] || sim.steps[0];
          el.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <span class="badge badge-emerald">${sim.type === 'max' ? 'Max-Heap' : 'Min-Heap'} (${sim.buildMode})</span>
              <span class="badge badge-amber">Tổng Swaps: ${sim.totalSwaps}</span>
            </div>
            <div class="dsa-svg-stage mb-2" id="teach-sim-svg"></div>
            <div id="teach-sim-strip"></div>`;
          VR.renderHeapVisual($('teach-sim-svg'), $('teach-sim-strip'), cur);
        },
        getSummary: (idx) => {
          const cur = sim.steps[idx] || sim.steps[0];
          return `${sim.type}-Heap (bước ${idx + 1}/${sim.steps.length}): mảng=[${cur.arr.join(', ')}] — ${cur.desc}`;
        }
      };
    }

    // 10. Graph
    const sim = HG.simulateGraph(cfg.algo || 'kruskal', cfg.edges || 'A B 1\nB C 2', {
      directed: !!cfg.directed, start: cfg.start || '', target: cfg.target || ''
    });
    return {
      totalSteps: Math.max(1, sim.steps.length),
      stepsList: sim.steps.map((st, i) => ({ title: `${i + 1}. ${st.badge || 'Bước'}`, badge: '', body: st.desc })),
      renderVisual(el, idx) {
        const cur = sim.steps[idx] || sim.steps[0];
        const stateParts = [];
        if (sim.order && sim.order.length) stateParts.push(`<div><strong>Thứ tự:</strong> <code class="mono" style="color:var(--emerald)">${esc(sim.order.join(' → '))}</code></div>`);
        if (sim.mstEdges && sim.mstEdges.length) stateParts.push(`<div><strong>Cạnh MST (Tổng = ${sim.mstWeight}):</strong> <code class="mono">${esc(sim.mstEdges.map(e => `(${e.u},${e.v}:${e.w})`).join(' · '))}</code></div>`);
        if (cur.dist) {
          const vs = Object.keys(cur.dist);
          stateParts.push(`<div class="md-table-wrap mt-2"><table class="data-table mono" style="font-size:11.5px"><thead><tr><th>Đỉnh</th>${vs.map(v => `<th>${esc(v)}</th>`).join('')}</tr></thead><tbody><tr><td><strong>dist</strong></td>${vs.map(v => `<td>${cur.dist[v] === Infinity ? '∞' : cur.dist[v]}</td>`).join('')}</tr></tbody></table></div>`);
        }
        if (cur.indeg) {
          const vs = Object.keys(cur.indeg);
          stateParts.push(`<div class="md-table-wrap mt-2"><table class="data-table mono" style="font-size:11.5px"><thead><tr><th>Đỉnh</th>${vs.map(v => `<th>${esc(v)}</th>`).join('')}</tr></thead><tbody><tr><td><strong>in-deg</strong></td>${vs.map(v => `<td>${cur.indeg[v]}</td>`).join('')}</tr></tbody></table></div>`);
        }
        el.innerHTML = `
          <div class="flex flex-wrap gap-2 mb-2">
            <span class="badge badge-violet">${esc(sim.algo.toUpperCase())}</span>
            <span class="badge badge-cyan">|V|=${sim.graph.vertices.length} · |E|=${sim.graph.edges.length} · ${sim.graph.directed ? 'Có hướng' : 'Vô hướng'}</span>
          </div>
          <div class="dsa-svg-stage mb-2" id="teach-sim-svg"></div>
          ${stateParts.length ? `<div class="callout text-sm" style="margin:6px 0 0">${stateParts.join('')}</div>` : ''}`;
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
    const overlay = $('teach-overlay');
    if (!TC || !overlay) return;

    const moduleSel = $('teach-module-select');
    const roadmapEl = $('teach-roadmap-bar');
    const lessonScroll = $('teach-lesson-scroll');
    const progressLabel = $('teach-progress-label');
    const prevStageBtn = $('teach-prev-stage-btn');
    const nextStageBtn = $('teach-next-stage-btn');
    const simTitleEl = $('teach-sim-title');
    const simStepBadge = $('teach-sim-step-badge');
    const simAltBar = $('teach-alt-bar');
    const simWatchEl = $('teach-watch-box');
    const simStageEl = $('teach-sim-stage');
    const simTraceEl = $('teach-sim-trace');
    const simPlayBtn = $('teach-sim-play-btn');

    // Bottom-right Gemini Drawer inside Teaching Studio
    const aiFab = $('teach-ai-fab');
    const aiDrawer = $('teach-ai-drawer');
    const aiMsgsEl = $('teach-ai-messages');
    const aiInputEl = $('teach-ai-input');
    const aiSendBtn = $('teach-ai-send-btn');
    const aiCtxLabel = $('teach-ai-ctx-label');
    const aiModelBadge = $('teach-ai-model-badge');
    const aiKeyStatus = $('teach-ai-key-status');
    const aiKeyForm = $('teach-ai-key-form');
    const aiKeyInput = $('teach-ai-key-input');

    let isOpen = false;
    let isAiOpen = false;
    let isAiBusy = false;
    let curModIdx = 0;
    let curStepIdx = 0;
    let activeSimCfg = null;
    let activeAltIdx = 0;
    let activeSimObj = null;
    let simStepIdx = 0;
    let playTimer = null;
    const visitedStages = new Set();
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

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if (simPlayBtn) simPlayBtn.textContent = '▶ Tự chạy';
    }

    function buildTeachingContext() {
      const m = getCurrentMod();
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
        : maxS;
      renderSimulation();
    }

    function renderSimulation() {
      if (!activeSimObj) return;
      const total = activeSimObj.totalSteps;
      simStepIdx = Math.max(0, Math.min(total - 1, simStepIdx));
      if (simTitleEl) simTitleEl.textContent = (activeSimCfg && activeSimCfg.title) || 'Mô phỏng Trực quan Từng bước';
      if (simStepBadge) simStepBadge.textContent = `Bước ${simStepIdx + 1} / ${total}`;
      if (simStageEl) activeSimObj.renderVisual(simStageEl, simStepIdx);

      if (simTraceEl && global.AppBridge) {
        global.AppBridge.renderWalkthroughBox(simTraceEl, {
          title: 'Diễn giải Chi tiết Từng bước Mô phỏng',
          subtitle: `Bước ${simStepIdx + 1}/${total}`,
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
      visitedStages.add(st.id);

      if (moduleSel && moduleSel.value !== m.id) moduleSel.value = m.id;

      // Roadmap Pills
      if (roadmapEl) {
        roadmapEl.innerHTML = m.steps.map((item, idx) => {
          const cls = idx === curStepIdx ? 'active' : (visitedStages.has(item.id) ? 'done' : '');
          const mark = idx !== curStepIdx && visitedStages.has(item.id) ? '✓' : String(idx + 1);
          return `
            <button type="button" class="teach-step-pill ${cls}" data-teach-step="${idx}">
              <span class="teach-step-num">${mark}</span>
              <span>${esc(item.stage.replace(/^[^\s]+\s+/, ''))}</span>
            </button>`;
        }).join('');
        roadmapEl.querySelectorAll('[data-teach-step]').forEach(btn => {
          btn.addEventListener('click', () => {
            curStepIdx = Number(btn.dataset.teachStep);
            renderLesson();
          });
        });
      }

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

        lessonScroll.innerHTML = `
          <div class="teach-stage-header">
            <div class="teach-stage-kicker">
              <span class="badge badge-cyan">${esc(st.stage)}</span>
              <span class="badge badge-violet">Bài ${m.number} / ${TC.MODULES.length}</span>
              <span class="badge badge-emerald">Chặng ${curStepIdx + 1} / ${m.steps.length}</span>
            </div>
            <h2 class="teach-stage-title">${esc(st.title)}</h2>
            ${st.subtitle ? `<div class="teach-stage-subtitle">${esc(st.subtitle)}</div>` : ''}
          </div>
          <div class="teach-prose">${fmtMd(st.narrative)}</div>
          ${codeHtml}
          ${ckHtml}
          ${bridgeHtml}
        `;
        lessonScroll.scrollTop = 0;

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

    function open(moduleId, stepIdx = 0) {
      if (moduleId) {
        const idx = TC.MODULES.findIndex(m => m.id === moduleId);
        if (idx >= 0) curModIdx = idx;
      } else if (global.AppBridge && global.AppBridge.activeSubTab) {
        const idx = TC.MODULES.findIndex(m => m.id === global.AppBridge.activeSubTab);
        if (idx >= 0) curModIdx = idx;
      }
      curStepIdx = Math.max(0, Math.min(getCurrentMod().steps.length - 1, Number(stepIdx) || 0));
      // Close outer drawers cleanly
      if (global.AppBridge) {
        if (global.AppBridge.closeAiDrawer) global.AppBridge.closeAiDrawer();
        if (global.AppBridge.closeTheoryDrawer) global.AppBridge.closeTheoryDrawer();
        if (global.AppBridge.closeDsaRefDrawer) global.AppBridge.closeDsaRefDrawer();
      }
      isOpen = true;
      overlay.classList.add('open');
      document.body.classList.add('teach-open');
      renderLesson();
      syncAiKeyStatus();
    }

    function close() {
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
    function syncAiKeyStatus() {
      if (!GT) return;
      const k = GT.getSavedKey();
      const m = GT.getSavedModel();
      if (aiModelBadge) aiModelBadge.textContent = m;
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

    function appendAiMsg(role, text) {
      if (!aiMsgsEl) return null;
      const wrap = document.createElement('div');
      wrap.className = `chat-msg ${role}`;
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      bubble.innerHTML = role === 'user' ? esc(text).replace(/\n/g, '<br>') : fmtMd(text);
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
        aiHistory.forEach(m => appendAiMsg(m.role, m.text));
      }
    }

    function buildOfflineTeachingDemo(userMsg) {
      const m = getCurrentMod();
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
        }
        if (typing && typing.parentElement) typing.parentElement.remove();
        appendAiMsg('ai', replyText);
        aiHistory.push({ role: 'user', text: msg });
        aiHistory.push({ role: 'ai', text: replyText });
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
      const idx = TC.MODULES.findIndex(m => m.id === moduleSel.value);
      if (idx >= 0) { curModIdx = idx; curStepIdx = 0; renderLesson(); }
    });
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
        GT.saveKey(aiKeyInput.value);
        if (aiKeyForm) aiKeyForm.style.display = 'none';
        if (global.AppBridge) global.AppBridge.notifyKeyChanged();
        syncAiKeyStatus();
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
      if (e.altKey && e.key === 'ArrowRight') { nextStageBtn?.click(); }
      else if (e.altKey && e.key === 'ArrowLeft') { prevStageBtn?.click(); }
      else if (e.key === 'ArrowRight') { $('teach-sim-next-btn')?.click(); }
      else if (e.key === 'ArrowLeft') { $('teach-sim-prev-btn')?.click(); }
    });

    if (global.AppBridge) {
      global.AppBridge.onKeyChanged.push(syncAiKeyStatus);
      global.AppBridge.openTeachingStudio = open;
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
