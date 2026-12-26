/* ==========================================================================
   Pure DSA Simulation Engine 2: Sorting, Searching & Hash Table
   Matches 100% of HCMUT CO2003 exact conventions (QuickSort N/2 Hoare, Shell,
   Insertion, Binary/Jump/Interpolation Search, Linear/Quadratic/Double Hash)
   with explicit pointer tags, active subarray ranges, Merge halves, Jump
   block boundaries, Interpolation substitution & Hash probe formulas!
   ========================================================================== */
(function (global) {
  'use strict';

  function parseNumbers(str) {
    if (Array.isArray(str)) return str.map(Number).filter(x => !Number.isNaN(x));
    return String(str || '').split(/[\s,;]+/).map(x => x.trim()).filter(Boolean).map(Number).filter(x => !Number.isNaN(x));
  }

  function makePtrs(pairs) {
    const out = {};
    pairs.forEach(([idx, lbl]) => {
      if (idx === undefined || idx === null || idx < 0) return;
      if (!out[idx]) out[idx] = [];
      if (!out[idx].includes(lbl)) out[idx].push(lbl);
    });
    return out;
  }

  /* ==================== 1. SORTING ENGINE ==================== */

  const SORT_META = {
    'quick-mid': { name: 'QuickSort (Pivot = a[N/2], Hoare)', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: 'Không' },
    'quick-first': { name: 'QuickSort (Pivot = a[low], Hoare)', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: 'Không' },
    'quick-last': { name: 'QuickSort (Pivot = a[high], Lomuto)', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: 'Không' },
    'shell': { name: 'Shell Sort', best: 'O(n log n)', avg: 'O(n^1.25..1.5)', worst: 'O(n²)', space: 'O(1)', stable: 'Không' },
    'insertion': { name: 'Straight Insertion Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Có (Ổn định)' },
    'selection': { name: 'Straight Selection Sort', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Không' },
    'bubble': { name: 'Bubble Sort (Cải tiến)', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Có (Ổn định)' },
    'merge': { name: 'Merge Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: 'Có (Ổn định)' },
    'heap': { name: 'Heap Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: 'Không' }
  };

  function simulateSort(algo, inputArr, opts = {}) {
    const a = parseNumbers(inputArr);
    const n = a.length;
    const steps = [];
    const passes = [];
    let comparisons = 0;
    let swaps = 0;

    function snap(desc, { compare = [], swap = [], pivot = [], sorted = [], gap = [], leftHalf = [], rightHalf = [], range = null, pointers = {}, passIdx = -1, badge = '', tone = '' } = {}) {
      steps.push({
        arr: [...a],
        compare: [...compare],
        swap: [...swap],
        pivot: [...pivot],
        sorted: [...sorted],
        gap: [...gap],
        leftHalf: [...leftHalf],
        rightHalf: [...rightHalf],
        range: range ? [...range] : null,
        pointers,
        passIdx,
        comparisons,
        swaps,
        badge,
        tone,
        desc
      });
    }

    snap(`Mảng ban đầu gồm **${n}** phần tử: \`[${a.join(', ')}]\``, { badge: 'Khởi tạo' });

    if (algo === 'selection') {
      const done = [];
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          comparisons++;
          if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          snap(`Pass ${i + 1}: Quét đoạn \`[${i}..${n - 1}]\` tìm thấy phần tử nhỏ nhất **\`a[${minIdx}] = ${a[minIdx]}\`** → chuẩn bị hoán đổi về vị trí \`[${i}]\`.`, {
            compare: [i, minIdx],
            sorted: [...done],
            range: [i, n - 1],
            pointers: makePtrs([[i, 'i'], [minIdx, 'min']]),
            badge: `Tìm min`
          });
          const t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
          swaps++;
          passes.push({ label: `Sau Pass ${i + 1}`, arr: [...a] });
          snap(`Pass ${i + 1}: Hoán đổi \`a[${i}] ↔ a[${minIdx}]\` → chốt **\`${a[i]}\`** vào đúng vị trí \`[${i}]\`.`, {
            swap: [i, minIdx],
            sorted: [...done, i],
            range: [i, n - 1],
            pointers: makePtrs([[i, 'i✓']]),
            passIdx: passes.length - 1,
            badge: `Pass ${i + 1}`
          });
        } else {
          passes.push({ label: `Sau Pass ${i + 1}`, arr: [...a] });
          snap(`Pass ${i + 1}: \`a[${i}] = ${a[i]}\` đã nhỏ nhất trong đoạn \`[${i}..${n - 1}]\` (0 hoán đổi).`, {
            sorted: [...done, i],
            range: [i, n - 1],
            pointers: makePtrs([[i, 'i=min']]),
            passIdx: passes.length - 1,
            badge: `Pass ${i + 1}`
          });
        }
        done.push(i);
      }
      snap(`Hoàn tất Selection Sort! Kết quả: \`[${a.join(', ')}]\` (So sánh = ${comparisons}, Hoán đổi = ${swaps}).`, { sorted: a.map((_, i) => i), badge: 'Xong ✓', tone: 'ok' });
    } else if (algo === 'insertion') {
      for (let i = 1; i < n; i++) {
        const key = a[i];
        snap(`Pass ${i}: Lấy **\`key = a[${i}] = ${key}\`** chuẩn bị chèn vào phần đầu đã sắp xếp \`[0..${i - 1}]\` = \`[${a.slice(0, i).join(', ')}]\`.`, {
          compare: [i],
          sorted: Array.from({ length: i }, (_, k) => k),
          pointers: makePtrs([[i, 'key']]),
          badge: `Lấy key=${key}`
        });
        let j = i - 1;
        let stepCmps = 0;
        let shifted = false;
        while (j >= 0) {
          comparisons++;
          stepCmps++;
          if (a[j] > key) {
            a[j + 1] = a[j];
            swaps++;
            shifted = true;
            j--;
          } else {
            break;
          }
        }
        a[j + 1] = key;
        passes.push({ label: `Sau Pass ${i} (chèn ${key})`, arr: [...a] });
        snap(`Pass ${i}: Chèn **\`key = ${key}\`** vào vị trí \`[${j + 1}]\` (tốn **${stepCmps}** phép so sánh${shifted ? `, dịch phải ${i - (j + 1)} phần tử` : ', không cần dịch'}).`, {
          swap: [j + 1],
          sorted: Array.from({ length: i + 1 }, (_, k) => k),
          pointers: makePtrs([[j + 1, 'key✓']]),
          passIdx: passes.length - 1,
          badge: `Pass ${i}`
        });
      }
      snap(`Hoàn tất Insertion Sort! Tổng so sánh = **${comparisons}**, tổng phép gán dịch = **${swaps}**.`, { sorted: a.map((_, i) => i), badge: 'Xong ✓', tone: 'ok' });
    } else if (algo === 'bubble') {
      const done = [];
      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
          comparisons++;
          if (a[j] > a[j + 1]) {
            const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            swaps++;
            swapped = true;
            snap(`Pass ${i + 1}: \`a[${j}]=${a[j + 1]} > a[${j + 1}]=${a[j]}\` → Hoán đổi cặp kề \`[${j}] ↔ [${j + 1}]\`.`, {
              swap: [j, j + 1],
              sorted: done,
              range: [0, n - 1 - i],
              pointers: makePtrs([[j, 'j'], [j + 1, 'j+1']]),
              badge: `Pass ${i + 1}`
            });
          }
        }
        done.push(n - 1 - i);
        passes.push({ label: `Sau Pass ${i + 1}`, arr: [...a] });
        if (!swapped) {
          snap(`Pass ${i + 1}: Không có hoán đổi nào → Mảng đã sắp xếp, dừng sớm ($O(n)$ best-case)!`, { sorted: a.map((_, k) => k), passIdx: passes.length - 1, badge: 'Dừng sớm ✓', tone: 'ok' });
          break;
        }
      }
      snap(`Hoàn tất Bubble Sort! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, i) => i), badge: 'Xong ✓', tone: 'ok' });
    } else if (algo === 'shell') {
      let gaps = parseNumbers(opts.gaps);
      if (!gaps.length) {
        for (let g = Math.floor(n / 2); g >= 1; g = Math.floor(g / 2)) gaps.push(g);
      }
      if (gaps[gaps.length - 1] !== 1) gaps.push(1);
      for (const gap of gaps) {
        if (gap <= 0 || gap >= n) continue;
        for (let start = 0; start < gap; start++) {
          const groupIdx = [];
          for (let idx = start; idx < n; idx += gap) groupIdx.push(idx);
          const beforeGrp = groupIdx.map(ix => a[ix]);
          for (let m = 1; m < groupIdx.length; m++) {
            const key = a[groupIdx[m]];
            let p = m - 1;
            while (p >= 0) {
              comparisons++;
              if (a[groupIdx[p]] > key) {
                a[groupIdx[p + 1]] = a[groupIdx[p]];
                swaps++;
                p--;
              } else break;
            }
            a[groupIdx[p + 1]] = key;
          }
          const afterGrp = groupIdx.map(ix => a[ix]);
          snap(`Step \`k = ${gap}\`, nhóm con #${start + 1} (chỉ số \`{${groupIdx.join(', ')}}\`): \`[${beforeGrp.join(', ')}]\` → Insertion Sort thành **\`[${afterGrp.join(', ')}]\`**.`, {
            gap: groupIdx,
            pointers: makePtrs(groupIdx.map(ix => [ix, `g${start}`])),
            badge: `k=${gap} · #${start + 1}`
          });
        }
        passes.push({ label: `Sau bước Shell k = ${gap}`, arr: [...a] });
        snap(`**Kết thúc bước Shell \`k = ${gap}\`:** Mảng trở thành \`(${a.join(', ')})\`.`, { passIdx: passes.length - 1, badge: `Xong k=${gap}`, tone: 'ok' });
      }
      snap(`Hoàn tất Shell Sort! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, i) => i), badge: 'Xong ✓', tone: 'ok' });
    } else if (algo === 'quick-mid') {
      let partCount = 0;
      function qsort(lo, hi) {
        if (lo >= hi) return;
        const mid = Math.floor((lo + hi + 1) / 2);
        const pivotVal = a[mid];
        let i = lo, j = hi;
        partCount++;
        const curPart = partCount;
        snap(`Partition #${curPart} đoạn \`[${lo}..${hi}]\`: Chọn phần tử giữa index \`[${mid}]\` làm **pivot = ${pivotVal}** (\`i=${lo}, j=${hi}\`).`, {
          pivot: [mid],
          range: [lo, hi],
          pointers: makePtrs([[lo, 'i'], [mid, 'piv'], [hi, 'j']]),
          badge: `Part #${curPart}`
        });
        while (i <= j) {
          while (a[i] < pivotVal) { comparisons++; i++; }
          comparisons++;
          while (a[j] > pivotVal) { comparisons++; j--; }
          comparisons++;
          if (i <= j) {
            if (i !== j) {
              const t = a[i]; a[i] = a[j]; a[j] = t;
              swaps++;
              const pPos = a.indexOf(pivotVal, lo);
              snap(`Partition #${curPart} (pivot=${pivotVal}): \`a[${i}]=${a[j]} ≥ ${pivotVal}\` & \`a[${j}]=${a[i]} ≤ ${pivotVal}\` → Hoán đổi \`[${i}] ↔ [${j}]\`.`, {
                swap: [i, j],
                pivot: pPos >= lo && pPos <= hi ? [pPos] : [],
                range: [lo, hi],
                pointers: makePtrs([[i, 'i'], [j, 'j']]),
                badge: `Swap`
              });
            }
            i++; j--;
          }
        }
        passes.push({ label: `Sau Partition #${curPart} [${lo}..${hi}] (pivot=${pivotVal})`, arr: [...a] });
        snap(`**Kết thúc Partition #${curPart}:** 2 con trỏ vượt nhau (\`j=${j} < i=${i}\`) ⇒ chia tiếp \`[${lo}..${j}]\` và \`[${i}..${hi}]\`.`, {
          range: [lo, hi],
          pointers: makePtrs([[j >= lo ? j : -1, 'j'], [i <= hi ? i : -1, 'i']]),
          passIdx: passes.length - 1,
          badge: `Xong Part #${curPart}`,
          tone: 'ok'
        });
        if (lo < j) qsort(lo, j);
        if (i < hi) qsort(i, hi);
      }
      qsort(0, n - 1);
      snap(`Hoàn tất QuickSort (Pivot = a[N/2])! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong ✓', tone: 'ok' });
    } else if (algo === 'quick-first') {
      let partCount = 0;
      const fixed = new Set();
      function qsort(lo, hi) {
        if (lo >= hi) { if (lo === hi) fixed.add(lo); return; }
        partCount++;
        const curPart = partCount;
        const pivotVal = a[lo];
        let left = lo, right = hi;
        snap(`Partition #${curPart} đoạn \`[${lo}..${hi}]\`: Chọn phần tử đầu \`a[${lo}] = ${pivotVal}\` làm pivot.`, {
          pivot: [lo],
          sorted: [...fixed],
          range: [lo, hi],
          pointers: makePtrs([[lo, 'piv/L'], [hi, 'R']]),
          badge: `Part #${curPart}`
        });
        while (left <= right) {
          while (left <= hi && a[left] <= pivotVal) { comparisons++; left++; }
          while (right >= lo && a[right] > pivotVal) { comparisons++; right--; }
          if (left < right) {
            const t = a[left]; a[left] = a[right]; a[right] = t;
            swaps++;
            snap(`Hoán đổi \`a[${left}] ↔ a[${right}]\` (trái > ${pivotVal}, phải ≤ ${pivotVal}).`, {
              swap: [left, right],
              pivot: [lo],
              sorted: [...fixed],
              range: [lo, hi],
              pointers: makePtrs([[lo, 'piv'], [left, 'L'], [right, 'R']]),
              badge: 'Swap'
            });
          }
        }
        a[lo] = a[right];
        a[right] = pivotVal;
        swaps++;
        fixed.add(right);
        passes.push({ label: `Sau Partition #${curPart} (pivot=${pivotVal} → idx ${right})`, arr: [...a] });
        snap(`Hoán đổi \`a[${lo}] ↔ a[${right}]\`: đưa pivot **\`${pivotVal}\`** về đúng vị trí cố định \`[${right}]\`!`, {
          pivot: [right],
          sorted: [...fixed],
          range: [lo, hi],
          pointers: makePtrs([[right, 'piv✓']]),
          passIdx: passes.length - 1,
          badge: `Pivot @ ${right}`,
          tone: 'ok'
        });
        qsort(lo, right - 1);
        qsort(right + 1, hi);
      }
      qsort(0, n - 1);
      snap(`Hoàn tất QuickSort (Pivot = a[low])! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong ✓', tone: 'ok' });
    } else if (algo === 'quick-last') {
      let partCount = 0;
      const fixed = new Set();
      function qsort(lo, hi) {
        if (lo >= hi) { if (lo === hi) fixed.add(lo); return; }
        partCount++;
        const curPart = partCount;
        const pivotVal = a[hi];
        let i = lo;
        snap(`Lomuto Partition #${curPart} đoạn \`[${lo}..${hi}]\`: Pivot = \`a[${hi}] = ${pivotVal}\`, biên nhỏ hơn \`i = ${lo}\`.`, {
          pivot: [hi],
          sorted: [...fixed],
          range: [lo, hi],
          pointers: makePtrs([[lo, 'i'], [hi, 'piv']]),
          badge: `Part #${curPart}`
        });
        for (let j = lo; j < hi; j++) {
          comparisons++;
          if (a[j] < pivotVal) {
            if (i !== j) {
              const t = a[i]; a[i] = a[j]; a[j] = t;
              swaps++;
              snap(`\`a[${j}] = ${a[i]} < ${pivotVal}\` → Hoán đổi \`a[${i}] ↔ a[${j}]\`, rồi tăng \`i → ${i + 1}\`.`, {
                swap: [i, j],
                pivot: [hi],
                sorted: [...fixed],
                range: [lo, hi],
                pointers: makePtrs([[i, 'i'], [j, 'j'], [hi, 'piv']]),
                badge: 'Swap'
              });
            }
            i++;
          }
        }
        const t = a[i]; a[i] = a[hi]; a[hi] = t;
        swaps++;
        fixed.add(i);
        passes.push({ label: `Sau Partition #${curPart} (pivot=${pivotVal} → idx ${i})`, arr: [...a] });
        snap(`Đặt pivot **\`${pivotVal}\`** vào ranh giới \`[${i}]\` → \`[${a.join(', ')}]\`.`, {
          pivot: [i],
          sorted: [...fixed],
          range: [lo, hi],
          pointers: makePtrs([[i, 'piv✓']]),
          passIdx: passes.length - 1,
          badge: `Pivot @ ${i}`,
          tone: 'ok'
        });
        qsort(lo, i - 1);
        qsort(i + 1, hi);
      }
      qsort(0, n - 1);
      snap(`Hoàn tất QuickSort (Lomuto)! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong ✓', tone: 'ok' });
    } else if (algo === 'merge') {
      let mCount = 0;
      function msort(lo, hi) {
        if (lo >= hi) return;
        const mid = Math.floor((lo + hi) / 2);
        msort(lo, mid);
        msort(mid + 1, hi);
        const L = a.slice(lo, mid + 1);
        const R = a.slice(mid + 1, hi + 1);
        const leftIdxs = Array.from({ length: mid - lo + 1 }, (_, x) => lo + x);
        const rightIdxs = Array.from({ length: hi - mid }, (_, x) => mid + 1 + x);
        snap(`Chuẩn bị trộn 2 nửa đã có thứ tự: Trái \`[${lo}..${mid}] = [${L.join(', ')}]\` (xanh dương) & Phải \`[${mid + 1}..${hi}] = [${R.join(', ')}]\` (tím).`, {
          leftHalf: leftIdxs,
          rightHalf: rightIdxs,
          range: [lo, hi],
          pointers: makePtrs([[lo, 'L'], [mid + 1, 'R']]),
          badge: `Chia [${lo}..${hi}]`
        });
        let i = 0, j = 0, k = lo;
        while (i < L.length && j < R.length) {
          comparisons++;
          if (L[i] <= R[j]) a[k++] = L[i++];
          else a[k++] = R[j++];
          swaps++;
        }
        while (i < L.length) { a[k++] = L[i++]; swaps++; }
        while (j < R.length) { a[k++] = R[j++]; swaps++; }
        mCount++;
        const mergedRange = Array.from({ length: hi - lo + 1 }, (_, x) => lo + x);
        passes.push({ label: `Merge #${mCount} [${lo}..${mid}] + [${mid + 1}..${hi}]`, arr: [...a] });
        snap(`Trộn xong đoạn \`[${lo}..${hi}]\`: \`[${L.join(', ')}]\` + \`[${R.join(', ')}]\` → **\`[${a.slice(lo, hi + 1).join(', ')}]\`**.`, {
          sorted: mergedRange,
          range: [lo, hi],
          passIdx: passes.length - 1,
          badge: `Merge #${mCount}`,
          tone: 'ok'
        });
      }
      msort(0, n - 1);
      snap(`Hoàn tất Merge Sort (Ổn định, O(n log n) mọi trường hợp)! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong ✓', tone: 'ok' });
    } else if (algo === 'heap') {
      function siftDown(size, i) {
        let cur = i;
        while (true) {
          let largest = cur;
          const l = 2 * cur + 1, r = 2 * cur + 2;
          if (l < size) { comparisons++; if (a[l] > a[largest]) largest = l; }
          if (r < size) { comparisons++; if (a[r] > a[largest]) largest = r; }
          if (largest !== cur) {
            const t = a[cur]; a[cur] = a[largest]; a[largest] = t;
            swaps++;
            cur = largest;
          } else break;
        }
      }
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(n, i);
      passes.push({ label: 'Sau Build Max-Heap O(n)', arr: [...a] });
      snap(`Pha 1 — Build Max-Heap ($O(n)$): gốc \`a[0] = ${a[0]}\` là lớn nhất → \`[${a.join(', ')}]\`.`, {
        pivot: [0],
        range: [0, n - 1],
        pointers: makePtrs([[0, 'MAX']]),
        passIdx: passes.length - 1,
        badge: 'Max-Heap',
        tone: 'ok'
      });
      const done = [];
      for (let end = n - 1; end > 0; end--) {
        const maxV = a[0];
        const t = a[0]; a[0] = a[end]; a[end] = t;
        swaps++;
        done.push(end);
        snap(`Pha 2: Hoán đổi gốc \`a[0]=${maxV}\` ↔ cuối Heap \`a[${end}]=${a[0]}\` (chốt \`${maxV}\` ở \`[${end}]\`), chuẩn bị \`reHeapDown(0)\` trên \`[0..${end - 1}]\`.`, {
          swap: [0, end],
          sorted: [...done],
          range: [0, end],
          pointers: makePtrs([[0, 'down'], [end, 'chốt']]),
          badge: `Swap → [${end}]`
        });
        siftDown(end, 0);
        passes.push({ label: `Extract Max → đặt tại idx ${end}`, arr: [...a] });
        snap(`Sau \`reHeapDown(0)\` trên kích thước \`${end}\`: gốc Max mới = \`${a[0]}\`, vùng đã sort = \`[${end}..${n - 1}]\`.`, {
          pivot: [0],
          sorted: [...done],
          range: [0, end - 1],
          pointers: makePtrs([[0, 'MAX']]),
          passIdx: passes.length - 1,
          badge: `Heap=${end}`,
          tone: 'ok'
        });
      }
      snap(`Hoàn tất Heap Sort! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong ✓', tone: 'ok' });
    }

    return { algo, meta: SORT_META[algo] || SORT_META['quick-mid'], initial: parseNumbers(inputArr), final: a, finalArr: a, comparisons, swaps, passes, steps };
  }

  function findPossiblePivots(inputArr) {
    const a = parseNumbers(inputArr);
    const n = a.length;
    if (!n) return [];
    const prefMax = Array(n).fill(-Infinity);
    const suffMin = Array(n).fill(Infinity);
    for (let i = 1; i < n; i++) prefMax[i] = Math.max(prefMax[i - 1], a[i - 1]);
    for (let i = n - 2; i >= 0; i--) suffMin[i] = Math.min(suffMin[i + 1], a[i + 1]);
    const pivots = [];
    for (let i = 0; i < n; i++) {
      if (a[i] >= prefMax[i] && a[i] <= suffMin[i]) pivots.push({ index: i, value: a[i] });
    }
    return pivots;
  }

  /* ==================== 2. SEARCHING ENGINE ==================== */

  function simulateSearch(algo, inputArr, targetVal, blockSize = 4) {
    const a = parseNumbers(inputArr);
    const n = a.length;
    const x = Number(targetVal);
    const steps = [];
    let comparisons = 0;
    let foundIdx = -1;

    if (algo === 'linear') {
      for (let i = 0; i < n; i++) {
        comparisons++;
        const hit = a[i] === x;
        steps.push({ lo: 0, hi: n - 1, probe: i, comparisons, hit, formula: `Kiểm tra a[${i}] = ${a[i]} ${hit ? '==' : '≠'} ${x}`, desc: `So sánh lần ${comparisons}: \`a[${i}] = ${a[i]}\` ${hit ? `== ${x} ⇒ **TÌM THẤY!**` : `≠ ${x}`}.` });
        if (hit) { foundIdx = i; break; }
      }
    } else if (algo === 'binary' || algo === 'binary-bug') {
      let lo = 0, hi = n - 1;
      const cond = () => (algo === 'binary-bug' ? lo < hi : lo <= hi);
      while (cond()) {
        const mid = Math.floor((lo + hi) / 2);
        const fml = `mid = ⌊(${lo} + ${hi}) / 2⌋ = ${mid}  →  a[${mid}] = ${a[mid]} vs target = ${x}`;
        comparisons++;
        if (a[mid] === x) {
          foundIdx = mid;
          steps.push({ lo, hi, probe: mid, comparisons, hit: true, formula: fml, desc: `\`low=${lo}, high=${hi}\` → \`mid=${mid}\`, \`a[${mid}]=${a[mid]} == ${x}\` ⇒ **TÌM THẤY!** (1 lệnh \`if\` ở vòng này).` });
          break;
        }
        comparisons++;
        if (a[mid] < x) {
          steps.push({ lo, hi, probe: mid, comparisons, hit: false, formula: fml + `  ⇒  low = ${mid + 1}`, desc: `\`low=${lo}, high=${hi}\` → \`mid=${mid}\`, \`a[${mid}]=${a[mid]} < ${x}\` (2 phép so sánh \`if\`) → dịch \`low = ${mid + 1}\`.` });
          lo = mid + 1;
        } else {
          steps.push({ lo, hi, probe: mid, comparisons, hit: false, formula: fml + `  ⇒  high = ${mid - 1}`, desc: `\`low=${lo}, high=${hi}\` → \`mid=${mid}\`, \`a[${mid}]=${a[mid]} > ${x}\` (2 phép so sánh \`if\`) → dịch \`high = ${mid - 1}\`.` });
          hi = mid - 1;
        }
      }
      if (foundIdx === -1) {
        steps.push({ lo, hi, probe: -1, comparisons, hit: false, warn: true, formula: `Dừng vòng lặp (low=${lo}, high=${hi}) → Không thấy ${x}`, desc: `Vòng lặp dừng (\`low=${lo}, high=${hi}\`): **Không tìm thấy ${x}**. Tổng số lần kiểm tra trong câu lệnh \`if\` = **${comparisons}** (số bước dò = ${steps.length}).` });
      }
    } else if (algo === 'jump') {
      const m = Math.max(1, parseInt(blockSize, 10) || Math.floor(Math.sqrt(n)) || 1);
      let prev = 0;
      let step = m;
      let blockIdx = 0;
      while (prev < n) {
        const checkIdx = Math.min(step, n) - 1;
        comparisons++;
        if (a[checkIdx] < x) {
          steps.push({ lo: prev, hi: checkIdx, probe: checkIdx, blockSize: m, comparisons, hit: false, formula: `Pha 1 (Nhảy khối m=${m}): a[${checkIdx}]=${a[checkIdx]} < ${x} → nhảy tiếp khối ${blockIdx + 1}`, desc: `Nhảy khối ${blockIdx} (\`[${prev}..${checkIdx}]\`): \`a[${checkIdx}] = ${a[checkIdx]} < ${x}\` (so sánh #${comparisons}) → nhảy tiếp sang khối ${blockIdx + 1}.` });
          prev = step;
          step += m;
          blockIdx++;
          if (prev >= n) break;
        } else {
          steps.push({ lo: prev, hi: checkIdx, probe: checkIdx, blockSize: m, comparisons, hit: false, formula: `Pha 1 DỪNG tại Khối ${blockIdx} [${prev}..${checkIdx}]: a[${checkIdx}]=${a[checkIdx]} ≥ ${x} → sang Pha 2 dò tuyến tính`, desc: `Dừng nhảy tại khối **${blockIdx}** (bắt đầu index \`${prev}\`, giá trị \`${a[prev]}\`): \`a[${checkIdx}] = ${a[checkIdx]} ≥ ${x}\` (so sánh #${comparisons}) → dò tuyến tính trong khối.` });
          break;
        }
      }
      if (prev < n) {
        const end = Math.min(step, n);
        while (prev < end) {
          comparisons++;
          if (a[prev] < x) {
            steps.push({ lo: prev, hi: end - 1, probe: prev, blockSize: m, comparisons, hit: false, formula: `Pha 2 (Dò tuyến tính khối ${blockIdx}): a[${prev}]=${a[prev]} < ${x} → prev++`, desc: `Dò tuyến tính khối ${blockIdx}: \`a[${prev}] = ${a[prev]} < ${x}\` (so sánh #${comparisons}) → tăng \`prev\`.` });
            prev++;
          } else {
            steps.push({ lo: prev, hi: end - 1, probe: prev, blockSize: m, comparisons, hit: false, formula: `Pha 2 Dừng while: a[${prev}]=${a[prev]} ≥ ${x}`, desc: `Dừng vòng \`while (a[prev] < x)\` tại \`prev = ${prev}\` vì \`a[${prev}] = ${a[prev]} ≥ ${x}\` (so sánh #${comparisons}).` });
            break;
          }
        }
        if (prev < end) {
          comparisons++;
          if (a[prev] === x) {
            foundIdx = prev;
            steps.push({ lo: prev, hi: end - 1, probe: prev, blockSize: m, comparisons, hit: true, formula: `✓ Tìm thấy a[${prev}] == ${x} sau ${comparisons} phép so sánh!`, desc: `Kiểm tra cuối \`if (a[${prev}] == ${x})\`: **ĐÚNG!** Tìm thấy tại index \`${prev}\` sau tổng cộng **${comparisons}** phép so sánh!` });
          } else {
            steps.push({ lo: prev, hi: end - 1, probe: prev, blockSize: m, comparisons, hit: false, warn: true, formula: `✗ a[${prev}]=${a[prev]} ≠ ${x} → Không tìm thấy`, desc: `Kiểm tra cuối \`if (a[${prev}] == ${x})\`: **SAI** (\`${a[prev]} ≠ ${x}\`) → Không tìm thấy (tổng ${comparisons} so sánh).` });
          }
        }
      }
    } else if (algo === 'interpolation') {
      let lo = 0, hi = n - 1;
      while (lo <= hi && x >= a[lo] && x <= a[hi]) {
        if (lo === hi) {
          comparisons++;
          const hit = a[lo] === x;
          if (hit) foundIdx = lo;
          steps.push({ lo, hi, probe: lo, comparisons, hit, formula: `lo == hi == ${lo} → a[${lo}] = ${a[lo]}`, desc: `\`lo == hi == ${lo}\`: \`a[${lo}] = ${a[lo]}\` ${hit ? '⇒ **TÌM THẤY!**' : '⇒ Không thấy.'}` });
          break;
        }
        const pos = lo + Math.floor(((x - a[lo]) * (hi - lo)) / (a[hi] - a[lo]));
        const fml = `pos = ${lo} + ⌊(${x} − ${a[lo]}) × (${hi} − ${lo}) / (${a[hi]} − ${a[lo]})⌋ = ${pos}  →  a[${pos}] = ${a[pos]}`;
        comparisons++;
        if (a[pos] === x) {
          foundIdx = pos;
          steps.push({
            lo, hi, probe: pos, comparisons, hit: true, formula: fml + ` == ${x} ✓`,
            desc: `Bước ${comparisons}: \`pos = ${lo} + ⌊(${x}−${a[lo]})×(${hi}−${lo})/(${a[hi]}−${a[lo]})⌋ = ${pos}\` → \`a[${pos}] = ${a[pos]} == ${x}\` ⇒ **TÌM THẤY sau ${comparisons} lần dò!**`
          });
          break;
        } else if (a[pos] < x) {
          steps.push({
            lo, hi, probe: pos, comparisons, hit: false, formula: fml + ` < ${x} ⇒ lo = ${pos + 1}`,
            desc: `Bước ${comparisons}: \`pos = ${lo} + ⌊(${x}−${a[lo]})×(${hi}−${lo})/(${a[hi]}−${a[lo]})⌋ = ${pos}\` → \`a[${pos}] = ${a[pos]} < ${x}\` ⇒ cập nhật \`lo = ${pos + 1}\`.`
          });
          lo = pos + 1;
        } else {
          steps.push({
            lo, hi, probe: pos, comparisons, hit: false, formula: fml + ` > ${x} ⇒ hi = ${pos - 1}`,
            desc: `Bước ${comparisons}: \`pos = ${lo} + ⌊(${x}−${a[lo]})×(${hi}−${lo})/(${a[hi]}−${a[lo]})⌋ = ${pos}\` → \`a[${pos}] = ${a[pos]} > ${x}\` ⇒ cập nhật \`hi = ${pos - 1}\`.`
          });
          hi = pos - 1;
        }
      }
    }

    return { algo, arr: a, target: x, foundIdx, comparisons, probes: steps.filter(s => s.probe >= 0).length, steps };
  }

  /* ==================== 3. HASH TABLE ENGINE ==================== */

  function rotDigitsLeft(k, d) {
    const s = String(Math.abs(Math.trunc(k)));
    if (s.length <= 1) return Number(s);
    const shift = ((d % s.length) + s.length) % s.length;
    return Number(s.slice(shift) + s.slice(0, shift));
  }

  function simulateHash(cfg) {
    const M = Math.max(2, Math.min(107, parseInt(cfg.size, 10) || 11));
    const fnType = cfg.hashFn || 'mod';
    const a = Number(cfg.a ?? 3);
    const b = Number(cfg.b ?? 1);
    const method = cfg.method || 'linear';
    const c1 = Number(cfg.c1 ?? 1);
    const c2 = Number(cfg.c2 ?? 0);
    const b0 = Number(cfg.b0 ?? 0);
    const h2Type = cfg.h2Type || '1_plus_mod';
    const R = Math.max(2, parseInt(cfg.r2 ?? cfg.c2 ?? 7, 10) || 7);
    const keys = parseNumbers(cfg.keys);
    const delKeys = parseNumbers(cfg.delKeys || '');

    function h1(k) {
      if (fnType === 'linear-ab') return (((a * k + b) % M) + M) % M;
      if (fnType === 'mult') {
        const A = cfg.multA ? Number(cfg.multA) : (Math.sqrt(5) - 1) / 2;
        const frac = (k * A) - Math.floor(k * A);
        return Math.floor(M * frac);
      }
      if (fnType === 'rot') {
        const rotVal = rotDigitsLeft(k, a || 2);
        return ((rotVal % M) + M) % M;
      }
      return ((k % M) + M) % M;
    }

    function h1Expr(k, val) {
      if (fnType === 'linear-ab') return `h₁(${k}) = (${a}×${k} + ${b}) mod ${M} = ${val}`;
      if (fnType === 'mult') return `h₁(${k}) = ⌊${M} × frac(${k}×A)⌋ = ${val}`;
      if (fnType === 'rot') return `h₁(${k}) = rot(${k}) mod ${M} = ${val}`;
      return `h₁(${k}) = ${k} mod ${M} = ${val}`;
    }

    function h2(k) {
      if (h2Type === 'raw_mod') {
        const v = ((k % R) + R) % R;
        return v === 0 ? 1 : v;
      }
      if (h2Type === 'r_minus_mod') return R - (((k % R) + R) % R);
      return 1 + (((k % R) + R) % R);
    }

    function probeIndex(k, i) {
      const base = h1(k);
      if (i === 0) return base;
      if (method === 'linear') return (((base + c1 * i) % M) + M) % M;
      if (method === 'quadratic') {
        const pIdx = b0 !== 0 ? (i - 1) : i;
        return (((base + c1 * pIdx + c2 * pIdx * pIdx + b0) % M) + M) % M;
      }
      if (method === 'double') return (((base + i * h2(k)) % M) + M) % M;
      return base;
    }

    const steps = [];
    let totalCollisions = 0;

    if (method === 'chaining') {
      const buckets = Array.from({ length: M }, () => []);
      for (const k of keys) {
        const idx = h1(k);
        const collided = buckets[idx].length > 0;
        if (collided) totalCollisions++;
        buckets[idx].push(k);
        steps.push({
          op: `INSERT ${k}`,
          key: k,
          h1Val: idx,
          placedIdx: idx,
          probes: [idx],
          collided,
          formula: `${h1Expr(k, idx)}  →  ${collided ? `⚡ Đụng độ: nối vào chuỗi [${idx}]` : `✓ Đặt vào khe [${idx}]`}`,
          buckets: buckets.map(arr => [...arr]),
          desc: `Chèn \`${k}\`: \`h(${k}) = ${idx}\`${collided ? ` — **Đụng độ!** Nối vào danh sách liên kết ở khe \`${idx}\` (độ dài = ${buckets[idx].length}).` : ` → Đặt vào khe \`${idx}\`.`}`
        });
      }
      const maxLen = Math.max(0, ...buckets.map(x => x.length));
      const singleSlots = buckets.filter(x => x.length === 1).length;
      return { M, method, fnType, totalCollisions, buckets, maxLen, singleSlots, loadFactor: keys.length / M, steps };
    }

    const table = Array(M).fill(null);
    const placements = {};
    for (const k of keys) {
      const base = h1(k);
      const probes = [];
      let placed = -1;
      for (let i = 0; i < M; i++) {
        const idx = probeIndex(k, i);
        probes.push(idx);
        if (table[idx] === null || table[idx] === 'DEL') {
          table[idx] = k;
          placed = idx;
          placements[k] = idx;
          break;
        } else {
          totalCollisions++;
        }
      }
      const collided = probes.length > 1;
      const h2Val = method === 'double' ? h2(k) : null;
      const h2Info = method === 'double' ? `, \`h₂(${k}) = ${h2Val}\`` : '';
      const chainFormula = probes.map((p, i) => `i=${i}→[${p}]${p === placed ? '✓' : '⚡'}`).join('  ');
      steps.push({
        op: `INSERT ${k}`,
        key: k,
        h1Val: base,
        placedIdx: placed,
        probes,
        collided,
        formula: `${h1Expr(k, base)}${h2Val !== null ? ` · h₂(${k}) = ${h2Val}` : ''}  |  ${chainFormula}`,
        table: [...table],
        warn: placed === -1,
        desc: placed >= 0
          ? `Chèn \`${k}\`: \`h₁(${k}) = ${base}\`${h2Info}. Chuỗi dò: \`${probes.join(' → ')}\` ${collided ? `(**${probes.length - 1} đụng độ**)` : '(không đụng độ)'} → Đặt vào ô **\`${placed}\`**.`
          : `⚠ Không tìm được ô trống cho khóa \`${k}\` sau ${M} lần dò (\`${probes.join(' → ')}\`)!`
      });
    }

    for (const dk of delKeys) {
      const base = h1(dk);
      const probes = [];
      let foundAt = -1;
      for (let i = 0; i < M; i++) {
        const idx = probeIndex(dk, i);
        probes.push(idx);
        if (table[idx] === null) break;
        if (table[idx] === dk) { foundAt = idx; break; }
      }
      if (foundAt >= 0) {
        table[foundAt] = 'DEL';
        steps.push({
          op: `DELETE ${dk}`,
          key: dk,
          h1Val: base,
          placedIdx: foundAt,
          probes,
          collided: false,
          formula: `Xóa ${dk}: ${h1Expr(dk, base)} → tìm tại [${foundAt}] → đánh dấu DEL (Tombstone)`,
          table: [...table],
          desc: `Xóa khóa \`${dk}\` tại ô **\`${foundAt}\`**: Đánh dấu **Tombstone (\`DEL\`)** (hoặc dịch/rehash các khóa phía sau trong cụm để không làm đứt mạch tìm kiếm Linear Probing!).`
        });
      }
    }

    const occupied = table.filter(x => x !== null && x !== 'DEL').length;
    return { M, method, fnType, totalCollisions, table, placements, loadFactor: occupied / M, steps };
  }

  global.DSASortSearchEngine = {
    SORT_META,
    parseNumbers,
    simulateSort,
    findPossiblePivots,
    simulateSearch,
    simulateHash
  };
})(window);
