/* ==========================================================================
   Pure DSA Simulation Engine 4: Binary Heap & Graph Algorithms
   Supports Floyd BuildHeap O(n), Sequential Insert O(n log n), Extract,
   Delete Arbitrary Value/Index, Replace, Heap Validator, and full Graph Suite
   (Edge List + Adjacency Matrix, BFS, DFS Rec/Iter, Topo Kahn/DFS, Prim,
   Kruskal with endpoint-sum tie-breaking, Dijkstra Shortest Path!)
   ========================================================================== */
(function (global) {
  'use strict';

  function parseNums(str) {
    if (Array.isArray(str)) return str.map(Number).filter(x => !Number.isNaN(x));
    return String(str || '').split(/[\s,;]+/).map(x => x.trim()).filter(Boolean).map(Number).filter(x => !Number.isNaN(x));
  }

  /* ==================== 1. BINARY HEAP ENGINE ==================== */

  function isHeapValid(arr, type = 'max') {
    const n = arr.length;
    for (let i = 0; i < Math.floor(n / 2); i++) {
      const l = 2 * i + 1, r = 2 * i + 2;
      if (type === 'max') {
        if (l < n && arr[i] < arr[l]) return { valid: false, badIdx: i, childIdx: l };
        if (r < n && arr[i] < arr[r]) return { valid: false, badIdx: i, childIdx: r };
      } else {
        if (l < n && arr[i] > arr[l]) return { valid: false, badIdx: i, childIdx: l };
        if (r < n && arr[i] > arr[r]) return { valid: false, badIdx: i, childIdx: r };
      }
    }
    return { valid: true, badIdx: -1, childIdx: -1 };
  }

  function simulateHeap(type = 'max', buildMode = 'floyd', initStr = '', opsStr = '') {
    const raw = parseNums(initStr);
    const isBetter = (a, b) => (type === 'max' ? a > b : a < b);
    const steps = [];
    const extracted = [];
    let totalSwaps = 0;
    let a = [];

    function snap(op, desc, { active = [], swap = [], badge = '', tone = '' } = {}) {
      steps.push({ op, arr: [...a], active: [...active], swap: [...swap], totalSwaps, extracted: [...extracted], badge, tone, desc });
    }

    function reHeapUp(idx, label) {
      let cur = idx;
      let localSwaps = 0;
      while (cur > 0) {
        const p = Math.floor((cur - 1) / 2);
        if (isBetter(a[cur], a[p])) {
          const t = a[cur]; a[cur] = a[p]; a[p] = t;
          totalSwaps++;
          localSwaps++;
          snap(label, `\`reHeapUp\`: Đổi \`a[${cur}]=${a[p]}\` ↔ cha \`a[${p}]=${a[cur]}\` (tổng hoán đổi = ${totalSwaps}).`, { swap: [cur, p], badge: `Swap ↑` });
          cur = p;
        } else break;
      }
      return localSwaps;
    }

    function reHeapDown(idx, label) {
      let cur = idx;
      let localSwaps = 0;
      const n = a.length;
      while (true) {
        let best = cur;
        const l = 2 * cur + 1, r = 2 * cur + 2;
        if (l < n && isBetter(a[l], a[best])) best = l;
        if (r < n && isBetter(a[r], a[best])) best = r;
        if (best !== cur) {
          const t = a[cur]; a[cur] = a[best]; a[best] = t;
          totalSwaps++;
          localSwaps++;
          snap(label, `\`reHeapDown(${cur})\`: Đổi \`a[${cur}]=${a[best]}\` ↔ con \`a[${best}]=${a[cur]}\` (tổng hoán đổi = ${totalSwaps}).`, { swap: [cur, best], badge: `Swap ↓` });
          cur = best;
        } else break;
      }
      return localSwaps;
    }

    if (buildMode === 'given') {
      a = [...raw];
      const chk = isHeapValid(a, type);
      snap('INIT', `Nạp mảng ${type === 'max' ? 'Max-Heap' : 'Min-Heap'} có sẵn (${a.length} phần tử): ${chk.valid ? '**Hợp lệ 100%!**' : `⚠ Vi phạm tại index \`${chk.badIdx}\` (${a[chk.badIdx]}) với con \`${chk.childIdx}\` (${a[chk.childIdx]})!`}`, {
        active: chk.valid ? [0] : [chk.badIdx, chk.childIdx],
        badge: chk.valid ? 'Valid Heap' : 'Invalid!',
        tone: chk.valid ? 'ok' : 'warn'
      });
    } else if (buildMode === 'sequential') {
      snap('INIT', `Khởi tạo ${type === 'max' ? 'Max-Heap' : 'Min-Heap'} rỗng, sẽ chèn lần lượt ${raw.length} phần tử bằng \`reHeapUp\` ($O(n \\log n)$).`, { badge: 'Rỗng' });
      for (const v of raw) {
        a.push(v);
        const startIdx = a.length - 1;
        const sw = reHeapUp(startIdx, `INSERT ${v}`);
        if (sw === 0) {
          snap(`INSERT ${v}`, `Chèn \`${v}\` vào cuối (index \`${startIdx}\`): đã thỏa mãn tính chất Heap (0 hoán đổi).`, { active: [startIdx], badge: `+ ${v}` });
        }
      }
      snap('BUILT', `Hoàn tất dựng Heap theo kiểu chèn tuần tự! Mảng: \`[${a.join(', ')}]\` (tổng **${totalSwaps}** lần đổi chỗ).`, { badge: 'Xong', tone: 'ok' });
    } else {
      // Floyd BuildHeap O(n)
      a = [...raw];
      snap('INIT', `Mảng ban đầu (${a.length} phần tử): \`[${a.join(', ')}]\`. Bắt đầu BuildHeap bottom-up $O(n)$ từ nút không phải lá cuối cùng \`i = ⌊${a.length}/2⌋ − 1 = ${Math.floor(a.length / 2) - 1}\` về \`0\`.`, { badge: 'Khởi tạo' });
      let stepNum = 0;
      for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) {
        stepNum++;
        const beforeVal = a[i];
        const sw = reHeapDown(i, `HEAPIFY i=${i}`);
        snap(`HEAPIFY #${stepNum} (i=${i})`, `Hoàn tất bước heapify #${stepNum} tại \`i = ${i}\` (giá trị cũ \`${beforeVal}\`, ${sw} hoán đổi) → \`[${a.join(', ')}]\`.`, { active: [i], badge: `Bước ${stepNum}` });
      }
      snap('BUILT', `Hoàn tất BuildHeap $O(n)$! Mảng kết quả: \`[${a.join(', ')}]\`, tổng số phép hoán đổi = **${totalSwaps}**.`, { badge: 'Xong', tone: 'ok' });
    }

    // Extra Operations
    const ops = String(opsStr || '').split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
    for (const rawOp of ops) {
      const parts = rawOp.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      if (cmd === 'pop' || cmd === 'delete' || cmd === 'extract' || cmd === 'delroot') {
        if (a.length === 0) continue;
        const top = a[0];
        extracted.push(top);
        const last = a.pop();
        if (a.length > 0) {
          a[0] = last;
          snap(`POP (${top})`, `Trích xuất gốc \`${top}\`, đưa phần tử cuối \`${last}\` lên index \`0\` rồi gọi \`reHeapDown(0)\`.`, { active: [0], badge: `Pop ${top}`, tone: 'warn' });
          reHeapDown(0, `POP (${top})`);
          snap(`AFTER POP`, `Sau khi xóa \`${top}\`: Heap còn \`[${a.join(', ')}]\` (tổng đã lấy = ${extracted.reduce((x, y) => x + y, 0)}).`, { badge: 'Xong Pop', tone: 'ok' });
        } else {
          snap(`POP (${top})`, `Trích xuất phần tử cuối cùng \`${top}\` → Heap rỗng.`, { badge: `Pop ${top}` });
        }
      } else if (cmd === 'insert' || cmd === 'add' || cmd === 'push' || cmd === 'i') {
        const val = Number(parts[1]);
        if (Number.isNaN(val)) continue;
        a.push(val);
        const idx = a.length - 1;
        const sw = reHeapUp(idx, `INSERT ${val}`);
        snap(`AFTER INSERT ${val}`, `Chèn \`${val}\` hoàn tất (${sw} lần hoán đổi) → \`[${a.join(', ')}]\`.`, { active: [a.indexOf(val)], badge: `+${val} (${sw} swap)`, tone: 'ok' });
      } else if (cmd === 'delval' || cmd === 'remove') {
        const val = Number(parts[1]);
        const idx = a.indexOf(val);
        if (idx === -1) continue;
        const last = a.pop();
        if (idx < a.length) {
          a[idx] = last;
          snap(`DELVAL ${val}`, `Xóa giá trị \`${val}\` tại index \`${idx}\`: thay bằng phần tử cuối \`${last}\` rồi gọi \`reHeapUp/reHeapDown\`.`, { active: [idx], badge: `− ${val}`, tone: 'warn' });
          const swUp = reHeapUp(idx, `DELVAL ${val}`);
          if (swUp === 0) reHeapDown(idx, `DELVAL ${val}`);
        }
        snap(`AFTER DELVAL`, `Sau khi xóa \`${val}\`: \`[${a.join(', ')}]\`.`, { badge: 'Xong', tone: 'ok' });
      } else if (cmd === 'replace') {
        const idx = parseInt(parts[1], 10);
        const val = Number(parts[2]);
        if (Number.isNaN(idx) || idx < 0 || idx >= a.length || Number.isNaN(val)) continue;
        const old = a[idx];
        a[idx] = val;
        snap(`REPLACE(${idx},${val})`, `Thay \`a[${idx}]\` từ \`${old}\` thành \`${val}\` → kiểm tra \`reHeapUp\` và \`reHeapDown\`.`, { active: [idx], badge: `Set [${idx}]=${val}` });
        const swUp = reHeapUp(idx, `REPLACE`);
        if (swUp === 0) reHeapDown(idx, `REPLACE`);
        snap(`AFTER REPLACE`, `Sau \`replace(${idx}, ${val})\`: \`[${a.join(', ')}]\`.`, { badge: 'Xong', tone: 'ok' });
      }
    }

    const n = a.length;
    const height = n === 0 ? 0 : Math.floor(Math.log2(n)) + 1;
    const firstLeaf = Math.floor(n / 2);
    const leaves = a.slice(firstLeaf);
    const internalNodes = a.slice(1, firstLeaf);

    return {
      type,
      buildMode,
      finalArr: a,
      validInfo: isHeapValid(a, type),
      height,
      totalSwaps,
      extracted,
      leaves,
      internalNodes,
      steps
    };
  }

  /* ==================== 2. GRAPH PARSER & ALGORITHMS ==================== */

  function parseGraphInput(text, directed = false) {
    const raw = String(text || '').trim();
    const vertices = [];
    const vSet = new Set();
    const edges = [];

    function addV(v) {
      const s = String(v).trim();
      if (!s || vSet.has(s)) return;
      vSet.add(s);
      vertices.push(s);
    }

    // Check if input looks like C++ / JSON adjacency matrix: {{0,1,...},...} or pure 0/1/w matrix
    if (raw.startsWith('{{') || raw.startsWith('[[')) {
      const rows = raw.replace(/^\s*[\{\[]/, '').replace(/[\}\]]\s*$/, '').split(/[\}\]]\s*,\s*[\{\[]/);
      const n = rows.length;
      const names = Array.from({ length: n }, (_, i) => String.fromCharCode(65 + i));
      names.forEach(addV);
      rows.forEach((r, i) => {
        const cols = r.replace(/[\{\}\[\]]/g, '').split(/[\s,]+/).filter(Boolean);
        cols.forEach((c, j) => {
          const w = Number(c);
          if (!Number.isNaN(w) && w !== 0 && (directed || i < j)) {
            edges.push({ u: names[i], v: names[j], w });
          }
        });
      });
    } else {
      const lines = raw.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
      // Check if header + matrix (like CK-HK201 Q1: "U P B S T J O H W")
      const firstToks = lines[0] ? lines[0].split(/[\s,]+/).filter(Boolean) : [];
      const secondToks = lines[1] ? lines[1].split(/[\s,]+/).filter(Boolean) : [];
      const isNamedMatrix = lines.length >= 3 && firstToks.length >= 3 && secondToks.length === firstToks.length + 1 && firstToks.includes(secondToks[0]);

      if (isNamedMatrix) {
        const names = firstToks;
        names.forEach(addV);
        for (let r = 1; r < lines.length; r++) {
          const parts = lines[r].split(/[\s,]+/).filter(Boolean);
          const u = parts[0];
          for (let j = 1; j < parts.length && j - 1 < names.length; j++) {
            const val = parts[j];
            if (val === 'i' || val === '∞' || val === 'inf' || val === '0') continue;
            const w = Number(val);
            if (!Number.isNaN(w) && w !== 0 && (directed || names.indexOf(u) < j - 1)) {
              edges.push({ u, v: names[j - 1], w });
            }
          }
        }
      } else {
        // Edge list: "A B 2" or "A B" or single isolated vertex "F"
        for (const line of lines) {
          const parts = line.split(/[\s,]+/).filter(Boolean);
          if (parts.length === 1) {
            addV(parts[0]);
          } else if (parts.length >= 2) {
            addV(parts[0]);
            addV(parts[1]);
            const w = parts[2] !== undefined && !Number.isNaN(Number(parts[2])) ? Number(parts[2]) : 1;
            edges.push({ u: parts[0], v: parts[1], w });
          }
        }
      }
    }

    // Build adjacency list sorted alphabetically (HCMUT exam convention!)
    const adj = {};
    vertices.forEach(v => { adj[v] = []; });
    for (const e of edges) {
      adj[e.u].push({ to: e.v, w: e.w });
      if (!directed && e.u !== e.v) adj[e.v].push({ to: e.u, w: e.w });
    }
    const cmpV = (a, b) => {
      const na = Number(a), nb = Number(b);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
      return String(a).localeCompare(String(b));
    };
    vertices.sort(cmpV);
    vertices.forEach(v => adj[v].sort((a, b) => cmpV(a.to, b.to)));

    return { vertices, edges, adj, directed };
  }

  function simulateGraph(algo, graphText, opts = {}) {
    const directed = !!opts.directed;
    const g = parseGraphInput(graphText, directed);
    const { vertices, edges, adj } = g;
    const start = vertices.includes(opts.start) ? opts.start : (vertices[0] || '');
    const target = opts.target && vertices.includes(opts.target) ? opts.target : '';
    const steps = [];
    let order = [];
    let mstEdges = [];
    let mstWeight = 0;
    let distMap = null;
    let prevMap = null;

    if (!vertices.length) {
      return { graph: g, algo, order: [], mstEdges: [], mstWeight: 0, steps: [{ desc: 'Đồ thị rỗng.', activeNodes: [], visitedNodes: [], activeEdges: [], treeEdges: [] }] };
    }

    const edgeKey = (u, v) => (directed ? `${u}->${v}` : [u, v].sort().join('--'));

    if (algo === 'bfs') {
      const visited = new Set([start]);
      const q = [start];
      const treeEdges = [];
      const parent = { [start]: null };
      steps.push({
        badge: 'Khởi tạo',
        activeNodes: [start],
        visitedNodes: [...visited],
        activeEdges: [],
        treeEdges: [],
        auxLabel: 'Queue',
        auxData: [...q],
        order: [],
        desc: `Bắt đầu BFS từ đỉnh **\`${start}\`**: đánh dấu đã thăm và đưa \`${start}\` vào Queue.`
      });

      while (q.length) {
        const u = q.shift();
        order.push(u);
        const added = [];
        let reachedTarget = target && u === target;
        if (!reachedTarget) {
          for (const nb of adj[u]) {
            if (!visited.has(nb.to)) {
              visited.add(nb.to);
              parent[nb.to] = u;
              q.push(nb.to);
              treeEdges.push(edgeKey(u, nb.to));
              added.push(nb.to);
            }
          }
        }
        steps.push({
          badge: `Dequeue ${u}`,
          activeNodes: [u],
          visitedNodes: [...order],
          activeEdges: added.map(v => edgeKey(u, v)),
          treeEdges: [...treeEdges],
          auxLabel: 'Queue',
          auxData: [...q],
          order: [...order],
          tone: reachedTarget ? 'ok' : '',
          desc: reachedTarget
            ? `Lấy đỉnh đích **\`${u}\`** khỏi Queue ⇒ **Dừng BFS!** Thứ tự thăm: \`${order.join(', ')}\` (${order.length} đỉnh).`
            : `Lấy \`${u}\` ra khỏi Queue (thứ tự thăm: \`${order.join(' → ')}\`). Các đỉnh kề chưa thăm thêm vào Queue theo thứ tự alphabet: \`[${added.join(', ') || 'không có'}]\`. Queue = \`[${q.join(', ')}]\`.`
        });
        if (reachedTarget) break;
      }
    } else if (algo === 'dfs-rec' || algo === 'dfs-iter') {
      const visited = new Set();
      const treeEdges = [];
      let stopNow = false;

      if (algo === 'dfs-rec') {
        const callStack = [];
        function dfs(u, from) {
          if (stopNow) return;
          visited.add(u);
          order.push(u);
          callStack.push(u);
          if (from) treeEdges.push(edgeKey(from, u));
          const hit = target && u === target;
          steps.push({
            badge: `Thăm ${u}`,
            activeNodes: [u],
            visitedNodes: [...order],
            activeEdges: from ? [edgeKey(from, u)] : [],
            treeEdges: [...treeEdges],
            auxLabel: 'Call Stack',
            auxData: [...callStack],
            order: [...order],
            tone: hit ? 'ok' : '',
            desc: hit
              ? `Đạt tới đỉnh đích **\`${u}\`**! Thứ tự DFS: \`${order.join(', ')}\` (đã duyệt **${order.length}** đỉnh).`
              : `Gọi \`dfs(${u})\`: thăm **\`${u}\`** (thứ tự: \`${order.join(' → ')}\`). Kề của \`${u}\`: \`[${adj[u].map(x => x.to).join(', ') || '∅'}]\`.`
          });
          if (hit) { stopNow = true; return; }
          for (const nb of adj[u]) {
            if (!visited.has(nb.to)) dfs(nb.to, u);
            if (stopNow) return;
          }
          callStack.pop();
        }
        dfs(start, null);
        // Visit remaining components if no target specified
        if (!target) {
          for (const v of vertices) {
            if (!visited.has(v)) dfs(v, null);
          }
        }
      } else {
        // Iterative DFS using Stack (push neighbors in alphabetical order -> pop last pushed, or reverse)
        const stack = [start];
        const parent = {};
        steps.push({
          badge: 'Khởi tạo',
          activeNodes: [start],
          visitedNodes: [],
          activeEdges: [],
          treeEdges: [],
          auxLabel: 'Stack',
          auxData: [...stack],
          order: [],
          desc: `Khởi tạo DFS dùng Stack: Push đỉnh bắt đầu \`${start}\`.`
        });
        while (stack.length) {
          const u = stack.pop();
          if (visited.has(u)) continue;
          visited.add(u);
          order.push(u);
          if (parent[u]) treeEdges.push(edgeKey(parent[u], u));
          const hit = target && u === target;
          const pushed = [];
          if (!hit) {
            // Standard textbook iterative DFS pushing neighbors in reverse so alphabetical is popped first, OR note HCMUT order
            for (let k = adj[u].length - 1; k >= 0; k--) {
              const nb = adj[u][k].to;
              if (!visited.has(nb)) {
                stack.push(nb);
                if (!parent[nb]) parent[nb] = u;
                pushed.push(nb);
              }
            }
          }
          steps.push({
            badge: `Pop ${u}`,
            activeNodes: [u],
            visitedNodes: [...order],
            activeEdges: parent[u] ? [edgeKey(parent[u], u)] : [],
            treeEdges: [...treeEdges],
            auxLabel: 'Stack',
            auxData: [...stack],
            order: [...order],
            tone: hit ? 'ok' : '',
            desc: hit
              ? `Pop đỉnh đích **\`${u}\`** ⇒ dừng! Thứ tự: \`${order.join(', ')}\`.`
              : `Pop **\`${u}\`** từ Stack (thứ tự: \`${order.join(' → ')}\`). Đẩy các kề chưa thăm vào Stack: \`[${pushed.join(', ') || '∅'}]\`.`
          });
          if (hit) break;
        }
      }
    } else if (algo === 'topo-kahn') {
      const indeg = {};
      vertices.forEach(v => { indeg[v] = 0; });
      edges.forEach(e => { indeg[e.v] = (indeg[e.v] || 0) + 1; });
      const q = vertices.filter(v => indeg[v] === 0);
      const treeEdges = [];
      steps.push({
        badge: 'Bậc vào',
        activeNodes: [...q],
        visitedNodes: [],
        activeEdges: [],
        treeEdges: [],
        auxLabel: 'Queue (in=0)',
        auxData: [...q],
        indeg: { ...indeg },
        order: [],
        desc: `Tính bậc vào (in-degree): ${vertices.map(v => `\`${v}:${indeg[v]}\``).join(', ')}. Các đỉnh có bậc vào = 0 đưa vào Queue: \`[${q.join(', ')}]\`.`
      });
      while (q.length) {
        const u = q.shift();
        order.push(u);
        const zeroed = [];
        for (const nb of adj[u]) {
          indeg[nb.to]--;
          treeEdges.push(edgeKey(u, nb.to));
          if (indeg[nb.to] === 0) {
            q.push(nb.to);
            zeroed.push(nb.to);
          }
        }
        q.sort();
        steps.push({
          badge: `Xuất ${u}`,
          activeNodes: [u],
          visitedNodes: [...order],
          activeEdges: adj[u].map(nb => edgeKey(u, nb.to)),
          treeEdges: [...treeEdges],
          auxLabel: 'Queue (in=0)',
          auxData: [...q],
          indeg: { ...indeg },
          order: [...order],
          desc: `Chọn **\`${u}\`** vào thứ tự Topo (\`${order.join(' → ')}\`). Giảm bậc vào các đỉnh kề; đỉnh mới đạt \`in-degree = 0\`: \`[${zeroed.join(', ') || '∅'}]\`.`
        });
      }
      if (order.length < vertices.length) {
        steps.push({ badge: 'CÓ CHU TRÌNH!', activeNodes: [], visitedNodes: [...order], activeEdges: [], treeEdges: [], order: [...order], tone: 'warn', desc: `⚠ Chỉ xuất được ${order.length}/${vertices.length} đỉnh ⇒ **Đồ thị có chu trình (không có thứ tự Topo)!**` });
      }
    } else if (algo === 'topo-dfs') {
      const visited = new Set();
      const post = [];
      const treeEdges = [];
      function dfs(u, from) {
        visited.add(u);
        if (from) treeEdges.push(edgeKey(from, u));
        for (const nb of adj[u]) {
          if (!visited.has(nb.to)) dfs(nb.to, u);
        }
        post.push(u);
        steps.push({
          badge: `Finish ${u}`,
          activeNodes: [u],
          visitedNodes: [...visited],
          activeEdges: from ? [edgeKey(from, u)] : [],
          treeEdges: [...treeEdges],
          auxLabel: 'Stack (đảo)',
          auxData: [...post].reverse(),
          order: [...post].reverse(),
          desc: `Kết thúc DFS tại **\`${u}\`** → đẩy \`${u}\` lên đỉnh Stack kết quả. Thứ tự Topo hiện tại: \`${[...post].reverse().join(' → ')}\`.`
        });
      }
      for (const v of vertices) {
        if (!visited.has(v)) dfs(v, null);
      }
      order = [...post].reverse();
    } else if (algo === 'prim') {
      const inMST = new Set([start]);
      const treeEdges = [];
      order.push(start);
      steps.push({
        badge: 'Khởi tạo',
        activeNodes: [start],
        visitedNodes: [start],
        activeEdges: [],
        treeEdges: [],
        order: [start],
        desc: `Bắt đầu Prim từ đỉnh **\`${start}\`**. Tập đỉnh MST = \`{${start}}\`, tổng trọng số = 0.`
      });
      while (inMST.size < vertices.length) {
        let bestEdge = null;
        for (const u of inMST) {
          for (const nb of adj[u]) {
            if (!inMST.has(nb.to)) {
              if (!bestEdge || nb.w < bestEdge.w || (nb.w === bestEdge.w && `${u}${nb.to}`.localeCompare(`${bestEdge.u}${bestEdge.v}`) < 0)) {
                bestEdge = { u, v: nb.to, w: nb.w };
              }
            }
          }
        }
        if (!bestEdge) break;
        inMST.add(bestEdge.v);
        order.push(bestEdge.v);
        mstEdges.push(bestEdge);
        mstWeight += bestEdge.w;
        treeEdges.push(edgeKey(bestEdge.u, bestEdge.v));
        steps.push({
          badge: `+(${bestEdge.u},${bestEdge.v})=${bestEdge.w}`,
          activeNodes: [bestEdge.v],
          visitedNodes: [...inMST],
          activeEdges: [edgeKey(bestEdge.u, bestEdge.v)],
          treeEdges: [...treeEdges],
          order: [...order],
          tone: inMST.size === vertices.length ? 'ok' : '',
          desc: `Chọn cạnh nhỏ nhất nối tập MST ra ngoài: **\`(${bestEdge.u}, ${bestEdge.v})\`** trọng số **${bestEdge.w}**. Tổng trọng số MST = **${mstWeight}**.`
        });
      }
    } else if (algo === 'kruskal') {
      const parent = {};
      vertices.forEach(v => { parent[v] = v; });
      const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
      const sortedEdges = [...edges].sort((a, b) => {
        if (a.w !== b.w) return a.w - b.w;
        const sa = (Number(a.u) + Number(a.v)), sb = (Number(b.u) + Number(b.v));
        if (!Number.isNaN(sa) && !Number.isNaN(sb) && sa !== sb) return sa - sb;
        return `${a.u}${a.v}`.localeCompare(`${b.u}${b.v}`);
      });
      const treeEdges = [];
      let visitNum = 0;
      for (const e of sortedEdges) {
        visitNum++;
        const ru = find(e.u), rv = find(e.v);
        if (ru !== rv) {
          parent[ru] = rv;
          mstEdges.push(e);
          mstWeight += e.w;
          treeEdges.push(edgeKey(e.u, e.v));
          steps.push({
            badge: `Lần ${visitNum}: CHỌN`,
            activeNodes: [e.u, e.v],
            visitedNodes: [...new Set(mstEdges.flatMap(x => [x.u, x.v]))],
            activeEdges: [edgeKey(e.u, e.v)],
            treeEdges: [...treeEdges],
            tone: 'ok',
            desc: `Lần xét ${visitNum}: Cạnh **\`(${e.u}, ${e.v}) = ${e.w}\`** nối 2 thành phần khác nhau → **CHỌN vào MST!** (Tổng trọng số = **${mstWeight}**, ${mstEdges.length}/${vertices.length - 1} cạnh).`
          });
          if (mstEdges.length === vertices.length - 1) break;
        } else {
          steps.push({
            badge: `Lần ${visitNum}: BỎ`,
            activeNodes: [e.u, e.v],
            visitedNodes: [...new Set(mstEdges.flatMap(x => [x.u, x.v]))],
            activeEdges: [edgeKey(e.u, e.v)],
            treeEdges: [...treeEdges],
            tone: 'warn',
            desc: `Lần xét ${visitNum}: Cạnh \`(${e.u}, ${e.v}) = ${e.w}\` tạo **chu trình** (cùng tập DSU \`${ru}\`) → **BỎ QUA**.`
          });
        }
      }
      order = mstEdges.map(e => `(${e.u},${e.v}:${e.w})`);
    } else if (algo === 'dijkstra') {
      const dist = {}, prev = {}, spt = new Set();
      vertices.forEach(v => { dist[v] = Infinity; prev[v] = null; });
      dist[start] = 0;
      const treeEdges = [];
      steps.push({
        badge: 'Khởi tạo',
        activeNodes: [start],
        visitedNodes: [],
        activeEdges: [],
        treeEdges: [],
        dist: { ...dist },
        prev: { ...prev },
        desc: `Khởi tạo Dijkstra từ nguồn **\`${start}\`**: \`dist[${start}] = 0\`, mọi đỉnh khác \`= ∞\`.`
      });

      for (let count = 0; count < vertices.length; count++) {
        let u = null, minD = Infinity;
        for (const v of vertices) {
          if (!spt.has(v) && dist[v] < minD) { minD = dist[v]; u = v; }
        }
        if (u === null) break;
        spt.add(u);
        order.push(u);
        if (prev[u]) treeEdges.push(edgeKey(prev[u], u));
        const relaxed = [];
        for (const nb of adj[u]) {
          if (!spt.has(nb.to) && dist[u] + nb.w < dist[nb.to]) {
            const old = dist[nb.to];
            dist[nb.to] = dist[u] + nb.w;
            prev[nb.to] = u;
            relaxed.push(`\`dist[${nb.to}]\`: ${old === Infinity ? '∞' : old} → **${dist[nb.to]}**`);
          }
        }
        steps.push({
          badge: `Chốt ${u} (d=${dist[u]})`,
          activeNodes: [u],
          visitedNodes: [...spt],
          activeEdges: prev[u] ? [edgeKey(prev[u], u)] : [],
          treeEdges: [...treeEdges],
          dist: { ...dist },
          prev: { ...prev },
          order: [...order],
          tone: (target && u === target) ? 'ok' : '',
          desc: `Chọn đỉnh chưa chốt có \`dist\` nhỏ nhất: **\`${u}\` (\`dist = ${dist[u]}\`)** → \`sptSet[${u}] = true\`. Cập nhật (relax): ${relaxed.length ? relaxed.join(', ') : 'không có cạnh nào tối ưu hơn'}.`
        });
        if (target && u === target) break;
      }
      distMap = dist;
      prevMap = prev;
    }

    return { graph: g, algo, start, target, order, mstEdges, mstWeight, distMap, prevMap, steps };
  }

  global.DSAHeapGraphEngine = {
    isHeapValid,
    simulateHeap,
    parseGraphInput,
    simulateGraph
  };
})(window);
