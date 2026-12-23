/* ==========================================================================
   DSA Visual Studio — Automated Test Suites for ALL 12 Tab-2 Coding/Essay Questions
   20 Runnable Sub-Tasks × 5 Testcases = 100 Automated Offline Testcases (C++ & JS)!
   Covers 100% of every `qtype === 'coding'` question in ExamBank.QUESTIONS.
   Exposes window.DSAExamCodingTests.
   ========================================================================== */
(function (global) {
  'use strict';

  function deepEq(a, b) {
    return global.DSACodeRunner ? global.DSACodeRunner.deepEqual(a, b) : JSON.stringify(a) === JSON.stringify(b);
  }
  function fmt(v) {
    return global.DSACodeRunner ? global.DSACodeRunner.formatVal(v) : JSON.stringify(v);
  }
  function makeStrLeaf(txt) {
    const StrNode = global.DSACodeRunner.StrNode;
    return new StrNode(txt, 0, 0, null, null);
  }
  function makeStrConcat(left, right) {
    const StrNode = global.DSACodeRunner.StrNode;
    const lenOf = (u) => (!u ? 0 : (u.data !== null && u.data !== undefined ? u.data.length : (u.lLen + u.rLen)));
    return new StrNode(null, lenOf(left), lenOf(right), left, right);
  }
  function flattenStrTree(u) {
    if (!u) return '';
    if (u.data !== null && u.data !== undefined) return String(u.data);
    return flattenStrTree(u.left) + flattenStrTree(u.right);
  }
  function isValidMaxHeap(arr) {
    for (let i = 0; i < arr.length; i++) {
      const l = 2 * i + 1, r = 2 * i + 2;
      if (l < arr.length && arr[i] < arr[l]) return false;
      if (r < arr.length && arr[i] < arr[r]) return false;
    }
    return true;
  }

  /* Map: examQuestionId -> Array of runnable coding tasks (1 or 2 parts per exam question) */
  const BY_EXAM_QID = {
    /* 1. CK HK221 Q42-43: height(pRoot) & checkBST(pRoot, pLeft, pRight) */
    'ck221-q42-43': [
      {
        id: 'ex-ck221-height',
        label: 'Câu 42: height(root)',
        fnName: 'height',
        expectedBigO: 'Time O(n) · Space O(h)',
        spec: 'Viết hàm `int height(TreeNode* pRoot)` trả về **chiều cao 1-based** chuẩn CO2003 (cây rỗng = `0`, cây 1 nút = `1`).',
        starterCpp:
          'int height(TreeNode* pRoot) {\n' +
          '  // Điền code tính chiều cao cây nhị phân (rỗng = 0, 1 nút = 1)\n' +
          '  return 0;\n' +
          '}',
        starterJs:
          'function height(pRoot) {\n' +
          '  return 0;\n' +
          '}',
        solutionCpp:
          'int height(TreeNode* pRoot) {\n' +
          '  if (pRoot == nullptr) return 0;\n' +
          '  return 1 + max(height(pRoot->left), height(pRoot->right));\n' +
          '}',
        solutionJs:
          'function height(pRoot) {\n' +
          '  if (!pRoot) return 0;\n' +
          '  return 1 + Math.max(height(pRoot.left), height(pRoot.right));\n' +
          '}',
        testCases: [
          { label: 'Cây rỗng (NULL)', inputDisplay: 'NULL', tree: 'N', expected: 0 },
          { label: 'Cây 1 nút', inputDisplay: '10', tree: '10', expected: 1 },
          { label: 'Cây cân bằng H=3', inputDisplay: '50(30(20,40),70(60,80))', tree: '50(30(20,40),70(60,80))', expected: 3 },
          { label: 'Cây xiên trái H=4', inputDisplay: '4(3(2(1,N),N),N)', tree: '4(3(2(1,N),N),N)', expected: 4 },
          { label: 'Cây lệch phải H=4', inputDisplay: '10(5,20(N,30(25,N)))', tree: '10(5,20(N,30(25,N)))', expected: 4 }
        ],
        evaluateCase(fn, tc, h) {
          const root = h.buildTreeFromBracket(tc.tree);
          const act = fn(root);
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      },
      {
        id: 'ex-ck221-checkbst',
        label: 'Câu 43: checkBST(root, pLeft, pRight)',
        fnName: 'checkBST',
        expectedBigO: 'Time O(n) · Space O(h)',
        spec: 'Viết hàm `bool checkBST(TreeNode* pRoot, TreeNode* pLeft = nullptr, TreeNode* pRight = nullptr)` kiểm tra BST toàn cục bằng 2 con trỏ cận (`pLeft < pRoot < pRight`).',
        starterCpp:
          'bool checkBST(TreeNode* pRoot, TreeNode* pLeft = nullptr, TreeNode* pRight = nullptr) {\n' +
          '  // Kiểm tra pRoot->val với pLeft->val và pRight->val rồi đệ quy 2 nhánh\n' +
          '  return false;\n' +
          '}',
        starterJs:
          'function checkBST(pRoot, pLeft = null, pRight = null) {\n' +
          '  return false;\n' +
          '}',
        solutionCpp:
          'bool checkBST(TreeNode* pRoot, TreeNode* pLeft = nullptr, TreeNode* pRight = nullptr) {\n' +
          '  if (!pRoot) return true;\n' +
          '  if (pLeft  && pRoot->val <= pLeft->val)  return false;\n' +
          '  if (pRight && pRoot->val >= pRight->val) return false;\n' +
          '  return checkBST(pRoot->left, pLeft, pRoot) && checkBST(pRoot->right, pRoot, pRight);\n' +
          '}',
        solutionJs:
          'function checkBST(pRoot, pLeft = null, pRight = null) {\n' +
          '  if (!pRoot) return true;\n' +
          '  if (pLeft && pRoot.val <= pLeft.val) return false;\n' +
          '  if (pRight && pRoot.val >= pRight.val) return false;\n' +
          '  return checkBST(pRoot.left, pLeft, pRoot) && checkBST(pRoot.right, pRoot, pRight);\n' +
          '}',
        testCases: [
          { label: 'BST chuẩn cân bằng', inputDisplay: '50(30(20,40),70(60,80))', tree: '50(30(20,40),70(60,80))', expected: true },
          { label: 'Bẫy toàn cục (12 > 10 ở nhánh trái!)', inputDisplay: '10(5(2,12),15)', tree: '10(5(2,12),15)', expected: false },
          { label: 'Bẫy trùng khóa (5 == 5)', inputDisplay: '5(5,8)', tree: '5(5,8)', expected: false },
          { label: 'Cây rỗng = BST hợp lệ', inputDisplay: 'NULL', tree: 'N', expected: true },
          { label: 'Bẫy nhánh phải chứa 45 < 50', inputDisplay: '50(30,70(45,80))', tree: '50(30,70(45,80))', expected: false }
        ],
        evaluateCase(fn, tc, h) {
          const root = h.buildTreeFromBracket(tc.tree);
          const act = Boolean(fn(root, null, null));
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      }
    ],

    /* 2. CK HK221 Q51-53: Harmony ConcatStringTree (getRecr & reverseRecr) */
    'ck221-q51': [
      {
        id: 'ex-ck221-getrecr',
        label: 'Câu 51: getRecr(root, index)',
        fnName: 'getRecr',
        expectedBigO: 'Time O(h) · Space O(h)',
        spec: 'Cho `struct StrNode { string data; int lLen, rLen; StrNode *left, *right; };` (nút lá có `left == nullptr && right == nullptr`). Viết `char getRecr(StrNode* root, int index)` trả về ký tự tại vị trí `index` (0-based).',
        starterCpp:
          'char getRecr(StrNode* root, int index) {\n' +
          '  // Nếu là lá -> trả về root->data[index]; ngược lại so sánh index với root->lLen\n' +
          '  return \'?\';\n' +
          '}',
        starterJs:
          'function getRecr(root, index) {\n' +
          '  return "?";\n' +
          '}',
        solutionCpp:
          'char getRecr(StrNode* root, int index) {\n' +
          '  if (root->left == nullptr && root->right == nullptr) return root->data[index];\n' +
          '  if (index < root->lLen) return getRecr(root->left, index);\n' +
          '  return getRecr(root->right, index - root->lLen);\n' +
          '}',
        solutionJs:
          'function getRecr(root, index) {\n' +
          '  if (!root.left && !root.right) return root.data[index];\n' +
          '  if (index < root.lLen) return getRecr(root.left, index);\n' +
          '  return getRecr(root.right, index - root.lLen);\n' +
          '}',
        testCases: [
          { label: 'Ký tự đầu tiên (idx=0)', inputDisplay: 'concat("Hello_","World"), idx=0', parts: ['Hello_', 'World'], idx: 0, expected: 'H' },
          { label: 'Ranh giới cuối trái (idx=5)', inputDisplay: 'concat("Hello_","World"), idx=5', parts: ['Hello_', 'World'], idx: 5, expected: '_' },
          { label: 'Đầu nhánh phải (idx=6)', inputDisplay: 'concat("Hello_","World"), idx=6', parts: ['Hello_', 'World'], idx: 6, expected: 'W' },
          { label: 'Cây 3 lá sâu (idx=7)', inputDisplay: '(("DSA"+"_")+"2026"), idx=7', parts: ['DSA', '_', '2026'], idx: 7, expected: '6' },
          { label: 'Nút lá đơn (idx=2)', inputDisplay: '"HCMUT", idx=2', parts: ['HCMUT'], idx: 2, expected: 'M' }
        ],
        evaluateCase(fn, tc) {
          let root = makeStrLeaf(tc.parts[0]);
          for (let i = 1; i < tc.parts.length; i++) root = makeStrConcat(root, makeStrLeaf(tc.parts[i]));
          const act = String(fn(root, tc.idx));
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      },
      {
        id: 'ex-ck221-reverserecr',
        label: 'Câu 53: reverseRecr(root)',
        fnName: 'reverseRecr',
        expectedBigO: 'Time O(n + L) · Space O(n)',
        spec: 'Viết `StrNode* reverseRecr(StrNode* root)` tạo cây `StrNode` mới biểu diễn chuỗi **đảo ngược hoàn toàn** (đảo cả chuỗi tại lá lẫn hoán đổi cặp `(left, right)` và `(lLen, rLen)`!).',
        starterCpp:
          'StrNode* reverseRecr(StrNode* root) {\n' +
          '  // Gợi ý: nếu nút lá -> đảo chuỗi root->data; nếu nút trong -> new StrNode(nullptr, rLen, lLen, rev(right), rev(left))\n' +
          '  return nullptr;\n' +
          '}',
        starterJs:
          'function reverseRecr(root) {\n' +
          '  return null;\n' +
          '}',
        solutionCpp:
          'StrNode* reverseRecr(StrNode* root) {\n' +
          '  if (root == nullptr) return nullptr;\n' +
          '  if (root->left == nullptr && root->right == nullptr) {\n' +
          '    string rev = "";\n' +
          '    for (int i = (int)root->data.size() - 1; i >= 0; i--) rev += root->data[i];\n' +
          '    return new StrNode(rev, 0, 0, nullptr, nullptr);\n' +
          '  }\n' +
          '  return new StrNode(nullptr, root->rLen, root->lLen, reverseRecr(root->right), reverseRecr(root->left));\n' +
          '}',
        solutionJs:
          'function reverseRecr(root) {\n' +
          '  if (!root) return null;\n' +
          '  if (!root.left && !root.right) {\n' +
          '    const rev = root.data.split("").reverse().join("");\n' +
          '    return new StrNode(rev, 0, 0, null, null);\n' +
          '  }\n' +
          '  return new StrNode(null, root.rLen, root.lLen, reverseRecr(root.right), reverseRecr(root.left));\n' +
          '}',
        testCases: [
          { label: '2 lá cơ bản', inputDisplay: 'concat("Hello_","World")', parts: ['Hello_', 'World'], expected: 'dlroW_olleH' },
          { label: '3 lá lồng nhau', inputDisplay: '(("AB"+"CDE")+"FG")', parts: ['AB', 'CDE', 'FG'], expected: 'GFEDCBA' },
          { label: '1 lá duy nhất', inputDisplay: '"CO2003"', parts: ['CO2003'], expected: '3002OC' },
          { label: 'Chuỗi đối xứng', inputDisplay: 'concat("ab","ba")', parts: ['ab', 'ba'], expected: 'abba' },
          { label: 'Cây rỗng (NULL)', inputDisplay: 'NULL', parts: [], expected: '' }
        ],
        evaluateCase(fn, tc) {
          let root = null;
          if (tc.parts.length) {
            root = makeStrLeaf(tc.parts[0]);
            for (let i = 1; i < tc.parts.length; i++) root = makeStrConcat(root, makeStrLeaf(tc.parts[i]));
          }
          const outTree = fn(root);
          const actStr = flattenStrTree(outTree);
          // Also check lLen/rLen swapped properly on non-leaf root
          let lenOk = true;
          if (root && !root.data && outTree) {
            lenOk = outTree.lLen === root.rLen && outTree.rLen === root.lLen;
          }
          const pass = actStr === tc.expected && lenOk;
          return { pass, expectedDisplay: fmt(tc.expected), actualDisplay: lenOk ? fmt(actStr) : `${fmt(actStr)} (sai lLen/rLen!)` };
        }
      }
    ],

    /* 3. CK HK201 Q18-19: inAnnulus (BST) & buildMaxHeap O(N) */
    'ck201-q18-19': [
      {
        id: 'ex-ck201-annulus',
        label: 'Câu 18b: countInAnnulus(root, rSq, RSq)',
        fnName: 'countInAnnulus',
        expectedBigO: 'Time O(h + k) · Space O(h)',
        spec: 'Mỗi nút trong BST lưu bình phương khoảng cách $d^2 = x^2 + y^2$ (`root->val`). Viết `int countInAnnulus(TreeNode* root, int rSq, int RSq)` đếm số điểm nằm chặt trong hình vành khăn $r^2 < d^2 < R^2$ (cắt nhánh nhờ bất biến BST!).',
        starterCpp:
          'int countInAnnulus(TreeNode* root, int rSq, int RSq) {\n' +
          '  // Đếm các nút có rSq < root->val < RSq, cắt nhánh trái nếu val <= rSq, phải nếu val >= RSq\n' +
          '  return 0;\n' +
          '}',
        starterJs:
          'function countInAnnulus(root, rSq, RSq) {\n' +
          '  return 0;\n' +
          '}',
        solutionCpp:
          'int countInAnnulus(TreeNode* root, int rSq, int RSq) {\n' +
          '  if (!root) return 0;\n' +
          '  if (root->val <= rSq) return countInAnnulus(root->right, rSq, RSq);\n' +
          '  if (root->val >= RSq) return countInAnnulus(root->left, rSq, RSq);\n' +
          '  return 1 + countInAnnulus(root->left, rSq, RSq) + countInAnnulus(root->right, rSq, RSq);\n' +
          '}',
        solutionJs:
          'function countInAnnulus(root, rSq, RSq) {\n' +
          '  if (!root) return 0;\n' +
          '  if (root.val <= rSq) return countInAnnulus(root.right, rSq, RSq);\n' +
          '  if (root.val >= RSq) return countInAnnulus(root.left, rSq, RSq);\n' +
          '  return 1 + countInAnnulus(root.left, rSq, RSq) + countInAnnulus(root.right, rSq, RSq);\n' +
          '}',
        testCases: [
          { label: 'Đoạn mở (10, 50)', inputDisplay: 'BST(25(10(4,18),40(30,65))), (10, 50)', tree: '25(10(4,18),40(30,65))', r: 10, R: 50, expected: 4 },
          { label: 'Bẫy biên mở (10 & 40 bị loại!)', inputDisplay: 'BST(25(10(4,18),40(30,65))), (10, 40)', tree: '25(10(4,18),40(30,65))', r: 10, R: 40, expected: 3 },
          { label: 'Không có điểm nào', inputDisplay: 'BST(25(10,40)), (50, 100)', tree: '25(10,40)', r: 50, R: 100, expected: 0 },
          { label: 'Lấy toàn bộ cây', inputDisplay: 'BST(25(10(4,18),40(30,65))), (0, 100)', tree: '25(10(4,18),40(30,65))', r: 0, R: 100, expected: 7 },
          { label: 'Cây rỗng', inputDisplay: 'NULL, (1, 10)', tree: 'N', r: 1, R: 10, expected: 0 }
        ],
        evaluateCase(fn, tc, h) {
          const root = h.buildTreeFromBracket(tc.tree);
          const act = fn(root, tc.r, tc.R);
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      },
      {
        id: 'ex-ck201-buildheap',
        label: 'Câu 19a: buildMaxHeap(arr) O(N)',
        fnName: 'buildMaxHeap',
        expectedBigO: 'Time O(N) · Space O(1)',
        spec: 'Viết `vector<int> buildMaxHeap(vector<int> arr)` biến mảng bất kỳ thành **Max-Heap hợp lệ** (chuẩn Floyd `i = n/2 - 1` về `0`, $O(N)$) và trả về mảng kết quả.',
        starterCpp:
          'vector<int> buildMaxHeap(vector<int> arr) {\n' +
          '  // Chạy reHeapDown từ i = n / 2 - 1 về 0\n' +
          '  return arr;\n' +
          '}',
        starterJs:
          'function buildMaxHeap(arr) {\n' +
          '  return arr;\n' +
          '}',
        solutionCpp:
          'void siftDown(vector<int>& a, int n, int i) {\n' +
          '  int largest = i, l = 2 * i + 1, r = 2 * i + 2;\n' +
          '  if (l < n && a[l] > a[largest]) largest = l;\n' +
          '  if (r < n && a[r] > a[largest]) largest = r;\n' +
          '  if (largest != i) { swap(a[i], a[largest]); siftDown(a, n, largest); }\n' +
          '}\n' +
          'vector<int> buildMaxHeap(vector<int> arr) {\n' +
          '  int n = arr.size();\n' +
          '  for (int i = n / 2 - 1; i >= 0; i--) siftDown(arr, n, i);\n' +
          '  return arr;\n' +
          '}',
        solutionJs:
          'function buildMaxHeap(arr) {\n' +
          '  const n = arr.length;\n' +
          '  function sift(i) {\n' +
          '    let lg = i, l = 2 * i + 1, r = 2 * i + 2;\n' +
          '    if (l < n && arr[l] > arr[lg]) lg = l;\n' +
          '    if (r < n && arr[r] > arr[lg]) lg = r;\n' +
          '    if (lg !== i) { const t = arr[i]; arr[i] = arr[lg]; arr[lg] = t; sift(lg); }\n' +
          '  }\n' +
          '  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) sift(i);\n' +
          '  return arr;\n' +
          '}',
        testCases: [
          { label: 'Dãy CK231 Q13', inputDisplay: '[1,3,5,4,6,11,10,8,7,13,15]', arr: [1,3,5,4,6,11,10,8,7,13,15], expectedDisplay: 'Max-Heap hợp lệ (gốc = 15)' },
          { label: 'Dãy tăng dần 1..7', inputDisplay: '[1,2,3,4,5,6,7]', arr: [1,2,3,4,5,6,7], expectedDisplay: 'Max-Heap hợp lệ (gốc = 7)' },
          { label: 'Có số âm', inputDisplay: '[-10,-3,5,0,-1,8]', arr: [-10,-3,5,0,-1,8], expectedDisplay: 'Max-Heap hợp lệ (gốc = 8)' },
          { label: 'Phần tử trùng lặp', inputDisplay: '[4,9,4,9,2]', arr: [4,9,4,9,2], expectedDisplay: 'Max-Heap hợp lệ (gốc = 9)' },
          { label: 'Mảng 1 phần tử', inputDisplay: '[42]', arr: [42], expectedDisplay: '[42]' }
        ],
        evaluateCase(fn, tc, h) {
          const out = Array.from(fn(h.vec([...tc.arr])) || []);
          const sameMultiset = deepEq([...out].sort((a, b) => a - b), [...tc.arr].sort((a, b) => a - b));
          const ok = sameMultiset && isValidMaxHeap(out);
          return {
            pass: ok,
            expectedDisplay: tc.expectedDisplay,
            actualDisplay: `${fmt(out)} (${ok ? 'Max-Heap ✓' : 'KHÔNG hợp lệ ✗'})`
          };
        }
      }
    ],

    /* 4. CK HK211 Q26: ExpTree::isSymmetric() */
    'ck211-q26-27': [
      {
        id: 'ex-ck211-sym',
        label: 'Câu 26: isSymmetricExp(root)',
        fnName: 'isSymmetricExp',
        expectedBigO: 'Time O(n log n) · Space O(h)',
        spec: 'Cho cây biểu thức `TreeNode* root` (`root->val` chứa toán tử/toán hạng). Một cây biểu thức $A \\oplus B$ là **đối xứng chuẩn CK211 Q26** nếu: (1) rỗng hoặc là lá, HOẶC (2) 2 cây con `left` và `right` **giống hệt nhau từng nút (`sameTree`)** VÀ cả hai đều đối xứng! *(VD: `(1+1)*(1+1)` → `true`; `(1+2)*(2+1)` → `false`!)*',
        starterCpp:
          'bool isSymmetricExp(TreeNode* root) {\n' +
          '  // Gợi ý: viết helper isIdentical(a, b) kiểm tra 2 cây con giống hệt nhau!\n' +
          '  return false;\n' +
          '}',
        starterJs:
          'function isSymmetricExp(root) {\n' +
          '  return false;\n' +
          '}',
        solutionCpp:
          'bool isIdentical(TreeNode* a, TreeNode* b) {\n' +
          '  if (!a && !b) return true;\n' +
          '  if (!a || !b || a->val != b->val) return false;\n' +
          '  return isIdentical(a->left, b->left) && isIdentical(a->right, b->right);\n' +
          '}\n' +
          'bool isSymmetricExp(TreeNode* root) {\n' +
          '  if (!root) return true;\n' +
          '  if (!root->left && !root->right) return true;\n' +
          '  return isIdentical(root->left, root->right) &&\n' +
          '         isSymmetricExp(root->left) && isSymmetricExp(root->right);\n' +
          '}',
        solutionJs:
          'function isSymmetricExp(root) {\n' +
          '  function same(a, b) {\n' +
          '    if (!a && !b) return true;\n' +
          '    if (!a || !b || a.val !== b.val) return false;\n' +
          '    return same(a.left, b.left) && same(a.right, b.right);\n' +
          '  }\n' +
          '  if (!root || (!root.left && !root.right)) return true;\n' +
          '  return same(root.left, root.right) && isSymmetricExp(root.left) && isSymmetricExp(root.right);\n' +
          '}',
        testCases: [
          { label: 'Ví dụ đề: (1+1)*(1+1)', inputDisplay: '*(+(1,1),+(1,1))', tree: '*(+(1,1),+(1,1))', expected: true },
          { label: 'Bẫy đề: (1+2)*(2+1) -> FALSE!', inputDisplay: '*(+(1,2),+(2,1))', tree: '*(+(1,2),+(2,1))', expected: false },
          { label: 'Bẫy sâu: (1+2)*(1+2) -> FALSE (1+2 không đx!)', inputDisplay: '*(+(1,2),+(1,2))', tree: '*(+(1,2),+(1,2))', expected: false },
          { label: '1 nút lá duy nhất (5)', inputDisplay: '5', tree: '5', expected: true },
          { label: 'Cây đối xứng 3 tầng', inputDisplay: '+(+(2,2),+(2,2))', tree: '+(+(2,2),+(2,2))', expected: true }
        ],
        evaluateCase(fn, tc, h) {
          const root = h.buildTreeFromBracket(tc.tree);
          const act = Boolean(fn(root));
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      }
    ],

    /* 5. CK HK182 C3 + D3: maxNode(root) & replaceHeap(arr, idx, val) */
    'ck182-e3': [
      {
        id: 'ex-ck182-maxnode',
        label: 'Câu C3: maxNodeVal(root)',
        fnName: 'maxNodeVal',
        expectedBigO: 'Time O(h) · Space O(1)',
        spec: 'Viết `int maxNodeVal(TreeNode* root)` tìm giá trị **lớn nhất** trên BST bằng vòng lặp $O(h)$ thời gian, $O(1)$ bộ nhớ (trả `-1` nếu cây rỗng).',
        starterCpp:
          'int maxNodeVal(TreeNode* root) {\n' +
          '  // Đi hết sang nhánh phải (không cần đệ quy!)\n' +
          '  return -1;\n' +
          '}',
        starterJs:
          'function maxNodeVal(root) {\n' +
          '  return -1;\n' +
          '}',
        solutionCpp:
          'int maxNodeVal(TreeNode* root) {\n' +
          '  if (!root) return -1;\n' +
          '  TreeNode* cur = root;\n' +
          '  while (cur->right != nullptr) cur = cur->right;\n' +
          '  return cur->val;\n' +
          '}',
        solutionJs:
          'function maxNodeVal(root) {\n' +
          '  if (!root) return -1;\n' +
          '  let cur = root;\n' +
          '  while (cur.right) cur = cur.right;\n' +
          '  return cur.val;\n' +
          '}',
        testCases: [
          { label: 'BST cân bằng', inputDisplay: '50(30(20,40),70(60,80))', tree: '50(30(20,40),70(60,80))', expected: 80 },
          { label: 'Gốc chính là lớn nhất (không có con phải)', inputDisplay: '99(50(10,70),N)', tree: '99(50(10,70),N)', expected: 99 },
          { label: 'Cây xiên phải', inputDisplay: '1(N,5(N,12(N,25)))', tree: '1(N,5(N,12(N,25)))', expected: 25 },
          { label: 'Cây 1 nút', inputDisplay: '7', tree: '7', expected: 7 },
          { label: 'Cây rỗng', inputDisplay: 'NULL', tree: 'N', expected: -1 }
        ],
        evaluateCase(fn, tc, h) {
          const root = h.buildTreeFromBracket(tc.tree);
          const act = fn(root);
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      },
      {
        id: 'ex-ck182-replaceheap',
        label: 'Câu D3: replaceHeap(arr, idx, val)',
        fnName: 'replaceHeap',
        expectedBigO: 'Time O(log n) · Space O(1)',
        spec: 'Cho mảng `arr` đang là **Max-Heap**. Viết `vector<int> replaceHeap(vector<int> arr, int idx, int val)` thay `arr[idx] = val`, rồi gọi `reHeapUp` (nếu `val` tăng) hoặc `reHeapDown` (nếu `val` giảm) để khôi phục Max-Heap!',
        starterCpp:
          'vector<int> replaceHeap(vector<int> arr, int idx, int val) {\n' +
          '  // Lưu oldVal, gán arr[idx] = val; nếu val > oldVal -> reHeapUp, ngược lại -> reHeapDown\n' +
          '  return arr;\n' +
          '}',
        starterJs:
          'function replaceHeap(arr, idx, val) {\n' +
          '  return arr;\n' +
          '}',
        solutionCpp:
          'vector<int> replaceHeap(vector<int> arr, int idx, int val) {\n' +
          '  int n = arr.size();\n' +
          '  if (idx < 0 || idx >= n) return arr;\n' +
          '  int oldVal = arr[idx];\n' +
          '  arr[idx] = val;\n' +
          '  if (val > oldVal) {\n' +
          '    while (idx > 0) {\n' +
          '      int p = (idx - 1) / 2;\n' +
          '      if (arr[idx] > arr[p]) { swap(arr[idx], arr[p]); idx = p; }\n' +
          '      else break;\n' +
          '    }\n' +
          '  } else {\n' +
          '    while (true) {\n' +
          '      int lg = idx, l = 2 * idx + 1, r = 2 * idx + 2;\n' +
          '      if (l < n && arr[l] > arr[lg]) lg = l;\n' +
          '      if (r < n && arr[r] > arr[lg]) lg = r;\n' +
          '      if (lg == idx) break;\n' +
          '      swap(arr[idx], arr[lg]); idx = lg;\n' +
          '    }\n' +
          '  }\n' +
          '  return arr;\n' +
          '}',
        solutionJs:
          'function replaceHeap(arr, idx, val) {\n' +
          '  const n = arr.length;\n' +
          '  if (idx < 0 || idx >= n) return arr;\n' +
          '  const oldVal = arr[idx];\n' +
          '  arr[idx] = val;\n' +
          '  if (val > oldVal) {\n' +
          '    while (idx > 0) {\n' +
          '      const p = Math.floor((idx - 1) / 2);\n' +
          '      if (arr[idx] > arr[p]) { [arr[idx], arr[p]] = [arr[p], arr[idx]]; idx = p; } else break;\n' +
          '    }\n' +
          '  } else {\n' +
          '    while (true) {\n' +
          '      let lg = idx, l = 2 * idx + 1, r = 2 * idx + 2;\n' +
          '      if (l < n && arr[l] > arr[lg]) lg = l;\n' +
          '      if (r < n && arr[r] > arr[lg]) lg = r;\n' +
          '      if (lg === idx) break;\n' +
          '      [arr[idx], arr[lg]] = [arr[lg], arr[idx]]; idx = lg;\n' +
          '    }\n' +
          '  }\n' +
          '  return arr;\n' +
          '}',
        testCases: [
          { label: 'Tăng lá lên vượt gốc (ReHeapUp)', inputDisplay: '[90,70,50,30,20,10], idx=5, val=100', arr: [90,70,50,30,20,10], idx: 5, val: 100, expected: [100,70,90,30,20,50] },
          { label: 'Giảm gốc xuống nhỏ nhất (ReHeapDown)', inputDisplay: '[90,70,50,30,20,10], idx=0, val=5', arr: [90,70,50,30,20,10], idx: 0, val: 5, expected: [70,30,50,5,20,10] },
          { label: 'Tăng giữa lên 1 bậc', inputDisplay: '[90,70,50,30,20,10], idx=4, val=80', arr: [90,70,50,30,20,10], idx: 4, val: 80, expected: [90,80,50,30,70,10] },
          { label: 'Giữ nguyên không cần đổi', inputDisplay: '[90,70,50,30,20,10], idx=1, val=65', arr: [90,70,50,30,20,10], idx: 1, val: 65, expected: [90,65,50,30,20,10] },
          { label: 'Giảm nút giữa chìm xuống con', inputDisplay: '[90,70,50,30,20,10], idx=1, val=15', arr: [90,70,50,30,20,10], idx: 1, val: 15, expected: [90,30,50,15,20,10] }
        ],
        evaluateCase(fn, tc, h) {
          const out = Array.from(fn(h.vec([...tc.arr]), tc.idx, tc.val) || []);
          return { pass: deepEq(out, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(out) };
        }
      }
    ],

    /* 6. Lab HK203 Q1 & Q2: printHailstone & reduceDuplicate */
    'lab-hk203-q1-2': [
      {
        id: 'ex-hk203-hailstone',
        label: 'Câu 1: printHailstone(n)',
        fnName: 'printHailstone',
        expectedBigO: 'Time O(steps) · Space O(steps)',
        spec: 'Viết hàm đệ quy `void printHailstone(int n)` dùng `cout` in dãy Hailstone cách nhau 1 dấu cách (KHÔNG dư space cuối).',
        starterCpp:
          'void printHailstone(int n) {\n' +
          '  // In n; nếu n == 1 dừng; ngược lại in " " rồi gọi đệ quy\n' +
          '  \n' +
          '}',
        starterJs:
          'function printHailstone(n) {\n' +
          '  // Dùng __cout(...) để xuất ra stdout\n' +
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
          { label: 'Ví dụ đề (n=5)', inputDisplay: 'n = 5', n: 5, expected: '5 16 8 4 2 1' },
          { label: 'Base Case (n=1)', inputDisplay: 'n = 1', n: 1, expected: '1' },
          { label: 'Lũy thừa 2 (n=32)', inputDisplay: 'n = 32', n: 32, expected: '32 16 8 4 2 1' },
          { label: 'Số lẻ (n=3)', inputDisplay: 'n = 3', n: 3, expected: '3 10 5 16 8 4 2 1' },
          { label: 'Số lẻ (n=7)', inputDisplay: 'n = 7', n: 7, expected: '7 22 11 34 17 52 26 13 40 20 10 5 16 8 4 2 1' }
        ],
        evaluateCase(fn, tc, h, getStdout) {
          fn(tc.n);
          const act = getStdout();
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      },
      {
        id: 'ex-hk203-dedup',
        label: 'Câu 2: reduceDuplicate(head)',
        fnName: 'reduceDuplicate',
        expectedBigO: 'Time O(n) · Space O(1)',
        spec: 'Viết `LLNode* reduceDuplicate(LLNode* head)` xóa các nút trùng giá trị **liên tiếp** và trả về `head` (số trùng không liền kề được giữ lại!).',
        starterCpp:
          'LLNode* reduceDuplicate(LLNode* head) {\n' +
          '  // Khi cur->val == cur->next->val thì xóa cur->next và GIỮ NGUYÊN cur!\n' +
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
          '    } else cur = cur->next;\n' +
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
          { label: 'Không có trùng', inputDisplay: '[1,2,3,4]', arr: [1,2,3,4], expected: [1,2,3,4] },
          { label: 'Danh sách rỗng', inputDisplay: '[]', arr: [], expected: [] },
          { label: 'Trùng ở đầu và cuối', inputDisplay: '[5,5,1,9,9,9]', arr: [5,5,1,9,9,9], expected: [5,1,9] }
        ],
        evaluateCase(fn, tc, h) {
          const out = h.serializeLinkedList(fn(h.buildLinkedList(tc.arr)));
          return { pass: deepEq(out, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(out) };
        }
      }
    ],

    /* 7. Lab HK203 Q3 & Q4: findS(root) & isPermutation(a, b) */
    'lab-hk203-q3-4': [
      {
        id: 'ex-hk203-finds',
        label: 'Câu 3: findS(root) = max − min',
        fnName: 'findS',
        expectedBigO: 'Time O(n) · Space O(h)',
        spec: 'Cho cây nhị phân bất kỳ (KHÔNG chắc là BST!). Viết `int findS(TreeNode* root)` tính $S = \\max - \\min$ của toàn bộ nút trên cây.',
        starterCpp:
          'int findS(TreeNode* root) {\n' +
          '  // Duyệt toàn bộ cây cập nhật mn và mx rồi trả mx - mn\n' +
          '  return -1;\n' +
          '}',
        starterJs:
          'function findS(root) {\n' +
          '  return -1;\n' +
          '}',
        solutionCpp:
          'void dfsMM(TreeNode* u, int& mn, int& mx) {\n' +
          '  if (!u) return;\n' +
          '  if (u->val < mn) mn = u->val;\n' +
          '  if (u->val > mx) mx = u->val;\n' +
          '  dfsMM(u->left, mn, mx);\n' +
          '  dfsMM(u->right, mn, mx);\n' +
          '}\n' +
          'int findS(TreeNode* root) {\n' +
          '  if (!root) return 0;\n' +
          '  int mn = root->val, mx = root->val;\n' +
          '  dfsMM(root, mn, mx);\n' +
          '  return mx - mn;\n' +
          '}',
        solutionJs:
          'function findS(root) {\n' +
          '  if (!root) return 0;\n' +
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
          { label: 'Ví dụ đề HK203', inputDisplay: '7(5,2)', tree: '7(5,2)', expected: 5 },
          { label: 'Cây không phải BST', inputDisplay: '10(50(1,N),3(N,99))', tree: '10(50(1,N),3(N,99))', expected: 98 },
          { label: 'Có giá trị âm', inputDisplay: '0(-15(4,N),8)', tree: '0(-15(4,N),8)', expected: 23 },
          { label: '1 nút duy nhất', inputDisplay: '42', tree: '42', expected: 0 },
          { label: 'Tất cả bằng nhau', inputDisplay: '5(5,5)', tree: '5(5,5)', expected: 0 }
        ],
        evaluateCase(fn, tc, h) {
          const act = fn(h.buildTreeFromBracket(tc.tree));
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      },
      {
        id: 'ex-hk203-perm',
        label: 'Câu 4: isPermutation(a, b)',
        fnName: 'isPermutation',
        expectedBigO: 'Time O(n) · Space O(1) (mảng 26)',
        spec: 'Viết `bool isPermutation(string a, string b)` kiểm tra 2 chuỗi chữ thường `a..z` có phải hoán vị (anagram) của nhau hay không trong $O(n)$ (hỗ trợ cả `cnt[a[i] - \'a\']++`!).',
        starterCpp:
          'bool isPermutation(string a, string b) {\n' +
          '  // Kiểm tra a.size() != b.size() -> false; dùng vector<int> cnt(26, 0)\n' +
          '  return false;\n' +
          '}',
        starterJs:
          'function isPermutation(a, b) {\n' +
          '  return false;\n' +
          '}',
        solutionCpp:
          'bool isPermutation(string a, string b) {\n' +
          '  if (a.size() != b.size()) return false;\n' +
          '  vector<int> cnt(26, 0);\n' +
          '  for (int i = 0; i < (int)a.size(); i++) {\n' +
          '    cnt[a[i] - \'a\']++;\n' +
          '    cnt[b[i] - \'a\']--;\n' +
          '  }\n' +
          '  for (int i = 0; i < 26; i++) {\n' +
          '    if (cnt[i] != 0) return false;\n' +
          '  }\n' +
          '  return true;\n' +
          '}',
        solutionJs:
          'function isPermutation(a, b) {\n' +
          '  if (a.length !== b.length) return false;\n' +
          '  const cnt = new Array(26).fill(0);\n' +
          '  for (let i = 0; i < a.length; i++) {\n' +
          '    cnt[a.charCodeAt(i) - 97]++;\n' +
          '    cnt[b.charCodeAt(i) - 97]--;\n' +
          '  }\n' +
          '  return cnt.every(x => x === 0);\n' +
          '}',
        testCases: [
          { label: 'Hoán vị chuẩn', inputDisplay: '"listen", "silent"', a: 'listen', b: 'silent', expected: true },
          { label: 'Cùng chữ nhưng khác tần suất', inputDisplay: '"aabb", "abbb"', a: 'aabb', b: 'abbb', expected: false },
          { label: 'Khác độ dài', inputDisplay: '"abc", "abcd"', a: 'abc', b: 'abcd', expected: false },
          { label: 'Hai chuỗi rỗng', inputDisplay: '"", ""', a: '', b: '', expected: true },
          { label: 'Hoán vị dài', inputDisplay: '"algorithm", "logarithm"', a: 'algorithm', b: 'logarithm', expected: true }
        ],
        evaluateCase(fn, tc) {
          const act = Boolean(fn(tc.a, tc.b));
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      }
    ],

    /* 8. Lab Final HK211: addLinkedList(l0, l1) */
    'lab-hk211-addll': [
      {
        id: 'ex-hk211-addll',
        label: 'addLinkedList(l0, l1)',
        fnName: 'addLinkedList',
        expectedBigO: 'Time O(max(m, n)) · Space O(max(m, n))',
        spec: 'Cộng 2 số nguyên dương lưu ngược trong Linked List (`head` là hàng đơn vị, VD `[2, 3]` = 32, `[1, 8]` = 81 → `[3, 1, 1]` = 113). Nhớ xử lý nhớ `carry > 0` cuối cùng!',
        starterCpp:
          'LLNode* addLinkedList(LLNode* l0, LLNode* l1) {\n' +
          '  // Dùng LLNode dummy(0, nullptr); LLNode* tail = &dummy; int carry = 0;\n' +
          '  return nullptr;\n' +
          '}',
        starterJs:
          'function addLinkedList(l0, l1) {\n' +
          '  return null;\n' +
          '}',
        solutionCpp:
          'LLNode* addLinkedList(LLNode* l0, LLNode* l1) {\n' +
          '  LLNode dummy(0, nullptr);\n' +
          '  LLNode* tail = &dummy;\n' +
          '  int carry = 0;\n' +
          '  while (l0 != nullptr || l1 != nullptr || carry > 0) {\n' +
          '    int sum = carry;\n' +
          '    if (l0) { sum += l0->val; l0 = l0->next; }\n' +
          '    if (l1) { sum += l1->val; l1 = l1->next; }\n' +
          '    carry = sum / 10;\n' +
          '    tail->next = new LLNode(sum % 10, nullptr);\n' +
          '    tail = tail->next;\n' +
          '  }\n' +
          '  return dummy.next;\n' +
          '}',
        solutionJs:
          'function addLinkedList(l0, l1) {\n' +
          '  const dummy = new LLNode(0, null);\n' +
          '  let tail = dummy, carry = 0;\n' +
          '  while (l0 || l1 || carry > 0) {\n' +
          '    let sum = carry;\n' +
          '    if (l0) { sum += l0.val; l0 = l0.next; }\n' +
          '    if (l1) { sum += l1.val; l1 = l1.next; }\n' +
          '    carry = Math.trunc(sum / 10);\n' +
          '    tail.next = new LLNode(sum % 10, null);\n' +
          '    tail = tail.next;\n' +
          '  }\n' +
          '  return dummy.next;\n' +
          '}',
        testCases: [
          { label: 'Ví dụ đề HK211 (32 + 81 = 113)', inputDisplay: '[2,3] + [1,8]', a: [2,3], b: [1,8], expected: [3,1,1] },
          { label: 'Tràn nhớ liên hoàn (999 + 1 = 1000)', inputDisplay: '[9,9,9] + [1]', a: [9,9,9], b: [1], expected: [0,0,0,1] },
          { label: 'Khác độ dài (342 + 465 = 807)', inputDisplay: '[2,4,3] + [5,6,4]', a: [2,4,3], b: [5,6,4], expected: [7,0,8] },
          { label: 'Cộng với 0', inputDisplay: '[0] + [7,5]', a: [0], b: [7,5], expected: [7,5] },
          { label: 'Không nhớ (123 + 456 = 579)', inputDisplay: '[3,2,1] + [6,5,4]', a: [3,2,1], b: [6,5,4], expected: [9,7,5] }
        ],
        evaluateCase(fn, tc, h) {
          const out = h.serializeLinkedList(fn(h.buildLinkedList(tc.a), h.buildLinkedList(tc.b)));
          return { pass: deepEq(out, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(out) };
        }
      }
    ],

    /* 9. CK HK191 Q3 (Flood Fill BFS/DFS) & Q4a (Range Search) */
    'lab-ck191-floodfill': [
      {
        id: 'ex-ck191-group',
        label: 'Câu 3: getGroupCount(board, x, y)',
        fnName: 'getGroupCount',
        expectedBigO: 'Time O(N²) · Space O(N²)',
        spec: 'Cho bàn cờ `vector<vector<int>> board` (0 = trống, 1 = đen, 2 = trắng). Viết `int getGroupCount(vector<vector<int>> board, int x, int y)` dùng **BFS/DFS 4 hướng** đếm số quân cờ cùng màu liên thông với ô `(x, y)` (trả `0` nếu `(x, y)` trống hoặc ngoài biên).',
        starterCpp:
          'int getGroupCount(vector<vector<int>> board, int x, int y) {\n' +
          '  // Dùng queue<int> qx, qy; int dx[4] = {-1, 1, 0, 0}; int dy[4] = {0, 0, -1, 1};\n' +
          '  return 0;\n' +
          '}',
        starterJs:
          'function getGroupCount(board, x, y) {\n' +
          '  return 0;\n' +
          '}',
        solutionCpp:
          'int getGroupCount(vector<vector<int>> board, int x, int y) {\n' +
          '  int R = board.size();\n' +
          '  if (R == 0 || x < 0 || x >= R) return 0;\n' +
          '  int C = board[0].size();\n' +
          '  if (y < 0 || y >= C || board[x][y] == 0) return 0;\n' +
          '  int color = board[x][y], cnt = 0;\n' +
          '  vector<vector<bool>> vis(R, vector<bool>(C, false));\n' +
          '  queue<int> qx, qy;\n' +
          '  vis[x][y] = true; qx.push(x); qy.push(y);\n' +
          '  int dx[4] = {-1, 1, 0, 0};\n' +
          '  int dy[4] = {0, 0, -1, 1};\n' +
          '  while (!qx.empty()) {\n' +
          '    int ux = qx.front(); qx.pop();\n' +
          '    int uy = qy.front(); qy.pop();\n' +
          '    cnt++;\n' +
          '    for (int d = 0; d < 4; d++) {\n' +
          '      int nx = ux + dx[d], ny = uy + dy[d];\n' +
          '      if (nx >= 0 && nx < R && ny >= 0 && ny < C && !vis[nx][ny] && board[nx][ny] == color) {\n' +
          '        vis[nx][ny] = true; qx.push(nx); qy.push(ny);\n' +
          '      }\n' +
          '    }\n' +
          '  }\n' +
          '  return cnt;\n' +
          '}',
        solutionJs:
          'function getGroupCount(board, x, y) {\n' +
          '  const R = board.length, C = R ? board[0].length : 0;\n' +
          '  if (x < 0 || x >= R || y < 0 || y >= C || board[x][y] === 0) return 0;\n' +
          '  const color = board[x][y];\n' +
          '  const vis = Array.from({ length: R }, () => new Array(C).fill(false));\n' +
          '  const q = [[x, y]]; vis[x][y] = true;\n' +
          '  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];\n' +
          '  let cnt = 0;\n' +
          '  while (q.length) {\n' +
          '    const [ux, uy] = q.shift(); cnt++;\n' +
          '    for (const [dx, dy] of dirs) {\n' +
          '      const nx = ux + dx, ny = uy + dy;\n' +
          '      if (nx >= 0 && nx < R && ny >= 0 && ny < C && !vis[nx][ny] && board[nx][ny] === color) {\n' +
          '        vis[nx][ny] = true; q.push([nx, ny]);\n' +
          '      }\n' +
          '    }\n' +
          '  }\n' +
          '  return cnt;\n' +
          '}',
        testCases: [
          { label: 'Nhóm chữ L màu đen (4 quân)', inputDisplay: '3×3, start=(0,0)', board: [[1,1,2],[1,0,2],[1,2,2]], x: 0, y: 0, expected: 4 },
          { label: 'Nhóm màu trắng bên phải (4 quân)', inputDisplay: '3×3, start=(0,2)', board: [[1,1,2],[1,0,2],[1,2,2]], x: 0, y: 2, expected: 4 },
          { label: 'Bẫy chéo KHÔNG liên thông (chỉ 1 quân)', inputDisplay: '2×2 chéo, start=(0,0)', board: [[1,2],[2,1]], x: 0, y: 0, expected: 1 },
          { label: 'Ô trống (0)', inputDisplay: '3×3, start=(1,1)', board: [[1,1,2],[1,0,2],[1,2,2]], x: 1, y: 1, expected: 0 },
          { label: 'Toàn bàn cùng màu (6 quân)', inputDisplay: '2×3 full 2, start=(1,2)', board: [[2,2,2],[2,2,2]], x: 1, y: 2, expected: 6 }
        ],
        evaluateCase(fn, tc, h) {
          const act = fn(h.vec2d(tc.board), tc.x, tc.y);
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      },
      {
        id: 'ex-ck191-rangesearch',
        label: 'Câu 4a: rangeSearch(root, bTime, eTime)',
        fnName: 'rangeSearch',
        expectedBigO: 'Time O(h + k) · Space O(h + k)',
        spec: 'Viết `vector<int> rangeSearch(TreeNode* root, int bTime, int eTime)` trả về danh sách **tăng dần** tất cả khóa thuộc đoạn `[bTime, eTime]` trên BST/AVL (cắt nhánh kết hợp duyệt InOrder LNR!).',
        starterCpp:
          'vector<int> rangeSearch(TreeNode* root, int bTime, int eTime) {\n' +
          '  vector<int> res;\n' +
          '  // Duyệt LNR có cắt tỉa: chỉ rẽ trái khi val > bTime, chỉ rẽ phải khi val < eTime\n' +
          '  return res;\n' +
          '}',
        starterJs:
          'function rangeSearch(root, bTime, eTime) {\n' +
          '  return [];\n' +
          '}',
        solutionCpp:
          'void collectRange(TreeNode* u, int b, int e, vector<int>& res) {\n' +
          '  if (!u) return;\n' +
          '  if (u->val > b) collectRange(u->left, b, e, res);\n' +
          '  if (u->val >= b && u->val <= e) res.push_back(u->val);\n' +
          '  if (u->val < e) collectRange(u->right, b, e, res);\n' +
          '}\n' +
          'vector<int> rangeSearch(TreeNode* root, int bTime, int eTime) {\n' +
          '  vector<int> res;\n' +
          '  collectRange(root, bTime, eTime, res);\n' +
          '  return res;\n' +
          '}',
        solutionJs:
          'function rangeSearch(root, bTime, eTime) {\n' +
          '  const res = [];\n' +
          '  function dfs(u) {\n' +
          '    if (!u) return;\n' +
          '    if (u.val > bTime) dfs(u.left);\n' +
          '    if (u.val >= bTime && u.val <= eTime) res.push(u.val);\n' +
          '    if (u.val < eTime) dfs(u.right);\n' +
          '  }\n' +
          '  dfs(root);\n' +
          '  return res;\n' +
          '}',
        testCases: [
          { label: 'Đoạn chuẩn [25, 65]', inputDisplay: '50(30(20,40),70(60,80)), [25, 65]', tree: '50(30(20,40),70(60,80))', b: 25, e: 65, expected: [30,40,50,60] },
          { label: 'Chạm biên đóng [30, 70]', inputDisplay: '50(30(20,40),70(60,80)), [30, 70]', tree: '50(30(20,40),70(60,80))', b: 30, e: 70, expected: [30,40,50,60,70] },
          { label: 'Đoạn rỗng [41, 49]', inputDisplay: '50(30(20,40),70(60,80)), [41, 49]', tree: '50(30(20,40),70(60,80))', b: 41, e: 49, expected: [] },
          { label: '1 khóa duy nhất [60, 60]', inputDisplay: '50(30(20,40),70(60,80)), [60, 60]', tree: '50(30(20,40),70(60,80))', b: 60, e: 60, expected: [60] },
          { label: 'Cây rỗng', inputDisplay: 'NULL, [0, 100]', tree: 'N', b: 0, e: 100, expected: [] }
        ],
        evaluateCase(fn, tc, h) {
          const out = Array.from(fn(h.buildTreeFromBracket(tc.tree), tc.b, tc.e) || []);
          return { pass: deepEq(out, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(out) };
        }
      }
    ],

    /* 10. Lab 4 HK241: kthSmallest & rangeCount */
    'lab241-bst-kth': [
      {
        id: 'ex-lab241-kth',
        label: 'Bài 1: kthSmallest(root, k)',
        fnName: 'kthSmallest',
        expectedBigO: 'Time O(h + k) · Space O(h)',
        spec: 'Viết `int kthSmallest(TreeNode* root, int k)` tìm phần tử nhỏ thứ $k$ ($k \\ge 1$) trên BST nhờ tính chất **InOrder (LNR) tăng dần**.',
        starterCpp:
          'int kthSmallest(TreeNode* root, int k) {\n' +
          '  // Duyệt LNR đếm dần k về 0 rồi dừng sớm!\n' +
          '  return -1;\n' +
          '}',
        starterJs:
          'function kthSmallest(root, k) {\n' +
          '  return -1;\n' +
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
          { label: 'Nhỏ thứ 3', inputDisplay: '50(30(20,40),70(60,80)), k=3', tree: '50(30(20,40),70(60,80))', k: 3, expected: 40 },
          { label: 'Nhỏ nhất (k=1)', inputDisplay: '50(30(20,40),70(60,80)), k=1', tree: '50(30(20,40),70(60,80))', k: 1, expected: 20 },
          { label: 'Lớn nhất (k=7)', inputDisplay: '50(30(20,40),70(60,80)), k=7', tree: '50(30(20,40),70(60,80))', k: 7, expected: 80 },
          { label: 'Chính gốc (k=4)', inputDisplay: '50(30(20,40),70(60,80)), k=4', tree: '50(30(20,40),70(60,80))', k: 4, expected: 50 },
          { label: 'Cây xiên trái (k=2)', inputDisplay: '10(8(5(2,N),N),N), k=2', tree: '10(8(5(2,N),N),N)', k: 2, expected: 5 }
        ],
        evaluateCase(fn, tc, h) {
          const act = fn(h.buildTreeFromBracket(tc.tree), tc.k);
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      },
      {
        id: 'ex-lab241-rangecount',
        label: 'Bài 2: rangeCount(root, lo, hi)',
        fnName: 'rangeCount',
        expectedBigO: 'Time O(h + k) · Space O(h)',
        spec: 'Viết `int rangeCount(TreeNode* root, int lo, int hi)` đếm số nút có giá trị thuộc đoạn đóng `[lo, hi]` với cắt tỉa BST.',
        starterCpp:
          'int rangeCount(TreeNode* root, int lo, int hi) {\n' +
          '  // Cắt trái khi val < lo, cắt phải khi val > hi\n' +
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
          { label: 'Đoạn [30, 60]', inputDisplay: '50(30(20,40),70(60,80)), [30,60]', tree: '50(30(20,40),70(60,80))', lo: 30, hi: 60, expected: 4 },
          { label: 'Toàn bộ cây', inputDisplay: '50(30(20,40),70(60,80)), [0,100]', tree: '50(30(20,40),70(60,80))', lo: 0, hi: 100, expected: 7 },
          { label: 'Ngoài biên phải', inputDisplay: '50(30(20,40),70(60,80)), [85,99]', tree: '50(30(20,40),70(60,80))', lo: 85, hi: 99, expected: 0 },
          { label: 'Đúng 1 nút [40, 40]', inputDisplay: '50(30(20,40),70(60,80)), [40,40]', tree: '50(30(20,40),70(60,80))', lo: 40, hi: 40, expected: 1 },
          { label: 'Cây rỗng', inputDisplay: 'NULL, [1,10]', tree: 'N', lo: 1, hi: 10, expected: 0 }
        ],
        evaluateCase(fn, tc, h) {
          const act = fn(h.buildTreeFromBracket(tc.tree), tc.lo, tc.hi);
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      }
    ],

    /* 11. Lab 5 HK241: isCyclic(V, adj) — DFS 3 màu */
    'lab241-graph-cycle': [
      {
        id: 'ex-lab241-cyclic',
        label: 'isCyclic(V, adj)',
        fnName: 'isCyclic',
        expectedBigO: 'Time O(V + E) · Space O(V)',
        spec: 'Viết `bool isCyclic(int V, vector<vector<int>> adj)` kiểm tra đồ thị **có hướng** có chứa chu trình hay không bằng **DFS 3 màu (`0` chưa thăm, `1` đang trên Stack, `2` đã xong)**!',
        starterCpp:
          'bool isCyclic(int V, vector<vector<int>> adj) {\n' +
          '  // Gợi ý: vector<int> color(V, 0); gặp đỉnh color[v] == 1 -> có chu trình!\n' +
          '  return false;\n' +
          '}',
        starterJs:
          'function isCyclic(V, adj) {\n' +
          '  return false;\n' +
          '}',
        solutionCpp:
          'bool dfs3(int u, vector<vector<int>>& adj, vector<int>& color) {\n' +
          '  color[u] = 1;\n' +
          '  for (int v : adj[u]) {\n' +
          '    if (color[v] == 1) return true;\n' +
          '    if (color[v] == 0 && dfs3(v, adj, color)) return true;\n' +
          '  }\n' +
          '  color[u] = 2;\n' +
          '  return false;\n' +
          '}\n' +
          'bool isCyclic(int V, vector<vector<int>> adj) {\n' +
          '  vector<int> color(V, 0);\n' +
          '  for (int i = 0; i < V; i++) {\n' +
          '    if (color[i] == 0 && dfs3(i, adj, color)) return true;\n' +
          '  }\n' +
          '  return false;\n' +
          '}',
        solutionJs:
          'function isCyclic(V, adj) {\n' +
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
          { label: 'Chu trình tam giác 0→1→2→0', inputDisplay: 'V=3, 0→1→2→0', V: 3, adj: [[1],[2],[0]], expected: true },
          { label: 'Bẫy Cross-Edge DAG (KHÔNG chu trình!)', inputDisplay: 'V=3, 0→1, 0→2, 1→2', V: 3, adj: [[1,2],[2],[]], expected: false },
          { label: 'Không liên thông — chu trình ở nhánh sau', inputDisplay: 'V=4, 0→1, 2↔3', V: 4, adj: [[1],[],[3],[2]], expected: true },
          { label: 'Self-loop 1→1', inputDisplay: 'V=2, 0→1, 1→1', V: 2, adj: [[1],[1]], expected: true },
          { label: 'DAG 4 đỉnh tuyến tính', inputDisplay: 'V=4, 0→1→2→3', V: 4, adj: [[1],[2],[3],[]], expected: false }
        ],
        evaluateCase(fn, tc, h) {
          const act = Boolean(fn(tc.V, h.vec2d(tc.adj)));
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      }
    ],

    /* 12. Lab 1 HK241: reverseLinkedList(head) */
    'lab241-ll-reverse': [
      {
        id: 'ex-lab241-revll',
        label: 'reverseLinkedList(head)',
        fnName: 'reverseLinkedList',
        expectedBigO: 'Time O(n) · Space O(1)',
        spec: 'Viết `LLNode* reverseLinkedList(LLNode* head)` đảo ngược Singly Linked List tại chỗ bằng 3 con trỏ `prev, cur, nxt` ($O(n)$ thời gian, $O(1)$ RAM).',
        starterCpp:
          'LLNode* reverseLinkedList(LLNode* head) {\n' +
          '  // Dùng 3 con trỏ: prev = nullptr, cur = head, nxt = cur->next\n' +
          '  return head;\n' +
          '}',
        starterJs:
          'function reverseLinkedList(head) {\n' +
          '  return head;\n' +
          '}',
        solutionCpp:
          'LLNode* reverseLinkedList(LLNode* head) {\n' +
          '  LLNode* prev = nullptr;\n' +
          '  LLNode* cur = head;\n' +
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
          { label: 'Danh sách 5 phần tử', inputDisplay: '[1,2,3,4,5]', arr: [1,2,3,4,5], expected: [5,4,3,2,1] },
          { label: 'Danh sách 2 phần tử', inputDisplay: '[10,20]', arr: [10,20], expected: [20,10] },
          { label: 'Danh sách 1 phần tử', inputDisplay: '[99]', arr: [99], expected: [99] },
          { label: 'Danh sách rỗng', inputDisplay: '[]', arr: [], expected: [] },
          { label: 'Có số âm', inputDisplay: '[-3,0,7,-1]', arr: [-3,0,7,-1], expected: [-1,7,0,-3] }
        ],
        evaluateCase(fn, tc, h) {
          const out = h.serializeLinkedList(fn(h.buildLinkedList(tc.arr)));
          return { pass: deepEq(out, tc.expected), expectedDisplay: fmt(tc.expected), actualDisplay: fmt(out) };
        }
      }
    ],

    /* 13. Lab_Dot2_HK202.docx Bài 1: largestNumber(nums) — Custom Sort Comparator */
    'lab-hk202-largest-num': [
      {
        id: 'ex-hk202-largestnum',
        label: 'largestNumber(nums)',
        fnName: 'largestNumber',
        expectedBigO: 'Time O(n² · L) hoặc O(n log n · L) · Space O(n)',
        spec: 'Viết `string largestNumber(vector<int> nums)` ghép các số nguyên không âm thành **số lớn nhất có thể** (dạng chuỗi; nhớ xử lý bẫy `[0, 0] → "0"`!).',
        starterCpp:
          'string largestNumber(vector<int> nums) {\n' +
          '  // Chuyển sang chuỗi, sắp xếp theo s[i]+s[j] > s[j]+s[i], kiểm tra s[0]=="0"\n' +
          '  return "";\n' +
          '}',
        starterJs:
          'function largestNumber(nums) {\n' +
          '  return "";\n' +
          '}',
        solutionCpp:
          'string largestNumber(vector<int> nums) {\n' +
          '  int n = nums.size();\n' +
          '  vector<string> s;\n' +
          '  for (int i = 0; i < n; i++) s.push_back(to_string(nums[i]));\n' +
          '  for (int i = 0; i < n - 1; i++) {\n' +
          '    for (int j = i + 1; j < n; j++) {\n' +
          '      if (s[i] + s[j] < s[j] + s[i]) swap(s[i], s[j]);\n' +
          '    }\n' +
          '  }\n' +
          '  if (n == 0 || s[0] == "0") return "0";\n' +
          '  string ans = "";\n' +
          '  for (int i = 0; i < n; i++) ans = ans + s[i];\n' +
          '  return ans;\n' +
          '}',
        solutionJs:
          'function largestNumber(nums) {\n' +
          '  const s = nums.map(String).sort((a, b) => (b + a).localeCompare(a + b));\n' +
          '  if (!s.length || s[0] === "0") return "0";\n' +
          '  return s.join("");\n' +
          '}',
        testCases: [
          { label: 'Ví dụ 1: [10, 2]', inputDisplay: '[10, 2]', nums: [10, 2], expected: '210' },
          { label: 'Ví dụ 2: [3, 30, 34, 5, 9]', inputDisplay: '[3, 30, 34, 5, 9]', nums: [3, 30, 34, 5, 9], expected: '9534330' },
          { label: 'Bẫy toàn số 0: [0, 0]', inputDisplay: '[0, 0]', nums: [0, 0], expected: '0' },
          { label: '1 phần tử: [42]', inputDisplay: '[42]', nums: [42], expected: '42' },
          { label: 'Prefix giống nhau: [12, 121]', inputDisplay: '[12, 121]', nums: [12, 121], expected: '12121' }
        ],
        evaluateCase(fn, tc, h) {
          const act = String(fn(h.vec(tc.nums)));
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      }
    ],

    /* 14. Lab_Dot2_HK202.docx Bài 2: Course Schedule — Kahn Topological Sort */
    'lab-hk202-course-sched': [
      {
        id: 'ex-hk202-coursesched',
        label: 'canFinish(numCourses, prereq)',
        fnName: 'canFinish',
        expectedBigO: 'Time O(V + E) · Space O(V + E)',
        spec: 'Viết `bool canFinish(int numCourses, vector<vector<int>> prereq)` bằng **Kahn BFS (`in-degree[]` + `queue`)** kiểm tra có hoàn thành hết `numCourses` môn không (`[a, b]` nghĩa là `b → a`).',
        starterCpp:
          'bool canFinish(int numCourses, vector<vector<int>> prereq) {\n' +
          '  // Xây đồ thị b -> a, indeg[a]++, đưa mọi đỉnh indeg==0 vào queue\n' +
          '  return false;\n' +
          '}',
        starterJs:
          'function canFinish(numCourses, prereq) {\n' +
          '  return false;\n' +
          '}',
        solutionCpp:
          'bool canFinish(int numCourses, vector<vector<int>> prereq) {\n' +
          '  vector<vector<int>> adj(numCourses);\n' +
          '  vector<int> indeg(numCourses, 0);\n' +
          '  for (int i = 0; i < prereq.size(); i++) {\n' +
          '    int a = prereq[i][0];\n' +
          '    int b = prereq[i][1];\n' +
          '    adj[b].push_back(a);\n' +
          '    indeg[a]++;\n' +
          '  }\n' +
          '  queue<int> q;\n' +
          '  for (int i = 0; i < numCourses; i++) {\n' +
          '    if (indeg[i] == 0) q.push(i);\n' +
          '  }\n' +
          '  int done = 0;\n' +
          '  while (!q.empty()) {\n' +
          '    int u = q.front();\n' +
          '    q.pop();\n' +
          '    done++;\n' +
          '    for (int j = 0; j < adj[u].size(); j++) {\n' +
          '      int v = adj[u][j];\n' +
          '      indeg[v]--;\n' +
          '      if (indeg[v] == 0) q.push(v);\n' +
          '    }\n' +
          '  }\n' +
          '  return done == numCourses;\n' +
          '}',
        solutionJs:
          'function canFinish(numCourses, prereq) {\n' +
          '  const adj = Array.from({ length: numCourses }, () => []);\n' +
          '  const indeg = new Array(numCourses).fill(0);\n' +
          '  for (const [a, b] of prereq) { adj[b].push(a); indeg[a]++; }\n' +
          '  const q = [];\n' +
          '  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);\n' +
          '  let done = 0;\n' +
          '  while (q.length) {\n' +
          '    const u = q.shift();\n' +
          '    done++;\n' +
          '    for (const v of adj[u]) { if (--indeg[v] === 0) q.push(v); }\n' +
          '  }\n' +
          '  return done === numCourses;\n' +
          '}',
        testCases: [
          { label: 'Chuỗi hợp lệ: 0→1', inputDisplay: 'n=2, prereq=[[1,0]]', n: 2, prereq: [[1,0]], expected: true },
          { label: 'Chu trình trực tiếp 0↔1', inputDisplay: 'n=2, prereq=[[1,0],[0,1]]', n: 2, prereq: [[1,0],[0,1]], expected: false },
          { label: 'DAG hình thoi 4 môn', inputDisplay: 'n=4, prereq=[[1,0],[2,0],[3,1],[3,2]]', n: 4, prereq: [[1,0],[2,0],[3,1],[3,2]], expected: true },
          { label: 'Có self-loop [1,1]', inputDisplay: 'n=3, prereq=[[1,1]]', n: 3, prereq: [[1,1]], expected: false },
          { label: 'Đồ thị rời rạc không cạnh', inputDisplay: 'n=5, prereq=[]', n: 5, prereq: [], expected: true }
        ],
        evaluateCase(fn, tc, h) {
          const act = !!fn(tc.n, h.vec2d(tc.prereq));
          return { pass: act === tc.expected, expectedDisplay: fmt(tc.expected), actualDisplay: fmt(act) };
        }
      }
    ]
  };

  /* ==================== BIDIRECTIONAL SYNC WITH TEACHING STUDIO ====================
     7 semantically identical problems shared between:
       - Teaching Studio (DSACodingExercises):   hcmut_dsa_sim_code_solved_v1 / __drafts__ (`id__lang`)
       - Tab 2 Exam Bank (DSAExamCodingTests):   hcmut_dsa_sim_exam_code_passed_v1 / __drafts__ (`id::lang`)
     Passing either side automatically marks the linked counterpart PASS, updates Tab 2
     auto-grading if all sub-tasks pass, syncs drafts when `sameFnName` is true, and
     keeps ProgressTreeUI 100% consistent! */
  const STORAGE_KEYS = {
    teachSolved: 'hcmut_dsa_sim_code_solved_v1',
    teachDrafts: 'hcmut_dsa_sim_code_drafts_v1',
    examPassed:  'hcmut_dsa_sim_exam_code_passed_v1',
    examDrafts:  'hcmut_dsa_sim_exam_code_drafts_v1',
    examAnswers: 'hcmut_dsa_sim_exam_answers_v1'
  };

  const SHARED_PAIRS = [
    { teachId: 'code-cx-hailstone',   examTaskId: 'ex-hk203-hailstone',   examQid: 'lab-hk203-q1-2',     moduleId: 'complexity', label: 'printHailstone()',   sameFnName: true  },
    { teachId: 'code-lin-dedup',      examTaskId: 'ex-hk203-dedup',       examQid: 'lab-hk203-q1-2',     moduleId: 'linear',     label: 'reduceDuplicate()',  sameFnName: true  },
    { teachId: 'code-lin-reverse',    examTaskId: 'ex-lab241-revll',      examQid: 'lab241-ll-reverse',  moduleId: 'linear',     label: 'reverseLinkedList()',sameFnName: true  },
    { teachId: 'code-bst-finds',      examTaskId: 'ex-hk203-finds',       examQid: 'lab-hk203-q3-4',     moduleId: 'bst',        label: 'findS()',            sameFnName: true  },
    { teachId: 'code-bst-kth',        examTaskId: 'ex-lab241-kth',        examQid: 'lab241-bst-kth',     moduleId: 'bst',        label: 'kthSmallest()',      sameFnName: true  },
    { teachId: 'code-bst-rangecount', examTaskId: 'ex-lab241-rangecount', examQid: 'lab241-bst-kth',     moduleId: 'bst',        label: 'rangeCount()',       sameFnName: true  },
    { teachId: 'code-gr-cycle',       examTaskId: 'ex-lab241-cyclic',     examQid: 'lab241-graph-cycle', moduleId: 'graph',      label: 'isCyclic(directed)', sameFnName: false }
  ];

  const BY_TEACH_ID = {};
  const BY_EXAM_TASK_ID = {};
  SHARED_PAIRS.forEach(p => {
    BY_TEACH_ID[p.teachId] = p;
    BY_EXAM_TASK_ID[p.examTaskId] = p;
  });

  function _readSet(k) {
    try {
      const a = JSON.parse(localStorage.getItem(k) || '[]');
      return new Set(Array.isArray(a) ? a : []);
    } catch (_) { return new Set(); }
  }
  function _writeSet(k, s) {
    try { localStorage.setItem(k, JSON.stringify([...s])); } catch (_) {}
  }
  function _readObj(k) {
    try {
      const o = JSON.parse(localStorage.getItem(k) || '{}');
      return (o && typeof o === 'object') ? o : {};
    } catch (_) { return {}; }
  }
  function _writeObj(k, o) {
    try { localStorage.setItem(k, JSON.stringify(o || {})); } catch (_) {}
  }

  function getForExamQuestion(qid) {
    return BY_EXAM_QID[qid] || [];
  }

  function getAllSubTasks() {
    const out = [];
    Object.values(BY_EXAM_QID).forEach(list => {
      if (Array.isArray(list)) list.forEach(t => out.push(t));
    });
    return out;
  }

  function getLinkByTeachId(teachId) {
    return BY_TEACH_ID[teachId] || null;
  }

  function getLinkByExamTaskId(examTaskId) {
    return BY_EXAM_TASK_ID[examTaskId] || null;
  }

  function syncDraftFromTeach(teachId, lang, code) {
    const pair = getLinkByTeachId(teachId);
    if (!pair || !pair.sameFnName) return false;
    const examDrafts = _readObj(STORAGE_KEYS.examDrafts);
    examDrafts[`${pair.examTaskId}::${lang}`] = code;
    _writeObj(STORAGE_KEYS.examDrafts, examDrafts);
    return true;
  }

  function syncDraftFromExam(examTaskId, lang, code) {
    const pair = getLinkByExamTaskId(examTaskId);
    if (!pair || !pair.sameFnName) return false;
    const teachDrafts = _readObj(STORAGE_KEYS.teachDrafts);
    teachDrafts[`${pair.teachId}__${lang}`] = code;
    _writeObj(STORAGE_KEYS.teachDrafts, teachDrafts);
    return true;
  }

  function _tryAutoGradeExamQ(examQid, examPassed) {
    const tasks = getForExamQuestion(examQid);
    if (!tasks.length || !tasks.every(t => examPassed.has(t.id))) return false;
    const answers = (global.AppBridge && global.AppBridge.examAnswers) ? global.AppBridge.examAnswers : _readObj(STORAGE_KEYS.examAnswers);
    if (answers[examQid] === 'correct') return false;
    answers[examQid] = 'correct';
    if (global.AppBridge && global.AppBridge.examAnswers) {
      global.AppBridge.examAnswers[examQid] = 'correct';
    }
    _writeObj(STORAGE_KEYS.examAnswers, answers);
    return true;
  }

  function syncPassFromTeach(teachId) {
    const pair = getLinkByTeachId(teachId);
    if (!pair) return { pair: null, syncedExam: false, autoGradedQid: null };
    const examPassed = _readSet(STORAGE_KEYS.examPassed);
    let syncedExam = false;
    if (!examPassed.has(pair.examTaskId)) {
      examPassed.add(pair.examTaskId);
      _writeSet(STORAGE_KEYS.examPassed, examPassed);
      syncedExam = true;
    }
    const autoGraded = _tryAutoGradeExamQ(pair.examQid, examPassed);
    if (global.AppBridge && typeof global.AppBridge.notifySharedCodeSync === 'function') {
      global.AppBridge.notifySharedCodeSync('teach', pair, autoGraded ? pair.examQid : null);
    }
    return { pair, syncedExam, autoGradedQid: autoGraded ? pair.examQid : null };
  }

  function syncPassFromExam(examTaskId) {
    const pair = getLinkByExamTaskId(examTaskId);
    if (!pair) return { pair: null, syncedTeach: false };
    const teachSolved = _readSet(STORAGE_KEYS.teachSolved);
    let syncedTeach = false;
    if (!teachSolved.has(pair.teachId)) {
      teachSolved.add(pair.teachId);
      _writeSet(STORAGE_KEYS.teachSolved, teachSolved);
      syncedTeach = true;
    }
    if (global.AppBridge && typeof global.AppBridge.notifySharedCodeSync === 'function') {
      global.AppBridge.notifySharedCodeSync('exam', pair, null);
    }
    return { pair, syncedTeach };
  }

  function reconcileSharedProgress() {
    const teachSolved = _readSet(STORAGE_KEYS.teachSolved);
    const examPassed = _readSet(STORAGE_KEYS.examPassed);
    let tDirty = false, eDirty = false;
    const autoGradedQids = [];
    for (const p of SHARED_PAIRS) {
      if (teachSolved.has(p.teachId) && !examPassed.has(p.examTaskId)) {
        examPassed.add(p.examTaskId);
        eDirty = true;
      } else if (examPassed.has(p.examTaskId) && !teachSolved.has(p.teachId)) {
        teachSolved.add(p.teachId);
        tDirty = true;
      }
    }
    if (tDirty) _writeSet(STORAGE_KEYS.teachSolved, teachSolved);
    if (eDirty) _writeSet(STORAGE_KEYS.examPassed, examPassed);
    const seenQ = new Set();
    for (const p of SHARED_PAIRS) {
      if (!seenQ.has(p.examQid)) {
        seenQ.add(p.examQid);
        if (_tryAutoGradeExamQ(p.examQid, examPassed)) autoGradedQids.push(p.examQid);
      }
    }
    return { tDirty, eDirty, autoGradedQids, teachSolved, examPassed };
  }

  global.DSAExamCodingTests = {
    BY_EXAM_QID,
    SHARED_PAIRS,
    getForExamQuestion,
    getAllSubTasks,
    getLinkByTeachId,
    getLinkByExamTaskId,
    syncDraftFromTeach,
    syncDraftFromExam,
    syncPassFromTeach,
    syncPassFromExam,
    reconcileSharedProgress
  };
})(window);
