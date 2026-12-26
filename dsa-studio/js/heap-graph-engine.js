/* ==========================================================================
   Pure DSA Simulation Engine 4: Binary Heap & Graph Algorithms
   Supports Floyd BuildHeap O(n) (with compare -> swap & heapified progress),
   Sequential Insert O(n log n) (with pre-bubble append -> swap), Extract,
   Delete Arbitrary Value/Index, Replace, Heap Validator, and full Graph Suite
   (Edge List + Adjacency Matrix, BFS with Queued/Visited/Order, DFS Rec/Iter,
   Topo Kahn & Enter/Finish DFS, Prim with Cut Candidates, Kruskal with DSU
   Sets & Rejected Cycle Edges, Dijkstra with Relaxed Edges & Order Badges!)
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
    const isMax = type === 'max';
    const isBetter = (a, b) => (isMax ? a > b : a < b);
    const steps = [];
    const extracted = [];
    let totalSwaps = 0;
    let a = [];
    const doneSet = new Set();

    function snap(op, desc, { active = [], compare = [], swap = [], done = null, badge = '', tone = '', banner = null } = {}) {
      steps.push({
        op,
        arr: [...a],
        active: [...active],
        compare: [...compare],
        swap: [...swap],
        done: done ? [...done] : [...doneSet],
        totalSwaps,
        extracted: [...extracted],
        badge,
        tone,
        banner,
        desc
      });
    }

    function reHeapUp(idx, label) {
      let cur = idx;
      let localSwaps = 0;
      while (cur > 0) {
        const p = Math.floor((cur - 1) / 2);
        if (isBetter(a[cur], a[p])) {
          const vChild = a[cur], vPar = a[p];
          const t = a[cur]; a[cur] = a[p]; a[p] = t;
          totalSwaps++;
          localSwaps++;
          snap(label, `\`reHeapUp\`: \`${vChild} ${isMax ? '>' : '<'} cha ${vPar}\` ⇒ Đổi \`a[${cur}] ↔ a[${p}]\` → sau đổi: \`a[${p}]=${a[p]}, a[${cur}]=${a[cur]}\` (tổng hoán đổi = ${totalSwaps}).`, {
            swap: [cur, p],
            badge: `Swap ↑`,
            tone: 'warn',
            banner: { text: `⇅ ReHeapUp: ${vChild} nổi lên đổi chỗ cha ${vPar} (a[${cur}] ↔ a[${p}])`, tone: 'rose' }
          });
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
          const cmpNodes = [cur];
          if (l < n) cmpNodes.push(l);
          if (r < n) cmpNodes.push(r);
          const childDesc = (l < n ? `trái a[${l}]=${a[l]}` : '') + (r < n ? `, phải a[${r}]=${a[r]}` : '');
          snap(label, `\`reHeapDown(${cur})\`: So sánh cha \`a[${cur}]=${a[cur]}\` với ${childDesc} → chọn con ${isMax ? 'LỚN NHẤT' : 'NHỎ NHẤT'} là **\`a[${best}]=${a[best]}\`** để đổi chỗ!`, {
            compare: cmpNodes,
            active: [cur],
            badge: `So con`,
            banner: { text: `So cha a[${cur}]=${a[cur]} với ${childDesc} → đổi với a[${best}]=${a[best]}`, tone: 'amber' }
          });

          const vPar = a[cur], vChild = a[best];
          const t = a[cur]; a[cur] = a[best]; a[best] = t;
          totalSwaps++;
          localSwaps++;
          snap(label, `\`reHeapDown(${cur})\`: Hoán đổi \`a[${cur}]=${vPar}\` ↔ con \`a[${best}]=${vChild}\` → sau đổi: \`a[${cur}]=${a[cur]}, a[${best}]=${a[best]}\` (tổng hoán đổi = ${totalSwaps}).`, {
            swap: [cur, best],
            badge: `Swap ↓`,
            tone: 'warn',
            banner: { text: `⇅ ReHeapDown: đổi a[${cur}]=${vPar} ↔ a[${best}]=${vChild} (Tổng swap: ${totalSwaps})`, tone: 'rose' }
          });
          cur = best;
        } else break;
      }
      return localSwaps;
    }

    if (buildMode === 'given') {
      a = [...raw];
      const chk = isHeapValid(a, type);
      if (chk.valid) a.forEach((_, idx) => doneSet.add(idx));
      snap('INIT', `Nạp mảng ${isMax ? 'Max-Heap' : 'Min-Heap'} có sẵn (${a.length} phần tử): ${chk.valid ? '**Hợp lệ 100%!**' : `⚠ Vi phạm tại index \`${chk.badIdx}\` (${a[chk.badIdx]}) với con \`${chk.childIdx}\` (${a[chk.childIdx]})!`}`, {
        active: chk.valid ? [0] : [chk.badIdx, chk.childIdx],
        badge: chk.valid ? 'Valid Heap' : 'Invalid!',
        tone: chk.valid ? 'ok' : 'warn',
        banner: { text: chk.valid ? `${isMax ? 'Max-Heap' : 'Min-Heap'} hợp lệ (${a.length} phần tử)` : `⚠ Vi phạm Heap tại [${chk.badIdx}] vs [${chk.childIdx}]`, tone: chk.valid ? 'emerald' : 'rose' }
      });
    } else if (buildMode === 'sequential') {
      snap('INIT', `Khởi tạo ${isMax ? 'Max-Heap' : 'Min-Heap'} rỗng, sẽ chèn lần lượt ${raw.length} phần tử bằng \`reHeapUp\` ($O(n \\log n)$).`, {
        badge: 'Rỗng',
        banner: { text: `Chèn tuần tự ${raw.length} phần tử (ReHeapUp — O(n log n))`, tone: 'cyan' }
      });
      for (const v of raw) {
        a.push(v);
        const startIdx = a.length - 1;
        const p = startIdx > 0 ? Math.floor((startIdx - 1) / 2) : -1;
        const willSwap = p >= 0 && isBetter(a[startIdx], a[p]);
        if (willSwap) {
          snap(`INSERT ${v} (Đặt cuối)`, `Đặt **\`${v}\`** vào cuối mảng tại index \`[${startIdx}]\`. Vì \`${v} ${isMax ? '>' : '<'} cha a[${p}]=${a[p]}\` ⇒ bắt đầu nổi lên (\`ReHeapUp\`)!`, {
            compare: [startIdx, p],
            active: [startIdx],
            badge: `+${v} → Up`,
            banner: { text: `Chèn ${v} vào cuối [${startIdx}] → ${v} ${isMax ? '>' : '<'} cha [${p}]=${a[p]} ⇒ ReHeapUp!`, tone: 'amber' }
          });
        }
        const sw = reHeapUp(startIdx, `INSERT ${v}`);
        if (sw === 0) {
          snap(`INSERT ${v}`, `Chèn \`${v}\` vào cuối (index \`${startIdx}\`): đã thỏa mãn tính chất Heap (0 hoán đổi).`, {
            active: [startIdx],
            badge: `+ ${v}`,
            tone: 'ok',
            banner: { text: `Chèn ${v} vào [${startIdx}] — đã thỏa Heap (0 swap)`, tone: 'emerald' }
          });
        }
      }
      a.forEach((_, idx) => doneSet.add(idx));
      snap('BUILT', `Hoàn tất dựng Heap theo kiểu chèn tuần tự! Mảng: \`[${a.join(', ')}]\` (tổng **${totalSwaps}** lần đổi chỗ).`, {
        badge: 'Xong ✓',
        tone: 'ok',
        banner: { text: `✓ Hoàn tất Sequential BuildHeap (Tổng ${totalSwaps} swap)`, tone: 'emerald' }
      });
    } else {
      // Floyd BuildHeap O(n)
      a = [...raw];
      const firstLeaf = Math.floor(a.length / 2);
      for (let k = firstLeaf; k < a.length; k++) doneSet.add(k);
      snap('INIT', `Mảng ban đầu (${a.length} phần tử): \`[${a.join(', ')}]\`. Nửa sau \`[${firstLeaf}..${a.length - 1}]\` 100% là **nút LÁ** (tô xanh, bỏ qua). Bắt đầu **Floyd BuildHeap $O(n)$** chạy ngược từ \`i = ⌊${a.length}/2⌋ − 1 = ${firstLeaf - 1}\` về \`0\`!`, {
        active: firstLeaf > 0 ? [firstLeaf - 1] : [],
        badge: 'Khởi tạo',
        banner: { text: `Floyd BuildHeap O(n): bỏ qua lá [${firstLeaf}..${a.length - 1}], chạy ngược i = ${firstLeaf - 1} → 0`, tone: 'cyan' }
      });
      let stepNum = 0;
      for (let i = firstLeaf - 1; i >= 0; i--) {
        stepNum++;
        const beforeVal = a[i];
        const sw = reHeapDown(i, `HEAPIFY i=${i}`);
        doneSet.add(i);
        snap(`HEAPIFY #${stepNum} (i=${i})`, `Hoàn tất heapify #${stepNum} tại nút nội \`i = ${i}\` (giá trị ban đầu \`${beforeVal}\`, ${sw} hoán đổi) → \`[${a.join(', ')}]\`.`, {
          active: [i],
          badge: `Xong i=${i}`,
          tone: 'ok',
          banner: { text: `✓ Xong ReHeapDown(i=${i}) (${sw} swap) — cây con gốc [${i}] đã chuẩn Heap!`, tone: 'emerald' }
        });
      }
      snap('BUILT', `Hoàn tất **Floyd BuildHeap $O(n)$**! Mảng kết quả: \`[${a.join(', ')}]\`, tổng số phép hoán đổi = **${totalSwaps}**.`, {
        badge: 'Xong ✓',
        tone: 'ok',
        banner: { text: `✓ Hoàn tất Floyd BuildHeap O(n) (Tổng ${totalSwaps} swap)`, tone: 'emerald' }
      });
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
        doneSet.delete(a.length);
        if (a.length > 0) {
          a[0] = last;
          snap(`POP (${top})`, `Trích xuất gốc **\`${top}\`**, đưa phần tử cuối **\`${last}\`** lên index \`[0]\` rồi gọi \`reHeapDown(0)\`.`, {
            active: [0],
            badge: `Pop ${top}`,
            tone: 'warn',
            banner: { text: `Pop gốc ${top} → đưa phần tử cuối ${last} lên [0] rồi ReHeapDown(0)`, tone: 'amber' }
          });
          reHeapDown(0, `POP (${top})`);
          a.forEach((_, idx) => doneSet.add(idx));
          snap(`AFTER POP`, `Sau khi xóa \`${top}\`: Heap còn \`[${a.join(', ')}]\` (tổng đã lấy = ${extracted.reduce((x, y) => x + y, 0)}).`, {
            badge: 'Xong Pop ✓',
            tone: 'ok',
            banner: { text: `✓ Xong Pop(${top}): gốc mới = ${a[0]} (đã lấy: ${extracted.join(', ')})`, tone: 'emerald' }
          });
        } else {
          snap(`POP (${top})`, `Trích xuất phần tử cuối cùng \`${top}\` → Heap rỗng.`, { badge: `Pop ${top}` });
        }
      } else if (cmd === 'insert' || cmd === 'add' || cmd === 'push' || cmd === 'i') {
        const val = Number(parts[1]);
        if (Number.isNaN(val)) continue;
        a.push(val);
        const idx = a.length - 1;
        const p = idx > 0 ? Math.floor((idx - 1) / 2) : -1;
        if (p >= 0 && isBetter(a[idx], a[p])) {
          snap(`PUSH ${val} (Đặt cuối)`, `Đặt **\`${val}\`** vào cuối mảng tại \`[${idx}]\` → so với cha \`a[${p}]=${a[p]}\` ⇒ gọi \`ReHeapUp(${idx})\`!`, {
            compare: [idx, p],
            active: [idx],
            badge: `+${val} → Up`,
            banner: { text: `Push ${val} vào [${idx}] → so với cha [${p}]=${a[p]} ⇒ ReHeapUp!`, tone: 'amber' }
          });
        }
        const sw = reHeapUp(idx, `INSERT ${val}`);
        a.forEach((_, k) => doneSet.add(k));
        snap(`AFTER INSERT ${val}`, `Chèn \`${val}\` hoàn tất (${sw} lần hoán đổi) → \`[${a.join(', ')}]\`.`, {
          active: [a.indexOf(val)],
          badge: `+${val} (${sw} swap)`,
          tone: 'ok',
          banner: { text: `✓ Xong Push(${val}) (${sw} swap)`, tone: 'emerald' }
        });
      } else if (cmd === 'delval' || cmd === 'remove') {
        const val = Number(parts[1]);
        const idx = a.indexOf(val);
        if (idx === -1) continue;
        const last = a.pop();
        doneSet.delete(a.length);
        if (idx < a.length) {
          a[idx] = last;
          snap(`DELVAL ${val}`, `Xóa giá trị \`${val}\` tại index \`[${idx}]\`: thay bằng phần tử cuối \`${last}\` rồi kiểm tra cả 2 chiều \`reHeapUp\` / \`reHeapDown\`.`, {
            active: [idx],
            badge: `− ${val}`,
            tone: 'warn',
            banner: { text: `Xóa ${val} tại [${idx}] → chép cuối ${last} vào [${idx}], check Up/Down!`, tone: 'amber' }
          });
          const swUp = reHeapUp(idx, `DELVAL ${val}`);
          if (swUp === 0) reHeapDown(idx, `DELVAL ${val}`);
        }
        a.forEach((_, k) => doneSet.add(k));
        snap(`AFTER DELVAL`, `Sau khi xóa \`${val}\`: \`[${a.join(', ')}]\`.`, {
          badge: 'Xong ✓',
          tone: 'ok',
          banner: { text: `✓ Đã xóa ${val} và khôi phục Heap`, tone: 'emerald' }
        });
      } else if (cmd === 'replace') {
        const idx = parseInt(parts[1], 10);
        const val = Number(parts[2]);
        if (Number.isNaN(idx) || idx < 0 || idx >= a.length || Number.isNaN(val)) continue;
        const old = a[idx];
        a[idx] = val;
        snap(`REPLACE(${idx},${val})`, `Thay \`a[${idx}]\` từ \`${old}\` thành \`${val}\` → kiểm tra 2 chiều \`reHeapUp\` và \`reHeapDown\`.`, {
          active: [idx],
          badge: `Set [${idx}]=${val}`,
          banner: { text: `Thay a[${idx}]: ${old} → ${val}, kiểm tra ReHeapUp / ReHeapDown`, tone: 'amber' }
        });
        const swUp = reHeapUp(idx, `REPLACE`);
        if (swUp === 0) reHeapDown(idx, `REPLACE`);
        a.forEach((_, k) => doneSet.add(k));
        snap(`AFTER REPLACE`, `Sau \`replace(${idx}, ${val})\`: \`[${a.join(', ')}]\`.`, {
          badge: 'Xong ✓',
          tone: 'ok',
          banner: { text: `✓ Hoàn tất replace(${idx}, ${val})`, tone: 'emerald' }
        });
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

  function makeOrderMap(arr) {
    const m = {};
    arr.forEach((v, i) => { m[v] = i + 1; });
    return m;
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
        queuedNodes: [...q],
        visitedNodes: [],
        activeEdges: [],
        treeEdges: [],
        auxLabel: 'Queue',
        auxData: [...q],
        order: [],
        orderMap: {},
        desc: `Bắt đầu BFS từ đỉnh **\`${start}\`**: đánh dấu đã phát hiện và đưa \`${start}\` vào Queue (màu tím = đang chờ trong Queue).`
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
          queuedNodes: [...q],
          visitedNodes: [...order],
          activeEdges: added.map(v => edgeKey(u, v)),
          treeEdges: [...treeEdges],
          auxLabel: 'Queue',
          auxData: [...q],
          order: [...order],
          orderMap: makeOrderMap(order),
          tone: reachedTarget ? 'ok' : '',
          desc: reachedTarget
            ? `Lấy đỉnh đích **\`${u}\`** khỏi Queue ⇒ **Dừng BFS!** Thứ tự thăm: \`${order.join(', ')}\` (${order.length} đỉnh).`
            : `Lấy \`${u}\` ra khỏi Queue (#${order.length}). Các đỉnh kề chưa thăm thêm vào Queue theo alphabet: \`[${added.join(', ') || 'không có'}]\`. Queue = \`[${q.join(', ')}]\`.`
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
            queuedNodes: callStack.slice(0, -1),
            visitedNodes: [...order],
            activeEdges: from ? [edgeKey(from, u)] : [],
            treeEdges: [...treeEdges],
            auxLabel: 'Call Stack',
            auxData: [...callStack],
            order: [...order],
            orderMap: makeOrderMap(order),
            tone: hit ? 'ok' : '',
            desc: hit
              ? `Đạt tới đỉnh đích **\`${u}\`**! Thứ tự DFS: \`${order.join(', ')}\` (đã duyệt **${order.length}** đỉnh).`
              : `Gọi \`dfs(${u})\`: thăm **\`${u}\`** (#${order.length}). Kề của \`${u}\`: \`[${adj[u].map(x => x.to).join(', ') || '∅'}]\`. Call Stack = \`[${callStack.join(' → ')}]\`.`
          });
          if (hit) { stopNow = true; return; }
          for (const nb of adj[u]) {
            if (!visited.has(nb.to)) dfs(nb.to, u);
            if (stopNow) return;
          }
          callStack.pop();
        }
        dfs(start, null);
        if (!target) {
          for (const v of vertices) {
            if (!visited.has(v)) dfs(v, null);
          }
        }
      } else {
        const stack = [start];
        const parent = {};
        steps.push({
          badge: 'Khởi tạo',
          activeNodes: [start],
          queuedNodes: [...stack],
          visitedNodes: [],
          activeEdges: [],
          treeEdges: [],
          auxLabel: 'Stack',
          auxData: [...stack],
          order: [],
          orderMap: {},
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
            queuedNodes: stack.filter(x => !visited.has(x)),
            visitedNodes: [...order],
            activeEdges: parent[u] ? [edgeKey(parent[u], u)] : [],
            treeEdges: [...treeEdges],
            auxLabel: 'Stack',
            auxData: [...stack],
            order: [...order],
            orderMap: makeOrderMap(order),
            tone: hit ? 'ok' : '',
            desc: hit
              ? `Pop đỉnh đích **\`${u}\`** ⇒ dừng! Thứ tự: \`${order.join(', ')}\`.`
              : `Pop **\`${u}\`** (#${order.length}) từ Stack. Đẩy các kề chưa thăm theo ngược alphabet: \`[${pushed.join(', ') || '∅'}]\`.`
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
        queuedNodes: [...q],
        visitedNodes: [],
        activeEdges: [],
        treeEdges: [],
        auxLabel: 'Queue (in=0)',
        auxData: [...q],
        indeg: { ...indeg },
        order: [],
        orderMap: {},
        desc: `Tính bậc vào (in-degree): ${vertices.map(v => `\`${v}:${indeg[v]}\``).join(', ')}. Các đỉnh có \`in-degree = 0\` đưa vào Queue: \`[${q.join(', ')}]\`.`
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
          queuedNodes: [...q],
          visitedNodes: [...order],
          activeEdges: adj[u].map(nb => edgeKey(u, nb.to)),
          treeEdges: [...treeEdges],
          auxLabel: 'Queue (in=0)',
          auxData: [...q],
          indeg: { ...indeg },
          order: [...order],
          orderMap: makeOrderMap(order),
          desc: `Chọn **\`${u}\`** (#${order.length}) vào thứ tự Topo. Giảm \`in-deg\` các kề; đỉnh mới đạt \`0\`: \`[${zeroed.join(', ') || '∅'}]\`.`
        });
      }
      if (order.length < vertices.length) {
        steps.push({ badge: 'CÓ CHU TRÌNH!', activeNodes: [], visitedNodes: [...order], activeEdges: [], treeEdges: [], order: [...order], orderMap: makeOrderMap(order), tone: 'warn', desc: `⚠ Chỉ xuất được ${order.length}/${vertices.length} đỉnh ⇒ **Đồ thị có chu trình (không có thứ tự Topo)!**` });
      }
    } else if (algo === 'topo-dfs') {
      const visited = new Set();
      const post = [];
      const callStack = [];
      const treeEdges = [];
      function dfs(u, from) {
        visited.add(u);
        callStack.push(u);
        if (from) treeEdges.push(edgeKey(from, u));
        steps.push({
          badge: `Vào ${u}`,
          activeNodes: [u],
          queuedNodes: [...callStack],
          visitedNodes: [...post],
          activeEdges: from ? [edgeKey(from, u)] : [],
          treeEdges: [...treeEdges],
          auxLabel: 'Call Stack (Đang đi sâu)',
          auxData: [...callStack],
          order: [...post].reverse(),
          desc: `Đi sâu vào **\`dfs(${u})\`**${from ? ` từ \`${from}\`` : ' (bắt đầu nhánh mới)'} — tạm giữ trên Call Stack cho tới khi xử lý hết mọi kề của \`${u}\` (\`[${adj[u].map(x => x.to).join(', ') || '∅'}]\`).`
        });
        for (const nb of adj[u]) {
          if (!visited.has(nb.to)) dfs(nb.to, u);
        }
        callStack.pop();
        post.push(u);
        const rev = [...post].reverse();
        steps.push({
          badge: `Finish ${u}`,
          activeNodes: [u],
          queuedNodes: [...callStack],
          visitedNodes: [...post],
          activeEdges: from ? [edgeKey(from, u)] : [],
          treeEdges: [...treeEdges],
          auxLabel: 'Stack Topo (Đảo)',
          auxData: [...rev],
          order: rev,
          orderMap: makeOrderMap(rev),
          tone: 'ok',
          desc: `Hoàn tất mọi nhánh sau **\`${u}\`** → đẩy \`${u}\` lên ĐỈNH Stack kết quả! Thứ tự Topo hiện tại: \`${rev.join(' → ')}\`.`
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
      const getCut = () => {
        const list = [];
        for (const u of inMST) {
          for (const nb of adj[u]) {
            if (!inMST.has(nb.to)) list.push({ u, v: nb.to, w: nb.w });
          }
        }
        list.sort((a, b) => a.w - b.w || `${a.u}${a.v}`.localeCompare(`${b.u}${b.v}`));
        return list;
      };
      steps.push({
        badge: 'Khởi tạo',
        activeNodes: [start],
        visitedNodes: [start],
        activeEdges: [],
        treeEdges: [],
        order: [start],
        orderMap: makeOrderMap(order),
        cutCandidates: getCut(),
        desc: `Bắt đầu **Prim** từ đỉnh **\`${start}\`**. Tập đỉnh MST = \`{${start}}\`, tổng trọng số = 0. Xét tất cả cạnh nối từ \`{${start}}\` ra ngoài!`
      });
      while (inMST.size < vertices.length) {
        const cut = getCut();
        const bestEdge = cut[0] || null;
        if (!bestEdge) break;
        inMST.add(bestEdge.v);
        order.push(bestEdge.v);
        mstEdges.push(bestEdge);
        mstWeight += bestEdge.w;
        treeEdges.push(edgeKey(bestEdge.u, bestEdge.v));
        const cutStr = cut.slice(0, 5).map(e => `(${e.u},${e.v}:${e.w})`).join(', ');
        steps.push({
          badge: `+(${bestEdge.u},${bestEdge.v})=${bestEdge.w}`,
          activeNodes: [bestEdge.v],
          visitedNodes: [...inMST],
          activeEdges: [edgeKey(bestEdge.u, bestEdge.v)],
          treeEdges: [...treeEdges],
          order: [...order],
          orderMap: makeOrderMap(order),
          cutCandidates: getCut(),
          tone: inMST.size === vertices.length ? 'ok' : '',
          desc: `Trong các cạnh băng qua lát cắt \`[${cutStr}${cut.length > 5 ? ', …' : ''}]\`, chọn cạnh nhỏ nhất **\`(${bestEdge.u}, ${bestEdge.v}) = ${bestEdge.w}\`**! Tổng MST = **${mstWeight}** (${mstEdges.length}/${vertices.length - 1} cạnh).`
        });
      }
    } else if (algo === 'kruskal') {
      const parent = {};
      vertices.forEach(v => { parent[v] = v; });
      const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
      const getDsuGroups = () => {
        const grp = {};
        vertices.forEach(v => {
          const r = find(v);
          if (!grp[r]) grp[r] = [];
          grp[r].push(v);
        });
        return Object.values(grp).map(arr => `{${arr.join(',')}}`);
      };
      const sortedEdges = [...edges].sort((a, b) => {
        if (a.w !== b.w) return a.w - b.w;
        const sa = (Number(a.u) + Number(a.v)), sb = (Number(b.u) + Number(b.v));
        if (!Number.isNaN(sa) && !Number.isNaN(sb) && sa !== sb) return sa - sb;
        return `${a.u}${a.v}`.localeCompare(`${b.u}${b.v}`);
      });

      steps.push({
        badge: 'Sắp xếp cạnh',
        activeNodes: [],
        visitedNodes: [],
        activeEdges: [],
        rejectedEdges: [],
        treeEdges: [],
        dsuSets: getDsuGroups(),
        desc: `**Kruskal — Bước 0:** Sắp xếp toàn bộ ${sortedEdges.length} cạnh tăng dần trọng số: \`${sortedEdges.map(e => `(${e.u},${e.v}:${e.w})`).join(' → ')}\`. Ban đầu mỗi đỉnh là 1 tập DSU riêng: \`${getDsuGroups().join(' ')}\`.`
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
            rejectedEdges: [],
            treeEdges: [...treeEdges],
            dsuSets: getDsuGroups(),
            tone: 'ok',
            desc: `Lần xét ${visitNum}: Cạnh **\`(${e.u}, ${e.v}) = ${e.w}\`** có \`Find(${e.u})=${ru} ≠ Find(${e.v})=${rv}\` (khác thành phần) → **CHỌN vào MST!** Gộp DSU: \`${getDsuGroups().join(' ')}\` (Tổng = **${mstWeight}**, ${mstEdges.length}/${vertices.length - 1} cạnh).`
          });
          if (mstEdges.length === vertices.length - 1) break;
        } else {
          steps.push({
            badge: `Lần ${visitNum}: BỎ ✗`,
            activeNodes: [e.u, e.v],
            visitedNodes: [...new Set(mstEdges.flatMap(x => [x.u, x.v]))],
            activeEdges: [],
            rejectedEdges: [edgeKey(e.u, e.v)],
            treeEdges: [...treeEdges],
            dsuSets: getDsuGroups(),
            tone: 'warn',
            desc: `Lần xét ${visitNum}: Cạnh **\`(${e.u}, ${e.v}) = ${e.w}\`** có \`Find(${e.u}) == Find(${e.v}) == ${ru}\` (cùng tập DSU → **tạo chu trình!**) → **BỎ QUA** (nét đứt đỏ \`✗\`).`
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
        relaxedEdges: [],
        treeEdges: [],
        dist: { ...dist },
        prev: { ...prev },
        order: [],
        orderMap: {},
        desc: `Khởi tạo **Dijkstra** từ nguồn **\`${start}\`**: \`dist[${start}] = 0\`, mọi đỉnh khác \`= ∞\`.`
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
        const relaxedEdgeKeys = [];
        const relaxedNodes = [];
        for (const nb of adj[u]) {
          if (!spt.has(nb.to) && dist[u] + nb.w < dist[nb.to]) {
            const old = dist[nb.to];
            dist[nb.to] = dist[u] + nb.w;
            prev[nb.to] = u;
            relaxedEdgeKeys.push(edgeKey(u, nb.to));
            relaxedNodes.push(nb.to);
            relaxed.push(`\`dist[${nb.to}]\`: ${old === Infinity ? '∞' : old} → **${dist[nb.to]}** (qua \`${u}\`)`);
          }
        }
        steps.push({
          badge: `Chốt ${u} (d=${dist[u]})`,
          activeNodes: [u],
          queuedNodes: relaxedNodes,
          visitedNodes: [...spt],
          activeEdges: prev[u] ? [edgeKey(prev[u], u)] : [],
          relaxedEdges: relaxedEdgeKeys,
          treeEdges: [...treeEdges],
          dist: { ...dist },
          prev: { ...prev },
          order: [...order],
          orderMap: makeOrderMap(order),
          tone: (target && u === target) ? 'ok' : '',
          desc: `Chốt đỉnh chưa thăm có \`dist\` min: **\`${u}\` (\`dist = ${dist[u]}\`)** (#${order.length}). Relax các cạnh kề: ${relaxed.length ? relaxed.join(', ') : 'không có cạnh nào cải thiện thêm'}.`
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
