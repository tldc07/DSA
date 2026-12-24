/* ==========================================================================
   Pure DSA Simulation Engine 1: Complexity, Recursion, Linked List, Stack & Queue
   Zero DOM dependencies — 100% testable in Node.js & usable in all 3 tabs!
   ========================================================================== */
(function (global) {
  'use strict';

  /* ==================== 1. COMPLEXITY & RECURSION ==================== */

  const RECURSION_PRESETS = {
    fibo_5: {
      name: 'HK232 GK Q13 — fibo(5) (Đếm số lời gọi = 9)',
      fn: 'fibo', n: 5, k: 2,
      code: 'int fibo(int n) {\n  if (n == 1) return 0;\n  else if (n == 2) return 1;\n  return fibo(n - 1) + fibo(n - 2);\n}'
    },
    bin_301: {
      name: 'HK232 GK Q12 — func(301) (In nhị phân 100101101)',
      fn: 'toBinary', n: 301, k: 2,
      code: 'void func(int number) {\n  if (number <= 0) return;\n  func(number / 2);\n  cout << number % 2;\n}'
    },
    fun3_3_7: {
      name: 'HK232 GK Q10 — fun3(3, 7) (Tích 3×4×5×6 = 360)',
      fn: 'fun3', n: 3, k: 7,
      code: 'long fun3(int x, int y) {\n  if (x > y) return -1;\n  else if (x == y) return 1;\n  else return x * fun3(x + 1, y);\n}'
    },
    foo_1024: {
      name: 'CK 171/193 Q16/24 — foo(1024) = 2⁵⁵',
      fn: 'fooPow2', n: 1024, k: 2,
      code: 'int foo(int i) {\n  if (i < 1) return 1;\n  else return i * foo(i / 2);\n}'
    },
    hailstone_32: {
      name: 'CK HK203 Q1 — printHailstone(5) / (32)',
      fn: 'hailstone', n: 5, k: 1,
      code: 'void printHailstone(int n) {\n  cout << n;\n  if (n == 1) return;\n  cout << " ";\n  if (n % 2 == 0) printHailstone(n / 2);\n  else printHailstone(3 * n + 1);\n}'
    },
    cmp_func_n: {
      name: 'CK HK221 Q12 — func(N) đếm số phép so sánh = 2N + 1',
      fn: 'cmpCount', n: 5, k: 1,
      code: 'int func(int x) {\n  if (x == 0) return 1;\n  if (x == 1) return func(0);\n  return func(x - 1) + x;\n}'
    },
    hanoi_4: {
      name: 'CK 181 Q10 & GK — Tháp Hà Nội T(n) = 2T(n-1) + 1 (2ⁿ − 1 bước)',
      fn: 'hanoi', n: 4, k: 1,
      code: 'void hanoi(int n, char A, char B, char C) {\n  if (n == 1) { move(A, C); return; }\n  hanoi(n - 1, A, C, B);\n  move(A, C);\n  hanoi(n - 1, B, A, C);\n}'
    }
  };

  function traceRecursion(fnType, nRaw, kRaw) {
    const n = Math.max(0, Math.min(100000, Math.floor(Number(nRaw) || 5)));
    const k = Math.max(0, Math.min(100000, Math.floor(Number(kRaw) || 2)));
    const nodes = [];
    const steps = [];
    let output = [];
    let totalCalls = 0;
    let maxDepth = 0;
    let comparisons = 0;
    let result = null;
    let complexity = '';
    let formula = '';

    function makeNode(label, parentId, depth) {
      const id = nodes.length;
      nodes.push({ id, label, parentId, depth, ret: null });
      totalCalls++;
      if (depth + 1 > maxDepth) maxDepth = depth + 1;
      return id;
    }

    const callStack = [];
    function snapCS(activeId) {
      return callStack.map((f, idx) => ({
        id: f.id,
        label: f.label,
        tag: f.pending,
        state: f.id === activeId || idx === callStack.length - 1 ? 'top' : ''
      }));
    }

    if (fnType === 'fibo') {
      const nn = Math.max(1, Math.min(8, n));
      function run(x, pid, d) {
        const id = makeNode(`fibo(${x})`, pid, d);
        const frame = { id, label: `fibo(${x})`, pending: '▶ Đang xét' };
        callStack.push(frame);
        comparisons++;
        if (x === 1) {
          nodes[id].ret = 0;
          frame.pending = '↩ trả về 0';
          steps.push({
            title: `Base Case: fibo(1) = 0`,
            badge: `Depth ${d} · RETURN 0`,
            activeNodeId: id,
            callStack: snapCS(id),
            phase: 'base',
            outputSoFar: '',
            body: `Đẩy \`fibo(1)\` lên đỉnh Call Stack → gặp điểm dừng \`x == 1\` ⇒ **trả về 0** ngay lập tức và gỡ khung khỏi Stack.`
          });
          callStack.pop();
          return 0;
        }
        comparisons++;
        if (x === 2) {
          nodes[id].ret = 1;
          frame.pending = '↩ trả về 1';
          steps.push({
            title: `Base Case: fibo(2) = 1`,
            badge: `Depth ${d} · RETURN 1`,
            activeNodeId: id,
            callStack: snapCS(id),
            phase: 'base',
            outputSoFar: '',
            body: `Đẩy \`fibo(2)\` lên đỉnh Call Stack → gặp điểm dừng \`x == 2\` ⇒ **trả về 1** ngay lập tức và gỡ khung khỏi Stack.`
          });
          callStack.pop();
          return 1;
        }
        frame.pending = `⏳ chờ fibo(${x - 1}) + fibo(${x - 2})`;
        steps.push({
          title: `Gọi fibo(${x})`,
          badge: `PUSH (D=${callStack.length})`,
          activeNodeId: id,
          callStack: snapCS(id),
          phase: 'push',
          outputSoFar: '',
          body: `Đẩy khung \`fibo(${x})\` lên Call Stack (độ sâu \`${callStack.length}\`). Tạm dừng khung này để gọi nhánh trái \`fibo(${x - 1})\` trước, xong rồi mới gọi \`fibo(${x - 2})\`.`
        });
        const v1 = run(x - 1, id, d + 1);
        frame.pending = `✓ trái=${v1}, chờ fibo(${x - 2})`;
        const v2 = run(x - 2, id, d + 1);
        const v = v1 + v2;
        nodes[id].ret = v;
        frame.pending = `↩ trả về ${v}`;
        steps.push({
          title: `Quay lui: fibo(${x}) = ${v1} + ${v2} = ${v}`,
          badge: `POP · RET ${v}`,
          activeNodeId: id,
          callStack: snapCS(id),
          phase: 'unwind',
          outputSoFar: `fibo(${x}) = ${v}`,
          body: `Cả 2 nhánh con đã trả về (\`fibo(${x - 1}) = ${v1}\`, \`fibo(${x - 2}) = ${v2}\`) ⇒ cộng tổng ra **${v}**, trả kết quả về cha và **POP** khung \`fibo(${x})\` khỏi Call Stack!`
        });
        callStack.pop();
        return v;
      }
      result = run(nn, null, 0);
      complexity = 'O(2ⁿ) thời gian, O(n) ngăn xếp';
      formula = `C(n) = C(n-1) + C(n-2) + 1 ⇒ Với n = ${nn}: tổng ${totalCalls} lời gọi, fibo(${nn}) = ${result}`;
    } else if (fnType === 'toBinary') {
      const nn = Math.max(1, Math.min(4096, n));
      function run(x, pid, d) {
        const id = makeNode(`func(${x})`, pid, d);
        const frame = { id, label: `func(${x})`, pending: x <= 0 ? '🛑 Base Case' : `⏳ giữ dư ${x % 2}` };
        callStack.push(frame);
        if (x <= 0) {
          nodes[id].ret = 'return';
          steps.push({
            title: `func(0) — Chạm đáy đệ quy!`,
            badge: `BASE CASE (D=${callStack.length})`,
            activeNodeId: id,
            callStack: snapCS(id),
            phase: 'base',
            outputSoFar: output.join(''),
            body: `\`number == 0 <= 0\` ⇒ **Dừng gọi tiếp!** Lúc này Call Stack đang xếp đủ ${callStack.length - 1} khung chờ in số dư. Bây giờ CPU bắt đầu **QUAY LUI (POP ngược từ đỉnh về đáy)** để in từ bit trọng số cao nhất!`
          });
          callStack.pop();
          return;
        }
        steps.push({
          title: `Đi xuống: Gọi func(${x})`,
          badge: `PUSH (giữ ${x % 2})`,
          activeNodeId: id,
          callStack: snapCS(id),
          phase: 'push',
          outputSoFar: output.join(''),
          body: `Đẩy \`func(${x})\` lên Call Stack. Vì lệnh \`func(${Math.floor(x / 2)})\` đứng **TRƯỚC** \`cout << ${x} % 2\`, máy **CHƯA IN** số \`${x % 2}\` mà cất giữ trên khung Stack rồi gọi tiếp \`func(${Math.floor(x / 2)})\`!`
        });
        run(Math.floor(x / 2), id, d + 1);
        output.push(String(x % 2));
        nodes[id].ret = `in ${x % 2}`;
        frame.pending = `🖨 IN ${x % 2} & POP`;
        steps.push({
          title: `Quay lui: func(${x}) in bit "${x % 2}"`,
          badge: `POP · IN ${x % 2}`,
          activeNodeId: id,
          callStack: snapCS(id),
          phase: 'unwind',
          outputSoFar: output.join(''),
          body: `Con \`func(${Math.floor(x / 2)})\` đã chạy xong ⇒ quay lại khung \`func(${x})\` chạy dòng \`cout << ${x} % 2\` → **in bit \`${x % 2}\`**! Chuỗi nhị phân hiện tại: **\`${output.join('')}\`**, sau đó POP khung khỏi Stack.`
        });
        callStack.pop();
      }
      run(nn, null, 0);
      result = output.join('');
      complexity = 'O(log₂ n) thời gian & ngăn xếp';
      formula = `func(${nn}) in biểu diễn nhị phân: ${result}`;
    } else if (fnType === 'fun3') {
      const x0 = Math.min(20, n), y0 = Math.min(25, Math.max(x0 - 1, k));
      function run(x, pid, d) {
        const id = makeNode(`fun3(${x},${y0})`, pid, d);
        const frame = { id, label: `fun3(${x},${y0})`, pending: x === y0 ? '↩ trả 1' : `⏳ chờ ×${x}` };
        callStack.push(frame);
        if (x > y0) { nodes[id].ret = -1; callStack.pop(); return -1; }
        if (x === y0) {
          nodes[id].ret = 1;
          steps.push({ title: `fun3(${x}, ${y0}) = 1`, badge: 'Base case', activeNodeId: id, callStack: snapCS(id), phase: 'base', outputSoFar: '1', body: `\`x == y\` ⇒ trả về **1** rồi quay lui nhân dồn.` });
          callStack.pop();
          return 1;
        }
        steps.push({ title: `Gọi fun3(${x}, ${y0})`, badge: `PUSH (×${x})`, activeNodeId: id, callStack: snapCS(id), phase: 'push', outputSoFar: '', body: `Đẩy \`fun3(${x}, ${y0})\` lên Stack, chờ tính \`${x} * fun3(${x + 1}, ${y0})\`.` });
        const r = x * run(x + 1, id, d + 1);
        nodes[id].ret = r;
        frame.pending = `↩ trả ${r}`;
        steps.push({ title: `Quay lui: fun3(${x}, ${y0}) = ${r}`, badge: `POP · RET ${r}`, activeNodeId: id, callStack: snapCS(id), phase: 'unwind', outputSoFar: String(r), body: `Nhân \`${x} × ${r / x} = ${r}\` rồi gỡ khung \`fun3(${x}, ${y0})\` khỏi Call Stack.` });
        callStack.pop();
        return r;
      }
      result = run(x0, null, 0);
      complexity = 'O(y − x)';
      formula = `fun3(${x0}, ${y0}) = ${result}`;
    } else if (fnType === 'fooPow2') {
      const nn = Math.max(1, Math.min(4096, n));
      let expSum = 0;
      let prodBig = 1n;
      function run(i, pid, d) {
        const id = makeNode(`foo(${i})`, pid, d);
        const frame = { id, label: `foo(${i})`, pending: i < 1 ? '↩ trả 1' : `⏳ chờ ×${i}` };
        callStack.push(frame);
        if (i < 1) {
          nodes[id].ret = '1';
          steps.push({ title: `foo(0) = 1`, badge: 'Base case', activeNodeId: id, callStack: snapCS(id), phase: 'base', outputSoFar: '1', body: `\`i < 1\` ⇒ chạm đáy ở độ sâu \`${callStack.length}\`, trả về **1**!` });
          callStack.pop();
          return 1n;
        }
        const sub = run(Math.floor(i / 2), id, d + 1);
        const val = BigInt(i) * sub;
        if ((i & (i - 1)) === 0) expSum += Math.round(Math.log2(i));
        nodes[id].ret = val <= 999999n ? val.toString() : `2^${expSum}`;
        frame.pending = `↩ ${nodes[id].ret}`;
        steps.push({ title: `Quay lui: foo(${i})`, badge: `POP · ${nodes[id].ret}`, activeNodeId: id, callStack: snapCS(id), phase: 'unwind', outputSoFar: nodes[id].ret, body: `\`${i} × foo(${Math.floor(i / 2)})\` = **${val <= 999999999n ? val.toString() : `2^${expSum} (${val.toString()})`}** — gỡ khung khỏi Call Stack.` });
        callStack.pop();
        return val;
      }
      prodBig = run(nn, null, 0);
      const isPow2 = (nn & (nn - 1)) === 0;
      const e = isPow2 ? Math.round(Math.log2(nn)) : null;
      result = isPow2 ? `2^${(e * (e + 1)) / 2} = ${prodBig.toString()}` : prodBig.toString();
      complexity = 'O(log₂ n)';
      formula = isPow2
        ? `foo(2^${e}) = 2^${e} · 2^${e - 1} · ... · 2^0 = 2^(${e}(${e}+1)/2) = 2^${(e * (e + 1)) / 2}`
        : `foo(${nn}) = ${prodBig.toString()}`;
    } else if (fnType === 'hailstone') {
      const nn = Math.max(1, Math.min(200, n));
      function run(cur, pid, d) {
        const id = makeNode(`H(${cur})`, pid, d);
        const frame = { id, label: `H(${cur})`, pending: cur === 1 ? '🖨 IN 1 & DỪNG' : `🖨 IN ${cur} → gọi tiếp` };
        callStack.push(frame);
        output.push(cur);
        if (cur === 1 || d >= 28) {
          nodes[id].ret = 'stop';
          steps.push({ title: `n = ${cur}`, badge: 'Base case', activeNodeId: id, callStack: snapCS(id), phase: 'base', outputSoFar: output.join(' '), body: `In \`${cur}\` (vì \`cout\` đứng TRƯỚC lời gọi đệ quy — Tail Recursion!) và dừng đệ quy.` });
          callStack.pop();
          return;
        }
        const nxt = cur % 2 === 0 ? cur / 2 : cur * 3 + 1;
        steps.push({ title: `n = ${cur} (${cur % 2 === 0 ? 'chẵn' : 'lẻ'})`, badge: `IN ${cur} → ${nxt}`, activeNodeId: id, callStack: snapCS(id), phase: 'push', outputSoFar: output.join(' '), body: `In ngay \`${cur}\` (chuỗi hiện tại: \`${output.join(' ')}\`), sau đó đẩy \`H(${nxt})\` lên Call Stack.` });
        run(nxt, id, d + 1);
        callStack.pop();
      }
      run(nn, null, 0);
      result = output.join(' ');
      complexity = 'Phụ thuộc dãy Collatz';
      formula = `Chuỗi Hailstone(${nn}) gồm ${output.length} số: ${result}`;
    } else if (fnType === 'cmpCount') {
      const nn = Math.max(1, Math.min(12, n));
      function run(x, pid, d) {
        const id = makeNode(`func(${x})`, pid, d);
        const frame = { id, label: `func(${x})`, pending: x === 0 ? '+1 cmp' : '+2 cmp' };
        callStack.push(frame);
        comparisons++;
        if (x === 0) {
          nodes[id].ret = 1;
          steps.push({ title: `func(0)`, badge: '+1 so sánh', activeNodeId: id, callStack: snapCS(id), phase: 'base', outputSoFar: `Tổng cmp = ${comparisons}`, body: `Kiểm tra \`x == 0\` (Đúng) ⇒ **+1** so sánh (tổng = **${comparisons}**), trả về 1.` });
          callStack.pop();
          return 1;
        }
        comparisons++;
        if (x === 1) {
          steps.push({ title: `func(1)`, badge: '+2 so sánh', activeNodeId: id, callStack: snapCS(id), phase: 'push', outputSoFar: `Tổng cmp = ${comparisons}`, body: `\`x == 0\` (Sai), \`x == 1\` (Đúng) ⇒ **+2** so sánh (tổng = ${comparisons}), gọi \`func(0)\`.` });
          const r = run(0, id, d + 1);
          nodes[id].ret = r;
          callStack.pop();
          return r;
        }
        steps.push({ title: `func(${x})`, badge: '+2 so sánh', activeNodeId: id, callStack: snapCS(id), phase: 'push', outputSoFar: `Tổng cmp = ${comparisons}`, body: `\`x == 0\` (Sai), \`x == 1\` (Sai) ⇒ **+2** so sánh (tổng = ${comparisons}), gọi \`func(${x - 1}) + ${x}\`.` });
        const r = run(x - 1, id, d + 1) + x;
        nodes[id].ret = r;
        callStack.pop();
        return r;
      }
      result = run(nn, null, 0);
      complexity = 'O(N) — Chính xác 2N + 1 phép so sánh';
      formula = `Với N = ${nn}: số phép so sánh = 2×${nn} + 1 = ${comparisons} (Giá trị trả về = ${result})`;
    } else {
      // Hanoi
      const nn = Math.max(1, Math.min(5, n));
      let moves = 0;
      function run(x, a, b, c, pid, d) {
        const id = makeNode(`H(${x},${a}→${c})`, pid, d);
        const frame = { id, label: `H(${x}, ${a}→${c})`, pending: `đĩa ${x}` };
        callStack.push(frame);
        if (x === 1) {
          moves++;
          nodes[id].ret = `${a}→${c}`;
          steps.push({ title: `Bước ${moves}: Chuyển đĩa 1`, badge: `${a} → ${c}`, activeNodeId: id, callStack: snapCS(id), phase: 'base', outputSoFar: `${moves} bước`, body: `Chạm Base Case \`n == 1\`: chuyển trực tiếp đĩa 1 từ cột **${a}** sang **${c}** (Call Stack sâu \`${callStack.length}\`).` });
          callStack.pop();
          return;
        }
        frame.pending = `① chuyển ${x - 1} đĩa ${a}→${b}`;
        run(x - 1, a, c, b, id, d + 1);
        moves++;
        frame.pending = `② chuyển đĩa ${x} ${a}→${c}`;
        steps.push({ title: `Bước ${moves}: Chuyển đĩa ${x}`, badge: `${a} → ${c}`, activeNodeId: id, callStack: snapCS(id), phase: 'unwind', outputSoFar: `${moves} bước`, body: `Chuyển đĩa lớn **${x}** từ cột **${a}** sang **${c}**, sau đó gọi nhánh phải đưa ${x - 1} đĩa từ **${b}** đè lên **${c}**.` });
        frame.pending = `③ chuyển ${x - 1} đĩa ${b}→${c}`;
        run(x - 1, b, a, c, id, d + 1);
        callStack.pop();
      }
      run(nn, 'A', 'B', 'C', null, 0);
      result = `${moves} bước (= 2^${nn} − 1)`;
      complexity = 'O(2ⁿ) thời gian, O(n) không gian Stack';
      formula = `T(n) = 2T(n-1) + 1 ⇒ T(${nn}) = 2^${nn} - 1 = ${moves} bước, độ sâu Stack = ${maxDepth}`;
    }

    return { fnType, n, k, nodes, steps, output, totalCalls, maxDepth, comparisons, result, complexity, formula };
  }

  const LOOP_PRESETS = {
    halving_nested: {
      name: 'Midterm Review Q1 — i=n; i>0; i/=2 lồng j=0..i ⇒ O(n)',
      code: 'for (int i = n; i > 0; i /= 2)\n  for (int j = 0; j < i; j++)\n    count++;',
      bigO: 'O(n)',
      evalFn: (n) => {
        let cnt = 0, rows = [];
        for (let i = n; i > 0; i = Math.floor(i / 2)) {
          cnt += i;
          rows.push({ iter: `i = ${i}`, innerCount: i, cum: cnt });
        }
        return { exact: cnt, formula: 'n + n/2 + n/4 + ... ≤ 2n ⇒ O(n)', rows };
      }
    },
    triangle_m: {
      name: 'HK232 GK Q6 — i=1..m-1, j=0..i ⇒ (m+2)(m-1)/2',
      code: 'for (int i = 1; i < m; i++)\n  for (int j = 0; j <= i; j++)\n    s += j;',
      bigO: 'O(m²)',
      evalFn: (n) => {
        let cnt = 0, rows = [];
        for (let i = 1; i < n; i++) {
          const inner = i + 1;
          cnt += inner;
          if (rows.length < 12) rows.push({ iter: `i = ${i}`, innerCount: inner, cum: cnt });
        }
        return { exact: cnt, formula: `2 + 3 + ... + m = (m + 2)(m − 1) / 2 = ${((n + 2) * (n - 1)) / 2}`, rows };
      }
    },
    ck182_shrink: {
      name: 'CK HK182 A3 — i=0..n-1, j=i..n-i-1 ⇒ O(n²)',
      code: 'for (int i = 0; i < n; i++)\n  for (int j = i; j < n - i; j++)\n    count++;',
      bigO: 'O(n²)',
      evalFn: (n) => {
        let cnt = 0, rows = [];
        for (let i = 0; i < n; i++) {
          const inner = Math.max(0, n - 2 * i);
          cnt += inner;
          if (rows.length < 12) rows.push({ iter: `i = ${i}`, innerCount: inner, cum: cnt });
        }
        return { exact: cnt, formula: `n + (n−2) + (n−4) + ... ≈ n²/4 ⇒ O(n²)`, rows };
      }
    },
    ck171_acc: {
      name: 'CK 171/193 Q7 — acc += i*2; i += 10 đến acc < 1000 (11 lần)',
      code: 'for (int i = 0, acc = 0; acc < 1000; acc += i * 2)\n  i += 10;',
      bigO: 'O(√M)',
      evalFn: (n) => {
        const limit = n >= 100 ? n : 1000;
        let cnt = 0, rows = [];
        for (let i = 0, acc = 0; acc < limit; acc += i * 2) {
          cnt++;
          i += 10;
          rows.push({ iter: `Lần ${cnt}`, innerCount: `i→${i}`, cum: `acc sau bước = ${acc + i * 2}` });
        }
        return { exact: cnt, formula: `acc = 20·(1+2+...+t) = 10·t(t+1). Khi t=10 ⇒ acc=1100 ≥ 1000 ⇒ chạy ${cnt} lần (lần đầu acc=0)!`, rows };
      }
    },
    ck221_logk: {
      name: 'CK HK221 Q41 — for(int i=0; i<n; i++) i *= k ⇒ O(log_k n)',
      code: 'for (int i = 0; i < n; i++)\n  i *= k;',
      bigO: 'O(log_k n)',
      evalFn: (n, k = 2) => {
        const kk = Math.max(2, k);
        let cnt = 0, rows = [];
        for (let i = 0; i < n && cnt < 40; i++) {
          cnt++;
          const before = i;
          i *= kk;
          rows.push({ iter: `Bước ${cnt}`, innerCount: `i=${before} → i*${kk}=${i}`, cum: `sau i++ ⇒ ${i + 1}` });
        }
        return { exact: cnt, formula: `Mỗi vòng i tăng theo cấp số nhân ×${kk} ⇒ O(log_${kk} n)`, rows };
      }
    },
    break_trap: {
      name: 'HK232 GK Q5 — Vòng lặp lồng nhưng có break ngay ⇒ O(n)',
      code: 'for (int i = 1; i <= n; i++)\n  for (int j = 1; j <= n; j++) {\n    cout << "*";\n    break;\n  }',
      bigO: 'O(n)',
      evalFn: (n) => {
        let rows = [];
        for (let i = 1; i <= Math.min(n, 10); i++) rows.push({ iter: `i = ${i}`, innerCount: 1, cum: i });
        return { exact: n, formula: `Vòng trong luôn break sau đúng 1 lần ⇒ tổng = n ⇒ O(n)`, rows };
      }
    }
  };

  function analyzeMasterTheorem(a, b, d) {
    // T(n) = a * T(n/b) + O(n^d)
    const A = Math.max(1, Number(a) || 2);
    const B = Math.max(2, Number(b) || 2);
    const D = Math.max(0, Number(d));
    const logba = Math.log(A) / Math.log(B);
    const eps = 1e-6;
    let caseNum, bigO, explanation;
    if (D < logba - eps) {
      caseNum = 1;
      const expStr = Number.isInteger(Math.round(logba * 1000) / 1000) ? String(Math.round(logba)) : `log_${B}(${A}) ≈ ${logba.toFixed(3)}`;
      bigO = `Θ(n^${expStr})`;
      explanation = `Vì $d = ${D} < \\log_{${B}} ${A} \\approx ${logba.toFixed(3)}$ (Trường hợp 1 — chi phí tập trung ở lá) ⇒ $T(n) = \\Theta(n^{\\log_{${B}} ${A}})$.`;
    } else if (Math.abs(D - logba) <= eps) {
      caseNum = 2;
      const nd = D === 0 ? '' : (D === 1 ? 'n ' : `n^${D} `);
      bigO = `Θ(${nd}log n)`;
      explanation = `Vì $d = ${D} = \\log_{${B}} ${A}$ (Trường hợp 2 — mọi tầng tốn công bằng nhau) ⇒ $T(n) = \\Theta(${D === 0 ? '' : (D === 1 ? 'n' : `n^{${D}}`)} \\log n)$.`;
    } else {
      caseNum = 3;
      bigO = D === 0 ? 'Θ(1)' : (D === 1 ? 'Θ(n)' : `Θ(n^${D})`);
      explanation = `Vì $d = ${D} > \\log_{${B}} ${A} \\approx ${logba.toFixed(3)}$ (Trường hợp 3 — chi phí tập trung ở gốc) ⇒ $T(n) = \\Theta(n^{${D}})$.`;
    }
    return { a: A, b: B, d: D, logba, caseNum, bigO, explanation };
  }

  /* ==================== 2. STACK: INFIX -> POSTFIX / PREFIX & EVAL ==================== */

  function tokenizeExpr(expr) {
    const tokens = [];
    const s = String(expr || '').trim();
    let i = 0;
    while (i < s.length) {
      if (/\s/.test(s[i])) { i++; continue; }
      if (/[0-9]/.test(s[i])) {
        let num = '';
        while (i < s.length && /[0-9.]/.test(s[i])) num += s[i++];
        tokens.push(num);
      } else if (/[a-zA-Z]/.test(s[i])) {
        // single char vars like a, b, c (treat 'x' between operands as multiply if used in HCMUT 202-DT Q12!)
        if (s[i] === 'x' && tokens.length > 0 && !['+', '-', '*', '/', '^', '(', 'x'].includes(tokens[tokens.length - 1])) {
          tokens.push('*');
          i++;
        } else {
          tokens.push(s[i++]);
        }
      } else {
        const ch = s[i++];
        tokens.push(ch === '×' ? '*' : (ch === '−' || ch === '–' ? '-' : (ch === '÷' ? '/' : ch)));
      }
    }
    return tokens;
  }

  function infixToPostfix(expr) {
    const tokens = tokenizeExpr(expr);
    const prec = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
    const rightAssoc = { '^': true };
    const stack = [];
    const output = [];
    const steps = [];
    let maxStackOps = 0;
    let maxStackTotal = 0;

    for (const tk of tokens) {
      let action = '';
      if (!prec[tk] && tk !== '(' && tk !== ')') {
        output.push(tk);
        action = `Toán hạng \`${tk}\` → đẩy thẳng ra Output.`;
      } else if (tk === '(') {
        stack.push(tk);
        action = `Gặp \`(\` → Push vào Stack.`;
      } else if (tk === ')') {
        const popped = [];
        while (stack.length && stack[stack.length - 1] !== '(') {
          const op = stack.pop();
          output.push(op);
          popped.push(op);
        }
        if (stack.length && stack[stack.length - 1] === '(') stack.pop();
        action = `Gặp \`)\` → Pop [${popped.join(', ') || 'rỗng'}] ra Output cho tới khi gặp và hủy \`(\`.`;
      } else {
        const popped = [];
        while (stack.length && stack[stack.length - 1] !== '(') {
          const top = stack[stack.length - 1];
          const shouldPop = rightAssoc[tk] ? prec[top] > prec[tk] : prec[top] >= prec[tk];
          if (shouldPop) {
            output.push(stack.pop());
            popped.push(top);
          } else break;
        }
        stack.push(tk);
        action = popped.length
          ? `Toán tử \`${tk}\`: Pop các toán tử ưu tiên ${rightAssoc[tk] ? '>' : '≥'} (${popped.join(', ')}) rồi Push \`${tk}\`.`
          : `Toán tử \`${tk}\`: Push trực tiếp vào Stack.`;
      }
      const opsInStack = stack.filter(x => !!prec[x]).length;
      if (opsInStack > maxStackOps) maxStackOps = opsInStack;
      if (stack.length > maxStackTotal) maxStackTotal = stack.length;
      steps.push({
        token: tk,
        stack: [...stack],
        output: [...output],
        opsInStack,
        action
      });
    }
    while (stack.length) {
      const op = stack.pop();
      if (op !== '(') output.push(op);
      steps.push({
        token: 'END',
        stack: [...stack],
        output: [...output],
        opsInStack: stack.filter(x => !!prec[x]).length,
        action: `Hết biểu thức → Pop \`${op}\` còn lại trong Stack ra Output.`
      });
    }
    return {
      expr,
      tokens,
      postfix: output.join(' '),
      postfixCompact: output.join(''),
      maxStackOps,
      maxStackTotal,
      steps
    };
  }

  function evaluatePrefixOrPostfix(expr, mode = 'auto') {
    const tokens = tokenizeExpr(expr);
    const isOp = (t) => ['+', '-', '*', '/', '^'].includes(t);
    let actualMode = mode;
    if (mode === 'auto') {
      actualMode = tokens.length && isOp(tokens[0]) ? 'prefix' : 'postfix';
    }
    const seq = actualMode === 'prefix' ? [...tokens].reverse() : [...tokens];
    const stack = [];
    const steps = [];

    for (const tk of seq) {
      if (!isOp(tk)) {
        const v = Number(tk);
        stack.push(v);
        steps.push({
          token: tk,
          stack: [...stack],
          action: `Đọc toán hạng \`${tk}\` → Push vào Stack.`
        });
      } else {
        if (stack.length < 2) {
          steps.push({ token: tk, stack: [...stack], action: `⚠ Thiếu toán hạng cho \`${tk}\`!`, warn: true });
          break;
        }
        let a, b;
        if (actualMode === 'prefix') {
          a = stack.pop();
          b = stack.pop();
        } else {
          b = stack.pop();
          a = stack.pop();
        }
        let res = 0;
        if (tk === '+') res = a + b;
        else if (tk === '-') res = a - b;
        else if (tk === '*') res = a * b;
        else if (tk === '/') res = b !== 0 ? a / b : NaN;
        else if (tk === '^') res = Math.pow(a, b);
        stack.push(res);
        steps.push({
          token: tk,
          stack: [...stack],
          action: `Gặp \`${tk}\`: Pop \`${a}\` và \`${b}\` → tính \`${a} ${tk} ${b} = ${res}\`, Push \`${res}\` vào Stack.`
        });
      }
    }
    return {
      expr,
      mode: actualMode,
      result: stack.length ? stack[stack.length - 1] : null,
      steps
    };
  }

  function traceBrackets(str) {
    const s = String(str || '').replace(/\s+/g, '');
    const match = { ')': '(', ']': '[', '}': '{' };
    const stack = [];
    const steps = [];
    let maxSize = 0;
    let valid = true;

    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if ('([{'.includes(ch)) {
        stack.push(ch);
        if (stack.length > maxSize) maxSize = stack.length;
        steps.push({ idx: i, ch, stack: [...stack], valid: true, action: `Vị trí ${i}: Gặp ngoặc mở \`${ch}\` → Push (kích thước Stack = **${stack.length}**).` });
      } else if (')]}'.includes(ch)) {
        if (stack.length === 0 || stack[stack.length - 1] !== match[ch]) {
          valid = false;
          steps.push({ idx: i, ch, stack: [...stack], valid: false, action: `Vị trí ${i}: Gặp \`${ch}\` nhưng đỉnh Stack là \`${stack[stack.length - 1] || 'rỗng'}\` → **KHÔNG HỢP LỆ!**` });
          break;
        }
        const popped = stack.pop();
        steps.push({ idx: i, ch, stack: [...stack], valid: true, action: `Vị trí ${i}: Gặp \`${ch}\` khớp với \`${popped}\` → Pop (kích thước Stack = ${stack.length}).` });
      }
    }
    if (valid && stack.length > 0) valid = false;
    return { input: s, valid, maxSize, steps };
  }

  /* ==================== 3. CIRCULAR QUEUE & LINKED LIST ==================== */

  function simulateCircularQueue(size, initFront, initRear, initItems, opsStr) {
    const m = Math.max(2, Math.min(20, parseInt(size, 10) || 6));
    const arr = Array(m).fill(null);
    let front = ((parseInt(initFront, 10) || 0) % m + m) % m;
    let rear = ((parseInt(initRear, 10) || 0) % m + m) % m;
    let count = 0;
    const initArr = Array.isArray(initItems) ? initItems : [];
    for (let k = 0; k < initArr.length && k < m; k++) {
      const idx = (front + k) % m;
      arr[idx] = initArr[k];
      rear = idx;
      count++;
    }
    if (initArr.length === 0) {
      // Allow empty start with custom front/rear like HK232 Q30 (front=2, rear=2)
      count = 0;
    }

    const steps = [{
      op: 'INIT',
      arr: [...arr],
      front,
      rear,
      count,
      action: `Khởi tạo mảng vòng kích thước \`m = ${m}\`: \`front = ${front}\`, \`rear = ${rear}\`, \`count = ${count}\`.`
    }];

    const rawOps = String(opsStr || '').split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
    for (const raw of rawOps) {
      const lower = raw.toLowerCase();
      if (lower.startsWith('deq') || lower === 'pop' || lower === 'del' || lower === 'd') {
        if (count === 0 && arr[front] === null) {
          front = (front + 1) % m;
          steps.push({ op: 'DEQUEUE', arr: [...arr], front, rear, count, action: `Dequeue: \`front\` tiến lên \`${front}\`.` });
        } else {
          const removed = arr[front];
          arr[front] = null;
          front = (front + 1) % m;
          count = Math.max(0, count - 1);
          steps.push({ op: `DEQUEUE (${removed})`, arr: [...arr], front, rear, count, action: `Xóa phần tử \`${removed}\` tại chỉ số cũ → \`front = ${front}\`, \`rear = ${rear}\`, còn ${count} phần tử.` });
        }
      } else {
        const valStr = raw.replace(/^(enq|enqueue|add|push|e)\s*/i, '').trim();
        const val = valStr || '?';
        if (count >= m) {
          steps.push({ op: `ENQUEUE ${val} (FULL)`, arr: [...arr], front, rear, count, warn: true, action: `⚠ Hàng đợi đã ĐẦY (${m}/${m}), không thể thêm \`${val}\`!` });
        } else {
          if (count === 0 && arr[front] === null && front === rear) {
            arr[rear] = val;
            rear = (rear + 1) % m;
            count++;
          } else {
            rear = (rear + 1) % m;
            arr[rear] = val;
            count++;
          }
          steps.push({ op: `ENQUEUE ${val}`, arr: [...arr], front, rear, count, action: `Thêm \`${val}\` vào ô \`${arr[rear] === val ? rear : (rear - 1 + m) % m}\` → \`front = ${front}\`, \`rear = ${rear}\`, \`count = ${count}\`.` });
        }
      }
    }
    return { size: m, finalArr: arr, front, rear, count, steps };
  }

  function simulateLinkedList(opsStr) {
    const list = [];
    const tokens = String(opsStr || '').split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
    const hasInitFirst = tokens.length > 0 && /^init\b/i.test(tokens[0]);
    const steps = hasInitFirst
      ? []
      : [{ op: 'INIT', list: [], hl: [], action: 'Danh sách liên kết rỗng (`head = NULL, tail = NULL`).' }];

    const DEDUP_CODE = [
      'Node* cur = head;',
      'while (cur != nullptr && cur->next != nullptr) {',
      '  if (cur->val == cur->next->val) {',
      '    Node* dup = cur->next;',
      '    cur->next = dup->next; delete dup;',
      '  } else {',
      '    cur = cur->next;',
      '  }',
      '}'
    ];
    const REVERSE_CODE = [
      'Node* prev = nullptr, *cur = head;',
      'while (cur != nullptr) {',
      '  Node* nxt = cur->next;  // ① Lưu đuôi trước!',
      '  cur->next = prev;       // ② Lật mũi tên ←',
      '  prev = cur;             // ③ Trượt prev tiến 1',
      '  cur = nxt;              // ④ Trượt cur tiến 1',
      '}',
      'head = prev;              // ⑤ Gốc mới là prev!'
    ];

    for (const tk of tokens) {
      const parts = tk.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const val = parts.slice(1).join(' ');
      if (cmd === 'init') {
        list.length = 0;
        parts.slice(1).filter(Boolean).forEach(x => list.push(x));
        steps.push({
          op: `INIT [${list.join('→')}]`,
          list: [...list],
          hl: [],
          ptrs: list.length ? { 0: ['head'], [list.length - 1]: ['tail'] } : {},
          phase: 'init',
          action: `Danh sách ban đầu gồm **${list.length}** nút: \`${list.join(' → ')} → NULL\`. Bấm **Sau ▶** để xem từng con trỏ chạy qua từng dòng code!`
        });
      } else if (cmd === 'addhead' || cmd === 'head' || cmd === 'ih') {
        list.unshift(val);
        steps.push({ op: `addHead(${val})`, list: [...list], hl: [0], ptrs: { 0: ['head', 'new'] }, action: `Chèn \`${val}\` vào ĐẦU danh sách (O(1)). Danh sách hiện có ${list.length} nút.` });
      } else if (cmd === 'addtail' || cmd === 'tail' || cmd === 'it') {
        list.push(val);
        steps.push({ op: `addTail(${val})`, list: [...list], hl: [list.length - 1], ptrs: { [list.length - 1]: ['tail', 'new'] }, action: `Chèn \`${val}\` vào CUỐI danh sách (O(1) nếu có \`tail\`).` });
      } else if (cmd === 'delhead' || cmd === 'dh') {
        const r = list.shift();
        steps.push({ op: 'delHead()', list: [...list], hl: [], action: `Xóa nút đầu \`${r ?? 'NULL'}\` (O(1)). ${list.length === 0 ? '`head = NULL; tail = NULL;`' : ''}` });
      } else if (cmd === 'deltail' || cmd === 'dt') {
        const r = list.pop();
        steps.push({ op: 'delTail()', list: [...list], hl: [], action: `Xóa nút cuối \`${r ?? 'NULL'}\` (SLL: O(n), DLL: O(1)). ${list.length === 0 ? '`head = NULL; tail = NULL;`' : ''}` });
      } else if (cmd === 'rearrange') {
        for (let i = 0; i + 1 < list.length; i += 2) {
          const tmp = list[i]; list[i] = list[i + 1]; list[i + 1] = tmp;
          steps.push({
            op: `swap(${i},${i + 1})`,
            list: [...list],
            hl: [i, i + 1],
            ptrs: { [i]: ['p'], [i + 1]: ['q'] },
            action: `Hàm \`rearrange\`: Hoán đổi giá trị cặp nút kề nhau vị trí \`${i}\` và \`${i + 1}\` (\`${list[i]}\` ↔ \`${list[i + 1]}\`).`
          });
        }
      } else if (cmd === 'dedup' || cmd === 'reducedup') {
        steps.push({
          op: 'dedup: cur = head',
          list: [...list],
          hl: list.length ? [0] : [],
          ptrs: list.length ? { 0: ['cur'] } : {},
          phase: 'dedup',
          codeLines: DEDUP_CODE,
          codeLine: 0,
          action: `Bắt đầu **` + '`reduceDuplicate()`' + `**: đặt con trỏ \`cur = head\` (${list.length ? `nút \`${list[0]}\`` : '`NULL`'}). Lưu ý: chỉ lặp khi \`cur && cur->next\`.`
        });
        let i = 0;
        while (i + 1 < list.length) {
          if (list[i] === list[i + 1]) {
            const dupVal = list[i + 1];
            steps.push({
              op: `dup = cur->next (${dupVal})`,
              list: [...list],
              hl: [i],
              deletedIdx: i + 1,
              bypassAfter: i,
              ptrs: { [i]: ['cur'], [i + 1]: ['dup ✗'] },
              phase: 'dedup',
              tone: 'warn',
              codeLines: DEDUP_CODE,
              codeLine: 3,
              action: `Phát hiện trùng: \`cur->val (${list[i]}) == cur->next->val (${dupVal})\`! Giữ tạm \`dup = cur->next\` để nối tắt trước khi \`delete\` (tránh mất đuôi danh sách!).`
            });
            list.splice(i + 1, 1);
            steps.push({
              op: `Nối tắt & delete dup(${dupVal})`,
              list: [...list],
              hl: [i],
              ptrs: { [i]: ['cur'] },
              phase: 'dedup',
              tone: 'ok',
              codeLines: DEDUP_CODE,
              codeLine: 4,
              action: `Thực hiện \`cur->next = dup->next; delete dup;\` → đã gỡ nút trùng \`${dupVal}\`. **KHÔNG dịch \`cur\`** vì nút kế mới (${i + 1 < list.length ? `\`${list[i + 1]}\`` : '`NULL`'}) vẫn có thể trùng tiếp với \`${list[i]}\`!`
            });
          } else {
            steps.push({
              op: `${list[i]} ≠ ${list[i + 1]} → cur tiến`,
              list: [...list],
              hl: [i + 1],
              ptrs: { [i + 1]: ['cur'] },
              phase: 'dedup',
              codeLines: DEDUP_CODE,
              codeLine: 6,
              action: `\`cur->val (${list[i]}) != cur->next->val (${list[i + 1]})\` → không trùng, trượt \`cur = cur->next\` sang nút **\`${list[i + 1]}\`**.`
            });
            i++;
          }
        }
        steps.push({
          op: 'Xong reduceDuplicate()',
          list: [...list],
          hl: list.length ? [list.length - 1] : [],
          ptrs: list.length ? { 0: ['head'], [list.length - 1]: ['cur'] } : {},
          phase: 'dedup',
          tone: 'ok',
          codeLines: DEDUP_CODE,
          codeLine: 8,
          action: `\`cur->next == nullptr\` → kết thúc **\`reduceDuplicate()\`**! Danh sách sau lọc trùng: **\`${list.join(' → ') || 'NULL'}\`** (${list.length} nút).`
        });
      } else if (cmd === 'reverse') {
        const n = list.length;
        if (n === 0) {
          steps.push({ op: 'reverse() rỗng', list: [], hl: [], phase: 'reverse', codeLines: REVERSE_CODE, codeLine: 0, action: 'Danh sách rỗng nên `reverse()` kết thúc ngay.' });
        } else {
          steps.push({
            op: 'rev: prev=NULL, cur=head',
            list: [...list],
            hl: [0],
            reversedEnd: -1,
            ptrs: { [-1]: ['prev'], 0: ['cur'] },
            phase: 'reverse',
            codeLines: REVERSE_CODE,
            codeLine: 0,
            action: `Bắt đầu **\`reverseList()\`**: đặt \`prev = nullptr\` (đuôi mới) và \`cur = head\` (nút \`${list[0]}\`). Mũi tên đã đảo sẽ quay sang TRÁI \`←\`!`
          });
          for (let i = 0; i < n; i++) {
            const nxtVal = i + 1 < n ? list[i + 1] : 'NULL';
            const prevVal = i - 1 >= 0 ? list[i - 1] : 'NULL';
            steps.push({
              op: `① nxt = cur->next (${nxtVal})`,
              list: [...list],
              hl: [i],
              reversedEnd: i - 1,
              ptrs: { [i - 1]: ['prev'], [i]: ['cur'], [i + 1]: ['nxt'] },
              phase: 'reverse',
              codeLines: REVERSE_CODE,
              codeLine: 2,
              action: `**Lưu đuôi trước khi bẻ dây!** \`nxt = cur->next\` giữ nút **\`${nxtVal}\`** — nếu bỏ dòng này sẽ mất sạch phần còn lại sau \`${list[i]}\`!`
            });
            steps.push({
              op: `② ${list[i]}->next = ${prevVal}`,
              list: [...list],
              hl: [i],
              reversedEnd: i,
              brokenAfter: i,
              ptrs: { [i - 1]: ['prev'], [i]: ['cur'], [i + 1]: ['nxt'] },
              phase: 'reverse',
              tone: 'warn',
              codeLines: REVERSE_CODE,
              codeLine: 3,
              action: `**Lật mũi tên!** \`cur->next = prev\` → nút **\`${list[i]}\`** quay đầu trỏ ngược \`←\` về **\`${prevVal}\`**! Liên kết cũ sang \`${nxtVal}\` đã bị cắt (\`✂\`), chỉ còn \`nxt\` giữ.`
            });
            steps.push({
              op: `③④ prev=${list[i]}, cur=${nxtVal}`,
              list: [...list],
              hl: i + 1 < n ? [i + 1] : [i],
              reversedEnd: i,
              brokenAfter: i,
              ptrs: { [i]: ['prev'], [i + 1]: ['cur'] },
              phase: 'reverse',
              codeLines: REVERSE_CODE,
              codeLine: 4,
              action: `Trượt cả cặp con trỏ sang phải 1 nhịp: \`prev = cur (${list[i]})\`, \`cur = nxt (${nxtVal})\`.`
            });
          }
          list.reverse();
          steps.push({
            op: `⑤ head = prev (${list[0]})`,
            list: [...list],
            hl: [0],
            ptrs: { 0: ['head', 'prev'], [list.length - 1]: ['tail'] },
            phase: 'reverse',
            tone: 'ok',
            codeLines: REVERSE_CODE,
            codeLine: 7,
            action: `\`cur == nullptr\` → cập nhật **\`head = prev\`** (nút \`${list[0]}\`). Hoàn tất **\`reverseList()\`** tại chỗ \`O(n)\` thời gian, \`O(1)\` bộ nhớ: **\`${list.join(' → ')} → NULL\`**!`
          });
        }
      } else if (!isNaN(Number(cmd))) {
        list.push(cmd);
        steps.push({ op: `addTail(${cmd})`, list: [...list], hl: [list.length - 1], action: `Thêm \`${cmd}\` vào cuối danh sách.` });
      }
    }
    return { finalList: list, steps };
  }

  function simulateArrayListResize(valsStr) {
    const vals = String(valsStr || '10,20,30,40,50,60').split(/[\s,;]+/).map(x => x.trim()).filter(Boolean);
    let cap = 2;
    let arr = new Array(cap).fill(null);
    let size = 0;
    let totalWrites = 0;
    let totalCopies = 0;
    const steps = [{
      op: 'Khởi tạo ArrayList',
      badge: 'cap = 2',
      arr: [...arr],
      oldArr: null,
      size: 0,
      cap: 2,
      hlIdx: -1,
      totalWrites: 0,
      totalCopies: 0,
      action: `Cấp phát 1 khối RAM liên tiếp gồm **\`capacity = 2\`** ô (địa chỉ \`0x1000..0x1004\`), hiện tại \`size = 0\`. Truy cập \`a[i]\` tốn **$O(1)$** nhờ công thức \`base + i × sizeof(int)\`.`
    }];

    for (const v of vals) {
      if (size === cap) {
        const oldCap = cap;
        const oldArr = [...arr];
        const newCap = cap * 2;
        const newArr = new Array(newCap).fill(null);
        for (let i = 0; i < size; i++) newArr[i] = oldArr[i];
        totalCopies += size;
        totalWrites += size;
        steps.push({
          op: `ensureCapacity(${newCap})!`,
          badge: `×2 COPY (${size} ô)`,
          tone: 'warn',
          arr: [...newArr],
          oldArr,
          size,
          cap: newCap,
          hlIdx: -1,
          copiedCount: size,
          totalWrites,
          totalCopies,
          action: `Mảng cũ ĐÃ ĐẦY (\`size == capacity == ${oldCap}\`) trước khi chèn \`${v}\`! Gọi \`ensureCapacity()\`: cấp phát mảng mới gấp đôi **\`capacity = ${newCap}\`**, chép tuần tự toàn bộ **${size}** phần tử cũ sang vùng RAM mới (\`+${size}\` copy = $O(n)$), rồi giải phóng \`delete[] oldArr\`!`
        });
        cap = newCap;
        arr = newArr;
      }
      arr[size] = v;
      size++;
      totalWrites++;
      const amortized = (totalWrites / size).toFixed(2);
      steps.push({
        op: `push_back(${v})`,
        badge: `O(1) · [${size - 1}]`,
        tone: 'ok',
        arr: [...arr],
        oldArr: null,
        size,
        cap,
        hlIdx: size - 1,
        totalWrites,
        totalCopies,
        action: `Ghi trực tiếp \`${v}\` vào ô trống \`arr[${size - 1}]\` trong **$O(1)$**! Hiện \`size = ${size} / cap = ${cap}\`. Tổng chi phí bình quân (Amortized) = \`${totalWrites} / ${size} = ${amortized}\` thao tác/phần tử (luôn $\\le 3 \\implies$ **Amortized $O(1)$**!).`
      });
    }
    return { finalArr: arr, size, cap, totalWrites, totalCopies, steps };
  }

  global.DSAComplexityLinearEngine = {
    RECURSION_PRESETS,
    LOOP_PRESETS,
    traceRecursion,
    analyzeMasterTheorem,
    tokenizeExpr,
    infixToPostfix,
    evaluatePrefixOrPostfix,
    traceBrackets,
    simulateCircularQueue,
    simulateLinkedList,
    simulateArrayListResize
  };
})(window);
