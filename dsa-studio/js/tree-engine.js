/* ==========================================================================
   Pure DSA Simulation Engine 3: Binary Tree, BST, AVL, Splay & B-Tree
   100% aligned with HCMUT CO2003 conventions (1-based height, Max-Left delete,
   Bracket Notation parser for both 'N' and '-', Splay Bottom-Up & Top-Down
   step-by-step Zig/Zag/Zig-Zig/Zig-Zag + Split Forest, AVL with 3-node spine,
   role tags & curved rotation arrows, B-Tree / M-Way Tree with Overflow/Split
   & Underflow/Borrow/Merge snapshots, and Growing Tree Reconstruction!)
   ========================================================================== */
(function (global) {
  'use strict';

  function parseTokens(str) {
    if (Array.isArray(str)) return str.map(x => String(x).trim()).filter(Boolean);
    return String(str || '').split(/[\s,;]+/).map(x => x.trim()).filter(Boolean);
  }

  function compareKeys(a, b) {
    const na = Number(a), nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb) && String(a).trim() !== '' && String(b).trim() !== '') {
      return na - nb;
    }
    return String(a).localeCompare(String(b));
  }

  function cloneTree(node) {
    if (!node) return null;
    return {
      key: node.key,
      left: cloneTree(node.left),
      right: cloneTree(node.right),
      height: node.height || 1,
      bf: node.bf || 0
    };
  }

  function updateHeightsAndBF(node) {
    if (!node) return 0;
    const lh = updateHeightsAndBF(node.left);
    const rh = updateHeightsAndBF(node.right);
    node.height = 1 + Math.max(lh, rh);
    node.bf = lh - rh; // +1 = LH (Left Higher), 0 = EH, -1 = RH (Right Higher)
    return node.height;
  }

  /* ==================== TREE METRICS & TRAVERSALS ==================== */

  function analyzeBinaryTree(root) {
    if (!root) {
      return {
        nodeCount: 0, height: 0, nlr: [], lnr: [], lrn: [], bfs: [],
        leaves: [], leafSum: 0, levels: [], levelSums: [],
        isBST: true, isComplete: true, isAVL: true, bracket: 'N'
      };
    }
    updateHeightsAndBF(root);
    const nlr = [], lnr = [], lrn = [], bfs = [], leaves = [];
    const levels = [];

    function dfs(u, depth) {
      if (!u) return;
      nlr.push(u.key);
      if (!levels[depth]) levels[depth] = [];
      levels[depth].push(u.key);
      if (!u.left && !u.right) leaves.push(u.key);
      dfs(u.left, depth + 1);
      lnr.push(u.key);
      dfs(u.right, depth + 1);
      lrn.push(u.key);
    }
    dfs(root, 0);

    const q = [root];
    let seenNull = false;
    let isComplete = true;
    while (q.length) {
      const cur = q.shift();
      bfs.push(cur.key);
      if (cur.left) {
        if (seenNull) isComplete = false;
        q.push(cur.left);
      } else seenNull = true;
      if (cur.right) {
        if (seenNull) isComplete = false;
        q.push(cur.right);
      } else seenNull = true;
    }

    let isBST = true;
    let isAVL = true;
    function check(u, minK, maxK) {
      if (!u) return;
      if (minK !== null && compareKeys(u.key, minK) < 0) isBST = false;
      if (maxK !== null && compareKeys(u.key, maxK) > 0) isBST = false;
      if (Math.abs(u.bf) > 1) isAVL = false;
      check(u.left, minK, u.key);
      check(u.right, u.key, maxK);
    }
    check(root, null, null);

    function toBracket(u) {
      if (!u) return 'N';
      if (!u.left && !u.right) return String(u.key);
      return `${u.key}(${toBracket(u.left)},${toBracket(u.right)})`;
    }

    const sumArr = (arr) => arr.reduce((acc, x) => acc + (Number.isNaN(Number(x)) ? 0 : Number(x)), 0);
    return {
      nodeCount: nlr.length,
      height: root.height,
      nlr, lnr, lrn, bfs, leaves,
      leafSum: sumArr(leaves),
      levels,
      levelSums: levels.map(sumArr),
      isBST,
      isComplete,
      isAVL: isBST && isAVL,
      bracket: toBracket(root)
    };
  }

  /* ==================== PARSE BRACKET NOTATION (Both 'N' and '-') ==================== */

  function parseBracketTree(raw) {
    const s = String(raw || '').trim();
    if (!s) return null;
    const toks = [];
    let i = 0;
    while (i < s.length) {
      if (/[\s,]/.test(s[i])) { i++; continue; }
      if (s[i] === '(' || s[i] === ')') { toks.push(s[i++]); continue; }
      let atom = '';
      while (i < s.length && !/[\s,()]/.test(s[i])) atom += s[i++];
      toks.push(atom);
    }
    let pos = 0;
    function parseNode() {
      if (pos >= toks.length) return null;
      const tk = toks[pos];
      if (tk === ')') return null;
      pos++;
      if (/^(N|NULL|-|null|nil)$/i.test(tk)) return null;
      const keyVal = !Number.isNaN(Number(tk)) ? Number(tk) : tk;
      const node = { key: keyVal, left: null, right: null };
      if (pos < toks.length && toks[pos] === '(') {
        pos++;
        node.left = parseNode();
        if (pos < toks.length && toks[pos] !== ')') {
          node.right = parseNode();
        }
        if (pos < toks.length && toks[pos] === ')') pos++;
      }
      return node;
    }
    const root = parseNode();
    if (root) updateHeightsAndBF(root);
    return root;
  }

  /* ==================== GROWING STEP-BY-STEP TREE RECONSTRUCTION ==================== */

  function reconstructFromPreIn(preRaw, inRaw) {
    const pre = parseTokens(preRaw);
    const ino = parseTokens(inRaw);
    const steps = [];
    const builtKeys = [];
    let partialRoot = null;

    function build(pStart, pEnd, iStart, iEnd, side, parentRef, attachField) {
      if (pStart > pEnd || iStart > iEnd) return null;
      const rootVal = pre[pStart];
      const idx = ino.indexOf(rootVal, iStart);
      if (idx === -1 || idx > iEnd) return null;
      const leftLen = idx - iStart;
      const rightLen = iEnd - idx;
      const keyVal = !Number.isNaN(Number(rootVal)) ? Number(rootVal) : rootVal;
      const node = { key: keyVal, left: null, right: null, height: 1, bf: 0 };

      if (!parentRef) partialRoot = node;
      else parentRef[attachField] = node;
      builtKeys.push(keyVal);
      updateHeightsAndBF(partialRoot);

      const sideChar = attachField === 'left' ? 'L' : (attachField === 'right' ? 'R' : 'ROOT');
      const leftSliceStr = ino.slice(iStart, idx).join(', ') || '∅';
      const rightSliceStr = ino.slice(idx + 1, iEnd + 1).join(', ') || '∅';

      steps.push({
        op: side === 'Root' ? `Chọn gốc ${rootVal}` : `Gắn ${rootVal} vào ${side}`,
        badge: side,
        key: keyVal,
        tree: cloneTree(partialRoot),
        active: [keyVal],
        visited: [...builtKeys],
        edgeHighlights: parentRef ? [{ from: parentRef.key, to: keyVal, tone: 'amber', label: sideChar }] : [],
        nodeTags: { [keyVal]: { text: side === 'Root' ? 'GỐC' : `MỚI (${sideChar})`, tone: 'amber' } },
        banner: { text: `Đầu PreOrder = ${rootVal} → tách InOrder: Trái [${leftSliceStr}] | Phải [${rightSliceStr}]`, tone: 'cyan' },
        sliceInfo: {
          mode: 'pre-in',
          primary: pre,
          inorder: ino,
          pStart, pEnd, pRootIdx: pStart,
          iStart, iEnd, iRootIdx: idx,
          rootVal, leftLen, rightLen
        },
        desc: `Lấy đầu đoạn **PreOrder** được gốc **\`${rootVal}\`**${parentRef ? ` (gắn làm con ${attachField === 'left' ? '**TRÁI**' : '**PHẢI**'} của \`${parentRef.key}\`)` : ' (làm gốc cả cây)'} → Tìm \`${rootVal}\` trong **InOrder** tách ra: nhánh trái có **${leftLen}** nút (\`[${leftSliceStr}]\`), nhánh phải có **${rightLen}** nút (\`[${rightSliceStr}]\`).`
      });

      build(pStart + 1, pStart + leftLen, iStart, idx - 1, `Trái(${rootVal})`, node, 'left');
      build(pStart + leftLen + 1, pEnd, idx + 1, iEnd, `Phải(${rootVal})`, node, 'right');
      return node;
    }

    const root = build(0, pre.length - 1, 0, ino.length - 1, 'Root', null, null);
    if (root) updateHeightsAndBF(root);
    return { root, info: analyzeBinaryTree(root), steps };
  }

  function reconstructFromInPost(inRaw, postRaw, modeTag = 'in-post') {
    const ino = parseTokens(inRaw);
    const post = parseTokens(postRaw);
    const steps = [];
    const builtKeys = [];
    let partialRoot = null;

    function build(iStart, iEnd, poStart, poEnd, side, parentRef, attachField) {
      if (iStart > iEnd || poStart > poEnd) return null;
      const rootVal = post[poEnd];
      const idx = ino.indexOf(rootVal, iStart);
      if (idx === -1 || idx > iEnd) return null;
      const leftLen = idx - iStart;
      const rightLen = iEnd - idx;
      const keyVal = !Number.isNaN(Number(rootVal)) ? Number(rootVal) : rootVal;
      const node = { key: keyVal, left: null, right: null, height: 1, bf: 0 };

      if (!parentRef) partialRoot = node;
      else parentRef[attachField] = node;
      builtKeys.push(keyVal);
      updateHeightsAndBF(partialRoot);

      const sideChar = attachField === 'left' ? 'L' : (attachField === 'right' ? 'R' : 'ROOT');
      const leftSliceStr = ino.slice(iStart, idx).join(', ') || '∅';
      const rightSliceStr = ino.slice(idx + 1, iEnd + 1).join(', ') || '∅';

      steps.push({
        op: side === 'Root' ? `Chọn gốc ${rootVal}` : `Gắn ${rootVal} vào ${side}`,
        badge: side,
        key: keyVal,
        tree: cloneTree(partialRoot),
        active: [keyVal],
        visited: [...builtKeys],
        edgeHighlights: parentRef ? [{ from: parentRef.key, to: keyVal, tone: 'amber', label: sideChar }] : [],
        nodeTags: { [keyVal]: { text: side === 'Root' ? 'GỐC' : `MỚI (${sideChar})`, tone: 'amber' } },
        banner: { text: `Cuối PostOrder = ${rootVal} → tách InOrder: Trái [${leftSliceStr}] | Phải [${rightSliceStr}]`, tone: 'cyan' },
        sliceInfo: {
          mode: modeTag,
          primary: post,
          inorder: ino,
          pStart: poStart, pEnd: poEnd, pRootIdx: poEnd,
          iStart, iEnd, iRootIdx: idx,
          rootVal, leftLen, rightLen
        },
        desc: `Lấy **cuối** đoạn PostOrder được gốc **\`${rootVal}\`**${parentRef ? ` (gắn làm con ${attachField === 'left' ? '**TRÁI**' : '**PHẢI**'} của \`${parentRef.key}\`)` : ' (làm gốc cả cây)'} → Tách **InOrder**: nhánh trái \`[${leftSliceStr}]\` (${leftLen} nút), nhánh phải \`[${rightSliceStr}]\` (${rightLen} nút).`
      });

      build(iStart, idx - 1, poStart, poStart + leftLen - 1, `Trái(${rootVal})`, node, 'left');
      build(idx + 1, iEnd, poStart + leftLen, poEnd - 1, `Phải(${rootVal})`, node, 'right');
      return node;
    }

    const root = build(0, ino.length - 1, 0, post.length - 1, 'Root', null, null);
    if (root) updateHeightsAndBF(root);
    return { root, info: analyzeBinaryTree(root), steps };
  }

  function reconstructBSTFromPost(postRaw) {
    const post = parseTokens(postRaw);
    const ino = [...post].sort(compareKeys);
    const res = reconstructFromInPost(ino, post, 'post-bst');
    if (res.steps.length) {
      res.steps[0].desc = `Vì đây là **BST**, sắp xếp tăng dần PostOrder lập tức ra **InOrder = \`[${ino.join(', ')}]\`**! ` + res.steps[0].desc;
    }
    return res;
  }

  function buildBSTFromPreOrder(preRaw) {
    const vals = parseTokens(preRaw).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    let root = null;
    for (const v of vals) root = bstInsertRaw(root, v);
    if (root) updateHeightsAndBF(root);
    return root;
  }

  /* ==================== BST ENGINE ==================== */

  function bstInsertRaw(root, key) {
    if (!root) return { key, left: null, right: null, height: 1, bf: 0 };
    if (compareKeys(key, root.key) < 0) root.left = bstInsertRaw(root.left, key);
    else root.right = bstInsertRaw(root.right, key);
    return root;
  }

  function bstInsertWithPath(root, key) {
    const path = [];
    if (!root) {
      return { root: { key, left: null, right: null, height: 1, bf: 0 }, path };
    }
    let cur = root;
    while (cur) {
      const goLeft = compareKeys(key, cur.key) < 0;
      path.push({ from: cur.key, dir: goLeft ? 'L' : 'R', to: goLeft ? (cur.left ? cur.left.key : key) : (cur.right ? cur.right.key : key) });
      if (goLeft) {
        if (!cur.left) { cur.left = { key, left: null, right: null, height: 1, bf: 0 }; break; }
        cur = cur.left;
      } else {
        if (!cur.right) { cur.right = { key, left: null, right: null, height: 1, bf: 0 }; break; }
        cur = cur.right;
      }
    }
    return { root, path };
  }

  function bstDeleteRaw(root, key, strategy = 'pred') {
    if (!root) return { node: null, note: `Không tìm thấy \`${key}\`.` };
    const cmp = compareKeys(key, root.key);
    if (cmp < 0) {
      const r = bstDeleteRaw(root.left, key, strategy);
      root.left = r.node;
      return { node: root, note: r.note, replacedBy: r.replacedBy };
    }
    if (cmp > 0) {
      const r = bstDeleteRaw(root.right, key, strategy);
      root.right = r.node;
      return { node: root, note: r.note, replacedBy: r.replacedBy };
    }
    if (!root.left) return { node: root.right, note: `Xóa \`${key}\` (không có con trái → nối con phải lên).`, replacedBy: null };
    if (!root.right) return { node: root.left, note: `Xóa \`${key}\` (không có con phải → nối con trái lên).`, replacedBy: null };
    if (strategy === 'succ') {
      let cur = root.right;
      while (cur.left) cur = cur.left;
      const rep = cur.key;
      root.key = rep;
      const r = bstDeleteRaw(root.right, rep, strategy);
      root.right = r.node;
      return { node: root, note: `Xóa \`${key}\` (2 con): thay bằng nhỏ nhất cây con phải \`${rep}\` (Successor).`, replacedBy: rep };
    } else {
      let cur = root.left;
      while (cur.right) cur = cur.right;
      const rep = cur.key;
      root.key = rep;
      const r = bstDeleteRaw(root.left, rep, strategy);
      root.left = r.node;
      return { node: root, note: `Xóa \`${key}\` (2 con): thay bằng lớn nhất cây con trái \`${rep}\` (Predecessor — chuẩn HCMUT).`, replacedBy: rep };
    }
  }

  function simulateBST(insertStr, deleteStr = '', delStrategy = 'pred', initRoot = null) {
    let root = initRoot ? cloneTree(initRoot) : null;
    const steps = [];
    if (root) {
      updateHeightsAndBF(root);
      steps.push({ op: 'INIT', tree: cloneTree(root), highlight: [], badge: 'Khởi tạo', desc: `Cây ban đầu có ${analyzeBinaryTree(root).nodeCount} nút.` });
    }
    const ins = parseTokens(insertStr).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    for (const k of ins) {
      const res = bstInsertWithPath(root, k);
      root = res.root;
      updateHeightsAndBF(root);
      const trail = res.path.map(p => `${p.from}(${p.dir === 'L' ? '<' : '≥'})`).join(' → ');
      const visited = res.path.map(p => p.from);
      const edgeHighlights = res.path.map((p, idx) => ({
        from: p.from, to: p.to,
        tone: idx === res.path.length - 1 ? 'amber' : 'cyan',
        label: p.dir === 'L' ? '<' : '≥'
      }));
      steps.push({
        op: `INSERT ${k}`,
        tree: cloneTree(root),
        highlight: [k],
        active: [k],
        visited,
        edgeHighlights,
        nodeTags: { [k]: { text: res.path.length ? 'LÁ MỚI' : 'GỐC', tone: 'amber' } },
        banner: { text: res.path.length ? `Chèn ${k}: ${trail} → gắn ${k}` : `Chèn ${k} làm GỐC BST`, tone: 'cyan' },
        badge: `+ ${k}`,
        desc: res.path.length
          ? `Chèn **\`${k}\`**: so sánh dọc đường \`${trail} → ${k}\` rồi gắn làm nút lá mới. Chiều cao H = **${root.height}**.`
          : `Chèn **\`${k}\`** vào cây rỗng làm nút gốc (H = 1).`
      });
    }
    const dels = parseTokens(deleteStr).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    for (const k of dels) {
      // Check if 2-child node to show replacement search step first!
      let cur = root;
      while (cur && compareKeys(cur.key, k) !== 0) {
        cur = compareKeys(k, cur.key) < 0 ? cur.left : cur.right;
      }
      if (cur && cur.left && cur.right) {
        const repEdges = [];
        const repVisited = [cur.key];
        let rep = delStrategy === 'succ' ? cur.right : cur.left;
        repEdges.push({ from: cur.key, to: rep.key, tone: 'amber', label: delStrategy === 'succ' ? '① R' : '① L' });
        repVisited.push(rep.key);
        while (delStrategy === 'succ' ? rep.left : rep.right) {
          const nxt = delStrategy === 'succ' ? rep.left : rep.right;
          repEdges.push({ from: rep.key, to: nxt.key, tone: 'emerald', label: delStrategy === 'succ' ? 'L' : 'R' });
          rep = nxt;
          repVisited.push(rep.key);
        }
        steps.push({
          op: `DELETE ${k} (Tìm thay thế)`,
          tree: cloneTree(root),
          danger: [k],
          active: [rep.key],
          visited: repVisited,
          edgeHighlights: repEdges,
          nodeTags: { [k]: { text: 'XÓA (2 con)', tone: 'rose' }, [rep.key]: { text: delStrategy === 'succ' ? 'Min-Right' : 'Max-Left', tone: 'amber' } },
          banner: { text: `Xóa ${k} (2 con): tìm ${delStrategy === 'succ' ? 'Min nhánh phải' : 'Max nhánh trái'} = ${rep.key}`, tone: 'amber' },
          badge: `Tìm ${rep.key}`,
          tone: 'warn',
          desc: `Nút **\`${k}\`** có đủ 2 con → đi theo đường \`${repVisited.join(' → ')}\` tìm được nút thay thế **\`${rep.key}\`**!`
        });
      }
      const r = bstDeleteRaw(root, k, delStrategy);
      root = r.node;
      if (root) updateHeightsAndBF(root);
      steps.push({
        op: `DELETE ${k}`,
        tree: cloneTree(root),
        highlight: r.replacedBy !== null && r.replacedBy !== undefined ? [r.replacedBy] : [],
        active: r.replacedBy !== null && r.replacedBy !== undefined ? [r.replacedBy] : [],
        nodeTags: r.replacedBy !== null && r.replacedBy !== undefined ? { [r.replacedBy]: { text: 'ĐÃ THAY ✓', tone: 'emerald' } } : {},
        banner: { text: `✓ Đã xóa ${k}${r.replacedBy !== null && r.replacedBy !== undefined ? ` (thay bằng ${r.replacedBy})` : ''}`, tone: 'emerald' },
        badge: `− ${k}`,
        tone: 'ok',
        desc: r.note
      });
    }
    return { root, info: analyzeBinaryTree(root), steps };
  }

  /* ==================== AVL TREE ENGINE (Full Spine + Role Tags + Curved Arrows!) ==================== */

  function hOf(n) { return n ? n.height : 0; }
  function bfOf(n) { return n ? hOf(n.left) - hOf(n.right) : 0; }
  function fixNode(n) {
    if (!n) return null;
    n.height = 1 + Math.max(hOf(n.left), hOf(n.right));
    n.bf = hOf(n.left) - hOf(n.right);
    return n;
  }

  function rotRight(y) {
    const x = y.left;
    const T2 = x.right;
    x.right = y;
    y.left = T2;
    fixNode(y);
    fixNode(x);
    return x;
  }

  function rotLeft(x) {
    const y = x.right;
    const T2 = y.left;
    y.left = x;
    x.right = T2;
    fixNode(x);
    fixNode(y);
    return y;
  }

  function parseInitialTree(initStr) {
    const s = String(initStr || '').trim();
    if (!s) return null;
    if (s.includes('(')) return parseBracketTree(s);
    return buildBSTFromPreOrder(s);
  }

  function parseOpsSequence(opsStr, extraDelStr = '') {
    const ops = [];
    const tokens = String(opsStr || '').split(/[\s,;]+/).map(x => x.trim()).filter(Boolean);
    for (const tk of tokens) {
      const m = tk.match(/^([IDSids]):(.+)$/);
      if (m) {
        const typ = m[1].toUpperCase();
        const raw = m[2];
        const key = !Number.isNaN(Number(raw)) ? Number(raw) : raw;
        ops.push({ type: typ === 'D' ? 'delete' : (typ === 'S' ? 'search' : 'insert'), key });
      } else {
        const key = !Number.isNaN(Number(tk)) ? Number(tk) : tk;
        ops.push({ type: 'insert', key });
      }
    }
    const dels = parseTokens(extraDelStr);
    for (const d of dels) {
      const key = !Number.isNaN(Number(d)) ? Number(d) : d;
      ops.push({ type: 'delete', key });
    }
    return ops;
  }

  function simulateAVL(opsStr, extraDelStr = '', initStr = '') {
    let root = parseInitialTree(initStr);
    const steps = [];
    const rotCounts = { LL: 0, RR: 0, LR: 0, RL: 0 };

    if (root) {
      updateHeightsAndBF(root);
      steps.push({
        op: 'INIT',
        tree: cloneTree(root),
        highlight: [],
        rotation: null,
        badge: 'Cây ban đầu',
        banner: { text: `Cây AVL ban đầu (N = ${analyzeBinaryTree(root).nodeCount}, H = ${root.height})`, tone: 'cyan' },
        desc: `Khởi tạo cây AVL từ biểu diễn ban đầu (\`NLR: ${analyzeBinaryTree(root).nlr.join(' ')}\`). Mỗi nút hiển thị **BF** ở góc trên phải và chiều cao **\`h\`** ở bên dưới.`
      });
    }

    function rebalance(node, rotLog, wrapRoot) {
      fixNode(node);
      const b = bfOf(node);
      const snapFull = (curSub) => {
        const full = wrapRoot ? wrapRoot(curSub) : curSub;
        const c = cloneTree(full);
        if (c) updateHeightsAndBF(c);
        return c;
      };
      if (b > 1) {
        const y = node.left;
        const childBF = bfOf(y);
        if (childBF >= 0) {
          rotCounts.LL++;
          const x = y.left;
          const tMoved = y.right;
          const before = snapFull(node);
          const nextNode = rotRight(node);
          const after = snapFull(nextNode);
          rotLog.push({
            type: 'LL', pivot: node.key, zKey: node.key, yKey: y.key,
            xKey: x ? x.key : null, tMovedKey: tMoved ? tMoved.key : null,
            zBF: b, yBF: childBF, before, after,
            desc: `Mất cân bằng **LL** tại \`z=${node.key}\` (BF=${b > 0 ? '+' + b : b}, con trái \`y=${y.key}\` có BF=${childBF >= 0 ? '+' + childBF : childBF}) ⇒ **Xoay đơn Phải \`rotateRight(${node.key})\`**: đưa \`${y.key}\` lên thay \`${node.key}\`${tMoved ? `, chuyển nhánh giữa \`${tMoved.key}\` sang làm con trái của \`${node.key}\`` : ''}.`
          });
          return nextNode;
        } else {
          rotCounts.LR++;
          const x = y.right;
          const childK = y.key;
          const t2 = x ? x.left : null;
          const t3 = x ? x.right : null;
          const before = snapFull(node);
          node.left = rotLeft(node.left);
          const mid = snapFull(node);
          const nextNode = rotRight(node);
          const after = snapFull(nextNode);
          rotLog.push({
            type: 'LR', pivot: node.key, childK, zKey: node.key, yKey: childK,
            xKey: x ? x.key : null, t2Key: t2 ? t2.key : null, t3Key: t3 ? t3.key : null,
            zBF: b, yBF: childBF, before, mid, after,
            desc: `Mất cân bằng **LR** (gấp khúc \`<\`) tại \`z=${node.key}\` (BF=+2, con trái \`y=${childK}\` có BF=${childBF}) ⇒ **Xoay kép LR**: ① \`rotateLeft(${childK})\` duỗi thẳng thành LL, ② \`rotateRight(${node.key})\` đưa trung vị **\`${x ? x.key : ''}\`** lên đỉnh!`
          });
          return nextNode;
        }
      }
      if (b < -1) {
        const y = node.right;
        const childBF = bfOf(y);
        if (childBF <= 0) {
          rotCounts.RR++;
          const x = y.right;
          const tMoved = y.left;
          const before = snapFull(node);
          const nextNode = rotLeft(node);
          const after = snapFull(nextNode);
          rotLog.push({
            type: 'RR', pivot: node.key, zKey: node.key, yKey: y.key,
            xKey: x ? x.key : null, tMovedKey: tMoved ? tMoved.key : null,
            zBF: b, yBF: childBF, before, after,
            desc: `Mất cân bằng **RR** tại \`z=${node.key}\` (BF=${b}, con phải \`y=${y.key}\` có BF=${childBF}) ⇒ **Xoay đơn Trái \`rotateLeft(${node.key})\`**: đưa \`${y.key}\` lên thay \`${node.key}\`${tMoved ? `, chuyển nhánh giữa \`${tMoved.key}\` sang làm con phải của \`${node.key}\`` : ''}.`
          });
          return nextNode;
        } else {
          rotCounts.RL++;
          const x = y.left;
          const childK = y.key;
          const t2 = x ? x.left : null;
          const t3 = x ? x.right : null;
          const before = snapFull(node);
          node.right = rotRight(node.right);
          const mid = snapFull(node);
          const nextNode = rotLeft(node);
          const after = snapFull(nextNode);
          rotLog.push({
            type: 'RL', pivot: node.key, childK, zKey: node.key, yKey: childK,
            xKey: x ? x.key : null, t2Key: t2 ? t2.key : null, t3Key: t3 ? t3.key : null,
            zBF: b, yBF: childBF, before, mid, after,
            desc: `Mất cân bằng **RL** (gấp khúc \`>\`) tại \`z=${node.key}\` (BF=−2, con phải \`y=${childK}\` có BF=+${childBF}) ⇒ **Xoay kép RL**: ① \`rotateRight(${childK})\` duỗi thẳng thành RR, ② \`rotateLeft(${node.key})\` đưa trung vị **\`${x ? x.key : ''}\`** lên đỉnh!`
          });
          return nextNode;
        }
      }
      return node;
    }

    function avlInsert(node, key, rotLog, wrapRoot, pathOut) {
      if (!node) return { key, left: null, right: null, height: 1, bf: 0 };
      const c = compareKeys(key, node.key);
      if (c < 0) {
        if (pathOut) pathOut.push({ from: node.key, dir: 'L', to: node.left ? node.left.key : key });
        node.left = avlInsert(node.left, key, rotLog, (s) => { node.left = s; return wrapRoot(node); }, pathOut);
      } else if (c > 0) {
        if (pathOut) pathOut.push({ from: node.key, dir: 'R', to: node.right ? node.right.key : key });
        node.right = avlInsert(node.right, key, rotLog, (s) => { node.right = s; return wrapRoot(node); }, pathOut);
      } else return node;
      return rebalance(node, rotLog, wrapRoot);
    }

    function avlDelete(node, key, rotLog, meta, wrapRoot) {
      if (!node) return null;
      const c = compareKeys(key, node.key);
      if (c < 0) node.left = avlDelete(node.left, key, rotLog, meta, (s) => { node.left = s; return wrapRoot(node); });
      else if (c > 0) node.right = avlDelete(node.right, key, rotLog, meta, (s) => { node.right = s; return wrapRoot(node); });
      else {
        meta.found = true;
        if (!node.left || !node.right) {
          return node.left || node.right;
        }
        let pred = node.left;
        while (pred.right) pred = pred.right;
        meta.replacedBy = pred.key;
        node.key = pred.key;
        node.left = avlDelete(node.left, pred.key, rotLog, { found: false }, (s) => { node.left = s; return wrapRoot(node); });
      }
      return rebalance(node, rotLog, wrapRoot);
    }

    function pushRotationSteps(opLabel, rotLog, baseDesc, touchedKey = null) {
      rotLog.forEach((r, idx) => {
        const isDouble = r.type === 'LR' || r.type === 'RL';
        const firstPivot = isDouble ? r.yKey : r.zKey;
        const firstDir = (r.type === 'LL' || r.type === 'RL') ? 'right' : 'left';
        const firstDirVn = firstDir === 'right' ? '↻ Xoay Phải' : '↺ Xoay Trái';

        // Build BEFORE visual annotations (3-node imbalance spine z -> y -> x + curved rotation arrow!)
        const beforeTags = {
          [r.zKey]: { text: 'z (LỆCH!)', tone: 'rose' },
          [r.yKey]: { text: isDouble ? 'y (Xoay ①)' : 'y', tone: 'amber' }
        };
        if (r.xKey !== null && r.xKey !== undefined) {
          beforeTags[r.xKey] = { text: (touchedKey !== null && compareKeys(touchedKey, r.xKey) === 0) ? 'x (MỚI)' : 'x', tone: 'cyan' };
        }
        if (r.tMovedKey !== null && r.tMovedKey !== undefined && !beforeTags[r.tMovedKey]) {
          beforeTags[r.tMovedKey] = { text: 'T dời cha', tone: 'violet' };
        }
        if (touchedKey !== null && !beforeTags[touchedKey]) {
          beforeTags[touchedKey] = { text: 'MỚI', tone: 'emerald' };
        }
        const beforeEdges = [
          { from: r.zKey, to: r.yKey, tone: 'rose', label: r.type[0] }
        ];
        if (r.xKey !== null && r.xKey !== undefined) {
          beforeEdges.push({ from: r.yKey, to: r.xKey, tone: 'amber', label: r.type[1] });
        }
        if (r.tMovedKey !== null && r.tMovedKey !== undefined) {
          beforeEdges.push({ from: r.yKey, to: r.tMovedKey, tone: 'violet', dashed: true, label: 'T' });
        }

        const beforeLabel = isDouble
          ? `⚠ Gấp khúc ${r.type} tại z=${r.zKey} (BF=${r.zBF > 0 ? '+' + r.zBF : r.zBF}) → ① ${firstDirVn} tại y=${r.yKey}`
          : `⚠ Lệch ${r.type} tại z=${r.zKey} (BF=${r.zBF > 0 ? '+' + r.zBF : r.zBF}) → ${firstDirVn} tại z=${r.zKey}`;

        // Emit BEFORE frame for EVERY rotation (including cascade rotations so every pivot is unmistakable!)
        steps.push({
          op: idx === 0 ? `${opLabel} (Lệch ${r.type}!)` : `Cascade #${idx + 1}: Lệch ${r.type} tại ${r.zKey}!`,
          tree: r.before,
          highlight: [r.zKey],
          danger: [r.zKey],
          active: [firstPivot],
          visited: [r.yKey, r.xKey].filter(v => v !== null && v !== undefined),
          nodeTags: beforeTags,
          edgeHighlights: beforeEdges,
          rotArc: { pivot: firstPivot, dir: firstDir, tone: 'amber', label: beforeLabel },
          rotation: null,
          badge: `|BF|=2 tại ${r.zKey}`,
          tone: 'warn',
          desc: `${idx === 0 ? baseDesc : '**Hiệu ứng Cascade:** Sau phép xoay dưới, chiều cao giảm làm tổ tiên phía trên lệch theo!'} Nút **\`z = ${r.zKey}\`** có \`BF = ${r.zBF > 0 ? '+' + r.zBF : r.zBF}\`, con nặng **\`y = ${r.yKey}\`** có \`BF = ${r.yBF > 0 ? '+' + r.yBF : r.yBF}\` ⇒ dạng **\`${r.type}\`**. Quan sát mũi tên cong tại **\`${firstPivot}\`** rồi bấm **Sau ▶**!`
        });

        // Emit MID frame for LR / RL double rotations!
        if (r.mid) {
          const secondDir = r.type === 'LR' ? 'right' : 'left';
          const secondDirVn = secondDir === 'right' ? '↻ Xoay Phải' : '↺ Xoay Trái';
          const flatShape = r.type === 'LR' ? 'LL' : 'RR';
          const midTags = {
            [r.zKey]: { text: 'z (Xoay ②)', tone: 'rose' },
            [r.xKey]: { text: 'x (lên giữa)', tone: 'amber' },
            [r.yKey]: { text: 'y (đã hạ)', tone: 'emerald' }
          };
          const midEdges = [
            { from: r.zKey, to: r.xKey, tone: 'rose', label: flatShape[0] },
            { from: r.xKey, to: r.yKey, tone: 'amber', label: flatShape[1] }
          ];
          steps.push({
            op: `① Duỗi ${r.type} tại ${r.yKey} → thành ${flatShape}`,
            tree: r.mid,
            highlight: [r.zKey, r.xKey],
            danger: [r.zKey],
            active: [r.xKey],
            visited: [r.yKey],
            nodeTags: midTags,
            edgeHighlights: midEdges,
            rotArc: { pivot: r.zKey, dir: secondDir, tone: 'emerald', label: `① Đã duỗi thành ${flatShape} → ② ${secondDirVn} tại z=${r.zKey}` },
            rotation: r.type,
            badge: `${r.type} ①/2`,
            tone: 'warn',
            desc: `**Bước ① của xoay kép \`${r.type}\`:** Đã ${firstDir === 'left' ? 'xoay Trái' : 'xoay Phải'} tại con **\`y = ${r.yKey}\`** ⇒ duỗi thẳng thành dáng **\`${flatShape}\`** (\`${r.zKey} → ${r.xKey} → ${r.yKey}\`). Bấm **Sau ▶** để thực hiện Bước ②: **${secondDirVn} tại \`z = ${r.zKey}\`**!`
          });
        }

        // Emit AFTER frame
        const hasMore = idx + 1 < rotLog.length;
        const newTop = isDouble ? r.xKey : r.yKey;
        const afterTags = {
          [newTop]: { text: 'ĐỈNH MỚI ✓', tone: 'emerald' },
          [r.zKey]: { text: 'z (đã hạ)', tone: 'cyan' }
        };
        if (isDouble && r.yKey !== null) afterTags[r.yKey] = { text: 'y', tone: 'cyan' };
        const afterEdges = [];
        if (r.tMovedKey !== null && r.tMovedKey !== undefined) {
          afterTags[r.tMovedKey] = { text: 'T đã dời', tone: 'violet' };
          afterEdges.push({ from: r.zKey, to: r.tMovedKey, tone: 'violet', dashed: true, label: 'đã dời' });
        }
        steps.push({
          op: r.mid ? `② Xoay ${r.type} tại ${r.zKey} (Xong!)` : `Xoay ${r.type} tại ${r.zKey} (Xong!)`,
          tree: r.after,
          highlight: [newTop, r.zKey],
          active: [newTop],
          visited: [newTop, r.zKey, r.yKey, r.xKey].filter(v => v !== null && v !== undefined),
          nodeTags: afterTags,
          edgeHighlights: afterEdges,
          banner: {
            text: hasMore
              ? `✓ Xong xoay ${r.type} tại ${r.zKey} — tiếp tục kiểm tra Cascade tại ${rotLog[idx + 1].zKey}!`
              : `✓ Hoàn tất xoay ${r.type}: ${newTop} lên đỉnh — mọi nút đều |BF| ≤ 1!`,
            tone: hasMore ? 'amber' : 'emerald'
          },
          rotation: r.type,
          badge: hasMore ? `${r.type} → Cascade!` : `${r.type} ✓`,
          tone: hasMore ? 'warn' : 'ok',
          desc: `${r.desc}${hasMore ? ` **Chú ý Cascade:** Nút tổ tiên **\`${rotLog[idx + 1].zKey}\`** phía trên vẫn bị mất cân bằng (\`|BF| = 2\`) → bấm **Sau ▶** để xoay tiếp!` : ' Cây đã cân bằng hoàn toàn (`|BF| ≤ 1`).'}`
        });
      });
    }

    const ops = parseOpsSequence(opsStr, extraDelStr);
    if (ops.length === 0 && root && !analyzeBinaryTree(root).isAVL) {
      const rotLog = [];
      root = rebalance(root, rotLog, (s) => s);
      updateHeightsAndBF(root);
      pushRotationSteps('REBALANCE', rotLog, 'Cây ban đầu chưa cân bằng.');
    }

    for (const op of ops) {
      const rotLog = [];
      if (op.type === 'insert') {
        const pathOut = [];
        root = avlInsert(root, op.key, rotLog, (s) => s, pathOut);
        updateHeightsAndBF(root);
        if (rotLog.length) {
          pushRotationSteps(`INSERT ${op.key}`, rotLog, `Sau khi chèn \`${op.key}\`:`, op.key);
        } else {
          const edgeHighlights = pathOut.map((p, i) => ({
            from: p.from, to: p.to,
            tone: i === pathOut.length - 1 ? 'emerald' : 'cyan',
            label: p.dir
          }));
          steps.push({
            op: `INSERT ${op.key}`,
            tree: cloneTree(root),
            highlight: [op.key],
            active: [op.key],
            visited: pathOut.map(p => p.from),
            edgeHighlights,
            nodeTags: { [op.key]: { text: pathOut.length ? 'MỚI ✓' : 'GỐC', tone: 'emerald' } },
            banner: { text: `Chèn ${op.key}: cây vẫn cân bằng AVL (mọi |BF| ≤ 1)`, tone: 'emerald' },
            rotation: null,
            badge: `+ ${op.key}`,
            tone: 'ok',
            desc: `Chèn \`${op.key}\` vào cây AVL${pathOut.length ? ` (đường đi \`${pathOut.map(p => p.from).join(' → ')} → ${op.key}\`)` : ''}. Tất cả nút vẫn có \`|BF| ≤ 1\` nên không cần xoay.`
          });
        }
      } else if (op.type === 'delete') {
        // Show 2-child predecessor selection BEFORE deletion if applicable!
        let cur = root;
        while (cur && compareKeys(cur.key, op.key) !== 0) {
          cur = compareKeys(op.key, cur.key) < 0 ? cur.left : cur.right;
        }
        if (cur && cur.left && cur.right) {
          let pred = cur.left;
          const pEdges = [{ from: cur.key, to: pred.key, tone: 'amber', label: '① L' }];
          const pVis = [cur.key, pred.key];
          while (pred.right) {
            pEdges.push({ from: pred.key, to: pred.right.key, tone: 'emerald', label: 'R' });
            pred = pred.right;
            pVis.push(pred.key);
          }
          steps.push({
            op: `DELETE ${op.key} (Chọn Max-Left ${pred.key})`,
            tree: cloneTree(root),
            danger: [op.key],
            active: [pred.key],
            visited: pVis,
            edgeHighlights: pEdges,
            nodeTags: { [op.key]: { text: 'XÓA (2 con)', tone: 'rose' }, [pred.key]: { text: 'Max-Left', tone: 'amber' } },
            banner: { text: `Xóa ${op.key} (2 con) → tìm Max cây con trái = ${pred.key}`, tone: 'amber' },
            rotation: null,
            badge: `Thay ${pred.key}`,
            tone: 'warn',
            desc: `Xóa nút 2 con **\`${op.key}\`**: đi \`1 Trái → Hết Phải\` (\`${pVis.join(' → ')}\`) chọn **Max-Left Predecessor = \`${pred.key}\`** lên thế chỗ, rồi gỡ nút lá \`${pred.key}\` cũ và kiểm tra \`BF\` ngược lên gốc!`
          });
        }

        const meta = { found: false, replacedBy: null };
        root = avlDelete(root, op.key, rotLog, meta, (s) => s);
        if (root) updateHeightsAndBF(root);
        const repMsg = meta.replacedBy !== null ? ` (đã thay bằng Max cây trái = \`${meta.replacedBy}\`)` : '';
        if (rotLog.length && meta.found) {
          pushRotationSteps(`DELETE ${op.key}`, rotLog, `Sau khi xóa \`${op.key}\`${repMsg}:`, meta.replacedBy);
        } else {
          steps.push({
            op: `DELETE ${op.key}`,
            tree: cloneTree(root),
            highlight: meta.replacedBy !== null ? [meta.replacedBy] : [],
            active: meta.replacedBy !== null ? [meta.replacedBy] : [],
            nodeTags: meta.replacedBy !== null ? { [meta.replacedBy]: { text: 'ĐÃ THAY ✓', tone: 'emerald' } } : {},
            banner: { text: meta.found ? `✓ Đã xóa ${op.key} — cây vẫn cân bằng AVL` : `Không tìm thấy ${op.key}`, tone: meta.found ? 'emerald' : 'amber' },
            rotation: null,
            badge: `− ${op.key}`,
            tone: meta.found ? 'ok' : '',
            desc: meta.found ? `Xóa \`${op.key}\`${repMsg}. Cây vẫn cân bằng sau khi xóa (mọi \`|BF| ≤ 1\`).` : `Không tìm thấy \`${op.key}\` trong cây.`
          });
        }
      }
    }

    return { root, info: analyzeBinaryTree(root), rotCounts, steps };
  }

  /* ==================== SPLAY TREE ENGINE (Step-by-Step Zig / Zag / Zig-Zig / Zig-Zag + Split Forest!) ==================== */

  function simulateSplay(opsStr, extraDelStr = '', initStr = '', deleteMode = 'bottom-up') {
    function buildWithParents(node, parent = null) {
      if (!node) return null;
      const u = { key: node.key, left: null, right: null, parent };
      u.left = buildWithParents(node.left, u);
      u.right = buildWithParents(node.right, u);
      return u;
    }

    function snapshotClean(u) {
      if (!u) return null;
      return { key: u.key, left: snapshotClean(u.left), right: snapshotClean(u.right), height: 1, bf: 0 };
    }

    function snap(r) {
      const c = snapshotClean(r);
      if (c) updateHeightsAndBF(c);
      return c;
    }

    let root = buildWithParents(parseInitialTree(initStr));
    const steps = [];
    const rotCounts = { Zig: 0, Zag: 0, 'Zig-Zig': 0, 'Zag-Zag': 0, 'Zig-Zag': 0, 'Zag-Zig': 0 };

    if (root) {
      const initSnap = snap(root);
      steps.push({
        op: 'INIT',
        tree: initSnap,
        highlight: [],
        badge: 'Cây ban đầu',
        banner: { text: `Cây Splay ban đầu (N = ${analyzeBinaryTree(initSnap).nodeCount}, H = ${initSnap.height})`, tone: 'cyan' },
        desc: `Cây Splay ban đầu (chiều cao H = **${initSnap.height}** theo chuẩn 1-based).`
      });
    }

    function leftRotate(x) {
      const y = x.right;
      if (!y) return;
      x.right = y.left;
      if (y.left) y.left.parent = x;
      y.parent = x.parent;
      if (!x.parent) root = y;
      else if (x === x.parent.left) x.parent.left = y;
      else x.parent.right = y;
      y.left = x;
      x.parent = y;
    }

    function rightRotate(x) {
      const y = x.left;
      if (!y) return;
      x.left = y.right;
      if (y.right) y.right.parent = x;
      y.parent = x.parent;
      if (!x.parent) root = y;
      else if (x === x.parent.left) x.parent.left = y;
      else x.parent.right = y;
      y.right = x;
      x.parent = y;
    }

    // Helper to wrap either normal single tree or Top-Down Split Forest (L active + R waiting)
    function pushStep(stepObj, rightWaitingRoot = null) {
      if (rightWaitingRoot !== null) {
        const leftTree = stepObj.tree;
        stepObj.forest = [
          {
            root: leftTree,
            label: 'Cây con TRÁI (L) — đang Splay Max(L)',
            tone: 'cyan',
            opts: {
              active: stepObj.active || [],
              visited: stepObj.visited || [],
              danger: stepObj.danger || [],
              nodeTags: stepObj.nodeTags || {},
              edgeHighlights: stepObj.edgeHighlights || [],
              rotArc: stepObj.rotArc || null
            }
          },
          {
            root: snap(rightWaitingRoot),
            label: 'Cây con PHẢI (R) — chờ nối vào phải',
            tone: 'violet'
          }
        ];
      }
      steps.push(stepObj);
    }

    // Core step-by-step Splay tracer: emits EVERY individual rotation with g/p/x tags & curved arrows!
    function splayNodeTraced(x, contextPrefix, log, introDesc = '', rightWaitingRoot = null) {
      if (!x) return;
      if (!x.parent) {
        pushStep({
          op: `${contextPrefix} (${x.key} đã ở gốc)`,
          tree: snap(root),
          highlight: [x.key],
          active: [x.key],
          nodeTags: { [x.key]: { text: 'GỐC ✓', tone: 'emerald' } },
          banner: { text: `✓ ${x.key} đã ở sẵn vị trí GỐC (0 phép xoay)`, tone: 'emerald' },
          badge: 'Đã ở gốc',
          tone: 'ok',
          desc: `${introDesc ? introDesc + ' ' : ''}Nút **\`${x.key}\`** đã là gốc nên không cần xoay.`
        }, rightWaitingRoot);
        return;
      }

      let isFirstPrep = true;
      while (x.parent) {
        const p = x.parent;
        const g = p.parent;
        const prefixNote = isFirstPrep && introDesc ? (introDesc + ' ') : '';
        isFirstPrep = false;

        if (!g) {
          // ZIG (x is left child of root p) or ZAG (x is right child of root p)
          const isZig = x === p.left;
          const name = isZig ? 'Zig' : 'Zag';
          const dir = isZig ? 'right' : 'left';
          const dirVn = isZig ? '↻ Xoay Phải' : '↺ Xoay Trái';
          rotCounts[name]++;
          log.push(name);

          // BEFORE Zig / Zag
          pushStep({
            op: `${contextPrefix} → Chuẩn bị ${name}(${p.key})`,
            tree: snap(root),
            active: [x.key],
            visited: [p.key],
            nodeTags: {
              [p.key]: { text: 'p (Gốc · Xoay!)', tone: 'rose' },
              [x.key]: { text: 'x (Đẩy lên)', tone: 'amber' }
            },
            edgeHighlights: [{ from: p.key, to: x.key, tone: 'amber', label: isZig ? 'L' : 'R' }],
            rotArc: { pivot: p.key, dir, tone: 'amber', label: `${name} (1 bước): ${dirVn} tại cha p=${p.key} để đưa x=${x.key} lên GỐC` },
            rotation: name,
            badge: `Chuẩn bị ${name}`,
            tone: 'warn',
            desc: `${prefixNote}**\`${name}\`** (vì cha \`p = ${p.key}\` là gốc, không còn ông nội): thực hiện 1 phép **${dirVn} tại \`${p.key}\`** để đưa **\`x = ${x.key}\`** lên thẳng đỉnh gốc!`
          }, rightWaitingRoot);

          if (isZig) rightRotate(p); else leftRotate(p);

          // AFTER Zig / Zag (x is now root!)
          pushStep({
            op: `${name}(${p.key}) → ${x.key} lên GỐC ✓`,
            tree: snap(root),
            highlight: [x.key],
            active: [x.key],
            visited: [x.key, p.key],
            nodeTags: {
              [x.key]: { text: 'x = GỐC ✓', tone: 'emerald' },
              [p.key]: { text: 'p (hạ)', tone: 'cyan' }
            },
            banner: { text: `✓ Xong ${name}(${p.key}): nút ${x.key} đã lên làm GỐC!`, tone: 'emerald' },
            rotation: name,
            badge: `${name} ✓`,
            tone: 'ok',
            desc: `Hoàn tất **\`${name}(${p.key})\`**: nút **\`${x.key}\`** đã lên làm GỐC (cha cũ \`${p.key}\` tụt làm con ${isZig ? 'phải' : 'trái'}). Chuỗi Splay: **${log.join(' → ')}**.`
          }, rightWaitingRoot);

        } else if ((x === p.left && p === g.left) || (x === p.right && p === g.right)) {
          // ZIG-ZIG (L-L) or ZAG-ZAG (R-R): ROTATE GRANDPARENT g FIRST, THEN PARENT p!
          const isZZ = x === p.left;
          const name = isZZ ? 'Zig-Zig' : 'Zag-Zag';
          const dir = isZZ ? 'right' : 'left';
          const dirVn = isZZ ? '↻ Xoay Phải' : '↺ Xoay Trái';
          const sideLbl = isZZ ? 'L' : 'R';
          rotCounts[name]++;
          log.push(name);

          // Frame 1: BEFORE rotating grandparent g
          pushStep({
            op: `${contextPrefix} → ${name} ①/2: Xoay ÔNG ${g.key}`,
            tree: snap(root),
            danger: [g.key],
            active: [x.key],
            visited: [p.key],
            nodeTags: {
              [g.key]: { text: 'g (ÔNG · Xoay ①!)', tone: 'rose' },
              [p.key]: { text: 'p (CHA)', tone: 'violet' },
              [x.key]: { text: 'x (Đẩy lên)', tone: 'amber' }
            },
            edgeHighlights: [
              { from: g.key, to: p.key, tone: 'rose', label: sideLbl },
              { from: p.key, to: x.key, tone: 'amber', label: sideLbl }
            ],
            rotArc: { pivot: g.key, dir, tone: 'rose', label: `${name} (thẳng hàng): ① ${dirVn} ÔNG g=${g.key} TRƯỚC!` },
            rotation: name,
            badge: `${name} ①/2`,
            tone: 'warn',
            desc: `${prefixNote}**\`${name}\`** (3 nút thẳng hàng \`g=${g.key} → p=${p.key} → x=${x.key}\`): **QUY TẮC VÀNG — Xoay ÔNG \`g = ${g.key}\` TRƯỚC** (${dirVn} tại \`${g.key}\`), kéo cha \`${p.key}\` lên thế chỗ ông!`
          }, rightWaitingRoot);

          if (isZZ) rightRotate(g); else leftRotate(g);

          // Frame 2: MID (after rotating g, before rotating p!)
          pushStep({
            op: `${name} ②/2: Xoay CHA ${p.key}`,
            tree: snap(root),
            active: [x.key],
            danger: [p.key],
            visited: [g.key],
            nodeTags: {
              [p.key]: { text: 'p (CHA · Xoay ②!)', tone: 'rose' },
              [x.key]: { text: 'x (Lên đỉnh!)', tone: 'amber' },
              [g.key]: { text: 'g (đã hạ)', tone: 'emerald' }
            },
            edgeHighlights: [
              { from: p.key, to: x.key, tone: 'amber', label: sideLbl },
              { from: p.key, to: g.key, tone: 'emerald', label: isZZ ? 'R' : 'L' }
            ],
            rotArc: { pivot: p.key, dir, tone: 'amber', label: `Sau ① (p=${p.key} lên giữa) → ② ${dirVn} CHA p=${p.key}!` },
            rotation: name,
            badge: `${name} ②/2`,
            tone: 'warn',
            desc: `Sau bước ①: \`p = ${p.key}\` đã lên vị trí của ông \`${g.key}\`. Giờ thực hiện bước ②: **${dirVn} tại CHA \`p = ${p.key}\`** để đưa \`x = ${x.key}\` vọt lên trên cả \`${p.key}\` và \`${g.key}\`!`
          }, rightWaitingRoot);

          if (isZZ) rightRotate(p); else leftRotate(p);

          // If x reached root, emit final completion frame! (If x still has parent, next loop iteration immediately shows the new state with next rotation arrow!)
          if (!x.parent) {
            pushStep({
              op: `Xong ${name} → ${x.key} lên GỐC ✓`,
              tree: snap(root),
              highlight: [x.key],
              active: [x.key],
              visited: [x.key, p.key, g.key],
              nodeTags: {
                [x.key]: { text: 'x = GỐC ✓', tone: 'emerald' },
                [p.key]: { text: 'p', tone: 'cyan' },
                [g.key]: { text: 'g', tone: 'cyan' }
              },
              banner: { text: `✓ Xong ${name}: lật ngược ${x.key} → ${p.key} → ${g.key}, ${x.key} đã lên GỐC!`, tone: 'emerald' },
              rotation: name,
              badge: `${name} ✓`,
              tone: 'ok',
              desc: `Hoàn tất **\`${name}\`**! Ba nút đã lật ngược từ \`${g.key}→${p.key}→${x.key}\` thành \`${x.key}→${p.key}→${g.key}\` và **\`${x.key}\`** lên làm GỐC (chuỗi Splay: **${log.join(' → ')}**).`
            }, rightWaitingRoot);
          }

        } else {
          // ZAG-ZIG (x right of p, p left of g -> kink <) or ZIG-ZAG (x left of p, p right of g -> kink >)
          // ROTATE PARENT p FIRST (straighten), THEN GRANDPARENT g!
          const isKinkLR = (x === p.right && p === g.left);
          const name = isKinkLR ? 'Zag-Zig' : 'Zig-Zag';
          const dir1 = isKinkLR ? 'left' : 'right';
          const dir2 = isKinkLR ? 'right' : 'left';
          const dir1Vn = dir1 === 'left' ? '↺ Xoay Trái' : '↻ Xoay Phải';
          const dir2Vn = dir2 === 'right' ? '↻ Xoay Phải' : '↺ Xoay Trái';
          rotCounts[name]++;
          log.push(name);

          // Frame 1: BEFORE rotating parent p
          pushStep({
            op: `${contextPrefix} → ${name} ①/2: Xoay CHA ${p.key}`,
            tree: snap(root),
            danger: [p.key],
            active: [x.key],
            visited: [g.key],
            nodeTags: {
              [g.key]: { text: 'g (ÔNG)', tone: 'violet' },
              [p.key]: { text: 'p (CHA · Xoay ①!)', tone: 'rose' },
              [x.key]: { text: 'x (Đẩy lên)', tone: 'amber' }
            },
            edgeHighlights: [
              { from: g.key, to: p.key, tone: 'violet', label: isKinkLR ? 'L' : 'R' },
              { from: p.key, to: x.key, tone: 'amber', label: isKinkLR ? 'R' : 'L' }
            ],
            rotArc: { pivot: p.key, dir: dir1, tone: 'amber', label: `${name} (gấp khúc ${isKinkLR ? '<' : '>'}): ① ${dir1Vn} CHA p=${p.key} trước!` },
            rotation: name,
            badge: `${name} ①/2`,
            tone: 'warn',
            desc: `${prefixNote}**\`${name}\`** (gấp khúc \`${isKinkLR ? 'L→R (<)' : 'R→L (>)'}\` giống xoay kép AVL): bước ① **${dir1Vn} tại CHA \`p = ${p.key}\`** trước để duỗi thẳng đường đi!`
          }, rightWaitingRoot);

          if (isKinkLR) leftRotate(p); else rightRotate(p);

          // Frame 2: MID (after rotating p, before rotating g!)
          pushStep({
            op: `${name} ②/2: Xoay ÔNG ${g.key}`,
            tree: snap(root),
            danger: [g.key],
            active: [x.key],
            visited: [p.key],
            nodeTags: {
              [g.key]: { text: 'g (ÔNG · Xoay ②!)', tone: 'rose' },
              [x.key]: { text: 'x (Lên giữa!)', tone: 'amber' },
              [p.key]: { text: 'p (đã hạ)', tone: 'emerald' }
            },
            edgeHighlights: [
              { from: g.key, to: x.key, tone: 'rose', label: isKinkLR ? 'L' : 'R' },
              { from: x.key, to: p.key, tone: 'emerald', label: isKinkLR ? 'L' : 'R' }
            ],
            rotArc: { pivot: g.key, dir: dir2, tone: 'emerald', label: `Sau ① (đã duỗi thẳng) → ② ${dir2Vn} ÔNG g=${g.key}!` },
            rotation: name,
            badge: `${name} ②/2`,
            tone: 'warn',
            desc: `Sau bước ①: \`x = ${x.key}\` đã lên trên cha \`${p.key}\`. Bước ②: **${dir2Vn} tại ÔNG \`g = ${g.key}\`** để đưa \`x = ${x.key}\` vọt lên nằm giữa \`${p.key}\` và \`${g.key}\`!`
          }, rightWaitingRoot);

          if (isKinkLR) rightRotate(g); else leftRotate(g);

          if (!x.parent) {
            pushStep({
              op: `Xong ${name} → ${x.key} lên GỐC ✓`,
              tree: snap(root),
              highlight: [x.key],
              active: [x.key],
              visited: [x.key, p.key, g.key],
              nodeTags: {
                [x.key]: { text: 'x = GỐC ✓', tone: 'emerald' },
                [p.key]: { text: 'p', tone: 'cyan' },
                [g.key]: { text: 'g', tone: 'cyan' }
              },
              banner: { text: `✓ Xong ${name}: nút ${x.key} lên GỐC kẹp giữa ${p.key} và ${g.key}!`, tone: 'emerald' },
              rotation: name,
              badge: `${name} ✓`,
              tone: 'ok',
              desc: `Hoàn tất **\`${name}\`**: nút **\`${x.key}\`** lên làm GỐC với 2 con là \`${p.key}\` và \`${g.key}\` (chuỗi Splay: **${log.join(' → ')}**).`
            }, rightWaitingRoot);
          }
        }
      }
    }

    function splayInsert(key) {
      const log = [];
      if (!root) {
        root = { key, left: null, right: null, parent: null };
        steps.push({
          op: `INSERT ${key}`,
          tree: snap(root),
          highlight: [key],
          active: [key],
          nodeTags: { [key]: { text: 'GỐC MỚI', tone: 'emerald' } },
          banner: { text: `Chèn ${key} làm nút gốc đầu tiên của Splay Tree`, tone: 'emerald' },
          badge: `+ ${key}`,
          tone: 'ok',
          desc: `Chèn \`${key}\` làm nút gốc đầu tiên.`
        });
        return;
      }
      let cur = root, par = null;
      while (cur) {
        par = cur;
        const c = compareKeys(key, cur.key);
        if (c < 0) cur = cur.left;
        else if (c > 0) cur = cur.right;
        else {
          splayNodeTraced(cur, `INSERT ${key} (đã có)`, log, `Khóa \`${key}\` đã tồn tại trong cây → Splay \`${key}\` lên gốc.`);
          return;
        }
      }
      const node = { key, left: null, right: null, parent: par };
      const sideStr = compareKeys(key, par.key) < 0 ? 'TRÁI' : 'PHẢI';
      if (sideStr === 'TRÁI') par.left = node;
      else par.right = node;

      // Immediately start traced splay (Step 1 shows the exact BST leaf position + first rotation arrow!)
      splayNodeTraced(
        node,
        `INSERT ${key}`,
        log,
        `Chèn **\`${key}\`** như BST vào con **${sideStr}** của \`${par.key}\`, rồi Splay \`${key}\` lên gốc:`
      );
    }

    function splaySearch(key) {
      const log = [];
      if (!root) return;
      let cur = root, last = root, found = false;
      const searchPath = [];
      while (cur) {
        last = cur;
        searchPath.push(cur.key);
        const c = compareKeys(key, cur.key);
        if (c === 0) { found = true; break; }
        cur = c < 0 ? cur.left : cur.right;
      }
      const intro = found
        ? `Tìm thấy **\`${key}\`** theo đường \`${searchPath.join(' → ')}\` → Splay \`${key}\` lên gốc:`
        : `**Không thấy \`${key}\`** (dừng trước \`NULL\` tại nút cuối **\`${last.key}\`**, đường đi \`${searchPath.join(' → ')}\`) → Bẫy thi CO2003: vẫn **Splay \`${last.key}\` lên gốc**:`;
      splayNodeTraced(last, found ? `SEARCH ${key} ✓` : `SEARCH ${key} (404 → Splay ${last.key})`, log, intro);
    }

    function splayDelete(key) {
      const log = [];
      if (!root) return;
      if (deleteMode === 'top-down') {
        let cur = root, last = root, found = false;
        while (cur) {
          last = cur;
          const c = compareKeys(key, cur.key);
          if (c === 0) { found = true; break; }
          cur = c < 0 ? cur.left : cur.right;
        }
        splayNodeTraced(
          last,
          `TD-DELETE ${key} (Pha 1: Splay)`,
          log,
          found ? `Top-Down Delete **\`${key}\`** — Pha 1: Splay \`${key}\` lên làm gốc:` : `Top-Down Delete: Không tìm thấy \`${key}\` → Splay nút cuối \`${last.key}\` lên gốc:`
        );
        if (!found) return;

        const L = root.left, R = root.right;
        if (L) L.parent = null;
        if (R) R.parent = null;

        // Show explicit Split Forest frame (L | ✂ | R)!
        steps.push({
          op: `TD-DELETE ${key} (Pha 2: Tách L | R)`,
          tree: snap(L || R),
          forest: [
            { root: snap(L), label: 'Cây con TRÁI (L)', tone: 'cyan' },
            { root: snap(R), label: 'Cây con PHẢI (R)', tone: 'violet' }
          ],
          banner: { text: `✂ Xóa gốc ${key} → Tách đôi thành Cây Trái (L) và Cây Phải (R)`, tone: 'rose' },
          badge: `Tách L | R`,
          tone: 'warn',
          desc: `**Pha 2 (Top-Down Delete):** Gỡ nút gốc **\`${key}\`** ra khỏi cây, tách thành 2 cây độc lập **\`L\`** (các khóa \`< ${key}\`) và **\`R\`** (các khóa \`> ${key}\`). ${L ? 'Tiếp theo ta tìm **Max(L)** và Splay lên làm gốc mới của `L`!' : 'Vì `L = NULL` nên `R` trở thành cây kết quả luôn!'}`
        });

        if (!L) {
          root = R;
        } else {
          root = L;
          let mx = L;
          while (mx.right) mx = mx.right;
          splayNodeTraced(
            mx,
            `TD-DELETE ${key} (Pha 3: Splay Max(L)=${mx.key})`,
            log,
            `**Pha 3:** Khóa lớn nhất của cây trái \`L\` là **\`Max(L) = ${mx.key}\`** (chắc chắn không có con phải!). Splay \`${mx.key}\` lên gốc của \`L\`:`,
            R
          );
          root.right = R;
          if (R) R.parent = root;
        }

        steps.push({
          op: `TD-DELETE ${key} (Pha 4: Nối R — Xong ✓)`,
          tree: snap(root),
          highlight: root ? [root.key] : [],
          active: root ? [root.key] : [],
          edgeHighlights: (root && root.right) ? [{ from: root.key, to: root.right.key, tone: 'emerald', label: 'Nối R!' }] : [],
          nodeTags: root ? { [root.key]: { text: 'GỐC MỚI ✓', tone: 'emerald' }, ...(root.right ? { [root.right.key]: { text: 'Gốc R', tone: 'violet' } } : {}) } : {},
          banner: { text: `✓ Hoàn tất Top-Down Delete ${key}: gắn R làm con phải của ${root ? root.key : 'NULL'}!`, tone: 'emerald' },
          badge: `−${key} (TD ✓)`,
          tone: 'ok',
          desc: `**Pha 4 (Hoàn tất):** Vì \`${root ? root.key : '—'}\` là lớn nhất của \`L\` nên con phải đang trống → gắn nguyên cây **\`R\`** vào \`root->right\`! Xong Top-Down Delete \`${key}\`.`
        });
      } else {
        // Bottom-Up Delete (HCMUT SplayTree.pdf & CK-K231 Q27)
        let cur = root;
        while (cur && compareKeys(key, cur.key) !== 0) {
          cur = compareKeys(key, cur.key) < 0 ? cur.left : cur.right;
        }
        if (!cur) {
          steps.push({ op: `DELETE ${key} (404)`, tree: snap(root), highlight: [], badge: `Không thấy ${key}`, desc: `Bottom-Up Delete: Không tìm thấy \`${key}\`.` });
          return;
        }
        let target = cur;
        let repInfo = '';
        if (cur.left && cur.right) {
          let pred = cur.left;
          const pEdges = [{ from: cur.key, to: pred.key, tone: 'amber', label: '① L' }];
          while (pred.right) {
            pEdges.push({ from: pred.key, to: pred.right.key, tone: 'emerald', label: 'R' });
            pred = pred.right;
          }
          steps.push({
            op: `BU-DELETE ${key} (Pha 1: Thay Max-Left ${pred.key})`,
            tree: snap(root),
            danger: [key],
            active: [pred.key],
            edgeHighlights: pEdges,
            nodeTags: { [key]: { text: 'XÓA (2 con)', tone: 'rose' }, [pred.key]: { text: 'Max-Left', tone: 'amber' } },
            banner: { text: `Bottom-Up Delete ${key}: thay bằng Max-Left = ${pred.key}`, tone: 'amber' },
            badge: `Thay ${pred.key}`,
            tone: 'warn',
            desc: `**Bottom-Up Delete \`${key}\` (Pha 1):** \`${key}\` có 2 con → chép **Max-Left Predecessor = \`${pred.key}\`** lên thay \`${key}\`, rồi gỡ nút lá \`${pred.key}\` cũ và Splay **nút CHA** của nó lên gốc!`
          });
          cur.key = pred.key;
          repInfo = ` (thay bằng Max cây trái \`${pred.key}\`)`;
          target = pred;
        }
        const p = target.parent;
        const child = target.left || target.right;
        if (child) child.parent = p;
        if (!p) root = child;
        else if (target === p.left) p.left = child;
        else p.right = child;

        if (p) {
          splayNodeTraced(
            p,
            `BU-DELETE ${key} (Splay cha ${p.key})`,
            log,
            `Đã xóa \`${key}\`${repInfo} như BST → giờ Splay **nút cha \`${p.key}\`** lên gốc:`
          );
        } else {
          steps.push({
            op: `BU-DELETE ${key} (Xong ✓)`,
            tree: snap(root),
            highlight: root ? [root.key] : [],
            banner: { text: `✓ Đã xóa gốc ${key}`, tone: 'emerald' },
            badge: `−${key} (BU ✓)`,
            tone: 'ok',
            desc: `Xóa gốc \`${key}\`${repInfo}.`
          });
        }
      }
    }

    const ops = parseOpsSequence(opsStr, extraDelStr);
    for (const op of ops) {
      if (op.type === 'insert') splayInsert(op.key);
      else if (op.type === 'search') splaySearch(op.key);
      else splayDelete(op.key);
    }

    const finalTree = snap(root);
    return { root: finalTree, info: analyzeBinaryTree(finalTree), rotCounts, steps };
  }

  /* ==================== B-TREE / M-WAY TREE ENGINE (Step-by-Step Overflow/Split & Underflow/Borrow/Merge!) ==================== */

  function cloneBNode(node, annoMap = null) {
    if (!node) return null;
    const extra = annoMap && annoMap.has(node) ? annoMap.get(node) : null;
    const out = {
      keys: [...node.keys],
      children: node.children.map(ch => cloneBNode(ch, annoMap)),
      leaf: node.leaf
    };
    if (extra) Object.assign(out, extra);
    return out;
  }

  function analyzeBTree(root, order, rangeMin = 10, rangeMax = 30) {
    if (!root) {
      return { order, height: 0, nodeCount: 0, keyCount: 0, multiEntryNodes: 0, leafKeys: [], rangeNodes: [], allNodes: [] };
    }
    let height = 0, cur = root;
    while (cur) { height++; cur = cur.children[0] || null; }
    const allNodes = [];
    const leafKeys = [];
    const rangeNodes = [];
    let keyCount = 0, multiEntryNodes = 0;

    function dfs(n, lvl) {
      const sum = n.keys.reduce((a, b) => a + Number(b), 0);
      allNodes.push({ keys: [...n.keys], level: lvl, sum, leaf: n.leaf });
      keyCount += n.keys.length;
      if (n.keys.length > 1) multiEntryNodes++;
      if (sum >= rangeMin && sum <= rangeMax) rangeNodes.push({ keys: [...n.keys], sum, level: lvl });
      if (n.leaf) leafKeys.push(...n.keys);
      else n.children.forEach(ch => dfs(ch, lvl + 1));
    }
    dfs(root, 0);
    return { order, height, nodeCount: allNodes.length, keyCount, multiEntryNodes, leafKeys, rangeNodes, allNodes };
  }

  function simulateBTree(orderRaw, insertStr, deleteStr = '', rangeMin = 10, rangeMax = 30, initStr = '') {
    const m = Math.max(3, Math.min(8, parseInt(orderRaw, 10) || 3));
    const maxKeys = m - 1;
    const minKeys = Math.ceil(m / 2) - 1;
    let root = null;
    let totalSplits = 0;
    const steps = [];

    function makeNode(leaf = true) { return { keys: [], children: [], leaf }; }

    function insertKey(k, silent = false) {
      if (!root) {
        root = makeNode(true);
        root.keys.push(k);
        if (!silent) {
          const anno = new Map([[root, { _state: 'new-root', _tag: '★ GỐC', _hlKeyIdx: [0], _hlTone: 'emerald' }]]);
          steps.push({
            op: `INSERT ${k}`,
            tree: cloneBNode(root, anno),
            highlight: [k],
            activeKeys: [k],
            split: false,
            badge: `+ ${k}`,
            banner: { text: `Tạo nút gốc đầu tiên [${k}] (B-Tree m=${m}: ${minKeys}..${maxKeys} khóa/nút)`, tone: 'emerald' },
            desc: `Tạo nút gốc mới chứa khóa **\`${k}\`**.`
          });
        }
        return;
      }

      // Walk down explicitly from root to target leaf, recording exact path!
      const path = [];
      let cur = root;
      while (true) {
        let i = 0;
        while (i < cur.keys.length && compareKeys(k, cur.keys[i]) > 0) i++;
        if (i < cur.keys.length && compareKeys(k, cur.keys[i]) === 0) return; // duplicate
        path.push({ node: cur, childIdx: i });
        if (cur.leaf) {
          cur.keys.splice(i, 0, k);
          break;
        }
        cur = cur.children[i];
      }

      // Case 1: Leaf did NOT overflow!
      if (cur.keys.length <= maxKeys) {
        if (!silent) {
          const anno = new Map();
          path.forEach((p, idx) => {
            if (idx < path.length - 1) anno.set(p.node, { _inPath: true });
          });
          const insIdx = cur.keys.indexOf(k);
          anno.set(cur, { _inPath: true, _tag: `+${k} (${cur.keys.length}/${maxKeys})`, _hlKeyIdx: [insIdx], _hlTone: 'emerald' });
          steps.push({
            op: `INSERT ${k}`,
            tree: cloneBNode(root, anno),
            highlight: [k],
            activeKeys: [k],
            split: false,
            badge: `+ ${k}`,
            tone: 'ok',
            banner: { text: `Chèn ${k} vào lá [${cur.keys.join(', ')}] — hợp lệ (${cur.keys.length}/${maxKeys} khóa)`, tone: 'emerald' },
            desc: `Dò từ gốc xuống lá và chèn **\`${k}\`** vào đúng thứ tự tăng dần: \`[${cur.keys.join(', ')}]\` (≤ ${maxKeys} khóa ⇒ không cần tách).`
          });
        }
        return;
      }

      // Case 2: OVERFLOW! Bubble splits up step-by-step with BEFORE (overflow) -> AFTER (split) snapshots!
      for (let pIdx = path.length - 1; pIdx >= 0; pIdx--) {
        const node = path[pIdx].node;
        if (node.keys.length <= maxKeys) break;

        const midIdx = Math.floor(node.keys.length / 2);
        const midKey = node.keys[midIdx];
        const leftKeysPreview = node.keys.slice(0, midIdx);
        const rightKeysPreview = node.keys.slice(midIdx + 1);
        const isCascade = pIdx < path.length - 1;

        // Snapshot 1: OVERFLOW state (node temporarily holds m keys with median arrow ↑!)
        if (!silent) {
          const annoBefore = new Map();
          for (let j = 0; j < pIdx; j++) annoBefore.set(path[j].node, { _inPath: true });
          annoBefore.set(node, {
            _inPath: true,
            _state: 'overflow',
            _medianIdx: midIdx,
            _tag: `⚡ TRÀN (${node.keys.length}/${maxKeys})`
          });
          steps.push({
            op: isCascade ? `TRÀN CHA! [${node.keys.join(',')}] → Tách tiếp` : `INSERT ${k} → TRÀN [${node.keys.join(',')}]!`,
            tree: cloneBNode(root, annoBefore),
            activeKeys: [midKey],
            dangerKeys: isCascade ? [] : [k],
            split: true,
            badge: isCascade ? `TRÀN CHA!` : `+${k} TRÀN!`,
            tone: 'warn',
            banner: { text: `⚡ TRÀN ${node.keys.length}/${maxKeys} khóa tại [${node.keys.join(', ')}] → Đẩy trung vị ${midKey} ↑ lên Cha!`, tone: 'rose' },
            desc: `${isCascade ? '**Tách dây chuyền (Cascade Split)!** Nút cha sau khi nhận khóa đẩy lên cũng bị tràn' : `Chèn **\`${k}\`** làm nút lá chạm ngưỡng tràn`} **${node.keys.length} khóa** (vượt max \`${maxKeys}\`): \`[${node.keys.join(', ')}]\`. Chọn trung vị **\`${midKey}\`** (vị trí \`mid = ${midIdx}\`) để đẩy lên Cha, tách thành 2 nửa **\`[${leftKeysPreview.join(', ')}]\`** và **\`[${rightKeysPreview.join(', ')}]\`** — bấm **Sau ▶** để xem kết quả tách!`
          });
        }

        // Perform split on live tree
        const leftNode = makeNode(node.leaf);
        const rightNode = makeNode(node.leaf);
        leftNode.keys = node.keys.slice(0, midIdx);
        rightNode.keys = node.keys.slice(midIdx + 1);
        if (!node.leaf) {
          leftNode.children = node.children.slice(0, midIdx + 1);
          rightNode.children = node.children.slice(midIdx + 1);
        }
        totalSplits++;

        if (pIdx === 0) {
          // Root split -> tree grows upward by 1 level!
          const newRoot = makeNode(false);
          newRoot.keys = [midKey];
          newRoot.children = [leftNode, rightNode];
          root = newRoot;
          if (!silent) {
            const annoAfter = new Map([
              [newRoot, { _state: 'new-root', _tag: '★ GỐC MỚI (h+1)', _hlKeyIdx: [0], _hlTone: 'amber' }],
              [leftNode, { _state: 'split-left', _tag: '← Nửa trái' }],
              [rightNode, { _state: 'split-right', _tag: 'Nửa phải →' }]
            ]);
            steps.push({
              op: `SPLIT GỐC → Đẩy ${midKey} lên Gốc mới (h+1)`,
              tree: cloneBNode(root, annoAfter),
              highlight: [midKey],
              activeKeys: [midKey],
              split: true,
              badge: `GỐC MỚI [${midKey}]`,
              tone: 'ok',
              banner: { text: `🌱 Gốc tách đôi → Tạo gốc mới [${midKey}] trên [${leftNode.keys.join(',')}] & [${rightNode.keys.join(',')}]`, tone: 'emerald' },
              desc: `Chính **nút gốc** bị tách ⇒ tạo **Gốc mới \`[${midKey}]\`** với 2 con \`[${leftNode.keys.join(', ')}]\` và \`[${rightNode.keys.join(', ')}]\`. **Chiều cao cây tăng thêm 1** trong khi mọi lá vẫn thẳng tắp cùng 1 tầng!`
            });
          }
          break;
        } else {
          const parent = path[pIdx - 1].node;
          const childPos = path[pIdx - 1].childIdx;
          parent.keys.splice(childPos, 0, midKey);
          parent.children.splice(childPos, 1, leftNode, rightNode);

          if (parent.keys.length <= maxKeys) {
            if (!silent) {
              const annoAfter = new Map([
                [parent, { _state: 'parent-bridge', _tag: `↑ Nhận ${midKey}`, _hlKeyIdx: [childPos], _hlTone: 'amber' }],
                [leftNode, { _state: 'split-left', _tag: '← Trái' }],
                [rightNode, { _state: 'split-right', _tag: 'Phải →' }]
              ]);
              steps.push({
                op: `SPLIT → Đẩy ${midKey} lên Cha`,
                tree: cloneBNode(root, annoAfter),
                highlight: [midKey],
                activeKeys: [midKey],
                split: true,
                badge: `SPLIT ✓`,
                tone: 'ok',
                banner: { text: `✓ Đã tách: đẩy ${midKey} ↑ vào Cha [${parent.keys.join(', ')}] · chia [${leftNode.keys.join(',')}] | [${rightNode.keys.join(',')}]`, tone: 'emerald' },
                desc: `Đẩy trung vị **\`${midKey}\`** lên nút cha thành \`[${parent.keys.join(', ')}]\`, tách nút tràn thành **\`[${leftNode.keys.join(', ')}]\`** và **\`[${rightNode.keys.join(', ')}]\`** (cả 2 đều ≥ ${minKeys} khóa, hợp lệ!).`
              });
            }
            break;
          }
          // Otherwise parent ALSO overflowed -> next loop iteration immediately emits parent's OVERFLOW frame!
        }
      }
    }

    function deleteKey(k) {
      if (!root) return;

      // Step 1: Locate k from root
      const path = [];
      let cur = root;
      let foundIdx = -1;
      while (cur) {
        let i = 0;
        while (i < cur.keys.length && compareKeys(k, cur.keys[i]) > 0) i++;
        if (i < cur.keys.length && compareKeys(k, cur.keys[i]) === 0) {
          path.push({ node: cur, childIdx: i });
          foundIdx = i;
          break;
        }
        if (cur.leaf) break;
        path.push({ node: cur, childIdx: i });
        cur = cur.children[i];
      }

      if (foundIdx === -1) {
        steps.push({
          op: `DELETE ${k} (404)`,
          tree: cloneBNode(root),
          highlight: [],
          split: false,
          badge: `404 ${k}`,
          banner: { text: `Không tìm thấy khóa ${k} trong B-Tree`, tone: 'amber' },
          desc: `Không tìm thấy khóa \`${k}\` trong B-Tree.`
        });
        return;
      }

      // Step 2: If internal node, replace with Max-Left Predecessor at a leaf!
      let targetNode = cur;
      let removeKeyIdx = foundIdx;
      let removedLabel = k;
      if (!cur.leaf) {
        let predNode = cur.children[foundIdx];
        path[path.length - 1].childIdx = foundIdx;
        while (!predNode.leaf) {
          const lastCh = predNode.children.length - 1;
          path.push({ node: predNode, childIdx: lastCh });
          predNode = predNode.children[lastCh];
        }
        path.push({ node: predNode, childIdx: predNode.keys.length - 1 });
        const predKey = predNode.keys[predNode.keys.length - 1];
        cur.keys[foundIdx] = predKey;

        const annoRep = new Map([
          [cur, { _state: 'replaced', _tag: `Thay ${k}→${predKey}`, _hlKeyIdx: [foundIdx], _hlTone: 'amber' }],
          [predNode, { _state: 'underflow', _tag: `Gỡ ${predKey} ở lá`, _hlKeyIdx: [predNode.keys.length - 1], _hlTone: 'rose' }]
        ]);
        steps.push({
          op: `DELETE ${k} ①: Thay bằng Max-Left ${predKey}`,
          tree: cloneBNode(root, annoRep),
          activeKeys: [predKey],
          split: false,
          badge: `Thay ${predKey}`,
          tone: 'warn',
          banner: { text: `① ${k} ở nút nội → chép Max-Left ${predKey} lên thay, rồi gỡ ${predKey} ở lá!`, tone: 'amber' },
          desc: `Khóa **\`${k}\`** nằm ở nút nội → thay bằng khóa lớn nhất của cây con trái liền kề (**Max-Left Predecessor = \`${predKey}\`**), sau đó quy về xóa \`${predKey}\` tại nút lá \`[${predNode.keys.join(', ')}]\`!`
        });

        targetNode = predNode;
        removeKeyIdx = predNode.keys.length - 1;
        removedLabel = predKey;
      }

      // Step 3: Physically remove key from target leaf
      targetNode.keys.splice(removeKeyIdx, 1);

      // If root leaf or still >= minKeys -> done immediately!
      if (path.length === 1 || targetNode.keys.length >= minKeys) {
        if (root.keys.length === 0) root = null;
        const annoOk = root ? new Map([[targetNode, { _tag: `Đã xóa ${removedLabel} ✓`, _state: 'merged' }]]) : null;
        steps.push({
          op: `DELETE ${k} ✓`,
          tree: cloneBNode(root, annoOk),
          highlight: [],
          split: false,
          badge: `− ${k} ✓`,
          tone: 'ok',
          banner: { text: root ? `✓ Xóa ${k} khỏi lá → còn [${targetNode.keys.join(', ')}] (đủ ≥ ${minKeys} khóa)` : `✓ Đã xóa khóa cuối cùng ${k}`, tone: 'emerald' },
          desc: `Xóa **\`${removedLabel}\`** tại nút lá ⇒ nút còn \`[${targetNode.keys.join(', ')}]\` (vẫn đủ ≥ ${minKeys} khóa tối thiểu, không xảy ra Underflow!).`
        });
        return;
      }

      // Step 4: UNDERFLOW! Loop upward fixing via Borrow or Merge with explicit BEFORE -> AFTER frames!
      for (let pIdx = path.length - 1; pIdx >= 1; pIdx--) {
        const child = path[pIdx].node;
        if (child.keys.length >= minKeys) break;

        const parent = path[pIdx - 1].node;
        const idx = path[pIdx - 1].childIdx;
        const leftSib = idx > 0 ? parent.children[idx - 1] : null;
        const rightSib = idx + 1 < parent.children.length ? parent.children[idx + 1] : null;
        const isCascade = pIdx < path.length - 1;

        if (leftSib && leftSib.keys.length > minKeys) {
          const borrowed = leftSib.keys[leftSib.keys.length - 1];
          const sep = parent.keys[idx - 1];
          // BEFORE Borrow Left
          const annoB = new Map([
            [child, { _state: 'underflow', _tag: `⚠ THIẾU (${child.keys.length}/${minKeys})` }],
            [parent, { _state: 'parent-bridge', _tag: `🌉 Cầu Cha (${sep})`, _hlKeyIdx: [idx - 1], _hlTone: 'amber' }],
            [leftSib, { _state: 'donor', _tag: `🔄 Dư → cho ${borrowed}`, _hlKeyIdx: [leftSib.keys.length - 1], _hlTone: 'emerald' }]
          ]);
          steps.push({
            op: `DELETE ${k}: THIẾU KHÓA → Mượn Trái (${borrowed})`,
            tree: cloneBNode(root, annoB),
            activeKeys: [sep, borrowed],
            split: false,
            badge: `THIẾU!`,
            tone: 'warn',
            banner: { text: `⚠ THIẾU KHÓA → Mượn trái qua Cầu Cha: ${borrowed} ↑ Cha · ${sep} ↓ Nút thiếu`, tone: 'rose' },
            desc: `${isCascade ? '**Underflow tại cha:** ' : `Sau khi xóa \`${removedLabel}\`, `}nút chỉ còn \`${child.keys.length} < ${minKeys}\` khóa! Anh em **trái** \`[${leftSib.keys.join(', ')}]\` dư khóa (\`> ${minKeys}\`) ⇒ **Borrow (Xoay phải qua Cầu Cha)**: kéo \`${sep}\` từ Cha xuống, đẩy \`${borrowed}\` lên Cha!`
          });

          // Execute Borrow Left
          leftSib.keys.pop();
          child.keys.unshift(sep);
          parent.keys[idx - 1] = borrowed;
          if (!leftSib.leaf) child.children.unshift(leftSib.children.pop());

          const annoA = new Map([
            [parent, { _state: 'parent-bridge', _tag: `Cha nhận ${borrowed}`, _hlKeyIdx: [idx - 1], _hlTone: 'amber' }],
            [child, { _state: 'merged', _tag: `Nhận ${sep} ✓`, _hlKeyIdx: [0], _hlTone: 'emerald' }],
            [leftSib, { _state: 'split-left', _tag: `Còn ${leftSib.keys.length} khóa` }]
          ]);
          steps.push({
            op: `BORROW Trái ✓ (${borrowed} ↑ Cha, ${sep} ↓ Phải)`,
            tree: cloneBNode(root, annoA),
            highlight: [sep, borrowed],
            activeKeys: [borrowed],
            split: false,
            badge: `BORROW ✓`,
            tone: 'ok',
            banner: { text: `✓ Mượn xong: ${borrowed} lên Cha, ${sep} xuống nút [${child.keys.join(', ')}] (đủ ≥ ${minKeys} khóa!)`, tone: 'emerald' },
            desc: `Hoàn tất **Borrow từ anh em trái**: \`${borrowed}\` thế chỗ khóa phân cách trên Cha, \`${sep}\` kéo xuống nút thiếu thành \`[${child.keys.join(', ')}]\`. Cha không mất khóa nào nên dừng ngay!`
          });
          break;

        } else if (rightSib && rightSib.keys.length > minKeys) {
          const borrowed = rightSib.keys[0];
          const sep = parent.keys[idx];
          const annoB = new Map([
            [child, { _state: 'underflow', _tag: `⚠ THIẾU (${child.keys.length}/${minKeys})` }],
            [parent, { _state: 'parent-bridge', _tag: `🌉 Cầu Cha (${sep})`, _hlKeyIdx: [idx], _hlTone: 'amber' }],
            [rightSib, { _state: 'donor', _tag: `🔄 Dư → cho ${borrowed}`, _hlKeyIdx: [0], _hlTone: 'emerald' }]
          ]);
          steps.push({
            op: `DELETE ${k}: THIẾU KHÓA → Mượn Phải (${borrowed})`,
            tree: cloneBNode(root, annoB),
            activeKeys: [sep, borrowed],
            split: false,
            badge: `THIẾU!`,
            tone: 'warn',
            banner: { text: `⚠ THIẾU KHÓA → Mượn phải qua Cầu Cha: ${borrowed} ↑ Cha · ${sep} ↓ Nút thiếu`, tone: 'rose' },
            desc: `${isCascade ? '**Underflow tại cha:** ' : `Sau khi xóa \`${removedLabel}\`, `}nút chỉ còn \`${child.keys.length} < ${minKeys}\` khóa! Anh em **phải** \`[${rightSib.keys.join(', ')}]\` dư khóa (\`> ${minKeys}\`) ⇒ **Borrow (Xoay trái qua Cầu Cha)**: kéo \`${sep}\` từ Cha xuống, đẩy \`${borrowed}\` lên Cha!`
          });

          rightSib.keys.shift();
          child.keys.push(sep);
          parent.keys[idx] = borrowed;
          if (!rightSib.leaf) child.children.push(rightSib.children.shift());

          const annoA = new Map([
            [parent, { _state: 'parent-bridge', _tag: `Cha nhận ${borrowed}`, _hlKeyIdx: [idx], _hlTone: 'amber' }],
            [child, { _state: 'merged', _tag: `Nhận ${sep} ✓`, _hlKeyIdx: [child.keys.length - 1], _hlTone: 'emerald' }],
            [rightSib, { _state: 'split-right', _tag: `Còn ${rightSib.keys.length} khóa` }]
          ]);
          steps.push({
            op: `BORROW Phải ✓ (${borrowed} ↑ Cha, ${sep} ↓ Trái)`,
            tree: cloneBNode(root, annoA),
            highlight: [sep, borrowed],
            activeKeys: [borrowed],
            split: false,
            badge: `BORROW ✓`,
            tone: 'ok',
            banner: { text: `✓ Mượn xong: ${borrowed} lên Cha, ${sep} xuống nút [${child.keys.join(', ')}] (đủ ≥ ${minKeys} khóa!)`, tone: 'emerald' },
            desc: `Hoàn tất **Borrow từ anh em phải**: \`${borrowed}\` lên thay khóa phân cách trên Cha, \`${sep}\` kéo xuống nút thiếu thành \`[${child.keys.join(', ')}]\`. Dừng ngay!`
          });
          break;

        } else {
          // MERGE (both available siblings are at minKeys!)
          const mergeWithLeft = !!leftSib;
          const sib = mergeWithLeft ? leftSib : rightSib;
          const sepIdx = mergeWithLeft ? idx - 1 : idx;
          const sep = parent.keys[sepIdx];

          const annoB = new Map([
            [child, { _state: 'underflow', _tag: `⚠ THIẾU (${child.keys.length}/${minKeys})` }],
            [parent, { _state: 'parent-bridge', _tag: `↓ Kéo ${sep} xuống`, _hlKeyIdx: [sepIdx], _hlTone: 'amber' }],
            [sib, { _state: 'donor', _tag: `🤝 Sát đáy (${sib.keys.length}) → Gộp!` }]
          ]);
          steps.push({
            op: isCascade ? `CHA THIẾU → Gộp qua ${sep}` : `DELETE ${k}: THIẾU → Gộp (Merge) với ${sep}`,
            tree: cloneBNode(root, annoB),
            activeKeys: [sep],
            split: false,
            badge: `MERGE!`,
            tone: 'warn',
            banner: { text: `⚠ Anh em sát đáy (${sib.keys.length} khóa) → Kéo ${sep} từ Cha xuống GỘP 3 mảnh!`, tone: 'rose' },
            desc: `${isCascade ? '**Underflow lan lên Cha!** ' : `Sau khi xóa \`${removedLabel}\`, `}nút thiếu khóa (\`${child.keys.length} < ${minKeys}\`) và anh em liền kề \`[${sib.keys.join(', ')}]\` cũng ở mức đáy \`${minKeys}\` (không thể mượn) ⇒ **MERGE**: kéo khóa phân cách **\`${sep}\`** từ Cha xuống giữa để gộp thành 1 nút!`
          });

          let mergedNode;
          let sepPosInMerged;
          if (mergeWithLeft) {
            parent.keys.splice(sepIdx, 1);
            sepPosInMerged = leftSib.keys.length;
            leftSib.keys.push(sep, ...child.keys);
            if (!child.leaf) leftSib.children.push(...child.children);
            parent.children.splice(idx, 1);
            mergedNode = leftSib;
          } else {
            parent.keys.splice(sepIdx, 1);
            sepPosInMerged = child.keys.length;
            child.keys.push(sep, ...rightSib.keys);
            if (!rightSib.leaf) child.children.push(...rightSib.children);
            parent.children.splice(idx + 1, 1);
            mergedNode = child;
          }

          if (parent === root && root.keys.length === 0) {
            // Root collapsed! Tree height drops by 1!
            root = mergedNode;
            const annoCol = new Map([
              [root, { _state: 'new-root', _tag: '★ GỐC MỚI (h−1)', _hlKeyIdx: [sepPosInMerged], _hlTone: 'amber' }]
            ]);
            steps.push({
              op: `MERGE & HẠ GỐC → [${root.keys.join(', ')}] (h−1)`,
              tree: cloneBNode(root, annoCol),
              highlight: [sep],
              activeKeys: [sep],
              split: false,
              badge: `HẠ CHIỀU CAO`,
              tone: 'ok',
              banner: { text: `📉 Gốc cũ rỗng sau khi kéo ${sep} xuống → [${root.keys.join(', ')}] làm GỐC MỚI (h giảm 1!)`, tone: 'emerald' },
              desc: `Gộp xong tạo thành \`[${root.keys.join(', ')}]\`. Vì **nút gốc cũ trở nên rỗng** nên bị loại bỏ, nút vừa gộp trở thành Gốc mới ⇒ **chiều cao cây giảm đi 1 tầng!**`
            });
            break;
          }

          const parentUnderflow = parent !== root && parent.keys.length < minKeys;
          const annoM = new Map([
            [mergedNode, { _state: 'merged', _tag: '🤝 Đã gộp ✓', _hlKeyIdx: [sepPosInMerged], _hlTone: 'amber' }],
            [parent, parentUnderflow ? { _state: 'underflow', _tag: `⚠ Cha thiếu (${parent.keys.length}/${minKeys})` } : { _state: 'parent-bridge', _tag: 'Cha đủ khóa ✓' }]
          ]);
          steps.push({
            op: `MERGE → [${mergedNode.keys.join(', ')}]${parentUnderflow ? ' (Cha thiếu!)' : ' ✓'}`,
            tree: cloneBNode(root, annoM),
            highlight: [sep],
            activeKeys: [sep],
            split: false,
            badge: parentUnderflow ? `MERGE → Lan lên Cha!` : `MERGE ✓`,
            tone: parentUnderflow ? 'warn' : 'ok',
            banner: {
              text: parentUnderflow
                ? `🤝 Đã gộp [${mergedNode.keys.join(', ')}] — nhưng Cha mất ${sep} bị thiếu khóa → xử lý tiếp!`
                : `✓ Đã gộp [${mergedNode.keys.join(', ')}] — Cha vẫn đủ ≥ ${minKeys} khóa!`,
              tone: parentUnderflow ? 'amber' : 'emerald'
            },
            desc: `Đã gộp thành nút **\`[${mergedNode.keys.join(', ')}]\`** (với khóa \`${sep}\` kéo từ Cha xuống). ${parentUnderflow ? `Vì nút Cha vừa mất \`${sep}\` nên rơi xuống \`${parent.keys.length} < ${minKeys}\` khóa ⇒ bấm **Sau ▶** để vá tiếp nút Cha!` : `Nút Cha vẫn còn đủ khóa hợp lệ ⇒ Hoàn tất xóa \`${k}\`!`}`
          });
          if (!parentUnderflow) break;
        }
      }
    }

    // Optional silent pre-build from initStr (so Delete-focused lessons start right on the pre-built tree!)
    const initKeys = parseTokens(initStr).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    if (initKeys.length) {
      for (const k of initKeys) insertKey(k, true);
      const initInfo = analyzeBTree(root, m, rangeMin, rangeMax);
      steps.push({
        op: `INIT (${initKeys.length} khóa sẵn sàng)`,
        tree: cloneBNode(root),
        highlight: [],
        split: false,
        badge: `B-Tree m=${m}`,
        banner: { text: `B-Tree m=${m} dựng sẵn (${initInfo.keyCount} khóa, h=${initInfo.height}) — bấm Sau ▶ để bắt đầu thao tác!`, tone: 'cyan' },
        desc: `Cây B-Tree bậc **\`m = ${m}\`** (\`${minKeys}..${maxKeys}\` khóa/nút) đã dựng sẵn từ **${initKeys.length}** khóa (\`h = ${initInfo.height}\`, \`${initInfo.nodeCount}\` nút). Bấm **Sau ▶** để truy vết từng bước tiếp theo!`
      });
    }

    const ins = parseTokens(insertStr).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    for (const k of ins) insertKey(k, false);
    const dels = parseTokens(deleteStr).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    for (const k of dels) deleteKey(k);

    return {
      order: m,
      minKeys,
      maxKeys,
      totalSplits,
      root,
      info: analyzeBTree(root, m, rangeMin, rangeMax),
      steps
    };
  }

  /* ==================== STEP-BY-STEP TREE TRAVERSALS (BFS QUEUE & DFS CALL STACK) ==================== */

  function buildTreeFromSpec(treeSpec) {
    const s = String(treeSpec || '').trim();
    if (!s) return null;
    if (s.includes('(')) return parseBracketTree(s);
    const sim = simulateBST(s, '', 'pred');
    return sim.root;
  }

  function collectSubtreeKeys(u, out = []) {
    if (!u) return out;
    out.push(u.key);
    collectSubtreeKeys(u.left, out);
    collectSubtreeKeys(u.right, out);
    return out;
  }

  function simulateTreeTraversal(treeSpec, algo = 'bfs') {
    const root = buildTreeFromSpec(treeSpec);
    const info = analyzeBinaryTree(root);
    const steps = [];
    const mode = String(algo || 'bfs').toLowerCase();

    const CODE_LINES = {
      bfs: [
        'queue<Node*> q; q.push(root);',
        'while (!q.empty()) {',
        '  Node* u = q.front(); q.pop();',
        '  cout << u->key << " ";',
        '  if (u->left)  q.push(u->left);',
        '  if (u->right) q.push(u->right);',
        '}'
      ],
      nlr: [
        'void preorder(Node* u) {',
        '  if (u == nullptr) return;     // Base case',
        '  cout << u->key << " ";        // ① THĂM GỐC (N)',
        '  preorder(u->left);            // ② Gọi đệ quy TRÁI (L)',
        '  preorder(u->right);           // ③ Gọi đệ quy PHẢI (R)',
        '}'
      ],
      lnr: [
        'void inorder(Node* u) {',
        '  if (u == nullptr) return;     // Base case',
        '  inorder(u->left);             // ① Gọi đệ quy TRÁI (L)',
        '  cout << u->key << " ";        // ② THĂM GỐC (N) — Tăng dần trên BST!',
        '  inorder(u->right);            // ③ Gọi đệ quy PHẢI (R)',
        '}'
      ],
      lrn: [
        'void postorder(Node* u) {',
        '  if (u == nullptr) return;     // Base case',
        '  postorder(u->left);           // ① Gọi đệ quy TRÁI (L)',
        '  postorder(u->right);          // ② Gọi đệ quy PHẢI (R)',
        '  cout << u->key << " ";        // ③ THĂM GỐC (N) — Sau cả 2 con!',
        '}'
      ]
    };

    if (!root) {
      return { algo: mode, root: null, info, codeLines: CODE_LINES[mode] || CODE_LINES.bfs, output: [], maxAuxSize: 0, steps: [{ op: 'RỖNG', badge: 'NULL', active: [], queued: [], visited: [], output: [], auxType: mode === 'bfs' ? 'queue' : 'stack', auxItems: [], codeLine: 0, desc: 'Cây rỗng (`root == nullptr`).' }] };
    }

    if (mode === 'bfs') {
      const q = [{ node: root, level: 0 }];
      const visited = [];
      let maxQ = 1;

      steps.push({
        op: `Khởi tạo Queue ← ${root.key}`,
        badge: 'PUSH ROOT',
        active: [root.key],
        queued: [root.key],
        visited: [],
        output: [],
        auxType: 'queue',
        auxItems: q.map(x => ({ label: String(x.node.key), tag: `L${x.level}`, state: 'new' })),
        codeLine: 0,
        detail: `Đưa nút gốc **\`${root.key}\`** (tầng \`L0\`) vào cuối hàng đợi **FIFO Queue**. Quy tắc FIFO (Vào trước – Ra trước) sẽ buộc toàn bộ nút ở tầng trên phải ra khỏi Queue trước khi bất kỳ nút nào ở tầng dưới được xử lý!`,
        desc: `Khởi tạo Queue và đẩy nút gốc \`${root.key}\` (L0) vào hàng đợi.`
      });

      while (q.length) {
        const frontItem = q.shift();
        const u = frontItem.node;
        const lv = frontItem.level;
        visited.push(u.key);

        steps.push({
          op: `Dequeue & Thăm ${u.key} (L${lv})`,
          badge: `POP FRONT (${u.key})`,
          tone: 'ok',
          active: [u.key],
          queued: q.map(x => x.node.key),
          visited: [...visited],
          output: [...visited],
          auxType: 'queue',
          auxItems: q.map(x => ({ label: String(x.node.key), tag: `L${x.level}` })),
          codeLine: 3,
          detail: `Lấy nút đứng đầu hàng đợi \`q.front() = ${u.key}\` (tầng \`L${lv}\`) ra khỏi Queue bằng \`q.pop()\` và **in \`${u.key}\`** ra Output. Lúc này trong Queue còn \`${q.length}\` nút đang chờ đến lượt: \`[${q.map(x => x.node.key).join(', ') || 'rỗng'}]\`.`,
          desc: `Rút \`${u.key}\` (L${lv}) từ ĐẦU Queue và thăm/in ra Output → \`[${visited.join(' → ')}]\`.`
        });

        const addedNames = [];
        const newKeys = new Set();
        if (u.left) {
          q.push({ node: u.left, level: lv + 1 });
          addedNames.push(`trái \`${u.left.key}\``);
          newKeys.add(u.left.key);
        }
        if (u.right) {
          q.push({ node: u.right, level: lv + 1 });
          addedNames.push(`phải \`${u.right.key}\``);
          newKeys.add(u.right.key);
        }
        if (q.length > maxQ) maxQ = q.length;

        steps.push({
          op: addedNames.length ? `Enqueue con của ${u.key}` : `Nút lá ${u.key} (Không đẩy thêm)`,
          badge: addedNames.length ? `PUSH REAR (+${newKeys.size})` : 'LÁ (0 CON)',
          active: [u.key],
          queued: q.map(x => x.node.key),
          visited: [...visited],
          output: [...visited],
          auxType: 'queue',
          auxItems: q.map(x => ({ label: String(x.node.key), tag: `L${x.level}`, state: newKeys.has(x.node.key) ? 'new' : '' })),
          codeLine: u.right ? 5 : (u.left ? 4 : 4),
          detail: addedNames.length
            ? `Kiểm tra 2 con của \`${u.key}\`: đẩy ${addedNames.join(' và ')} (tầng \`L${lv + 1}\`) vào **CUỐI (REAR)** của Queue! Nhờ đẩy về cuối, các nút cùng tầng \`L${lv}\` đang đứng phía trước vẫn được thăm xong trước rồi mới tới tầng \`L${lv + 1}\`.`
            : `Nút \`${u.key}\` là **nút lá** (\`left == NULL, right == NULL\`), không đẩy thêm phần tử nào vào Queue. Vòng \`while\` quay lên lấy tiếp \`q.front()\`.`,
          desc: addedNames.length
            ? `Đẩy con ${addedNames.join(' & ')} của \`${u.key}\` vào CUỐI Queue → Queue = \`[${q.map(x => x.node.key).join(', ')}]\`.`
            : `Nút \`${u.key}\` là lá, không có con để đẩy vào Queue.`
        });
      }

      steps.push({
        op: 'Queue rỗng — Hoàn tất BFS!',
        badge: `DONE (${visited.length} nút)`,
        tone: 'ok',
        active: [],
        queued: [],
        visited: [...visited],
        output: [...visited],
        auxType: 'queue',
        auxItems: [],
        codeLine: 6,
        detail: `\`q.empty() == true\` ⇒ Kết thúc duyệt **Level-Order (BFS)**! Toàn bộ \`${visited.length}\` nút đã được thăm chuẩn theo từng tầng \`L0 → L${info.height - 1}\`. Kích thước Queue cực đại (Peak Space) = **${maxQ} nút**.`,
        desc: `Hoàn tất BFS! Thứ tự: \`${visited.join(' → ')}\` (Max Queue = ${maxQ}).`
      });

      return { algo: 'bfs', root, info, codeLines: CODE_LINES.bfs, output: visited, maxAuxSize: maxQ, steps };
    }

    const callStack = [];
    const visited = [];
    const finished = new Set();
    let maxStack = 0;
    const fnTag = mode === 'nlr' ? 'preorder' : (mode === 'lnr' ? 'inorder' : 'postorder');
    const visitLine = mode === 'nlr' ? 2 : (mode === 'lnr' ? 3 : 4);
    const leftLine = mode === 'nlr' ? 3 : 2;
    const rightLine = mode === 'lrn' ? 3 : 4;

    function snapStack() {
      return callStack.map((f, idx) => ({
        label: `${fnTag}(${f.key})`,
        tag: f.phase,
        state: idx === callStack.length - 1 ? 'top' : ''
      }));
    }

    function dfs(u, depth, sideLabel) {
      const frame = { key: u.key, depth, phase: '▶ Đang chạy' };
      callStack.push(frame);
      if (callStack.length > maxStack) maxStack = callStack.length;

      steps.push({
        op: `CALL ${fnTag}(${u.key})`,
        badge: `PUSH STACK (D=${callStack.length})`,
        active: [u.key],
        queued: callStack.slice(0, -1).map(f => f.key),
        visited: [...visited],
        output: [...visited],
        auxType: 'stack',
        auxItems: snapStack(),
        codeLine: 0,
        detail: `CPU cấp phát một **Stack Frame** mới cho \`${fnTag}(${u.key})\` (${sideLabel}) và đẩy lên **ĐỈNH Call Stack** (độ sâu hiện tại = \`${callStack.length}\`). ${callStack.length > 1 ? `Khung hàm cha \`${fnTag}(${callStack[callStack.length - 2].key})\` tạm **đóng băng** phía dưới chờ con chạy xong!` : 'Đây là khung hàm gốc ở đáy Call Stack.'}`,
        desc: `Đẩy khung \`${fnTag}(${u.key})\` lên Call Stack (độ sâu ${callStack.length}).`
      });

      const doVisit = () => {
        frame.phase = '🖨 Đang IN';
        visited.push(u.key);
        const why = mode === 'nlr'
          ? `Vì là **PreOrder (N-L-R)**, lệnh \`cout\` nằm **TRƯỚC** cả 2 lời gọi đệ quy nên in \`${u.key}\` ngay khi vừa bước vào nút!`
          : (mode === 'lnr'
            ? `Vì là **InOrder (L-N-R)**, toàn bộ cây con TRÁI (các khóa nhỏ hơn \`${u.key}\` trên BST) đã xử lý xong và trả về, nên giờ mới in \`${u.key}\` ⇒ đảm bảo thứ tự **tăng dần**!`
            : `Vì là **PostOrder (L-R-N)**, cả 2 cây con TRÁI và PHẢI của \`${u.key}\` đều đã xử lý & quay lui xong xuôi, nên đây là thời điểm duy nhất an toàn để thăm/xóa \`${u.key}\`!`);
        steps.push({
          op: `THĂM & IN ${u.key}`,
          badge: `PRINT #${visited.length}`,
          tone: 'ok',
          active: [u.key],
          queued: callStack.slice(0, -1).map(f => f.key),
          visited: [...visited],
          output: [...visited],
          auxType: 'stack',
          auxItems: snapStack(),
          codeLine: visitLine,
          detail: `**In \`${u.key}\`** vào dãy kết quả (\`[${visited.join(' → ')}]\`). ${why}`,
          desc: `Thăm & in **\`${u.key}\`** (vị trí #${visited.length}) → Output: \`${visited.join(' ')}\`.`
        });
      };

      const goLeft = () => {
        if (u.left) {
          frame.phase = `⏳ Chờ trái (${u.left.key})`;
          steps.push({
            op: `${u.key} → Rẽ TRÁI (${u.left.key})`,
            badge: 'CALL LEFT',
            active: [u.key],
            queued: callStack.map(f => f.key),
            visited: [...visited],
            output: [...visited],
            auxType: 'stack',
            auxItems: snapStack(),
            codeLine: leftLine,
            detail: `Khung \`${fnTag}(${u.key})\` lưu lại vị trí dòng lệnh hiện tại trên Call Stack (trạng thái **chờ nhánh trái**), rồi gọi đệ quy xuống con trái \`${u.left.key}\`.`,
            desc: `Từ \`${u.key}\`, tạm dừng khung hiện tại trên Stack để gọi nhánh trái \`${fnTag}(${u.left.key})\`.`
          });
          dfs(u.left, depth + 1, `con TRÁI của ${u.key}`);
        } else {
          frame.phase = '↩ Trái = NULL';
          steps.push({
            op: `${u.key}->left == NULL`,
            badge: 'BASE CASE',
            active: [u.key],
            queued: callStack.slice(0, -1).map(f => f.key),
            visited: [...visited],
            output: [...visited],
            auxType: 'stack',
            auxItems: snapStack(),
            codeLine: 1,
            detail: `Gọi \`${fnTag}(${u.key}->left)\` nhưng con trái là **\`nullptr\`** ⇒ chạm điều kiện dừng \`if (u == nullptr) return;\` và quay ngay về \`${fnTag}(${u.key})\`!`,
            desc: `Con trái của \`${u.key}\` là \`NULL\` → chạm Base Case quay lại ngay.`
          });
        }
      };

      const goRight = () => {
        if (u.right) {
          frame.phase = `⏳ Chờ phải (${u.right.key})`;
          steps.push({
            op: `${u.key} → Rẽ PHẢI (${u.right.key})`,
            badge: 'CALL RIGHT',
            active: [u.key],
            queued: callStack.map(f => f.key),
            visited: [...visited],
            output: [...visited],
            auxType: 'stack',
            auxItems: snapStack(),
            codeLine: rightLine,
            detail: `Khung \`${fnTag}(${u.key})\` đánh dấu **chờ nhánh phải** trên Call Stack, rồi gọi đệ quy xuống con phải \`${u.right.key}\`.`,
            desc: `Từ \`${u.key}\`, tạm dừng trên Stack để gọi nhánh phải \`${fnTag}(${u.right.key})\`.`
          });
          dfs(u.right, depth + 1, `con PHẢI của ${u.key}`);
        } else {
          frame.phase = '↩ Phải = NULL';
          steps.push({
            op: `${u.key}->right == NULL`,
            badge: 'BASE CASE',
            active: [u.key],
            queued: callStack.slice(0, -1).map(f => f.key),
            visited: [...visited],
            output: [...visited],
            auxType: 'stack',
            auxItems: snapStack(),
            codeLine: 1,
            detail: `Gọi \`${fnTag}(${u.key}->right)\` nhưng con phải là **\`nullptr\`** ⇒ chạm Base Case \`return;\` và quay ngay về \`${fnTag}(${u.key})\`.`,
            desc: `Con phải của \`${u.key}\` là \`NULL\` → chạm Base Case quay lại ngay.`
          });
        }
      };

      if (mode === 'nlr') { doVisit(); goLeft(); goRight(); }
      else if (mode === 'lnr') { goLeft(); doVisit(); goRight(); }
      else { goLeft(); goRight(); doVisit(); }

      callStack.pop();
      finished.add(u.key);
      const resumed = callStack.length ? callStack[callStack.length - 1].key : null;
      steps.push({
        op: `RETURN ${fnTag}(${u.key})`,
        badge: 'POP STACK',
        tone: 'warn',
        active: resumed !== null ? [resumed] : [],
        queued: callStack.map(f => f.key),
        visited: [...visited],
        output: [...visited],
        auxType: 'stack',
        auxItems: snapStack(),
        codeLine: 5,
        detail: `Hàm \`${fnTag}(${u.key})\` chạy hết lệnh ⇒ **POP (gỡ)** khung khỏi đỉnh Call Stack! ${resumed !== null ? `CPU khôi phục lại khung hàm cha **\`${fnTag}(${resumed})\`** đang chờ ngay bên dưới để chạy tiếp dòng lệnh kế!` : `Call Stack đã **RỖNG** ⇒ Hoàn tất toàn bộ phép duyệt ${mode.toUpperCase()} (Độ sâu Stack cực đại = **${maxStack}** = chiều cao cây $H$)!`}`,
        desc: `Gỡ khung \`${fnTag}(${u.key})\` khỏi Call Stack${resumed !== null ? ` → quay về cha \`${resumed}\`` : ' → Kết thúc duyệt!'}.`
      });
    }

    dfs(root, 0, 'nút GỐC');
    return { algo: mode, root, info, codeLines: CODE_LINES[mode], output: visited, maxAuxSize: maxStack, steps };
  }

  function simulateBSTSearch(treeSpec, targetRaw) {
    const root = buildTreeFromSpec(treeSpec);
    const info = analyzeBinaryTree(root);
    const target = !Number.isNaN(Number(targetRaw)) && String(targetRaw).trim() !== '' ? Number(targetRaw) : String(targetRaw || '');
    const steps = [];
    const codeLines = [
      'Node* searchBST(Node* cur, int target) {',
      '  while (cur != nullptr) {',
      '    if (target == cur->key) return cur;   // ✓ Tìm thấy!',
      '    if (target < cur->key) cur = cur->left;  // Loại nhánh phải',
      '    else                   cur = cur->right; // Loại nhánh trái',
      '  }',
      '  return nullptr; // Không tìm thấy!',
      '}'
    ];

    if (!root) {
      return { root: null, target, found: false, comparisons: 0, codeLines, steps: [{ op: 'RỖNG', badge: 'NULL', active: [], path: [], pruned: [], codeLine: 6, detail: 'Cây rỗng.', desc: 'Cây rỗng.' }] };
    }

    let cur = root;
    const path = [];
    const pruned = new Set();
    let cmp = 0;
    let found = false;

    steps.push({
      op: `Bắt đầu tìm target = ${target}`,
      badge: 'START',
      active: [root.key],
      path: [],
      pruned: [],
      codeLine: 1,
      detail: `Đặt con trỏ \`cur = root (${root.key})\`. Nhờ bất biến BST (trái \`<\` gốc \`<\` phải), mỗi lần so sánh ta sẽ **loại bỏ trọn 1 cây con** mà không bao giờ phải quay lui!`,
      desc: `Bắt đầu tìm \`${target}\` từ nút gốc \`${root.key}\`.`
    });

    while (cur) {
      cmp++;
      path.push(cur.key);
      const c = compareKeys(target, cur.key);
      if (c === 0) {
        found = true;
        steps.push({
          op: `TÌM THẤY ${target}!`,
          badge: `FOUND (${cmp} cmp)`,
          tone: 'ok',
          active: [cur.key],
          path: [...path],
          pruned: [...pruned],
          codeLine: 2,
          detail: `So sánh lần #${cmp}: **\`target (${target}) == cur->key (${cur.key})\`** ⇒ **TÌM THẤY CHÍNH XÁC!** Đường đi: \`${path.join(' → ')}\` (chỉ tốn **${cmp}** phép so sánh trên tổng số \`${info.nodeCount}\` nút).`,
          desc: `Tìm thấy \`${target}\` sau ${cmp} phép so sánh! Đường đi: \`${path.join(' → ')}\`.`
        });
        break;
      } else if (c < 0) {
        const dropped = collectSubtreeKeys(cur.right, []);
        dropped.forEach(k => pruned.add(k));
        steps.push({
          op: `${target} < ${cur.key} → Rẽ TRÁI`,
          badge: `CMP #${cmp}: Rẽ TRÁI`,
          active: [cur.key],
          path: [...path],
          pruned: [...pruned],
          codeLine: 3,
          detail: `So sánh lần #${cmp}: \`${target} < ${cur.key}\` ⇒ rẽ xuống **con TRÁI** (${cur.left ? `\`${cur.left.key}\`` : '`NULL`'}). Toàn bộ nhánh phải ${dropped.length ? `\`{${dropped.join(', ')}}\`` : '(rỗng)'} chắc chắn \`> ${cur.key} > ${target}\` nên bị **cắt tỉa (làm mờ)** ngay lập tức!`,
          desc: `\`${target} < ${cur.key}\` → rẽ TRÁI${dropped.length ? `, loại bỏ nhánh phải {${dropped.join(', ')}}` : ''}.`
        });
        cur = cur.left;
      } else {
        const dropped = collectSubtreeKeys(cur.left, []);
        dropped.forEach(k => pruned.add(k));
        steps.push({
          op: `${target} > ${cur.key} → Rẽ PHẢI`,
          badge: `CMP #${cmp}: Rẽ PHẢI`,
          active: [cur.key],
          path: [...path],
          pruned: [...pruned],
          codeLine: 4,
          detail: `So sánh lần #${cmp}: \`${target} > ${cur.key}\` ⇒ rẽ xuống **con PHẢI** (${cur.right ? `\`${cur.right.key}\`` : '`NULL`'}). Toàn bộ nhánh trái ${dropped.length ? `\`{${dropped.join(', ')}}\`` : '(rỗng)'} chắc chắn \`< ${cur.key} < ${target}\` nên bị **cắt tỉa (làm mờ)** ngay lập tức!`,
          desc: `\`${target} > ${cur.key}\` → rẽ PHẢI${dropped.length ? `, loại bỏ nhánh trái {${dropped.join(', ')}}` : ''}.`
        });
        cur = cur.right;
      }
    }

    if (!found) {
      steps.push({
        op: `cur == NULL — Không có ${target}`,
        badge: `404 (${cmp} cmp)`,
        tone: 'warn',
        active: [],
        path: [...path],
        pruned: [...pruned],
        codeLine: 6,
        detail: `Con trỏ \`cur\` rơi xuống **\`nullptr\`** sau \`${cmp}\` phép so sánh (\`${path.join(' → ')} → NULL\`) ⇒ khẳng định chắc chắn khóa **\`${target}\` KHÔNG tồn tại** trong BST! Nếu muốn chèn \`${target}\`, đây chính là vị trí gắn nút lá mới.`,
        desc: `Gặp \`NULL\` sau ${cmp} so sánh → Không tìm thấy \`${target}\`.`
      });
    }

    return { root, info, target, found, comparisons: cmp, codeLines, steps };
  }

  /* ==================== STEP-BY-STEP BST DELETE TRACE (MAX-LEFT PREDECESSOR) ==================== */
  function simulateBSTDeleteTrace(initRaw, targetRaw) {
    let root = null;
    const vals = parseTokens(initRaw).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    for (const v of vals) root = bstInsertRaw(root, v);
    if (root) updateHeightsAndBF(root);
    const target = !Number.isNaN(Number(targetRaw)) ? Number(targetRaw) : targetRaw;
    const codeLines = [
      'if (key < cur->key) cur = cur->left;',
      'else if (key > cur->key) cur = cur->right;',
      'else if (cur->left && cur->right) {',
      '  Node* pred = cur->left;        // ① 1 bước TRÁI',
      '  while (pred->right) pred = pred->right; // ② Hết PHẢI',
      '  cur->key = pred->key;          // ③ Chép lên thay',
      '  cur->left = delNode(cur->left, pred->key); // ④ Gỡ lá cũ',
      '}'
    ];
    const steps = [{
      op: `Cây ban đầu (xóa ${target})`,
      badge: 'INIT',
      tree: cloneTree(root),
      active: [],
      visited: [],
      codeLine: 0,
      desc: `Cây BST đã dựng sẵn gồm **${vals.length}** nút. Bấm **Sau ▶** để truy vết từng bước con trỏ tìm & xóa nút **\`${target}\`**!`
    }];
    let cur = root;
    const searchPath = [];
    while (cur && compareKeys(cur.key, target) !== 0) {
      searchPath.push(cur.key);
      const goLeft = compareKeys(target, cur.key) < 0;
      steps.push({
        op: `So sánh ${target} vs ${cur.key}`,
        badge: goLeft ? 'Rẽ TRÁI' : 'Rẽ PHẢI',
        tree: cloneTree(root),
        active: [cur.key],
        visited: [...searchPath],
        codeLine: goLeft ? 0 : 1,
        desc: `\`${target} ${goLeft ? '<' : '>'} ${cur.key}\` → đi sang con **${goLeft ? 'TRÁI' : 'PHẢI'}**.`
      });
      cur = goLeft ? cur.left : cur.right;
    }
    if (cur && cur.left && cur.right) {
      searchPath.push(cur.key);
      steps.push({
        op: `Gặp ${cur.key} (Đủ 2 con!)`,
        badge: '2 CON',
        tone: 'warn',
        tree: cloneTree(root),
        danger: [cur.key],
        active: [cur.key],
        visited: [...searchPath],
        nodeTags: { [cur.key]: { text: 'XÓA (2 con)', tone: 'rose' } },
        codeLine: 2,
        desc: `Tìm thấy nút **\`${cur.key}\`** có đủ cả 2 con trái (\`${cur.left.key}\`) và phải (\`${cur.right.key}\`) ⇒ chuẩn HCMUT: tìm **Max-Left Predecessor**!`
      });
      let pred = cur.left;
      const predPath = [cur.key, pred.key];
      const predEdges = [{ from: cur.key, to: pred.key, tone: 'amber', label: '① L' }];
      steps.push({
        op: `① 1 bước TRÁI → ${pred.key}`,
        badge: 'TRÁI',
        tree: cloneTree(root),
        danger: [cur.key],
        active: [pred.key],
        visited: [...predPath],
        edgeHighlights: [...predEdges],
        nodeTags: { [cur.key]: { text: 'cur (xóa)', tone: 'rose' }, [pred.key]: { text: 'pred', tone: 'amber' } },
        codeLine: 3,
        desc: `\`Node* pred = cur->left;\` — bước đúng **1 nhịp sang TRÁI** tới **\`${pred.key}\`**.`
      });
      while (pred.right) {
        const prevKey = pred.key;
        pred = pred.right;
        predPath.push(pred.key);
        predEdges.push({ from: prevKey, to: pred.key, tone: 'emerald', label: '② R' });
        steps.push({
          op: `② Hết PHẢI → ${pred.key}`,
          badge: 'PHẢI',
          tree: cloneTree(root),
          danger: [cur.key],
          active: [pred.key],
          visited: [...predPath],
          edgeHighlights: [...predEdges],
          nodeTags: { [cur.key]: { text: 'cur (xóa)', tone: 'rose' }, [pred.key]: { text: !pred.right ? 'pred (CHỐT!)' : 'pred', tone: 'amber' } },
          codeLine: 4,
          desc: `Vẫn còn con phải → tiếp tục trượt \`pred = pred->right\` tới **\`${pred.key}\`**.${!pred.right ? ' **`pred->right == NULL` ⇒ CHỐT!**' : ''}`
        });
      }
      const predVal = pred.key;
      const copiedTree = cloneTree(root);
      (function setTargetKey(u) {
        if (!u) return;
        if (compareKeys(u.key, target) === 0) { u.key = predVal; return; }
        setTargetKey(u.left); setTargetKey(u.right);
      })(copiedTree);
      steps.push({
        op: `③ Chép ${predVal} thay lên ${target}`,
        badge: `COPY ${predVal}`,
        tone: 'warn',
        tree: copiedTree,
        active: [predVal],
        visited: [predVal],
        codeLine: 5,
        desc: `Thực hiện \`cur->key = pred->key;\` — ghi đè **\`${predVal}\`** lên vị trí nút \`${target}\` cũ (tạm thời xuất hiện 2 nút \`${predVal}\`).`
      });
      const finalRes = bstDeleteRaw(cloneTree(root), target, 'pred');
      if (finalRes.node) updateHeightsAndBF(finalRes.node);
      steps.push({
        op: `④ Gỡ nút ${predVal} cũ (xong!)`,
        badge: 'DONE ✓',
        tone: 'ok',
        tree: finalRes.node,
        active: [predVal],
        visited: [predVal],
        nodeTags: { [predVal]: { text: 'ĐÃ THAY ✓', tone: 'emerald' } },
        codeLine: 6,
        desc: `Xóa nút \`${predVal}\` cũ (chắc chắn chỉ có 0 hoặc 1 con trái nên xóa cực gọn!). **Bất biến BST bảo toàn 100%!**`
      });
    } else if (cur) {
      const finalRes = bstDeleteRaw(cloneTree(root), target, 'pred');
      if (finalRes.node) updateHeightsAndBF(finalRes.node);
      steps.push({
        op: `Xóa ${target}`,
        badge: 'DONE ✓',
        tone: 'ok',
        tree: finalRes.node,
        active: [],
        visited: [],
        codeLine: 2,
        desc: finalRes.note
      });
    }
    return { target, codeLines, steps };
  }

  global.DSATreeEngine = {
    parseTokens,
    compareKeys,
    analyzeBinaryTree,
    parseBracketTree,
    reconstructFromPreIn,
    reconstructFromInPost,
    reconstructBSTFromPost,
    buildBSTFromPreOrder,
    simulateBST,
    simulateBSTDeleteTrace,
    simulateAVL,
    simulateSplay,
    simulateBTree,
    analyzeBTree,
    simulateTreeTraversal,
    simulateBSTSearch
  };
})(window);
