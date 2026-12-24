/* ==========================================================================
   Pure DSA Simulation Engine 3: Binary Tree, BST, AVL, Splay & B-Tree
   100% aligned with HCMUT CO2003 conventions (1-based height, Max-Left delete,
   Bracket Notation parser for both 'N' and '-', Splay Bottom-Up & Top-Down,
   and full B-Tree Insert + Delete with Split / Borrow / Merge!)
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

    // BFS & isComplete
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

    // isBST & isAVL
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
  // Supports: "67(51(47(44,N),56(N,63)),71(69,82(73,86)))" AND "14 (12 20 (18 23 (- 44)))"
  function parseBracketTree(raw) {
    const s = String(raw || '').trim();
    if (!s) return null;
    // Tokenize into '(', ')', or atom (ignoring commas & whitespace)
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
        pos++; // consume '('
        node.left = parseNode();
        if (pos < toks.length && toks[pos] !== ')') {
          node.right = parseNode();
        }
        if (pos < toks.length && toks[pos] === ')') pos++; // consume ')'
      }
      return node;
    }
    const root = parseNode();
    if (root) updateHeightsAndBF(root);
    return root;
  }

  /* ==================== RECONSTRUCT BINARY TREE ==================== */

  function reconstructFromPreIn(preRaw, inRaw) {
    const pre = parseTokens(preRaw);
    const ino = parseTokens(inRaw);
    const steps = [];
    function build(pStart, pEnd, iStart, iEnd, side) {
      if (pStart > pEnd || iStart > iEnd) return null;
      const rootVal = pre[pStart];
      const idx = ino.indexOf(rootVal, iStart);
      if (idx === -1 || idx > iEnd) return null;
      const leftLen = idx - iStart;
      steps.push({
        badge: side,
        desc: `Gốc \`${rootVal}\` lấy từ đầu PreOrder → Tìm vị trí \`${rootVal}\` trong InOrder: trái có **${leftLen}** nút (\`${ino.slice(iStart, idx).join(',') || '∅'}\`), phải có **${iEnd - idx}** nút (\`${ino.slice(idx + 1, iEnd + 1).join(',') || '∅'}\`).`
      });
      const node = { key: !Number.isNaN(Number(rootVal)) ? Number(rootVal) : rootVal, left: null, right: null };
      node.left = build(pStart + 1, pStart + leftLen, iStart, idx - 1, `Trái(${rootVal})`);
      node.right = build(pStart + leftLen + 1, pEnd, idx + 1, iEnd, `Phải(${rootVal})`);
      return node;
    }
    const root = build(0, pre.length - 1, 0, ino.length - 1, 'Root');
    if (root) updateHeightsAndBF(root);
    return { root, info: analyzeBinaryTree(root), steps };
  }

  function reconstructFromInPost(inRaw, postRaw) {
    const ino = parseTokens(inRaw);
    const post = parseTokens(postRaw);
    const steps = [];
    function build(iStart, iEnd, poStart, poEnd, side) {
      if (iStart > iEnd || poStart > poEnd) return null;
      const rootVal = post[poEnd];
      const idx = ino.indexOf(rootVal, iStart);
      if (idx === -1 || idx > iEnd) return null;
      const leftLen = idx - iStart;
      steps.push({
        badge: side,
        desc: `Gốc \`${rootVal}\` lấy từ cuối PostOrder → Tách InOrder: nhánh trái \`[${ino.slice(iStart, idx).join(',') || '∅'}]\` (${leftLen} nút), nhánh phải \`[${ino.slice(idx + 1, iEnd + 1).join(',') || '∅'}]\` (${iEnd - idx} nút).`
      });
      const node = { key: !Number.isNaN(Number(rootVal)) ? Number(rootVal) : rootVal, left: null, right: null };
      node.left = build(iStart, idx - 1, poStart, poStart + leftLen - 1, `Trái(${rootVal})`);
      node.right = build(idx + 1, iEnd, poStart + leftLen, poEnd - 1, `Phải(${rootVal})`);
      return node;
    }
    const root = build(0, ino.length - 1, 0, post.length - 1, 'Root');
    if (root) updateHeightsAndBF(root);
    return { root, info: analyzeBinaryTree(root), steps };
  }

  function reconstructBSTFromPost(postRaw) {
    const post = parseTokens(postRaw);
    const ino = [...post].sort(compareKeys);
    return reconstructFromInPost(ino, post);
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

  function bstDeleteRaw(root, key, strategy = 'pred') {
    if (!root) return { node: null, note: `Không tìm thấy \`${key}\`.` };
    const cmp = compareKeys(key, root.key);
    if (cmp < 0) {
      const r = bstDeleteRaw(root.left, key, strategy);
      root.left = r.node;
      return { node: root, note: r.note };
    }
    if (cmp > 0) {
      const r = bstDeleteRaw(root.right, key, strategy);
      root.right = r.node;
      return { node: root, note: r.note };
    }
    // Found!
    if (!root.left) return { node: root.right, note: `Xóa \`${key}\` (không có con trái → nối con phải lên).` };
    if (!root.right) return { node: root.left, note: `Xóa \`${key}\` (không có con phải → nối con trái lên).` };
    if (strategy === 'succ') {
      let cur = root.right;
      while (cur.left) cur = cur.left;
      const rep = cur.key;
      root.key = rep;
      const r = bstDeleteRaw(root.right, rep, strategy);
      root.right = r.node;
      return { node: root, note: `Xóa \`${key}\` (2 con): thay bằng nhỏ nhất cây con phải \`${rep}\` (Successor).` };
    } else {
      let cur = root.left;
      while (cur.right) cur = cur.right;
      const rep = cur.key;
      root.key = rep;
      const r = bstDeleteRaw(root.left, rep, strategy);
      root.left = r.node;
      return { node: root, note: `Xóa \`${key}\` (2 con): thay bằng lớn nhất cây con trái \`${rep}\` (Predecessor — chuẩn HCMUT).` };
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
      root = bstInsertRaw(root, k);
      updateHeightsAndBF(root);
      steps.push({ op: `INSERT ${k}`, tree: cloneTree(root), highlight: [k], badge: `+ ${k}`, desc: `Chèn \`${k}\` vào cây BST (nhỏ hơn sang trái, lớn hơn/bằng sang phải). Chiều cao hiện tại = **${root.height}**.` });
    }
    const dels = parseTokens(deleteStr).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    for (const k of dels) {
      const r = bstDeleteRaw(root, k, delStrategy);
      root = r.node;
      if (root) updateHeightsAndBF(root);
      steps.push({ op: `DELETE ${k}`, tree: cloneTree(root), highlight: [], badge: `− ${k}`, desc: r.note });
    }
    return { root, info: analyzeBinaryTree(root), steps };
  }

  /* ==================== AVL TREE ENGINE ==================== */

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
        desc: `Khởi tạo cây AVL từ biểu diễn ban đầu (\`NLR: ${analyzeBinaryTree(root).nlr.join(' ')}\`).`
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
        const childBF = bfOf(node.left);
        if (childBF >= 0) {
          rotCounts.LL++;
          const before = snapFull(node);
          const nextNode = rotRight(node);
          const after = snapFull(nextNode);
          rotLog.push({ type: 'LL', pivot: node.key, before, after, desc: `Mất cân bằng **LL** tại \`${node.key}\` (BF=+2, BF trái=${childBF}) ⇒ **Xoay đơn Phải** tại \`${node.key}\`.` });
          return nextNode;
        } else {
          rotCounts.LR++;
          const childK = node.left.key;
          const before = snapFull(node);
          node.left = rotLeft(node.left);
          const mid = snapFull(node);
          const nextNode = rotRight(node);
          const after = snapFull(nextNode);
          rotLog.push({ type: 'LR', pivot: node.key, childK, before, mid, after, desc: `Mất cân bằng **LR** (Right-of-Left) tại \`${node.key}\` (BF=+2, BF trái=−1) ⇒ **Xoay kép LR**: ① Xoay Trái tại \`${childK}\` (duỗi thành LL), ② Xoay Phải tại \`${node.key}\`.` });
          return nextNode;
        }
      }
      if (b < -1) {
        const childBF = bfOf(node.right);
        if (childBF <= 0) {
          rotCounts.RR++;
          const before = snapFull(node);
          const nextNode = rotLeft(node);
          const after = snapFull(nextNode);
          rotLog.push({ type: 'RR', pivot: node.key, before, after, desc: `Mất cân bằng **RR** tại \`${node.key}\` (BF=−2, BF phải=${childBF}) ⇒ **Xoay đơn Trái** tại \`${node.key}\`.` });
          return nextNode;
        } else {
          rotCounts.RL++;
          const childK = node.right.key;
          const before = snapFull(node);
          node.right = rotRight(node.right);
          const mid = snapFull(node);
          const nextNode = rotLeft(node);
          const after = snapFull(nextNode);
          rotLog.push({ type: 'RL', pivot: node.key, childK, before, mid, after, desc: `Mất cân bằng **RL** (Left-of-Right) tại \`${node.key}\` (BF=−2, BF phải=+1) ⇒ **Xoay kép RL**: ① Xoay Phải tại \`${childK}\` (duỗi thành RR), ② Xoay Trái tại \`${node.key}\`.` });
          return nextNode;
        }
      }
      return node;
    }

    function avlInsert(node, key, rotLog, wrapRoot) {
      if (!node) return { key, left: null, right: null, height: 1, bf: 0 };
      const c = compareKeys(key, node.key);
      if (c < 0) node.left = avlInsert(node.left, key, rotLog, (s) => { node.left = s; return wrapRoot(node); });
      else if (c > 0) node.right = avlInsert(node.right, key, rotLog, (s) => { node.right = s; return wrapRoot(node); });
      else return node;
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

    function pushRotationSteps(opLabel, rotLog, baseDesc) {
      rotLog.forEach((r, idx) => {
        if (idx === 0) {
          steps.push({
            op: `${opLabel} (Lệch ${r.type}!)`,
            tree: r.before,
            highlight: [r.pivot],
            rotation: null,
            badge: `|BF| = 2 tại ${r.pivot}`,
            tone: 'warn',
            desc: `${baseDesc} Cây **bị mất cân bằng \`${r.type}\`** tại nút **\`${r.pivot}\`** (\`|BF| = 2\`) — bấm **Sau ▶** để xem phép xoay!`
          });
        }
        if (r.mid) {
          steps.push({
            op: `① Duỗi ${r.type} tại ${r.childK}`,
            tree: r.mid,
            highlight: [r.pivot, r.childK],
            rotation: r.type,
            badge: `${r.type} ①/2`,
            tone: 'warn',
            desc: `**Bước ① của xoay kép \`${r.type}\`:** Xoay ${r.type === 'LR' ? 'Trái' : 'Phải'} tại con **\`${r.childK}\`** để duỗi thẳng góc gấp khúc thành dạng **\`${r.type === 'LR' ? 'LL' : 'RR'}\`**.`
          });
        }
        const hasMore = idx + 1 < rotLog.length;
        steps.push({
          op: r.mid ? `② Xoay ${r.type} tại ${r.pivot}` : `Xoay ${r.type} tại ${r.pivot}`,
          tree: r.after,
          highlight: [r.pivot, ...(hasMore ? [rotLog[idx + 1].pivot] : [])],
          rotation: r.type,
          badge: hasMore ? `${r.type} → còn lệch!` : `${r.type} ✓`,
          tone: hasMore ? 'warn' : 'ok',
          desc: `${r.desc}${hasMore ? ` **Chú ý Cascade:** Nút tổ tiên **\`${rotLog[idx + 1].pivot}\`** phía trên vẫn bị mất cân bằng (\`|BF| = 2\`) → phải xoay tiếp!` : ' Cây đã cân bằng hoàn toàn (`|BF| ≤ 1`).'}`
        });
      });
    }

    // If initial tree itself is unbalanced (like Quiz AVL "Re-balance at the root") and ops are empty, rebalance root!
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
        root = avlInsert(root, op.key, rotLog, (s) => s);
        updateHeightsAndBF(root);
        if (rotLog.length) {
          pushRotationSteps(`INSERT ${op.key}`, rotLog, `Sau khi chèn \`${op.key}\`:`);
        } else {
          steps.push({
            op: `INSERT ${op.key}`,
            tree: cloneTree(root),
            highlight: [op.key],
            rotation: null,
            badge: `+ ${op.key}`,
            tone: '',
            desc: `Chèn \`${op.key}\` vào cây AVL. Cây vẫn cân bằng (không cần xoay).`
          });
        }
      } else if (op.type === 'delete') {
        const meta = { found: false, replacedBy: null };
        root = avlDelete(root, op.key, rotLog, meta, (s) => s);
        if (root) updateHeightsAndBF(root);
        const repMsg = meta.replacedBy !== null ? ` (thay bằng Max cây con trái = \`${meta.replacedBy}\`)` : '';
        if (rotLog.length && meta.found) {
          pushRotationSteps(`DELETE ${op.key}`, rotLog, `Sau khi xóa \`${op.key}\`${repMsg}:`);
        } else {
          steps.push({
            op: `DELETE ${op.key}`,
            tree: cloneTree(root),
            highlight: meta.replacedBy !== null ? [meta.replacedBy] : [],
            rotation: null,
            badge: `− ${op.key}`,
            tone: '',
            desc: meta.found ? `Xóa \`${op.key}\`${repMsg}. Cây vẫn cân bằng sau khi xóa.` : `Không tìm thấy \`${op.key}\` trong cây.`
          });
        }
      }
    }

    return { root, info: analyzeBinaryTree(root), rotCounts, steps };
  }

  /* ==================== SPLAY TREE ENGINE (HCMUT SplayTree.pdf) ==================== */
  // Uses explicit parent pointers internally so Zig / Zag / Zig-Zig / Zag-Zag / Zig-Zag / Zag-Zig are 100% exact!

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
      const c = { key: u.key, left: snapshotClean(u.left), right: snapshotClean(u.right), height: 1, bf: 0 };
      return c;
    }

    function snap(root) {
      const c = snapshotClean(root);
      if (c) updateHeightsAndBF(c);
      return c;
    }

    let root = buildWithParents(parseInitialTree(initStr));
    const steps = [];
    const rotCounts = { Zig: 0, Zag: 0, 'Zig-Zig': 0, 'Zag-Zag': 0, 'Zig-Zag': 0, 'Zag-Zig': 0 };

    if (root) {
      steps.push({ op: 'INIT', tree: snap(root), highlight: [], badge: 'Cây ban đầu', desc: `Cây Splay ban đầu (chiều cao = ${snap(root).height}).` });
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

    function splayNode(x, log) {
      if (!x) return;
      while (x.parent) {
        const p = x.parent;
        const g = p.parent;
        if (!g) {
          if (x === p.left) { rightRotate(p); rotCounts.Zig++; log.push('Zig'); }
          else { leftRotate(p); rotCounts.Zag++; log.push('Zag'); }
        } else if (x === p.left && p === g.left) {
          rightRotate(g); rightRotate(p); rotCounts['Zig-Zig']++; log.push('Zig-Zig');
        } else if (x === p.right && p === g.right) {
          leftRotate(g); leftRotate(p); rotCounts['Zag-Zag']++; log.push('Zag-Zag');
        } else if (x === p.right && p === g.left) {
          leftRotate(p); rightRotate(g); rotCounts['Zag-Zig']++; log.push('Zag-Zig');
        } else {
          rightRotate(p); leftRotate(g); rotCounts['Zig-Zag']++; log.push('Zig-Zag');
        }
      }
    }

    function splayInsert(key) {
      const log = [];
      if (!root) {
        root = { key, left: null, right: null, parent: null };
        steps.push({ op: `INSERT ${key}`, tree: snap(root), highlight: [key], badge: `+ ${key}`, desc: `Chèn \`${key}\` làm nút gốc.` });
        return;
      }
      let cur = root, par = null;
      while (cur) {
        par = cur;
        const c = compareKeys(key, cur.key);
        if (c < 0) cur = cur.left;
        else if (c > 0) cur = cur.right;
        else {
          splayNode(cur, log);
          steps.push({ op: `INSERT ${key} (đã có)`, tree: snap(root), highlight: [key], badge: log.join(', ') || 'Root', desc: `Khóa \`${key}\` đã tồn tại → Splay \`${key}\` lên gốc (${log.join(' → ') || 'đã ở gốc'}).` });
          return;
        }
      }
      const node = { key, left: null, right: null, parent: par };
      if (compareKeys(key, par.key) < 0) par.left = node;
      else par.right = node;
      splayNode(node, log);
      steps.push({
        op: `INSERT ${key}`,
        tree: snap(root),
        highlight: [key],
        badge: `+${key} [${log.join(', ') || 'Root'}]`,
        tone: log.length ? 'warn' : '',
        desc: `Chèn \`${key}\` như BST rồi Splay \`${key}\` lên gốc bằng chuỗi: **${log.join(' → ') || 'không xoay'}**.`
      });
    }

    function splaySearch(key) {
      const log = [];
      if (!root) return;
      let cur = root, last = root, found = false;
      while (cur) {
        last = cur;
        const c = compareKeys(key, cur.key);
        if (c === 0) { found = true; break; }
        cur = c < 0 ? cur.left : cur.right;
      }
      splayNode(last, log);
      steps.push({
        op: `SEARCH ${key}`,
        tree: snap(root),
        highlight: [last.key],
        badge: found ? `Tìm thấy ${key}` : `Không thấy → Splay ${last.key}`,
        tone: found ? 'ok' : 'warn',
        desc: found
          ? `Tìm thấy \`${key}\` → Splay \`${key}\` lên gốc (${log.join(' → ') || 'đã ở gốc'}).`
          : `Không thấy \`${key}\` → Splay nút truy cập cuối cùng \`${last.key}\` lên gốc (${log.join(' → ') || 'đã ở gốc'}).`
      });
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
        splayNode(last, log);
        if (!found) {
          steps.push({ op: `DELETE ${key} (404)`, tree: snap(root), highlight: [last.key], badge: `Không thấy ${key}`, tone: 'warn', desc: `Top-Down Delete: Không thấy \`${key}\` → Splay nút cuối \`${last.key}\` lên gốc (${log.join(' → ') || 'đã ở gốc'}).` });
          return;
        }
        const L = root.left, R = root.right;
        if (L) L.parent = null;
        if (R) R.parent = null;
        if (!L) {
          root = R;
        } else {
          root = L;
          let mx = L;
          while (mx.right) mx = mx.right;
          splayNode(mx, log);
          root.right = R;
          if (R) R.parent = root;
        }
        steps.push({
          op: `DELETE ${key} (Top-Down)`,
          tree: snap(root),
          highlight: root ? [root.key] : [],
          badge: `−${key} (TD)`,
          tone: 'warn',
          desc: `Top-Down Delete \`${key}\`: (1) Splay \`${key}\` lên gốc, (2) tách cây con trái & phải, (3) Splay max cây trái lên gốc mới và gắn cây phải (${log.join(' → ') || 'trực tiếp'}).`
        });
      } else {
        // Bottom-Up Delete (HCMUT SplayTree.pdf & CK-K231 Q27):
        // Delete as BST (replace 2-child with max of left subtree), then splay parent of physically removed node!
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
          while (pred.right) pred = pred.right;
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
        if (p) splayNode(p, log);
        steps.push({
          op: `DELETE ${key} (Bottom-Up)`,
          tree: snap(root),
          highlight: p ? [p.key] : [],
          badge: `−${key} (BU)`,
          tone: 'warn',
          desc: `Bottom-Up Delete \`${key}\`${repInfo}: Xóa như BST rồi Splay nút cha \`${p ? p.key : 'NULL'}\` lên gốc (${log.join(' → ') || 'đã ở gốc'}).`
        });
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

  /* ==================== B-TREE ENGINE (Order m >= 3) ==================== */

  function cloneBNode(node) {
    if (!node) return null;
    return { keys: [...node.keys], children: node.children.map(cloneBNode), leaf: node.leaf };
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

  function simulateBTree(orderRaw, insertStr, deleteStr = '', rangeMin = 10, rangeMax = 30) {
    const m = Math.max(3, Math.min(8, parseInt(orderRaw, 10) || 3));
    const maxKeys = m - 1;
    const minKeys = Math.ceil(m / 2) - 1;
    let root = null;
    let totalSplits = 0;
    const steps = [];

    function makeNode(leaf = true) { return { keys: [], children: [], leaf }; }

    function insertKey(k) {
      let splitEvents = [];
      if (!root) {
        root = makeNode(true);
        root.keys.push(k);
        steps.push({ op: `INSERT ${k}`, tree: cloneBNode(root), highlight: [k], split: false, badge: `+ ${k}`, desc: `Tạo nút gốc mới chứa khóa \`${k}\`.` });
        return;
      }

      // Bottom-up insertion matching HCMUT Gilberg & Forouzan / Duy TNB slides!
      function insRec(node) {
        let i = 0;
        while (i < node.keys.length && compareKeys(k, node.keys[i]) > 0) i++;
        if (i < node.keys.length && compareKeys(k, node.keys[i]) === 0) return null; // duplicate

        if (node.leaf) {
          node.keys.splice(i, 0, k);
        } else {
          const promoted = insRec(node.children[i]);
          if (promoted) {
            node.keys.splice(i, 0, promoted.key);
            node.children.splice(i, 1, promoted.left, promoted.right);
          }
        }

        if (node.keys.length > maxKeys) {
          // Overflow! Split at middle index Math.floor(node.keys.length / 2)
          const midIdx = Math.floor(node.keys.length / 2);
          const midKey = node.keys[midIdx];
          const leftNode = makeNode(node.leaf);
          const rightNode = makeNode(node.leaf);
          leftNode.keys = node.keys.slice(0, midIdx);
          rightNode.keys = node.keys.slice(midIdx + 1);
          if (!node.leaf) {
            leftNode.children = node.children.slice(0, midIdx + 1);
            rightNode.children = node.children.slice(midIdx + 1);
          }
          totalSplits++;
          splitEvents.push(`Tách nút \`[${node.keys.join(', ')}]\`: đẩy **\`${midKey}\`** lên cha, tách thành \`[${leftNode.keys.join(', ')}]\` & \`[${rightNode.keys.join(', ')}]\`.`);
          return { key: midKey, left: leftNode, right: rightNode };
        }
        return null;
      }

      const rootPromo = insRec(root);
      if (rootPromo) {
        const newRoot = makeNode(false);
        newRoot.keys = [rootPromo.key];
        newRoot.children = [rootPromo.left, rootPromo.right];
        root = newRoot;
        splitEvents.push(`Tạo nút gốc mới \`[${rootPromo.key}]\` (chiều cao tăng thêm 1).`);
      }

      steps.push({
        op: `INSERT ${k}`,
        tree: cloneBNode(root),
        highlight: [k],
        split: splitEvents.length > 0,
        badge: splitEvents.length ? `+${k} [SPLIT]` : `+ ${k}`,
        tone: splitEvents.length ? 'warn' : '',
        desc: splitEvents.length
          ? `Chèn \`${k}\` gây tràn (> ${maxKeys} khóa): ${splitEvents.join(' ')}`
          : `Chèn \`${k}\` vào nút lá hợp lệ (không tách nút).`
      });
    }

    function deleteKey(k) {
      if (!root) return;
      const notes = [];

      function findMax(node) {
        let c = node;
        while (!c.leaf) c = c.children[c.children.length - 1];
        return c.keys[c.keys.length - 1];
      }

      function fixUnderflow(parent, idx) {
        const child = parent.children[idx];
        if (child.keys.length >= minKeys) return;
        const leftSib = idx > 0 ? parent.children[idx - 1] : null;
        const rightSib = idx + 1 < parent.children.length ? parent.children[idx + 1] : null;

        if (leftSib && leftSib.keys.length > minKeys) {
          // Borrow from left sibling (rotate right)
          const borrowed = leftSib.keys.pop();
          child.keys.unshift(parent.keys[idx - 1]);
          parent.keys[idx - 1] = borrowed;
          if (!leftSib.leaf) child.children.unshift(leftSib.children.pop());
          notes.push(`Mượn khóa \`${borrowed}\` từ anh em trái (xoay phải qua cha).`);
        } else if (rightSib && rightSib.keys.length > minKeys) {
          // Borrow from right sibling (rotate left)
          const borrowed = rightSib.keys.shift();
          child.keys.push(parent.keys[idx]);
          parent.keys[idx] = borrowed;
          if (!rightSib.leaf) child.children.push(rightSib.children.shift());
          notes.push(`Mượn khóa \`${borrowed}\` từ anh em phải (xoay trái qua cha).`);
        } else if (leftSib) {
          // Merge with left sibling
          const sep = parent.keys.splice(idx - 1, 1)[0];
          leftSib.keys.push(sep, ...child.keys);
          if (!child.leaf) leftSib.children.push(...child.children);
          parent.children.splice(idx, 1);
          notes.push(`Gộp nút thiếu khóa với anh em trái cùng khóa phân cách \`${sep}\` từ cha.`);
        } else if (rightSib) {
          // Merge with right sibling
          const sep = parent.keys.splice(idx, 1)[0];
          child.keys.push(sep, ...rightSib.keys);
          if (!rightSib.leaf) child.children.push(...rightSib.children);
          parent.children.splice(idx + 1, 1);
          notes.push(`Gộp nút thiếu khóa với anh em phải cùng khóa phân cách \`${sep}\` từ cha.`);
        }
      }

      function delRec(node, target) {
        let i = 0;
        while (i < node.keys.length && compareKeys(target, node.keys[i]) > 0) i++;
        if (i < node.keys.length && compareKeys(target, node.keys[i]) === 0) {
          if (node.leaf) {
            node.keys.splice(i, 1);
            notes.push(`Xóa trực tiếp \`${target}\` tại nút lá.`);
          } else {
            const pred = findMax(node.children[i]);
            notes.push(`\`${target}\` là nút trong → thay bằng khóa lớn nhất cây con trái \`${pred}\` rồi xóa \`${pred}\` ở lá.`);
            node.keys[i] = pred;
            delRec(node.children[i], pred);
            fixUnderflow(node, i);
          }
          return true;
        }
        if (node.leaf) return false;
        const found = delRec(node.children[i], target);
        if (found) fixUnderflow(node, i);
        return found;
      }

      const ok = delRec(root, k);
      if (root && root.keys.length === 0) {
        root = root.leaf ? null : root.children[0];
        if (root) notes.push('Nút gốc rỗng → hạ chiều cao cây xuống 1 mức.');
      }
      steps.push({
        op: `DELETE ${k}`,
        tree: cloneBNode(root),
        highlight: [],
        split: false,
        badge: ok ? `− ${k}` : `404 ${k}`,
        tone: ok ? 'warn' : '',
        desc: ok ? notes.join(' ') : `Không tìm thấy \`${k}\` trong B-Tree.`
      });
    }

    const ins = parseTokens(insertStr).map(x => (!Number.isNaN(Number(x)) ? Number(x) : x));
    for (const k of ins) insertKey(k);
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

    // Recursive DFS with Live Call Stack (NLR / LNR / LRN)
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
        active: [cur.key],
        visited: [...searchPath],
        codeLine: 2,
        desc: `Tìm thấy nút **\`${cur.key}\`** có đủ cả 2 con trái (\`${cur.left.key}\`) và phải (\`${cur.right.key}\`) ⇒ chuẩn HCMUT: tìm **Max-Left Predecessor**!`
      });
      let pred = cur.left;
      const predPath = [cur.key, pred.key];
      steps.push({
        op: `① 1 bước TRÁI → ${pred.key}`,
        badge: 'TRÁI',
        tree: cloneTree(root),
        active: [pred.key],
        visited: [...predPath],
        codeLine: 3,
        desc: `\`Node* pred = cur->left;\` — bước đúng **1 nhịp sang TRÁI** tới **\`${pred.key}\`**.`
      });
      while (pred.right) {
        pred = pred.right;
        predPath.push(pred.key);
        steps.push({
          op: `② Hết PHẢI → ${pred.key}`,
          badge: 'PHẢI',
          tree: cloneTree(root),
          active: [pred.key],
          visited: [...predPath],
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
