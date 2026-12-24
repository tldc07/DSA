/* ==========================================================================
   DSA Visual Studio — Optional Advanced LeetCode Track (9 Topics × 5 = 45)
   STRICTLY SEPARATE from core CO2003 C++/Essay coding exercises!
   Uses dedicated localStorage key: hcmut_dsa_sim_leetcode_done_v1.
   Zero-build, 100% file:// safe IIFE exposing window.DSALeetCodeData.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'hcmut_dsa_sim_leetcode_done_v1';

  const PROBLEMS = [
    /* ===================== 1. COMPLEXITY & RECURSION ===================== */
    { id: 'lc-509', num: 509, moduleId: 'complexity', title: 'Fibonacci Number', slug: 'fibonacci-number', difficulty: 'Easy', bigO: 'O(n) / O(1)', tag: 'Cây gọi đệ quy', hint: 'So sánh cây đệ quy ngây thơ O(2ⁿ) (giống ví dụ fibo(5) trong bài) với vòng lặp/memoization O(n).' },
    { id: 'lc-70',  num: 70,  moduleId: 'complexity', title: 'Climbing Stairs', slug: 'climbing-stairs', difficulty: 'Easy', bigO: 'O(n) / O(1)', tag: 'Công thức truy hồi', hint: 'Tự lập phương trình truy hồi f(n) = f(n-1) + f(n-2) và kiểm tra số lời gọi khi chưa nhớ.' },
    { id: 'lc-50',  num: 50,  moduleId: 'complexity', title: 'Pow(x, n)', slug: 'powx-n', difficulty: 'Medium', bigO: 'O(log n)', tag: 'Chia để trị logarit', hint: 'Hạ bậc từ O(n) xuống O(log n) bằng lũy thừa nhanh x^(n/2) — cẩn thận biên n = INT_MIN!' },
    { id: 'lc-390', num: 390, moduleId: 'complexity', title: 'Elimination Game', slug: 'elimination-game', difficulty: 'Medium', bigO: 'O(log n)', tag: 'Truy hồi chia đôi', hint: 'Mỗi vòng xóa một nửa dãy nên độ sâu đúng O(log n); theo dõi biến head và step thay vì mô phỏng mảng.' },
    { id: 'lc-779', num: 779, moduleId: 'complexity', title: 'K-th Symbol in Grammar', slug: 'k-th-symbol-in-grammar', difficulty: 'Medium', bigO: 'O(n)', tag: 'Đệ quy truy ngược', hint: 'Không dựng chuỗi 2ⁿ ký tự! Đi ngược lên vị trí cha (k+1)/2 ở hàng n-1 để xác định bit 0/1.' },

    /* ===================== 2. LINEAR (LIST, STACK, QUEUE) ===================== */
    { id: 'lc-206', num: 206, moduleId: 'linear', title: 'Reverse Linked List', slug: 'reverse-linked-list', difficulty: 'Easy', bigO: 'O(n) / O(1)', tag: '3 con trỏ prev/cur/nxt', hint: 'Rèn đúng 4 dòng bẻ con trỏ tại chỗ như mô phỏng lin-2: lưu nxt trước rồi mới lật cur->next = prev.' },
    { id: 'lc-83',  num: 83,  moduleId: 'linear', title: 'Remove Duplicates from Sorted List', slug: 'remove-duplicates-from-sorted-list', difficulty: 'Easy', bigO: 'O(n) / O(1)', tag: 'reduceDuplicate()', hint: 'Trùng khít bài reduceDuplicate() CO2003 — nhớ nối tắt cur->next = dup->next rồi mới giải phóng dup.' },
    { id: 'lc-20',  num: 20,  moduleId: 'linear', title: 'Valid Parentheses', slug: 'valid-parentheses', difficulty: 'Easy', bigO: 'O(n)', tag: 'Stack LIFO', hint: 'Kiểm tra ngoặc cân bằng bằng Stack — chú ý kiểm tra stack.empty() trước khi gọi top()/pop().' },
    { id: 'lc-150', num: 150, moduleId: 'linear', title: 'Evaluate Reverse Polish Notation', slug: 'evaluate-reverse-polish-notation', difficulty: 'Medium', bigO: 'O(n)', tag: 'Đánh giá Postfix', hint: 'Chính là thuật toán tính Postfix trong bài lin-4: pop phần tử trên làm toán hạng PHẢI b, dưới làm TRÁI a!' },
    { id: 'lc-622', num: 622, moduleId: 'linear', title: 'Design Circular Queue', slug: 'design-circular-queue', difficulty: 'Medium', bigO: 'O(1)', tag: 'Circular Queue', hint: 'Cài đặt hàng đợi vòng bằng mảng kích thước k + phép modulo (rear + 1) % k tránh đầy giả.' },

    /* ===================== 3. SORTING ===================== */
    { id: 'lc-912', num: 912, moduleId: 'sorting', title: 'Sort an Array', slug: 'sort-an-array', difficulty: 'Medium', bigO: 'O(n log n)', tag: 'Merge / Heap / Quick', hint: 'Tự cài lại Merge Sort hoặc Heap Sort không dùng std::sort để tránh bị TLE trên worst-case O(n²) của QuickSort.' },
    { id: 'lc-75',  num: 75,  moduleId: 'sorting', title: 'Sort Colors', slug: 'sort-colors', difficulty: 'Medium', bigO: 'O(n) / O(1)', tag: '3-Way Partition', hint: 'Cải tiến Dutch National Flag cho QuickSort khi mảng có nhiều phần tử trùng khóa (M ≪ N trong đề CK182).' },
    { id: 'lc-215', num: 215, moduleId: 'sorting', title: 'Kth Largest Element in an Array', slug: 'kth-largest-element-in-an-array', difficulty: 'Medium', bigO: 'O(n) avg', tag: 'Quickselect (Partition)', hint: 'Tận dụng hàm partition() của QuickSort để chỉ đệ quy vào 1 nửa chứa phần tử lớn thứ k.' },
    { id: 'lc-179', num: 179, moduleId: 'sorting', title: 'Largest Number', slug: 'largest-number', difficulty: 'Medium', bigO: 'O(n log n)', tag: 'Custom Comparator', hint: 'Trùng tư duy câu code Lab Đợt 2 HK202: định nghĩa tiêu chí so sánh chuỗi a + b > b + a.' },
    { id: 'lc-148', num: 148, moduleId: 'sorting', title: 'Sort List', slug: 'sort-list', difficulty: 'Medium', bigO: 'O(n log n)', tag: 'Merge Sort Linked List', hint: 'Kết hợp tìm giữa (slow/fast) + trộn 2 Linked List không tốn mảng phụ O(n).' },

    /* ===================== 4. SEARCHING & HASHING ===================== */
    { id: 'lc-704', num: 704, moduleId: 'hashing', title: 'Binary Search', slug: 'binary-search', difficulty: 'Easy', bigO: 'O(log n)', tag: 'Bất biến [lo, hi]', hint: 'Viết sạch mid = lo + (hi - lo)/2 và dùng đúng điều kiện lo <= hi để không bỏ sót biên.' },
    { id: 'lc-33',  num: 33,  moduleId: 'hashing', title: 'Search in Rotated Sorted Array', slug: 'search-in-rotated-sorted-array', difficulty: 'Medium', bigO: 'O(log n)', tag: 'Biến thể Binary Search', hint: 'Mỗi bước ít nhất 1 trong 2 nửa [lo..mid] hoặc [mid..hi] chắc chắn vẫn tăng dần — kiểm tra xem target nằm trong nửa đó không.' },
    { id: 'lc-1',   num: 1,   moduleId: 'hashing', title: 'Two Sum', slug: 'two-sum', difficulty: 'Easy', bigO: 'O(n)', tag: 'Bảng băm tra O(1)', hint: 'Giảm từ O(n²) xuống O(n) bằng Hash Map lưu {giá trị → chỉ số} và tìm bù target - nums[i].' },
    { id: 'lc-706', num: 706, moduleId: 'hashing', title: 'Design HashMap', slug: 'design-hashmap', difficulty: 'Easy', bigO: 'O(1) avg', tag: 'Chaining / Probing', hint: 'Tự cài đặt lại Hash Table từ đầu bằng mảng bucket (Separate Chaining) hoặc Open Addressing + Tombstone.' },
    { id: 'lc-128', num: 128, moduleId: 'hashing', title: 'Longest Consecutive Sequence', slug: 'longest-consecutive-sequence', difficulty: 'Medium', bigO: 'O(n)', tag: 'Hash Set', hint: 'Chỉ bắt đầu đếm từ số x mà x - 1 không nằm trong Hash Set để đảm bảo mỗi phần tử xét tối đa 2 lần.' },

    /* ===================== 5. BINARY TREE & BST ===================== */
    { id: 'lc-94',  num: 94,  moduleId: 'bst', title: 'Binary Tree Inorder Traversal', slug: 'binary-tree-inorder-traversal', difficulty: 'Easy', bigO: 'O(n)', tag: 'LNR (Đệ quy / Stack)', hint: 'Thử viết cả 2 bản: đệ quy và lặp bằng Stack để hiểu sâu cách Call Stack hoạt động.' },
    { id: 'lc-102', num: 102, moduleId: 'bst', title: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order-traversal', difficulty: 'Medium', bigO: 'O(n)', tag: 'BFS Queue theo tầng', hint: 'Chụp size = q.size() đầu mỗi vòng để gom đúng các nút thuộc cùng một mức L0, L1, L2...' },
    { id: 'lc-105', num: 105, moduleId: 'bst', title: 'Construct Binary Tree from Preorder and Inorder', slug: 'construct-binary-tree-from-preorder-and-inorder-traversal', difficulty: 'Medium', bigO: 'O(n)', tag: 'Dựng cây Pre+In', hint: 'Cài thành code C++ bài tập kinh điển dựng lại cây duy nhất từ PreOrder + InOrder.' },
    { id: 'lc-450', num: 450, moduleId: 'bst', title: 'Delete Node in a BST', slug: 'delete-node-in-a-bst', difficulty: 'Medium', bigO: 'O(h)', tag: 'Xóa 3 TH (Predecessor)', hint: 'Xử lý đủ 0/1/2 con — thử cài theo chuẩn HCMUT dùng Max-Left Predecessor (1 trái → hết phải).' },
    { id: 'lc-235', num: 235, moduleId: 'bst', title: 'Lowest Common Ancestor of a BST', slug: 'lowest-common-ancestor-of-a-binary-search-tree', difficulty: 'Medium', bigO: 'O(h)', tag: 'Tận dụng bất biến BST', hint: 'Nếu cả p, q < root đi trái; nếu cả hai > root đi phải; ngược lại chính root là LCA!' },

    /* ===================== 6. AVL & SPLAY TREE ===================== */
    { id: 'lc-110', num: 110, moduleId: 'avl-splay', title: 'Balanced Binary Tree', slug: 'balanced-binary-tree', difficulty: 'Easy', bigO: 'O(n)', tag: 'Kiểm tra |BF| ≤ 1', hint: 'Kiểm tra bất biến AVL tại mọi nút trong 1 lần duyệt bottom-up (trả -1 sớm ngay khi thấy lệch).' },
    { id: 'lc-108', num: 108, moduleId: 'avl-splay', title: 'Convert Sorted Array to BST', slug: 'convert-sorted-array-to-binary-search-tree', difficulty: 'Easy', bigO: 'O(n)', tag: 'Cây cân bằng chiều cao', hint: 'Luôn chọn phần tử giữa mid làm gốc để chiều cao cây chặt O(log n) giống cây cân bằng.' },
    { id: 'lc-1382', num: 1382, moduleId: 'avl-splay', title: 'Balance a Binary Search Tree', slug: 'balance-a-binary-search-tree', difficulty: 'Medium', bigO: 'O(n)', tag: 'Tái cân bằng BST', hint: 'Thu dãy InOrder (đã tăng dần!) rồi dựng lại BST cân bằng hoàn hảo ở giữa.' },
    { id: 'lc-98',  num: 98,  moduleId: 'avl-splay', title: 'Validate Binary Search Tree', slug: 'validate-binary-search-tree', difficulty: 'Medium', bigO: 'O(n)', tag: 'Bất biến toàn cục', hint: 'Truyền cận dưới/trên (minVal, maxVal) — nhớ dùng kiểu long long tránh tràn INT_MIN/INT_MAX!' },
    { id: 'lc-146', num: 146, moduleId: 'avl-splay', title: 'LRU Cache', slug: 'lru-cache', difficulty: 'Medium', bigO: 'O(1)', tag: 'Tư duy tự điều chỉnh (Splay)', hint: 'Giống triết lý 80/20 của Splay Tree: phần tử vừa truy cập được đưa lên đầu ưu tiên ngay lập tức!' },

    /* ===================== 7. B-TREE & MULTI-WAY TREES ===================== */
    { id: 'lc-938', num: 938, moduleId: 'btree', title: 'Range Sum of BST', slug: 'range-sum-of-bst', difficulty: 'Easy', bigO: 'O(n) / cắt tỉa', tag: 'Range Query', hint: 'Tương tự range query trên B-Tree: bỏ qua hẳn nhánh trái nếu node->val < low và nhánh phải nếu > high.' },
    { id: 'lc-590', num: 590, moduleId: 'btree', title: 'N-ary Tree Postorder Traversal', slug: 'n-ary-tree-postorder-traversal', difficulty: 'Easy', bigO: 'O(n)', tag: 'Cây đa phân (m-way)', hint: 'LeetCode không có bài B-Tree bậc m trực tiếp — luyện duyệt mảng nhiều con children[] giống nút M-Way.' },
    { id: 'lc-429', num: 429, moduleId: 'btree', title: 'N-ary Tree Level Order Traversal', slug: 'n-ary-tree-level-order-traversal', difficulty: 'Medium', bigO: 'O(n)', tag: 'BFS cây đa phân', hint: 'Mở rộng duyệt BFS theo mức cho nút có tối đa m cây con (mô phỏng các tầng trang đĩa B-Tree).' },
    { id: 'lc-230', num: 230, moduleId: 'btree', title: 'Kth Smallest Element in a BST', slug: 'kth-smallest-element-in-a-bst', difficulty: 'Medium', bigO: 'O(h + k)', tag: 'InOrder dừng sớm', hint: 'Dừng duyệt ngay khi đếm đủ k phần tử tăng dần — tư duy tối ưu truy vấn chỉ mục CSDL.' },
    { id: 'lc-173', num: 173, moduleId: 'btree', title: 'Binary Search Tree Iterator', slug: 'binary-search-tree-iterator', difficulty: 'Medium', bigO: 'O(1) avg', tag: 'Stack mô phỏng bộ nhớ', hint: 'Duyệt tăng dần từng bước bằng Stack chỉ tốn O(h) RAM — tương tự con trỏ đọc tuần tự trên đĩa.' },

    /* ===================== 8. BINARY HEAP & PRIORITY QUEUE ===================== */
    { id: 'lc-1046', num: 1046, moduleId: 'heap', title: 'Last Stone Weight', slug: 'last-stone-weight', difficulty: 'Easy', bigO: 'O(n log n)', tag: 'Max-Heap cơ bản', hint: 'Lặp rút 2 viên đá nặng nhất bằng priority_queue mặc định (Max-Heap), đẩy phần dư lại nếu > 0.' },
    { id: 'lc-703',  num: 703,  moduleId: 'heap', title: 'Kth Largest Element in a Stream', slug: 'kth-largest-element-in-a-stream', difficulty: 'Easy', bigO: 'O(log k)', tag: 'Min-Heap kích thước k', hint: 'Giữ đúng k phần tử lớn nhất trong Min-Heap (greater<int>): top() luôn là phần tử lớn thứ k!' },
    { id: 'lc-347',  num: 347,  moduleId: 'heap', title: 'Top K Frequent Elements', slug: 'top-k-frequent-elements', difficulty: 'Medium', bigO: 'O(n log k)', tag: 'HashMap + Min-Heap', hint: 'Đếm tần suất bằng HashMap rồi lọc top k bằng Min-Heap kích thước k (hoặc bucket sort O(n)).' },
    { id: 'lc-23',   num: 23,   moduleId: 'heap', title: 'Merge k Sorted Lists', slug: 'merge-k-sorted-lists', difficulty: 'Hard', bigO: 'O(N log k)', tag: 'Min-Heap k-way merge', hint: 'Đưa đầu của k danh sách vào Min-Heap; mỗi lần pop nhỏ nhất rồi đẩy nút tiếp theo của nó vào.' },
    { id: 'lc-295',  num: 295,  moduleId: 'heap', title: 'Find Median from Data Stream', slug: 'find-median-from-data-stream', difficulty: 'Hard', bigO: 'O(log n)', tag: '2 Heaps (Max + Min)', hint: 'Dùng Max-Heap giữ nửa nhỏ + Min-Heap giữ nửa lớn, luôn cân bằng lệch kích thước ≤ 1!' },

    /* ===================== 9. GRAPH ===================== */
    { id: 'lc-200',  num: 200,  moduleId: 'graph', title: 'Number of Islands', slug: 'number-of-islands', difficulty: 'Medium', bigO: 'O(M·N)', tag: 'BFS / DFS Thành phần liên thông', hint: 'Mỗi ô đất chưa thăm kích hoạt 1 lần BFS/DFS loang cả đảo (đánh dấu visited ngay khi push!).' },
    { id: 'lc-207',  num: 207,  moduleId: 'graph', title: 'Course Schedule', slug: 'course-schedule', difficulty: 'Medium', bigO: 'O(V + E)', tag: 'Kahn Topo / DFS 3 màu', hint: 'Cùng dạng bài canFinish() trong Lab HK202 — kiểm tra đồ thị có hướng có chứa chu trình không!' },
    { id: 'lc-210',  num: 210,  moduleId: 'graph', title: 'Course Schedule II', slug: 'course-schedule-ii', difficulty: 'Medium', bigO: 'O(V + E)', tag: 'Topological Sort đầy đủ', hint: 'Trả về thứ tự học hợp lệ theo thuật toán Kahn (in-degree == 0); mảng rỗng nếu có chu trình.' },
    { id: 'lc-1584', num: 1584, moduleId: 'graph', title: 'Min Cost to Connect All Points', slug: 'min-cost-to-connect-all-points', difficulty: 'Medium', bigO: 'O(E log V)', tag: 'MST Prim / Kruskal', hint: 'Tính khoảng cách Manhattan giữa mọi cặp điểm rồi chạy Prim (Min-Heap) hoặc Kruskal (DSU).' },
    { id: 'lc-743',  num: 743,  moduleId: 'graph', title: 'Network Delay Time', slug: 'network-delay-time', difficulty: 'Medium', bigO: 'O(E log V)', tag: 'Dijkstra SSSP', hint: 'Áp dụng đúng 4 bước Dijkstra (cạnh không âm) từ đỉnh k rồi lấy max(dist[1..n]).' }
  ];

  function getByModule(modId) {
    return PROBLEMS.filter(p => p.moduleId === modId);
  }
  function getAll() {
    return PROBLEMS.slice();
  }
  function getUrl(prob) {
    return prob && prob.slug ? `https://leetcode.com/problems/${prob.slug}/` : 'https://leetcode.com/problemset/';
  }
  function getSolvedSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }
  function saveSolvedSet(setObj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...setObj]));
    } catch (_) {}
  }
  function toggleSolved(id) {
    const s = getSolvedSet();
    if (s.has(id)) s.delete(id);
    else s.add(id);
    saveSolvedSet(s);
    return s;
  }
  function clearSolved() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  }
  function countForModule(modId, setOpt) {
    const s = setOpt || getSolvedSet();
    const list = getByModule(modId);
    const done = list.filter(p => s.has(p.id)).length;
    return { done, total: list.length };
  }

  global.DSALeetCodeData = {
    STORAGE_KEY,
    PROBLEMS,
    getByModule,
    getAll,
    getUrl,
    getSolvedSet,
    saveSolvedSet,
    toggleSolved,
    clearSolved,
    countForModule
  };
})(window);
