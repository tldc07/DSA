/* ==========================================================================
   DSA Visual Studio — 21 Visual Tips & Quick-Read Cheat Diagrams (All 9 Modules)
   Custom high-contrast theme-aware SVGs (using opaque --svg-node-* tokens!)
   with interactive AVL (LL/RR/LR/RL + BF + T1..T4), Splay, Euler Tour,
   Linked List, BST Delete, B-Tree Borrow/Merge, Sorting & Graph Neg-Weight!
   Zero-build, 100% file:// safe IIFE exposing window.DSAVisualTips.
   ========================================================================== */
(function (global) {
  'use strict';

  /* -------------------- COMPACT SVG DRAWING HELPERS -------------------- */
  function dNode(x, y, label, opts = {}) {
    const r = opts.r || 15;
    const fill = opts.fill || 'var(--svg-node-bg)';
    const stroke = opts.stroke || 'var(--svg-stroke-cyan)';
    const sw = opts.sw || 2;
    const fs = opts.fs || (String(label).length >= 3 ? 10 : 11.5);
    const tc = opts.tc || 'var(--svg-node-text)';
    const bfSvg = opts.bf !== undefined
      ? `<rect x="${x + r - 8}" y="${y - r - 9}" width="${opts.bf.length >= 2 ? 24 : 18}" height="14" rx="4" fill="${opts.bfFill || 'var(--svg-node-danger)'}" stroke="${opts.bfStroke || stroke}" stroke-width="1"/>
         <text x="${x + r - 8 + (opts.bf.length >= 2 ? 12 : 9)}" y="${y - r + 1.5}" text-anchor="middle" fill="${opts.bfText || 'var(--svg-node-text)'}" font-size="8.6" font-weight="800" font-family="var(--font-mono)">${opts.bf}</text>`
      : '';
    return `<g>
      <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
      <text x="${x}" y="${y + (fs * 0.34)}" text-anchor="middle" fill="${tc}" font-size="${fs}" font-weight="800" font-family="var(--font-mono)">${label}</text>
      ${bfSvg}
    </g>`;
  }

  function dTri(x, y, label, opts = {}) {
    const w = opts.w || 28;
    const h = opts.h || 24;
    const fill = opts.fill || 'var(--svg-node-queued)';
    const stroke = opts.stroke || 'var(--svg-stroke-violet)';
    const dashed = opts.dashed ? 'stroke-dasharray="3 2"' : '';
    const subH = opts.hLabel ? `<text x="${x}" y="${y + h + 10}" text-anchor="middle" fill="var(--svg-label-muted)" font-size="7.8" font-family="var(--font-mono)">${opts.hLabel}</text>` : '';
    return `<g>
      <polygon points="${x},${y} ${x - w / 2},${y + h} ${x + w / 2},${y + h}" fill="${fill}" stroke="${stroke}" stroke-width="1.4" ${dashed}/>
      <text x="${x}" y="${y + h - 5}" text-anchor="middle" fill="var(--svg-node-text)" font-size="${opts.fs || 8.8}" font-weight="800" font-family="var(--font-mono)">${label}</text>
      ${subH}
    </g>`;
  }

  function dEdge(x1, y1, x2, y2, opts = {}) {
    const stroke = opts.stroke || 'var(--svg-edge)';
    const sw = opts.sw || 2;
    const dash = opts.dash ? `stroke-dasharray="${opts.dash}"` : '';
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>`;
  }

  function dArrowDefs(prefix) {
    return `<defs>
      <marker id="${prefix}-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-amber)"/></marker>
      <marker id="${prefix}-em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
      <marker id="${prefix}-cy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-cyan)"/></marker>
      <marker id="${prefix}-rs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-rose)"/></marker>
    </defs>`;
  }

  /* -------------------- INTERACTIVE SVG BUILDER: AVL 4 CASES (LL / RR / LR / RL) -------------------- */
  function buildAVLRotationsSVG(mode) {
    const m = mode || 'all';
    const D = { fill: 'var(--svg-node-danger)', stroke: 'var(--svg-stroke-rose)', bfFill: 'var(--svg-node-danger)', bfStroke: 'var(--svg-stroke-rose)', bfText: 'var(--svg-node-text)' };
    const A = { fill: 'var(--svg-node-active)', stroke: 'var(--svg-stroke-amber)', bfFill: 'var(--svg-node-active)', bfStroke: 'var(--svg-stroke-amber)', bfText: 'var(--svg-node-text)' };
    const V = { fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)', bfFill: 'var(--svg-node-visited)', bfStroke: 'var(--svg-stroke-emerald)', bfText: 'var(--svg-node-text)' };
    const B = { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)', bfFill: 'var(--svg-node-bg)', bfStroke: 'var(--svg-stroke-cyan)', bfText: 'var(--svg-node-text)' };
    const T_MOV = { fill: 'var(--svg-node-active)', stroke: 'var(--svg-stroke-amber)', w: 26, h: 22 };
    const T_DEF = { fill: 'var(--svg-node-queued)', stroke: 'var(--svg-stroke-violet)', w: 24, h: 21 };

    if (m === 'll') {
      return `
        <svg viewBox="0 0 590 250" width="590" height="250" role="img" aria-label="Chi tiết phép xoay đơn LL rotateRight có BF và cây con T1 đến T4">
          ${dArrowDefs('avlll')}
          <rect x="8" y="8" width="248" height="202" rx="9" fill="none" stroke="var(--svg-stroke-rose)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="132" y="25" text-anchor="middle" fill="var(--svg-label-rose)" font-size="9.9" font-weight="800" font-family="var(--font-mono)">TRƯỚC: Lệch TRÁI-TRÁI (LL — dáng /)</text>

          <!-- Before edges -->
          ${dEdge(162, 58, 108, 106)}${dEdge(162, 58, 212, 92)}
          ${dEdge(108, 106, 62, 154)}${dEdge(108, 106, 150, 142, { stroke: 'var(--svg-stroke-amber)', sw: 2.3, dash: '4 2' })}
          ${dEdge(62, 154, 38, 178)}${dEdge(62, 154, 86, 178)}
          <!-- Before subtrees -->
          ${dTri(212, 92, 'T4', { ...T_DEF, hLabel: 'h' })}
          ${dTri(150, 142, 'T3', { ...T_MOV, hLabel: 'h' })}
          ${dTri(38, 178, 'T1', { ...T_DEF, hLabel: 'h' })}
          ${dTri(86, 178, 'T2', { ...T_DEF, hLabel: 'h' })}
          <!-- Before nodes -->
          ${dNode(162, 58, '30', { r: 16, ...D, bf: '+2' })}
          ${dNode(108, 106, '20', { r: 16, ...V, bf: '+1' })}
          ${dNode(62, 154, '10', { r: 15, ...B, bf: '0' })}
          <!-- Curved rotate hint -->
          <path d="M 118 84 Q 134 40 164 38" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2" marker-end="url(#avlll-em)"/>
          <path d="M 164 134 Q 186 118 190 92" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="1.6" stroke-dasharray="3 2" opacity="0.8"/>

          <!-- Center transform arrow -->
          <line x1="264" y1="108" x2="326" y2="108" stroke="var(--svg-stroke-emerald)" stroke-width="2.6" marker-end="url(#avlll-em)"/>
          <text x="295" y="92" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">rotateRight</text>
          <text x="295" y="103" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">(30)</text>
          <text x="295" y="124" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.6" font-weight="700" font-family="var(--font-mono)">T3 rời 20→phải</text>
          <text x="295" y="135" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.6" font-weight="700" font-family="var(--font-mono)">sang 30→trái!</text>

          <rect x="334" y="8" width="248" height="202" rx="9" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>
          <text x="458" y="25" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.9" font-weight="800" font-family="var(--font-mono)">SAU: Cân bằng hoàn toàn (Mọi BF = 0)</text>

          <!-- After edges -->
          ${dEdge(458, 66, 396, 118)}${dEdge(458, 66, 520, 118)}
          ${dEdge(396, 118, 366, 158)}${dEdge(396, 118, 426, 158)}
          ${dEdge(520, 118, 490, 158, { stroke: 'var(--svg-stroke-amber)', sw: 2.3, dash: '4 2' })}${dEdge(520, 118, 550, 158)}
          <!-- After subtrees -->
          ${dTri(366, 158, 'T1', { ...T_DEF, hLabel: 'h' })}
          ${dTri(426, 158, 'T2', { ...T_DEF, hLabel: 'h' })}
          ${dTri(490, 158, 'T3', { ...T_MOV, hLabel: 'h' })}
          ${dTri(550, 158, 'T4', { ...T_DEF, hLabel: 'h' })}
          <!-- After nodes -->
          ${dNode(458, 66, '20', { r: 17, ...A, bf: '0' })}
          ${dNode(396, 118, '10', { r: 16, ...B, bf: '0' })}
          ${dNode(520, 118, '30', { r: 16, ...V, bf: '0' })}

          <text x="295" y="226" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.2" font-weight="800" font-family="var(--font-mono)">C++: y=z-&gt;left; T3=y-&gt;right; y-&gt;right=z; z-&gt;left=T3; (h+3 → h+2)</text>
          <text x="295" y="241" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">InOrder bất biến: T1 &lt; 10 &lt; T2 &lt; 20 &lt; T3 &lt; 30 &lt; T4</text>
        </svg>
        <div class="teach-tip-seq-bar mono">LL (1× Xoay Phải tại 30): Khi chèn 30 → 20 → 10 (BF(30)=+2, BF(20)=+1). Lưu ý khi Xóa có thể gặp BF(20)=0 — vẫn xoay đơn Phải!</div>`;
    }

    if (m === 'rr') {
      return `
        <svg viewBox="0 0 590 250" width="590" height="250" role="img" aria-label="Chi tiết phép xoay đơn RR rotateLeft có BF và cây con T1 đến T4">
          ${dArrowDefs('avlrr')}
          <rect x="8" y="8" width="248" height="202" rx="9" fill="none" stroke="var(--svg-stroke-rose)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="132" y="25" text-anchor="middle" fill="var(--svg-label-rose)" font-size="9.9" font-weight="800" font-family="var(--font-mono)">TRƯỚC: Lệch PHẢI-PHẢI (RR — dáng \\)</text>

          <!-- Before edges -->
          ${dEdge(94, 58, 46, 92)}${dEdge(94, 58, 148, 106)}
          ${dEdge(148, 106, 104, 142, { stroke: 'var(--svg-stroke-amber)', sw: 2.3, dash: '4 2' })}${dEdge(148, 106, 194, 154)}
          ${dEdge(194, 154, 170, 178)}${dEdge(194, 154, 218, 178)}
          <!-- Before subtrees -->
          ${dTri(46, 92, 'T1', { ...T_DEF, hLabel: 'h' })}
          ${dTri(104, 142, 'T2', { ...T_MOV, hLabel: 'h' })}
          ${dTri(170, 178, 'T3', { ...T_DEF, hLabel: 'h' })}
          ${dTri(218, 178, 'T4', { ...T_DEF, hLabel: 'h' })}
          <!-- Before nodes -->
          ${dNode(94, 58, '10', { r: 16, ...D, bf: '-2' })}
          ${dNode(148, 106, '20', { r: 16, ...V, bf: '-1' })}
          ${dNode(194, 154, '30', { r: 15, ...B, bf: '0' })}
          <path d="M 140 84 Q 124 40 94 38" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2" marker-end="url(#avlrr-em)"/>

          <!-- Center transform arrow -->
          <line x1="264" y1="108" x2="326" y2="108" stroke="var(--svg-stroke-emerald)" stroke-width="2.6" marker-end="url(#avlrr-em)"/>
          <text x="295" y="92" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">rotateLeft</text>
          <text x="295" y="103" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">(10)</text>
          <text x="295" y="124" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.6" font-weight="700" font-family="var(--font-mono)">T2 rời 20→trái</text>
          <text x="295" y="135" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.6" font-weight="700" font-family="var(--font-mono)">sang 10→phải!</text>

          <rect x="334" y="8" width="248" height="202" rx="9" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>
          <text x="458" y="25" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.9" font-weight="800" font-family="var(--font-mono)">SAU: Cân bằng hoàn toàn (Mọi BF = 0)</text>

          <!-- After edges -->
          ${dEdge(458, 66, 396, 118)}${dEdge(458, 66, 520, 118)}
          ${dEdge(396, 118, 366, 158)}${dEdge(396, 118, 426, 158, { stroke: 'var(--svg-stroke-amber)', sw: 2.3, dash: '4 2' })}
          ${dEdge(520, 118, 490, 158)}${dEdge(520, 118, 550, 158)}
          <!-- After subtrees -->
          ${dTri(366, 158, 'T1', { ...T_DEF, hLabel: 'h' })}
          ${dTri(426, 158, 'T2', { ...T_MOV, hLabel: 'h' })}
          ${dTri(490, 158, 'T3', { ...T_DEF, hLabel: 'h' })}
          ${dTri(550, 158, 'T4', { ...T_DEF, hLabel: 'h' })}
          <!-- After nodes -->
          ${dNode(458, 66, '20', { r: 17, ...A, bf: '0' })}
          ${dNode(396, 118, '10', { r: 16, ...V, bf: '0' })}
          ${dNode(520, 118, '30', { r: 16, ...B, bf: '0' })}

          <text x="295" y="226" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.2" font-weight="800" font-family="var(--font-mono)">C++: y=z-&gt;right; T2=y-&gt;left; y-&gt;left=z; z-&gt;right=T2; (h+3 → h+2)</text>
          <text x="295" y="241" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">InOrder bất biến: T1 &lt; 10 &lt; T2 &lt; 20 &lt; T3 &lt; 30 &lt; T4</text>
        </svg>
        <div class="teach-tip-seq-bar mono">RR (1× Xoay Trái tại 10): Đối xứng gương với LL (BF(10)=-2, BF(20)=-1; khi Xóa nếu BF(20)=0 cũng xoay đơn Trái!).</div>`;
    }

    if (m === 'lr') {
      return `
        <svg viewBox="0 0 650 264" width="650" height="264" role="img" aria-label="Chi tiết 2 bước xoay kép LR: rotateLeft con trái rồi rotateRight gốc">
          ${dArrowDefs('avllr')}
          <!-- Panel 1: Initial LR -->
          <rect x="6" y="8" width="186" height="206" rx="8" fill="none" stroke="var(--svg-stroke-rose)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="99" y="24" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10" font-weight="800" font-family="var(--font-mono)">BAN ĐẦU: Gấp khúc &lt; (LR)</text>
          ${dEdge(134, 58, 62, 106)}${dEdge(134, 58, 168, 98)}
          ${dEdge(62, 106, 30, 148)}${dEdge(62, 106, 106, 152)}
          ${dEdge(106, 152, 82, 178, { stroke: 'var(--svg-stroke-amber)', sw: 2, dash: '3 2' })}${dEdge(106, 152, 130, 178)}
          ${dTri(168, 98, 'T4', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(30, 148, 'T1', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(82, 178, 'T2', { ...T_MOV, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(130, 178, 'T3', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dNode(134, 58, '30', { r: 14, ...D, bf: '+2', fs: 10 })}
          ${dNode(62, 106, '10', { r: 14, ...B, bf: '-1', fs: 10 })}
          ${dNode(106, 152, '20', { r: 14, ...A, bf: '0', fs: 10 })}

          <!-- Arrow 1 -->
          <line x1="196" y1="108" x2="228" y2="108" stroke="var(--svg-stroke-amber)" stroke-width="2.4" marker-end="url(#avllr-amb)"/>
          <text x="212" y="92" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">① Trái</text>
          <text x="212" y="102" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">(10)</text>

          <!-- Panel 2: Straightened to LL -->
          <rect x="232" y="8" width="186" height="206" rx="8" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="325" y="24" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU ①: Duỗi thành LL (/)</text>
          ${dEdge(356, 58, 308, 106)}${dEdge(356, 58, 392, 98)}
          ${dEdge(308, 106, 272, 152)}${dEdge(308, 106, 350, 148, { stroke: 'var(--svg-stroke-cyan)', sw: 2, dash: '3 2' })}
          ${dEdge(272, 152, 250, 178)}${dEdge(272, 152, 294, 178, { stroke: 'var(--svg-stroke-amber)', sw: 2, dash: '3 2' })}
          ${dTri(392, 98, 'T4', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(350, 148, 'T3', { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)', w: 22, h: 20, hLabel: 'h' })}
          ${dTri(250, 178, 'T1', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(294, 178, 'T2', { ...T_MOV, w: 22, h: 20, hLabel: 'h' })}
          ${dNode(356, 58, '30', { r: 14, ...D, bf: '+2', fs: 10 })}
          ${dNode(308, 106, '20', { r: 14, ...A, bf: '+1', fs: 10 })}
          ${dNode(272, 152, '10', { r: 14, ...B, bf: '0', fs: 10 })}

          <!-- Arrow 2 -->
          <line x1="422" y1="108" x2="454" y2="108" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#avllr-em)"/>
          <text x="438" y="92" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">② Phải</text>
          <text x="438" y="102" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">(30)</text>

          <!-- Panel 3: Balanced -->
          <rect x="458" y="8" width="186" height="206" rx="8" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>
          <text x="551" y="24" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU ②: Cân bằng (BF = 0)</text>
          ${dEdge(551, 70, 504, 120)}${dEdge(551, 70, 598, 120)}
          ${dEdge(504, 120, 480, 158)}${dEdge(504, 120, 528, 158)}
          ${dEdge(598, 120, 574, 158)}${dEdge(598, 120, 622, 158)}
          ${dTri(480, 158, 'T1', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(528, 158, 'T2', { ...T_MOV, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(574, 158, 'T3', { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)', w: 22, h: 20, hLabel: 'h' })}
          ${dTri(622, 158, 'T4', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dNode(551, 70, '20', { r: 15, ...V, bf: '0', fs: 10.5 })}
          ${dNode(504, 120, '10', { r: 14, ...B, bf: '0', fs: 10 })}
          ${dNode(598, 120, '30', { r: 14, ...B, bf: '0', fs: 10 })}

          <text x="325" y="229" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.4" font-weight="800" font-family="var(--font-mono)">① rotateLeft(10): T2 sang phải 10 → dáng LL · ② rotateRight(30): T3 sang trái 30</text>
          <text x="325" y="246" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.4" font-weight="700" font-family="var(--font-mono)">Trung vị 20 lên đỉnh · InOrder: T1 &lt; 10 &lt; T2 &lt; 20 &lt; T3 &lt; 30 &lt; T4</text>
        </svg>
        <div class="teach-tip-seq-bar mono">LR (Xoay kép = Trái con + Phải gốc): Nếu xoay phải 30 ngay mà chưa duỗi, góc gấp khúc chỉ lật sang RL chứ KHÔNG giảm chiều cao!</div>`;
    }

    if (m === 'rl') {
      return `
        <svg viewBox="0 0 650 264" width="650" height="264" role="img" aria-label="Chi tiết 2 bước xoay kép RL: rotateRight con phải rồi rotateLeft gốc">
          ${dArrowDefs('avlrl')}
          <!-- Panel 1: Initial RL -->
          <rect x="6" y="8" width="186" height="206" rx="8" fill="none" stroke="var(--svg-stroke-rose)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="99" y="24" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10" font-weight="800" font-family="var(--font-mono)">BAN ĐẦU: Gấp khúc &gt; (RL)</text>
          ${dEdge(64, 58, 30, 98)}${dEdge(64, 58, 136, 106)}
          ${dEdge(136, 106, 92, 152)}${dEdge(136, 106, 168, 148)}
          ${dEdge(92, 152, 68, 178)}${dEdge(92, 152, 116, 178, { stroke: 'var(--svg-stroke-amber)', sw: 2, dash: '3 2' })}
          ${dTri(30, 98, 'T1', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(168, 148, 'T4', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(68, 178, 'T2', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(116, 178, 'T3', { ...T_MOV, w: 22, h: 20, hLabel: 'h' })}
          ${dNode(64, 58, '10', { r: 14, ...D, bf: '-2', fs: 10 })}
          ${dNode(136, 106, '30', { r: 14, ...B, bf: '+1', fs: 10 })}
          ${dNode(92, 152, '20', { r: 14, ...A, bf: '0', fs: 10 })}

          <!-- Arrow 1 -->
          <line x1="196" y1="108" x2="228" y2="108" stroke="var(--svg-stroke-amber)" stroke-width="2.4" marker-end="url(#avlrl-amb)"/>
          <text x="212" y="92" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">① Phải</text>
          <text x="212" y="102" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">(30)</text>

          <!-- Panel 2: Straightened to RR -->
          <rect x="232" y="8" width="186" height="206" rx="8" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="325" y="24" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU ①: Duỗi thành RR (\\)</text>
          ${dEdge(294, 58, 258, 98)}${dEdge(294, 58, 342, 106)}
          ${dEdge(342, 106, 300, 148, { stroke: 'var(--svg-stroke-cyan)', sw: 2, dash: '3 2' })}${dEdge(342, 106, 378, 152)}
          ${dEdge(378, 152, 356, 178, { stroke: 'var(--svg-stroke-amber)', sw: 2, dash: '3 2' })}${dEdge(378, 152, 400, 178)}
          ${dTri(258, 98, 'T1', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(300, 148, 'T2', { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)', w: 22, h: 20, hLabel: 'h' })}
          ${dTri(356, 178, 'T3', { ...T_MOV, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(400, 178, 'T4', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dNode(294, 58, '10', { r: 14, ...D, bf: '-2', fs: 10 })}
          ${dNode(342, 106, '20', { r: 14, ...A, bf: '-1', fs: 10 })}
          ${dNode(378, 152, '30', { r: 14, ...B, bf: '0', fs: 10 })}

          <!-- Arrow 2 -->
          <line x1="422" y1="108" x2="454" y2="108" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#avlrl-em)"/>
          <text x="438" y="92" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">② Trái</text>
          <text x="438" y="102" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">(10)</text>

          <!-- Panel 3: Balanced -->
          <rect x="458" y="8" width="186" height="206" rx="8" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>
          <text x="551" y="24" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU ②: Cân bằng (BF = 0)</text>
          ${dEdge(551, 70, 504, 120)}${dEdge(551, 70, 598, 120)}
          ${dEdge(504, 120, 480, 158)}${dEdge(504, 120, 528, 158)}
          ${dEdge(598, 120, 574, 158)}${dEdge(598, 120, 622, 158)}
          ${dTri(480, 158, 'T1', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(528, 158, 'T2', { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)', w: 22, h: 20, hLabel: 'h' })}
          ${dTri(574, 158, 'T3', { ...T_MOV, w: 22, h: 20, hLabel: 'h' })}
          ${dTri(622, 158, 'T4', { ...T_DEF, w: 22, h: 20, hLabel: 'h' })}
          ${dNode(551, 70, '20', { r: 15, ...V, bf: '0', fs: 10.5 })}
          ${dNode(504, 120, '10', { r: 14, ...B, bf: '0', fs: 10 })}
          ${dNode(598, 120, '30', { r: 14, ...B, bf: '0', fs: 10 })}

          <text x="325" y="229" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.4" font-weight="800" font-family="var(--font-mono)">① rotateRight(30): T3 sang trái 30 → dáng RR · ② rotateLeft(10): T2 sang phải 10</text>
          <text x="325" y="246" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.4" font-weight="700" font-family="var(--font-mono)">Trung vị 20 lên đỉnh · InOrder: T1 &lt; 10 &lt; T2 &lt; 20 &lt; T3 &lt; 30 &lt; T4</text>
        </svg>
        <div class="teach-tip-seq-bar mono">RL (Xoay kép = Phải con + Trái gốc): Đối xứng gương LR — gặp nhiều trong CK201 Q13 & CK182 C2!</div>`;
    }

    // 'all': crisp 2x2 gallery showing ALL 4 trees clearly with BF + T1..T4 + Before -> After!
    return `
      <svg viewBox="0 0 640 432" width="640" height="432" role="img" aria-label="Tổng quan 4 trường hợp mất cân bằng cây AVL: LL, RR, LR, RL trước và sau khi xoay">
        ${dArrowDefs('avlall')}
        <!-- CARD 1: LL -->
        <rect x="8" y="8" width="308" height="184" rx="10" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/>
        <text x="162" y="28" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.4" font-weight="800" font-family="var(--font-mono)">1. LL (Left-Left, dáng /) · 1× Xoay Phải</text>
        <!-- LL before -->
        ${dEdge(94, 62, 62, 98)}${dEdge(94, 62, 122, 90)}${dEdge(62, 98, 34, 134)}${dEdge(62, 98, 86, 126)}
        ${dTri(122, 90, 'T4', { ...T_DEF, w: 20, h: 17, fs: 7.6 })}${dTri(86, 126, 'T3', { ...T_MOV, w: 20, h: 17, fs: 7.6 })}
        ${dNode(94, 62, '30', { r: 12.5, ...D, bf: '+2', fs: 9.2 })}
        ${dNode(62, 98, '20', { r: 12.5, ...V, bf: '+1', fs: 9.2 })}
        ${dNode(34, 134, '10', { r: 12, ...B, fs: 9 })}
        <line x1="138" y1="100" x2="176" y2="100" stroke="var(--svg-stroke-emerald)" stroke-width="2.2" marker-end="url(#avlall-em)"/>
        <text x="157" y="92" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.2" font-weight="800" font-family="var(--font-mono)">Phải(30)</text>
        <!-- LL after -->
        ${dEdge(242, 70, 206, 114)}${dEdge(242, 70, 278, 114)}
        ${dEdge(206, 114, 190, 140)}${dEdge(206, 114, 222, 140)}${dEdge(278, 114, 262, 140)}${dEdge(278, 114, 294, 140)}
        ${dTri(190, 140, 'T1', { ...T_DEF, w: 18, h: 15, fs: 7 })}${dTri(222, 140, 'T2', { ...T_DEF, w: 18, h: 15, fs: 7 })}
        ${dTri(262, 140, 'T3', { ...T_MOV, w: 18, h: 15, fs: 7 })}${dTri(294, 140, 'T4', { ...T_DEF, w: 18, h: 15, fs: 7 })}
        ${dNode(242, 70, '20', { r: 13, ...A, bf: '0', fs: 9.4 })}
        ${dNode(206, 114, '10', { r: 12, ...B, fs: 9 })}
        ${dNode(278, 114, '30', { r: 12, ...V, fs: 9 })}
        <text x="162" y="178" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9" font-weight="700" font-family="var(--font-mono)">BF(z)=+2, BF(y)≥0 · T3 dời 20→phải sang 30→trái</text>

        <!-- CARD 2: RR -->
        <rect x="324" y="8" width="308" height="184" rx="10" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/>
        <text x="478" y="28" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.4" font-weight="800" font-family="var(--font-mono)">2. RR (Right-Right, dáng \\) · 1× Xoay Trái</text>
        <!-- RR before -->
        ${dEdge(368, 62, 344, 90)}${dEdge(368, 62, 400, 98)}${dEdge(400, 98, 376, 126)}${dEdge(400, 98, 428, 134)}
        ${dTri(344, 90, 'T1', { ...T_DEF, w: 20, h: 17, fs: 7.6 })}${dTri(376, 126, 'T2', { ...T_MOV, w: 20, h: 17, fs: 7.6 })}
        ${dNode(368, 62, '10', { r: 12.5, ...D, bf: '-2', fs: 9.2 })}
        ${dNode(400, 98, '20', { r: 12.5, ...V, bf: '-1', fs: 9.2 })}
        ${dNode(428, 134, '30', { r: 12, ...B, fs: 9 })}
        <line x1="454" y1="100" x2="492" y2="100" stroke="var(--svg-stroke-emerald)" stroke-width="2.2" marker-end="url(#avlall-em)"/>
        <text x="473" y="92" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.2" font-weight="800" font-family="var(--font-mono)">Trái(10)</text>
        <!-- RR after -->
        ${dEdge(558, 70, 522, 114)}${dEdge(558, 70, 594, 114)}
        ${dEdge(522, 114, 506, 140)}${dEdge(522, 114, 538, 140)}${dEdge(594, 114, 578, 140)}${dEdge(594, 114, 610, 140)}
        ${dTri(506, 140, 'T1', { ...T_DEF, w: 18, h: 15, fs: 7 })}${dTri(538, 140, 'T2', { ...T_MOV, w: 18, h: 15, fs: 7 })}
        ${dTri(578, 140, 'T3', { ...T_DEF, w: 18, h: 15, fs: 7 })}${dTri(610, 140, 'T4', { ...T_DEF, w: 18, h: 15, fs: 7 })}
        ${dNode(558, 70, '20', { r: 13, ...A, bf: '0', fs: 9.4 })}
        ${dNode(522, 114, '10', { r: 12, ...V, fs: 9 })}
        ${dNode(594, 114, '30', { r: 12, ...B, fs: 9 })}
        <text x="478" y="178" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9" font-weight="700" font-family="var(--font-mono)">BF(z)=−2, BF(y)≤0 · T2 dời 20→trái sang 10→phải</text>

        <!-- CARD 3: LR -->
        <rect x="8" y="202" width="308" height="184" rx="10" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/>
        <text x="162" y="222" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.4" font-weight="800" font-family="var(--font-mono)">3. LR (Left-Right, gấp &lt;) · 2× Xoay Kép</text>
        <!-- LR before -->
        ${dEdge(94, 256, 46, 294)}${dEdge(94, 256, 122, 286)}${dEdge(46, 294, 28, 322)}${dEdge(46, 294, 78, 328)}
        ${dTri(122, 286, 'T4', { ...T_DEF, w: 18, h: 15, fs: 7 })}${dTri(28, 322, 'T1', { ...T_DEF, w: 18, h: 15, fs: 7 })}
        ${dNode(94, 256, '30', { r: 12.5, ...D, bf: '+2', fs: 9.2 })}
        ${dNode(46, 294, '10', { r: 12.5, ...B, bf: '-1', fs: 9.2 })}
        ${dNode(78, 328, '20', { r: 12.5, ...A, fs: 9.2 })}
        <line x1="132" y1="296" x2="178" y2="296" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#avlall-amb)"/>
        <text x="155" y="280" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8" font-weight="800" font-family="var(--font-mono)">① L(10)</text>
        <text x="155" y="290" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8" font-weight="800" font-family="var(--font-mono)">② R(30)</text>
        <!-- LR after -->
        ${dEdge(242, 264, 206, 308)}${dEdge(242, 264, 278, 308)}
        ${dEdge(206, 308, 190, 334)}${dEdge(206, 308, 222, 334)}${dEdge(278, 308, 262, 334)}${dEdge(278, 308, 294, 334)}
        ${dTri(190, 334, 'T1', { ...T_DEF, w: 18, h: 15, fs: 7 })}${dTri(222, 334, 'T2', { ...T_MOV, w: 18, h: 15, fs: 7 })}
        ${dTri(262, 334, 'T3', { ...T_DEF, w: 18, h: 15, fs: 7 })}${dTri(294, 334, 'T4', { ...T_DEF, w: 18, h: 15, fs: 7 })}
        ${dNode(242, 264, '20', { r: 13, ...V, bf: '0', fs: 9.4 })}
        ${dNode(206, 308, '10', { r: 12, ...B, fs: 9 })}
        ${dNode(278, 308, '30', { r: 12, ...B, fs: 9 })}
        <text x="162" y="372" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9" font-weight="700" font-family="var(--font-mono)">BF(z)=+2, BF(y)=−1 · Duỗi thành LL rồi xoay Phải</text>

        <!-- CARD 4: RL -->
        <rect x="324" y="202" width="308" height="184" rx="10" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/>
        <text x="478" y="222" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.4" font-weight="800" font-family="var(--font-mono)">4. RL (Right-Left, gấp &gt;) · 2× Xoay Kép</text>
        <!-- RL before -->
        ${dEdge(368, 256, 342, 286)}${dEdge(368, 256, 416, 294)}${dEdge(416, 294, 384, 328)}${dEdge(416, 294, 434, 322)}
        ${dTri(342, 286, 'T1', { ...T_DEF, w: 18, h: 15, fs: 7 })}${dTri(434, 322, 'T4', { ...T_DEF, w: 18, h: 15, fs: 7 })}
        ${dNode(368, 256, '10', { r: 12.5, ...D, bf: '-2', fs: 9.2 })}
        ${dNode(416, 294, '30', { r: 12.5, ...B, bf: '+1', fs: 9.2 })}
        ${dNode(384, 328, '20', { r: 12.5, ...A, fs: 9.2 })}
        <line x1="448" y1="296" x2="494" y2="296" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#avlall-amb)"/>
        <text x="471" y="280" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8" font-weight="800" font-family="var(--font-mono)">① R(30)</text>
        <text x="471" y="290" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8" font-weight="800" font-family="var(--font-mono)">② L(10)</text>
        <!-- RL after -->
        ${dEdge(558, 264, 522, 308)}${dEdge(558, 264, 594, 308)}
        ${dEdge(522, 308, 506, 334)}${dEdge(522, 308, 538, 334)}${dEdge(594, 308, 578, 334)}${dEdge(594, 308, 610, 334)}
        ${dTri(506, 334, 'T1', { ...T_DEF, w: 18, h: 15, fs: 7 })}${dTri(538, 334, 'T2', { ...T_DEF, w: 18, h: 15, fs: 7 })}
        ${dTri(578, 334, 'T3', { ...T_MOV, w: 18, h: 15, fs: 7 })}${dTri(610, 334, 'T4', { ...T_DEF, w: 18, h: 15, fs: 7 })}
        ${dNode(558, 264, '20', { r: 13, ...V, bf: '0', fs: 9.4 })}
        ${dNode(522, 308, '10', { r: 12, ...B, fs: 9 })}
        ${dNode(594, 308, '30', { r: 12, ...B, fs: 9 })}
        <text x="478" y="372" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9" font-weight="700" font-family="var(--font-mono)">BF(z)=−2, BF(y)=+1 · Duỗi thành RR rồi xoay Trái</text>

        <text x="320" y="405" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">★ Mẹo chung: Cả 4 cây đều đưa trung vị 20 lên đỉnh → 20(10(T1,T2), 30(T3,T4))</text>
        <text x="320" y="421" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">Bấm nút LL / RR / LR / RL phía trên để xem từng bước chi tiết &amp; code C++!</text>
      </svg>`;
  }

  /* -------------------- INTERACTIVE SVG BUILDER: SPLAY (ZIG-ZIG / ZIG-ZAG / ZIG) -------------------- */
  function buildSplaySVG(mode) {
    const m = mode || 'all';
    const A = { fill: 'var(--svg-node-active)', stroke: 'var(--svg-stroke-amber)' };
    const V = { fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)' };
    const Q = { fill: 'var(--svg-node-queued)', stroke: 'var(--svg-stroke-violet)' };
    const B = { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)' };
    const T_DEF = { fill: 'var(--svg-node-queued)', stroke: 'var(--svg-stroke-violet)', w: 20, h: 17, fs: 7.4 };

    if (m === 'zigzig') {
      return `
        <svg viewBox="0 0 640 230" width="640" height="230" role="img" aria-label="Splay Tree Zig-Zig xoay Ông g trước rồi mới xoay Cha p">
          ${dArrowDefs('spzz')}
          <!-- Initial -->
          <rect x="6" y="8" width="182" height="184" rx="8" fill="none" stroke="var(--svg-stroke-cyan)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="97" y="25" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10" font-weight="800" font-family="var(--font-mono)">BAN ĐẦU (g→p→x thẳng /)</text>
          ${dEdge(134, 54, 92, 96)}${dEdge(134, 54, 162, 88)}${dEdge(92, 96, 52, 138)}${dEdge(92, 96, 122, 128)}${dEdge(52, 138, 30, 162)}${dEdge(52, 138, 74, 162)}
          ${dTri(162, 88, 'T4', T_DEF)}${dTri(122, 128, 'T3', T_DEF)}${dTri(30, 162, 'T1', T_DEF)}${dTri(74, 162, 'T2', T_DEF)}
          ${dNode(134, 54, 'g=30', { r: 15, ...B, fs: 8.6 })}
          ${dNode(92, 96, 'p=20', { r: 15, ...Q, fs: 8.6 })}
          ${dNode(52, 138, 'x=10', { r: 15, ...A, fs: 8.6 })}

          <line x1="194" y1="100" x2="226" y2="100" stroke="var(--svg-stroke-amber)" stroke-width="2.4" marker-end="url(#spzz-amb)"/>
          <text x="210" y="83" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">① Xoay</text>
          <text x="210" y="93" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">ÔNG g</text>

          <!-- Middle -->
          <rect x="230" y="8" width="182" height="184" rx="8" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="321" y="25" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU ①: p=20 lên giữa</text>
          ${dEdge(321, 66, 274, 118)}${dEdge(321, 66, 368, 118)}
          ${dEdge(274, 118, 252, 150)}${dEdge(274, 118, 296, 150)}${dEdge(368, 118, 346, 150)}${dEdge(368, 118, 390, 150)}
          ${dTri(252, 150, 'T1', T_DEF)}${dTri(296, 150, 'T2', T_DEF)}${dTri(346, 150, 'T3', T_DEF)}${dTri(390, 150, 'T4', T_DEF)}
          ${dNode(321, 66, 'p=20', { r: 15, ...Q, fs: 8.6 })}
          ${dNode(274, 118, 'x=10', { r: 15, ...A, fs: 8.6 })}
          ${dNode(368, 118, 'g=30', { r: 15, ...B, fs: 8.6 })}

          <line x1="418" y1="100" x2="450" y2="100" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#spzz-em)"/>
          <text x="434" y="83" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">② Xoay</text>
          <text x="434" y="93" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">CHA p</text>

          <!-- Final -->
          <rect x="454" y="8" width="180" height="184" rx="8" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>
          <text x="544" y="25" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU ②: Lật ngược hẳn!</text>
          ${dEdge(506, 54, 478, 88)}${dEdge(506, 54, 548, 96)}${dEdge(548, 96, 518, 128)}${dEdge(548, 96, 588, 138)}${dEdge(588, 138, 566, 162)}${dEdge(588, 138, 610, 162)}
          ${dTri(478, 88, 'T1', T_DEF)}${dTri(518, 128, 'T2', T_DEF)}${dTri(566, 162, 'T3', T_DEF)}${dTri(610, 162, 'T4', T_DEF)}
          ${dNode(506, 54, 'x=10', { r: 15, ...V, fs: 8.6 })}
          ${dNode(548, 96, 'p=20', { r: 15, ...Q, fs: 8.6 })}
          ${dNode(588, 138, 'g=30', { r: 15, ...B, fs: 8.6 })}

          <text x="320" y="212" text-anchor="middle" fill="var(--svg-label-rose)" font-size="9.3" font-weight="800" font-family="var(--font-mono)">⚠ CẤM xoay p trước! Bắt buộc xoay ÔNG g trước → rồi mới xoay CHA p (ra 10→20→30).</text>
        </svg>`;
    }

    if (m === 'zigzag') {
      return `
        <svg viewBox="0 0 640 230" width="640" height="230" role="img" aria-label="Splay Tree Zig-Zag xoay Cha p trước rồi xoay Ông g">
          ${dArrowDefs('spzg')}
          <rect x="6" y="8" width="182" height="184" rx="8" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="97" y="25" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">BAN ĐẦU (gấp khúc &lt;)</text>
          ${dEdge(132, 54, 62, 102)}${dEdge(132, 54, 164, 92)}${dEdge(62, 102, 32, 138)}${dEdge(62, 102, 104, 144)}${dEdge(104, 144, 82, 168)}${dEdge(104, 144, 126, 168)}
          ${dTri(164, 92, 'T4', T_DEF)}${dTri(32, 138, 'T1', T_DEF)}${dTri(82, 168, 'T2', T_DEF)}${dTri(126, 168, 'T3', T_DEF)}
          ${dNode(132, 54, 'g=30', { r: 15, ...B, fs: 8.6 })}
          ${dNode(62, 102, 'p=10', { r: 15, ...Q, fs: 8.6 })}
          ${dNode(104, 144, 'x=20', { r: 15, ...A, fs: 8.6 })}

          <line x1="194" y1="100" x2="226" y2="100" stroke="var(--svg-stroke-amber)" stroke-width="2.4" marker-end="url(#spzg-amb)"/>
          <text x="210" y="83" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">① Xoay</text>
          <text x="210" y="93" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">CHA p</text>

          <rect x="230" y="8" width="182" height="184" rx="8" fill="none" stroke="var(--svg-stroke-cyan)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="321" y="25" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU ①: Duỗi thẳng /</text>
          ${dEdge(358, 54, 316, 96)}${dEdge(358, 54, 386, 88)}${dEdge(316, 96, 276, 138)}${dEdge(316, 96, 346, 128)}${dEdge(276, 138, 254, 162)}${dEdge(276, 138, 298, 162)}
          ${dTri(386, 88, 'T4', T_DEF)}${dTri(346, 128, 'T3', T_DEF)}${dTri(254, 162, 'T1', T_DEF)}${dTri(298, 162, 'T2', T_DEF)}
          ${dNode(358, 54, 'g=30', { r: 15, ...B, fs: 8.6 })}
          ${dNode(316, 96, 'x=20', { r: 15, ...A, fs: 8.6 })}
          ${dNode(276, 138, 'p=10', { r: 15, ...Q, fs: 8.6 })}

          <line x1="418" y1="100" x2="450" y2="100" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#spzg-em)"/>
          <text x="434" y="83" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">② Xoay</text>
          <text x="434" y="93" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.4" font-weight="800" font-family="var(--font-mono)">ÔNG g</text>

          <rect x="454" y="8" width="180" height="184" rx="8" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>
          <text x="544" y="25" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU ②: Giống AVL LR!</text>
          ${dEdge(544, 66, 498, 118)}${dEdge(544, 66, 590, 118)}
          ${dEdge(498, 118, 476, 150)}${dEdge(498, 118, 520, 150)}${dEdge(590, 118, 568, 150)}${dEdge(590, 118, 612, 150)}
          ${dTri(476, 150, 'T1', T_DEF)}${dTri(520, 150, 'T2', T_DEF)}${dTri(568, 150, 'T3', T_DEF)}${dTri(612, 150, 'T4', T_DEF)}
          ${dNode(544, 66, 'x=20', { r: 15, ...V, fs: 8.6 })}
          ${dNode(498, 118, 'p=10', { r: 15, ...Q, fs: 8.6 })}
          ${dNode(590, 118, 'g=30', { r: 15, ...B, fs: 8.6 })}

          <text x="320" y="212" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.3" font-weight="800" font-family="var(--font-mono)">Zig-Zag giống xoay kép AVL: xoay CHA p trước → rồi xoay ÔNG g (x lên giữa p, g).</text>
        </svg>`;
    }

    if (m === 'zig') {
      return `
        <svg viewBox="0 0 540 220" width="540" height="220" role="img" aria-label="Splay Tree phép Zig đơn khi x là con trực tiếp của gốc">
          ${dArrowDefs('spz')}
          <rect x="16" y="10" width="210" height="162" rx="8" fill="none" stroke="var(--svg-stroke-cyan)" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="121" y="28" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">TRƯỚC: x là con gốc p</text>
          ${dEdge(134, 64, 86, 108)}${dEdge(134, 64, 180, 108)}${dEdge(86, 108, 58, 140)}${dEdge(86, 108, 114, 140)}
          ${dTri(180, 108, 'T3', T_DEF)}${dTri(58, 140, 'T1', T_DEF)}${dTri(114, 140, 'T2', T_DEF)}
          ${dNode(134, 64, 'p=20', { r: 16, ...B, fs: 8.8 })}
          ${dNode(86, 108, 'x=10', { r: 16, ...A, fs: 8.8 })}

          <line x1="236" y1="92" x2="302" y2="92" stroke="var(--svg-stroke-emerald)" stroke-width="2.6" marker-end="url(#spz-em)"/>
          <text x="269" y="79" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">1× Zig (Phải)</text>
          <text x="269" y="110" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.6" font-family="var(--font-mono)">(hoặc Zag nếu phải)</text>

          <rect x="314" y="10" width="210" height="162" rx="8" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>
          <text x="419" y="28" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">SAU: x lên làm GỐC!</text>
          ${dEdge(404, 64, 358, 108)}${dEdge(404, 64, 452, 108)}${dEdge(452, 108, 424, 140)}${dEdge(452, 108, 480, 140)}
          ${dTri(358, 108, 'T1', T_DEF)}${dTri(424, 140, 'T2', T_DEF)}${dTri(480, 140, 'T3', T_DEF)}
          ${dNode(404, 64, 'x=10', { r: 16, ...V, fs: 8.8 })}
          ${dNode(452, 108, 'p=20', { r: 16, ...B, fs: 8.8 })}

          <text x="270" y="191" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.6" font-weight="800" font-family="var(--font-mono)">Chỉ dùng khi không còn ông nội (cha p là gốc)</text>
          <text x="270" y="207" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.4" font-weight="700" font-family="var(--font-mono)">T2 chuyển từ con phải x sang con trái p!</text>
        </svg>`;
    }

    // 'all' summary comparing Zig-Zig vs Zig-Zag vs Zig
    return `
      <svg viewBox="0 0 640 206" width="640" height="206" role="img" aria-label="So sánh 3 nhóm phép xoay Splay Tree: Zig-Zig, Zig-Zag và Zig">
        ${dArrowDefs('spall')}
        <!-- Zig-Zig -->
        <rect x="8" y="10" width="204" height="162" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/>
        <text x="110" y="29" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Zig-Zig (Thẳng /)</text>
        ${dEdge(68, 56, 46, 86)}${dEdge(46, 86, 26, 116)}
        ${dNode(68, 56, '30', { r: 11, ...B, fs: 8.4 })}${dNode(46, 86, '20', { r: 11, ...Q, fs: 8.4 })}${dNode(26, 116, '10', { r: 11, ...A, fs: 8.4 })}
        <line x1="84" y1="88" x2="118" y2="88" stroke="var(--svg-stroke-rose)" stroke-width="2" marker-end="url(#spall-rs)"/>
        ${dEdge(142, 56, 164, 86)}${dEdge(164, 86, 184, 116)}
        ${dNode(142, 56, '10', { r: 11, ...V, fs: 8.4 })}${dNode(164, 86, '20', { r: 11, ...Q, fs: 8.4 })}${dNode(184, 116, '30', { r: 11, ...B, fs: 8.4 })}
        <text x="110" y="146" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9" font-weight="800" font-family="var(--font-mono)">① Xoay ÔNG g → ② CHA p</text>
        <text x="110" y="160" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.4" font-family="var(--font-mono)">(Lật ngược hoàn toàn!)</text>

        <!-- Zig-Zag -->
        <rect x="218" y="10" width="204" height="162" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/>
        <text x="320" y="29" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Zig-Zag (Gấp khúc &lt;)</text>
        ${dEdge(276, 56, 244, 86)}${dEdge(244, 86, 270, 116)}
        ${dNode(276, 56, '30', { r: 11, ...B, fs: 8.4 })}${dNode(244, 86, '10', { r: 11, ...Q, fs: 8.4 })}${dNode(270, 116, '20', { r: 11, ...A, fs: 8.4 })}
        <line x1="294" y1="88" x2="328" y2="88" stroke="var(--svg-stroke-amber)" stroke-width="2" marker-end="url(#spall-amb)"/>
        ${dEdge(368, 66, 344, 108)}${dEdge(368, 66, 392, 108)}
        ${dNode(368, 66, '20', { r: 11, ...V, fs: 8.4 })}${dNode(344, 108, '10', { r: 11, ...Q, fs: 8.4 })}${dNode(392, 108, '30', { r: 11, ...B, fs: 8.4 })}
        <text x="320" y="146" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9" font-weight="800" font-family="var(--font-mono)">① Xoay CHA p → ② ÔNG g</text>
        <text x="320" y="160" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.4" font-family="var(--font-mono)">(Giống xoay kép AVL LR/RL)</text>

        <!-- Zig -->
        <rect x="428" y="10" width="204" height="162" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/>
        <text x="530" y="29" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Zig / Zag (Cạnh gốc)</text>
        ${dEdge(488, 66, 462, 106)}
        ${dNode(488, 66, '20', { r: 11, ...B, fs: 8.4 })}${dNode(462, 106, '10', { r: 11, ...A, fs: 8.4 })}
        <line x1="504" y1="88" x2="536" y2="88" stroke="var(--svg-stroke-emerald)" stroke-width="2" marker-end="url(#spall-em)"/>
        ${dEdge(562, 66, 592, 106)}
        ${dNode(562, 66, '10', { r: 11, ...V, fs: 8.4 })}${dNode(592, 106, '20', { r: 11, ...B, fs: 8.4 })}
        <text x="530" y="146" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9" font-weight="800" font-family="var(--font-mono)">Xoay đơn 1 lần tại gốc</text>
        <text x="530" y="160" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.4" font-family="var(--font-mono)">(Khi không còn ông nội g)</text>

        <text x="320" y="192" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.8" font-weight="800" font-family="var(--font-mono)">Bấm tab Zig-Zig / Zig-Zag / Zig ở trên để xem đủ bước trung gian &amp; cây con T1..T4!</text>
      </svg>`;
  }

  /* -------------------- INTERACTIVE SVG BUILDER: LINKED LIST (SLL INS / DEL / DLL INS) -------------------- */
  function buildLinkedListSVG(mode) {
    const m = mode || 'sll-ins';
    if (m === 'sll-del') {
      return `
        <svg viewBox="0 0 500 188" width="500" height="188" role="img" aria-label="Xóa nút trên Singly Linked List an toàn">
          ${dArrowDefs('lldel')}
          <rect x="26" y="66" width="94" height="38" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="73" y="89" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">prev (10)</text>
          <rect x="198" y="66" width="104" height="38" rx="7" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2.2" stroke-dasharray="4 2"/>
          <text x="250" y="83" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">q (20) ✗</text>
          <text x="250" y="97" text-anchor="middle" fill="var(--svg-node-text)" font-size="8.8" font-weight="700" font-family="var(--font-mono)" opacity="0.88">② delete q;</text>
          <rect x="378" y="66" width="96" height="38" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="426" y="89" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">next (30)</text>
          <line x1="120" y1="85" x2="192" y2="85" stroke="var(--svg-stroke-rose)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#lldel-rs)"/>
          <line x1="302" y1="85" x2="372" y2="85" stroke="var(--svg-stroke-rose)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#lldel-rs)"/>
          <path d="M 74 64 Q 250 10 420 60" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.6" marker-end="url(#lldel-em)"/>
          <text x="250" y="24" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.8" font-weight="800" font-family="var(--font-mono)">① q = prev-&gt;next;  prev-&gt;next = q-&gt;next;</text>
          <text x="250" y="134" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.8" font-weight="800" font-family="var(--font-mono)">⚠ Nếu delete q trước khi nối tắt → mất đuôi 30!</text>
          <text x="250" y="156" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.4" font-weight="700" font-family="var(--font-mono)">Trường hợp biên: Xóa head / tail (hoặc list 1 nút)</text>
          <text x="250" y="172" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.4" font-weight="700" font-family="var(--font-mono)">→ nhớ cập nhật lại cả head &amp; tail!</text>
        </svg>`;
    }
    if (m === 'dll-ins') {
      return `
        <svg viewBox="0 0 540 206" width="540" height="206" role="img" aria-label="Chèn nút giữa Doubly Linked List theo 4 bước con trỏ">
          ${dArrowDefs('dlli')}
          <rect x="20" y="34" width="102" height="38" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="71" y="57" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">prev (10)</text>
          <rect x="418" y="34" width="102" height="38" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="469" y="57" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">next (30)</text>
          <rect x="218" y="114" width="104" height="38" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.4"/>
          <text x="270" y="137" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">p (20)</text>
          <!-- Old dashed links -->
          <line x1="122" y1="45" x2="412" y2="45" stroke="var(--svg-stroke-rose)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#dlli-rs)"/>
          <line x1="418" y1="61" x2="128" y2="61" stroke="var(--svg-stroke-rose)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#dlli-rs)"/>
          <text x="270" y="34" text-anchor="middle" fill="var(--svg-label-rose)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">✗ Hai dây cũ bị thay sau cùng (Bước ③, ④)</text>
          <!-- ① p->next = prev->next -->
          <path d="M 322 126 Q 380 120 434 76" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.2" marker-end="url(#dlli-em)"/>
          <text x="396" y="122" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">① p-&gt;next</text>
          <!-- ② p->prev = prev -->
          <path d="M 218 126 Q 156 120 106 76" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.2" marker-end="url(#dlli-em)"/>
          <text x="142" y="122" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">② p-&gt;prev</text>
          <!-- ③ next->prev = p -->
          <path d="M 454 74 Q 446 150 328 142" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#dlli-amb)"/>
          <text x="418" y="156" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">③ next-&gt;prev = p</text>
          <!-- ④ prev->next = p -->
          <path d="M 86 74 Q 96 150 212 142" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#dlli-amb)"/>
          <text x="122" y="156" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">④ prev-&gt;next = p</text>
          <text x="270" y="178" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.6" font-weight="800" font-family="var(--font-mono)">Quy tắc nhớ: Gán 2 tay của nút mới p TRƯỚC (①, ②)</text>
          <text x="270" y="194" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.4" font-weight="700" font-family="var(--font-mono)">rồi mới sửa 2 nút láng giềng next &amp; prev (③, ④)!</text>
        </svg>`;
    }
    // default 'sll-ins'
    return `
      <svg viewBox="0 0 500 170" width="500" height="170" role="img" aria-label="Quy tắc nối mới trước cắt cũ Linked List">
        ${dArrowDefs('slli')}
        <rect x="40" y="34" width="90" height="36" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
        <text x="85" y="56" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">prev (10)</text>
        <rect x="355" y="34" width="105" height="36" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
        <text x="407" y="56" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">next (30)</text>
        <rect x="198" y="108" width="96" height="36" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.4"/>
        <text x="246" y="130" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">p (20)</text>
        <line x1="130" y1="52" x2="350" y2="52" stroke="var(--svg-stroke-rose)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#slli-rs)"/>
        <text x="244" y="44" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">✗ Cắt sau ở Bước ②</text>
        <path d="M 294 124 Q 350 120 385 74" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.5" marker-end="url(#slli-em)"/>
        <text x="396" y="114" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">① p-&gt;next = prev-&gt;next</text>
        <path d="M 96 70 Q 112 122 192 126" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.5" marker-end="url(#slli-amb)"/>
        <text x="98" y="136" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">② prev-&gt;next = p</text>
      </svg>`;
  }

  /* -------------------- INTERACTIVE SVG BUILDER: BST DELETE (3 CASES) -------------------- */
  function buildBSTDeleteSVG(mode) {
    if (mode === 'all') {
      return `
        <svg viewBox="0 0 600 186" width="600" height="186" role="img" aria-label="3 trường hợp xóa nút BST: 0 con, 1 con, 2 con">
          ${dArrowDefs('bst3c')}
          <!-- Case 1: 0 child -->
          <rect x="8" y="10" width="186" height="166" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.5"/>
          <text x="101" y="30" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">TH1: Nút LÁ (0 con)</text>
          ${dEdge(101, 66, 62, 114)}${dEdge(101, 66, 140, 114, { stroke: 'var(--svg-stroke-rose)', dash: '3 2' })}
          ${dNode(101, 66, '50', { r: 14, fs: 10 })}
          ${dNode(62, 114, '30', { r: 13, fs: 9.5 })}
          ${dNode(140, 114, '70✗', { r: 14, fill: 'var(--svg-node-danger)', stroke: 'var(--svg-stroke-rose)', fs: 9 })}
          <text x="101" y="152" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">Gán cha→right = NULL</text>
          <text x="101" y="165" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.6" font-family="var(--font-mono)">rồi delete(70)</text>

          <!-- Case 2: 1 child -->
          <rect x="207" y="10" width="186" height="166" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.5"/>
          <text x="300" y="30" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">TH2: Có 1 CON</text>
          ${dEdge(272, 58, 316, 94, { stroke: 'var(--svg-stroke-rose)', dash: '3 2' })}${dEdge(316, 94, 344, 130, { stroke: 'var(--svg-stroke-rose)', dash: '3 2' })}
          <path d="M 284 62 Q 350 66 348 112" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.2" marker-end="url(#bst3c-em)"/>
          ${dNode(272, 58, '50', { r: 13, fs: 9.5 })}
          ${dNode(316, 94, '70✗', { r: 13, fill: 'var(--svg-node-danger)', stroke: 'var(--svg-stroke-rose)', fs: 9 })}
          ${dNode(344, 130, '80', { r: 13, fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)', fs: 9.5 })}
          <text x="300" y="154" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">Nối tắt 50 → 80</text>
          <text x="300" y="167" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.6" font-family="var(--font-mono)">(Kéo con duy nhất lên thay)</text>

          <!-- Case 3: 2 children -->
          <rect x="406" y="10" width="186" height="166" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/>
          <text x="499" y="30" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">TH3: Đủ 2 CON (HCMUT)</text>
          ${dEdge(499, 60, 456, 98, { stroke: 'var(--svg-stroke-amber)', sw: 2.2 })}${dEdge(499, 60, 544, 98)}
          ${dEdge(456, 98, 492, 130, { stroke: 'var(--svg-stroke-amber)', sw: 2.2, dash: '3 2' })}
          <path d="M 502 114 Q 518 88 511 72" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2" marker-end="url(#bst3c-em)"/>
          ${dNode(499, 60, '50✗', { r: 13.5, fill: 'var(--svg-node-danger)', stroke: 'var(--svg-stroke-rose)', fs: 9 })}
          ${dNode(456, 98, '30', { r: 12.5, fill: 'var(--svg-node-active)', stroke: 'var(--svg-stroke-amber)', fs: 9 })}
          ${dNode(544, 98, '70', { r: 12.5, fs: 9 })}
          ${dNode(492, 130, '45★', { r: 13.5, fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)', fs: 8.8 })}
          <text x="499" y="154" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">Thay bằng Max-Left (45)</text>
          <text x="499" y="167" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.6" font-family="var(--font-mono)">(1 Trái → Hết Phải!)</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 500 176" width="500" height="176" role="img" aria-label="Quy tắc 1 Trái Hết Phải xóa nút 2 con BST">
        ${dArrowDefs('bst2c')}
        <line x1="230" y1="36" x2="140" y2="86" stroke="var(--svg-stroke-amber)" stroke-width="2.6"/>
        <line x1="230" y1="36" x2="320" y2="86" stroke="var(--svg-edge)" stroke-width="1.8"/>
        <line x1="140" y1="86" x2="88" y2="142" stroke="var(--svg-edge)" stroke-width="1.8"/>
        <line x1="140" y1="86" x2="195" y2="142" stroke="var(--svg-stroke-amber)" stroke-width="2.6"/>
        <line x1="195" y1="142" x2="255" y2="142" stroke="var(--svg-stroke-amber)" stroke-width="2.6" stroke-dasharray="4 3"/>
        <circle cx="230" cy="36" r="19" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2.6"/><text x="230" y="40" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">50 ✗</text>
        <circle cx="140" cy="86" r="17" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="140" y="90" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">30</text>
        <circle cx="320" cy="86" r="17" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="320" y="90" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">70</text>
        <circle cx="88" cy="142" r="16" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="88" y="146" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">20</text>
        <circle cx="195" cy="142" r="16" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="195" y="146" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">40</text>
        <circle cx="266" cy="142" r="18" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.6"/><text x="266" y="146" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">45 ★</text>
        <path d="M 276 122 Q 290 66 254 42" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" stroke-dasharray="4 3" marker-end="url(#bst2c-em)"/>
        <text x="148" y="54" text-anchor="end" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">① 1 bước TRÁI</text>
        <text x="134" y="119" text-anchor="end" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">② Hết PHẢI →</text>
        <text x="404" y="52" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">③ Bốc 45 thay lên 50!</text>
        <text x="404" y="68" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">(45 là Max-Left Predecessor)</text>
      </svg>`;
  }

  /* -------------------- INTERACTIVE SVG BUILDER: B-TREE DELETE (BORROW / MERGE) -------------------- */
  function buildBTreeDeleteSVG(mode) {
    if (mode === 'merge') {
      return `
        <svg viewBox="0 0 560 176" width="560" height="176" role="img" aria-label="Hợp nhất Merge trên B-Tree khi cả hai anh em đều tối thiểu">
          ${dArrowDefs('btm')}
          <!-- Before -->
          <rect x="8" y="10" width="248" height="132" rx="8" fill="none" stroke="var(--svg-stroke-rose)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="132" y="27" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10" font-weight="800" font-family="var(--font-mono)">TRƯỚC: Cả 2 anh em không dư khóa</text>
          ${dEdge(112, 64, 68, 102)}${dEdge(150, 64, 196, 102)}
          <rect x="88" y="38" width="88" height="28" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/>
          <text x="132" y="56" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">20  |  40</text>
          <rect x="24" y="102" width="88" height="28" rx="6" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/>
          <text x="68" y="120" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Thiếu: [?]</text>
          <rect x="150" y="102" width="92" height="28" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <text x="196" y="120" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">[30] (min)</text>
          <path d="M 106 68 L 106 96" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#btm-amb)"/>
          <rect x="112" y="75" width="56" height="16" rx="4" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1"/>
          <text x="140" y="86" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8" font-weight="800" font-family="var(--font-mono)">Kéo 20 ↓</text>

          <line x1="264" y1="80" x2="296" y2="80" stroke="var(--svg-stroke-emerald)" stroke-width="2.5" marker-end="url(#btm-em)"/>
          <text x="280" y="68" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.8" font-weight="800" font-family="var(--font-mono)">MERGE</text>

          <!-- After -->
          <rect x="304" y="10" width="248" height="132" rx="8" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.4"/>
          <text x="428" y="27" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">SAU: Gộp thành 1 nút duy nhất!</text>
          ${dEdge(416, 66, 408, 102)}
          <rect x="394" y="38" width="68" height="28" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <text x="428" y="56" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">[40]</text>
          <rect x="342" y="102" width="132" height="28" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/>
          <text x="408" y="120" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">10 | 20 | 30</text>
          <text x="280" y="160" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.4" font-weight="800" font-family="var(--font-mono)">Cha mất khóa 20 → nhớ kiểm tra Underflow tiếp ở Cha (có thể giảm chiều cao cây!)</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 500 156" width="500" height="156" role="img" aria-label="Mượn khóa xoay qua cầu Cha trong B-Tree">
        ${dArrowDefs('btbw')}
        <rect x="208" y="18" width="84" height="32" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/>
        <text x="250" y="38" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Cha: [20]</text>
        <rect x="44" y="96" width="124" height="34" rx="6" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/>
        <text x="106" y="117" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">Thiếu: [10 | ?]</text>
        <rect x="316" y="96" width="146" height="34" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
        <text x="389" y="117" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">Dư: [25 | 30 | 35]</text>
        <path d="M 204 38 Q 134 42 124 92" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.4" marker-end="url(#btbw-amb)"/>
        <text x="122" y="64" text-anchor="end" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">① Kéo 20 xuống</text>
        <path d="M 352 94 Q 344 46 296 38" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#btbw-em)"/>
        <text x="360" y="64" text-anchor="start" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">② Đẩy 25 lên Cha</text>
        <text x="250" y="148" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Kết quả: Trái [10, 20]  &lt;  Cha [25]  &lt;  Phải [30, 35] ✓</text>
      </svg>`;
  }

  /* -------------------- INTERACTIVE SVG BUILDER: SHELL / MERGE / LOMUTO vs HOARE -------------------- */
  function buildSortingDeepSVG(mode) {
    if (mode === 'merge') {
      return `
        <svg viewBox="0 0 560 210" width="560" height="210" role="img" aria-label="Cơ chế trộn Merge 2 mảng con đã sắp xếp bằng 2 con trỏ i và j">
          ${dArrowDefs('mrg')}
          <text x="140" y="22" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Nửa TRÁI (đã tăng)</text>
          <text x="420" y="22" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Nửa PHẢI (đã tăng)</text>
          <!-- Left array -->
          <rect x="64" y="34" width="48" height="32" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="88" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">3</text>
          <rect x="116" y="34" width="48" height="32" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="140" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">12</text>
          <rect x="168" y="34" width="48" height="32" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="192" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">25</text>
          <text x="140" y="84" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">↑ i (đang so 12)</text>
          <!-- Right array -->
          <rect x="344" y="34" width="48" height="32" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="368" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">7</text>
          <rect x="396" y="34" width="48" height="32" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="420" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">19</text>
          <rect x="448" y="34" width="48" height="32" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="472" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">30</text>
          <text x="368" y="84" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">↑ j (7 &lt; 12!)</text>
          <!-- Merge arrows -->
          <path d="M 368 88 Q 310 112 222 126" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#mrg-amb)"/>
          <!-- Result -->
          <rect x="108" y="128" width="54" height="34" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="135" y="149" text-anchor="middle" fill="var(--svg-node-text)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">3 ✓</text>
          <rect x="168" y="128" width="54" height="34" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.4"/><text x="195" y="149" text-anchor="middle" fill="var(--svg-node-text)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">7</text>
          <rect x="228" y="128" width="54" height="34" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="3 2"/><text x="255" y="149" text-anchor="middle" fill="var(--svg-node-text)" opacity="0.55" font-size="10.5" font-weight="700" font-family="var(--font-mono)">?</text>
          <rect x="288" y="128" width="54" height="34" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="3 2"/><text x="315" y="149" text-anchor="middle" fill="var(--svg-node-text)" opacity="0.55" font-size="10.5" font-weight="700" font-family="var(--font-mono)">?</text>
          <rect x="348" y="128" width="54" height="34" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="3 2"/><text x="375" y="149" text-anchor="middle" fill="var(--svg-node-text)" opacity="0.55" font-size="10.5" font-weight="700" font-family="var(--font-mono)">?</text>
          <rect x="408" y="128" width="54" height="34" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="3 2"/><text x="435" y="149" text-anchor="middle" fill="var(--svg-node-text)" opacity="0.55" font-size="10.5" font-weight="700" font-family="var(--font-mono)">?</text>
          <text x="280" y="182" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.6" font-weight="800" font-family="var(--font-mono)">Dùng L[i] ≤ R[j] (có dấu =) ⇒ GIỮ ỔN ĐỊNH (Stable)!</text>
          <text x="280" y="198" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.4" font-weight="700" font-family="var(--font-mono)">Thời gian: O(n log n) mọi trường hợp · RAM phụ: O(n)</text>
        </svg>`;
    }
    if (mode === 'lomuto-hoare') {
      return `
        <svg viewBox="0 0 580 184" width="580" height="184" role="img" aria-label="So sánh phân hoạch QuickSort Lomuto và Hoare">
          <!-- Lomuto -->
          <rect x="8" y="10" width="276" height="162" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/>
          <text x="146" y="30" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">LOMUTO (1 chiều → Pivot CUỐI)</text>
          <rect x="26" y="54" width="76" height="36" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="64" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">≤ pivot</text>
          <rect x="106" y="54" width="76" height="36" rx="5" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.6"/><text x="144" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">&gt; pivot</text>
          <rect x="186" y="54" width="44" height="36" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4" stroke-dasharray="3 2"/><text x="208" y="76" text-anchor="middle" fill="var(--svg-node-text)" opacity="0.55" font-size="10" font-weight="700" font-family="var(--font-mono)">?</text>
          <rect x="234" y="54" width="34" height="36" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="251" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">P</text>
          <text x="104" y="108" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.2" font-weight="800" font-family="var(--font-mono)">↑ i</text>
          <text x="186" y="108" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.2" font-weight="800" font-family="var(--font-mono)">↑ j (→)</text>
          <text x="146" y="136" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9" font-family="var(--font-mono)">Cuối pass: swap(a[i+1], P) → P đúng vị trí!</text>
          <text x="146" y="154" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9" font-weight="700" font-family="var(--font-mono)">Đệ quy: [lo..p-1] và [p+1..hi]</text>

          <!-- Hoare -->
          <rect x="296" y="10" width="276" height="162" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/>
          <text x="434" y="30" text-anchor="middle" fill="var(--svg-label-amber)" font-size="11" font-weight="800" font-family="var(--font-mono)">HOARE (2 đầu ←→ Pivot ĐẦU)</text>
          <rect x="314" y="54" width="34" height="36" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="331" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">P</text>
          <rect x="352" y="54" width="76" height="36" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="390" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">≤ pivot</text>
          <rect x="432" y="54" width="44" height="36" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4" stroke-dasharray="3 2"/><text x="454" y="76" text-anchor="middle" fill="var(--svg-node-text)" opacity="0.55" font-size="10" font-weight="700" font-family="var(--font-mono)">?</text>
          <rect x="480" y="54" width="76" height="36" rx="5" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.6"/><text x="518" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">≥ pivot</text>
          <text x="410" y="108" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.2" font-weight="800" font-family="var(--font-mono)">i →</text>
          <text x="492" y="108" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.2" font-weight="800" font-family="var(--font-mono)">← j</text>
          <text x="434" y="136" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9" font-family="var(--font-mono)">Dừng khi i ≥ j · Swap ít hơn Lomuto ~3×!</text>
          <text x="434" y="154" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9" font-weight="700" font-family="var(--font-mono)">Đệ quy: [lo..j] và [j+1..hi] (chuẩn HCMUT)</text>
        </svg>`;
    }
    // default 'shell'
    return `
      <svg viewBox="0 0 560 176" width="560" height="176" role="img" aria-label="Nhóm phần tử cách đều k=3 trong Shell Sort">
        <text x="280" y="22" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Shell Sort k = 3: Gom 3 nhóm xen kẽ rồi Insertion Sort từng nhóm!</text>
        <!-- Indices 0..6 -->
        <rect x="34" y="54" width="64" height="36" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/><text x="66" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">15</text><text x="66" y="48" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.6" font-family="var(--font-mono)">[0] G1</text>
        <rect x="106" y="54" width="64" height="36" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="138" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">9</text><text x="138" y="48" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.6" font-family="var(--font-mono)">[1] G2</text>
        <rect x="178" y="54" width="64" height="36" rx="6" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="2"/><text x="210" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">7</text><text x="210" y="48" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="8.6" font-family="var(--font-mono)">[2] G3</text>
        <rect x="250" y="54" width="64" height="36" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/><text x="282" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">8</text><text x="282" y="48" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.6" font-family="var(--font-mono)">[3] G1</text>
        <rect x="322" y="54" width="64" height="36" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="354" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">20</text><text x="354" y="48" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.6" font-family="var(--font-mono)">[4] G2</text>
        <rect x="394" y="54" width="64" height="36" rx="6" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="2"/><text x="426" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">-1</text><text x="426" y="48" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="8.6" font-family="var(--font-mono)">[5] G3</text>
        <rect x="466" y="54" width="64" height="36" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/><text x="498" y="76" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">4</text><text x="498" y="48" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="8.6" font-family="var(--font-mono)">[6] G1</text>
        <!-- Arches linking G1 -->
        <path d="M 66 92 Q 174 128 282 92" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <path d="M 282 92 Q 390 128 498 92" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="280" y="132" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.8" font-weight="800" font-family="var(--font-mono)">G1 {15,8,4} → {4,8,15} · G2 {9,20} → {9,20} · G3 {7,-1} → {-1,7}</text>
        <rect x="118" y="142" width="324" height="24" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.5"/>
        <text x="280" y="158" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Sau pass k=3: [ 4, 9, -1, 8, 20, 7, 15 ]</text>
      </svg>`;
  }

  /* -------------------- INTERACTIVE SVG BUILDER: GRAPH NEGATIVE WEIGHT & FLOYD -------------------- */
  function buildGraphNegSVG(mode) {
    if (mode === 'floyd') {
      return `
        <svg viewBox="0 0 540 164" width="540" height="164" role="img" aria-label="Công thức tam giác Floyd-Warshall qua đỉnh trung gian k">
          ${dArrowDefs('flw')}
          <line x1="90" y1="112" x2="254" y2="42" stroke="var(--svg-stroke-emerald)" stroke-width="2.6" marker-end="url(#flw-em)"/>
          <line x1="286" y1="42" x2="450" y2="112" stroke="var(--svg-stroke-emerald)" stroke-width="2.6" marker-end="url(#flw-em)"/>
          <line x1="96" y1="118" x2="444" y2="118" stroke="var(--svg-stroke-rose)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#flw-rs)"/>
          ${dNode(76, 118, 'i', { r: 17, fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)' })}
          ${dNode(270, 38, 'k', { r: 17, fill: 'var(--svg-node-active)', stroke: 'var(--svg-stroke-amber)' })}
          ${dNode(464, 118, 'j', { r: 17, fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)' })}
          <text x="160" y="64" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">dist[i][k]</text>
          <text x="380" y="64" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">dist[k][j]</text>
          <text x="270" y="136" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">dist[i][j] (đường cũ đắt hơn)</text>
          <text x="270" y="155" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">Vòng ngoài BẮT BUỘC là k: d[i][j] = min(d[i][j], d[i][k] + d[k][j]) · O(V³)</text>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Phản ví dụ vì sao Dijkstra sai trên cạnh trọng số âm">
        ${dArrowDefs('djneg')}
        <line x1="94" y1="90" x2="262" y2="42" stroke="var(--svg-stroke-amber)" stroke-width="2.6" marker-end="url(#djneg-amb)"/>
        <line x1="94" y1="96" x2="262" y2="128" stroke="var(--svg-stroke-emerald)" stroke-width="2.6" marker-end="url(#djneg-em)"/>
        <line x1="278" y1="54" x2="278" y2="112" stroke="var(--svg-stroke-rose)" stroke-width="2.8" marker-end="url(#djneg-rs)"/>
        ${dNode(76, 92, 'A', { r: 17, fill: 'var(--svg-node-bg)', stroke: 'var(--svg-stroke-cyan)' })}
        ${dNode(278, 38, 'B', { r: 17, fill: 'var(--svg-node-active)', stroke: 'var(--svg-stroke-amber)' })}
        ${dNode(278, 132, 'C', { r: 17, fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)' })}
        <text x="172" y="54" text-anchor="middle" fill="var(--svg-label-amber)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">+5</text>
        <text x="172" y="128" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">+2</text>
        <text x="298" y="88" text-anchor="start" fill="var(--svg-label-rose)" font-size="12" font-weight="900" font-family="var(--font-mono)">−4</text>
        <!-- Explanation Box -->
        <rect x="334" y="22" width="194" height="122" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-rose)" stroke-width="1.5"/>
        <text x="431" y="44" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10.2" font-weight="800" font-family="var(--font-mono)">Dijkstra CHỐT SAI C!</text>
        <text x="431" y="68" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.2" font-family="var(--font-mono)">B1: d[C]=2 &lt; d[B]=5</text>
        <text x="431" y="84" text-anchor="middle" fill="var(--svg-label-rose)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">⇒ Chốt cứng C = 2!</text>
        <text x="431" y="108" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.2" font-weight="800" font-family="var(--font-mono)">Thật ra A→B→C:</text>
        <text x="431" y="126" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="900" font-family="var(--font-mono)">5 + (−4) = 1 &lt; 2 ✓</text>
        <text x="270" y="162" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">Có cạnh âm ⇒ dùng Bellman-Ford O(V·E): thư giãn toàn bộ cạnh V−1 lần</text>
        <text x="270" y="177" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">(Nếu lượt thứ V vẫn giảm được ⇒ có chu trình âm!)</text>
      </svg>`;
  }

  /* -------------------- INTERACTIVE SVG BUILDER: EULER TOUR 3-DOT BST -------------------- */
  function buildEulerTourSVG(mode) {
    // mode: 'all' | 'nlr' | 'lnr' | 'lrn'
    const m = mode || 'all';
    const showPre = m === 'all' || m === 'nlr';
    const showIn = m === 'all' || m === 'lnr';
    const showPost = m === 'all' || m === 'lrn';

    // 7-node BST: 50(30(20,40), 70(60,80))
    const nodes = [
      { k: '50', x: 250, y: 46 },
      { k: '30', x: 140, y: 112 },
      { k: '70', x: 360, y: 112 },
      { k: '20', x: 82, y: 178 },
      { k: '40', x: 198, y: 178 },
      { k: '60', x: 302, y: 178 },
      { k: '80', x: 418, y: 178 }
    ];
    const edges = [
      [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]
    ];
    const r = 18;

    // Smooth Euler-Tour outline wrapping counter-clockwise around the tree
    const tourPath =
      'M 224 22 C 190 42, 146 66, 114 96 C 78 130, 50 154, 52 182 ' +
      'C 54 206, 98 208, 110 182 C 122 156, 132 138, 140 138 ' +
      'C 148 138, 158 156, 170 182 C 182 208, 224 208, 228 182 ' +
      'C 232 154, 198 122, 172 96 C 194 78, 226 74, 250 74 ' +
      'C 274 74, 306 78, 328 96 C 302 122, 268 154, 272 182 ' +
      'C 276 208, 318 208, 330 182 C 342 156, 352 138, 360 138 ' +
      'C 368 138, 378 156, 390 182 C 402 208, 446 206, 448 182 ' +
      'C 450 154, 422 130, 386 96 C 354 66, 310 42, 276 22';

    // Vertical projection lines for InOrder (LNR) — "Chiếu thẳng xuống trục ngang!"
    const projSvg = showIn ? `
      <line x1="56" y1="226" x2="444" y2="226" stroke="var(--svg-stroke-emerald)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.8"/>
      ${nodes.map(n => `
        <line x1="${n.x}" y1="${n.y + r + 5}" x2="${n.x}" y2="224" stroke="var(--svg-stroke-emerald)" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.65"/>
        <circle cx="${n.x}" cy="226" r="3" fill="var(--svg-stroke-emerald)"/>
        <text x="${n.x}" y="242" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">${n.k}</text>
      `).join('')}
      <text x="250" y="257" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">↓ Chiếu thẳng xuống trục ngang = InOrder (LNR) tăng dần! ↓</text>
    ` : '';

    const H = showIn ? 266 : 222;
    const edgeSvg = edges.map(([a, b]) =>
      `<line x1="${nodes[a].x}" y1="${nodes[a].y}" x2="${nodes[b].x}" y2="${nodes[b].y}" stroke="var(--svg-edge)" stroke-width="2"/>`
    ).join('');

    const nodeSvg = nodes.map(n => {
      const preDot = showPre ? `<circle cx="${n.x - r - 5}" cy="${n.y}" r="5.2" fill="#38bdf8" stroke="#082f49" stroke-width="1.2"/>` : '';
      const inDot = showIn ? `<circle cx="${n.x}" cy="${n.y + r + 5}" r="5.2" fill="#34d399" stroke="#052e16" stroke-width="1.2"/>` : '';
      const postDot = showPost ? `<circle cx="${n.x + r + 5}" cy="${n.y}" r="5.2" fill="#fbbf24" stroke="#451a03" stroke-width="1.2"/>` : '';
      return `
        <g>
          <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">${n.k}</text>
          ${preDot}${inDot}${postDot}
        </g>`;
    }).join('');

    const seqText = m === 'nlr'
      ? '🔵 PreOrder (Chấm TRÁI): 50 → 30 → 20 → 40 → 70 → 60 → 80'
      : (m === 'lnr'
        ? '🟢 InOrder (Chấm DƯỚI): 20 → 30 → 40 → 50 → 60 → 70 → 80'
        : (m === 'lrn'
          ? '🟠 PostOrder (Chấm PHẢI): 20 → 40 → 30 → 60 → 80 → 70 → 50'
          : 'Đi viền từ gốc ngược chiều kim đồng hồ: 🔵 Trái=NLR · 🟢 Dưới=LNR · 🟠 Phải=LRN'));

    return `
      <svg viewBox="0 0 500 ${H}" width="500" height="${H}" role="img" aria-label="Mẹo đọc nhanh PreOrder InOrder PostOrder bằng 3 dấu chấm">
        <defs>
          <marker id="tip-et-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-violet)"/>
          </marker>
        </defs>
        <path d="${tourPath}" fill="none" stroke="var(--svg-stroke-violet)" stroke-width="2" stroke-dasharray="5 4" opacity="0.88" marker-end="url(#tip-et-arr)"/>
        <text x="196" y="18" text-anchor="end" fill="var(--svg-label-cyan)" font-size="10" font-weight="800" font-family="var(--font-mono)">▶ Bắt đầu đi viền</text>
        ${projSvg}
        ${edgeSvg}
        ${nodeSvg}
      </svg>
      <div class="teach-tip-seq-bar mono">${seqText}</div>`;
  }

  /* ==================== ALL 21 VISUAL TIPS MAPPED TO 9 MODULES ==================== */
  const TIPS = [
    /* ======================== 1. COMPLEXITY & RECURSION ======================== */
    {
      id: 'tip-cx-loops',
      moduleId: 'complexity',
      stageIds: ['cx-1', 'cx-2'],
      badge: '⚡ Nhìn hình đoán Big-O',
      title: 'Bản đồ Hình học của 4 mẫu vòng lặp lồng nhau hay ra thi nhất',
      summary: 'Thay vì giải tổng đại số dài dòng, hãy hình dung **diện tích vùng quét** của vòng lặp trong theo vòng ngoài!',
      steps: [
        '**Hình vuông (`i=0..n, j=0..n`):** $n$ hàng × $n$ cột ⇒ **$O(n^2)$**.',
        '**Tam giác (`j <= i`):** Nửa hình vuông ($1 + 2 + \\dots + n$) ⇒ vẫn **$O(n^2)$** (nhưng nhớ hệ số $\\frac{n(n+1)}{2}$ khi đề hỏi số bước chính xác!).',
        '**Cấp số nhân co lại (`i /= 2`, `j < i`):** $n + \\frac{n}{2} + \\frac{n}{4} + \\dots < 2n$ ⇒ bẫy kinh điển, chỉ là **$O(n)$** (KHÔNG phải $O(n \\log n)$!).',
        '**Chữ nhật mảnh (`i *= 2`, `j < n`):** Cao $\\log_2 n$ hàng, mỗi hàng rộng đủ $n$ ⇒ **$O(n \\log n)$**.'
      ],
      example: 'Đề hay bẫy nhất: vòng ngoài chia đôi (`i /= 2`) nhưng vòng trong phụ thuộc `i` (`j < i`) → chỉ là **$O(n)$**, còn vòng trong cố định `j < n` mới là **$O(n \\log n)$**!',
      svg: `
        <svg viewBox="0 0 500 170" width="500" height="170" role="img" aria-label="4 mẫu hình học Big-O vòng lặp">
          <!-- 1. Square O(n^2) -->
          <rect x="14" y="24" width="104" height="92" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-rose)" stroke-width="1.8"/>
          <rect x="34" y="42" width="64" height="54" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.4"/>
          <text x="66" y="73" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">n × n</text>
          <text x="66" y="136" text-anchor="middle" fill="var(--svg-label-rose)" font-size="11" font-weight="800" font-family="var(--font-mono)">O(n²)</text>
          <text x="66" y="152" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">i:0..n, j:0..n</text>

          <!-- 2. Triangle O(n^2) -->
          <rect x="136" y="24" width="104" height="92" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <polygon points="156,96 220,96 156,42" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.4"/>
          <text x="178" y="88" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">n²/2</text>
          <text x="188" y="136" text-anchor="middle" fill="var(--svg-label-amber)" font-size="11" font-weight="800" font-family="var(--font-mono)">O(n²)</text>
          <text x="188" y="152" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">j &lt;= i (Tam giác)</text>

          <!-- 3. Halving O(n) -->
          <rect x="258" y="24" width="104" height="92" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/>
          <rect x="272" y="40" width="76" height="12" rx="2" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.2"/>
          <rect x="272" y="56" width="38" height="12" rx="2" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.2"/>
          <rect x="272" y="72" width="19" height="12" rx="2" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.2"/>
          <rect x="272" y="88" width="10" height="12" rx="2" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.2"/>
          <text x="330" y="80" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">&lt; 2n</text>
          <text x="310" y="136" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">O(n) ★ BẪY!</text>
          <text x="310" y="152" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">i/=2, j &lt; i</text>

          <!-- 4. Log*N -->
          <rect x="380" y="24" width="106" height="92" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <rect x="394" y="40" width="78" height="11" rx="2" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-cyan)" stroke-width="1.1"/>
          <rect x="394" y="56" width="78" height="11" rx="2" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-cyan)" stroke-width="1.1"/>
          <rect x="394" y="72" width="78" height="11" rx="2" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-cyan)" stroke-width="1.1"/>
          <rect x="394" y="88" width="78" height="11" rx="2" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-cyan)" stroke-width="1.1"/>
          <text x="433" y="136" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">O(n log n)</text>
          <text x="433" y="152" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">i*=2, j &lt; n</text>
        </svg>`
    },
    {
      id: 'tip-cx-stack-order',
      moduleId: 'complexity',
      stageIds: ['cx-3', 'cx-4'],
      badge: '🥞 Mẹo Truy vết Đệ quy',
      title: 'Quy tắc "Mũi tên Đi xuống vs Đi lên" — Đọc kết quả lệnh `cout` không bao giờ nhầm',
      summary: 'Khi đề thi cho 1 hàm đệ quy hỏi in ra dãy gì, chỉ cần nhìn xem lệnh `cout` nằm **TRÊN** hay **DƯỚI** dòng gọi đệ quy!',
      steps: [
        '**`cout` nằm TRÊN lời gọi đệ quy:** Chạy ngay trên **đường đi XUỐNG** → in **XUÔI** từ tham số ban đầu về Base Case.',
        '**`cout` nằm DƯỚI lời gọi đệ quy:** Bị "cất trong ngăn xếp" chờ Base Case xong mới chạy trên **đường đi LÊN** → in **NGƯỢC** từ Base Case trở ra gốc!',
        '**Mẹo không gian RAM:** Đếm **độ sâu nhánh sâu nhất** (chiều cao Stack), KHÔNG đếm tổng số nút cây gọi (`fibo(n)` có $O(2^n)$ lời gọi nhưng RAM chỉ $O(n)$!).'
      ],
      example: '`func(6)`: nếu `cout << n%2;` đặt **sau** `func(n/2)` → đi xuống cất `0, 1, 1`, quay lên in ngược thành **`110`** (chính xác nhị phân của 6!).',
      svg: `
        <svg viewBox="0 0 500 178" width="500" height="178" role="img" aria-label="Đi xuống in xuôi vs Quay lên in ngược">
          <defs>
            <marker id="tip-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-cyan)"/></marker>
            <marker id="tip-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
          </defs>
          <!-- Stack frames -->
          <rect x="175" y="14" width="150" height="30" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <text x="250" y="33" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">func(6)  [dư 0]</text>
          <rect x="175" y="56" width="150" height="30" rx="6" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.8"/>
          <text x="250" y="75" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">func(3)  [dư 1]</text>
          <rect x="175" y="98" width="150" height="30" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <text x="250" y="117" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">func(1)  [dư 1]</text>
          <rect x="190" y="140" width="120" height="26" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <text x="250" y="157" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">func(0) → RETURN</text>

          <!-- Down arrow (Pre-order) -->
          <line x1="142" y1="22" x2="142" y2="148" stroke="var(--svg-stroke-cyan)" stroke-width="2.5" marker-end="url(#tip-dn)"/>
          <text x="72" y="54" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">cout TRÊN</text>
          <text x="72" y="70" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10" font-family="var(--font-mono)">In lúc ĐI XUỐNG</text>
          <text x="72" y="90" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="12" font-weight="800" font-family="var(--font-mono)">→ 0 1 1</text>

          <!-- Up arrow (Post-order) -->
          <line x1="358" y1="150" x2="358" y2="24" stroke="var(--svg-stroke-emerald)" stroke-width="2.5" marker-end="url(#tip-up)"/>
          <text x="430" y="54" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">cout DƯỚI</text>
          <text x="430" y="70" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10" font-family="var(--font-mono)">In lúc QUAY LÊN</text>
          <text x="430" y="90" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="12" font-weight="800" font-family="var(--font-mono)">→ 1 1 0 ✓</text>
        </svg>`
    },

    /* ======================== 2. LINEAR STRUCTURES ======================== */
    {
      id: 'tip-lin-pointer',
      moduleId: 'linear',
      stageIds: ['lin-1', 'lin-2'],
      badge: '✂️ Bất biến Con trỏ',
      title: 'Quy tắc vàng Chèn Linked List: "Nối nút MỚI trước, bẻ dây CŨ sau!"',
      summary: '90% lỗi mất đuôi danh sách (hoặc vòng lặp vô hạn) khi code Linked List đến từ việc gán `prev->next = newNode` quá sớm!',
      steps: [
        '**Bước ① (An toàn):** Gán con trỏ của **nút mới `p`** bám vào phần đuôi trước: **`p->next = prev->next;`**. Lúc này cả `prev` lẫn `p` cùng giữ phần đuôi — không thể mất!',
        '**Bước ② (Bẻ dây):** Bây giờ mới bẻ liên kết cũ: **`prev->next = p;`**. Hoàn tất chèn trong **$O(1)$**!',
        '**Mẹo Doubly Linked List:** Cũng y hệt — gán 2 tay của nút mới `p` (`p->next`, `p->prev`) **TRƯỚC**, rồi mới cập nhật 2 nút hàng xóm!'
      ],
      example: 'Nếu viết ngược `prev->next = p; p->next = prev->next;` ⇒ `p->next` tự trỏ vào **chính nó `p`** (tạo vòng lặp vô hạn làm treo chương trình!).',
      interactiveModes: [
        { id: 'sll-ins', label: '➕ Chèn SLL' },
        { id: 'sll-del', label: '🗑 Xóa SLL' },
        { id: 'dll-ins', label: '⇄ Chèn DLL (4 bước)' }
      ],
      renderInteractiveSVG: buildLinkedListSVG
    },
    {
      id: 'tip-lin-postfix',
      moduleId: 'linear',
      stageIds: ['lin-3', 'lin-4'],
      badge: '⚡ Bẫy thi CK221',
      title: 'Mẹo đổi Infix → Postfix bằng "Đóng ngoặc theo tháp ưu tiên" & Bẫy mũ `^`',
      summary: 'Khi làm trắc nghiệm cần đáp án trong 10 giây, dùng kỹ thuật **đóng ngoặc rồi đá toán tử ra sau dấu `)`** nhanh gấp 3 lần lập bảng Stack!',
      steps: [
        '**Bậc 1 (Cao nhất — Liên kết PHẢI):** Lũy thừa `^` gom từ **PHẢI sang TRÁI**! VD: `d ^ e ^ f` = `d ^ (e ^ f)` (KHÔNG phải `(d ^ e) ^ f`!).',
        '**Bậc 2 → Bậc 3 (Liên kết TRÁI):** `* /` rồi `+ -` gom từ **TRÁI sang PHẢI**.',
        '**Chuyển nhanh:** Đẩy mỗi dấu phép toán ra ngay **sau ngoặc đóng `)`** của cặp nó rồi xóa hết ngoặc → ra thẳng Postfix (đẩy ra **trước `(`** → ra thẳng Prefix)!'
      ],
      example: '`a + b * c - d ^ e ^ f` → `((a + (b * c)) - (d ^ (e ^ f)))` → đá toán tử ra sau `)` ⇒ **`a b c * + d e f ^ ^ -`**!',
      svg: `
        <svg viewBox="0 0 500 162" width="500" height="162" role="img" aria-label="Tháp ưu tiên và bẫy dấu mũ liên kết phải">
          <!-- Pyramid / Ladder Left -->
          <rect x="16" y="18" width="180" height="34" rx="7" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/>
          <text x="106" y="39" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">1. ^  (PHẢI → TRÁI ★)</text>
          <rect x="16" y="62" width="180" height="34" rx="7" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <text x="106" y="83" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">2. * / % (Trái → Phải)</text>
          <rect x="16" y="106" width="180" height="34" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="106" y="127" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">3. + -   (Trái → Phải)</text>

          <!-- Right Example Box -->
          <rect x="216" y="18" width="268" height="122" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <text x="350" y="40" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">d ^ e ^ f  ⇒  d ^ (e ^ f)</text>
          <text x="350" y="65" text-anchor="middle" fill="var(--svg-label-amber)" font-size="11" font-weight="700" font-family="var(--font-mono)">Đẩy ^ ra sau ')' từng lớp:</text>
          <text x="350" y="88" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">(d  (e f ^)  ^)</text>
          <rect x="250" y="102" width="200" height="26" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.5"/>
          <text x="350" y="119" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">✓ Postfix: d e f ^ ^</text>
        </svg>`
    },

    /* ======================== 3. SORTING ======================== */
    {
      id: 'tip-srt-signature',
      moduleId: 'sorting',
      stageIds: ['srt-1', 'srt-2', 'srt-3'],
      badge: '🔎 Nhận diện sau 1 Pass',
      title: 'Dấu vân tay của 4 thuật toán Sắp xếp kinh điển chỉ sau Pass 1',
      summary: 'Đề thi HCMUT rất hay cho mảng trước & sau 1–2 lượt rồi hỏi *"Đây là thuật toán nào?"*. Nhìn đúng 1 dấu hiệu đặc trưng là khoanh ngay!',
      steps: [
        '**Selection Sort:** Phần tử **NHỎ NHẤT toàn mảng** bị bốc về đầu (`a[0]`), các phần tử khác giữ nguyên trật tự (chỉ 1 lần swap!).',
        '**Bubble Sort:** Phần tử **LỚN NHẤT toàn mảng** trôi hẳn về cuối (`a[n-1]`) nhờ đổi chỗ liên tiếp các cặp kề.',
        '**Insertion Sort:** Đoạn đầu `a[0..k]` đã xếp tăng dần, còn **toàn bộ phần đuôi `a[k+1..n-1]` giữ nguyên y hệt mảng gốc!**',
        '**Shell Sort (`gap = k`):** Các nhóm cách nhau `k` ô (`a[0], a[k], a[2k]...`) đã tự tăng dần riêng lẻ!'
      ],
      example: 'Mảng gốc `[29, 10, 14, 37, 13]` sau Pass 1: `[10, 29, 14, 37, 13]` → phần đuôi `14, 37, 13` y nguyên nên là **Insertion / Selection** (chú ý ở Pass 2: Insertion thành `[10, 14, 29, 37, 13]`, còn Selection chốt `13` lên vị trí 1!).',
      svg: `
        <svg viewBox="0 0 536 196" width="536" height="196" role="img" aria-label="Dấu vân tay 4 thuật toán Sorting">
          <text x="16" y="20" fill="var(--svg-label-muted)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">Gốc: [ 29, 10, 14, 37, 13 ] — Dấu hiệu nhận diện nhanh:</text>

          <!-- Selection -->
          <text x="16" y="52" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">Selection (P2):</text>
          <rect x="132" y="34" width="38" height="26" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="151" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">10</text>
          <rect x="176" y="34" width="38" height="26" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="195" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">13</text>
          <rect x="220" y="34" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="239" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">14</text>
          <rect x="264" y="34" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="283" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">37</text>
          <rect x="308" y="34" width="38" height="26" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/><text x="327" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">29</text>
          <text x="356" y="51" fill="var(--svg-label-emerald)" font-size="10" font-weight="700" font-family="var(--font-mono)">← Min toàn mảng lên đầu</text>

          <!-- Insertion -->
          <text x="16" y="92" fill="var(--svg-label-amber)" font-size="11" font-weight="800" font-family="var(--font-mono)">Insertion (P2):</text>
          <rect x="132" y="74" width="38" height="26" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/><text x="151" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">10</text>
          <rect x="176" y="74" width="38" height="26" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/><text x="195" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">14</text>
          <rect x="220" y="74" width="38" height="26" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/><text x="239" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">29</text>
          <rect x="264" y="74" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="283" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">37</text>
          <rect x="308" y="74" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="327" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">13</text>
          <text x="356" y="91" fill="var(--svg-label-amber)" font-size="10" font-weight="700" font-family="var(--font-mono)">← Đuôi 37,13 y nguyên!</text>

          <!-- Bubble -->
          <text x="16" y="132" fill="var(--svg-label-rose)" font-size="11" font-weight="800" font-family="var(--font-mono)">Bubble (P1):</text>
          <rect x="132" y="114" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="151" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">10</text>
          <rect x="176" y="114" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="195" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">14</text>
          <rect x="220" y="114" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="239" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">29</text>
          <rect x="264" y="114" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="283" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">13</text>
          <rect x="308" y="114" width="38" height="26" rx="5" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/><text x="327" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">37</text>
          <text x="356" y="131" fill="var(--svg-label-rose)" font-size="10" font-weight="700" font-family="var(--font-mono)">← Max nổi bọt về cuối</text>

          <text x="268" y="166" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.2" font-weight="700" font-family="var(--font-mono)">★ Ổn định (Stable): Insertion, Bubble, Merge</text>
          <text x="268" y="182" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10.2" font-weight="700" font-family="var(--font-mono)">Không ổn định: Selection, Shell, Quick, Heap</text>
        </svg>`
    },
    {
      id: 'tip-srt-pivot',
      moduleId: 'sorting',
      stageIds: ['srt-4', 'srt-5'],
      badge: '🎯 Mẹo Đề thi CK182 E1',
      title: 'Tìm phần tử có thể là Pivot của QuickSort chỉ trong 5 giây',
      summary: 'Cho 1 mảng đã qua 1 bước phân hoạch QuickSort, phần tử `a[i]` có thể là Pivot khi và chỉ khi **mọi số bên trái $\\le a[i]$ VÀ mọi số bên phải $\\ge a[i]$**!',
      steps: [
        '**Quét Trái → Phải:** Tìm các phần tử là **Max mới (lớn hơn hoặc bằng tất cả số đứng trước nó)**.',
        '**Quét Phải → Trái:** Tìm các phần tử là **Min mới (nhỏ hơn hoặc bằng tất cả số đứng sau nó)**.',
        '**Giao hai tập:** Phần tử nào **đạt cả 2 điều kiện** chính là ứng cử viên Pivot hợp lệ!'
      ],
      example: 'Trong `[3, 1, 5, 4, 7, 9, 8]`, số **`7`** có `maxTrái = 5 ≤ 7` VÀ `minPhải = 8 ≥ 7` ⇒ **`7` là Pivot duy nhất!** (`5` bị loại vì bên phải có `4 < 5`!).',
      svg: `
        <svg viewBox="0 0 500 142" width="500" height="142" role="img" aria-label="Tìm ứng cử viên Pivot QuickSort">
          <rect x="26" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="52" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">3</text>
          <rect x="86" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="112" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">1</text>
          <rect x="146" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="172" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">5</text>
          <rect x="206" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="232" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">4</text>
          <rect x="266" y="38" width="56" height="42" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.6"/><text x="294" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="14" font-weight="800" font-family="var(--font-mono)">7 ✓</text>
          <rect x="330" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="356" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">9</text>
          <rect x="390" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="416" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">8</text>

          <line x1="26" y1="24" x2="258" y2="24" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="142" y="17" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Tất cả ≤ 7 (maxTrái = 5)</text>
          <line x1="330" y1="24" x2="442" y2="24" stroke="var(--svg-stroke-amber)" stroke-width="2"/>
          <text x="386" y="17" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Tất cả ≥ 7 (minPhải = 8)</text>
          <text x="250" y="112" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">Pivot hợp lệ ⇔ max(trái) ≤ a[i] ≤ min(phải)</text>
          <text x="250" y="130" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10" font-family="var(--font-mono)">(Chú ý: 5 không phải Pivot vì có 4 &lt; 5 nằm bên phải!)</text>
        </svg>`
    },
    {
      id: 'tip-srt-shell-merge',
      moduleId: 'sorting',
      stageIds: ['srt-2', 'srt-3', 'srt-4'],
      stageDefaultMode: { 'srt-2': 'shell', 'srt-3': 'merge', 'srt-4': 'lomuto-hoare' },
      badge: '🧭 Nhìn rõ 3 cơ chế nâng cao',
      title: 'Trực quan hóa Shell Sort (gap k), Merge Sort (2 con trỏ) & QuickSort Lomuto vs Hoare',
      summary: 'Chuyển nhanh giữa 3 hình minh họa để phân biệt chính xác nhóm bước nhảy `Shell`, phép trộn ổn định `Merge`, và 2 kiểu phân hoạch `Lomuto` / `Hoare` hay hỏi trong đề CK HCMUT!',
      steps: [
        '**Shell Sort (`gap = k`):** Chia thành `k` dãy con xen kẽ cách nhau `k` ô rồi sắp xếp chèn từng dãy.',
        '**Merge Sort:** Trộn 2 mảng con đã sắp bằng 2 con trỏ `i, j`; dùng điều kiện `L[i] <= R[j]` để giữ **tính ổn định**.',
        '**Lomuto vs Hoare:** Lomuto quét 1 chiều đặt `P` vào đúng chỗ cuối pass (`[lo..p-1], [p+1..hi]`); Hoare quét 2 đầu ít swap hơn ~3× (`[lo..j], [j+1..hi]`).'
      ],
      example: 'Đề CK221 Q40 cho mảng `k=3`: kiểm tra đúng 3 nhóm `{0,3,6}`, `{1,4,7}`, `{2,5,8}` là khoanh chuẩn ngay trong 10 giây!',
      interactiveModes: [
        { id: 'shell', label: '🧩 Shell (k=3)' },
        { id: 'merge', label: '🔀 Merge 2 con trỏ' },
        { id: 'lomuto-hoare', label: '⚔ Lomuto vs Hoare' }
      ],
      renderInteractiveSVG: buildSortingDeepSVG
    },

    /* ======================== 4. SEARCHING & HASHING ======================== */
    {
      id: 'tip-hsh-tombstone',
      moduleId: 'hashing',
      stageIds: ['hsh-3', 'hsh-4'],
      badge: '🪦 Bẫy Xóa Bảng Băm',
      title: 'Quy tắc "3 trạng thái ô nhớ" (EMPTY / OCCUPIED / DEL) trong Open Addressing',
      summary: 'Mẹo nhớ cực ngắn: **Tìm kiếm nhảy QUA bia mộ `DEL`**, chỉ dừng ở `EMPTY`; còn **Chèn mới tái dùng `DEL` đầu tiên** (sau khi chắc khóa chưa tồn tại)!',
      steps: [
        '**Xóa khóa `k`:** Đánh dấu ô đó thành **`DEL` (Tombstone)**, TUYỆT ĐỐI không gán `EMPTY` (nếu gán `EMPTY` sẽ làm đứt chuỗi dò của các khóa từng đụng độ phía sau!).',
        '**Tìm kiếm (`search`):** Gặp `DEL` → **đi tiếp!** Chỉ kết luận *"Không thấy"* khi gặp ô **`EMPTY`** thật sự.',
        '**Chèn mới (`insert`):** Ghi nhớ ô `DEL` đầu tiên, nhưng vẫn dò tới `EMPTY` để tránh chèn trùng khóa đã có ở sau!'
      ],
      example: 'Chèn `10, 21, 32` vào bảng `M = 11` (cùng dư 10 → khe `10, 0, 1`). Khi xóa `21` ở khe `0` → ghi `DEL`. Tìm `32`: khe `10` (10) → nhảy qua khe `0` (`DEL`) → thấy `32` ở khe `1`!',
      svg: `
        <svg viewBox="0 0 500 166" width="500" height="166" role="img" aria-label="Quy tắc bia mộ Tombstone DEL trong bảng băm">
          <defs>
            <marker id="tip-hs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
          </defs>
          <!-- Slots -->
          <rect x="28" y="64" width="84" height="44" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <text x="70" y="81" text-anchor="middle" fill="var(--svg-node-text)" opacity="0.72" font-size="9.5" font-weight="700" font-family="var(--font-mono)">[10] OCC</text>
          <text x="70" y="99" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">10</text>

          <rect x="134" y="64" width="84" height="44" rx="7" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="2.2"/>
          <text x="176" y="81" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">[0] 🪦 DEL</text>
          <text x="176" y="99" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">(đã xóa 21)</text>

          <rect x="240" y="64" width="84" height="44" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.4"/>
          <text x="282" y="81" text-anchor="middle" fill="var(--svg-node-visited-text)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">[1] FOUND ✓</text>
          <text x="282" y="99" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">32</text>

          <rect x="346" y="64" width="120" height="44" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="406" y="81" text-anchor="middle" fill="var(--svg-node-text)" opacity="0.72" font-size="9.5" font-weight="700" font-family="var(--font-mono)">[2] EMPTY</text>
          <text x="406" y="99" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.8" font-weight="800" font-family="var(--font-mono)">🛑 Dừng Search</text>

          <!-- Hop arc -->
          <path d="M 70 60 Q 176 14 278 58" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#tip-hs)"/>
          <text x="176" y="24" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Tìm 32: nhảy qua [0] DEL → thấy ở [1]!</text>
          <text x="250" y="134" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="700" font-family="var(--font-mono)">Chèn mới: Tái dùng ô [0] DEL</text>
          <text x="250" y="150" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="9.6" font-weight="700" font-family="var(--font-mono)">(vẫn dò kiểm tra trùng tới [2] EMPTY!)</text>
        </svg>`
    },
    {
      id: 'tip-hsh-clustering',
      moduleId: 'hashing',
      stageIds: ['hsh-4', 'hsh-5'],
      badge: '⚡ 1 Nhìn Phân biệt 3 Kiểu Dò',
      title: 'Phân biệt Primary Clustering (GCCC) vs Secondary Clustering (GCTC) vs Double Hashing',
      summary: 'Mẹo nhớ bản chất chỉ trong 1 câu: **Bước nhảy có phụ thuộc vào khóa `k` hay không?**',
      steps: [
        '**Linear Probing (`+1, +2, +3`):** Bước nhảy cố định `+1` → các ô đã chiếm dính liền thành tảng băng (**Primary Clustering**).',
        '**Quadratic Probing (`+i²`):** Bước nhảy giãn ra → hết GCCC, nhưng 2 khóa khác nhau có **cùng `h(k)`** vẫn nhảy **y hệt một đường** (**Secondary Clustering**).',
        '**Double Hashing (`+ i·h₂(k)`):** Bước nhảy phụ thuộc vào **chính khóa `k`** → cùng `h₁(k)` vẫn rẽ 2 sải chân khác nhau (**triệt tiêu cả GCCC & GCTC**! Nhớ: $h_2(k) \\neq 0$ và $\\gcd(h_2(k), M) = 1$).'
      ],
      example: 'Đề CK211 Q10 (`M=19, h₂=1+k%17`): `19` và `38` cùng có `h₁=0`, nhưng `h₂(19)=3` (nhảy `0→3`) còn `h₂(38)=5` (nhảy `0→5`) — không hề bám đuôi nhau!',
      svg: `
        <svg viewBox="0 0 500 156" width="500" height="156" role="img" aria-label="So sánh bước nhảy Linear Quadratic Double Hashing">
          <!-- Row 1 Linear -->
          <text x="14" y="34" fill="var(--svg-label-rose)" font-size="11" font-weight="800" font-family="var(--font-mono)">Linear (+i):</text>
          <rect x="135" y="18" width="32" height="24" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="151" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">2</text>
          <rect x="171" y="18" width="32" height="24" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="187" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">3</text>
          <rect x="207" y="18" width="32" height="24" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="223" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">4</text>
          <rect x="243" y="18" width="32" height="24" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="259" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">5</text>
          <text x="290" y="34" fill="var(--svg-label-rose)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">← Dính cục (GCCC + GCTC)</text>

          <!-- Row 2 Quadratic -->
          <text x="14" y="84" fill="var(--svg-label-amber)" font-size="11" font-weight="800" font-family="var(--font-mono)">Quad (+i²):</text>
          <rect x="135" y="68" width="32" height="24" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="151" y="84" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">2</text>
          <rect x="171" y="68" width="32" height="24" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="187" y="84" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">+1</text>
          <rect x="223" y="68" width="32" height="24" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="239" y="84" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">+4</text>
          <rect x="285" y="68" width="32" height="24" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="301" y="84" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">+9</text>
          <text x="328" y="84" fill="var(--svg-label-amber)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">← Giãn ra (còn GCTC)</text>

          <!-- Row 3 Double -->
          <text x="14" y="134" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">Double:</text>
          <rect x="135" y="118" width="32" height="24" rx="4" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="151" y="134" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">h₁</text>
          <path d="M 167 125 Q 196 105 224 125" fill="none" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <rect x="224" y="118" width="46" height="24" rx="4" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="247" y="134" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">+h₂(k₁)</text>
          <path d="M 167 136 Q 238 156 294 136" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <rect x="294" y="118" width="46" height="24" rx="4" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="317" y="134" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">+h₂(k₂)</text>
          <text x="350" y="134" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">← Tách nhánh ✓</text>
        </svg>`
    },

    /* ======================== 5. BINARY TREE & BST (STAR MODULE!) ======================== */
    {
      id: 'tip-bst-euler-tour',
      moduleId: 'bst',
      stageIds: ['bst-1', 'bst-2'],
      badge: '⭐ Đọc nhanh trong 5 giây!',
      title: 'Phương pháp "Đường viền 3 Dấu chấm" — Đọc tức thì PreOrder, InOrder & PostOrder',
      summary: 'Không cần chạy đệ quy trong đầu! Chỉ cần vẽ **1 đường viền bao quanh cây** bắt đầu từ gốc đi ngược chiều kim đồng hồ và chấm **3 vị trí Trái – Dưới – Phải** quanh mỗi nút:',
      steps: [
        '🔵 **PreOrder (N-L-R) = Chấm bên TRÁI:** Đi viền gặp **chấm xanh dương bên trái** nút nào thì đọc ngay nút đó!',
        '🟢 **InOrder (L-N-R) = Chấm phía DƯỚI (hoặc chiếu thẳng xuống trục ngang!):** Đọc khi đường viền lướt qua **đáy nút** — hoặc nhanh hơn nữa: **thả rơi tất cả các nút thẳng đứng xuống mặt đất**, đọc từ trái sang phải là ra ngay InOrder!',
        '🟠 **PostOrder (L-R-N) = Chấm bên PHẢI:** Đọc khi đường viền đi lên lướt qua **mép phải** của mỗi nút!'
      ],
      example: 'Bấm 4 nút tương tác ngay trên hình bên trái (`🔵 PreOrder`, `🟢 InOrder + Đường chiếu`, `🟠 PostOrder`, `✨ Cả 3`) để tự tập nhìn và đối chiếu tức thì!',
      interactiveModes: [
        { id: 'all', label: '✨ Cả 3 chấm' },
        { id: 'nlr', label: '🔵 PreOrder (Trái)' },
        { id: 'lnr', label: '🟢 InOrder (Dưới + Chiếu)' },
        { id: 'lrn', label: '🟠 PostOrder (Phải)' }
      ],
      renderInteractiveSVG: buildEulerTourSVG
    },
    {
      id: 'tip-bst-reconstruct',
      moduleId: 'bst',
      stageIds: ['bst-3'],
      badge: '🧩 Chiếc kéo InOrder',
      title: 'Mẹo dựng lại cây từ Pre+In / In+Post trong 15 giây: "Đầu/Cuối chỉ Gốc, InOrder chẻ đôi"',
      summary: 'Luôn nhớ vai trò phân công cố định của 2 dãy để không bao giờ nhầm lúc dựng cây trên giấy thi:',
      steps: [
        '**Tìm GỐC:** Nếu có **PreOrder**, gốc là phần tử **ĐẦU TIÊN**. Nếu có **PostOrder**, gốc là phần tử **CUỐI CÙNG**.',
        '**Dùng InOrder làm chiếc kéo:** Khoanh tròn gốc đó trên dãy **InOrder** → toàn bộ nhóm bên trái là **cây con TRÁI**, bên phải là **cây con PHẢI**.',
        '**Đặc quyền BST (chỉ cho 1 dãy):** Sắp xếp tăng dần dãy đề bài để **tự tạo ra InOrder** rồi cắt y hệt như trên!'
      ],
      example: 'Cho `Pre = [A, B, C, D, E]` và `In = [B, C, A, D, E]`: Gốc là **`A`** (đầu Pre) → cắt `In` tại `A` được Trái `[B, C]` (gốc con trái là `B`), Phải `[D, E]` (gốc con phải là `D`)!',
      svg: `
        <svg viewBox="0 0 500 156" width="500" height="156" role="img" aria-label="Mẹo chiếc kéo InOrder khôi phục cây">
          <defs>
            <marker id="tip-rc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-amber)"/></marker>
          </defs>
          <!-- PreOrder bar -->
          <text x="16" y="34" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">PreOrder:</text>
          <rect x="96" y="16" width="36" height="28" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.4"/><text x="114" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">A</text>
          <rect x="138" y="16" width="76" height="28" rx="6" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.5"/><text x="176" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">B  C</text>
          <rect x="220" y="16" width="76" height="28" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.5"/><text x="258" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">D  E</text>
          <text x="310" y="34" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">← ĐẦU Pre là GỐC!</text>

          <!-- InOrder bar -->
          <text x="16" y="106" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">InOrder:</text>
          <rect x="96" y="88" width="76" height="28" rx="6" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.8"/><text x="134" y="106" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">B  C</text>
          <rect x="180" y="88" width="36" height="28" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.4"/><text x="198" y="106" text-anchor="middle" fill="var(--svg-node-text)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">A</text>
          <rect x="224" y="88" width="76" height="28" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="262" y="106" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">D  E</text>

          <!-- Arrow from A in Pre to A in In -->
          <path d="M 114 46 Q 114 66 190 86" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#tip-rc)"/>
          <text x="134" y="138" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">✂ Nhánh TRÁI (2 nút)</text>
          <text x="262" y="138" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">✂ Nhánh PHẢI (2 nút)</text>

          <!-- Resulting mini tree -->
          <line x1="416" y1="74" x2="380" y2="114" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="416" y1="74" x2="452" y2="114" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="416" cy="74" r="16" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="416" y="78" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">A</text>
          <rect x="358" y="106" width="44" height="24" rx="5" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.6"/><text x="380" y="122" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">B,C</text>
          <rect x="430" y="106" width="44" height="24" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="452" y="122" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">D,E</text>
        </svg>`
    },
    {
      id: 'tip-bst-delete-pred',
      moduleId: 'bst',
      stageIds: ['bst-5'],
      badge: '✂️ Chuẩn HCMUT CO2003',
      title: 'Mẹo Xóa nút 2 con trên BST/AVL: Quy tắc chữ L ngược "1 Trái → Hết Phải"',
      summary: 'Môn CO2003 (HCMUT) quy ước ưu tiên dùng **In-Order Predecessor (lớn nhất cây con trái)** khi xóa nút đủ 2 con:',
      steps: [
        '**Bước ①:** Từ nút cần xóa (VD `50`), bước **đúng 1 nhịp sang TRÁI** (`30`).',
        '**Bước ②:** Rẽ ngoặt đi **THẲNG HẾT SANG PHẢI** cho đến khi không còn con phải (`40 → 45`).',
        '**Bước ③:** Chép `45` thay lên `50`, rồi xóa nút `45` cũ (chắc chắn chỉ có 0 hoặc 1 con trái nên xóa cực dễ!).'
      ],
      example: 'Đường đi hình **chữ L gãy** (`50 → 30 → 40 → 45`) giúp tìm ngay `45` trong 2 giây — không bao giờ nhầm sang nút nhỏ nhất cây con phải (trừ khi đề ghi rõ *Successor*)!',
      interactiveModes: [
        { id: 'all', label: '🧭 Cả 3 TH (0/1/2 con)' },
        { id: 'case2', label: '🔍 Phóng to TH2 con (L)' }
      ],
      renderInteractiveSVG: buildBSTDeleteSVG
    },

    /* ======================== 6. AVL & SPLAY ======================== */
    {
      id: 'tip-avl-4shapes',
      moduleId: 'avl-splay',
      stageIds: ['avl-1', 'avl-2', 'avl-3', 'avl-4'],
      stageDefaultMode: { 'avl-1': 'all', 'avl-2': 'll', 'avl-3': 'lr', 'avl-4': 'all' },
      badge: '🧭 Minh họa rõ 4 cây LL / RR / LR / RL',
      title: 'Chi tiết 4 cây mất cân bằng AVL: LL, RR, LR, RL (kèm BF, T1..T4 & bước trung gian)',
      summary: 'Bấm từng nút **`LL`, `RR`, `LR`, `RL`** ngay trên hình để xem **trạng thái Trước → (Bước duỗi thẳng trung gian với LR/RL) → Sau khi xoay**, kèm chỉ số **`BF`** và **cây con nào đổi chủ (`T2`/`T3`)**!',
      steps: [
        '**Xác định bộ 3 nút lệch:** Nút mất cân bằng `z` (`|BF| = 2`), con `y` phía nặng hơn (`BF ∈ {+1, -1}` hoặc `0` khi xóa), cháu `x`.',
        '**Đơn (`LL` dáng `/`, `RR` dáng `\\`):** Chỉ cần **1 phép xoay** tại `z`. Nhớ chuyển cây con giữa (`T3` khi xoay phải, `T2` khi xoay trái) sang bám vào `z`!',
        '**Kép (`LR` dáng `<`, `RL` dáng `>`):** Bắt buộc **2 phép xoay**: Bước ① xoay tại **con `y`** để duỗi thẳng thành `LL`/`RR`, Bước ② xoay tại **gốc `z`** để đưa số trung vị `20` lên đỉnh!'
      ],
      example: 'Chèn `30, 10, 20` (LR `<`): Bước ① `rotateLeft(10)` → thành `30(20(10))` (dáng LL `/`); Bước ② `rotateRight(30)` → ra `20(10, 30)` với mọi `BF = 0`!',
      interactiveModes: [
        { id: 'all', label: '✨ Cả 4 cây' },
        { id: 'll', label: 'LL (Xoay Phải)' },
        { id: 'rr', label: 'RR (Xoay Trái)' },
        { id: 'lr', label: 'LR (Kép 2 bước)' },
        { id: 'rl', label: 'RL (Kép 2 bước)' }
      ],
      renderInteractiveSVG: buildAVLRotationsSVG
    },
    {
      id: 'tip-avl-splay',
      moduleId: 'avl-splay',
      stageIds: ['avl-5'],
      stageDefaultMode: { 'avl-5': 'all' },
      badge: '🌀 Bẫy Splay Tree',
      title: 'Phân biệt đủ 3 phép Splay: Zig-Zig (Xoay Ông trước!), Zig-Zag (Xoay Cha trước!) & Zig',
      summary: 'Điểm làm sinh viên mất điểm nhiều nhất khi vẽ Splay Tree: **Zig-Zig KHÔNG PHẢI xoay `x` lên 2 lần liên tiếp**, mà phải **xoay Ông–Cha (`g-p`) TRƯỚC rồi mới xoay `p-x`**!',
      steps: [
        '**Thẳng hàng (`Zig-Zig` / `Zag-Zag`):** Xoay tại **ÔNG `g` TRƯỚC** (kéo Cha `p` lên vị trí Ông), rồi mới xoay tại **CHA `p`** (kéo `x` lên đỉnh)!',
        '**Gấp khúc (`Zig-Zag` / `Zag-Zig`):** Giống hệt xoay kép AVL — xoay tại **CHA `p` trước** rồi xoay tại **ÔNG `g`** (kéo `x` thẳng lên giữa `p` và `g`)!',
        '**Nếu chỉ cách gốc 1 bước (`Zig` / `Zag`):** Xoay đơn đúng 1 lần đưa `x` lên làm gốc!'
      ],
      example: 'Đường thẳng `g(30) → p(20) → x(10)` sau **Zig-Zig** thành `x(10) → p(20) → g(30)` (ngược chiều hoàn toàn — khác với xoay `x` lên 2 lần!).',
      interactiveModes: [
        { id: 'all', label: '✨ Cả 3 phép' },
        { id: 'zigzig', label: 'Zig-Zig (Ông→Cha)' },
        { id: 'zigzag', label: 'Zig-Zag (Cha→Ông)' },
        { id: 'zig', label: 'Zig (1 bước)' }
      ],
      renderInteractiveSVG: buildSplaySVG
    },

    /* ======================== 7. B-TREE ======================== */
    {
      id: 'tip-bt-rules',
      moduleId: 'btree',
      stageIds: ['bt-1', 'bt-2', 'bt-3'],
      badge: '📏 1 Công thức Nhớ Tất cả',
      title: 'Bản đồ Sức chứa B-Tree Bậc m & Quy tắc "Chạm m thì Nổ (Split)"',
      summary: 'Sinh viên rất hay nhầm giữa **số con** và **số khóa** của B-Tree bậc `m`. Chỉ cần nhớ đúng 1 quy tắc: **`m` là số CON tối đa, số KHÓA luôn ít hơn số con 1 đơn vị (`k = c - 1`)**!',
      steps: [
        '**Mức tối đa (Overflow):** Tối đa **`m - 1` khóa** (`m` con). Khi chèn vào lá làm nút chạm **`m` khóa → NỔ (SPLIT)**, đẩy **khóa giữa (median)** lên Cha!',
        '**Mức tối thiểu (Underflow — trừ nút Gốc):** Tối thiểu **`⌈m/2⌉ - 1` khóa** (`⌈m/2⌉` con). VD `m = 5` ⇒ mỗi nút thường luôn chứa **`2..4` khóa**!',
        '**Mọi lá nằm CÙNG 1 TẦNG** và cây chỉ tăng chiều cao khi **chính nút GỐC bị tách** (mọc từ dưới lên trên!).'
      ],
      example: 'B-Tree bậc `m = 5`: `maxKeys = 4`, `minKeys = ⌈5/2⌉ - 1 = 2`. Chèn đến khóa thứ 5 vào 1 nút (`[1, 3, 7, 9, 23]`) → **nổ đẩy `7` lên Cha**, tách thành `[1, 3]` và `[9, 23]`!',
      svg: `
        <svg viewBox="0 0 500 180" width="500" height="180" role="img" aria-label="Cơ chế tách nút Split trên B-Tree bậc 5">
          <defs>
            <marker id="tip-sp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
          </defs>
          <!-- Overflow node -->
          <text x="114" y="24" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Tràn m = 5 khóa → SPLIT!</text>
          <rect x="24" y="34" width="180" height="32" rx="6" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/>
          <rect x="96" y="34" width="36" height="32" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/>
          <text x="42" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">1</text>
          <text x="78" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">3</text>
          <text x="114" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="12.5" font-weight="900" font-family="var(--font-mono)">7</text>
          <text x="150" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">9</text>
          <text x="186" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">23</text>
          <text x="114" y="84" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">↑ Median (7) đẩy lên Cha</text>

          <text x="242" y="60" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="18" font-weight="900">⇒</text>

          <!-- After split -->
          <line x1="378" y1="54" x2="322" y2="96" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="378" y1="54" x2="434" y2="96" stroke="var(--svg-edge)" stroke-width="2"/>
          <rect x="356" y="24" width="44" height="30" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/>
          <text x="378" y="43" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">7</text>
          <rect x="282" y="94" width="80" height="30" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <text x="322" y="113" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">1 | 3</text>
          <rect x="394" y="94" width="80" height="30" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <text x="434" y="113" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">9 | 23</text>

          <text x="250" y="150" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.2" font-weight="800" font-family="var(--font-mono)">minKeys = ⌈m/2⌉ − 1  ·  maxKeys = m − 1</text>
          <text x="250" y="166" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.8" font-weight="700" font-family="var(--font-mono)">Số khóa tối đa trên cây H tầng: maxKeys(H) = mᴴ − 1</text>
        </svg>`
    },
    {
      id: 'tip-bt-borrow',
      moduleId: 'btree',
      stageIds: ['bt-4', 'bt-5'],
      badge: '🔄 Mẹo Xóa B-Tree',
      title: 'Quy tắc "Xoay qua Cầu Cha" khi Mượn (Borrow) & Hợp nhất (Merge)',
      summary: 'Khi xóa làm 1 nút thiếu khóa (`< minKeys`), khóa mượn **KHÔNG BAO GIỜ nhảy ngang trực tiếp từ anh em sang**, mà bắt buộc đi vòng qua **khóa phân cách trên Cha**!',
      steps: [
        '**Ưu tiên 1 — Mượn (Borrow):** Anh em liền kề có **dư khóa (`> minKeys`)**? → Kéo khóa phân cách từ **Cha xuống nút thiếu**, rồi đẩy khóa sát biên của **Anh em lên thế chỗ trên Cha**!',
        '**Ưu tiên 2 — Hợp nhất (Merge):** Cả 2 anh em liền kề đều **vừa đủ `minKeys`**? → Kéo khóa phân cách từ **Cha xuống giữa** rồi gộp 2 nút con thành 1 nút duy nhất!',
        '**Nếu nút xóa không phải lá:** Thay bằng **Max-Left Predecessor** ở lá trước, rồi xử lý thiếu khóa tại lá đó!'
      ],
      example: 'Nút trái thiếu khóa, Cha giữ `[20]`, anh em phải giữ `[25, 30, 35]` → kéo **`20` xuống trái**, đẩy **`25` lên Cha** (bảo toàn 100% thứ tự `trái < 25 < phải`!).',
      interactiveModes: [
        { id: 'borrow', label: '🔄 Mượn (Borrow)' },
        { id: 'merge', label: '🤝 Gộp (Merge)' }
      ],
      renderInteractiveSVG: buildBTreeDeleteSVG
    },

    /* ======================== 8. BINARY HEAP ======================== */
    {
      id: 'tip-hp-floyd',
      moduleId: 'heap',
      stageIds: ['hp-1', 'hp-3'],
      badge: '⚡ Bẫy Thi CK231 Q13',
      title: 'Mẹo chia đôi Mảng Heap: Nửa sau là LÁ 100% — Floyd BuildHeap chỉ chạy từ `⌊n/2⌋ - 1` về `0`!',
      summary: 'Khi làm bài dựng Max-Heap từ mảng bất kỳ (Floyd $O(n)$), tuyệt đối không chạy từ cuối mảng hay từ đầu mảng — hãy **cắt đôi mảng ngay tại `⌊n/2⌋`**!',
      steps: [
        '**Nửa sau `[⌊n/2⌋ .. n-1]`:** 100% là **nút LÁ** (không có con nào!) → tự thỏa Heap, **BỎ QUA LUÔN!**',
        '**Nửa đầu `[⌊n/2⌋ - 1` → `0]`:** Duyệt **NGƯỢC từ phải sang trái**, gọi `reHeapDown(i)` cho từng nút nội!',
        '**Khác biệt cực lớn với Chèn tuần tự (`CK201 Q7–9`):** Floyd đi từ dưới lên ($O(n)$) và Chèn từng số từ đầu ($O(n \\log n)$) thường cho ra **HAI MẢNG HEAP KHÁC NHAU** — đọc kỹ đề xem hỏi cách nào!'
      ],
      example: 'Mảng `n = 7` phần tử (`[0..6]`): các lá là `[3, 4, 5, 6]`. Chỉ cần gọi `reHeapDown` đúng **3 lần**: `i = 2 → i = 1 → i = 0`!',
      svg: `
        <svg viewBox="0 0 500 148" width="500" height="148" role="img" aria-label="Chia đôi mảng Heap nửa đầu nút nội nửa sau nút lá">
          <defs>
            <marker id="tip-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-amber)"/></marker>
          </defs>
          <!-- Internal nodes 0..2 -->
          <rect x="26" y="48" width="56" height="38" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="54" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[0]</text><text x="54" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Nội</text>
          <rect x="90" y="48" width="56" height="38" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="118" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[1]</text><text x="118" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Nội</text>
          <rect x="154" y="48" width="56" height="38" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.4"/><text x="182" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[2] ★</text><text x="182" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Start</text>

          <!-- Divider -->
          <line x1="220" y1="34" x2="220" y2="100" stroke="var(--svg-stroke-rose)" stroke-width="2" stroke-dasharray="4 3"/>

          <!-- Leaf nodes 3..6 -->
          <rect x="230" y="48" width="56" height="38" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="258" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[3]</text><text x="258" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Lá</text>
          <rect x="294" y="48" width="56" height="38" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="322" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[4]</text><text x="322" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Lá</text>
          <rect x="358" y="48" width="56" height="38" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="386" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[5]</text><text x="386" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Lá</text>
          <rect x="422" y="48" width="56" height="38" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="450" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[6]</text><text x="450" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Lá</text>

          <!-- Reverse arrow -->
          <line x1="184" y1="24" x2="54" y2="24" stroke="var(--svg-stroke-amber)" stroke-width="2.4" marker-end="url(#tip-fl)"/>
          <text x="118" y="16" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">◀ Floyd chạy ngược: 2 → 1 → 0</text>
          <text x="354" y="24" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Bỏ qua 100% nút LÁ ([⌊n/2⌋..n-1])</text>

          <text x="250" y="126" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">0-indexed: Cha = ⌊(i−1)/2⌋ · Con trái = 2i + 1 · Con phải = 2i + 2</text>
        </svg>`
    },
    {
      id: 'tip-hp-updown',
      moduleId: 'heap',
      stageIds: ['hp-2', 'hp-4', 'hp-5'],
      badge: '⬆️⬇️ Không bao giờ nhầm',
      title: 'Phân biệt nhanh ReHeapUp (khi Push) vs ReHeapDown (khi Pop)',
      summary: 'Mọi thao tác sửa Heap đều tuân thủ triết lý **"Giữ hình dáng Complete Tree trước, sửa giá trị sau!"**',
      steps: [
        '**`push(x)` → ReHeapUp (Nổi bọt lên):** Luôn nhét `x` vào **cuối mảng**, rồi so với **1 cha duy nhất** → lớn hơn cha thì đổi chỗ leo lên!',
        '**`pop()` → ReHeapDown (Chìm xuống):** Không để trống gốc! Bốc **phần tử cuối mảng lấp lên đỉnh `[0]`**, giảm `size--`, rồi luôn chọn đổi với **con LỚN HƠN** (Max-Heap) để kéo xuống!',
        '**Xóa ở vị trí bất kỳ `i`:** Bốc phần tử cuối lấp vào `a[i]` → so với cha: nếu lớn hơn cha thì `ReHeapUp(i)`, ngược lại `ReHeapDown(i)`!'
      ],
      example: 'Bẫy hay gặp ở `ReHeapDown`: nếu cả 2 con đều lớn hơn cha (VD cha = `10`, trái = `50`, phải = `80`), BẮT BUỘC đổi với **`80` (con lớn nhất)** chứ không đổi với `50`!',
      svg: `
        <svg viewBox="0 0 500 144" width="500" height="144" role="img" aria-label="So sánh ReHeapUp và ReHeapDown">
          <defs>
            <marker id="tip-hu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
            <marker id="tip-hd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-rose)"/></marker>
          </defs>
          <!-- Left: Push / ReHeapUp -->
          <rect x="14" y="12" width="224" height="120" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="126" y="32" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">⬆️ PUSH → ReHeapUp</text>
          <circle cx="96" cy="58" r="14" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="96" y="62" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">66</text>
          <circle cx="154" cy="100" r="15" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/><text x="154" y="104" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">90</text>
          <path d="M 140 90 L 112 69" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#tip-hu)"/>
          <text x="126" y="124" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">Đặt cuối → So 1 Cha → Leo lên!</text>

          <!-- Right: Pop / ReHeapDown -->
          <rect x="262" y="12" width="224" height="120" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-rose)" stroke-width="1.8"/>
          <text x="374" y="32" text-anchor="middle" fill="var(--svg-label-rose)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">⬇️ POP → ReHeapDown</text>
          <circle cx="374" cy="56" r="14" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/><text x="374" y="60" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">10</text>
          <circle cx="326" cy="98" r="14" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.6"/><text x="326" y="102" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">50</text>
          <circle cx="422" cy="98" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="422" y="102" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">80 ★</text>
          <path d="M 386 67 L 408 86" stroke="var(--svg-stroke-rose)" stroke-width="2.4" marker-end="url(#tip-hd)"/>
          <text x="374" y="124" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">Bốc cuối lên đỉnh → Đổi con MAX!</text>
        </svg>`
    },

    /* ======================== 9. GRAPH ======================== */
    {
      id: 'tip-gr-cycle3color',
      moduleId: 'graph',
      stageIds: ['gr-1', 'gr-2', 'gr-3'],
      badge: '🎨 Mẹo DFS 3 Màu',
      title: 'Phát hiện Chu trình Đồ thị Có hướng — Chỉ gặp đỉnh màu VÀNG (đang trên Stack) mới là Chu trình!',
      summary: 'Trên đồ thị **có hướng**, thấy một đỉnh đã thăm (`visited == true`) **CHƯA CHẮC có chu trình**! Dùng bảng **3 màu (`0 – 1 – 2`)** là chuẩn 100%:',
      steps: [
        '⚪ **Màu 0 (Chưa thăm):** Chưa từng bước tới.',
        '🟡 **Màu 1 (Đang thăm — Nằm trên Call Stack):** Tổ tiên trực tiếp của nút hiện tại → gặp cung chĩa vào **Màu 1 (Back-edge)** ⇒ **CHẮC CHẮN CÓ CHU TRÌNH!**',
        '🟢 **Màu 2 (Đã xong — Đã POP khỏi Stack):** Nhánh đó đã đóng rồi → gặp cung chĩa vào **Màu 2 (Cross/Forward-edge)** ⇒ **KHÔNG phải chu trình!**'
      ],
      example: 'Đồ thị `A → B → C` và `A → C`: khi từ `A` đi sang `C`, `C` đã có màu **2 (Xanh)** do nhánh `A→B→C` chạy xong trước đó → **KHÔNG có chu trình**!',
      svg: `
        <svg viewBox="0 0 500 156" width="500" height="156" role="img" aria-label="DFS 3 màu phát hiện chu trình đồ thị có hướng">
          <defs>
            <marker id="tip-gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-rose)"/></marker>
            <marker id="tip-gg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
            <marker id="tip-ge" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-edge)"/></marker>
          </defs>
          <!-- Left: Cycle (Back-edge to Yellow 1) -->
          <rect x="12" y="10" width="226" height="136" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-rose)" stroke-width="1.8"/>
          <text x="125" y="29" text-anchor="middle" fill="var(--svg-label-rose)" font-size="9.8" font-weight="800" font-family="var(--font-mono)">⚠ Trỏ về VÀNG(1) = CHU TRÌNH</text>
          <line x1="68" y1="62" x2="112" y2="62" stroke="var(--svg-edge)" stroke-width="2" marker-end="url(#tip-ge)"/>
          <line x1="142" y1="62" x2="184" y2="62" stroke="var(--svg-edge)" stroke-width="2" marker-end="url(#tip-ge)"/>
          <path d="M 198 78 Q 125 128 56 78" fill="none" stroke="var(--svg-stroke-rose)" stroke-width="2.4" stroke-dasharray="4 3" marker-end="url(#tip-gr)"/>
          <circle cx="52" cy="62" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="52" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">A(1)</text>
          <circle cx="127" cy="62" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="127" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">B(1)</text>
          <circle cx="200" cy="62" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="200" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">C(1)</text>
          <text x="125" y="132" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10" font-weight="800" font-family="var(--font-mono)">C → A (A vẫn đang trên Stack!)</text>

          <!-- Right: DAG (Cross-edge to Green 2) -->
          <rect x="262" y="10" width="226" height="136" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="375" y="29" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.8" font-weight="800" font-family="var(--font-mono)">✓ Về XANH(2) = DAG (an toàn)</text>
          <line x1="318" y1="62" x2="362" y2="62" stroke="var(--svg-edge)" stroke-width="2" marker-end="url(#tip-ge)"/>
          <line x1="392" y1="62" x2="434" y2="62" stroke="var(--svg-edge)" stroke-width="2" marker-end="url(#tip-ge)"/>
          <path d="M 308 78 Q 375 124 442 78" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#tip-gg)"/>
          <circle cx="302" cy="62" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="302" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">A(1)</text>
          <circle cx="377" cy="62" r="15" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="377" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">B(2)</text>
          <circle cx="450" cy="62" r="15" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="450" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">C(2)</text>
          <text x="375" y="132" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">A → C (C đã thoát khỏi Stack → DAG)</text>
        </svg>`
    },
    {
      id: 'tip-gr-mst-dijkstra',
      moduleId: 'graph',
      stageIds: ['gr-4', 'gr-5'],
      badge: '🧭 Phân biệt 10 giây',
      title: 'Kruskal vs Prim vs Dijkstra — Khác nhau đúng 1 dòng công thức!',
      summary: 'Rất nhiều bạn làm nhầm Prim với Dijkstra trên cùng 1 đồ thị trọng số. Chỉ cần nhớ **Prim so 1 cạnh**, còn **Dijkstra cộng dồn cả đoạn đường từ nguồn**!',
      steps: [
        '**Kruskal (MST theo Cạnh):** Sắp xếp tất cả cạnh tăng dần + dùng **DSU** né chu trình → dừng ở `|V| - 1` cạnh. *(Bằng trọng số ở HCMUT: ưu tiên tổng 2 đỉnh nhỏ hơn!)*',
        '**Prim (MST theo Đỉnh):** Lan từ 1 đỉnh, chọn cạnh đơn nhẹ nhất **`w(u, v)`** nối từ tập đã chọn ra ngoài.',
        '**Dijkstra (Đường ngắn nhất từ 1 nguồn):** Lan từ 1 đỉnh, thư giãn bằng **TỔNG `dist[u] + w(u, v) < dist[v]`** (cấm cạnh trọng số âm!).'
      ],
      example: 'Từ `A` đi `C` qua `B` (`A—B: 2`, `B—C: 3`, `A—C: 4`): **Prim** chọn cạnh `B—C (3 < 4)`, còn **Dijkstra** giữ đường `A—C (4 < 2 + 3 = 5)`!',
      svg: `
        <svg viewBox="0 0 500 154" width="500" height="154" role="img" aria-label="Phân biệt Prim và Dijkstra trên cùng tam giác A B C">
          <!-- Prim box -->
          <rect x="14" y="10" width="224" height="134" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="126" y="30" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">🌱 PRIM (So 1 cạnh đơn w)</text>
          <line x1="72" y1="60" x2="180" y2="60" stroke="var(--svg-stroke-emerald)" stroke-width="2.8"/>
          <line x1="180" y1="60" x2="126" y2="112" stroke="var(--svg-stroke-emerald)" stroke-width="2.8"/>
          <line x1="72" y1="60" x2="126" y2="112" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <circle cx="72" cy="60" r="14" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="72" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">A</text>
          <circle cx="180" cy="60" r="14" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="180" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">B</text>
          <circle cx="126" cy="112" r="14" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="126" y="116" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">C</text>
          <text x="126" y="53" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">2</text>
          <text x="166" y="96" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">3 ✓</text>
          <text x="86" y="96" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10.5" font-family="var(--font-mono)">4</text>
          <text x="126" y="138" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">Chọn B-C (3 &lt; 4) ⇒ MST = 5</text>

          <!-- Dijkstra box -->
          <rect x="262" y="10" width="224" height="134" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <text x="374" y="30" text-anchor="middle" fill="var(--svg-label-amber)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">🧭 DIJKSTRA (Cộng dồn từ A)</text>
          <line x1="320" y1="60" x2="428" y2="60" stroke="var(--svg-stroke-amber)" stroke-width="2.8"/>
          <line x1="428" y1="60" x2="374" y2="112" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="320" y1="60" x2="374" y2="112" stroke="var(--svg-stroke-amber)" stroke-width="2.8"/>
          <circle cx="320" cy="60" r="14" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="320" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">A</text>
          <circle cx="428" cy="60" r="14" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="428" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">B</text>
          <circle cx="374" cy="112" r="14" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="374" y="116" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">C</text>
          <text x="374" y="53" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">2</text>
          <text x="414" y="96" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10.5" font-family="var(--font-mono)">3</text>
          <text x="334" y="96" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">4 ✓</text>
          <text x="374" y="138" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">Giữ A-C (4 &lt; 2+3=5) ⇒ d[C]=4</text>
        </svg>`
    },
    {
      id: 'tip-gr-neg-weight',
      moduleId: 'graph',
      stageIds: ['gr-5'],
      stageDefaultMode: { 'gr-5': 'dijkstra-fail' },
      badge: '⚠ Cạnh âm & Mọi cặp đỉnh',
      title: 'Vì sao Dijkstra sai khi có cạnh âm & Quy tắc tam giác Floyd-Warshall',
      summary: 'Đề lý thuyết rất hay hỏi phản ví dụ **tại sao Dijkstra không chạy được với cạnh âm**, và công thức vòng lặp **`k` ngoài cùng** của **Floyd-Warshall**!',
      steps: [
        '**Phản ví dụ 3 đỉnh:** `A→B (+5)`, `A→C (+2)`, `B→C (-4)`. Dijkstra chốt sớm `C = 2` nên bỏ lỡ đường ngắn hơn `A→B→C = 1`!',
        '**Bellman-Ford ($O(VE)$):** Thư giãn **tất cả cạnh `V − 1` lần**; nếu lượt thứ `V` vẫn giảm được ⇒ có **chu trình âm**.',
        '**Floyd-Warshall ($O(V^3)$):** Tìm đường ngắn nhất giữa **mọi cặp `(i, j)`** qua đỉnh trung gian `k` (**`for k` bắt buộc nằm ngoài cùng!**).'
      ],
      example: 'Chuyển qua tab **Floyd-Warshall** để nhớ ngay tam giác `i → k → j` và tránh lỗi đặt `k` vào vòng trong!',
      interactiveModes: [
        { id: 'dijkstra-fail', label: '⚠ Dijkstra vs Cạnh âm' },
        { id: 'floyd', label: '🔺 Floyd-Warshall (i→k→j)' }
      ],
      renderInteractiveSVG: buildGraphNegSVG
    },
    {
      id: 'tip-bst-expr-tree',
      moduleId: 'bst',
      stageIds: ['bst-2'],
      badge: '🌳 Đề cương HK261 · Buổi 5',
      title: 'Cây Biểu thức (Expression Tree): 1 cây ra cả Prefix, Infix & Postfix!',
      summary: 'Với cây biểu thức, **lá luôn là toán hạng** và **nút trong luôn là toán tử**. Dựng từ **Postfix** chỉ cần 1 Stack (nhớ pop **PHẢI trước, TRÁI sau**!).',
      steps: [
        '**Duyệt NLR (PreOrder):** ra ngay **Prefix** (`* + 3 4 - 5 2`).',
        '**Duyệt LNR (InOrder có ngoặc):** ra ngay **Infix** (`((3 + 4) * (5 - 2))`).',
        '**Duyệt LRN (PostOrder):** ra ngay **Postfix** (`3 4 + 5 2 - *`) — cũng là thứ tự tính toán tự nhiên (`7 * 3 = 21`)!'
      ],
      example: 'Bất biến hay hỏi thi: biểu thức toàn toán tử 2 ngôi luôn có **`số lá (toán hạng) = số nút trong (toán tử) + 1`**!',
      svg: `
        <svg viewBox="0 0 540 185" width="540" height="185" role="img" aria-label="Cây biểu thức cho ((3 + 4) * (5 - 2))">
          <rect x="10" y="8" width="236" height="169" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/>
          <text x="128" y="25" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.2" font-weight="800" font-family="var(--font-mono)">CÂY ((3 + 4) * (5 - 2))</text>
          ${dEdge(128, 56, 74, 102)}${dEdge(128, 56, 182, 102)}
          ${dEdge(74, 102, 46, 146)}${dEdge(74, 102, 102, 146)}
          ${dEdge(182, 102, 154, 146)}${dEdge(182, 102, 210, 146)}
          ${dNode(128, 56, '*', { r: 15, fill: 'var(--svg-node-active)', stroke: 'var(--svg-stroke-amber)' })}
          ${dNode(74, 102, '+', { r: 14, fill: 'var(--svg-node-queued)', stroke: 'var(--svg-stroke-violet)' })}
          ${dNode(182, 102, '-', { r: 14, fill: 'var(--svg-node-queued)', stroke: 'var(--svg-stroke-violet)' })}
          ${dNode(46, 146, '3', { r: 13, fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)' })}
          ${dNode(102, 146, '4', { r: 13, fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)' })}
          ${dNode(154, 146, '5', { r: 13, fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)' })}
          ${dNode(210, 146, '2', { r: 13, fill: 'var(--svg-node-visited)', stroke: 'var(--svg-stroke-emerald)' })}

          <rect x="260" y="8" width="270" height="169" rx="9" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/>
          <text x="395" y="28" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.4" font-weight="800" font-family="var(--font-mono)">3 KÝ PHÁP &amp; CÁCH DỰNG BẰNG STACK</text>
          <text x="276" y="54" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">NLR (Prefix) :</text>
          <text x="372" y="54" fill="var(--svg-node-text)" font-size="10" font-weight="700" font-family="var(--font-mono)">* + 3 4 - 5 2</text>
          <text x="276" y="76" fill="var(--svg-label-cyan)" font-size="10" font-weight="800" font-family="var(--font-mono)">LNR (Infix)  :</text>
          <text x="372" y="76" fill="var(--svg-node-text)" font-size="10" font-weight="700" font-family="var(--font-mono)">((3+4)*(5-2))</text>
          <text x="276" y="98" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">LRN (Postfix):</text>
          <text x="372" y="98" fill="var(--svg-node-text)" font-size="10" font-weight="700" font-family="var(--font-mono)">3 4 + 5 2 - *</text>
          <line x1="274" y1="112" x2="516" y2="112" stroke="var(--svg-edge)" stroke-width="1" stroke-dasharray="3 3"/>
          <text x="276" y="131" fill="var(--svg-label-rose)" font-size="9.6" font-weight="800" font-family="var(--font-mono)">Dựng từ Postfix gặp toán tử op:</text>
          <text x="276" y="148" fill="var(--svg-node-text)" font-size="9.4" font-family="var(--font-mono)">R = pop(); L = pop(); push(op(L, R));</text>
          <text x="276" y="165" fill="var(--svg-label-muted)" font-size="9" font-family="var(--font-mono)">Lá = toán hạng (4) · Nút trong = toán tử (3)</text>
        </svg>`
    },
    {
      id: 'tip-hsh-self-org',
      moduleId: 'hashing',
      stageIds: ['hsh-1'],
      badge: '🔎 Đề cương HK261 · Buổi 9',
      title: 'Danh sách Tự tổ chức (Self-Organizing List): MTF vs Transpose vs Count',
      summary: 'Khi tần suất truy vấn **không đều** (một vài khóa gọi suốt), ta cho danh sách tự đẩy khóa vừa tìm thấy lên trước để lần sau đỡ duyệt xa!',
      steps: [
        '**Move-to-Front (MTF):** Tìm thấy `D` → cắt **`D` đưa thẳng lên đầu** (`[D, A, B, C, E]`). Phản ứng cực nhanh nhưng dễ bị 1 truy vấn lạ phá vị trí đầu.',
        '**Transpose:** Chỉ đổi chỗ `D` với **phần tử liền trước (`C`)** (`[A, B, D, C, E]`). Mượt và bền hơn khi chạy lâu.',
        '**Frequency Count:** Tăng `count[D]++` rồi sắp giảm dần theo `count`. Tối ưu xác suất cố định nhưng tốn bộ nhớ đếm.'
      ],
      example: 'Bắt đầu `[A, B, C, D, E]`, chuỗi tìm `D, B, D`: MTF cho **`[D, B, A, C, E]`**; Transpose cho **`[B, D, A, C, E]`**!',
      svg: `
        <svg viewBox="0 0 540 166" width="540" height="166" role="img" aria-label="So sánh 3 chiến lược danh sách tự tổ chức MTF, Transpose và Frequency Count">
          <text x="270" y="20" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.8" font-weight="800" font-family="var(--font-mono)">Ban đầu: [ A ] → [ B ] → [ C ] → [ D ] → [ E ]   (vừa tìm thấy D)</text>

          <rect x="14" y="34" width="512" height="36" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.5"/>
          <text x="26" y="56" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">1. MTF (Lên đầu):</text>
          <text x="168" y="56" fill="var(--svg-node-text)" font-size="10.2" font-weight="800" font-family="var(--font-mono)">[ D ] → [ A ] → [ B ] → [ C ] → [ E ]</text>
          <text x="415" y="56" fill="var(--svg-label-muted)" font-size="9.2" font-family="var(--font-mono)">Nhanh nhạy nhất</text>

          <rect x="14" y="79" width="512" height="36" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.5"/>
          <text x="26" y="101" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">2. Transpose (Kề):</text>
          <text x="168" y="101" fill="var(--svg-node-text)" font-size="10.2" font-weight="800" font-family="var(--font-mono)">[ A ] → [ B ] → [ D ] ↔ [ C ] → [ E ]</text>
          <text x="415" y="101" fill="var(--svg-label-muted)" font-size="9.2" font-family="var(--font-mono)">Ít nhiễu nhất</text>

          <rect x="14" y="124" width="512" height="36" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-violet)" stroke-width="1.5"/>
          <text x="26" y="146" fill="var(--svg-label-cyan)" font-size="10" font-weight="800" font-family="var(--font-mono)">3. Count (Đếm):</text>
          <text x="168" y="146" fill="var(--svg-node-text)" font-size="10.2" font-weight="800" font-family="var(--font-mono)">D(1) → A(0) → B(0) → C(0) → E(0)</text>
          <text x="415" y="146" fill="var(--svg-label-muted)" font-size="9.2" font-family="var(--font-mono)">Chuẩn dài hạn</text>
        </svg>`
    },
    {
      id: 'tip-srt-external',
      moduleId: 'sorting',
      stageIds: ['srt-5'],
      badge: '💾 Đề cương HK261 · Buổi 8',
      title: 'External Sorting: File quá lớn so với RAM thì sắp xếp thế nào?',
      summary: 'Khi dữ liệu `100 GB` nhưng RAM chỉ có `4 GB`, không thể nạp hết mảng vào QuickSort! Ta dùng **2 pha: Tạo các Run đã sort trên đĩa → Trộn `k`-way bằng Min-Heap**.',
      steps: [
        '**Pha 1 (Run Generation):** Đọc từng khối vừa RAM (`M`), sort nội bộ (hoặc Replacement Selection cho run dài TB `2M`) rồi ghi thành `R` file *Run* tăng dần.',
        '**Pha 2 (`k`-Way Merge):** Đưa phần tử đầu của mỗi Run vào **Min-Heap kích thước `k`**; liên tục pop phần tử nhỏ nhất ra file đích và nạp số tiếp theo từ đúng Run vừa pop!',
        '**Số lượt quét đĩa:** giảm mạnh xuống **`⌈log_k R⌉` passes** (thay vì `log_2` như trộn 2 đường).'
      ],
      example: 'Ví dụ `1000` bản ghi, RAM chứa `100`: tạo `10` Runs rồi dùng **`10`-way merge (Min-Heap 10 phần tử)** trộn xong trong **1 lượt**!',
      svg: `
        <svg viewBox="0 0 540 176" width="540" height="176" role="img" aria-label="Quy trình External Sorting 2 pha với k-way merge bằng Min-Heap">
          ${dArrowDefs('extsrt')}
          <rect x="12" y="16" width="108" height="130" rx="8" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/>
          <text x="66" y="42" text-anchor="middle" fill="var(--svg-label-rose)" font-size="9.8" font-weight="800" font-family="var(--font-mono)">FILE LỚN</text>
          <text x="66" y="60" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.2" font-family="var(--font-mono)">(N &gt;&gt; RAM)</text>
          <text x="66" y="88" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.6" font-family="var(--font-mono)">Cắt khối</text>
          <text x="66" y="102" text-anchor="middle" fill="var(--svg-label-muted)" font-size="8.6" font-family="var(--font-mono)">size = M</text>
          <text x="66" y="122" text-anchor="middle" fill="var(--svg-label-amber)" font-size="8.8" font-weight="700" font-family="var(--font-mono)">Pha 1: Sort</text>

          <line x1="122" y1="42" x2="154" y2="38" stroke="var(--svg-stroke-amber)" stroke-width="2" marker-end="url(#extsrt-amb)"/>
          <line x1="122" y1="81" x2="154" y2="81" stroke="var(--svg-stroke-amber)" stroke-width="2" marker-end="url(#extsrt-amb)"/>
          <line x1="122" y1="120" x2="154" y2="124" stroke="var(--svg-stroke-amber)" stroke-width="2" marker-end="url(#extsrt-amb)"/>

          <rect x="158" y="20" width="108" height="32" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.5"/>
          <text x="212" y="40" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">Run 1: 2, 9, 14</text>
          <rect x="158" y="65" width="108" height="32" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.5"/>
          <text x="212" y="85" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">Run 2: 1, 7, 20</text>
          <rect x="158" y="110" width="108" height="32" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.5"/>
          <text x="212" y="130" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.2" font-weight="700" font-family="var(--font-mono)">Run 3: 4, 8, 15</text>

          <line x1="268" y1="36" x2="300" y2="68" stroke="var(--svg-stroke-emerald)" stroke-width="2" marker-end="url(#extsrt-em)"/>
          <line x1="268" y1="81" x2="300" y2="81" stroke="var(--svg-stroke-emerald)" stroke-width="2" marker-end="url(#extsrt-em)"/>
          <line x1="268" y1="126" x2="300" y2="94" stroke="var(--svg-stroke-emerald)" stroke-width="2" marker-end="url(#extsrt-em)"/>

          <rect x="304" y="42" width="104" height="78" rx="9" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <text x="356" y="69" text-anchor="middle" fill="var(--svg-label-amber)" font-size="9.8" font-weight="800" font-family="var(--font-mono)">MIN-HEAP</text>
          <text x="356" y="85" text-anchor="middle" fill="var(--svg-node-text)" font-size="9" font-weight="700" font-family="var(--font-mono)">(size k = 3)</text>
          <text x="356" y="103" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9" font-weight="800" font-family="var(--font-mono)">min = 1 → pop</text>

          <line x1="410" y1="81" x2="438" y2="81" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#extsrt-em)"/>

          <rect x="442" y="34" width="88" height="94" rx="8" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="486" y="60" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">OUTPUT</text>
          <text x="486" y="80" text-anchor="middle" fill="var(--svg-node-text)" font-size="8.6" font-weight="700" font-family="var(--font-mono)">1, 2, 4, 7,</text>
          <text x="486" y="95" text-anchor="middle" fill="var(--svg-node-text)" font-size="8.6" font-weight="700" font-family="var(--font-mono)">8, 9, 14,</text>
          <text x="486" y="110" text-anchor="middle" fill="var(--svg-node-text)" font-size="8.6" font-weight="700" font-family="var(--font-mono)">15, 20 ✓</text>

          <text x="270" y="162" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="8.9" font-weight="700" font-family="var(--font-mono)">Số lượt trộn đĩa: ⌈log_k(R)⌉   ·   Polyphase Merge tối ưu khi ít file tạm</text>
        </svg>`
    }
  ];

  function getByModule(modId) {
    return TIPS.filter(t => t.moduleId === modId);
  }
  function getForStage(modId, stageId) {
    return TIPS.filter(t => t.moduleId === modId && Array.isArray(t.stageIds) && t.stageIds.includes(stageId));
  }
  function getById(id) {
    return TIPS.find(t => t.id === id) || null;
  }

  global.DSAVisualTips = {
    TIPS,
    getByModule,
    getForStage,
    getById
  };
})(window);
