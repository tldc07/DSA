/* ==========================================================================
   Pure DSA Simulation Engine 2: Sorting, Searching & Hash Table
   Matches 100% of HCMUT CO2003 exact conventions (QuickSort N/2 Hoare, Shell,
   Insertion, Binary/Jump/Interpolation Search, Linear/Quadratic/Double Hash!)
   ========================================================================== */
(function (global) {
  'use strict';

  function parseNumbers(str) {
    if (Array.isArray(str)) return str.map(Number).filter(x => !Number.isNaN(x));
    return String(str || '').split(/[\s,;]+/).map(x => x.trim()).filter(Boolean).map(Number).filter(x => !Number.isNaN(x));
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

    function snap(desc, { compare = [], swap = [], pivot = [], sorted = [], gap = [], badge = '', tone = '' } = {}) {
      steps.push({
        arr: [...a],
        compare: [...compare],
        swap: [...swap],
        pivot: [...pivot],
        sorted: [...sorted],
        gap: [...gap],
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
          const t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
          swaps++;
          snap(`Pass ${i + 1}: Tìm thấy nhỏ nhất \`a[${minIdx}] = ${a[i]}\` → Hoán đổi với \`a[${i}] = ${a[minIdx]}\`.`, { swap: [i, minIdx], sorted: [...done, i], badge: `Pass ${i + 1}` });
        } else {
          snap(`Pass ${i + 1}: \`a[${i}] = ${a[i]}\` đã nhỏ nhất trong đoạn chưa sắp xếp.`, { sorted: [...done, i], badge: `Pass ${i + 1}` });
        }
        done.push(i);
        passes.push({ label: `Sau Pass ${i + 1}`, arr: [...a] });
      }
      snap(`Hoàn tất Selection Sort! Kết quả: \`[${a.join(', ')}]\` (So sánh = ${comparisons}, Hoán đổi = ${swaps}).`, { sorted: a.map((_, i) => i), badge: 'Xong', tone: 'ok' });
    } else if (algo === 'insertion') {
      for (let i = 1; i < n; i++) {
        const key = a[i];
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
        snap(`Pass ${i}: Chèn \`key = ${key}\` vào vị trí \`${j + 1}\` (tốn **${stepCmps}** phép so sánh${shifted ? ', có dịch phải' : ', không cần dịch'}).`, {
          swap: [j + 1],
          sorted: Array.from({ length: i + 1 }, (_, k) => k),
          badge: `Pass ${i}`
        });
        passes.push({ label: `Sau Pass ${i} (chèn ${key})`, arr: [...a] });
      }
      snap(`Hoàn tất Insertion Sort! Tổng so sánh = **${comparisons}**, tổng phép gán dịch = **${swaps}**.`, { sorted: a.map((_, i) => i), badge: 'Xong', tone: 'ok' });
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
            snap(`Pass ${i + 1}: \`a[${j}] > a[${j + 1}]\` → Hoán đổi \`${a[j + 1]} ↔ ${a[j]}\`.`, { swap: [j, j + 1], sorted: done, badge: `Pass ${i + 1}` });
          }
        }
        done.push(n - 1 - i);
        passes.push({ label: `Sau Pass ${i + 1}`, arr: [...a] });
        if (!swapped) {
          snap(`Pass ${i + 1}: Không có hoán đổi nào → Mảng đã sắp xếp, dừng sớm (O(n) best-case)!`, { sorted: a.map((_, k) => k), badge: 'Dừng sớm', tone: 'ok' });
          break;
        }
      }
      snap(`Hoàn tất Bubble Sort! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, i) => i), badge: 'Xong', tone: 'ok' });
    } else if (algo === 'shell') {
      let gaps = parseNumbers(opts.gaps);
      if (!gaps.length) {
        for (let g = Math.floor(n / 2); g >= 1; g = Math.floor(g / 2)) gaps.push(g);
      }
      if (gaps[gaps.length - 1] !== 1) gaps.push(1);
      for (const gap of gaps) {
        if (gap <= 0 || gap >= n) continue;
        // Group-by-group insertion sort for crystal-clear HCMUT visualization
        for (let start = 0; start < gap; start++) {
          const groupIdx = [];
          for (let idx = start; idx < n; idx += gap) groupIdx.push(idx);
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
          snap(`Step \`k = ${gap}\`, nhóm con bắt đầu tại index \`${start}\` (chỉ số \`{${groupIdx.join(', ')}}\`) → sau chèn: \`[${groupIdx.map(ix => a[ix]).join(', ')}]\`.`, {
            gap: groupIdx,
            badge: `k = ${gap}`
          });
        }
        passes.push({ label: `Sau bước Shell k = ${gap}`, arr: [...a] });
        snap(`**Kết thúc bước Shell \`k = ${gap}\`:** Mảng trở thành \`(${a.join(', ')})\`.`, { badge: `Xong k=${gap}`, tone: 'ok' });
      }
      snap(`Hoàn tất Shell Sort! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, i) => i), badge: 'Xong', tone: 'ok' });
    } else if (algo === 'quick-mid') {
      // Exact HCMUT convention (CK 171 Q13, 181 Q22, 193 Q14, 221 Q38/Q50):
      // Pivot = a[Math.floor((lo + hi + 1) / 2)] (for 0..9 -> N/2 = 5 -> a[5]=35!)
      let partCount = 0;
      function qsort(lo, hi) {
        if (lo >= hi) return;
        const mid = Math.floor((lo + hi + 1) / 2);
        const pivotVal = a[mid];
        let i = lo, j = hi;
        partCount++;
        const curPart = partCount;
        snap(`Partition #${curPart} đoạn \`[${lo}..${hi}]\`: Chọn phần tử giữa index \`${mid}\` làm **pivot = ${pivotVal}**.`, { pivot: [mid], badge: `Part #${curPart}` });
        while (i <= j) {
          while (a[i] < pivotVal) { comparisons++; i++; }
          comparisons++;
          while (a[j] > pivotVal) { comparisons++; j--; }
          comparisons++;
          if (i <= j) {
            if (i !== j) {
              const t = a[i]; a[i] = a[j]; a[j] = t;
              swaps++;
              snap(`Partition #${curPart} (pivot=${pivotVal}): Hoán đổi \`a[${i}]=${a[j]}\` ↔ \`a[${j}]=${a[i]}\` → \`[${a.join(', ')}]\`.`, { swap: [i, j], pivot: [a.indexOf(pivotVal)], badge: `Swap` });
            }
            i++; j--;
          }
        }
        passes.push({ label: `Sau Partition #${curPart} [${lo}..${hi}] (pivot=${pivotVal})`, arr: [...a] });
        snap(`**Kết thúc Partition #${curPart}:** Mảng hiện tại \`(${a.join(', ')})\`. Chia tiếp \`[${lo}..${j}]\` và \`[${i}..${hi}]\`.`, { badge: `Xong Part #${curPart}`, tone: 'ok' });
        if (lo < j) qsort(lo, j);
        if (i < hi) qsort(i, hi);
      }
      qsort(0, n - 1);
      snap(`Hoàn tất QuickSort (Pivot = a[N/2])! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong', tone: 'ok' });
    } else if (algo === 'quick-first') {
      // Exact HCMUT convention (CK 193 Q6 & HK232 GK Q33):
      // pivot_item = arr[low]; left = low, right = high; while(left<=right){ while(arr[left]<=pivot) left++; while(arr[right]>pivot) right--; if(left<right) swap; } swap(arr[low], arr[right]);
      let partCount = 0;
      const fixed = new Set();
      function qsort(lo, hi) {
        if (lo >= hi) { if (lo === hi) fixed.add(lo); return; }
        partCount++;
        const curPart = partCount;
        const pivotVal = a[lo];
        let left = lo, right = hi;
        snap(`Partition #${curPart} đoạn \`[${lo}..${hi}]\`: Chọn phần tử đầu \`a[${lo}] = ${pivotVal}\` làm pivot.`, { pivot: [lo], sorted: [...fixed], badge: `Part #${curPart}` });
        while (left <= right) {
          while (left <= hi && a[left] <= pivotVal) { comparisons++; left++; }
          while (right >= lo && a[right] > pivotVal) { comparisons++; right--; }
          if (left < right) {
            const t = a[left]; a[left] = a[right]; a[right] = t;
            swaps++;
            snap(`Hoán đổi \`a[${left}] ↔ a[${right}]\` (trái > ${pivotVal}, phải ≤ ${pivotVal}).`, { swap: [left, right], pivot: [lo], sorted: [...fixed], badge: 'Swap' });
          }
        }
        a[lo] = a[right];
        a[right] = pivotVal;
        swaps++;
        fixed.add(right);
        passes.push({ label: `Sau Partition #${curPart} (pivot=${pivotVal} → idx ${right})`, arr: [...a] });
        snap(`Đưa pivot \`${pivotVal}\` về đúng vị trí \`index = ${right}\`: \`(${a.slice(lo, right).join(', ')}) [${pivotVal}] (${a.slice(right + 1, hi + 1).join(', ')})\`.`, { pivot: [right], sorted: [...fixed], badge: `Pivot @ ${right}`, tone: 'ok' });
        qsort(lo, right - 1);
        qsort(right + 1, hi);
      }
      qsort(0, n - 1);
      snap(`Hoàn tất QuickSort (Pivot = a[low])! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong', tone: 'ok' });
    } else if (algo === 'quick-last') {
      // Lomuto partition (CK 182 E3): pivot = a[hi]
      let partCount = 0;
      const fixed = new Set();
      function qsort(lo, hi) {
        if (lo >= hi) { if (lo === hi) fixed.add(lo); return; }
        partCount++;
        const curPart = partCount;
        const pivotVal = a[hi];
        let i = lo;
        snap(`Lomuto Partition #${curPart} đoạn \`[${lo}..${hi}]\`: Pivot = \`a[${hi}] = ${pivotVal}\`.`, { pivot: [hi], sorted: [...fixed], badge: `Part #${curPart}` });
        for (let j = lo; j < hi; j++) {
          comparisons++;
          if (a[j] < pivotVal) {
            if (i !== j) {
              const t = a[i]; a[i] = a[j]; a[j] = t;
              swaps++;
              snap(`\`a[${j}] = ${a[i]} < ${pivotVal}\` → Hoán đổi \`a[${i}] ↔ a[${j}]\`.`, { swap: [i, j], pivot: [hi], sorted: [...fixed], badge: 'Swap' });
            }
            i++;
          }
        }
        const t = a[i]; a[i] = a[hi]; a[hi] = t;
        swaps++;
        fixed.add(i);
        passes.push({ label: `Sau Partition #${curPart} (pivot=${pivotVal} → idx ${i})`, arr: [...a] });
        snap(`Đặt pivot \`${pivotVal}\` vào vị trí \`${i}\` → \`[${a.join(', ')}]\`.`, { pivot: [i], sorted: [...fixed], badge: `Pivot @ ${i}`, tone: 'ok' });
        qsort(lo, i - 1);
        qsort(i + 1, hi);
      }
      qsort(0, n - 1);
      snap(`Hoàn tất QuickSort (Lomuto)! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong', tone: 'ok' });
    } else if (algo === 'merge') {
      let mCount = 0;
      function msort(lo, hi) {
        if (lo >= hi) return;
        const mid = Math.floor((lo + hi) / 2);
        msort(lo, mid);
        msort(mid + 1, hi);
        const L = a.slice(lo, mid + 1);
        const R = a.slice(mid + 1, hi + 1);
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
        snap(`Trộn đoạn \`[${L.join(', ')}]\` và \`[${R.join(', ')}]\` → \`[${a.slice(lo, hi + 1).join(', ')}]\`.`, { sorted: mergedRange, badge: `Merge #${mCount}` });
      }
      msort(0, n - 1);
      snap(`Hoàn tất Merge Sort (Ổn định, O(n log n) mọi trường hợp)! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong', tone: 'ok' });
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
      snap(`Pha 1 — Build Max-Heap (O(n)): \`[${a.join(', ')}]\`.`, { pivot: [0], badge: 'Max-Heap', tone: 'ok' });
      const done = [];
      for (let end = n - 1; end > 0; end--) {
        const t = a[0]; a[0] = a[end]; a[end] = t;
        swaps++;
        done.push(end);
        siftDown(end, 0);
        passes.push({ label: `Extract Max → đặt tại idx ${end}`, arr: [...a] });
        snap(`Đưa phần tử lớn nhất \`${a[end]}\` về cuối (idx \`${end}\`) và \`reHeapDown(0)\` trên \`${end}\` phần tử còn lại.`, { swap: [0, end], sorted: [...done], badge: `Size ${end}` });
      }
      snap(`Hoàn tất Heap Sort! Kết quả: \`[${a.join(', ')}]\`.`, { sorted: a.map((_, k) => k), badge: 'Xong', tone: 'ok' });
    }

    return { algo, meta: SORT_META[algo] || SORT_META['quick-mid'], initial: parseNumbers(inputArr), final: a, comparisons, swaps, passes, steps };
  }

  function findPossiblePivots(inputArr) {
    // CK 182 E1: Element a[i] can be a pivot iff max(a[0..i-1]) <= a[i] <= min(a[i+1..n-1])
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
        steps.push({ lo: 0, hi: n - 1, probe: i, comparisons, hit, desc: `So sánh lần ${comparisons}: \`a[${i}] = ${a[i]}\` ${hit ? `== ${x} ⇒ **TÌM THẤY!**` : `≠ ${x}`}.` });
        if (hit) { foundIdx = i; break; }
      }
    } else if (algo === 'binary' || algo === 'binary-bug') {
      let lo = 0, hi = n - 1;
      const cond = () => (algo === 'binary-bug' ? lo < hi : lo <= hi);
      while (cond()) {
        const mid = Math.floor((lo + hi) / 2);
        // Count exact if-comparisons like CK-HK221 Q5: if(a[i]==target) + else if(a[i]<target)
        comparisons++;
        if (a[mid] === x) {
          foundIdx = mid;
          steps.push({ lo, hi, probe: mid, comparisons, hit: true, desc: `\`low=${lo}, high=${hi}\` → \`mid=${mid}\`, \`a[${mid}]=${a[mid]} == ${x}\` ⇒ **TÌM THẤY!** (1 lệnh \`if\` ở vòng này).` });
          break;
        }
        comparisons++;
        if (a[mid] < x) {
          steps.push({ lo, hi, probe: mid, comparisons, hit: false, desc: `\`low=${lo}, high=${hi}\` → \`mid=${mid}\`, \`a[${mid}]=${a[mid]} < ${x}\` (2 phép so sánh \`if\`) → dịch \`low = ${mid + 1}\`.` });
          lo = mid + 1;
        } else {
          steps.push({ lo, hi, probe: mid, comparisons, hit: false, desc: `\`low=${lo}, high=${hi}\` → \`mid=${mid}\`, \`a[${mid}]=${a[mid]} > ${x}\` (2 phép so sánh \`if\`) → dịch \`high = ${mid - 1}\`.` });
          hi = mid - 1;
        }
      }
      if (foundIdx === -1) {
        steps.push({ lo, hi, probe: -1, comparisons, hit: false, warn: true, desc: `Vòng lặp dừng (\`low=${lo}, high=${hi}\`): **Không tìm thấy ${x}**. Tổng số lần kiểm tra trong câu lệnh \`if\` = **${comparisons}** (số bước dò = ${steps.length}).` });
      }
    } else if (algo === 'jump') {
      const m = Math.max(1, parseInt(blockSize, 10) || Math.floor(Math.sqrt(n)) || 1);
      let prev = 0;
      let step = m;
      let blockIdx = 0;
      // Exact HCMUT Jump Search (CK-K231 Q39 & CK-HK211 Q8):
      // while (arr[min(step, n) - 1] < x) { prev = step; step += m; }
      while (prev < n) {
        const checkIdx = Math.min(step, n) - 1;
        comparisons++;
        if (a[checkIdx] < x) {
          steps.push({ lo: prev, hi: checkIdx, probe: checkIdx, comparisons, hit: false, desc: `Nhảy khối ${blockIdx} (\`[${prev}..${checkIdx}]\`): \`a[${checkIdx}] = ${a[checkIdx]} < ${x}\` (so sánh #${comparisons}) → nhảy tiếp sang khối ${blockIdx + 1}.` });
          prev = step;
          step += m;
          blockIdx++;
          if (prev >= n) break;
        } else {
          steps.push({ lo: prev, hi: checkIdx, probe: checkIdx, comparisons, hit: false, desc: `Dừng nhảy tại khối **${blockIdx}** (bắt đầu index \`${prev}\`, giá trị \`${a[prev]}\`): \`a[${checkIdx}] = ${a[checkIdx]} ≥ ${x}\` (so sánh #${comparisons}) → dò tuyến tính trong khối.` });
          break;
        }
      }
      // Linear scan: while (arr[prev] < x) prev++; if (arr[prev] == x) return prev;
      if (prev < n) {
        const end = Math.min(step, n);
        while (prev < end) {
          comparisons++;
          if (a[prev] < x) {
            steps.push({ lo: prev, hi: end - 1, probe: prev, comparisons, hit: false, desc: `Dò tuyến tính khối ${blockIdx}: \`a[${prev}] = ${a[prev]} < ${x}\` (so sánh #${comparisons}) → tăng \`prev\`.` });
            prev++;
          } else {
            steps.push({ lo: prev, hi: end - 1, probe: prev, comparisons, hit: false, desc: `Dừng vòng \`while (a[prev] < x)\` tại \`prev = ${prev}\` vì \`a[${prev}] = ${a[prev]} ≥ ${x}\` (so sánh #${comparisons}).` });
            break;
          }
        }
        if (prev < end) {
          comparisons++;
          if (a[prev] === x) {
            foundIdx = prev;
            steps.push({ lo: prev, hi: end - 1, probe: prev, comparisons, hit: true, desc: `Kiểm tra cuối \`if (a[${prev}] == ${x})\`: **ĐÚNG!** Tìm thấy tại index \`${prev}\` sau tổng cộng **${comparisons}** phép so sánh!` });
          } else {
            steps.push({ lo: prev, hi: end - 1, probe: prev, comparisons, hit: false, warn: true, desc: `Kiểm tra cuối \`if (a[${prev}] == ${x})\`: **SAI** (\`${a[prev]} ≠ ${x}\`) → Không tìm thấy (tổng ${comparisons} so sánh).` });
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
          steps.push({ lo, hi, probe: lo, comparisons, hit, desc: `\`lo == hi == ${lo}\`: \`a[${lo}] = ${a[lo]}\` ${hit ? '⇒ **TÌM THẤY!**' : '⇒ Không thấy.'}` });
          break;
        }
        const pos = lo + Math.floor(((x - a[lo]) * (hi - lo)) / (a[hi] - a[lo]));
        comparisons++;
        if (a[pos] === x) {
          foundIdx = pos;
          steps.push({
            lo, hi, probe: pos, comparisons, hit: true,
            desc: `Bước ${comparisons}: \`pos = ${lo} + ⌊(${x}−${a[lo]})×(${hi}−${lo})/(${a[hi]}−${a[lo]})⌋ = ${pos}\` → \`a[${pos}] = ${a[pos]} == ${x}\` ⇒ **TÌM THẤY sau ${comparisons} lần dò!**`
          });
          break;
        } else if (a[pos] < x) {
          steps.push({
            lo, hi, probe: pos, comparisons, hit: false,
            desc: `Bước ${comparisons}: \`pos = ${lo} + ⌊(${x}−${a[lo]})×(${hi}−${lo})/(${a[hi]}−${a[lo]})⌋ = ${pos}\` → \`a[${pos}] = ${a[pos]} < ${x}\` ⇒ cập nhật \`lo = ${pos + 1}\`.`
          });
          lo = pos + 1;
        } else {
          steps.push({
            lo, hi, probe: pos, comparisons, hit: false,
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
    const method = cfg.method || 'linear'; // 'chaining' | 'linear' | 'quadratic' | 'double'
    const c1 = Number(cfg.c1 ?? 1);
    const c2 = Number(cfg.c2 ?? 0);
    const b0 = Number(cfg.b0 ?? 0); // extra constant when i>0 (like CK-HK221 Q2: h(k) + 2*i + 1)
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
        // When b0 != 0 (like CK-HK221 Q2: p(k, i) = h(k) + 2*i + 1 applied starting at i=0 on collision)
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
          buckets: buckets.map(arr => [...arr]),
          desc: `Chèn \`${k}\`: \`h(${k}) = ${idx}\`${collided ? ` — **Đụng độ!** Nối vào danh sách liên kết ở khe \`${idx}\` (độ dài = ${buckets[idx].length}).` : ` → Đặt vào khe \`${idx}\`.`}`
        });
      }
      const maxLen = Math.max(0, ...buckets.map(x => x.length));
      const singleSlots = buckets.filter(x => x.length === 1).length;
      return { M, method, fnType, totalCollisions, buckets, maxLen, singleSlots, loadFactor: keys.length / M, steps };
    }

    // Open Addressing
    const table = Array(M).fill(null); // null = empty, 'DEL' = tombstone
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
      const h2Info = method === 'double' ? `, \`h₂(${k}) = ${h2(k)}\`` : '';
      steps.push({
        op: `INSERT ${k}`,
        key: k,
        h1Val: base,
        placedIdx: placed,
        probes,
        collided,
        table: [...table],
        warn: placed === -1,
        desc: placed >= 0
          ? `Chèn \`${k}\`: \`h₁(${k}) = ${base}\`${h2Info}. Chuỗi dò: \`${probes.join(' → ')}\` ${collided ? `(**${probes.length - 1} đụng độ**)` : '(không đụng độ)'} → Đặt vào ô **\`${placed}\`**.`
          : `⚠ Không tìm được ô trống cho khóa \`${k}\` sau ${M} lần dò (\`${probes.join(' → ')}\`)!`
      });
    }

    // Optional deletions (e.g. CK 182 F2: delete 12 with linear probing tombstone/shift!)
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
