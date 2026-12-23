/* ==========================================================================
   DSA Visual Studio — 20 Authentic HCMUT CO2003 Coding Exercises (100 Testcases)
   Mapped 1-to-1 to all 9 Detailed Teaching Modules for interactive Run & Check!
   Supports both C++ (CO2003 offline transpiler) & JavaScript (ES6).
   Exposes window.DSACodingExercises.
   ========================================================================== */
(function (global) {
  'use strict';

  function deepEq(a, b) {
    return global.DSACodeRunner ? global.DSACodeRunner.deepEqual(a, b) : JSON.stringify(a) === JSON.stringify(b);
  }
  function fmt(v) {
    return global.DSACodeRunner ? global.DSACodeRunner.formatVal(v) : JSON.stringify(v);
  }

  const PROBLEMS = [
    /* ======================================================================
       BÀI 1: ĐỘ PHỨC TẠP & ĐỆ QUY (2 BÀI)
       ====================================================================== */
    {
      id: 'code-cx-hailstone',
      moduleId: 'complexity',
      title: 'printHailstone(n) — In dãy Hailstone bằng đệ quy',
      source: 'Đề thi Thực hành CK HK203 – Câu 1',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(steps) · Space O(steps)',
      fnName: 'printHailstone',
      prompt:
        'Cho số nguyên dương $n \\ge 1$. Dãy **Hailstone (Collatz)** bắt đầu từ $n$:\n' +
        '- Nếu $n$ chẵn: số kế tiếp là $n / 2$.\n' +
        '- Nếu $n$ lẻ (và $n > 1$): số kế tiếp là $3n + 1$.\n' +
        '- Dừng khi $n = 1$.\n\n' +
        '**Yêu cầu:** Viết hàm đệ quy `void printHailstone(int n)` dùng `cout` in toàn bộ dãy cách nhau bởi đúng **1 dấu cách** (KHÔNG dư dấu cách ở cuối dòng, không dùng vòng lặp).\n\n' +
        '- **Ví dụ 1:** `n = 5` → In ra: `5 16 8 4 2 1`\n' +
        '- **Ví dụ 2:** `n = 1` → In ra: `1`',
      hint: 'In `n` trước; nếu `n == 1` thì `return;` ngay lập tức. Ngược lại mới in `" "` rồi gọi đệ quy cho `n / 2` (chẵn) hoặc `3 * n + 1` (lẻ) — cách này tự động không bao giờ dư khoảng trắng cuối!',
      starterCpp:
        'void printHailstone(int n) {\n' +
        '  // In ra dãy Hailstone cách nhau 1 dấu cách (không dư space cuối)\n' +
        '  \n' +
        '}',
      starterJs:
        'function printHailstone(n) {\n' +
        '  // Dùng __cout(...) để in ra stdout không xuống dòng\n' +
        '  \n' +
        '}',
      solutionCpp:
        'void printHailstone(int n) {\n' +
        '  cout << n;\n' +
        '  if (n == 1) return;\n' +
        '  cout << " ";\n' +
        '  if (n % 2 == 0) printHailstone(n / 2);\n' +
        '  else            printHailstone(3 * n + 1);\n' +
        '}',
      solutionJs:
        'function printHailstone(n) {\n' +
        '  __cout(n);\n' +
        '  if (n === 1) return;\n' +
        '  __cout(" ");\n' +
        '  if (n % 2 === 0) printHailstone(Math.trunc(n / 2));\n' +
        '  else             printHailstone(3 * n + 1);\n' +
        '}',
      testCases: [
        { label: 'Ví dụ đề thi (n = 5)', inputDisplay: 'n = 5', n: 5, expected: '5 16 8 4 2 1' },
        { label: 'Base Case (n = 1)', inputDisplay: 'n = 1', n: 1, expected: '1' },
        { label: 'Lũy thừa của 2 (n = 32)', inputDisplay: 'n = 32', n: 32, expected: '32 16 8 4 2 1' },
        { label: 'Số lẻ (n = 3)', inputDisplay: 'n = 3', n: 3, expected: '3 10 5 16 8 4 2 1' },
        { label: 'Số lẻ (n = 7)', inputDisplay: 'n = 7', n: 7, expected: '7 22 11 34 17 52 26 13 40 20 10 5 16 8 4 2 1' }
      ],
      evaluateCase(fn, tc, h, getStdout) {
        fn(tc.n);
        const actual = getStdout();
        return { pass: actual === tc.expected, expectedDisplay: JSON.stringify(tc.expected), actualDisplay: JSON.stringify(actual) };
      }
    },
    {
      id: 'code-cx-binary',
      moduleId: 'complexity',
      title: 'decimalToBinary(n) — Đổi thập phân sang nhị phân bằng đệ quy',
      source: 'Lab 1 Recursion & HK232 GK Q12',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(log₂ n) · Space O(log₂ n)',
      fnName: 'decimalToBinary',
      prompt:
        'Viết hàm đệ quy `string decimalToBinary(int n)` trả về chuỗi biểu diễn nhị phân của số nguyên không âm $n \\ge 0$.\n\n' +
        '- **Ví dụ 1:** `n = 301` → `"100101101"`\n' +
        '- **Ví dụ 2:** `n = 0` → `"0"`\n' +
        '- **Ví dụ 3:** `n = 13` → `"1101"`',
      hint: 'Trường hợp cơ sở: nếu `n == 0` trả về `"0"`, nếu `n == 1` trả về `"1"`. Bước đệ quy: `decimalToBinary(n / 2) + to_string(n % 2)`!',
      starterCpp:
        'string decimalToBinary(int n) {\n' +
        '  // Viết hàm đệ quy trả về chuỗi nhị phân của n (n >= 0)\n' +
        '  return "";\n' +
        '}',
      starterJs:
        'function decimalToBinary(n) {\n' +
        '  return "";\n' +
        '}',
      solutionCpp:
        'string decimalToBinary(int n) {\n' +
        '  if (n == 0) return "0";\n' +
        '  if (n == 1) return "1";\n' +
        '  return decimalToBinary(n / 2) + to_string(n % 2);\n' +
        '}',
      solutionJs:
        'function decimalToBinary(n) {\n' +
        '  if (n === 0) return "0";\n' +
        '  if (n === 1) return "1";\n' +
        '  return decimalToBinary(Math.trunc(n / 2)) + String(n % 2);\n' +
        '}',
      testCases: [
        { label: 'Đề HK232 GK Q12 (301)', inputDisplay: 'n = 301', n: 301, expected: '100101101' },
        { label: 'Biên n = 0', inputDisplay: 'n = 0', n: 0, expected: '0' },
        { label: 'Biên n = 1', inputDisplay: 'n = 1', n: 1, expected: '1' },
        { label: 'Số 13', inputDisplay: 'n = 13', n: 13, expected: '1101' },
        { label: 'Lũy thừa 2 (1024)', inputDisplay: 'n = 1024', n: 1024, expected: '10000000000' }
      ],
      evaluateCase(fn, tc) {
        const act = String(fn(tc.n));
        return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
      }
    },

    /* ======================================================================
       BÀI 2: LINKED LIST, STACK & QUEUE (3 BÀI)
       ====================================================================== */
    {
      id: 'code-lin-dedup',
      moduleId: 'linear',
      title: 'reduceDuplicate(head) — Xóa phần tử trùng liên tiếp trên SLL',
      source: 'Đề thi Thực hành CK HK203 – Câu 2',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(n) · Space O(1)',
      fnName: 'reduceDuplicate',
      prompt:
        'Cho danh sách liên kết đơn với định nghĩa sẵn:\n' +
        '```cpp\nstruct LLNode { int val; LLNode* next; };\n```\n' +
        'Viết hàm `LLNode* reduceDuplicate(LLNode* head)` xóa bỏ mọi nút có giá trị **trùng lặp liên tiếp** và trả về `head`.\n\n' +
        '- **Ví dụ:** `1 → 2 → 2 → 2 → 3 → 4 → 4 → 5 → 2` ⇒ `1 → 2 → 3 → 4 → 5 → 2` *(số `2` ở cuối KHÔNG đứng cạnh số `2` trước nên được giữ lại!)*',
      hint: 'Dùng con trỏ `cur = head`. Khi `cur->val == cur->next->val`, nối `cur->next = cur->next->next` và **đứng yên tại `cur`** (không dịch `cur = cur->next` ở nhánh `if`) để bắt trọn 3–4 số giống nhau liên tiếp!',
      starterCpp:
        'LLNode* reduceDuplicate(LLNode* head) {\n' +
        '  // Xóa các phần tử trùng lặp liền kề và trả về head\n' +
        '  return head;\n' +
        '}',
      starterJs:
        'function reduceDuplicate(head) {\n' +
        '  return head;\n' +
        '}',
      solutionCpp:
        'LLNode* reduceDuplicate(LLNode* head) {\n' +
        '  LLNode* cur = head;\n' +
        '  while (cur != nullptr && cur->next != nullptr) {\n' +
        '    if (cur->val == cur->next->val) {\n' +
        '      LLNode* tmp = cur->next;\n' +
        '      cur->next = tmp->next;\n' +
        '      delete tmp;\n' +
        '    } else {\n' +
        '      cur = cur->next;\n' +
        '    }\n' +
        '  }\n' +
        '  return head;\n' +
        '}',
      solutionJs:
        'function reduceDuplicate(head) {\n' +
        '  let cur = head;\n' +
        '  while (cur && cur.next) {\n' +
        '    if (cur.val === cur.next.val) cur.next = cur.next.next;\n' +
        '    else cur = cur.next;\n' +
        '  }\n' +
        '  return head;\n' +
        '}',
      testCases: [
        { label: 'Ví dụ đề HK203', inputDisplay: '[1,2,2,2,3,4,4,5,2]', arr: [1,2,2,2,3,4,4,5,2], expected: [1,2,3,4,5,2] },
        { label: 'Tất cả giống nhau', inputDisplay: '[7,7,7,7]', arr: [7,7,7,7], expected: [7] },
        { label: 'Không có phần tử trùng', inputDisplay: '[1,2,3,4]', arr: [1,2,3,4], expected: [1,2,3,4] },
        { label: 'Danh sách 1 phần tử', inputDisplay: '[42]', arr: [42], expected: [42] },
        { label: 'Danh sách rỗng', inputDisplay: '[]', arr: [], expected: [] }
      ],
      evaluateCase(fn, tc, h) {
        const resHead = fn(h.buildLinkedList(tc.arr));
        const act = h.serializeLinkedList(resHead);
        return { pass: deepEq(act, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
      }
    },
    {
      id: 'code-lin-reverse',
      moduleId: 'linear',
      title: 'reverseLinkedList(head) — Đảo ngược Singly Linked List tại chỗ',
      source: 'Lab 1 Singly Linked List (HK211 & HK241)',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(n) · Space O(1)',
      fnName: 'reverseLinkedList',
      prompt:
        'Cho danh sách liên kết đơn `LLNode* head` (`struct LLNode { int val; LLNode* next; };`).\n' +
        'Viết hàm `LLNode* reverseLinkedList(LLNode* head)` đảo ngược toàn bộ danh sách **tại chỗ** ($O(n)$ thời gian, $O(1)$ bộ nhớ phụ) và trả về `head` mới.\n\n' +
        '- **Ví dụ:** `10 → 20 → 30 → 40` ⇒ `40 → 30 → 20 → 10`',
      hint: 'Dùng 3 con trỏ `prev = nullptr`, `cur = head`, `nxt = cur->next`. Lưu `nxt` TRƯỚC khi bẻ `cur->next = prev`, rồi tịnh tiến `prev = cur; cur = nxt;`. Cuối cùng trả về `prev`!',
      starterCpp:
        'LLNode* reverseLinkedList(LLNode* head) {\n' +
        '  // Đảo ngược danh sách tại chỗ bằng 3 con trỏ\n' +
        '  return head;\n' +
        '}',
      starterJs:
        'function reverseLinkedList(head) {\n' +
        '  return head;\n' +
        '}',
      solutionCpp:
        'LLNode* reverseLinkedList(LLNode* head) {\n' +
        '  LLNode *prev = nullptr, *cur = head;\n' +
        '  while (cur != nullptr) {\n' +
        '    LLNode* nxt = cur->next;\n' +
        '    cur->next = prev;\n' +
        '    prev = cur;\n' +
        '    cur = nxt;\n' +
        '  }\n' +
        '  return prev;\n' +
        '}',
      solutionJs:
        'function reverseLinkedList(head) {\n' +
        '  let prev = null, cur = head;\n' +
        '  while (cur) {\n' +
        '    const nxt = cur.next;\n' +
        '    cur.next = prev;\n' +
        '    prev = cur;\n' +
        '    cur = nxt;\n' +
        '  }\n' +
        '  return prev;\n' +
        '}',
      testCases: [
        { label: 'Danh sách 4 nút', inputDisplay: '[10,20,30,40]', arr: [10,20,30,40], expected: [40,30,20,10] },
        { label: 'Danh sách 2 nút', inputDisplay: '[1,2]', arr: [1,2], expected: [2,1] },
        { label: 'Danh sách 1 nút', inputDisplay: '[99]', arr: [99], expected: [99] },
        { label: 'Danh sách rỗng', inputDisplay: '[]', arr: [], expected: [] },
        { label: 'Có số âm', inputDisplay: '[-5,0,5,10,15]', arr: [-5,0,5,10,15], expected: [15,10,5,0,-5] }
      ],
      evaluateCase(fn, tc, h) {
        const res = fn(h.buildLinkedList(tc.arr));
        const act = h.serializeLinkedList(res);
        return { pass: deepEq(act, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
      }
    },
    {
      id: 'code-lin-brackets',
      moduleId: 'linear',
      title: 'isValidBrackets(s) — Kiểm tra chuỗi ngoặc cân bằng bằng Stack',
      source: 'Lab 2 Stack & Queue (HK211 & HK241)',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(n) · Space O(n)',
      fnName: 'isValidBrackets',
      prompt:
        'Cho chuỗi `s` chỉ gồm các ký tự ngoặc `(`, `)`, `[`, `]`, `{`, `}`.\n' +
        'Viết hàm `bool isValidBrackets(string s)` dùng `stack<char>` kiểm tra chuỗi ngoặc có **cân bằng và lồng đúng thứ tự** hay không.\n\n' +
        '- **Ví dụ 1:** `"({[]})"` → `true`\n' +
        '- **Ví dụ 2:** `"([)]"` → `false`\n' +
        '- **Ví dụ 3:** `"((("` → `false`',
      hint: 'Gặp ngoặc mở → `st.push(c)`. Gặp ngoặc đóng → nếu `st.empty()` hoặc đỉnh Stack không khớp cặp tương ứng thì trả `false`, ngược lại `st.pop()`. Cuối vòng lặp nhớ kiểm tra `return st.empty();`!',
      starterCpp:
        'bool isValidBrackets(string s) {\n' +
        '  stack<char> st;\n' +
        '  // Kiểm tra cân bằng 3 loại ngoặc () [] {}\n' +
        '  return false;\n' +
        '}',
      starterJs:
        'function isValidBrackets(s) {\n' +
        '  const st = [];\n' +
        '  return false;\n' +
        '}',
      solutionCpp:
        'bool isValidBrackets(string s) {\n' +
        '  stack<char> st;\n' +
        '  for (char c : s) {\n' +
        '    if (c == \'(\' || c == \'[\' || c == \'{\') {\n' +
        '      st.push(c);\n' +
        '    } else {\n' +
        '      if (st.empty()) return false;\n' +
        '      char t = st.top(); st.pop();\n' +
        '      if ((c == \')\' && t != \'(\') || (c == \']\' && t != \'[\') || (c == \'}\' && t != \'{\'))\n' +
        '        return false;\n' +
        '    }\n' +
        '  }\n' +
        '  return st.empty();\n' +
        '}',
      solutionJs:
        'function isValidBrackets(s) {\n' +
        '  const st = [], map = { ")": "(", "]": "[", "}": "{" };\n' +
        '  for (const c of s) {\n' +
        '    if (c === "(" || c === "[" || c === "{") st.push(c);\n' +
        '    else if (!st.length || st.pop() !== map[c]) return false;\n' +
        '  }\n' +
        '  return st.length === 0;\n' +
        '}',
      testCases: [
        { label: 'Lồng đúng 3 loại', inputDisplay: '"({[]})"', s: '({[]})', expected: true },
        { label: 'Giao chéo sai', inputDisplay: '"([)]"', s: '([)]', expected: false },
        { label: 'Dư ngoặc mở', inputDisplay: '"((()"', s: '((()', expected: false },
        { label: 'Dư ngoặc đóng đầu', inputDisplay: '")()"', s: ')()', expected: false },
        { label: 'Chuỗi rỗng hợp lệ', inputDisplay: '""', s: '', expected: true }
      ],
      evaluateCase(fn, tc) {
        const act = Boolean(fn(tc.s));
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },

    /* ======================================================================
       BÀI 3: GIẢI THUẬT SẮP XẾP (2 BÀI)
       ====================================================================== */
    {
      id: 'code-srt-insertion',
      moduleId: 'sorting',
      title: 'insertionSort(arr) — Cài đặt Straight Insertion Sort tại chỗ',
      source: 'Lab 2 Sorting & Programming Code Sorting',
      difficulty: 'Cơ bản',
      expectedBigO: 'Best O(n) · Worst O(n²) · Space O(1)',
      fnName: 'insertionSort',
      prompt:
        'Viết hàm `void insertionSort(vector<int>& arr)` sắp xếp mảng số nguyên `arr` theo thứ tự **tăng dần tại chỗ** bằng thuật toán **Insertion Sort**.\n\n' +
        '- **Ví dụ:** `[12, 11, 13, 5, 6, 7]` ⇒ `[5, 6, 7, 11, 12, 13]`',
      hint: 'Duyệt `i` từ `1` đến `arr.size() - 1`, lưu `key = arr[i]`, dùng `j = i - 1` dịch các phần tử `arr[j] > key` sang `arr[j + 1]`, cuối cùng gán `arr[j + 1] = key`.',
      starterCpp:
        'void insertionSort(vector<int>& arr) {\n' +
        '  int n = arr.size();\n' +
        '  // Cài đặt Insertion Sort tăng dần tại chỗ\n' +
        '  \n' +
        '}',
      starterJs:
        'function insertionSort(arr) {\n' +
        '  \n' +
        '}',
      solutionCpp:
        'void insertionSort(vector<int>& arr) {\n' +
        '  int n = arr.size();\n' +
        '  for (int i = 1; i < n; i++) {\n' +
        '    int key = arr[i];\n' +
        '    int j = i - 1;\n' +
        '    while (j >= 0 && arr[j] > key) {\n' +
        '      arr[j + 1] = arr[j];\n' +
        '      j--;\n' +
        '    }\n' +
        '    arr[j + 1] = key;\n' +
        '  }\n' +
        '}',
      solutionJs:
        'function insertionSort(arr) {\n' +
        '  for (let i = 1; i < arr.length; i++) {\n' +
        '    const key = arr[i];\n' +
        '    let j = i - 1;\n' +
        '    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }\n' +
        '    arr[j + 1] = key;\n' +
        '  }\n' +
        '}',
      testCases: [
        { label: 'Mảng lộn xộn', inputDisplay: '[12, 11, 13, 5, 6, 7]', arr: [12,11,13,5,6,7], expected: [5,6,7,11,12,13] },
        { label: 'Mảng giảm dần (Worst)', inputDisplay: '[9, 7, 5, 3, 1]', arr: [9,7,5,3,1], expected: [1,3,5,7,9] },
        { label: 'Có số âm & trùng', inputDisplay: '[4, -2, 4, 0, -2]', arr: [4,-2,4,0,-2], expected: [-2,-2,0,4,4] },
        { label: 'Mảng 1 phần tử', inputDisplay: '[5]', arr: [5], expected: [5] },
        { label: 'Mảng rỗng', inputDisplay: '[]', arr: [], expected: [] }
      ],
      evaluateCase(fn, tc, h) {
        const v = h.vec(tc.arr);
        fn(v);
        const act = Array.from(v);
        return { pass: deepEq(act, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
      }
    },
    {
      id: 'code-srt-merge',
      moduleId: 'sorting',
      title: 'mergeSortedArrays(L, R) — Trộn 2 mảng đã sắp xếp trong O(n + m)',
      source: 'Lab 3 Sorting (Merge Sort Core)',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(n + m) · Space O(n + m)',
      fnName: 'mergeSortedArrays',
      prompt:
        'Cho 2 mảng số nguyên `L` và `R` đều đã được sắp xếp **tăng dần**.\n' +
        'Viết hàm `vector<int> mergeSortedArrays(vector<int>& L, vector<int>& R)` trộn chúng thành 1 mảng tăng dần duy nhất chỉ trong **$O(n + m)$** (KHÔNG dùng `sort()`).\n\n' +
        '- **Ví dụ:** `L = [1, 4, 7]`, `R = [2, 3, 7, 9]` ⇒ `[1, 2, 3, 4, 7, 7, 9]`',
      hint: 'Dùng 2 con trỏ `i = 0`, `j = 0`. Chừng nào cả hai còn phần tử, so sánh `L[i] <= R[j]` để `push_back` phần tử nhỏ hơn vào `res`. Sau đó vét nốt phần dư của `L` và `R`!',
      starterCpp:
        'vector<int> mergeSortedArrays(vector<int>& L, vector<int>& R) {\n' +
        '  vector<int> res;\n' +
        '  // Trộn 2 mảng tăng dần bằng kỹ thuật 2 con trỏ\n' +
        '  return res;\n' +
        '}',
      starterJs:
        'function mergeSortedArrays(L, R) {\n' +
        '  const res = [];\n' +
        '  return res;\n' +
        '}',
      solutionCpp:
        'vector<int> mergeSortedArrays(vector<int>& L, vector<int>& R) {\n' +
        '  vector<int> res;\n' +
        '  int i = 0, j = 0;\n' +
        '  while (i < L.size() && j < R.size()) {\n' +
        '    if (L[i] <= R[j]) res.push_back(L[i++]);\n' +
        '    else              res.push_back(R[j++]);\n' +
        '  }\n' +
        '  while (i < L.size()) res.push_back(L[i++]);\n' +
        '  while (j < R.size()) res.push_back(R[j++]);\n' +
        '  return res;\n' +
        '}',
      solutionJs:
        'function mergeSortedArrays(L, R) {\n' +
        '  const res = [];\n' +
        '  let i = 0, j = 0;\n' +
        '  while (i < L.length && j < R.length) {\n' +
        '    if (L[i] <= R[j]) res.push(L[i++]);\n' +
        '    else res.push(R[j++]);\n' +
        '  }\n' +
        '  while (i < L.length) res.push(L[i++]);\n' +
        '  while (j < R.length) res.push(R[j++]);\n' +
        '  return res;\n' +
        '}',
      testCases: [
        { label: 'Trộn xen kẽ có trùng', inputDisplay: 'L=[1,4,7], R=[2,3,7,9]', L: [1,4,7], R: [2,3,7,9], expected: [1,2,3,4,7,7,9] },
        { label: 'L nhỏ hơn hoàn toàn R', inputDisplay: 'L=[1,2], R=[10,20]', L: [1,2], R: [10,20], expected: [1,2,10,20] },
        { label: 'Một mảng rỗng', inputDisplay: 'L=[], R=[3,5,8]', L: [], R: [3,5,8], expected: [3,5,8] },
        { label: 'Cả 2 rỗng', inputDisplay: 'L=[], R=[]', L: [], R: [], expected: [] },
        { label: 'Có số âm', inputDisplay: 'L=[-10,-2,5], R=[-3,0,1]', L: [-10,-2,5], R: [-3,0,1], expected: [-10,-3,-2,0,1,5] }
      ],
      evaluateCase(fn, tc, h) {
        const res = fn(h.vec(tc.L), h.vec(tc.R));
        const act = Array.from(res || []);
        return { pass: deepEq(act, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
      }
    },

    /* ======================================================================
       BÀI 4: TÌM KIẾM & BẢNG BĂM (2 BÀI)
       ====================================================================== */
    {
      id: 'code-hsh-binsearch',
      moduleId: 'hashing',
      title: 'binarySearch(arr, target) — Tìm kiếm nhị phân chuẩn biên lo <= hi',
      source: 'Lab 5 Search + Hash & CK221 Q5',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(log n) · Space O(1)',
      fnName: 'binarySearch',
      prompt:
        'Cho mảng số nguyên phân biệt `arr` đã sắp xếp **tăng dần** và giá trị `target`.\n' +
        'Viết hàm `int binarySearch(vector<int>& arr, int target)` trả về **chỉ số (0-based)** của `target` trong mảng, hoặc **`-1`** nếu không tìm thấy.\n\n' +
        '- **Lưu ý bẫy CK221 Q5:** Chú ý điều kiện dừng `lo <= hi` để không bỏ sót phần tử nằm ở biên đầu/cuối!',
      hint: 'Khởi tạo `lo = 0, hi = arr.size() - 1`. Lặp `while (lo <= hi)`, tính `mid = lo + (hi - lo) / 2`, so sánh `arr[mid]` với `target` để thu hẹp `lo = mid + 1` hoặc `hi = mid - 1`.',
      starterCpp:
        'int binarySearch(vector<int>& arr, int target) {\n' +
        '  int lo = 0, hi = arr.size() - 1;\n' +
        '  // Tìm kiếm nhị phân O(log n)\n' +
        '  return -1;\n' +
        '}',
      starterJs:
        'function binarySearch(arr, target) {\n' +
        '  let lo = 0, hi = arr.length - 1;\n' +
        '  return -1;\n' +
        '}',
      solutionCpp:
        'int binarySearch(vector<int>& arr, int target) {\n' +
        '  int lo = 0, hi = arr.size() - 1;\n' +
        '  while (lo <= hi) {\n' +
        '    int mid = lo + (hi - lo) / 2;\n' +
        '    if (arr[mid] == target) return mid;\n' +
        '    else if (arr[mid] < target) lo = mid + 1;\n' +
        '    else hi = mid - 1;\n' +
        '  }\n' +
        '  return -1;\n' +
        '}',
      solutionJs:
        'function binarySearch(arr, target) {\n' +
        '  let lo = 0, hi = arr.length - 1;\n' +
        '  while (lo <= hi) {\n' +
        '    const mid = lo + Math.trunc((hi - lo) / 2);\n' +
        '    if (arr[mid] === target) return mid;\n' +
        '    if (arr[mid] < target) lo = mid + 1;\n' +
        '    else hi = mid - 1;\n' +
        '  }\n' +
        '  return -1;\n' +
        '}',
      testCases: [
        { label: 'Đề CK221 Q5 (tìm 48)', inputDisplay: '[1,5,8,11,19,22,31,35,40,45,48,49,50], 48', arr: [1,5,8,11,19,22,31,35,40,45,48,49,50], target: 48, expected: 10 },
        { label: 'Biên đầu tiên (index 0)', inputDisplay: '[1,5,8,11], 1', arr: [1,5,8,11], target: 1, expected: 0 },
        { label: 'Biên cuối cùng (bẫy lo<hi)', inputDisplay: '[1,5,8,11], 11', arr: [1,5,8,11], target: 11, expected: 3 },
        { label: 'Không tìm thấy', inputDisplay: '[1,5,8,11], 7', arr: [1,5,8,11], target: 7, expected: -1 },
        { label: 'Mảng 1 phần tử trúng', inputDisplay: '[42], 42', arr: [42], target: 42, expected: 0 }
      ],
      evaluateCase(fn, tc, h) {
        const act = fn(h.vec(tc.arr), tc.target);
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },
    {
      id: 'code-hsh-pairs',
      moduleId: 'hashing',
      title: 'countPairsWithSum(nums, target) — Đếm cặp tổng bằng target bằng Hash Map',
      source: 'Lab 5 Search + Hash (Pair Matching)',
      difficulty: 'Trung bình',
      expectedBigO: 'Time O(n) · Space O(n)',
      fnName: 'countPairsWithSum',
      prompt:
        'Cho mảng số nguyên `nums` và số nguyên `target`.\n' +
        'Viết hàm `int countPairsWithSum(vector<int>& nums, int target)` đếm **số lượng cặp chỉ số `(i, j)` với `i < j`** thỏa `nums[i] + nums[j] == target` trong thời gian trung bình **$O(n)$** bằng `unordered_map<int, int>`.\n\n' +
        '- **Ví dụ 1:** `nums = [1, 5, 7, -1, 5]`, `target = 6` ⇒ **`3`** (`(1,5)`, `(1,5)`, `(7,-1)`)\n' +
        '- **Ví dụ 2:** `nums = [3, 3, 3]`, `target = 6` ⇒ **`3`**',
      hint: 'Duyệt từng phần tử `x` trong `nums`: cộng `mp[target - x]` (số lần phần bù đã xuất hiện trước đó!) vào `ans`, RỒI MỚI tăng `mp[x]++` để đảm bảo luôn chỉ ghép cặp với các phần tử đứng trước (`i < j`)!',
      starterCpp:
        'int countPairsWithSum(vector<int>& nums, int target) {\n' +
        '  unordered_map<int, int> mp;\n' +
        '  int ans = 0;\n' +
        '  // Duyệt 1 vòng O(n) đếm số cặp có tổng = target\n' +
        '  return ans;\n' +
        '}',
      starterJs:
        'function countPairsWithSum(nums, target) {\n' +
        '  const mp = new Map();\n' +
        '  let ans = 0;\n' +
        '  return ans;\n' +
        '}',
      solutionCpp:
        'int countPairsWithSum(vector<int>& nums, int target) {\n' +
        '  unordered_map<int, int> mp;\n' +
        '  int ans = 0;\n' +
        '  for (int x : nums) {\n' +
        '    ans += mp[target - x];\n' +
        '    mp[x]++;\n' +
        '  }\n' +
        '  return ans;\n' +
        '}',
      solutionJs:
        'function countPairsWithSum(nums, target) {\n' +
        '  const mp = new Map();\n' +
        '  let ans = 0;\n' +
        '  for (const x of nums) {\n' +
        '    ans += (mp.get(target - x) || 0);\n' +
        '    mp.set(x, (mp.get(x) || 0) + 1);\n' +
        '  }\n' +
        '  return ans;\n' +
        '}',
      testCases: [
        { label: 'Ví dụ chuẩn', inputDisplay: '[1, 5, 7, -1, 5], target=6', arr: [1,5,7,-1,5], target: 6, expected: 3 },
        { label: 'Các phần tử giống nhau', inputDisplay: '[3, 3, 3], target=6', arr: [3,3,3], target: 6, expected: 3 },
        { label: 'Không có cặp nào', inputDisplay: '[1, 2, 3, 4], target=10', arr: [1,2,3,4], target: 10, expected: 0 },
        { label: 'Tổng âm', inputDisplay: '[-2, -3, 1, -4, 0], target=-5', arr: [-2,-3,1,-4,0], target: -5, expected: 1 },
        { label: 'Mảng 1 phần tử', inputDisplay: '[5], target=10', arr: [5], target: 10, expected: 0 }
      ],
      evaluateCase(fn, tc, h) {
        const act = fn(h.vec(tc.arr), tc.target);
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },

    /* ======================================================================
       BÀI 5: CÂY NHỊ PHÂN & BST (3 BÀI)
       ====================================================================== */
    {
      id: 'code-bst-finds',
      moduleId: 'bst',
      title: 'findS(root) — Tính hiệu (Max − Min) trên Cây Nhị phân bất kỳ',
      source: 'Đề thi Thực hành CK HK203 – Câu 3',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(n) · Space O(h)',
      fnName: 'findS',
      prompt:
        'Cho **cây nhị phân bất kỳ** (KHÔNG chắc chắn là BST!) có ít nhất 1 nút (`struct TreeNode { int val; TreeNode *left, *right; };`).\n' +
        'Viết hàm `int findS(TreeNode* root)` trả về hiệu $S = \\max - \\min$ của tất cả giá trị trên cây trong **$O(n)$**.\n\n' +
        '- **Ví dụ:** Cây `7(5, 2)` có $\\max = 7, \\min = 2 \\implies S = 5$.',
      hint: 'Vì là cây nhị phân bất kỳ (không có thứ tự BST), bạn phải duyệt hết cả 2 nhánh trái & phải! Có thể viết 1 hàm phụ `dfs(TreeNode* u, int& mn, int& mx)` hoặc 2 hàm `getMin` / `getMax`.',
      starterCpp:
        'void dfsMinMax(TreeNode* u, int& mn, int& mx) {\n' +
        '  // Cập nhật mn, mx trên toàn cây\n' +
        '}\n' +
        'int findS(TreeNode* root) {\n' +
        '  int mn = root->val, mx = root->val;\n' +
        '  dfsMinMax(root, mn, mx);\n' +
        '  return mx - mn;\n' +
        '}',
      starterJs:
        'function findS(root) {\n' +
        '  let mn = root.val, mx = root.val;\n' +
        '  return mx - mn;\n' +
        '}',
      solutionCpp:
        'void dfsMinMax(TreeNode* u, int& mn, int& mx) {\n' +
        '  if (!u) return;\n' +
        '  mn = min(mn, u->val);\n' +
        '  mx = max(mx, u->val);\n' +
        '  dfsMinMax(u->left, mn, mx);\n' +
        '  dfsMinMax(u->right, mn, mx);\n' +
        '}\n' +
        'int findS(TreeNode* root) {\n' +
        '  int mn = root->val, mx = root->val;\n' +
        '  dfsMinMax(root, mn, mx);\n' +
        '  return mx - mn;\n' +
        '}',
      solutionJs:
        'function findS(root) {\n' +
        '  let mn = root.val, mx = root.val;\n' +
        '  function dfs(u) {\n' +
        '    if (!u) return;\n' +
        '    if (u.val < mn) mn = u.val;\n' +
        '    if (u.val > mx) mx = u.val;\n' +
        '    dfs(u.left); dfs(u.right);\n' +
        '  }\n' +
        '  dfs(root);\n' +
        '  return mx - mn;\n' +
        '}',
      testCases: [
        { label: 'Ví dụ đề HK203', inputDisplay: '7(5,2)', bracket: '7(5,2)', expected: 5 },
        { label: 'Cây không phải BST', inputDisplay: '10(50(1,N),3(N,99))', bracket: '10(50(1,N),3(N,99))', expected: 98 },
        { label: 'Cây có số âm', inputDisplay: '0(-15(4,N),8)', bracket: '0(-15(4,N),8)', expected: 23 },
        { label: 'Cây 1 nút', inputDisplay: '42', bracket: '42', expected: 0 },
        { label: 'Tất cả giá trị bằng nhau', inputDisplay: '5(5,5)', bracket: '5(5,5)', expected: 0 }
      ],
      evaluateCase(fn, tc, h) {
        const act = fn(h.buildTreeFromBracket(tc.bracket));
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },
    {
      id: 'code-bst-kth',
      moduleId: 'bst',
      title: 'kthSmallest(root, k) — Tìm phần tử nhỏ thứ k trên BST',
      source: 'Lab 4 Binary Search Tree (HK241)',
      difficulty: 'Trung bình',
      expectedBigO: 'Time O(h + k) · Space O(h)',
      fnName: 'kthSmallest',
      prompt:
        'Cho **BST** các số nguyên phân biệt và số nguyên dương $k$ ($1 \\le k \\le N$).\n' +
        'Viết hàm `int kthSmallest(TreeNode* root, int k)` trả về giá trị **nhỏ thứ `k`** trên cây (gợi ý: tận dụng phép duyệt In-Order LNR tăng dần chặt!).\n\n' +
        '- **Ví dụ:** BST `50(30(20,40),70(60,80))`, `k = 3` ⇒ **`40`** (vì LNR là `20, 30, 40, 50, 60, 70, 80`).',
      hint: 'Duyệt In-Order (`left → node → right`) kèm biến đếm `k` truyền tham chiếu `int& k`: mỗi lần thăm 1 nút thì giảm `--k`; khi `k == 0` lưu lại `ans = u->val` và dừng sớm!',
      starterCpp:
        'void inorderK(TreeNode* u, int& k, int& ans) {\n' +
        '  // Duyệt LNR đếm ngược k đến 0\n' +
        '}\n' +
        'int kthSmallest(TreeNode* root, int k) {\n' +
        '  int ans = -1;\n' +
        '  inorderK(root, k, ans);\n' +
        '  return ans;\n' +
        '}',
      starterJs:
        'function kthSmallest(root, k) {\n' +
        '  let ans = -1;\n' +
        '  return ans;\n' +
        '}',
      solutionCpp:
        'void inorderK(TreeNode* u, int& k, int& ans) {\n' +
        '  if (!u || k <= 0) return;\n' +
        '  inorderK(u->left, k, ans);\n' +
        '  if (--k == 0) { ans = u->val; return; }\n' +
        '  inorderK(u->right, k, ans);\n' +
        '}\n' +
        'int kthSmallest(TreeNode* root, int k) {\n' +
        '  int ans = -1;\n' +
        '  inorderK(root, k, ans);\n' +
        '  return ans;\n' +
        '}',
      solutionJs:
        'function kthSmallest(root, k) {\n' +
        '  let ans = -1;\n' +
        '  function dfs(u) {\n' +
        '    if (!u || k <= 0) return;\n' +
        '    dfs(u.left);\n' +
        '    if (--k === 0) { ans = u.val; return; }\n' +
        '    dfs(u.right);\n' +
        '  }\n' +
        '  dfs(root);\n' +
        '  return ans;\n' +
        '}',
      testCases: [
        { label: 'Nhỏ thứ 3', inputDisplay: '50(30(20,40),70(60,80)), k=3', bracket: '50(30(20,40),70(60,80))', k: 3, expected: 40 },
        { label: 'Nhỏ nhất (k = 1)', inputDisplay: '50(30(20,40),70(60,80)), k=1', bracket: '50(30(20,40),70(60,80))', k: 1, expected: 20 },
        { label: 'Lớn nhất (k = 7)', inputDisplay: '50(30(20,40),70(60,80)), k=7', bracket: '50(30(20,40),70(60,80))', k: 7, expected: 80 },
        { label: 'Chính gốc (k = 4)', inputDisplay: '50(30(20,40),70(60,80)), k=4', bracket: '50(30(20,40),70(60,80))', k: 4, expected: 50 },
        { label: 'Cây xiên trái', inputDisplay: '10(8(5(2,N),N),N), k=2', bracket: '10(8(5(2,N),N),N)', k: 2, expected: 5 }
      ],
      evaluateCase(fn, tc, h) {
        const act = fn(h.buildTreeFromBracket(tc.bracket), tc.k);
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },
    {
      id: 'code-bst-rangecount',
      moduleId: 'bst',
      title: 'rangeCount(root, lo, hi) — Đếm nút BST trong đoạn [lo, hi] có cắt tỉa',
      source: 'Lab 4 BST (HK241) & CK191 Q4a',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(h + m) · Space O(h)',
      fnName: 'rangeCount',
      prompt:
        'Cho cây **BST** và khoảng đóng $[lo, hi]$.\n' +
        'Viết hàm `int rangeCount(TreeNode* root, int lo, int hi)` đếm số nút có giá trị thuộc $[lo, hi]$, **tận dụng tính chất BST để cắt bỏ các nhánh nằm ngoài đoạn**.\n\n' +
        '- **Ví dụ:** BST `50(30(20,40),70(60,80))`, `[lo, hi] = [25, 65]` ⇒ **`4`** (`30, 40, 50, 60`).',
      hint: 'Nếu `u->val < lo`: toàn bộ nhánh trái đều `< lo` → chỉ đi `u->right`! Nếu `u->val > hi`: chỉ đi `u->left`! Ngược lại `u` nằm trong đoạn → `1 + rangeCount(left) + rangeCount(right)`.',
      starterCpp:
        'int rangeCount(TreeNode* root, int lo, int hi) {\n' +
        '  // Cắt tỉa nhánh ngoài [lo, hi] dựa vào bất biến BST\n' +
        '  return 0;\n' +
        '}',
      starterJs:
        'function rangeCount(root, lo, hi) {\n' +
        '  return 0;\n' +
        '}',
      solutionCpp:
        'int rangeCount(TreeNode* root, int lo, int hi) {\n' +
        '  if (!root) return 0;\n' +
        '  if (root->val < lo) return rangeCount(root->right, lo, hi);\n' +
        '  if (root->val > hi) return rangeCount(root->left, lo, hi);\n' +
        '  return 1 + rangeCount(root->left, lo, hi) + rangeCount(root->right, lo, hi);\n' +
        '}',
      solutionJs:
        'function rangeCount(root, lo, hi) {\n' +
        '  if (!root) return 0;\n' +
        '  if (root.val < lo) return rangeCount(root.right, lo, hi);\n' +
        '  if (root.val > hi) return rangeCount(root.left, lo, hi);\n' +
        '  return 1 + rangeCount(root.left, lo, hi) + rangeCount(root.right, lo, hi);\n' +
        '}',
      testCases: [
        { label: 'Đoạn giữa [25, 65]', inputDisplay: '50(30(20,40),70(60,80)), [25, 65]', bracket: '50(30(20,40),70(60,80))', lo: 25, hi: 65, expected: 4 },
        { label: 'Chạm đúng 2 biên [30, 70]', inputDisplay: '50(30(20,40),70(60,80)), [30, 70]', bracket: '50(30(20,40),70(60,80))', lo: 30, hi: 70, expected: 5 },
        { label: 'Ngoài hoàn toàn [90, 120]', inputDisplay: '50(30(20,40),70(60,80)), [90, 120]', bracket: '50(30(20,40),70(60,80))', lo: 90, hi: 120, expected: 0 },
        { label: 'Cây rỗng', inputDisplay: 'NULL, [0, 100]', bracket: 'N', lo: 0, hi: 100, expected: 0 },
        { label: 'Trọn toàn cây [0, 100]', inputDisplay: '50(30(20,40),70(60,80)), [0, 100]', bracket: '50(30(20,40),70(60,80))', lo: 0, hi: 100, expected: 7 }
      ],
      evaluateCase(fn, tc, h) {
        const act = fn(h.buildTreeFromBracket(tc.bracket), tc.lo, tc.hi);
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },

    /* ======================================================================
       BÀI 6: CÂY AVL & SPLAY (2 BÀI)
       ====================================================================== */
    {
      id: 'code-avl-balanced',
      moduleId: 'avl-splay',
      title: 'isBalancedAVL(root) — Kiểm tra điều kiện cân bằng AVL |BF| ≤ 1 tại mọi nút',
      source: 'Lab 4/6 AVL Tree (HK211 & HK241)',
      difficulty: 'Trung bình',
      expectedBigO: 'Time O(n) · Space O(h)',
      fnName: 'isBalancedAVL',
      prompt:
        'Cho cây nhị phân `TreeNode* root`. Viết hàm `bool isBalancedAVL(TreeNode* root)` kiểm tra xem **mọi nút trên cây** đều thỏa điều kiện cân bằng AVL: $|h(\\text{left}) - h(\\text{right})| \\le 1$ hay không.\n\n' +
        '- **Mẹo tối ưu $O(n)$:** Viết hàm phụ `checkHeight(u)` trả về chiều cao nếu cân bằng, hoặc **`-1`** ngay khi phát hiện nút mất cân bằng!',
      hint: 'Trong `checkHeight(u)`: nếu `!u` trả về `0`. Tính `lh = checkHeight(u->left)` và `rh = checkHeight(u->right)`. Nếu `lh == -1 || rh == -1 || abs(lh - rh) > 1` thì trả `-1`, ngược lại trả `1 + max(lh, rh)`.',
      starterCpp:
        'int checkHeight(TreeNode* u) {\n' +
        '  // Trả về -1 nếu mất cân bằng, ngược lại trả chiều cao 1-based\n' +
        '  return 0;\n' +
        '}\n' +
        'bool isBalancedAVL(TreeNode* root) {\n' +
        '  return checkHeight(root) != -1;\n' +
        '}',
      starterJs:
        'function isBalancedAVL(root) {\n' +
        '  return false;\n' +
        '}',
      solutionCpp:
        'int checkHeight(TreeNode* u) {\n' +
        '  if (!u) return 0;\n' +
        '  int lh = checkHeight(u->left);\n' +
        '  if (lh == -1) return -1;\n' +
        '  int rh = checkHeight(u->right);\n' +
        '  if (rh == -1) return -1;\n' +
        '  if (abs(lh - rh) > 1) return -1;\n' +
        '  return 1 + max(lh, rh);\n' +
        '}\n' +
        'bool isBalancedAVL(TreeNode* root) {\n' +
        '  return checkHeight(root) != -1;\n' +
        '}',
      solutionJs:
        'function isBalancedAVL(root) {\n' +
        '  function h(u) {\n' +
        '    if (!u) return 0;\n' +
        '    const lh = h(u.left); if (lh === -1) return -1;\n' +
        '    const rh = h(u.right); if (rh === -1) return -1;\n' +
        '    if (Math.abs(lh - rh) > 1) return -1;\n' +
        '    return 1 + Math.max(lh, rh);\n' +
        '  }\n' +
        '  return h(root) !== -1;\n' +
        '}',
      testCases: [
        { label: 'Cây AVL hợp lệ (CK231)', inputDisplay: '8(3(2,4),12)', bracket: '8(3(2,4),12)', expected: true },
        { label: 'Lệch LL tại gốc (BF=+2)', inputDisplay: '10(5(2,N),N)', bracket: '10(5(2,N),N)', expected: false },
        { label: 'Gốc cân nhưng nhánh con lệch!', inputDisplay: '20(10(5(2,N),N),30(25,35))', bracket: '20(10(5(2,N),N),30(25,35))', expected: false },
        { label: 'Cây rỗng hợp lệ', inputDisplay: 'NULL', bracket: 'N', expected: true },
        { label: 'Cây Fibonacci H=4 hợp lệ', inputDisplay: '5(3(2(1,N),4),7(6,N))', bracket: '5(3(2(1,N),4),7(6,N))', expected: true }
      ],
      evaluateCase(fn, tc, h) {
        const act = Boolean(fn(h.buildTreeFromBracket(tc.bracket)));
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },
    {
      id: 'code-avl-rotateright',
      moduleId: 'avl-splay',
      title: 'rotateRight(y) — Cài đặt phép Xoay Phải đơn (LL) chuẩn con trỏ AVL',
      source: 'Lab 6 AVL Tree (HK241)',
      difficulty: 'Trung bình',
      expectedBigO: 'Time O(1) · Space O(1)',
      fnName: 'rotateRight',
      prompt:
        'Cho gốc cây con `TreeNode* y` bị lệch trái (`y->left != nullptr`), cấu trúc có sẵn trường `height`:\n' +
        '```cpp\nstruct TreeNode { int val, height; TreeNode *left, *right; };\n```\n' +
        'Viết hàm `TreeNode* rotateRight(TreeNode* y)` thực hiện **1 phép Xoay Phải tại `y`**, cập nhật lại đúng `y->height` và `x->height`, rồi trả về gốc mới `x`!\n\n' +
        '- **Ví dụ:** `30(20(10,25),40)` xoay phải tại `30` ⇒ **`20(10, 30(25, 40))`** (chú ý nhánh `25` chuyển sang làm con trái của `30`!).',
      hint: 'Đặt `x = y->left`, `T2 = x->right`. Gán `x->right = y; y->left = T2;`. Cập nhật `y->height` TRƯỚC rồi mới cập nhật `x->height`, cuối cùng `return x;`!',
      starterCpp:
        'int getH(TreeNode* u) { return u ? u->height : 0; }\n' +
        'TreeNode* rotateRight(TreeNode* y) {\n' +
        '  // Thực hiện xoay phải tại y và trả về gốc mới x\n' +
        '  return y;\n' +
        '}',
      starterJs:
        'function rotateRight(y) {\n' +
        '  return y;\n' +
        '}',
      solutionCpp:
        'int getH(TreeNode* u) { return u ? u->height : 0; }\n' +
        'TreeNode* rotateRight(TreeNode* y) {\n' +
        '  TreeNode* x = y->left;\n' +
        '  TreeNode* T2 = x->right;\n' +
        '  x->right = y;\n' +
        '  y->left = T2;\n' +
        '  y->height = 1 + max(getH(y->left), getH(y->right));\n' +
        '  x->height = 1 + max(getH(x->left), getH(x->right));\n' +
        '  return x;\n' +
        '}',
      solutionJs:
        'function rotateRight(y) {\n' +
        '  const h = (u) => (u ? u.height : 0);\n' +
        '  const x = y.left, T2 = x.right;\n' +
        '  x.right = y;\n' +
        '  y.left = T2;\n' +
        '  y.height = 1 + Math.max(h(y.left), h(y.right));\n' +
        '  x.height = 1 + Math.max(h(x.left), h(x.right));\n' +
        '  return x;\n' +
        '}',
      testCases: [
        { label: 'Xoay phải có cây con T2=25', inputDisplay: '30(20(10,25),40)', bracket: '30(20(10,25),40)', expNlr: [20,10,30,25,40], expH: 3 },
        { label: 'LL cơ bản 3 nút', inputDisplay: '30(20(10,N),N)', bracket: '30(20(10,N),N)', expNlr: [20,10,30], expH: 2 },
        { label: 'Xoay phải CK201 Q14 (40→30→10)', inputDisplay: '40(30(10,N),N)', bracket: '40(30(10,N),N)', expNlr: [30,10,40], expH: 2 },
        { label: 'Có cả 4 cây con', inputDisplay: '50(30(20,40),70(60,80))', bracket: '50(30(20,40),70(60,80))', expNlr: [30,20,50,40,70,60,80], expH: 4 },
        { label: 'Chỉ 2 nút (20→10)', inputDisplay: '20(10,N)', bracket: '20(10,N)', expNlr: [10,20], expH: 2 }
      ],
      evaluateCase(fn, tc, h) {
        const res = fn(h.buildTreeFromBracket(tc.bracket));
        const nlr = h.serializeTreeNLR(res);
        const rh = res ? res.height : 0;
        const ok = deepEq(nlr, tc.expNlr) && rh === tc.expH;
        return {
          pass: ok,
          expectedDisplay: `NLR=${fmt(tc.expNlr)}, H=${tc.expH}`,
          actualDisplay: `NLR=${fmt(nlr)}, H=${rh}`
        };
      }
    },

    /* ======================================================================
       BÀI 7: CÂY B-TREE (2 BÀI)
       ====================================================================== */
    {
      id: 'code-bt-search',
      moduleId: 'btree',
      title: 'searchBTree(root, k) — Tìm kiếm khóa k trên B-Tree bậc m',
      source: 'Slide Chương 7 B-Tree (HCMUT CO2003)',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(m · log_m n)',
      fnName: 'searchBTree',
      prompt:
        'Cho cây B-Tree với cấu trúc nút:\n' +
        '```cpp\nstruct BTreeNode {\n  vector<int> keys;            // Khóa tăng dần trong nút\n  vector<BTreeNode*> children; // children.size() == keys.size() + 1 (nếu không phải lá)\n  bool leaf;\n};\n```\n' +
        'Viết hàm `bool searchBTree(BTreeNode* root, int k)` trả về `true` nếu khóa `k` tồn tại trên B-Tree, ngược lại `false`.',
      hint: 'Tăng `i = 0` chừng nào `i < root->keys.size() && k > root->keys[i]`. Nếu `i < root->keys.size() && root->keys[i] == k` → `return true`. Nếu `root->leaf` → `return false`. Ngược lại đệ quy xuống `root->children[i]`!',
      starterCpp:
        'bool searchBTree(BTreeNode* root, int k) {\n' +
        '  if (!root) return false;\n' +
        '  // Tìm vị trí i trong root->keys rồi rẽ xuống children[i]\n' +
        '  return false;\n' +
        '}',
      starterJs:
        'function searchBTree(root, k) {\n' +
        '  if (!root) return false;\n' +
        '  return false;\n' +
        '}',
      solutionCpp:
        'bool searchBTree(BTreeNode* root, int k) {\n' +
        '  if (!root) return false;\n' +
        '  int i = 0;\n' +
        '  while (i < root->keys.size() && k > root->keys[i]) i++;\n' +
        '  if (i < root->keys.size() && root->keys[i] == k) return true;\n' +
        '  if (root->leaf) return false;\n' +
        '  return searchBTree(root->children[i], k);\n' +
        '}',
      solutionJs:
        'function searchBTree(root, k) {\n' +
        '  if (!root) return false;\n' +
        '  let i = 0;\n' +
        '  while (i < root.keys.length && k > root.keys[i]) i++;\n' +
        '  if (i < root.keys.length && root.keys[i] === k) return true;\n' +
        '  if (root.leaf) return false;\n' +
        '  return searchBTree(root.children[i], k);\n' +
        '}',
      testCases: [
        { label: 'Tìm khóa ở gốc (14)', inputDisplay: 'B-Tree m=5 (CK201), k=14', order: 5, ins: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', k: 14, expected: true },
        { label: 'Tìm khóa ở lá cực phải (56)', inputDisplay: 'B-Tree m=5 (CK201), k=56', order: 5, ins: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', k: 56, expected: true },
        { label: 'Tìm khóa ở lá cực trái (1)', inputDisplay: 'B-Tree m=5 (CK201), k=1', order: 5, ins: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', k: 1, expected: true },
        { label: 'Khóa không tồn tại (20)', inputDisplay: 'B-Tree m=5 (CK201), k=20', order: 5, ins: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', k: 20, expected: false },
        { label: 'B-Tree m=3 tìm 40', inputDisplay: 'B-Tree m=3 (10..70), k=40', order: 3, ins: '10,20,30,40,50,60,70', k: 40, expected: true }
      ],
      evaluateCase(fn, tc, h) {
        const root = h.buildBTreeFromSpec(tc.order, tc.ins);
        const act = Boolean(fn(root, tc.k));
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },
    {
      id: 'code-bt-rangesum',
      moduleId: 'btree',
      title: 'countNodesSumInRange(root, lo, hi) — Đếm nút B-Tree có tổng khóa ∈ [lo, hi]',
      source: 'Đề Cuối kỳ HK201 – Câu 15 (Lập trình hóa)',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(N_keys)',
      fnName: 'countNodesSumInRange',
      prompt:
        'Cho cây B-Tree `BTreeNode* root` (`keys`, `children`, `leaf`).\n' +
        'Viết hàm `int countNodesSumInRange(BTreeNode* root, int lo, int hi)` đếm xem có **bao nhiêu nút** trên B-Tree mà **tổng các khóa nằm trong nút đó** thuộc đoạn $[lo, hi]$.\n\n' +
        '- **Ví dụ CK201 Q15:** B-Tree $m = 5$ chèn 18 khóa, $[lo, hi] = [10, 30]$ ⇒ **`4`** nút (`[14]`, `[5,9]`, `[7,8]`, `[11,13]`)!',
      hint: 'Tính `sum` của tất cả khóa trong `root->keys`. Khởi tạo `cnt = (sum >= lo && sum <= hi) ? 1 : 0`, rồi cộng dồn `countNodesSumInRange(ch, lo, hi)` trên mọi nút con `ch` trong `root->children`.',
      starterCpp:
        'int countNodesSumInRange(BTreeNode* root, int lo, int hi) {\n' +
        '  if (!root) return 0;\n' +
        '  // Cộng tổng các khóa của nút hiện tại và đệ quy toàn cây con\n' +
        '  return 0;\n' +
        '}',
      starterJs:
        'function countNodesSumInRange(root, lo, hi) {\n' +
        '  if (!root) return 0;\n' +
        '  return 0;\n' +
        '}',
      solutionCpp:
        'int countNodesSumInRange(BTreeNode* root, int lo, int hi) {\n' +
        '  if (!root) return 0;\n' +
        '  int sum = 0;\n' +
        '  for (int k : root->keys) sum += k;\n' +
        '  int cnt = (sum >= lo && sum <= hi) ? 1 : 0;\n' +
        '  for (BTreeNode* ch : root->children) {\n' +
        '    cnt += countNodesSumInRange(ch, lo, hi);\n' +
        '  }\n' +
        '  return cnt;\n' +
        '}',
      solutionJs:
        'function countNodesSumInRange(root, lo, hi) {\n' +
        '  if (!root) return 0;\n' +
        '  const sum = root.keys.reduce((a, b) => a + b, 0);\n' +
        '  let cnt = (sum >= lo && sum <= hi) ? 1 : 0;\n' +
        '  for (const ch of root.children) cnt += countNodesSumInRange(ch, lo, hi);\n' +
        '  return cnt;\n' +
        '}',
      testCases: [
        { label: 'Chuẩn Đề CK201 Q15 [10, 30]', inputDisplay: 'CK201 m=5, [10, 30]', order: 5, ins: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', lo: 10, hi: 30, expected: 4 },
        { label: 'Khoảng lớn [50, 120]', inputDisplay: 'CK201 m=5, [50, 120]', order: 5, ins: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', lo: 50, hi: 120, expected: 3 },
        { label: 'B-Tree m=3 [10, 50]', inputDisplay: 'm=3 (10..70), [10, 50]', order: 3, ins: '10,20,30,40,50,60,70', lo: 10, hi: 50, expected: 5 },
        { label: 'Khoảng rỗng không khớp', inputDisplay: 'CK201 m=5, [200, 300]', order: 5, ins: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', lo: 200, hi: 300, expected: 0 },
        { label: 'Trọn toàn bộ nút', inputDisplay: 'CK201 m=5, [0, 500]', order: 5, ins: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', lo: 0, hi: 500, expected: 9 }
      ],
      evaluateCase(fn, tc, h) {
        const root = h.buildBTreeFromSpec(tc.order, tc.ins);
        const act = fn(root, tc.lo, tc.hi);
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },

    /* ======================================================================
       BÀI 8: BINARY HEAP (2 BÀI)
       ====================================================================== */
    {
      id: 'code-hp-ismax',
      moduleId: 'heap',
      title: 'isMaxHeap(arr) — Kiểm tra mảng 0-indexed có là Max-Heap hợp lệ',
      source: 'CK231 Q16 & Lab 4 Heap',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(n) · Space O(1)',
      fnName: 'isMaxHeap',
      prompt:
        'Cho mảng số nguyên `arr` biểu diễn cây nhị phân hoàn chỉnh **0-indexed** (con trái của `i` là `2*i + 1`, con phải là `2*i + 2`).\n' +
        'Viết hàm `bool isMaxHeap(vector<int>& arr)` trả về `true` nếu mảng thỏa tính chất **Max-Heap** (`cha >= con` tại mọi nút), ngược lại `false`.',
      hint: 'Duyệt `i` từ `0` đến `n / 2 - 1`: kiểm tra nếu `2*i + 1 < n && arr[i] < arr[2*i + 1]` hoặc `2*i + 2 < n && arr[i] < arr[2*i + 2]` thì trả `false` ngay!',
      starterCpp:
        'bool isMaxHeap(vector<int>& arr) {\n' +
        '  int n = arr.size();\n' +
        '  // Kiểm tra cha >= con với mọi nút nội\n' +
        '  return true;\n' +
        '}',
      starterJs:
        'function isMaxHeap(arr) {\n' +
        '  return true;\n' +
        '}',
      solutionCpp:
        'bool isMaxHeap(vector<int>& arr) {\n' +
        '  int n = arr.size();\n' +
        '  for (int i = 0; i <= n / 2 - 1; i++) {\n' +
        '    int L = 2 * i + 1, R = 2 * i + 2;\n' +
        '    if (L < n && arr[i] < arr[L]) return false;\n' +
        '    if (R < n && arr[i] < arr[R]) return false;\n' +
        '  }\n' +
        '  return true;\n' +
        '}',
      solutionJs:
        'function isMaxHeap(arr) {\n' +
        '  const n = arr.length;\n' +
        '  for (let i = 0; i < Math.trunc(n / 2); i++) {\n' +
        '    const L = 2 * i + 1, R = 2 * i + 2;\n' +
        '    if (L < n && arr[i] < arr[L]) return false;\n' +
        '    if (R < n && arr[i] < arr[R]) return false;\n' +
        '  }\n' +
        '  return true;\n' +
        '}',
      testCases: [
        { label: 'Max-Heap hợp lệ (CK201)', inputDisplay: '[29,20,10,15,18,9,5,13,2,4,15]', arr: [29,20,10,15,18,9,5,13,2,4,15], expected: true },
        { label: 'Vi phạm ở nút nội [2]', inputDisplay: '[99,66,59,57,55,13,67]', arr: [99,66,59,57,55,13,67], expected: false },
        { label: 'Mảng tăng dần (không phải Max-Heap)', inputDisplay: '[1,2,3,4,5]', arr: [1,2,3,4,5], expected: false },
        { label: 'Bằng nhau hợp lệ', inputDisplay: '[10,10,10,10]', arr: [10,10,10,10], expected: true },
        { label: 'Mảng 1 phần tử', inputDisplay: '[7]', arr: [7], expected: true }
      ],
      evaluateCase(fn, tc, h) {
        const act = Boolean(fn(h.vec(tc.arr)));
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    },
    {
      id: 'code-hp-reheapdown',
      moduleId: 'heap',
      title: 'reHeapDown(arr, n, idx) — Cài đặt ReHeapDown chuẩn Max-Heap',
      source: 'Lab 4 Heap (HK211 & HK241)',
      difficulty: 'Trung bình',
      expectedBigO: 'Time O(log n) · Space O(1)',
      fnName: 'reHeapDown',
      prompt:
        'Cho mảng `arr` kích thước `n` và vị trí `idx` có thể đang vi phạm tính chất Max-Heap so với 2 cây con (vốn đã là Max-Heap).\n' +
        'Viết hàm `void reHeapDown(vector<int>& arr, int n, int idx)` đẩy phần tử `arr[idx]` chìm dần xuống đúng vị trí (luôn đổi với con **lớn hơn**!).',
      hint: 'Trong vòng `while (true)`: đặt `L = 2*idx + 1, R = 2*idx + 2, best = idx`. Nếu `L < n && arr[L] > arr[best]` gán `best = L`; tương tự với `R`. Nếu `best != idx` thì `swap(arr[idx], arr[best]); idx = best;` ngược lại `break;`.',
      starterCpp:
        'void reHeapDown(vector<int>& arr, int n, int idx) {\n' +
        '  // Đẩy phần tử tại idx chìm xuống đúng vị trí Max-Heap\n' +
        '  \n' +
        '}',
      starterJs:
        'function reHeapDown(arr, n, idx) {\n' +
        '  \n' +
        '}',
      solutionCpp:
        'void reHeapDown(vector<int>& arr, int n, int idx) {\n' +
        '  while (true) {\n' +
        '    int L = 2 * idx + 1, R = 2 * idx + 2, best = idx;\n' +
        '    if (L < n && arr[L] > arr[best]) best = L;\n' +
        '    if (R < n && arr[R] > arr[best]) best = R;\n' +
        '    if (best != idx) {\n' +
        '      swap(arr[idx], arr[best]);\n' +
        '      idx = best;\n' +
        '    } else break;\n' +
        '  }\n' +
        '}',
      solutionJs:
        'function reHeapDown(arr, n, idx) {\n' +
        '  while (true) {\n' +
        '    const L = 2 * idx + 1, R = 2 * idx + 2;\n' +
        '    let best = idx;\n' +
        '    if (L < n && arr[L] > arr[best]) best = L;\n' +
        '    if (R < n && arr[R] > arr[best]) best = R;\n' +
        '    if (best !== idx) { const t = arr[idx]; arr[idx] = arr[best]; arr[best] = t; idx = best; }\n' +
        '    else break;\n' +
        '  }\n' +
        '}',
      testCases: [
        { label: 'Chìm sâu 2 tầng từ gốc', inputDisplay: '[1,15,10,8,7], n=5, idx=0', arr: [1,15,10,8,7], n: 5, idx: 0, expected: [15,8,10,1,7] },
        { label: 'CK202 DT Q6 sau xóa 25', inputDisplay: '[12,14,16,13,10,8], n=6, idx=0', arr: [12,14,16,13,10,8], n: 6, idx: 0, expected: [16,14,12,13,10,8] },
        { label: 'Bước 1 Floyd CK231 Q13', inputDisplay: '[1,3,5,4,6,11,10,8,7,13,15], n=11, idx=4', arr: [1,3,5,4,6,11,10,8,7,13,15], n: 11, idx: 4, expected: [1,3,5,4,15,11,10,8,7,13,6] },
        { label: 'Đã thỏa Max-Heap (không đổi)', inputDisplay: '[50,30,40,10,20], n=5, idx=0', arr: [50,30,40,10,20], n: 5, idx: 0, expected: [50,30,40,10,20] },
        { label: 'Chỉ có 1 con trái (R >= n)', inputDisplay: '[5,20], n=2, idx=0', arr: [5,20], n: 2, idx: 0, expected: [20,5] }
      ],
      evaluateCase(fn, tc, h) {
        const v = h.vec(tc.arr);
        fn(v, tc.n, tc.idx);
        const act = Array.from(v);
        return { pass: deepEq(act, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
      }
    },

    /* ======================================================================
       BÀI 9: ĐỒ THỊ (GRAPH ALGORITHMS — 2 BÀI)
       ====================================================================== */
    {
      id: 'code-gr-bfs',
      moduleId: 'graph',
      title: 'bfsOrder(V, adj, start) — Duyệt Đồ thị theo Chiều rộng (BFS)',
      source: 'Lab 5 Graph & CK231 Q18',
      difficulty: 'Cơ bản',
      expectedBigO: 'Time O(V + E) · Space O(V)',
      fnName: 'bfsOrder',
      prompt:
        'Cho đồ thị `V` đỉnh đánh số `0 .. V - 1` biểu diễn bằng danh sách kề `vector<vector<int>>& adj` (các đỉnh kề đã sắp tăng dần) và đỉnh xuất phát `start`.\n' +
        'Viết hàm `vector<int> bfsOrder(int V, vector<vector<int>>& adj, int start)` trả về mảng **thứ tự các đỉnh được duyệt qua bằng BFS** (dùng `queue<int>`).\n\n' +
        '- **Ví dụ:** `0→{1,2}`, `1→{4}`, `2→{3,4}`, `3→{4,5}`, `4→{0,1}`, `5→∅`, `start = 0` ⇒ **`[0, 1, 2, 4, 3, 5]`** (chính là `CK231 Q18` `A B C E D F`!).',
      hint: 'Khởi tạo `vector<bool> vis(V, false); queue<int> q;`. Gán **`vis[start] = true; q.push(start);`** trước vòng `while`. Mỗi khi lấy `u` ra đẩy vào `order`, duyệt `v` trong `adj[u]`: nếu `!vis[v]` thì đánh dấu `vis[v] = true` NGAY lúc `q.push(v)`!',
      starterCpp:
        'vector<int> bfsOrder(int V, vector<vector<int>>& adj, int start) {\n' +
        '  vector<int> order;\n' +
        '  // Dùng queue<int> & vector<bool> vis(V, false) để duyệt BFS\n' +
        '  return order;\n' +
        '}',
      starterJs:
        'function bfsOrder(V, adj, start) {\n' +
        '  const order = [];\n' +
        '  return order;\n' +
        '}',
      solutionCpp:
        'vector<int> bfsOrder(int V, vector<vector<int>>& adj, int start) {\n' +
        '  vector<int> order;\n' +
        '  vector<bool> vis(V, false);\n' +
        '  queue<int> q;\n' +
        '  vis[start] = true;\n' +
        '  q.push(start);\n' +
        '  while (!q.empty()) {\n' +
        '    int u = q.front(); q.pop();\n' +
        '    order.push_back(u);\n' +
        '    for (int v : adj[u]) {\n' +
        '      if (!vis[v]) {\n' +
        '        vis[v] = true;\n' +
        '        q.push(v);\n' +
        '      }\n' +
        '    }\n' +
        '  }\n' +
        '  return order;\n' +
        '}',
      solutionJs:
        'function bfsOrder(V, adj, start) {\n' +
        '  const order = [], vis = new Array(V).fill(false), q = [start];\n' +
        '  vis[start] = true;\n' +
        '  while (q.length) {\n' +
        '    const u = q.shift();\n' +
        '    order.push(u);\n' +
        '    for (const v of adj[u]) {\n' +
        '      if (!vis[v]) { vis[v] = true; q.push(v); }\n' +
        '    }\n' +
        '  }\n' +
        '  return order;\n' +
        '}',
      testCases: [
        { label: 'Đề CK231 Q18 (A→F)', inputDisplay: 'V=6, adj=[[1,2],[4],[3,4],[4,5],[0,1],[]], start=0', V: 6, adj: [[1,2],[4],[3,4],[4,5],[0,1],[]], start: 0, expected: [0,1,2,4,3,5] },
        { label: 'Đồ thị vô hướng 5 đỉnh', inputDisplay: 'V=5, 0-1,0-2,1-3,2-4, start=0', V: 5, adj: [[1,2],[0,3],[0,4],[1],[2]], start: 0, expected: [0,1,2,3,4] },
        { label: 'Đồ thị không liên thông', inputDisplay: 'V=4, 0-1, 2-3, start=0', V: 4, adj: [[1],[0],[3],[2]], start: 0, expected: [0,1] },
        { label: 'Đỉnh cô lập', inputDisplay: 'V=3, adj=[[],[],[]], start=1', V: 3, adj: [[],[],[]], start: 1, expected: [1] },
        { label: 'Có chu trình 0→1→2→0', inputDisplay: 'V=3, 0→1→2→0, start=0', V: 3, adj: [[1],[2],[0]], start: 0, expected: [0,1,2] }
      ],
      evaluateCase(fn, tc, h) {
        const res = fn(tc.V, h.vec2d(tc.adj), tc.start);
        const act = Array.from(res || []);
        return { pass: deepEq(act, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
      }
    },
    {
      id: 'code-gr-cycle',
      moduleId: 'graph',
      title: 'isCyclicDirected(V, adj) — Phát hiện Chu trình Đồ thị Có hướng (DFS 3 màu)',
      source: 'Lab 5 Graph (HK241) – Bài kinh điển',
      difficulty: 'Nâng cao',
      expectedBigO: 'Time O(V + E) · Space O(V)',
      fnName: 'isCyclicDirected',
      prompt:
        'Cho đồ thị **có hướng** `V` đỉnh (`0 .. V - 1`) dưới dạng danh sách kề `adj`.\n' +
        'Viết hàm `bool isCyclicDirected(int V, vector<vector<int>>& adj)` trả về `true` nếu đồ thị **có chứa ít nhất 1 chu trình có hướng**, ngược lại trả về `false` (DAG).\n\n' +
        '- **Bẫy quan trọng:** Đồ thị `0→1, 0→2, 1→2` (hình thoi/tam giác 1 chiều) **KHÔNG** có chu trình! Phải dùng **DFS 3 trạng thái** (`0` chưa thăm, `1` đang trên stack đệ quy, `2` đã xong), KHÔNG được dùng 1 mảng `visited` 2 trạng thái!',
      hint: 'Tạo `vector<int> color(V, 0)`. Trong `dfsCycle(u, adj, color)`: gán `color[u] = 1`; duyệt `v` trong `adj[u]`, nếu `color[v] == 1` trả `true`, nếu `color[v] == 0 && dfsCycle(...)` trả `true`; xong vòng `for` gán `color[u] = 2`! Chạy vòng lặp cho mọi đỉnh `0..V-1` để không bỏ sót thành phần không liên thông.',
      starterCpp:
        'bool dfsCycle(int u, vector<vector<int>>& adj, vector<int>& color) {\n' +
        '  // color: 0 = chưa thăm, 1 = đang trên đường đi, 2 = đã xong\n' +
        '  return false;\n' +
        '}\n' +
        'bool isCyclicDirected(int V, vector<vector<int>>& adj) {\n' +
        '  vector<int> color(V, 0);\n' +
        '  for (int i = 0; i < V; i++)\n' +
        '    if (color[i] == 0 && dfsCycle(i, adj, color)) return true;\n' +
        '  return false;\n' +
        '}',
      starterJs:
        'function isCyclicDirected(V, adj) {\n' +
        '  const color = new Array(V).fill(0);\n' +
        '  return false;\n' +
        '}',
      solutionCpp:
        'bool dfsCycle(int u, vector<vector<int>>& adj, vector<int>& color) {\n' +
        '  color[u] = 1;\n' +
        '  for (int v : adj[u]) {\n' +
        '    if (color[v] == 1) return true;\n' +
        '    if (color[v] == 0 && dfsCycle(v, adj, color)) return true;\n' +
        '  }\n' +
        '  color[u] = 2;\n' +
        '  return false;\n' +
        '}\n' +
        'bool isCyclicDirected(int V, vector<vector<int>>& adj) {\n' +
        '  vector<int> color(V, 0);\n' +
        '  for (int i = 0; i < V; i++) {\n' +
        '    if (color[i] == 0 && dfsCycle(i, adj, color)) return true;\n' +
        '  }\n' +
        '  return false;\n' +
        '}',
      solutionJs:
        'function isCyclicDirected(V, adj) {\n' +
        '  const color = new Array(V).fill(0);\n' +
        '  function dfs(u) {\n' +
        '    color[u] = 1;\n' +
        '    for (const v of adj[u]) {\n' +
        '      if (color[v] === 1) return true;\n' +
        '      if (color[v] === 0 && dfs(v)) return true;\n' +
        '    }\n' +
        '    color[u] = 2;\n' +
        '    return false;\n' +
        '  }\n' +
        '  for (let i = 0; i < V; i++) if (color[i] === 0 && dfs(i)) return true;\n' +
        '  return false;\n' +
        '}',
      testCases: [
        { label: 'Bẫy Cross-Edge DAG (0→1,0→2,1→2)', inputDisplay: 'V=3, 0→1, 0→2, 1→2', V: 3, adj: [[1,2],[2],[]], expected: false },
        { label: 'Chu trình 3 đỉnh (0→1→2→0)', inputDisplay: 'V=3, 0→1→2→0', V: 3, adj: [[1],[2],[0]], expected: true },
        { label: 'Chu trình ở thành phần tách rời', inputDisplay: 'V=5, 0→1, 2→3→4→2', V: 5, adj: [[1],[],[3],[4],[2]], expected: true },
        { label: 'Khuyên tự trỏ (Self-loop 1→1)', inputDisplay: 'V=2, 0→1, 1→1', V: 2, adj: [[1],[1]], expected: true },
        { label: 'DAG 4 đỉnh thẳng', inputDisplay: 'V=4, 0→1→2→3', V: 4, adj: [[1],[2],[3],[]], expected: false }
      ],
      evaluateCase(fn, tc, h) {
        const act = Boolean(fn(tc.V, h.vec2d(tc.adj)));
        return { pass: act === tc.expected, expectedDisplay: String(tc.expected), actualDisplay: String(act) };
      }
    }
  ];

  global.DSACodingExercises = {
    PROBLEMS,
    getByModule(moduleId) {
      return PROBLEMS.filter(p => p.moduleId === moduleId);
    },
    getById(id) {
      return PROBLEMS.find(p => p.id === id) || null;
    }
  };
})(window);
