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
    const activeSet = new Set((opts.active || []).map(String));
    const queuedSet = new Set((opts.queued || []).map(String));
    const visitedSet = new Set((opts.visited || []).map(String));
    const prunedSet = new Set((opts.pruned || []).map(String));
    const orderMap = opts.orderMap || null;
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
      levelGuides += `<line x1="6" y1="${y}" x2="${W - 6}" y2="${y}" stroke="var(--svg-edge)" stroke-dasharray="3 4" stroke-opacity="0.38"/>`;
      levelGuides += `<text x="8" y="${y - 4}" fill="var(--svg-label-muted)" font-size="10" font-family="var(--font-mono)">L${d}</text>`;
    }

    const edgeSvg = edges.map(e => {
      const x1 = cx(e.from), y1 = cy(e.from), x2 = cx(e.to), y2 = cy(e.to);
      const isPrunedEdge = prunedSet.has(String(e.from.node.key)) || prunedSet.has(String(e.to.node.key));
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--svg-edge)" stroke-width="2" ${isPrunedEdge ? 'stroke-dasharray="4 4" opacity="0.25"' : ''}/>`;
    }).join('');

    const nodeSvg = nodes.map(it => {
      const x = cx(it), y = cy(it);
      const keyStr = String(it.node.key);
      const isAct = activeSet.has(keyStr);
      const isQ = queuedSet.has(keyStr);
      const isVis = visitedSet.has(keyStr);
      const isPruned = prunedSet.has(keyStr);
      const isHL = highlightSet.has(keyStr);
      const bf = it.node.bf ?? 0;
      const isUnbal = showBF && Math.abs(bf) > 1;

      let fill = 'var(--svg-node-bg)';
      let stroke = 'var(--svg-stroke-cyan)';
      let sw = 2;
      if (isUnbal) { fill = 'var(--svg-node-danger)'; stroke = 'var(--svg-stroke-rose)'; sw = 2.8; }
      else if (isAct) { fill = 'var(--svg-node-active)'; stroke = 'var(--svg-stroke-amber)'; sw = 3.0; }
      else if (isQ) { fill = 'var(--svg-node-queued)'; stroke = 'var(--svg-stroke-violet)'; sw = 2.5; }
      else if (isVis || isHL) { fill = 'var(--svg-node-visited)'; stroke = 'var(--svg-stroke-emerald)'; sw = 2.5; }

      const bfBadge = showBF
        ? `<text x="${x + r + 3}" y="${y - r + 8}" fill="${Math.abs(bf) > 1 ? 'var(--svg-label-rose)' : (bf === 0 ? 'var(--svg-label-emerald)' : 'var(--svg-label-amber)')}" font-size="9.5" font-weight="800" font-family="var(--font-mono)">${bf > 0 ? '+' + bf : bf}</text>`
        : '';
      const ordTag = (orderMap && orderMap[keyStr] !== undefined)
        ? `<g><rect x="${x + r - 8}" y="${y - r - 8}" width="20" height="14" rx="4" fill="var(--svg-badge-bg)" /><text x="${x + r + 2}" y="${y - r + 2}" text-anchor="middle" fill="var(--svg-badge-text)" font-size="9" font-weight="800" font-family="var(--font-mono)">#${orderMap[keyStr]}</text></g>`
        : '';
      return `
        <g ${isPruned ? 'opacity="0.28"' : ''}>
          ${isAct ? `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="1.6" stroke-dasharray="3 2" opacity="0.9"/>` : ''}
          <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${isPruned ? 'stroke-dasharray="3 3"' : ''}/>
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="var(--svg-node-text)" font-size="${keyStr.length > 3 ? 10.5 : 12.5}" font-weight="800" font-family="var(--font-mono)">${esc(keyStr)}</text>
          ${bfBadge}
          ${ordTag}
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
      `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="var(--svg-edge)" stroke-width="1.8"/>`
    ).join('');

    const boxSvg = boxes.map(b => {
      const hasHL = b.node.keys.some(k => highlightSet.has(String(k)));
      const stroke = hasHL ? 'var(--svg-stroke-emerald)' : 'var(--svg-stroke-cyan)';
      const bg = hasHL ? 'var(--svg-node-visited)' : 'var(--svg-node-bg)';
      const cells = b.node.keys.map((k, idx) => {
        const cx = b.x + 4 + idx * cellW;
        const isK = highlightSet.has(String(k));
        return `
          ${idx > 0 ? `<line x1="${cx}" y1="${b.y}" x2="${cx}" y2="${b.y + boxH}" stroke="var(--svg-edge)" stroke-width="1"/>` : ''}
          <text x="${cx + cellW / 2}" y="${b.y + 19}" text-anchor="middle" fill="${isK ? 'var(--svg-node-visited-text)' : 'var(--svg-node-text)'}" font-size="12" font-weight="800" font-family="var(--font-mono)">${esc(k)}</text>`;
      }).join('');
      return `
        <g>
          <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${boxH}" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="${hasHL ? 2.4 : 1.8}"/>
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
          edgeSvg += `<line x1="${pos[p].x}" y1="${pos[p].y}" x2="${pos[i].x}" y2="${pos[i].y}" stroke="${isSw ? 'var(--svg-stroke-rose)' : 'var(--svg-edge)'}" stroke-width="${isSw ? 3 : 1.8}"/>`;
        }

        const nodeSvg = arr.map((val, i) => {
          const isSw = swapSet.has(i);
          const isAc = activeSet.has(i);
          const stroke = isSw ? 'var(--svg-stroke-rose)' : (isAc ? 'var(--svg-stroke-emerald)' : 'var(--svg-stroke-cyan)');
          const fill = isSw ? 'var(--svg-node-danger)' : (isAc ? 'var(--svg-node-visited)' : 'var(--svg-node-bg)');
          return `
            <g>
              <circle cx="${pos[i].x}" cy="${pos[i].y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isSw || isAc ? 2.6 : 1.8}"/>
              <text x="${pos[i].x}" y="${pos[i].y + 4}" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">${esc(val)}</text>
              <text x="${pos[i].x}" y="${pos[i].y - r - 3}" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">[${i}]</text>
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

  /* ==================== 4. GRAPH SVG RENDERER (3-Layer + Collision-Free Weights) ==================== */

  function distPointToSeg(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const len2 = dx * dx + dy * dy;
    if (len2 === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  function boxesOverlap(a, b, pad = 4) {
    return !(a.x2 + pad <= b.x1 || b.x2 + pad <= a.x1 || a.y2 + pad <= b.y1 || b.y2 + pad <= a.y1);
  }

  function renderGraphSVG(container, graph, stepObj = {}) {
    if (!container) return;
    const { vertices, edges, directed } = graph;
    if (!vertices.length) {
      container.innerHTML = '<div class="text-muted" style="padding:26px;text-align:center">Đồ thị rỗng</div>';
      return;
    }
    const n = vertices.length;
    const W = 600, H = 370;
    const cx = W / 2, cy = H / 2;
    const rx = Math.min(236, 128 + n * 15);
    const ry = Math.min(138, 86 + n * 7);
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
    const hasSubLabels = !!(dist || indeg);

    const defs = directed ? `
      <defs>
        <marker id="gr-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-edge)"/>
        </marker>
        <marker id="gr-arr-hl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-emerald)"/>
        </marker>
        <marker id="gr-arr-act" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-amber)"/>
        </marker>
      </defs>` : '';

    // Detect bidirectional directed edge pairs (u->v and v->u) so arrows curve cleanly apart
    const dirEdgeSet = new Set(directed ? edges.map(e => `${e.u}->${e.v}`) : []);
    const r = 19;

    // Precompute geometry for every valid edge
    const edgeGeoms = [];
    edges.forEach((e, idx) => {
      const p1 = pos[e.u], p2 = pos[e.v];
      if (!p1 || !p2 || e.u === e.v) return;
      const k = edgeKey(e.u, e.v);
      const isAct = activeE.has(k);
      const isTree = treeE.has(k);
      const dx = p2.x - p1.x, dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      const isBi = directed && dirEdgeSet.has(`${e.v}->${e.u}`);
      const curveOffset = isBi ? 20 : 0;

      // Control point for quadratic curve (midpoint if straight)
      const midX = (p1.x + p2.x) / 2 + nx * curveOffset;
      const midY = (p1.y + p2.y) / 2 + ny * curveOffset;

      // Endpoints clipped cleanly to circle rims along tangent
      const sdx = midX - p1.x, sdy = midY - p1.y;
      const slen = Math.hypot(sdx, sdy) || 1;
      const sx = p1.x + (sdx / slen) * r;
      const sy = p1.y + (sdy / slen) * r;

      const edx = p2.x - midX, edy = p2.y - midY;
      const elen = Math.hypot(edx, edy) || 1;
      const endPad = r + (directed ? 5 : 0);
      const ex = p2.x - (edx / elen) * endPad;
      const ey = p2.y - (edy / elen) * endPad;

      const stroke = isAct ? 'var(--svg-stroke-amber)' : (isTree ? 'var(--svg-stroke-emerald)' : 'var(--svg-edge)');
      const sw = isAct ? 3.2 : (isTree ? 2.6 : 1.6);
      const marker = directed ? `marker-end="url(#${isAct ? 'gr-arr-act' : (isTree ? 'gr-arr-hl' : 'gr-arr')})"` : '';

      const pointAt = (t) => {
        const omt = 1 - t;
        return {
          x: omt * omt * sx + 2 * omt * t * midX + t * t * ex,
          y: omt * omt * sy + 2 * omt * t * midY + t * t * ey
        };
      };

      edgeGeoms.push({
        idx, e, isAct, isTree, isBi, curveOffset,
        sx, sy, ex, ey, midX, midY, nx, ny, len,
        stroke, sw, marker, pointAt,
        svg: isBi
          ? `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${sw}" ${marker}/>`
          : `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" ${marker}/>`
      });
    });

    // Build obstacle boxes for all vertices (+ optional sub-labels d=/in=)
    const nodeBoxes = vertices.map(v => {
      const p = pos[v];
      return { x1: p.x - r, y1: p.y - r, x2: p.x + r, y2: p.y + r + (hasSubLabels ? 16 : 0) };
    });

    // Layer 2: Smart collision-avoiding edge weight pill placement
    const weightBadges = [];
    if (hasWeights) {
      const placedBoxes = [];
      const tCandidates = [0.50, 0.36, 0.64, 0.28, 0.72, 0.43, 0.57, 0.23, 0.77, 0.19, 0.81];
      const offCandidates = [0, 12, -12, 20, -20];

      // Place shortest edges first so perimeter labels stay centered; longer crossing chords stagger cleanly
      const placementOrder = [...edgeGeoms].sort((a, b) => a.len - b.len);
      for (const g of placementOrder) {
        const wStr = String(g.e.w);
        const bw = Math.max(24, Math.round(wStr.length * 7.8 + 10));
        const bh = 19;
        const hw = bw / 2, hh = bh / 2;

        // Precompute number of foreign segments each candidate gets near
        let best = null;
        for (const off of offCandidates) {
          for (const t of tCandidates) {
            const pt = g.pointAt(t);
            const mx = pt.x + g.nx * off;
            const my = pt.y + g.ny * off;
            const box = { x1: mx - hw, y1: my - hh, x2: mx + hw, y2: my + hh };

            let score = Math.abs(t - 0.5) * 140 + Math.abs(off) * 45;
            // Stay safely inside SVG viewBox
            if (box.x1 < 6 || box.x2 > W - 6 || box.y1 < 6 || box.y2 > H - 6) score += 200000;
            // Never overlap any vertex circle or sub-label
            for (const nb of nodeBoxes) {
              if (boxesOverlap(box, nb, 8)) score += 150000;
            }
            // Never overlap any previously placed weight pill
            for (const pb of placedBoxes) {
              if (boxesOverlap(box, pb, 5)) score += 120000;
            }
            // Strongly avoid sitting on top of another (non-owner) edge line / crossing intersection!
            for (const og of edgeGeoms) {
              if (og.idx === g.idx) continue;
              const d = og.isBi
                ? Math.min(
                    distPointToSeg(mx, my, og.sx, og.sy, og.midX, og.midY),
                    distPointToSeg(mx, my, og.midX, og.midY, og.ex, og.ey)
                  )
                : distPointToSeg(mx, my, og.sx, og.sy, og.ex, og.ey);
              if (d < hw + 3) {
                score += 650 + (hw + 3 - d) * 80;
              }
            }

            if (!best || score < best.score) {
              best = { mx, my, bw, bh, box, score };
            }
          }
          // Stop early if an on-edge position (off === 0) already found a clean zero-collision slot
          if (off === 0 && best && best.score < 350) break;
        }

        placedBoxes.push(best.box);
        const pillFill = g.isAct ? 'var(--svg-node-active)' : (g.isTree ? 'var(--svg-node-visited)' : 'var(--svg-node-bg)');
        const pillStroke = g.isAct ? 'var(--svg-stroke-amber)' : (g.isTree ? 'var(--svg-stroke-emerald)' : 'var(--svg-edge)');
        const pillSW = (g.isAct || g.isTree) ? 1.8 : 1.3;
        weightBadges.push({
          g,
          svg: `
            <g>
              <rect x="${(best.mx - best.bw / 2).toFixed(1)}" y="${(best.my - best.bh / 2).toFixed(1)}" width="${best.bw}" height="${best.bh}" rx="6" fill="${pillFill}" stroke="${pillStroke}" stroke-width="${pillSW}"/>
              <text x="${best.mx.toFixed(1)}" y="${best.my.toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">${esc(wStr)}</text>
            </g>`
        });
      }
      // Draw highlighted edge weight pills on top of normal edge pills
      weightBadges.sort((a, b) => (a.g.isAct ? 2 : (a.g.isTree ? 1 : 0)) - (b.g.isAct ? 2 : (b.g.isTree ? 1 : 0)));
    }

    // Layer 3: Vertices & crisp sub-labels on top of everything
    const edgeLinesSvg = edgeGeoms.map(g => g.svg).join('');
    const weightBadgesSvg = weightBadges.map(w => w.svg).join('');
    const nodeSvg = vertices.map(v => {
      const p = pos[v];
      const isAct = activeN.has(v);
      const isVis = visitedN.has(v);
      const stroke = isAct ? 'var(--svg-stroke-amber)' : (isVis ? 'var(--svg-stroke-emerald)' : 'var(--svg-stroke-cyan)');
      const fill = isAct ? 'var(--svg-node-active)' : (isVis ? 'var(--svg-node-visited)' : 'var(--svg-node-bg)');
      let sub = '';
      if (dist) sub = `d=${dist[v] === Infinity ? '∞' : dist[v]}`;
      else if (indeg) sub = `in=${indeg[v]}`;
      const subW = Math.max(30, sub.length * 6.8 + 8);
      return `
        <g>
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isAct ? 3 : 2.1}"/>
          <text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">${esc(v)}</text>
          ${sub ? `<rect x="${(p.x - subW / 2).toFixed(1)}" y="${(p.y + r + 3).toFixed(1)}" width="${subW.toFixed(1)}" height="14" rx="4" fill="var(--svg-bg, #0f172a)" fill-opacity="0.92"/><text x="${p.x.toFixed(1)}" y="${(p.y + r + 10).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-label-cyan)" font-size="10" font-weight="700" font-family="var(--font-mono)">${esc(sub)}</text>` : ''}
        </g>`;
    }).join('');

    container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Graph">${defs}${edgeLinesSvg}${weightBadgesSvg}${nodeSvg}</svg>`;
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

  function renderRecursionTreeSVG(container, res, opts = {}) {
    if (!container || !res || !res.nodes || !res.nodes.length) return;
    const activeNodeId = opts.activeNodeId !== undefined && opts.activeNodeId !== null ? Number(opts.activeNodeId) : null;
    const stackIds = new Set((opts.stackIds || []).map(Number));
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

    const eSvg = lines.map(l => `<line x1="${gx(l.from)}" y1="${gy(l.from) + 14}" x2="${gx(l.to)}" y2="${gy(l.to) - 14}" stroke="var(--svg-edge)" stroke-width="1.6"/>`).join('');
    const nSvg = placed.map(u => {
      const x = gx(u), y = gy(u);
      const isLeaf = u.children.length === 0;
      const isAct = activeNodeId !== null && u.id === activeNodeId;
      const isOnStack = !isAct && stackIds.has(u.id);
      const bw = Math.max(54, u.label.length * 7.2 + 12);
      const fill = isAct ? 'var(--svg-node-active)' : (isOnStack ? 'var(--svg-node-queued)' : (isLeaf ? 'var(--svg-node-visited)' : 'var(--svg-node-bg)'));
      const stroke = isAct ? 'var(--svg-stroke-amber)' : (isOnStack ? 'var(--svg-stroke-violet)' : (isLeaf ? 'var(--svg-stroke-emerald)' : 'var(--svg-stroke-cyan)'));
      const sw = isAct ? 2.8 : (isOnStack ? 2.2 : 1.8);
      return `
        <g>
          <rect x="${x - bw / 2}" y="${y - 13}" width="${bw}" height="26" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">${esc(u.label)}</text>
          ${u.ret !== null && u.ret !== undefined ? `<text x="${x}" y="${y + 24}" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">→${esc(u.ret)}</text>` : ''}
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
