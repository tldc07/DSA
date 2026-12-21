/* ==========================================================================
   DSA Visual Studio — Crisp Theme-Aware SVG & HTML Visual Renderers
   Renders Binary/BST/AVL/Splay Trees, B-Trees, Binary Heaps, Graphs,
   Sorting Bars, Hash Tables, Searching Strips, Linked Lists, Stacks,
   Circular Queues & Recursion Call Trees!
   ========================================================================== */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ==================== 1. BINARY / BST / AVL / SPLAY TREE SVG ==================== */

  function renderBinaryTreeSVG(container, root, opts = {}) {
    if (!container) return;
    if (!root) {
      container.innerHTML = '<div class="text-muted" style="padding:28px;text-align:center">Cây rỗng (NULL)</div>';
      return;
    }
    const highlightSet = new Set((opts.highlight || []).map(String));
    const showBF = !!opts.showBF;
    const nodes = [];
    const edges = [];

    // Assign inorder x-index and depth y-index so nodes NEVER overlap!
    let xCounter = 0;
    let maxDepth = 0;
    function layout(u, depth) {
      if (!u) return null;
      if (depth > maxDepth) maxDepth = depth;
      const leftPos = layout(u.left, depth + 1);
      const myIdx = xCounter++;
      const rightPos = layout(u.right, depth + 1);
      const item = { node: u, xIdx: myIdx, depth };
      nodes.push(item);
      if (leftPos) edges.push({ from: item, to: leftPos });
      if (rightPos) edges.push({ from: item, to: rightPos });
      return item;
    }
    layout(root, 0);

    const stepX = Math.max(38, Math.min(58, Math.floor(620 / Math.max(1, xCounter))));
    const stepY = 66;
    const padX = 36, padY = 34;
    const W = Math.max(360, xCounter * stepX + padX * 2);
    const H = Math.max(180, (maxDepth + 1) * stepY + padY * 2);
    const r = xCounter > 16 ? 16 : 19;

    const cx = (it) => padX + it.xIdx * stepX + stepX / 2;
    const cy = (it) => padY + it.depth * stepY;

    // Level guide lines (L0, L1, L2...)
    let levelGuides = '';
    for (let d = 0; d <= maxDepth; d++) {
      const y = padY + d * stepY;
      levelGuides += `<line x1="6" y1="${y}" x2="${W - 6}" y2="${y}" stroke="var(--border)" stroke-dasharray="3 4" stroke-opacity="0.45"/>`;
      levelGuides += `<text x="8" y="${y - 4}" fill="var(--text-muted)" font-size="10" font-family="var(--font-mono)">L${d}</text>`;
    }

    const edgeSvg = edges.map(e => {
      const x1 = cx(e.from), y1 = cy(e.from), x2 = cx(e.to), y2 = cy(e.to);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--border-strong)" stroke-width="2"/>`;
    }).join('');

    const nodeSvg = nodes.map(it => {
      const x = cx(it), y = cy(it);
      const keyStr = String(it.node.key);
      const isHL = highlightSet.has(keyStr);
      const bf = it.node.bf ?? 0;
      const isUnbal = showBF && Math.abs(bf) > 1;
      const fill = isUnbal ? 'var(--rose-dim)' : (isHL ? 'var(--emerald-dim)' : 'var(--bg-elevated)');
      const stroke = isUnbal ? 'var(--rose)' : (isHL ? 'var(--emerald)' : 'var(--cyan)');
      const sw = (isHL || isUnbal) ? 2.6 : 1.8;
      const bfBadge = showBF
        ? `<text x="${x + r + 2}" y="${y - r + 8}" fill="${Math.abs(bf) > 1 ? 'var(--rose)' : (bf === 0 ? 'var(--emerald)' : 'var(--amber)')}" font-size="9.5" font-weight="700" font-family="var(--font-mono)">${bf > 0 ? '+' + bf : bf}</text>`
        : '';
      return `
        <g>
          <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="var(--text-primary)" font-size="${keyStr.length > 3 ? 10.5 : 12.5}" font-weight="800" font-family="var(--font-mono)">${esc(keyStr)}</text>
          ${bfBadge}
        </g>`;
    }).join('');

    container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Binary Tree">${levelGuides}${edgeSvg}${nodeSvg}</svg>`;
  }

  /* ==================== 2. B-TREE MULTI-KEY SVG ==================== */

  function renderBTreeSVG(container, root, opts = {}) {
    if (!container) return;
    if (!root) {
      container.innerHTML = '<div class="text-muted" style="padding:28px;text-align:center">B-Tree rỗng</div>';
      return;
    }
    const highlightSet = new Set((opts.highlight || []).map(String));
    const cellW = 34, boxH = 30, gapX = 16, gapY = 66;

    function measure(node) {
      const ownW = Math.max(cellW, node.keys.length * cellW + 8);
      if (node.leaf || !node.children.length) {
        node._w = ownW;
        node._subW = ownW;
        return ownW;
      }
      let sum = 0;
      node.children.forEach((ch, idx) => {
        sum += measure(ch);
        if (idx > 0) sum += gapX;
      });
      node._w = ownW;
      node._subW = Math.max(ownW, sum);
      return node._subW;
    }
    const totalW = measure(root);

    const boxes = [];
    const lines = [];
    let maxLvl = 0;
    function place(node, leftX, lvl) {
      if (lvl > maxLvl) maxLvl = lvl;
      const x = leftX + (node._subW - node._w) / 2;
      const y = 24 + lvl * gapY;
      boxes.push({ node, x, y, w: node._w, lvl });
      if (!node.leaf && node.children.length) {
        let curX = leftX;
        const totalChildW = node.children.reduce((s, c) => s + c._subW, 0) + (node.children.length - 1) * gapX;
        if (totalChildW < node._subW) curX += (node._subW - totalChildW) / 2;
        node.children.forEach((ch, idx) => {
          const anchorX = x + (node._w * (idx + 0.5)) / node.children.length;
          const childCenterX = curX + ch._subW / 2;
          lines.push({ x1: anchorX, y1: y + boxH, x2: childCenterX, y2: y + gapY });
          place(ch, curX, lvl + 1);
          curX += ch._subW + gapX;
        });
      }
    }
    place(root, 24, 0);

    const W = Math.max(400, totalW + 48);
    const H = Math.max(160, (maxLvl + 1) * gapY + 46);

    const edgeSvg = lines.map(l =>
      `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="var(--border-strong)" stroke-width="1.8"/>`
    ).join('');

    const boxSvg = boxes.map(b => {
      const hasHL = b.node.keys.some(k => highlightSet.has(String(k)));
      const stroke = hasHL ? 'var(--emerald)' : 'var(--cyan)';
      const bg = hasHL ? 'var(--emerald-dim)' : 'var(--bg-elevated)';
      const cells = b.node.keys.map((k, idx) => {
        const cx = b.x + 4 + idx * cellW;
        const isK = highlightSet.has(String(k));
        return `
          ${idx > 0 ? `<line x1="${cx}" y1="${b.y}" x2="${cx}" y2="${b.y + boxH}" stroke="var(--border)" stroke-width="1"/>` : ''}
          <text x="${cx + cellW / 2}" y="${b.y + 19}" text-anchor="middle" fill="${isK ? 'var(--emerald)' : 'var(--text-primary)'}" font-size="12" font-weight="800" font-family="var(--font-mono)">${esc(k)}</text>`;
      }).join('');
      return `
        <g>
          <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${boxH}" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="${hasHL ? 2.4 : 1.6}"/>
          ${cells}
        </g>`;
    }).join('');

    container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="B-Tree">${edgeSvg}${boxSvg}</svg>`;
  }

  /* ==================== 3. BINARY HEAP TREE SVG + ARRAY STRIP ==================== */

  function renderHeapVisual(svgContainer, stripContainer, stepObj) {
    const arr = stepObj ? stepObj.arr : [];
    const activeSet = new Set(stepObj ? stepObj.active : []);
    const swapSet = new Set(stepObj ? stepObj.swap : []);

    if (svgContainer) {
      if (!arr.length) {
        svgContainer.innerHTML = '<div class="text-muted" style="padding:26px;text-align:center">Heap rỗng</div>';
      } else {
        const n = arr.length;
        const maxLvl = Math.floor(Math.log2(n));
        const W = Math.max(400, Math.min(760, Math.pow(2, maxLvl) * 56 + 48));
        const stepY = 64;
        const H = (maxLvl + 1) * stepY + 34;
        const r = n > 15 ? 15 : 19;

        const pos = [];
        for (let i = 0; i < n; i++) {
          const lvl = Math.floor(Math.log2(i + 1));
          const lvlStart = Math.pow(2, lvl) - 1;
          const idxInLvl = i - lvlStart;
          const slots = Math.pow(2, lvl);
          const x = ((idxInLvl + 0.5) / slots) * (W - 32) + 16;
          const y = 30 + lvl * stepY;
          pos.push({ x, y });
        }

        let edgeSvg = '';
        for (let i = 1; i < n; i++) {
          const p = Math.floor((i - 1) / 2);
          const isSw = swapSet.has(i) && swapSet.has(p);
          edgeSvg += `<line x1="${pos[p].x}" y1="${pos[p].y}" x2="${pos[i].x}" y2="${pos[i].y}" stroke="${isSw ? 'var(--rose)' : 'var(--border-strong)'}" stroke-width="${isSw ? 3 : 1.8}"/>`;
        }

        const nodeSvg = arr.map((val, i) => {
          const isSw = swapSet.has(i);
          const isAc = activeSet.has(i);
          const stroke = isSw ? 'var(--rose)' : (isAc ? 'var(--emerald)' : 'var(--cyan)');
          const fill = isSw ? 'var(--rose-dim)' : (isAc ? 'var(--emerald-dim)' : 'var(--bg-elevated)');
          return `
            <g>
              <circle cx="${pos[i].x}" cy="${pos[i].y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isSw || isAc ? 2.6 : 1.8}"/>
              <text x="${pos[i].x}" y="${pos[i].y + 4}" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="800" font-family="var(--font-mono)">${esc(val)}</text>
              <text x="${pos[i].x}" y="${pos[i].y - r - 3}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-family="var(--font-mono)">[${i}]</text>
            </g>`;
        }).join('');

        svgContainer.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Binary Heap">${edgeSvg}${nodeSvg}</svg>`;
      }
    }

    if (stripContainer) {
      stripContainer.innerHTML = `
        <div class="text-sm fw-700 mb-2">Biểu diễn dạng Mảng (0-indexed — cha <code>⌊(i-1)/2⌋</code>, con <code>2i+1, 2i+2</code>):</div>
        <div class="arr-strip">
          ${arr.map((v, i) => {
            const cls = swapSet.has(i) ? 'hl-swap' : (activeSet.has(i) ? 'hl-ok' : '');
            return `<div class="arr-cell ${cls}"><span class="arr-cell-idx">[${i}]</span><span class="arr-cell-val">${esc(v)}</span></div>`;
          }).join('') || '<span class="text-muted">Mảng rỗng</span>'}
        </div>`;
    }
  }

  /* ==================== 4. GRAPH SVG RENDERER ==================== */

  function renderGraphSVG(container, graph, stepObj = {}) {
    if (!container) return;
    const { vertices, edges, directed } = graph;
    if (!vertices.length) {
      container.innerHTML = '<div class="text-muted" style="padding:26px;text-align:center">Đồ thị rỗng</div>';
      return;
    }
    const n = vertices.length;
    const W = 540, H = 310;
    const cx = W / 2, cy = H / 2;
    const rx = Math.min(210, 115 + n * 12), ry = Math.min(118, 78 + n * 5);
    const pos = {};
    vertices.forEach((v, i) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pos[v] = { x: cx + rx * Math.cos(ang), y: cy + ry * Math.sin(ang) };
    });

    const activeN = new Set(stepObj.activeNodes || []);
    const visitedN = new Set(stepObj.visitedNodes || []);
    const activeE = new Set(stepObj.activeEdges || []);
    const treeE = new Set(stepObj.treeEdges || []);
    const dist = stepObj.dist || null;
    const indeg = stepObj.indeg || null;
    const edgeKey = (u, v) => (directed ? `${u}->${v}` : [u, v].sort().join('--'));
    const hasWeights = edges.some(e => e.w !== 1);

    const defs = directed ? `
      <defs>
        <marker id="gr-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)"/>
        </marker>
        <marker id="gr-arr-hl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--emerald)"/>
        </marker>
      </defs>` : '';

    const r = 18;
    const edgeSvg = edges.map(e => {
      const p1 = pos[e.u], p2 = pos[e.v];
      if (!p1 || !p2) return '';
      const k = edgeKey(e.u, e.v);
      const isAct = activeE.has(k);
      const isTree = treeE.has(k);
      const dx = p2.x - p1.x, dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const sx = p1.x + (dx / len) * r, sy = p1.y + (dy / len) * r;
      const ex = p2.x - (dx / len) * (r + (directed ? 4 : 0)), ey = p2.y - (dy / len) * (r + (directed ? 4 : 0));
      const stroke = isAct ? 'var(--amber)' : (isTree ? 'var(--emerald)' : 'var(--border-strong)');
      const sw = isAct ? 3.2 : (isTree ? 2.6 : 1.5);
      const marker = directed ? `marker-end="url(#${isTree || isAct ? 'gr-arr-hl' : 'gr-arr'})"` : '';
      const mx = (sx + ex) / 2 - (dy / len) * 10;
      const my = (sy + ey) / 2 + (dx / len) * 10;
      const wLabel = hasWeights
        ? `<rect x="${mx - 10}" y="${my - 8}" width="20" height="15" rx="4" fill="var(--bg-surface)" stroke="${stroke}" stroke-width="0.9"/>
           <text x="${mx}" y="${my + 3}" text-anchor="middle" fill="var(--text-primary)" font-size="10" font-weight="700" font-family="var(--font-mono)">${esc(e.w)}</text>`
        : '';
      return `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${stroke}" stroke-width="${sw}" ${marker}/>${wLabel}`;
    }).join('');

    const nodeSvg = vertices.map(v => {
      const p = pos[v];
      const isAct = activeN.has(v);
      const isVis = visitedN.has(v);
      const stroke = isAct ? 'var(--amber)' : (isVis ? 'var(--emerald)' : 'var(--cyan)');
      const fill = isAct ? 'var(--amber-dim)' : (isVis ? 'var(--emerald-dim)' : 'var(--bg-elevated)');
      let sub = '';
      if (dist) sub = `d=${dist[v] === Infinity ? '∞' : dist[v]}`;
      else if (indeg) sub = `in=${indeg[v]}`;
      return `
        <g>
          <circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isAct ? 3 : 2}"/>
          <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="var(--text-primary)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">${esc(v)}</text>
          ${sub ? `<text x="${p.x}" y="${p.y + r + 13}" text-anchor="middle" fill="var(--cyan)" font-size="10" font-weight="700" font-family="var(--font-mono)">${esc(sub)}</text>` : ''}
        </g>`;
    }).join('');

    container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Graph">${defs}${edgeSvg}${nodeSvg}</svg>`;
  }

  /* ==================== 5. SORTING BARS & PASSES ==================== */

  function renderSortVisual(barsEl, passesEl, simResult, stepIdx) {
    const step = simResult.steps[stepIdx] || simResult.steps[0];
    if (!step) return;
    const arr = step.arr;
    const minV = Math.min(0, ...arr);
    const maxV = Math.max(1, ...arr);
    const span = Math.max(1, maxV - minV);
    const cmpSet = new Set(step.compare || []);
    const swpSet = new Set(step.swap || []);
    const pivSet = new Set(step.pivot || []);
    const srtSet = new Set(step.sorted || []);
    const gapSet = new Set(step.gap || []);

    if (barsEl) {
      barsEl.innerHTML = `
        <div class="sort-bars-wrap">
          ${arr.map((v, i) => {
            const pct = Math.max(10, Math.round(((v - minV) / span) * 125));
            const cls = swpSet.has(i) ? 'is-swap' : (pivSet.has(i) ? 'is-pivot' : (gapSet.has(i) ? 'is-gap' : (cmpSet.has(i) ? 'is-compare' : (srtSet.has(i) ? 'is-sorted' : ''))));
            return `
              <div class="sort-bar-col ${cls}">
                <span class="sort-bar-val">${esc(v)}</span>
                <div class="sort-bar-fill" style="height:${pct}px"></div>
                <span class="sort-bar-idx">[${i}]</span>
              </div>`;
          }).join('')}
        </div>
        <div class="flex flex-wrap gap-2 mt-2 text-sm">
          <span class="badge badge-violet">■ Pivot</span>
          <span class="badge badge-rose">■ Hoán đổi / Chèn</span>
          <span class="badge badge-amber">■ Đang xét / Nhóm Shell</span>
          <span class="badge badge-emerald">■ Đã đúng vị trí</span>
        </div>`;
    }

    if (passesEl && simResult.passes.length) {
      passesEl.innerHTML = `
        <div class="fw-700 text-sm mb-2">Tóm tắt Mảng sau từng Pass / Partition (Đối chiếu nhanh đáp án đề thi):</div>
        <div class="md-table-wrap">
          <table class="data-table mono" style="font-size:12px">
            <thead><tr><th>Mốc thực thi</th><th>Trạng thái mảng</th></tr></thead>
            <tbody>
              ${simResult.passes.slice(0, 14).map(p => `<tr><td>${esc(p.label)}</td><td>(${p.arr.join(', ')})</td></tr>`).join('')}
            </tbody>
          </table>
        </div>`;
    } else if (passesEl) {
      passesEl.innerHTML = '';
    }
  }

  /* ==================== 6. HASH TABLE & SEARCH STRIP ==================== */

  function renderHashVisual(container, res, stepIdx) {
    if (!container) return;
    const step = res.steps[stepIdx] || res.steps[res.steps.length - 1];
    if (!step) {
      container.innerHTML = '<div class="text-muted">Chưa có khóa nào được chèn.</div>';
      return;
    }
    const probeSet = new Set(step.probes || []);

    if (res.method === 'chaining') {
      const buckets = step.buckets || res.buckets;
      container.innerHTML = `
        <div class="hash-chain-list">
          ${buckets.map((list, idx) => `
            <div class="hash-chain-row">
              <span class="hash-chain-bucket">[${idx}]</span>
              <span>→</span>
              ${list.length
                ? list.map((v, j) => `<span class="hash-chain-node ${idx === step.placedIdx && j === list.length - 1 ? 'is-new' : ''}">${esc(v)}</span>`).join('<span>→</span>')
                : '<span class="text-muted">NULL</span>'}
            </div>`).join('')}
        </div>`;
      return;
    }

    const table = step.table || res.table;
    container.innerHTML = `
      <div class="hash-grid">
        ${table.map((v, idx) => {
          const isEmpty = v === null;
          const isTomb = v === 'DEL';
          const isPlaced = idx === step.placedIdx && !step.warn;
          const isProbe = probeSet.has(idx) && !isPlaced;
          const cls = isTomb ? 'is-tombstone' : (isPlaced ? 'is-hit' : (isProbe ? 'is-collide' : (isEmpty ? 'is-empty' : '')));
          return `
            <div class="hash-slot ${cls}">
              <div class="hash-slot-idx"><span>[${idx}]</span>${isPlaced ? '<span>✓</span>' : (isProbe ? '<span>⚡</span>' : '')}</div>
              <div class="hash-slot-val">${isEmpty ? '—' : esc(v)}</div>
            </div>`;
        }).join('')}
      </div>
      <div class="mt-3 text-sm mono" style="padding:8px 10px;background:var(--bg-input);border:1px solid var(--border);border-radius:8px">
        <strong>Dãy kết quả theo khe 0..${res.M - 1}:</strong> ${table.map(x => x === null ? '-' : x).join(' ')}
      </div>`;
  }

  function renderSearchVisual(container, res, stepIdx) {
    if (!container) return;
    const step = res.steps[stepIdx] || res.steps[res.steps.length - 1];
    if (!step) {
      container.innerHTML = '<div class="text-muted">Chưa có bước dò tìm nào (Target nằm ngoài biên mảng).</div>';
      return;
    }
    container.innerHTML = `
      <div class="arr-strip">
        ${res.arr.map((v, i) => {
          const inRange = i >= step.lo && i <= step.hi;
          const isProbe = i === step.probe;
          const cls = isProbe ? (step.hit ? 'hl-ok' : 'hl-warn') : (!inRange ? 'hl-dim' : '');
          const tags = [];
          if (i === step.lo) tags.push('lo');
          if (i === step.probe) tags.push('pos');
          if (i === step.hi) tags.push('hi');
          return `
            <div class="arr-cell ${cls}">
              <span class="arr-cell-idx">[${i}]</span>
              <span class="arr-cell-val">${esc(v)}</span>
              ${tags.length ? `<span class="arr-cell-tag">${tags.join('/')}</span>` : ''}
            </div>`;
        }).join('')}
      </div>`;
  }

  /* ==================== 7. RECURSION TREE SVG ==================== */

  function renderRecursionTreeSVG(container, res) {
    if (!container || !res || !res.nodes || !res.nodes.length) return;
    // Build hierarchy from flat nodes list
    const map = {};
    res.nodes.forEach(n => { map[n.id] = { ...n, children: [] }; });
    let root = null;
    res.nodes.forEach(n => {
      if (n.parentId === null) root = map[n.id];
      else if (map[n.parentId]) map[n.parentId].children.push(map[n.id]);
    });
    if (!root) return;

    let leafX = 0, maxD = 0;
    const placed = [], lines = [];
    function lay(u) {
      if (u.depth > maxD) maxD = u.depth;
      if (!u.children.length) {
        u._x = leafX++;
      } else {
        u.children.forEach(lay);
        u._x = (u.children[0]._x + u.children[u.children.length - 1]._x) / 2;
      }
      placed.push(u);
      u.children.forEach(ch => lines.push({ from: u, to: ch }));
    }
    lay(root);

    const stepX = Math.max(64, Math.min(110, Math.floor(640 / Math.max(1, leafX))));
    const stepY = 58;
    const W = Math.max(380, leafX * stepX + 60);
    const H = Math.max(170, (maxD + 1) * stepY + 44);
    const gx = (u) => 30 + u._x * stepX + stepX / 2;
    const gy = (u) => 26 + u.depth * stepY;

    const eSvg = lines.map(l => `<line x1="${gx(l.from)}" y1="${gy(l.from) + 14}" x2="${gx(l.to)}" y2="${gy(l.to) - 14}" stroke="var(--border-strong)" stroke-width="1.6"/>`).join('');
    const nSvg = placed.map(u => {
      const x = gx(u), y = gy(u);
      const isLeaf = u.children.length === 0;
      const bw = Math.max(54, u.label.length * 7.2 + 12);
      return `
        <g>
          <rect x="${x - bw / 2}" y="${y - 13}" width="${bw}" height="26" rx="6" fill="${isLeaf ? 'var(--emerald-dim)' : 'var(--bg-elevated)'}" stroke="${isLeaf ? 'var(--emerald)' : 'var(--cyan)'}" stroke-width="1.6"/>
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700" font-family="var(--font-mono)">${esc(u.label)}</text>
          ${u.ret !== null && u.ret !== undefined ? `<text x="${x}" y="${y + 24}" text-anchor="middle" fill="var(--amber)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">→${esc(u.ret)}</text>` : ''}
        </g>`;
    }).join('');

    container.innerHTML = `<div class="dsa-svg-stage"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Recursion Tree">${eSvg}${nSvg}</svg></div>`;
  }

  global.DSAVisualRenderers = {
    renderBinaryTreeSVG,
    renderBTreeSVG,
    renderHeapVisual,
    renderGraphSVG,
    renderSortVisual,
    renderHashVisual,
    renderSearchVisual,
    renderRecursionTreeSVG
  };
})(window);
