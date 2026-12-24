/* ==========================================================================
   Global DSA Reference Sheet Data (CO2003 — ĐH Bách Khoa TP.HCM)
   Powers the Non-Blocking Right Reference Drawer accessible from ANY tab!
   3 Tabs: Big-O & Algorithm Properties | C++ Exam Templates | Formulas & Rules
   ========================================================================== */
(function (global) {
  'use strict';

  const CATEGORIES = [
    { id: 'all', label: 'Tất cả' },
    { id: 'linear', label: 'Mảng / List / Stack / Queue' },
    { id: 'sorting', label: 'Sắp xếp (Sorting)' },
    { id: 'search-hash', label: 'Tìm kiếm & Hash' },
    { id: 'trees', label: 'BST / AVL / Splay / B-Tree' },
    { id: 'heap', label: 'Heap & PQ' },
    { id: 'graph', label: 'Đồ thị (Graph)' }
  ];

  const ITEMS = [
    /* ===================== LINEAR STRUCTURES ===================== */
    {
      name: 'Array / ArrayList (Mảng động)',
      category: 'linear',
      badge: 'Linear',
      best: 'Truy xuất O(1)',
      avg: 'Chèn/Xóa cuối O(1)*',
      worst: 'Chèn/Xóa đầu/giữa O(n)',
      space: 'O(n)',
      desc: 'Truy xuất ngẫu nhiên theo chỉ số tức thì O(1). Chèn/xóa ở đầu hoặc giữa phải dịch phần tử tốn O(n). Hàm ensureCapacity() cấp phát mảng mới lớn hơn khi đầy.',
      note: 'Tối ưu nhất khi truy xuất bất kỳ nhiều & chỉ thêm/xóa ở cuối (Đề 193 Q7).',
      simTab: 'linear'
    },
    {
      name: 'Sorted Array (Mảng đã sắp xếp)',
      category: 'linear',
      badge: 'Linear',
      best: 'Tìm kiếm O(log n)',
      avg: 'Tìm O(log n) · Chèn/Xóa O(n)',
      worst: 'Chèn/Xóa O(n)',
      space: 'O(n)',
      desc: 'Tìm kiếm nhị phân O(log n), nhưng thêm/xóa vẫn phải dời mảng O(n) để giữ thứ tự (Đề HK182 A1).',
      note: 'Bẫy thi: Tìm nhanh O(log n) nhưng Insert/Delete vẫn là O(n)!',
      simTab: 'hashing'
    },
    {
      name: 'Singly Linked List (DSLK Đơn — có head & tail)',
      category: 'linear',
      badge: 'Linear',
      best: 'Đầu/Cuối* O(1)',
      avg: 'Tìm / get(i) O(n)',
      worst: 'Xóa cuối O(n)!',
      space: 'O(n)',
      desc: 'Thêm đầu, xóa đầu, thêm cuối (có tail) đều O(1). Truy xuất phần tử kế tiếp O(1) nhưng phần tử đứng trước tốn O(n) ⇒ xóa nút cuối (removeLast) vẫn tốn O(n)!',
      note: 'Bẫy thi HK232 Q16 & Q21: Có tail vẫn tốn O(n) để xóa cuối vì cần tìm nút kế cuối!',
      simTab: 'linear'
    },
    {
      name: 'Circular Singly Linked List (Chỉ dùng 1 con trỏ tail)',
      category: 'linear',
      badge: 'Linear',
      best: 'Thêm cuối & Xóa đầu O(1)',
      avg: 'Tìm O(n)',
      worst: 'Xóa cuối O(n)',
      space: 'O(n)',
      desc: 'tail->next trỏ thẳng tới head! Nên chỉ cần 1 con trỏ tail vẫn thêm cuối O(1) và xóa đầu O(1) — cực tối ưu cho hàng đợi (Đề HK232 Q17 & Q18).',
      note: 'tail->next == head là biểu thức nhận diện DSLK vòng đơn.',
      simTab: 'linear'
    },
    {
      name: 'Doubly Linked List (DSLK Đôi — head & tail)',
      category: 'linear',
      badge: 'Linear',
      best: 'Đầu/Cuối O(1)',
      avg: 'get(i) / contains O(n)',
      worst: 'Chèn/Xóa tại vị trí i: O(n)',
      space: 'O(n)',
      desc: 'Mỗi Node có 2 liên kết (prev, next). addFirst, addLast, removeFirst, removeLast đều O(1)! Chèn q trước p (biết con trỏ p) là O(1).',
      note: 'Kích thước 1 đối tượng DLL (Đề 182 B1): head(8)+tail(8)+count(4) [+padding] + N × (data(4)+prev(8)+next(8)).',
      simTab: 'linear'
    },
    {
      name: 'Stack (Ngăn xếp — LIFO)',
      category: 'linear',
      badge: 'ADT',
      best: 'push / pop / top O(1)',
      avg: 'O(1)',
      worst: 'O(1)',
      space: 'O(n)',
      desc: 'Vào sau ra trước (LIFO), chỉ thao tác 1 đầu (top). Ứng dụng: gọi đệ quy, chuyển Infix→Postfix/Prefix, tính biểu thức, kiểm tra ngoặc, DFS.',
      note: 'Có thể cài bằng Mảng hoặc Linked List (Linked List hiếm khi đầy bộ nhớ cố định).',
      simTab: 'linear'
    },
    {
      name: 'Circular Queue (Hàng đợi vòng — FIFO)',
      category: 'linear',
      badge: 'ADT',
      best: 'enqueue / dequeue O(1)',
      avg: 'O(1)',
      worst: 'O(1)',
      space: 'O(m)',
      desc: 'Vào trước ra trước (FIFO), thao tác 2 đầu front & rear. Dùng mảng vòng tránh lãng phí ô trống khi dịch front. Có thể xảy ra rear < front!',
      note: 'Số phần tử: (rear - front + m) % m + 1 (nếu rear trỏ phần tử cuối). Ứng dụng: BFS, Round-Robin CPU Scheduling.',
      simTab: 'linear'
    },

    /* ===================== SORTING ALGORITHMS ===================== */
    {
      name: 'Straight Selection Sort (Sắp xếp Chọn)',
      category: 'sorting',
      badge: 'Không ổn định',
      best: 'O(n²)',
      avg: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1) In-place',
      desc: 'Mỗi pass chọn phần tử nhỏ nhất đoạn chưa sắp xếp đổi chỗ lên đầu. Số phép so sánh luôn đúng n(n-1)/2 ở mọi trường hợp (tốt = xấu = TB = O(n²)), ít hoán đổi nhất (≤ n-1).',
      note: 'Rất tốt khi cần tìm k phần tử lớn/nhỏ nhất (VD: 10 phần tử lớn nhất trong 10000 số → O(k·n), Đề HK232 Q38)!',
      simTab: 'sorting'
    },
    {
      name: 'Straight Insertion Sort (Sắp xếp Chèn)',
      category: 'sorting',
      badge: 'Ổn định ✓',
      best: 'O(n)',
      avg: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1) In-place',
      desc: 'Chèn từng phần tử vào vị trí đúng trong đoạn đã sắp xếp phía trước. Mảng càng gần sắp xếp tăng dần càng ít phép so sánh (Best-case = n - 1 so sánh ⇒ O(n)).',
      note: 'Dãy có ít nghịch thế (inversions) nhất ⇒ số phép so sánh ít nhất (Đề 181 Q15, HK232 Q36).',
      simTab: 'sorting'
    },
    {
      name: 'Bubble Sort (Sắp xếp Nổi bọt có cờ dừng)',
      category: 'sorting',
      badge: 'Ổn định ✓',
      best: 'O(n) (có flag)',
      avg: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1) In-place',
      desc: 'Đổi chỗ các cặp kề nghịch thứ tự; nếu 1 vòng không có swap nào thì dừng sớm → O(n) best-case. Xấu nhất (ngược thứ tự): n(n-1)/2 swap.',
      note: 'Không có cờ dừng thì best-case vẫn là O(n²).',
      simTab: 'sorting'
    },
    {
      name: 'Shell Sort (Chèn bước nhảy giảm dần)',
      category: 'sorting',
      badge: 'Không ổn định',
      best: 'O(n log n)',
      avg: 'O(n^1.25..1.5)',
      worst: 'O(n²)',
      space: 'O(1) In-place',
      desc: 'Cải tiến của Insertion Sort: sắp xếp các dãy con cách nhau khoảng k (gap), giảm dần k về 1. Mỗi nhóm {i, i+k, i+2k...} được sắp xếp độc lập!',
      note: 'Cực hay thi viết mảng sau bước k=3 hoặc k=5 (Đề 171 Q11, 191 Q1a, 221 Q40, HK232 Q39).',
      simTab: 'sorting'
    },
    {
      name: 'Quick Sort (Sắp xếp Nhanh — Hoare / Lomuto)',
      category: 'sorting',
      badge: 'Không ổn định',
      best: 'O(n log n)',
      avg: 'O(n log n)',
      worst: 'O(n²)',
      space: 'O(log n) Stack',
      desc: 'Chọn pivot, phân hoạch mảng thành ≤ pivot và ≥ pivot rồi đệ quy 2 phía. Xấu nhất O(n²) khi mảng đã sắp xếp và chọn pivot đầu/cuối (hoặc nhiều khóa trùng M << N).',
      note: '3 cách cải tiến (Đề 182 E3): Pivot ngẫu nhiên / Median-of-3, chuyển sang Insertion Sort khi mảng nhỏ, xử lý 3-way partition cho khóa trùng. Nếu tìm median O(n) làm pivot ⇒ worst-case O(n log n)!',
      simTab: 'sorting'
    },
    {
      name: 'Merge Sort (Sắp xếp Trộn)',
      category: 'sorting',
      badge: 'Ổn định ✓',
      best: 'O(n log n)',
      avg: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n) phụ',
      desc: 'Chia đôi mảng liên tục và trộn 2 nửa đã sắp xếp. Đảm bảo O(n log n) mọi trường hợp, ổn định, nhưng tốn O(n) bộ nhớ phụ trên mảng.',
      note: 'Giải thuật sắp xếp TỐT NHẤT cho Linked List (O(n log n) thời gian, O(1) bộ nhớ con trỏ — Quiz Sorting Q1) & Sắp xếp ngoài!',
      simTab: 'sorting'
    },
    {
      name: 'Heap Sort (Sắp xếp Vun đống)',
      category: 'sorting',
      badge: 'Không ổn định',
      best: 'O(n log n)',
      avg: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(1) In-place',
      desc: 'Pha 1: Build Max-Heap O(n). Pha 2: lặp n-1 lần đổi gốc về cuối và ReHeapDown O(log n). Tốt = Trung bình = Xấu = O(n log n), không cần mảng phụ O(1).',
      note: 'So với MergeSort: cùng O(n log n) thời gian nhưng khác bộ nhớ (O(1) vs O(n) — Đề 171 Q5, 193 Q9)!',
      simTab: 'sorting'
    },

    /* ===================== SEARCHING & HASHING ===================== */
    {
      name: 'Linear Search (Tìm kiếm Tuần tự)',
      category: 'search-hash',
      badge: 'Search',
      best: 'O(1)',
      avg: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      desc: 'Duyệt từng phần tử từ đầu đến cuối; dùng được cho mảng chưa sắp xếp hoặc Linked List.',
      note: 'Với mảng chưa sắp xếp, tìm kiếm bắt buộc tốn O(n) (Đề 202-DT Q9).',
      simTab: 'hashing'
    },
    {
      name: 'Binary Search (Tìm kiếm Nhị phân)',
      category: 'search-hash',
      badge: 'Search',
      best: 'O(1)',
      avg: 'O(log₂ n)',
      worst: 'O(log₂ n)',
      space: 'O(1) lặp / O(log n) đệ quy',
      desc: 'Yêu cầu mảng ĐÃ SẮP XẾP và hỗ trợ truy xuất ngẫu nhiên. Mỗi bước loại bỏ một nửa không gian tìm kiếm.',
      note: 'Chú ý điều kiện while(low <= high) — nếu viết while(low < high) sẽ bỏ sót phần tử biên (Đề 221 Q5)!',
      simTab: 'hashing'
    },
    {
      name: 'Jump Search (Tìm kiếm Nhảy khối)',
      category: 'search-hash',
      badge: 'Search',
      best: 'O(1)',
      avg: 'O(√n)',
      worst: 'O(√n)',
      space: 'O(1)',
      desc: 'Nhảy từng khối kích thước tối ưu m = ⌊√n⌋ đến khi arr[min(step, n)-1] >= x, sau đó dò tuyến tính trong khối đó.',
      note: 'Kiểm tra kỹ biên min(step, n)-1 để tránh truy cập ngoài mảng (Đề 231 Q39)!',
      simTab: 'hashing'
    },
    {
      name: 'Interpolation Search (Tìm kiếm Nội suy)',
      category: 'search-hash',
      badge: 'Search',
      best: 'O(1)',
      avg: 'O(log(log n)) (phân bố đều)',
      worst: 'O(n) (phân bố lệch)',
      space: 'O(1)',
      desc: 'Ước lượng vị trí tuyến tính: pos = lo + ⌊(x - a[lo])·(hi - lo) / (a[hi] - a[lo])⌋. Siêu nhanh trên dữ liệu phân bố đều.',
      note: 'Kiểm tra điều kiện biên x >= a[lo] && x <= a[hi] để tránh chia 0 hoặc vượt biên (Đề 231 Q17)!',
      simTab: 'hashing'
    },
    {
      name: 'Hash Table — Separate Chaining (Tạo chuỗi)',
      category: 'search-hash',
      badge: 'Hash',
      best: 'O(1)',
      avg: 'O(1 + α)',
      worst: 'O(n)',
      space: 'O(M + n)',
      desc: 'Mỗi khe (bucket) trỏ tới một danh sách liên kết chứa các khóa đồng nghĩa (synonyms). Hệ số tải α = n/M có thể > 1, xóa rất dễ dàng.',
      note: 'Đụng độ là 2 khóa KHÁC nhau sinh ra CÙNG giá trị băm (Đề 221 Q36).',
      simTab: 'hashing'
    },
    {
      name: 'Hash Table — Linear Probing',
      category: 'search-hash',
      badge: 'Open Addr',
      best: 'O(1)',
      avg: 'O(1) (α nhỏ)',
      worst: 'O(n)',
      space: 'O(M)',
      desc: 'hp(k, i) = (h(k) + i) mod M. Dễ bị Gom cụm chính cấp (Primary Clustering): các khóa có h(k) khác nhau dính thành mảng liên tiếp dài.',
      note: 'Khi XÓA khóa trong Linear Probing phải đặt dấu Tombstone (DELETED) hoặc dịch lại cụm để không làm gãy chuỗi dò (Đề 182 F2)!',
      simTab: 'hashing'
    },
    {
      name: 'Hash Table — Quadratic Probing',
      category: 'search-hash',
      badge: 'Open Addr',
      best: 'O(1)',
      avg: 'O(1)',
      worst: 'O(n)',
      space: 'O(M)',
      desc: 'hp(k, i) = (h(k) + c₁·i + c₂·i²) mod M. Loại bỏ Primary Clustering nhưng vẫn bị Gom cụm thứ cấp (Secondary Clustering — các khóa cùng h(k) đi chung chuỗi dò).',
      note: 'Nếu M nguyên tố và α < 0.5 thì đảm bảo tìm được chỗ trống (với +i²).',
      simTab: 'hashing'
    },
    {
      name: 'Hash Table — Double Hashing (Băm đôi)',
      category: 'search-hash',
      badge: 'Open Addr',
      best: 'O(1)',
      avg: 'O(1)',
      worst: 'O(n)',
      space: 'O(M)',
      desc: 'hp(k, i) = (h₁(k) + i·h₂(k)) mod M. Bước nhảy phụ thuộc khóa k nên loại bỏ cả Primary lẫn Secondary Clustering — tốt nhất trong Open Addressing (Đề 231 Q19)!',
      note: 'Yêu cầu h₂(k) ≠ 0 và gcd(h₂(k), M) = 1 (thường chọn M nguyên tố, h₂(k) = 1 + (k mod R) với R < M).',
      simTab: 'hashing'
    },

    /* ===================== TREES ===================== */
    {
      name: 'Binary Tree Traversals (NLR / LNR / LRN / BFS)',
      category: 'trees',
      badge: 'Tree',
      best: 'O(n)',
      avg: 'O(n)',
      worst: 'O(n)',
      space: 'O(h) DFS / O(w) BFS',
      desc: 'PreOrder (NLR), InOrder (LNR), PostOrder (LRN) dùng đệ quy/Stack; LevelOrder (BFS) dùng Queue. Khôi phục duy nhất cây khi biết (InOrder + PreOrder) HOẶC (InOrder + PostOrder).',
      note: 'NLR và LRN đảo ngược nhau ⇔ cây suy biến (mỗi nút tối đa 1 con, chiều cao = tổng số nút — Đề 221 Q30)!',
      simTab: 'bst'
    },
    {
      name: 'Binary Search Tree (BST)',
      category: 'trees',
      badge: 'Tree',
      best: 'O(log n)',
      avg: 'O(log n)',
      worst: 'O(n) (cây xiên)',
      space: 'O(n)',
      desc: 'Trái < Gốc ≤ Phải (quy ước HCMUT). Duyệt InOrder (LNR) luôn cho dãy tăng dần! Khôi phục duy nhất BST chỉ cần PreOrder HOẶC PostOrder.',
      note: 'Bẫy thi HK231 Q31: BST KHÔNG luôn có tìm kiếm O(log n) — trường hợp xấu nhất chèn dãy đã sắp xếp sẽ suy biến thành O(n)!',
      simTab: 'bst'
    },
    {
      name: 'AVL Tree (Cây Nhị phân Tìm kiếm Cân bằng)',
      category: 'trees',
      badge: 'Balanced',
      best: 'O(log n)',
      avg: 'O(log n)',
      worst: 'O(log n) mọi thao tác!',
      space: 'O(n)',
      desc: 'Mọi nút có Balance Factor ∈ {-1, 0, +1}. Tái cân bằng bằng 4 phép xoay LL, RR, LR, RL. Chiều cao h < 1.44·log₂(n + 2).',
      note: 'Bẫy thi HK221 Q25: Cây AVL KHÔNG nhất thiết là cây đầy đủ/gần đầy đủ! Chênh lệch giữa 2 lá có thể > 1 (VD cây Fibonacci cao 4 có lá mức 1 và mức 3)! Chèn n² phần tử vào AVL n nút: O(n² log n).',
      simTab: 'avl-splay'
    },
    {
      name: 'Splay Tree (Cây Tự điều chỉnh)',
      category: 'trees',
      badge: 'Self-Adjust',
      best: 'O(1) (truy cập lại)',
      avg: 'O(log n) Amortized',
      worst: 'O(n) (1 thao tác đơn lẻ!)',
      space: 'O(n)',
      desc: 'Đưa nút vừa chèn/tìm/truy cập lên làm gốc qua Zig, Zag, Zig-Zig, Zag-Zag, Zig-Zag, Zag-Zig. Cực hiệu quả cho Cache / dữ liệu có tính cục bộ thời gian.',
      note: 'Bẫy thi HK231 Q22 & Quiz Splay: Chèn dãy tăng/giảm dần tạo cây xiên chiều cao = n ⇒ 1 thao tác có thể tốn O(n), chỉ O(log n) theo nghĩa khấu hao (amortized)!',
      simTab: 'avl-splay'
    },
    {
      name: 'B-Tree (Cây Đa phân Cân bằng bậc m)',
      category: 'trees',
      badge: 'Multiway',
      best: 'O(log_m n)',
      avg: 'O(log_{⌈m/2⌉} n)',
      worst: 'O(log_{⌈m/2⌉} n)',
      space: 'O(n)',
      desc: 'Tất cả lá cùng mức. Gốc: 1..m-1 khóa (2..m con nếu không phải lá). Nút khác: ⌈m/2⌉-1 .. m-1 khóa (⌈m/2⌉..m con). Tối ưu cho CSDL và truy xuất đĩa cứng (giảm chiều cao cây).',
      note: 'Chiều cao h (gốc h=1) chứa tối đa mʰ − 1 entries (Đề 221 Q24: m=4, h=4 ⇒ 255).',
      simTab: 'btree'
    },
    {
      name: 'k-D Tree (Cây Tìm kiếm k chiều)',
      category: 'trees',
      badge: 'Spatial',
      best: 'O(log n)',
      avg: 'O(log n)',
      worst: 'O(n)',
      space: 'O(n)',
      desc: 'Phân hoạch không gian k chiều lần lượt theo từng trục tọa độ (x, y, z...) theo từng mức của cây.',
      note: 'Giải pháp tối ưu cho tập điểm 3D (x, y, z) số lượng lớn (Đề HK231 Q42: k-D tree với k = 3)!',
      simTab: 'bst'
    },

    /* ===================== HEAP ===================== */
    {
      name: 'Binary Heap (Min-Heap / Max-Heap)',
      category: 'heap',
      badge: 'Heap',
      best: 'Peek O(1) · Build O(n)',
      avg: 'Insert / DeleteTop O(log n)',
      worst: 'Search khóa bất kỳ O(n)!',
      space: 'O(n) Mảng',
      desc: 'Cây nhị phân hoàn chỉnh (Complete Binary Tree) lưu trong mảng 0-indexed: cha ⌊(i-1)/2⌋, con 2i+1 & 2i+2. Mục đích: Priority Queue (lấy Max/Min nhanh), KHÁC với BST/AVL/B-Tree dùng để tìm kiếm (Đề 201 Q5)!',
      note: 'Bẫy thi HK231 Q31 & Q46: Heap KHÔNG tìm kiếm trong O(log n) (tốn O(n))! BuildHeap bottom-up (Floyd) tốn O(n), còn chèn từng phần tử tốn O(n log n).',
      simTab: 'heap'
    },

    /* ===================== GRAPHS ===================== */
    {
      name: 'Biểu diễn Đồ thị: Adjacency Matrix vs List',
      category: 'graph',
      badge: 'Graph',
      best: 'Matrix: kiểm cạnh O(1)',
      avg: 'List: bộ nhớ O(V + E)',
      worst: 'Matrix: bộ nhớ O(V²)',
      space: 'O(V²) / O(V+E)',
      desc: 'Ma trận kề tốt cho đồ thị dày (|E| ≈ |V|²) và kiểm tra cạnh (u,v) trong O(1). Danh sách kề tốt cho đồ thị thưa (|E| ≪ |V|²), tổng độ dài danh sách = |E| (có hướng) hoặc 2|E| (vô hướng).',
      note: 'Bẫy thi HK181 Q4: Ma trận đối xứng vẫn CÓ THỂ là đồ thị có hướng (nếu mọi cạnh đều có chiều ngược)! Số cạnh đồ thị vô hướng = (số ô ≠ 0) / 2.',
      simTab: 'graph'
    },
    {
      name: 'BFS (Breadth-First Search — Queue)',
      category: 'graph',
      badge: 'Graph',
      best: 'O(V + E) List',
      avg: 'O(V + E) / O(V²) Matrix',
      worst: 'O(V + E) / O(V²)',
      space: 'O(V) Queue',
      desc: 'Duyệt theo từng lớp khoảng cách bằng Queue (FIFO). Tìm đường đi ngắn nhất (ít cạnh nhất) trên đồ thị KHÔNG trọng số!',
      note: 'Quy ước HCMUT: thêm các đỉnh kề vào Queue theo thứ tự alphabet (A→Z).',
      simTab: 'graph'
    },
    {
      name: 'DFS (Depth-First Search — Đệ quy / Stack)',
      category: 'graph',
      badge: 'Graph',
      best: 'O(V + E) List',
      avg: 'O(V + E) / O(V²) Matrix',
      worst: 'O(V + E) / O(V²)',
      space: 'O(V) Stack',
      desc: 'Đi sâu hết nhánh rồi quay lui bằng đệ quy hoặc Stack (LIFO). Ứng dụng: phát hiện chu trình, thành phần liên thông, Topological Sort, tìm đường.',
      note: 'Xóa 1 đỉnh từ đồ thị đơn V đỉnh, C thành phần liên thông: số TPLT mới ∈ [C − 1, V − 1] (Đề HK231 Q1: 20 đỉnh 8 TPLT ⇒ [7, 19])!',
      simTab: 'graph'
    },
    {
      name: 'Topological Sort (Kahn BFS & DFS Finish)',
      category: 'graph',
      badge: 'DAG',
      best: 'O(V + E)',
      avg: 'O(V + E)',
      worst: 'O(V + E)',
      space: 'O(V)',
      desc: 'Sắp xếp các đỉnh của đồ thị có hướng không chu trình (DAG) sao cho mọi cạnh u → v thì u đứng trước v. Kahn dùng đếm bậc vào (in-degree) & Queue; DFS đảo ngược thứ tự kết thúc.',
      note: 'Đồ thị có thể có NHIỀU thứ tự Topo hợp lệ — kiểm tra nhanh bằng cách duyệt mọi cạnh u→v xem u có đứng trước v không!',
      simTab: 'graph'
    },
    {
      name: 'MST — Prim & Kruskal',
      category: 'graph',
      badge: 'MST',
      best: 'O(E log V)',
      avg: 'Prim O(V² / E log V) · Kruskal O(E log E)',
      worst: 'O(V²) / O(E log E)',
      space: 'O(V + E)',
      desc: 'Tìm cây khung nhỏ nhất gồm đúng V−1 cạnh trên đồ thị vô hướng liên thông có trọng số. Prim mở rộng từ 1 đỉnh (tốt cho đồ thị dày); Kruskal sắp xếp cạnh tăng dần + Union-Find (tốt cho đồ thị thưa).',
      note: 'Bẫy thi HK171 Q14: Prim KHÔNG tìm đường đi ngắn nhất giữa 2 đỉnh, mà tìm Cây phủ tối thiểu (MST)!',
      simTab: 'graph'
    },
    {
      name: 'Dijkstra Shortest Path (Đường đi ngắn nhất)',
      category: 'graph',
      badge: 'SP',
      best: 'O((V+E) log V) Heap',
      avg: 'O(V²) Matrix / O((V+E) log V) Heap',
      worst: 'O(V²) / O((V+E) log V)',
      space: 'O(V)',
      desc: 'Tìm đường đi ngắn nhất từ 1 nguồn đến mọi đỉnh trên đồ thị trọng số KHÔNG ÂM. Lặp V−1 (hoặc V) bước chọn đỉnh u chưa chốt có dist[u] nhỏ nhất rồi relax các đỉnh kề v: if(dist[u]+w(u,v) < dist[v]).',
      note: 'Dùng Min-Heap cho minDistance giảm độ phức tạp từ O(V²) xuống O((V+E) log V) (Đề HK231 Q56)! Không dùng được cho cạnh trọng số âm.',
      simTab: 'graph'
    },
    {
      name: 'Counting Sort (Sắp xếp đếm phân phối)',
      category: 'sorting',
      badge: 'NON-CMP',
      best: 'O(n + k)',
      avg: 'O(n + k)',
      worst: 'O(n + k)',
      space: 'O(n + k)',
      desc: 'Sắp xếp các khóa nguyên trong phạm vi [0, k] bằng mảng đếm tần suất (không so sánh cặp phần tử). Tính tổng tiền tố rồi đặt ngược từ cuối mảng để đảm bảo tính ổn định (Stable).',
      note: 'Phá vỡ cận dưới Ω(n log n) khi k = O(n), nhưng không phù hợp khi giá trị khóa quá lớn/rời rạc.',
      simTab: 'sorting'
    },
    {
      name: 'Radix Sort (LSD — Sắp xếp theo cơ số)',
      category: 'sorting',
      badge: 'NON-CMP',
      best: 'O(d(n + k))',
      avg: 'O(d(n + k))',
      worst: 'O(d(n + k))',
      space: 'O(n + k)',
      desc: 'Sắp xếp từng chữ số từ hàng đơn vị (LSD) lên hàng cao nhất bằng Queue / Counting Sort ổn định (d là số chữ số, k là cơ số — thường k = 10).',
      note: 'Liên hệ trực tiếp với ứng dụng Queue trong Quiz HCMUT StackQueue P2 Q1!',
      simTab: 'sorting'
    },
    {
      name: 'Red-Black Tree (Cây Đỏ-Đen)',
      category: 'trees',
      badge: 'BST',
      best: 'O(log n)',
      avg: 'O(log n)',
      worst: 'O(log n)',
      space: 'O(n)',
      desc: 'BST tự cân bằng bằng tô màu Đỏ/Đen (gốc Đen, không 2 Đỏ liên tiếp, black-height bằng nhau trên mọi nhánh). Chiều cao ≤ 2·log₂(n+1).',
      note: 'Xoay ít hơn AVL khi chèn/xóa (tối đa 2 lần chèn / 3 lần xóa) → nền tảng của std::map & std::set trong C++ STL.',
      simTab: 'avl-splay'
    },
    {
      name: 'Bellman-Ford (SSSP có cạnh âm)',
      category: 'graph',
      badge: 'SP',
      best: 'O(E)',
      avg: 'O(V · E)',
      worst: 'O(V · E)',
      space: 'O(V)',
      desc: 'Tìm đường đi ngắn nhất từ 1 nguồn ngay cả khi đồ thị có cạnh trọng số âm bằng cách lặp relax toàn bộ E cạnh đúng V−1 lần. Vòng lặp thứ V vẫn cải thiện được dist[] ⇒ tồn tại chu trình âm!',
      note: 'Chậm hơn Dijkstra trên đồ thị không âm, nhưng an toàn khi có trọng số âm.',
      simTab: 'graph'
    },
    {
      name: 'Floyd-Warshall (All-Pairs Shortest Paths)',
      category: 'graph',
      badge: 'APSP',
      best: 'O(V³)',
      avg: 'O(V³)',
      worst: 'O(V³)',
      space: 'O(V²)',
      desc: 'Quy hoạch động 3 vòng lặp (k từ 0..V−1, rồi i, j) cập nhật d[i][j] = min(d[i][j], d[i][k] + d[k][j]) để tìm đường đi ngắn nhất giữa MỌI cặp đỉnh (xử lý được cạnh âm nếu không có chu trình âm).',
      note: 'Kiểm tra chu trình âm nhanh: tồn tại đỉnh i sao cho d[i][i] < 0.',
      simTab: 'graph'
    },
    {
      name: 'Bucket Sort (Sắp xếp theo xô)',
      category: 'sorting',
      badge: 'NON-CMP',
      best: 'O(n + k)',
      avg: 'O(n + k)',
      worst: 'O(n²)',
      space: 'O(n + k)',
      desc: 'Phân phối dữ liệu (thường đều trong [0, 1)) vào k xô (bucket), sắp xếp nội bộ từng xô (Insertion Sort) rồi nối kết quả lại.',
      note: 'Bổ sung đề cương HK261 Buổi 8: rơi về O(n²) nếu dữ liệu phân bố lệch dồn hết vào 1 xô.',
      simTab: 'sorting'
    },
    {
      name: 'External Sorting (k-Way / Polyphase Merge)',
      category: 'sorting',
      badge: 'DISK',
      best: 'O(N log k)*',
      avg: 'O(N log k)*',
      worst: 'O(N log k)*',
      space: 'O(M) RAM',
      desc: 'Sắp xếp file lớn hơn RAM: (1) Chia thành R run đã sort (Replacement Selection kéo dài run TB ~2M), (2) Trộn k run cùng lúc bằng Min-Heap kích thước k qua ⌈log_k R⌉ lượt đọc/ghi đĩa.',
      note: 'Bổ sung đề cương HK261 Buổi 8: chi phí chính là Disk I/O, không phải phép so sánh trong RAM.',
      simTab: 'sorting'
    },
    {
      name: 'Self-Organizing List (MTF / Transpose / Count)',
      category: 'search-hash',
      badge: 'SEARCH',
      best: 'O(1)',
      avg: 'Tối ưu dữ liệu lệch',
      worst: 'O(n)',
      space: 'O(1) / O(n)†',
      desc: 'Tự dịch phần tử vừa tìm thấy lên trước để tăng tốc truy vấn lặp: Move-to-Front (lên đầu ngay), Transpose (đổi với nút liền trước), Frequency Count (giữ thứ tự giảm dần số lần tìm — tốn thêm biến count†).',
      note: 'Bổ sung đề cương HK261 Buổi 9 (Danh sách tự tổ chức).',
      simTab: 'hashing'
    },
    {
      name: 'Hash Functions (Division / Mult / Mid-Square / Folding)',
      category: 'search-hash',
      badge: 'HASH',
      best: 'O(1)',
      avg: 'O(1)',
      worst: 'O(1)',
      space: 'O(1)',
      desc: 'Division (k mod M, M nguyên tố), Multiplication (⌊M·(k·A mod 1)⌋), Mid-Square (lấy chữ số giữa của k²), Folding (Shift giữ chiều / Boundary đảo đoạn chẵn rồi cộng mod M), Radix Transformation.',
      note: 'Bổ sung đề cương HK261 Buổi 10 (Thiết kế hàm băm tốt & đều).',
      simTab: 'hashing'
    },
    {
      name: 'Expression Tree (Cây biểu thức)',
      category: 'trees',
      badge: 'TREE',
      best: 'Dựng O(n)',
      avg: 'Duyệt/Tính O(n)',
      worst: 'O(n)',
      space: 'O(n)',
      desc: 'Cây nhị phân có lá là toán hạng và nút trong là toán tử (nếu toán tử 2 ngôi: lá = toán tử + 1). Duyệt NLR → Prefix, LNR (thêm ngoặc) → Infix, LRN → Postfix. Dựng từ Postfix bằng 1 Stack (pop phải trước, trái sau!).',
      note: 'Bổ sung đề cương HK261 Buổi 5.',
      simTab: 'bst'
    },
    {
      name: 'ADT, C++ Templates & Exception Handling',
      category: 'linear',
      badge: 'CPP/ADT',
      best: '—',
      avg: '—',
      worst: '—',
      space: '—',
      desc: 'ADT mô tả giao diện phép toán (độc lập cài đặt); Data Structure là hiện thực cụ thể. template<typename T> viết mã tổng quát dùng lại nhiều kiểu; try/throw/catch bắt lỗi biên (pop rỗng, chia 0, sai index) tách khỏi giá trị trả về.',
      note: 'Bổ sung đề cương HK261 Buổi 1 (ôn tập nền tảng từ CO1027).',
      simTab: 'complexity'
    }
  ];

  const TEMPLATES = [
    {
      title: '1. Chèn nút q trước nút p trong Doubly Linked List (Đề HK232 Q19)',
      topic: 'Linked List',
      code: `q->next = p;
q->prev = p->prev;
if (p->prev != nullptr) p->prev->next = q;
p->prev = q;`
    },
    {
      title: '2. Xóa phần tử trùng liên tiếp trong SLL (CK HK203 Q2)',
      topic: 'Linked List',
      code: `void reduceDuplicate(Node* root) {
    Node* cur = root;
    while (cur && cur->next) {
        if (cur->data == cur->next->data) {
            Node* tmp = cur->next;
            cur->next = tmp->next;
            delete tmp;
        } else cur = cur->next;
    }
}`
    },
    {
      title: '3. Tính chiều cao & Đếm số nút lá / nút 2 con Binary Tree (CK 221 Q42, 231 Q47, 211 Q5)',
      topic: 'Binary Tree',
      code: `int height(Node* root) {
    if (root == nullptr) return 0; // Quy ước gốc cao = 1
    return 1 + max(height(root->left), height(root->right));
}
int countLeaves(Node* root) {
    if (!root) return 0;
    if (!root->left && !root->right) return 1;
    return countLeaves(root->left) + countLeaves(root->right);
}
int countTwoChildren(Node* root) {
    if (!root) return 0;
    int self = (root->left && root->right) ? 1 : 0;
    return self + countTwoChildren(root->left) + countTwoChildren(root->right);
}`
    },
    {
      title: '4. Kiểm tra Cây Nhị phân Tìm kiếm isBST (CK HK221 Q43)',
      topic: 'BST',
      code: `bool checkBST(BinNode<E>* pRoot, BinNode<E>* pLeft = nullptr, BinNode<E>* pRight = nullptr) {
    if (!pRoot) return true;
    if (pLeft  && pRoot->element() < pLeft->element())  return false;
    if (pRight && pRoot->element() > pRight->element()) return false;
    return checkBST(pRoot->left(), pLeft, pRoot)
        && checkBST(pRoot->right(), pRoot, pRight);
}`
    },
    {
      title: '5. Kiểm tra Cây Nhị phân Hoàn chỉnh isComplete bằng Queue (CK HK231 Q4–5)',
      topic: 'Binary Tree',
      code: `bool isComplete(BNode<E>* root) {
    if (!root) return true;
    queue<BNode<E>*> q; q.push(root);
    bool seenNull = false;
    while (!q.empty()) {
        BNode<E>* u = q.front(); q.pop();
        if (u->left())  { if (seenNull) return false; q.push(u->left()); }  else seenNull = true;
        if (u->right()) { if (seenNull) return false; q.push(u->right()); } else seenNull = true;
    }
    return true;
}`
    },
    {
      title: '6. Cây AVL — Xoay Trái / Phải & Chèn tái cân bằng (CK HK231 Q2)',
      topic: 'AVL Tree',
      code: `Node* rotateRight(Node* y) {
    Node* x = y->pLeft; Node* T2 = x->pRight;
    x->pRight = y; y->pLeft = T2;
    updateHeight(y); updateHeight(x);
    return x;
}
Node* rotateLeft(Node* x) {
    Node* y = x->pRight; Node* T2 = y->pLeft;
    y->pLeft = x; x->pRight = T2;
    updateHeight(x); updateHeight(y);
    return y;
}
// Sau khi chèn đệ quy: int bal = getBalance(subroot); // h(L) - h(R)
// LL: if (bal > 1 && val < subroot->pLeft->data)  return rotateRight(subroot);
// RR: if (bal < -1 && val >= subroot->pRight->data) return rotateLeft(subroot);
// LR: if (bal > 1 && val >= subroot->pLeft->data) { subroot->pLeft = rotateLeft(subroot->pLeft); return rotateRight(subroot); }
// RL: if (bal < -1 && val < subroot->pRight->data){ subroot->pRight = rotateRight(subroot->pRight); return rotateLeft(subroot); }`
    },
    {
      title: '7. Binary Heap — BuildHeap O(n), isMinHeap & replace (CK 201 Q19, 231 Q48–49, 182 D3)',
      topic: 'Heap',
      code: `void buildHeap(int a[], int n) { // O(n) — KHÔNG dùng insert từng phần tử!
    for (int i = n / 2 - 1; i >= 0; i--) reHeapDown(a, n, i);
}
bool isMinHeap(int harr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {
        if (harr[i] > harr[2 * i + 1]) return false;
        if (2 * i + 2 < n && harr[i] > harr[2 * i + 2]) return false;
    }
    return true;
}
void MaxHeap::replace(int idx, int val) {
    int old = a[idx]; a[idx] = val;
    if (val > old) reHeapUp(idx); else if (val < old) reHeapDown(idx);
}`
    },
    {
      title: '8. QuickSort Partition (Hoare đầu/giữa & Lomuto) + Randomized Pivot (CK 181 Q27)',
      topic: 'Sorting',
      code: `int partitionHoareFirst(int a[], int lo, int hi) {
    int left = lo, right = hi, pivot = a[lo];
    while (left <= right) {
        while (left <= hi && a[left] <= pivot) left++;
        while (right >= lo && a[right] > pivot) right--;
        if (left < right) swap(a[left], a[right]);
    }
    swap(a[lo], a[right]);
    return right;
}`
    },
    {
      title: '9. Binary Search, Jump Search & Interpolation Search (CK HK231 Q17 & Q39)',
      topic: 'Searching',
      code: `// Jump Search (CK 231 Q39):
int step = sqrt(n), prev = 0;
while (arr[min(step, n) - 1] < x) {
    prev = step; step += sqrt(n);
    if (prev >= n) return -1;
}
while (arr[prev] < x) { prev++; if (prev == min(step, n)) return -1; }
return (arr[prev] == x) ? prev : -1;

// Interpolation Search Line 1 (CK 231 Q17):
pos = i1 + float(i2 - i1) * (x - arr[i1]) / (arr[i2] - arr[i1]);`
    },
    {
      title: '10. Đồ thị — Dijkstra trên Ma trận Trọng số (CK HK231 Q52–56)',
      topic: 'Graph',
      code: `void dijkstra(int src) {
    vector<int> dist(nover, INT_MAX);
    vector<bool> sptSet(nover, false);
    dist[src] = 0;
    for (int count = 0; count < nover - 1; count++) {
        int u = minDistance(dist, sptSet);
        sptSet[u] = true;
        for (int v = 0; v < nover; v++)
            if (!sptSet[v] && wm[u][v] && dist[u] != INT_MAX
                && dist[u] + wm[u][v] < dist[v])
                dist[v] = dist[u] + wm[u][v];
    }
}`
    },
    {
      title: '11. Circular Queue — Enqueue trả về số slot trống (CK 181 Q26 & 193 Q28)',
      topic: 'Queue',
      code: `class CircularQueue {
    dRecord** arr; int cap, front, rear, count;
public:
    CircularQueue(int size) : cap(size), front(0), rear(-1), count(0) {
        arr = new dRecord*[cap];
    }
    int enqueue(dRecord* pData) {
        if (count == cap) return -1; // Queue full
        rear = (rear + 1) % cap;
        arr[rear] = pData; count++;
        return cap - count; // Số slot còn trống
    }
};`
    },
    {
      title: '12. Biểu thức Cây đối xứng ExpTree::isSymmetric (CK HK211 Q26)',
      topic: 'Binary Tree',
      code: `bool isSame(Node* a, Node* b) {
    if (!a && !b) return true;
    if (!a || !b) return false;
    return a->value == b->value && isSame(a->left, b->left) && isSame(a->right, b->right);
}
bool symRec(Node* u) {
    if (!u || (!u->left && !u->right)) return true;
    return isSame(u->left, u->right) && symRec(u->left) && symRec(u->right);
}
bool ExpTree::isSymmetric() { return symRec(root); }`
    }
  ];

  const RULES_MARKDOWN = `### 1. Quy ước Vàng trong Đề thi HCMUT (CO2003)
| Hạng mục | Quy ước chuẩn CO2003 | Ví dụ thực chiến |
| :--- | :--- | :--- |
| **Chiều cao Cây (Height)** | Cây rỗng $H = 0$, cây 1 nút gốc **$H = 1$** (mức gốc là **level 0**). | Cây cao $H$: số nút $H \\le N \\le 2^H - 1$ (Đề 211 Q23, 202 Q4). |
| **Độ sâu nút (Depth)** | Gốc có \`depth = 0\` (= số nút tổ tiên trực tiếp & gián tiếp). | Đề 231 Q34 & Q41. |
| **BST khóa trùng** | Trái \`<\` gốc, Phải \`>=\` gốc (hoặc bỏ qua nếu đề nói không chấp nhận khóa trùng). | Đề 201 Q18, 231 Q32. |
| **Xóa nút 2 con BST / AVL / B-Tree** | Luôn thay bằng **phần tử LỚN NHẤT trên cây con bên TRÁI** (In-order Predecessor)! | Đề 201 Q14, 211 Q19, 202 Q2, Quiz B-Tree Q2. |
| **Ưu tiên duyệt Đồ thị** | Khi chọn đỉnh kề kế tiếp trong BFS / DFS / Topo: ưu tiên theo **thứ tự Alphabet** (A→Z) hoặc số tăng dần. | Đề 221, 211 Q3, 171 Q23, 231 Q18/44. |
| **QuickSort Partition** | Nếu đề chọn **index \`N/2\`** làm pivot → dùng Hoare 2 con trỏ quét 2 đầu (không đổi pivot về biên). | Đề 171, 181, 193, 221 Q38/50. |
| **Heap 0-indexed** | Cha \`⌊(i-1)/2⌋\`, Con trái \`2i+1\`, Con phải \`2i+2\`, nút nội cuối \`⌊n/2⌋-1\`. | Đề 221 Q10, 231 Q48–49. |

### 2. Bảng Công thức Nhanh (Cây, B-Tree, Độ phức tạp)
- **Tổng số học & Hình học:**
  $$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}, \\quad \\sum_{i=0}^{k} 2^i = 2^{k+1}-1, \\quad n + \\frac{n}{2} + \\frac{n}{4} + \\dots < 2n = O(n)$$
- **Định lý Thợ (Master Theorem)** cho $T(n) = aT(n/b) + \\Theta(n^d)$ ($a \\ge 1, b > 1$):
  - Nếu $d < \\log_b a \\implies T(n) = \\Theta(n^{\\log_b a})$
  - Nếu $d = \\log_b a \\implies T(n) = \\Theta(n^d \\log n)$
  - Nếu $d > \\log_b a \\implies T(n) = \\Theta(n^d)$
- **Cây AVL:**
  - Số nút ít nhất của AVL cao $h$: $N(1)=1, N(2)=2, N(h) = N(h-1) + N(h-2) + 1 = F_{h+2} - 1$.
  - VD: AVL 7 nút có chiều cao tối đa = **4** ($N(4)=7$ — Quiz AVL Q1!).
  - Chiều cao tối đa với $p$ nút: $h < 1.44 \\log_2(p+2)$ (KHÔNG phải $\\log_2 p$ — Đề 231 Q60!).
- **Cây B-Tree bậc $m$ ($m \\ge 3$):**
  - Số khóa tối thiểu / nút khác gốc: $\\lceil m/2 \\rceil - 1$; tối đa: $m - 1$.
  - Số con tối thiểu / nút trong: $\\lceil m/2 \\rceil$; tối đa: $m$.
  - Số entries tối đa với chiều cao $h$ (gốc $h=1$): $E_{\\max} = m^h - 1$ (Đề 221 Q24: $4^4 - 1 = 255$).
- **Đồ thị đơn $V$ đỉnh, $E$ cạnh:**
  - Vô hướng: $0 \\le |E| \\le \\frac{|V|(|V|-1)}{2}$. Có hướng: $0 \\le |E| \\le |V|(|V|-1)$ (có khuyên: $|V|^2$).
  - Cây khung (Spanning Tree) luôn có đúng **$|V| - 1$ cạnh**.`;

  global.DSAReferenceData = {
    CATEGORIES,
    ITEMS,
    TEMPLATES,
    RULES_MARKDOWN
  };
})(window);
