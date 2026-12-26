/* ==========================================================================
   DSA Visual Studio — Crisp Theme-Aware SVG & HTML Visual Renderers
   Renders Binary/BST/AVL/Splay Trees (with BF, height, role tags, curved
   rotation arrows & Top-Down Split Forests), B-Trees / M-Way Trees (with
   true inter-key pointer ports, Overflow/Median Split & Underflow/Borrow/Merge
   annotations), Binary Heaps (compare/swap arcs + leaf divider), Graphs
   (queued/visited/rejected cycle edges/order badges), Sorting Bars (with
   pointer tags & active range), Hash Tables (probe order #0,#1..),
   Searching Strips (Jump blocks & Interpolation formula) & Recursion Trees!
   ========================================================================== */
(function (global) {
  'use strict';

  let svgUid = 0;
  function nextUid(prefix) { return `${prefix}${++svgUid}`; }

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function toneColors(tone) {
    switch (tone) {
      case 'rose':
      case 'danger':
        return { fill: 'var(--svg-node-danger)', stroke: 'var(--svg-stroke-rose)', label: 'var(--svg-label-rose)' };
      case 'amber':
      case 'warn':
      case 'active':
        return { fill: 'var(--svg-node-active)', stroke: 'var(--svg-stroke-amber)', label: 'var(--svg-label-amber)' };
      case 'emerald':
      case 'ok':
      case 'visited':
        return { fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)', label: 'var(--svg-label-emerald)' };
      case 'violet':
      case 'queued':
        return { fill: 'var(--svg-node-queued)', stroke: 'var(--svg-stroke-violet)', label: 'var(--svg-stroke-violet)' };
      default:
        return { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)', label: 'var(--svg-label-cyan)' };
    }
  }

  function estimateBannerWidth(banner) {
    if (!banner || !banner.text) return 0;
    return Math.min(760, Math.max(220, Math.ceil(String(banner.text).length * 6.8 + 38)));
  }

  function renderBannerSVG(W, banner) {
    if (!banner || !banner.text) return { svg: '', h: 0 };
    const tc = toneColors(banner.tone || 'cyan');
    const txt = String(banner.text);
    const bw = Math.min(W - 14, Math.max(200, Math.ceil(txt.length * 6.5 + 30)));
    const bx = (W - bw) / 2;
    const svg = `
      <g>
        <rect x="${bx.toFixed(1)}" y="6" width="${bw.toFixed(1)}" height="23" rx="11.5" fill="${tc.fill}" stroke="${tc.stroke}" stroke-width="1.5"/>
        <text x="${(W / 2).toFixed(1)}" y="17.8" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">${esc(txt)}</text>
      </g>`;
    return { svg, h: 33 };
  }

  /* ==================== 1. BINARY / BST / AVL / SPLAY TREE SVG ==================== */

  function renderSingleTreeGroup(root, opts, uid, offsetX, offsetY) {
    const highlightSet = new Set((opts.highlight || []).map(String));
    const activeSet = new Set((opts.active || []).map(String));
    const queuedSet = new Set((opts.queued || []).map(String));
    const visitedSet = new Set((opts.visited || []).map(String));
    const prunedSet = new Set((opts.pruned || []).map(String));
    const dangerSet = new Set((opts.danger || []).map(String));
    const orderMap = opts.orderMap || null;
    const nodeTags = opts.nodeTags || {};
    const edgeHighlights = opts.edgeHighlights || [];
    const rotArc = opts.rotArc || null;
    const showBF = !!opts.showBF;
    const showHeight = opts.showHeight !== undefined ? !!opts.showHeight : showBF;

    const nodes = [];
    const edges = [];
    const nodeByKey = {};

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
      if (nodeByKey[String(u.key)] === undefined) nodeByKey[String(u.key)] = item;
      if (leftPos) edges.push({ from: item, to: leftPos, side: 'L' });
      if (rightPos) edges.push({ from: item, to: rightPos, side: 'R' });
      return item;
    }
    layout(root, 0);

    const hasTags = Object.keys(nodeTags).length > 0;
    const dense = xCounter > 14;
    const minStepX = (showBF || hasTags) ? (dense ? 50 : 62) : (dense ? 38 : 44);
    const maxStepX = (showBF || hasTags) ? 78 : 62;
    const stepX = Math.max(minStepX, Math.min(maxStepX, Math.floor(680 / Math.max(1, xCounter))));
    const stepY = (showHeight || hasTags || rotArc) ? 88 : 68;
    const padX = (showBF || hasTags) ? 56 : 40;
    const padTop = rotArc ? 64 : (hasTags ? 50 : 34);
    const padBot = showHeight ? 40 : 30;
    const W = Math.max(320, xCounter * stepX + padX * 2);
    const H = Math.max(175, maxDepth * stepY + padTop + padBot);
    const r = xCounter > 16 ? 16 : 19;
    const rotPivotKey = (rotArc && rotArc.pivot !== undefined && rotArc.pivot !== null) ? String(rotArc.pivot) : null;

    const cx = (it) => offsetX + padX + it.xIdx * stepX + stepX / 2;
    const cy = (it) => offsetY + padTop + it.depth * stepY;

    // Index highlighted edges by "from->to"
    const hlEdgeMap = {};
    edgeHighlights.forEach(eh => {
      if (!eh) return;
      hlEdgeMap[`${eh.from}->${eh.to}`] = eh;
    });

    // Level guide lines
    let levelGuides = '';
    if (!opts.hideLevelGuides) {
      for (let d = 0; d <= maxDepth; d++) {
        const y = offsetY + padTop + d * stepY;
        levelGuides += `<line x1="${offsetX + 6}" y1="${y}" x2="${offsetX + W - 6}" y2="${y}" stroke="var(--svg-edge)" stroke-dasharray="3 4" stroke-opacity="0.35"/>`;
        levelGuides += `<text x="${offsetX + 9}" y="${y - 4}" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">L${d}</text>`;
      }
    }

    // Edges + edge highlight labels
    const edgeParts = [];
    const edgeLabels = [];
    edges.forEach(e => {
      const x1 = cx(e.from), y1 = cy(e.from), x2 = cx(e.to), y2 = cy(e.to);
      const kFrom = String(e.from.node.key), kTo = String(e.to.node.key);
      const isPrunedEdge = prunedSet.has(kFrom) || prunedSet.has(kTo);
      const eh = hlEdgeMap[`${kFrom}->${kTo}`];
      const tc = eh ? toneColors(eh.tone || 'amber') : null;
      const stroke = tc ? tc.stroke : 'var(--svg-edge)';
      const sw = eh ? 3.1 : 1.9;
      const dash = eh && eh.dashed ? 'stroke-dasharray="5 3"' : (isPrunedEdge ? 'stroke-dasharray="4 4" opacity="0.25"' : '');
      edgeParts.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>`);
      if (eh && eh.label) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const lbl = String(eh.label);
        const lw = Math.max(18, lbl.length * 6.2 + 8);
        edgeLabels.push(`
          <g>
            <rect x="${(mx - lw / 2).toFixed(1)}" y="${(my - 8).toFixed(1)}" width="${lw.toFixed(1)}" height="15" rx="4" fill="${tc.fill}" stroke="${tc.stroke}" stroke-width="1.2"/>
            <text x="${mx.toFixed(1)}" y="${(my - 0.2).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="8.8" font-weight="800" font-family="var(--font-mono)">${esc(lbl)}</text>
          </g>`);
      }
    });

    // Nodes
    const nodeSvg = nodes.map(it => {
      const x = cx(it), y = cy(it);
      const keyStr = String(it.node.key);
      const isDanger = dangerSet.has(keyStr);
      const isAct = activeSet.has(keyStr);
      const isQ = queuedSet.has(keyStr);
      const isVis = visitedSet.has(keyStr);
      const isPruned = prunedSet.has(keyStr);
      const isHL = highlightSet.has(keyStr);
      const bf = it.node.bf ?? 0;
      const hVal = it.node.height ?? 1;
      const isUnbal = showBF && Math.abs(bf) > 1;

      let fill = 'var(--svg-node-bg)';
      let stroke = 'var(--svg-stroke-cyan)';
      let sw = 2;
      if (isUnbal || isDanger) { fill = 'var(--svg-node-danger)'; stroke = 'var(--svg-stroke-rose)'; sw = 2.9; }
      else if (isAct) { fill = 'var(--svg-node-active)'; stroke = 'var(--svg-stroke-amber)'; sw = 3.0; }
      else if (isQ) { fill = 'var(--svg-node-queued)'; stroke = 'var(--svg-stroke-violet)'; sw = 2.5; }
      else if (isVis || isHL) { fill = 'var(--svg-node-visited)'; stroke = 'var(--svg-stroke-emerald)'; sw = 2.5; }

      // Crisp pill BF badge positioned cleanly at right-middle (zero conflict with top rotation arc or role pill!)
      let bfBadge = '';
      if (showBF) {
        const bfStr = bf > 0 ? `+${bf}` : String(bf);
        const bfTone = Math.abs(bf) > 1 ? 'rose' : (bf === 0 ? 'emerald' : 'amber');
        const btc = toneColors(bfTone);
        const bw = bfStr.length >= 2 ? 23 : 17;
        const bx = x + r + 3;
        const by = y - 7;
        bfBadge = `
          <g>
            <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw}" height="14" rx="4" fill="${btc.fill}" stroke="${btc.stroke}" stroke-width="1.2"/>
            <text x="${(bx + bw / 2).toFixed(1)}" y="${(by + 7.2).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="8.8" font-weight="800" font-family="var(--font-mono)">${bfStr}</text>
          </g>`;
      }

      // Subtle height pill below circle (only when showHeight is enabled)
      const hBadge = showHeight
        ? `<g><rect x="${(x - 13).toFixed(1)}" y="${(y + r + 2).toFixed(1)}" width="26" height="12.5" rx="3.5" fill="var(--svg-bg, #0f172a)" fill-opacity="0.88"/><text x="${x.toFixed(1)}" y="${(y + r + 8.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-label-muted)" font-size="8.5" font-weight="700" font-family="var(--font-mono)">h=${hVal}</text></g>`
        : '';

      // Order badge (#1, #2...)
      const ordTag = (orderMap && orderMap[keyStr] !== undefined)
        ? `<g><rect x="${(x + r - 8).toFixed(1)}" y="${(y - r - 8).toFixed(1)}" width="21" height="14" rx="4" fill="var(--svg-badge-bg)"/><text x="${(x + r + 2.5).toFixed(1)}" y="${(y - r - 0.8).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-badge-text)" font-size="9" font-weight="800" font-family="var(--font-mono)">#${orderMap[keyStr]}</text></g>`
        : '';

      // Role tag cleanly above node (elevated extra when this node has a curved rotation arc underneath!)
      let roleTagSvg = '';
      const rawTag = nodeTags[keyStr];
      if (rawTag) {
        const tObj = typeof rawTag === 'object' ? rawTag : { text: String(rawTag), tone: 'amber' };
        const rtc = toneColors(tObj.tone || 'amber');
        const tTxt = String(tObj.text || '');
        const tw = Math.max(24, tTxt.length * 6.2 + 10);
        const isRotPivot = rotPivotKey !== null && keyStr === rotPivotKey;
        const ty = isRotPivot ? (y - r - 31) : (y - r - 21);
        roleTagSvg = `
          <g>
            <rect x="${(x - tw / 2).toFixed(1)}" y="${ty.toFixed(1)}" width="${tw.toFixed(1)}" height="15" rx="4" fill="${rtc.fill}" stroke="${rtc.stroke}" stroke-width="1.3"/>
            <text x="${x.toFixed(1)}" y="${(ty + 7.6).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="8.8" font-weight="800" font-family="var(--font-mono)">${esc(tTxt)}</text>
          </g>`;
      }

      return `
        <g ${isPruned ? 'opacity="0.28"' : ''}>
          ${(isAct || isUnbal || isDanger) ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 4.5}" fill="none" stroke="${(isUnbal || isDanger) ? 'var(--svg-stroke-rose)' : 'var(--svg-stroke-amber)'}" stroke-width="1.7" stroke-dasharray="3.5 2.5" opacity="0.92"/>` : ''}
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${isPruned ? 'stroke-dasharray="3 3"' : ''}/>
          <text x="${x.toFixed(1)}" y="${(y + 0.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="${keyStr.length > 3 ? 10.5 : 12.5}" font-weight="800" font-family="var(--font-mono)">${esc(keyStr)}</text>
          ${bfBadge}
          ${hBadge}
          ${ordTag}
          ${roleTagSvg}
        </g>`;
    }).join('');

    // Curved rotation arrow neatly hugging the upper crown of pivot node (clears both role pill above & BF pill on right!)
    let rotSvg = '';
    if (rotArc && rotArc.pivot !== undefined && rotArc.pivot !== null) {
      const pivItem = nodeByKey[String(rotArc.pivot)];
      if (pivItem) {
        const px = cx(pivItem), py = cy(pivItem);
        const dir = rotArc.dir === 'right' ? 'right' : 'left';
        const rtc = toneColors(rotArc.tone || 'amber');
        const arcR = r + 8;
        // Span -150deg to -30deg along upper halo so endpoints end cleanly at py - arcR*0.5 (above BF pill!) and peak sits at py - arcR (below role pill!)
        const dxArc = arcR * 0.866;
        const dyArc = arcR * 0.5;
        const dPath = dir === 'right'
          ? `M ${(px - dxArc).toFixed(1)} ${(py - dyArc).toFixed(1)} A ${arcR} ${arcR} 0 0 1 ${(px + dxArc).toFixed(1)} ${(py - dyArc).toFixed(1)}`
          : `M ${(px + dxArc).toFixed(1)} ${(py - dyArc).toFixed(1)} A ${arcR} ${arcR} 0 0 0 ${(px - dxArc).toFixed(1)} ${(py - dyArc).toFixed(1)}`;
        const mkId = `${uid}-rot`;
        rotSvg = `
          <defs>
            <marker id="${mkId}" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="${rtc.stroke}"/>
            </marker>
          </defs>
          <path d="${dPath}" fill="none" stroke="${rtc.stroke}" stroke-width="2.5" marker-end="url(#${mkId})"/>`;
      }
    }

    return { W, H, svg: `${levelGuides}${edgeParts.join('')}${nodeSvg}${edgeLabels.join('')}${rotSvg}` };
  }

  function renderBinaryTreeSVG(container, root, opts = {}) {
    if (!container) return;
    const uid = nextUid('bt');

    // Optional Dual-Tree Forest mode (e.g., Splay Top-Down Delete Split L | R!)
    if (Array.isArray(opts.forest) && opts.forest.length) {
      const bannerText = opts.banner || (opts.rotArc && opts.rotArc.label ? { text: opts.rotArc.label, tone: opts.rotArc.tone || 'amber' } : null);
      const topPad = bannerText ? 34 : 8;
      const subOpts = { ...opts, forest: null, banner: null, hideLevelGuides: true };
      const panels = opts.forest.map(f => {
        if (!f.root) {
          return { W: 160, H: 140, empty: true, label: f.label || 'NULL', tone: f.tone || 'cyan' };
        }
        const g = renderSingleTreeGroup(f.root, { ...subOpts, ...(f.opts || {}) }, nextUid('btf'), 0, 0);
        return { ...g, empty: false, root: f.root, label: f.label || '', tone: f.tone || 'cyan', fOpts: f.opts || {} };
      });
      const gap = 36;
      const totalW = Math.max(420, panels.reduce((s, p) => s + p.W, 0) + gap * (panels.length - 1) + 24);
      const bodyH = Math.max(...panels.map(p => p.H)) + 28;
      const totalH = topPad + bodyH + 12;
      const bRes = renderBannerSVG(totalW, bannerText);

      let curX = 12;
      const renderedPanels = panels.map((p, idx) => {
        const tc = toneColors(p.tone);
        const boxY = topPad + 4;
        const inner = p.empty
          ? `<text x="${(curX + p.W / 2).toFixed(1)}" y="${(boxY + bodyH / 2).toFixed(1)}" text-anchor="middle" fill="var(--svg-label-muted)" font-size="12" font-family="var(--font-mono)">NULL (Rỗng)</text>`
          : renderSingleTreeGroup(p.root, { ...subOpts, ...p.fOpts }, nextUid('btf'), curX, boxY + 20).svg;
        const lblW = Math.max(90, p.label.length * 6.5 + 16);
        const panelSvg = `
          <rect x="${curX.toFixed(1)}" y="${boxY}" width="${p.W}" height="${bodyH - 8}" rx="10" fill="none" stroke="${tc.stroke}" stroke-width="1.4" stroke-dasharray="5 3" opacity="0.85"/>
          <rect x="${(curX + (p.W - lblW) / 2).toFixed(1)}" y="${boxY - 9}" width="${lblW}" height="18" rx="5" fill="${tc.fill}" stroke="${tc.stroke}" stroke-width="1.2"/>
          <text x="${(curX + p.W / 2).toFixed(1)}" y="${boxY}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">${esc(p.label)}</text>
          ${inner}`;
        const sepX = curX + p.W + gap / 2;
        const sepSvg = idx < panels.length - 1
          ? `<line x1="${sepX}" y1="${boxY + 12}" x2="${sepX}" y2="${boxY + bodyH - 18}" stroke="var(--svg-stroke-rose)" stroke-width="1.8" stroke-dasharray="4 4"/>
             <rect x="${sepX - 14}" y="${boxY + bodyH / 2 - 11}" width="28" height="20" rx="6" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.3"/>
             <text x="${sepX}" y="${boxY + bodyH / 2 - 1}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="11" font-weight="800">✂</text>`
          : '';
        curX += p.W + gap;
        return panelSvg + sepSvg;
      }).join('');

      container.innerHTML = `<svg viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="Splay Split Forest">${bRes.svg}${renderedPanels}</svg>`;
      return;
    }

    if (!root) {
      container.innerHTML = '<div class="text-muted" style="padding:28px;text-align:center">Cây rỗng (NULL)</div>';
      return;
    }

    const bannerObj = opts.banner || (opts.rotArc && opts.rotArc.label ? { text: opts.rotArc.label, tone: opts.rotArc.tone || 'amber' } : null);
    const topOff = bannerObj ? 30 : 0;
    const g = renderSingleTreeGroup(root, opts, uid, 0, topOff);
    const W = Math.max(380, g.W, estimateBannerWidth(bannerObj));
    const H = g.H + topOff;
    const bRes = renderBannerSVG(W, bannerObj);
    const shiftX = W > g.W ? (W - g.W) / 2 : 0;
    const content = shiftX > 0 ? `<g transform="translate(${shiftX.toFixed(1)}, 0)">${g.svg}</g>` : g.svg;

    container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Binary Tree">${bRes.svg}${content}</svg>`;
  }

  /* ==================== 2. B-TREE / M-WAY TREE MULTI-KEY SVG ==================== */

  function renderBTreeSVG(container, root, opts = {}) {
    if (!container) return;
    if (!root) {
      container.innerHTML = '<div class="text-muted" style="padding:28px;text-align:center">B-Tree rỗng</div>';
      return;
    }
    const uid = nextUid('btr');
    const highlightSet = new Set((opts.highlight || []).map(String));
    const activeSet = new Set((opts.activeKeys || []).map(String));
    const dangerSet = new Set((opts.dangerKeys || []).map(String));
    const bannerObj = opts.banner || null;

    const cellW = 36, padSide = 7, boxH = 32, gapX = 20, gapY = 76;

    function measure(node) {
      const kCount = Math.max(1, node.keys.length);
      const ownW = Math.max(cellW + padSide * 2, kCount * cellW + padSide * 2);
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

    const topOff = bannerObj ? 36 : 12;
    const padTop = topOff + 24;
    const boxes = [];
    const lines = [];
    let maxLvl = 0;

    function childAnchorX(node, boxX, boxW, idx, numCh) {
      const k = node.keys.length;
      if (k === 0 || numCh <= 1) return boxX + boxW / 2;
      if (numCh === k + 1) {
        if (idx === 0) return boxX + padSide;
        if (idx === k) return boxX + boxW - padSide;
        return boxX + padSide + idx * cellW;
      }
      return boxX + padSide + ((boxW - padSide * 2) * idx) / Math.max(1, numCh - 1);
    }

    function place(node, leftX, lvl) {
      if (lvl > maxLvl) maxLvl = lvl;
      const x = leftX + (node._subW - node._w) / 2;
      const y = padTop + lvl * gapY;
      boxes.push({ node, x, y, w: node._w, lvl });
      if (!node.leaf && node.children.length) {
        let curX = leftX;
        const totalChildW = node.children.reduce((s, c) => s + c._subW, 0) + (node.children.length - 1) * gapX;
        if (totalChildW < node._subW) curX += (node._subW - totalChildW) / 2;
        const nCh = node.children.length;
        node.children.forEach((ch, idx) => {
          const ax = childAnchorX(node, x, node._w, idx, nCh);
          const childCenterX = curX + ch._subW / 2;
          const isPath = !!(node._inPath && ch._inPath);
          const isSplitEdge = !!(ch._state === 'split-left' || ch._state === 'split-right' || ch._state === 'merged' || ch._state === 'underflow' || ch._state === 'overflow');
          lines.push({
            x1: ax, y1: y + boxH,
            x2: childCenterX, y2: y + gapY,
            isPath,
            tone: ch._state === 'overflow' || ch._state === 'underflow' ? 'rose' : (isSplitEdge ? 'emerald' : (isPath ? 'amber' : ''))
          });
          place(ch, curX, lvl + 1);
          curX += ch._subW + gapX;
        });
      }
    }
    const leftMargin = 32;
    place(root, leftMargin, 0);

    const W = Math.max(440, totalW + leftMargin * 2, estimateBannerWidth(bannerObj));
    const H = Math.max(175, padTop + maxLvl * gapY + boxH + 34);
    const bRes = renderBannerSVG(W, bannerObj);
    const bShiftX = W > (totalW + leftMargin * 2) ? (W - (totalW + leftMargin * 2)) / 2 : 0;

    // Level guides (proves all leaves are on the exact same level!)
    let levelGuides = '';
    for (let lv = 0; lv <= maxLvl; lv++) {
      const ly = padTop + lv * gapY + boxH / 2;
      levelGuides += `<line x1="6" y1="${ly}" x2="${W - 6}" y2="${ly}" stroke="var(--svg-edge)" stroke-dasharray="3 4" stroke-opacity="0.32"/>`;
      levelGuides += `<text x="8" y="${ly - 5}" fill="var(--svg-label-muted)" font-size="9.2" font-family="var(--font-mono)">L${lv}</text>`;
    }

    const defs = `
      <defs>
        <marker id="${uid}-up" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-amber)"/>
        </marker>
      </defs>`;

    const edgeSvg = lines.map(l => {
      const tc = l.tone ? toneColors(l.tone) : null;
      const stroke = tc ? tc.stroke : 'var(--svg-edge)';
      const sw = tc ? 2.6 : 1.7;
      return `
        <line x1="${l.x1.toFixed(1)}" y1="${l.y1.toFixed(1)}" x2="${l.x2.toFixed(1)}" y2="${l.y2.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}"/>
        <circle cx="${l.x1.toFixed(1)}" cy="${l.y1.toFixed(1)}" r="2.7" fill="${stroke}"/>`;
    }).join('');

    const boxSvg = boxes.map(b => {
      const st = b.node._state || '';
      const isOver = st === 'overflow';
      const isUnder = st === 'underflow';
      const isSplit = st === 'split-left' || st === 'split-right' || st === 'merged' || st === 'new-root';
      const isBridge = st === 'parent-bridge' || st === 'donor' || st === 'replaced';
      const hasAct = b.node.keys.some(k => activeSet.has(String(k)));
      const hasHL = b.node.keys.some(k => highlightSet.has(String(k)));

      let stroke = 'var(--svg-stroke-cyan)';
      let bg = 'var(--svg-node-bg)';
      let sw = 1.9;
      let dash = '';
      if (isOver || isUnder) {
        stroke = 'var(--svg-stroke-rose)'; bg = 'var(--svg-node-danger)'; sw = 2.6; dash = 'stroke-dasharray="5 2.5"';
      } else if (isBridge || hasAct) {
        stroke = 'var(--svg-stroke-amber)'; bg = 'var(--svg-node-bg)'; sw = 2.4;
      } else if (isSplit || hasHL) {
        stroke = 'var(--svg-stroke-emerald)'; bg = 'var(--svg-node-visited)'; sw = 2.3;
      } else if (b.node._inPath) {
        stroke = 'var(--svg-stroke-amber)'; sw = 2.2;
      }

      const hlIdxSet = new Set(b.node._hlKeyIdx || []);
      const medIdx = typeof b.node._medianIdx === 'number' ? b.node._medianIdx : -1;

      let cells = '';
      if (b.node.keys.length === 0) {
        cells = `<text x="${(b.x + b.w / 2).toFixed(1)}" y="${(b.y + boxH / 2 + 0.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">∅</text>`;
      } else {
        cells = b.node.keys.map((k, idx) => {
          const cx = b.x + padSide + idx * cellW;
          const kStr = String(k);
          const isMed = isOver && idx === medIdx;
          const isDangerK = dangerSet.has(kStr);
          const isActK = activeSet.has(kStr) || (hlIdxSet.has(idx) && b.node._hlTone === 'amber');
          const isOkK = highlightSet.has(kStr) || (hlIdxSet.has(idx) && b.node._hlTone === 'emerald');

          let cellBg = '';
          if (isMed) {
            cellBg = `<rect x="${cx + 1}" y="${b.y + 2}" width="${cellW - 2}" height="${boxH - 4}" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>`;
          } else if (isDangerK || (hlIdxSet.has(idx) && b.node._hlTone === 'rose')) {
            cellBg = `<rect x="${cx + 1}" y="${b.y + 2}" width="${cellW - 2}" height="${boxH - 4}" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.5"/>`;
          } else if (isActK) {
            cellBg = `<rect x="${cx + 1}" y="${b.y + 2}" width="${cellW - 2}" height="${boxH - 4}" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.5"/>`;
          } else if (isOkK && !isSplit) {
            cellBg = `<rect x="${cx + 1}" y="${b.y + 2}" width="${cellW - 2}" height="${boxH - 4}" rx="4" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>`;
          }

          const divLine = idx > 0
            ? `<line x1="${cx}" y1="${b.y + 1}" x2="${cx}" y2="${b.y + boxH - 1}" stroke="${(isOver && (idx === medIdx || idx === medIdx + 1)) ? 'var(--svg-stroke-amber)' : 'var(--svg-edge)'}" stroke-width="${(isOver && (idx === medIdx || idx === medIdx + 1)) ? 1.8 : 1}" ${(isOver && (idx === medIdx || idx === medIdx + 1)) ? 'stroke-dasharray="3 2"' : ''}/>`
            : '';

          // Upward arrow above median key when overflowing!
          const medArrow = isMed
            ? `<line x1="${(cx + cellW / 2).toFixed(1)}" y1="${b.y - 1}" x2="${(cx + cellW / 2).toFixed(1)}" y2="${b.y - 15}" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#${uid}-up)"/>`
            : '';

          return `
            ${cellBg}
            ${divLine}
            <text x="${(cx + cellW / 2).toFixed(1)}" y="${(b.y + boxH / 2 + 0.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="${kStr.length > 3 ? 10.5 : 12}" font-weight="800" font-family="var(--font-mono)">${esc(kStr)}</text>
            ${medArrow}`;
        }).join('');
      }

      // Optional node status pill above box (or below if overflow median arrow occupies above)
      let tagSvg = '';
      if (b.node._tag) {
        const tagTone = isOver || isUnder ? 'rose' : (isBridge ? 'amber' : (isSplit ? 'emerald' : 'cyan'));
        const ttc = toneColors(tagTone);
        const tTxt = String(b.node._tag);
        const tw = Math.max(46, tTxt.length * 5.9 + 12);
        const ty = isOver ? (b.y + boxH + 4) : (b.y - 18);
        tagSvg = `
          <g>
            <rect x="${(b.x + b.w / 2 - tw / 2).toFixed(1)}" y="${ty.toFixed(1)}" width="${tw.toFixed(1)}" height="15" rx="4" fill="${ttc.fill}" stroke="${ttc.stroke}" stroke-width="1.2"/>
            <text x="${(b.x + b.w / 2).toFixed(1)}" y="${(ty + 7.6).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="8.6" font-weight="800" font-family="var(--font-mono)">${esc(tTxt)}</text>
          </g>`;
      }

      return `
        <g>
          ${(isOver || isUnder) ? `<rect x="${b.x - 3.5}" y="${b.y - 3.5}" width="${b.w + 7}" height="${boxH + 7}" rx="8" fill="none" stroke="var(--svg-stroke-rose)" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.85"/>` : ''}
          <rect x="${b.x.toFixed(1)}" y="${b.y.toFixed(1)}" width="${b.w}" height="${boxH}" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>
          ${cells}
          ${tagSvg}
        </g>`;
    }).join('');

    const treeLayer = bShiftX > 0 ? `<g transform="translate(${bShiftX.toFixed(1)}, 0)">${edgeSvg}${boxSvg}</g>` : `${edgeSvg}${boxSvg}`;
    container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="B-Tree">${defs}${bRes.svg}${levelGuides}${treeLayer}</svg>`;
  }

  /* ==================== 3. BINARY HEAP TREE SVG + ARRAY STRIP ==================== */

  function renderHeapVisual(svgContainer, stripContainer, stepObj) {
    const arr = stepObj ? stepObj.arr : [];
    const activeSet = new Set(stepObj ? (stepObj.active || []) : []);
    const compareSet = new Set(stepObj ? (stepObj.compare || []) : []);
    const swapSet = new Set(stepObj ? (stepObj.swap || []) : []);
    const doneSet = new Set(stepObj ? (stepObj.done || []) : []);
    const firstLeaf = Math.floor(arr.length / 2);

    if (svgContainer) {
      if (!arr.length) {
        svgContainer.innerHTML = '<div class="text-muted" style="padding:26px;text-align:center">Heap rỗng</div>';
      } else {
        const n = arr.length;
        const maxLvl = Math.floor(Math.log2(n));
        const bannerObj = stepObj && stepObj.banner ? stepObj.banner : null;
        const W = Math.max(440, Math.min(780, Math.pow(2, maxLvl) * 60 + 56), estimateBannerWidth(bannerObj));
        const stepY = 74;
        const topOff = bannerObj ? 28 : 0;
        const H = topOff + (maxLvl + 1) * stepY + 40;
        const r = n > 15 ? 15 : 19;

        const pos = [];
        for (let i = 0; i < n; i++) {
          const lvl = Math.floor(Math.log2(i + 1));
          const lvlStart = Math.pow(2, lvl) - 1;
          const idxInLvl = i - lvlStart;
          const slots = Math.pow(2, lvl);
          const x = ((idxInLvl + 0.5) / slots) * (W - 36) + 18;
          const y = topOff + 34 + lvl * stepY;
          pos.push({ x, y });
        }

        const bRes = renderBannerSVG(W, bannerObj);
        let edgeSvg = '';
        let badgeSvg = '';
        for (let i = 1; i < n; i++) {
          const p = Math.floor((i - 1) / 2);
          const isSw = swapSet.has(i) && swapSet.has(p);
          const isCmp = !isSw && compareSet.has(i) && compareSet.has(p);
          const stroke = isSw ? 'var(--svg-stroke-rose)' : (isCmp ? 'var(--svg-stroke-amber)' : 'var(--svg-edge)');
          const sw = isSw ? 3.2 : (isCmp ? 2.6 : 1.7);
          const dash = isCmp ? 'stroke-dasharray="4 3"' : '';
          edgeSvg += `<line x1="${pos[p].x.toFixed(1)}" y1="${pos[p].y.toFixed(1)}" x2="${pos[i].x.toFixed(1)}" y2="${pos[i].y.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>`;
          if (isSw) {
            const mx = pos[p].x + (pos[i].x - pos[p].x) * 0.38;
            const my = pos[p].y + (pos[i].y - pos[p].y) * 0.38;
            badgeSvg += `
              <g>
                <rect x="${(mx - 10).toFixed(1)}" y="${(my - 7.5).toFixed(1)}" width="20" height="15" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.3"/>
                <text x="${mx.toFixed(1)}" y="${(my + 0.3).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="9.5" font-weight="900">⇅</text>
              </g>`;
          }
        }

        const nodeSvg = arr.map((val, i) => {
          const isSw = swapSet.has(i);
          const isCmp = compareSet.has(i);
          const isAc = activeSet.has(i);
          const isDn = doneSet.has(i);
          let stroke = i >= firstLeaf ? 'var(--svg-edge)' : 'var(--svg-stroke-cyan)';
          let fill = 'var(--svg-node-bg)';
          let sw = 1.9;
          if (isSw) { stroke = 'var(--svg-stroke-rose)'; fill = 'var(--svg-node-danger)'; sw = 2.9; }
          else if (isCmp) { stroke = 'var(--svg-stroke-amber)'; fill = 'var(--svg-node-active)'; sw = 2.7; }
          else if (isAc) { stroke = 'var(--svg-stroke-amber)'; fill = 'var(--svg-node-active)'; sw = 2.7; }
          else if (isDn) { stroke = 'var(--svg-stroke-emerald)'; fill = 'var(--svg-node-visited)'; sw = 2.2; }
          return `
            <g>
              ${(isSw || isAc) ? `<circle cx="${pos[i].x.toFixed(1)}" cy="${pos[i].y.toFixed(1)}" r="${r + 4}" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-dasharray="3 2"/>` : ''}
              <circle cx="${pos[i].x.toFixed(1)}" cy="${pos[i].y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
              <text x="${pos[i].x.toFixed(1)}" y="${(pos[i].y + 0.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">${esc(val)}</text>
              <text x="${pos[i].x.toFixed(1)}" y="${(pos[i].y - r - 4).toFixed(1)}" text-anchor="middle" fill="${i < firstLeaf ? 'var(--svg-label-cyan)' : 'var(--svg-label-muted)'}" font-size="9.5" font-weight="700" font-family="var(--font-mono)">[${i}]</text>
            </g>`;
        }).join('');

        svgContainer.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Binary Heap">${bRes.svg}${edgeSvg}${nodeSvg}${badgeSvg}</svg>`;
      }
    }

    if (stripContainer) {
      stripContainer.innerHTML = `
        <div class="text-sm fw-700 mb-2">Biểu diễn Mảng 0-indexed (nút nội <code>[0..${Math.max(0, firstLeaf - 1)}]</code> · lá <code>[${firstLeaf}..${Math.max(0, arr.length - 1)}]</code> · cha <code>⌊(i-1)/2⌋</code>, con <code>2i+1, 2i+2</code>):</div>
        <div class="arr-strip">
          ${arr.map((v, i) => {
            const cls = swapSet.has(i) ? 'hl-swap' : (compareSet.has(i) ? 'hl-warn' : (activeSet.has(i) ? 'hl-active' : (doneSet.has(i) ? 'hl-ok' : '')));
            const tag = swapSet.has(i) ? 'SWAP' : (compareSet.has(i) ? 'SO' : (i === firstLeaf && arr.length >= 2 ? 'LÁ →' : ''));
            const divHtml = (i === firstLeaf && arr.length >= 2) ? '<span class="arr-leaf-divider" title="Ranh giới giữa nút nội và nút lá ⌊n/2⌋">│</span>' : '';
            return `${divHtml}<div class="arr-cell ${cls}"><span class="arr-cell-idx">[${i}]</span><span class="arr-cell-val">${esc(v)}</span>${tag ? `<span class="arr-cell-tag">${tag}</span>` : ''}</div>`;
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
    const uid = nextUid('gr');
    const n = vertices.length;
    const W = 600, H = 378;
    const cx = W / 2, cy = H / 2 + 4;
    const rx = Math.min(236, 128 + n * 15);
    const ry = Math.min(138, 86 + n * 7);
    const pos = {};
    vertices.forEach((v, i) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pos[v] = { x: cx + rx * Math.cos(ang), y: cy + ry * Math.sin(ang) };
    });

    const activeN = new Set(stepObj.activeNodes || []);
    const queuedN = new Set(stepObj.queuedNodes || []);
    const visitedN = new Set(stepObj.visitedNodes || []);
    const activeE = new Set(stepObj.activeEdges || []);
    const relaxedE = new Set(stepObj.relaxedEdges || []);
    const rejectedE = new Set(stepObj.rejectedEdges || []);
    const treeE = new Set(stepObj.treeEdges || []);
    const dist = stepObj.dist || null;
    const indeg = stepObj.indeg || null;
    const orderMap = stepObj.orderMap || null;
    const edgeKey = (u, v) => (directed ? `${u}->${v}` : [u, v].sort().join('--'));
    const hasWeights = edges.some(e => e.w !== 1);
    const hasSubLabels = !!(dist || indeg);

    const defs = directed ? `
      <defs>
        <marker id="${uid}-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-edge)"/>
        </marker>
        <marker id="${uid}-arr-hl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-emerald)"/>
        </marker>
        <marker id="${uid}-arr-act" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-amber)"/>
        </marker>
        <marker id="${uid}-arr-cy" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-cyan)"/>
        </marker>
        <marker id="${uid}-arr-rej" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-rose)"/>
        </marker>
      </defs>` : '';

    const dirEdgeSet = new Set(directed ? edges.map(e => `${e.u}->${e.v}`) : []);
    const r = 19;

    const edgeGeoms = [];
    edges.forEach((e, idx) => {
      const p1 = pos[e.u], p2 = pos[e.v];
      if (!p1 || !p2 || e.u === e.v) return;
      const k = edgeKey(e.u, e.v);
      const isRej = rejectedE.has(k);
      const isAct = activeE.has(k);
      const isRel = relaxedE.has(k);
      const isTree = treeE.has(k);
      const dx = p2.x - p1.x, dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      const isBi = directed && dirEdgeSet.has(`${e.v}->${e.u}`);
      const curveOffset = isBi ? 20 : 0;

      const midX = (p1.x + p2.x) / 2 + nx * curveOffset;
      const midY = (p1.y + p2.y) / 2 + ny * curveOffset;

      const sdx = midX - p1.x, sdy = midY - p1.y;
      const slen = Math.hypot(sdx, sdy) || 1;
      const sx = p1.x + (sdx / slen) * r;
      const sy = p1.y + (sdy / slen) * r;

      const edx = p2.x - midX, edy = p2.y - midY;
      const elen = Math.hypot(edx, edy) || 1;
      const endPad = r + (directed ? 5 : 0);
      const ex = p2.x - (edx / elen) * endPad;
      const ey = p2.y - (edy / elen) * endPad;

      let stroke = 'var(--svg-edge)';
      let sw = 1.6;
      let dash = '';
      let mkSuffix = 'arr';
      if (isRej) { stroke = 'var(--svg-stroke-rose)'; sw = 3.0; dash = 'stroke-dasharray="6 4"'; mkSuffix = 'arr-rej'; }
      else if (isAct) { stroke = 'var(--svg-stroke-amber)'; sw = 3.2; mkSuffix = 'arr-act'; }
      else if (isRel) { stroke = 'var(--svg-stroke-cyan)'; sw = 2.8; dash = 'stroke-dasharray="5 3"'; mkSuffix = 'arr-cy'; }
      else if (isTree) { stroke = 'var(--svg-stroke-emerald)'; sw = 2.7; mkSuffix = 'arr-hl'; }
      const marker = directed ? `marker-end="url(#${uid}-${mkSuffix})"` : '';

      const pointAt = (t) => {
        const omt = 1 - t;
        return {
          x: omt * omt * sx + 2 * omt * t * midX + t * t * ex,
          y: omt * omt * sy + 2 * omt * t * midY + t * t * ey
        };
      };

      edgeGeoms.push({
        idx, e, isRej, isAct, isRel, isTree, isBi, curveOffset,
        sx, sy, ex, ey, midX, midY, nx, ny, len,
        stroke, sw, dash, marker, pointAt,
        svg: isBi
          ? `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${sw}" ${dash} ${marker}/>`
          : `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" ${dash} ${marker}/>`
      });
    });

    const nodeBoxes = vertices.map(v => {
      const p = pos[v];
      return { x1: p.x - r, y1: p.y - r, x2: p.x + r, y2: p.y + r + (hasSubLabels ? 16 : 0) };
    });

    const weightBadges = [];
    if (hasWeights) {
      const placedBoxes = [];
      const tCandidates = [0.50, 0.36, 0.64, 0.28, 0.72, 0.43, 0.57, 0.23, 0.77, 0.19, 0.81];
      const offCandidates = [0, 12, -12, 20, -20];

      const placementOrder = [...edgeGeoms].sort((a, b) => a.len - b.len);
      for (const g of placementOrder) {
        const wStr = g.isRej ? `${g.e.w}✗` : String(g.e.w);
        const bw = Math.max(24, Math.round(wStr.length * 7.8 + 10));
        const bh = 19;
        const hw = bw / 2, hh = bh / 2;

        let best = null;
        for (const off of offCandidates) {
          for (const t of tCandidates) {
            const pt = g.pointAt(t);
            const mx = pt.x + g.nx * off;
            const my = pt.y + g.ny * off;
            const box = { x1: mx - hw, y1: my - hh, x2: mx + hw, y2: my + hh };

            let score = Math.abs(t - 0.5) * 140 + Math.abs(off) * 45;
            if (box.x1 < 6 || box.x2 > W - 6 || box.y1 < 6 || box.y2 > H - 6) score += 200000;
            for (const nb of nodeBoxes) {
              if (boxesOverlap(box, nb, 8)) score += 150000;
            }
            for (const pb of placedBoxes) {
              if (boxesOverlap(box, pb, 5)) score += 120000;
            }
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
          if (off === 0 && best && best.score < 350) break;
        }

        placedBoxes.push(best.box);
        const pillFill = g.isRej ? 'var(--svg-node-danger)' : (g.isAct ? 'var(--svg-node-active)' : (g.isRel ? 'var(--svg-node-bg)' : (g.isTree ? 'var(--svg-node-visited)' : 'var(--svg-node-bg)')));
        const pillStroke = g.isRej ? 'var(--svg-stroke-rose)' : (g.isAct ? 'var(--svg-stroke-amber)' : (g.isRel ? 'var(--svg-stroke-cyan)' : (g.isTree ? 'var(--svg-stroke-emerald)' : 'var(--svg-edge)')));
        const pillSW = (g.isRej || g.isAct || g.isRel || g.isTree) ? 1.9 : 1.3;
        weightBadges.push({
          g,
          svg: `
            <g>
              <rect x="${(best.mx - best.bw / 2).toFixed(1)}" y="${(best.my - best.bh / 2).toFixed(1)}" width="${best.bw}" height="${best.bh}" rx="6" fill="${pillFill}" stroke="${pillStroke}" stroke-width="${pillSW}"/>
              <text x="${best.mx.toFixed(1)}" y="${best.my.toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="11.2" font-weight="800" font-family="var(--font-mono)">${esc(wStr)}</text>
            </g>`
        });
      }
      weightBadges.sort((a, b) => (a.g.isRej ? 3 : (a.g.isAct ? 2 : (a.g.isTree ? 1 : 0))) - (b.g.isRej ? 3 : (b.g.isAct ? 2 : (b.g.isTree ? 1 : 0))));
    }

    const edgeLinesSvg = edgeGeoms.map(g => g.svg).join('');
    const weightBadgesSvg = weightBadges.map(w => w.svg).join('');
    const nodeSvg = vertices.map(v => {
      const p = pos[v];
      const isAct = activeN.has(v);
      const isVis = visitedN.has(v);
      const isQ = !isAct && !isVis && queuedN.has(v);
      const stroke = isAct ? 'var(--svg-stroke-amber)' : (isVis ? 'var(--svg-stroke-emerald)' : (isQ ? 'var(--svg-stroke-violet)' : 'var(--svg-stroke-cyan)'));
      const fill = isAct ? 'var(--svg-node-active)' : (isVis ? 'var(--svg-node-visited)' : (isQ ? 'var(--svg-node-queued)' : 'var(--svg-node-bg)'));
      let sub = '';
      if (dist) sub = `d=${dist[v] === Infinity ? '∞' : dist[v]}`;
      else if (indeg) sub = `in=${indeg[v]}`;
      const subW = Math.max(30, sub.length * 6.8 + 8);
      const ordTag = (orderMap && orderMap[v] !== undefined)
        ? `<g><rect x="${(p.x + r - 8).toFixed(1)}" y="${(p.y - r - 8).toFixed(1)}" width="21" height="14" rx="4" fill="var(--svg-badge-bg)"/><text x="${(p.x + r + 2.5).toFixed(1)}" y="${(p.y - r - 0.8).toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-badge-text)" font-size="9" font-weight="800" font-family="var(--font-mono)">#${orderMap[v]}</text></g>`
        : '';
      return `
        <g>
          ${isAct ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r + 4}" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="1.6" stroke-dasharray="3 2"/>` : ''}
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isAct ? 3 : 2.1}"/>
          <text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" fill="var(--svg-node-text)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">${esc(v)}</text>
          ${ordTag}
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
    const leftSet = new Set(step.leftHalf || []);
    const rightSet = new Set(step.rightHalf || []);
    const ptrs = step.pointers || {};
    const rng = Array.isArray(step.range) && step.range.length === 2 ? step.range : null;

    if (barsEl) {
      barsEl.innerHTML = `
        <div class="sort-bars-wrap">
          ${arr.map((v, i) => {
            const pct = Math.max(12, Math.round(((v - minV) / span) * 120));
            const outOfRange = rng && (i < rng[0] || i > rng[1]);
            const cls = swpSet.has(i) ? 'is-swap'
              : (pivSet.has(i) ? 'is-pivot'
              : (gapSet.has(i) ? 'is-gap'
              : (cmpSet.has(i) ? 'is-compare'
              : (leftSet.has(i) ? 'is-left-half'
              : (rightSet.has(i) ? 'is-right-half'
              : (srtSet.has(i) ? 'is-sorted' : ''))))));
            const pList = ptrs[i] || [];
            const ptrHtml = pList.length
              ? `<span class="sort-bar-ptrs">${pList.map(p => `<span class="sort-ptr-pill">${esc(p)}</span>`).join('')}</span>`
              : '<span class="sort-bar-ptrs is-empty">&nbsp;</span>';
            return `
              <div class="sort-bar-col ${cls} ${outOfRange ? 'is-dim' : ''}">
                <span class="sort-bar-val">${esc(v)}</span>
                <div class="sort-bar-fill" style="height:${pct}px"></div>
                <span class="sort-bar-idx">[${i}]</span>
                ${ptrHtml}
              </div>`;
          }).join('')}
        </div>
        <div class="flex flex-wrap gap-2 mt-2 text-sm">
          <span class="badge badge-violet">■ Pivot / Nửa phải</span>
          <span class="badge badge-rose">■ Hoán đổi / Chèn</span>
          <span class="badge badge-amber">■ Đang xét / So sánh</span>
          <span class="badge badge-emerald">■ Đã đúng vị trí</span>
          ${rng ? `<span class="badge badge-cyan">Đoạn đang xét: [${rng[0]}..${rng[1]}]</span>` : ''}
        </div>`;
    }

    if (passesEl && simResult.passes.length) {
      const curPass = typeof step.passIdx === 'number' ? step.passIdx : -1;
      passesEl.innerHTML = `
        <div class="fw-700 text-sm mb-2">Tóm tắt Mảng sau từng Pass / Partition (Đối chiếu nhanh đáp án đề thi):</div>
        <div class="md-table-wrap">
          <table class="data-table mono" style="font-size:12px">
            <thead><tr><th>Mốc thực thi</th><th>Trạng thái mảng</th></tr></thead>
            <tbody>
              ${simResult.passes.slice(0, 16).map((p, pi) => `<tr style="${pi === curPass ? 'background:var(--cyan-dim);font-weight:800' : ''}"><td>${pi === curPass ? '▶ ' : ''}${esc(p.label)}</td><td>(${p.arr.join(', ')})</td></tr>`).join('')}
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
    const probeOrder = {};
    (step.probes || []).forEach((slotIdx, order) => {
      if (probeOrder[slotIdx] === undefined) probeOrder[slotIdx] = order;
    });

    const formulaBox = step.formula
      ? `<div class="teach-formula-card mono mb-2" style="margin-top:0">${esc(step.formula)}</div>`
      : '';

    if (res.method === 'chaining') {
      const buckets = step.buckets || res.buckets;
      container.innerHTML = `
        ${formulaBox}
        <div class="hash-chain-list">
          ${buckets.map((list, idx) => `
            <div class="hash-chain-row ${idx === step.placedIdx ? 'is-active-bucket' : ''}">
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
      ${formulaBox}
      <div class="hash-grid">
        ${table.map((v, idx) => {
          const isEmpty = v === null;
          const isTomb = v === 'DEL';
          const isPlaced = idx === step.placedIdx && !step.warn;
          const pOrd = probeOrder[idx];
          const isProbe = pOrd !== undefined && !isPlaced;
          const cls = isTomb ? 'is-tombstone' : (isPlaced ? 'is-hit' : (isProbe ? 'is-collide' : (isEmpty ? 'is-empty' : '')));
          const badgeTxt = isPlaced
            ? `✓${pOrd !== undefined ? ` #${pOrd}` : ''}`
            : (isProbe ? `⚡ #${pOrd}` : (isTomb ? 'DEL' : ''));
          return `
            <div class="hash-slot ${cls}">
              <div class="hash-slot-idx"><span>[${idx}]</span>${badgeTxt ? `<span>${badgeTxt}</span>` : ''}</div>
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
    const blk = step.blockSize || 0;
    const formulaBox = step.formula
      ? `<div class="teach-formula-card mono mb-2" style="margin-top:0">${esc(step.formula)}</div>`
      : '';
    container.innerHTML = `
      ${formulaBox}
      <div class="arr-strip">
        ${res.arr.map((v, i) => {
          const inRange = i >= step.lo && i <= step.hi;
          const isProbe = i === step.probe;
          const cls = isProbe ? (step.hit ? 'hl-ok' : 'hl-warn') : (!inRange ? 'hl-dim' : 'hl-active');
          const tags = [];
          if (i === step.lo) tags.push('lo');
          if (i === step.probe) tags.push('pos');
          if (i === step.hi) tags.push('hi');
          const blkSep = (blk > 1 && i > 0 && i % blk === 0) ? '<span class="arr-leaf-divider" title="Ranh giới khối Jump Search">│</span>' : '';
          return `${blkSep}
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

    const stepX = Math.max(66, Math.min(112, Math.floor(640 / Math.max(1, leafX))));
    const stepY = 58;
    const W = Math.max(380, leafX * stepX + 60);
    const H = Math.max(170, (maxD + 1) * stepY + 46);
    const gx = (u) => 30 + u._x * stepX + stepX / 2;
    const gy = (u) => 26 + u.depth * stepY;

    const eSvg = lines.map(l => {
      const activeEdge = (activeNodeId !== null && l.to.id === activeNodeId) || (stackIds.has(l.from.id) && stackIds.has(l.to.id));
      return `<line x1="${gx(l.from)}" y1="${gy(l.from) + 14}" x2="${gx(l.to)}" y2="${gy(l.to) - 14}" stroke="${activeEdge ? 'var(--svg-stroke-amber)' : 'var(--svg-edge)'}" stroke-width="${activeEdge ? 2.4 : 1.6}"/>`;
    }).join('');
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

  /* ==================== 8. TREE RECONSTRUCTION SPLIT BAR ==================== */

  function renderReconstructSplitHTML(step) {
    if (!step || !step.sliceInfo) return '';
    const si = step.sliceInfo;
    const renderSeq = (label, arr, hiStart, hiEnd, rootIdx, leftEnd, rightStart) => `
      <div class="recon-seq-row">
        <span class="recon-seq-lbl">${esc(label)}:</span>
        <div class="recon-seq-cells">
          ${arr.map((tk, i) => {
            let cls = 'is-out';
            if (i === rootIdx) cls = 'is-root';
            else if (i >= hiStart && i <= hiEnd) {
              if (leftEnd !== undefined && i <= leftEnd) cls = 'is-left';
              else if (rightStart !== undefined && i >= rightStart) cls = 'is-right';
              else cls = 'is-in';
            }
            return `<span class="recon-cell ${cls}">${esc(tk)}</span>`;
          }).join('')}
        </div>
      </div>`;
    const primaryLabel = si.mode === 'in-post' || si.mode === 'post-bst' ? 'PostOrder' : 'PreOrder';
    return `
      <div class="recon-split-card mt-2">
        ${renderSeq(primaryLabel, si.primary, si.pStart, si.pEnd, si.pRootIdx)}
        ${renderSeq('InOrder', si.inorder, si.iStart, si.iEnd, si.iRootIdx, si.iRootIdx - 1, si.iRootIdx + 1)}
        <div class="teach-legend-row mt-1" style="margin-bottom:0">
          <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--amber)"></span>Gốc hiện tại (<code>${esc(si.rootVal)}</code>)</span>
          <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--cyan)"></span>Nhánh Trái (${si.leftLen})</span>
          <span class="teach-legend-dot"><span class="teach-legend-swatch" style="background:var(--violet)"></span>Nhánh Phải (${si.rightLen})</span>
        </div>
      </div>`;
  }

  /* ==================== 9. TREE STEP OPTS EXTRACTOR (SHARED HELPER) ==================== */

  function treeStepOpts(cur, extra = {}) {
    if (!cur) return { ...extra };
    return {
      highlight: cur.highlight || [],
      active: cur.active || [],
      queued: cur.queued || [],
      visited: cur.visited || [],
      danger: cur.danger || [],
      pruned: cur.pruned || [],
      nodeTags: cur.nodeTags || {},
      edgeHighlights: cur.edgeHighlights || [],
      rotArc: cur.rotArc || null,
      banner: cur.banner || null,
      forest: cur.forest || null,
      ...extra
    };
  }

  function btreeStepOpts(cur, extra = {}) {
    if (!cur) return { ...extra };
    return {
      highlight: cur.highlight || [],
      activeKeys: cur.activeKeys || [],
      dangerKeys: cur.dangerKeys || [],
      banner: cur.banner || null,
      ...extra
    };
  }

  global.DSAVisualRenderers = {
    renderBinaryTreeSVG,
    renderBTreeSVG,
    renderHeapVisual,
    renderGraphSVG,
    renderSortVisual,
    renderHashVisual,
    renderSearchVisual,
    renderRecursionTreeSVG,
    renderReconstructSplitHTML,
    treeStepOpts,
    btreeStepOpts
  };
})(window);
