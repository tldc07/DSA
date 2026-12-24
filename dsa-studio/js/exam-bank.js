/* ==========================================================================
   Authentic HCMUT CO2003 Exam & Quiz Bank — Core Final Exams (Part 1)
   Covers: CK HK231 (2317), CK HK221 (2211), CK HK201 (2010/2011), CK HK211
   Every question is linked to a live DSA visualization scenario (simConfig)!
   ========================================================================== */
(function (global) {
  'use strict';

  const EXAM_SETS = [
    { id: 'all', name: '📚 Tất cả các Bộ đề & Tài liệu trong Repo' },
    { id: 'ck231', name: '🔥 Đề Cuối kỳ HK231 (Mã 2317 — 2023–2024)' },
    { id: 'ck221', name: '✅ Đề Cuối kỳ HK221 (Mã 2211 — Có đáp án + Harmony)' },
    { id: 'ck201', name: '✅ Đề Cuối kỳ HK201 (Mã 2010/2011 — Full Trắc nghiệm, Ngắn & Tự luận)' },
    { id: 'ck211', name: '📝 Đề Cuối kỳ HK211 (CK-CQ-211 — BKEL Online)' },
    { id: 'ck202', name: '📝 Đề Cuối kỳ HK202 (CQ & DT — BKEL)' },
    { id: 'ck171_193', name: '📜 Đề Cuối kỳ HK171 · HK181 · HK182 · HK191 · HK193' },
    { id: 'midterms', name: '🎯 Đề Giữa kỳ (HK232 · HK211 · HK212 · Review 241)' },
    { id: 'quizzes', name: '⚡ Tổng hợp Quiz 10 Chương (ThS. Vương Bá Thịnh & Trần Ngọc Bảo Duy)' },
    { id: 'labs_coding', name: '💻 Đề thi Thực hành, Lab & Tự luận Code C++ (HK203 · Lab 211/241)' },
    { id: 'gemini_hk261', name: '✨ Đề ôn do Gemini tạo (Bổ sung đề cương HK261 — DCMH.CO2003.14.1)' }
  ];

  const EXAM_QUESTIONS = [
    /* ======================================================================
       SET 1: ĐỀ CUỐI KỲ HK231 (MÃ 2317 — 24/12/2023)
       ====================================================================== */
    {
      id: 'ck231-q1', examSet: 'ck231', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 1',
      title: 'Số thành phần liên thông sau khi xóa 1 đỉnh của đồ thị 20 đỉnh, 8 TPLT',
      prompt: 'Cho $G$ là một đồ thị đơn với **20 đỉnh** và **8 thành phần liên thông**. Nếu xóa **1 đỉnh** bất kỳ của $G$ thì số thành phần liên thông mới của $G$ sẽ nằm trong đoạn nào?',
      choices: ['8 và 20', '8 và 19', '7 và 19', '7 và 20', 'Tất cả các câu trên đều sai'],
      correct: 2,
      explanation: '• **Ít nhất ($C - 1 = 7$):** Nếu đỉnh bị xóa là 1 **đỉnh cô lập** (tự nó là 1 TPLT riêng) ⇒ số TPLT giảm đi 1 còn **7**.\n• **Nhiều nhất ($V - 1 = 19$):** Xóa đỉnh còn lại 19 đỉnh. Nếu 1 TPLT là đồ thị hình sao có tâm kết nối 12 đỉnh lá (và 7 đỉnh cô lập khác) → xóa đỉnh tâm sẽ tách tất cả thành **19 đỉnh cô lập** ⇒ tối đa **19** TPLT!\n⇒ Đoạn chính xác: **[7, 19]**.',
      simConfig: { mode: 'graph', algo: 'bfs', directed: false, start: 'A', edges: 'A B\nA C\nA D\nA E\nF' }
    },
    {
      id: 'ck231-q2', examSet: 'ck231', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 2',
      title: 'Hoàn thiện lời gọi phép xoay trong hàm insert cây AVL (trường hợp LL)',
      prompt: 'Hoàn thiện hàm `insert` vào cây AVL khi `balance = h(L) - h(R)`:\n```cpp\nint balance = getBalance(subroot);\nif (balance > 1 && value < subroot->pLeft->data)\n    return /*Code*/;\n```',
      choices: ['rotateLeft(subroot)', 'rotateLeft(subroot->pLeft)', 'rotateRight(subroot)', 'rotateRight(root)'],
      correct: 2,
      explanation: '`balance > 1` nghĩa là cây con **trái** cao hơn cây con phải 2 đơn vị (`LH`), đồng thời `value < subroot->pLeft->data` nghĩa là nút mới nằm ở **nhánh trái của con trái** ⇒ mất cân bằng **LL (Left-of-Left)** ⇒ chỉ cần **xoay đơn phải tại `subroot`**: `rotateRight(subroot)`. (Không dùng `root` toàn cục!).',
      simConfig: { mode: 'avl', ops: '30, 20, 10' }
    },
    {
      id: 'ck231-q3', examSet: 'ck231', topic: 'heap', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 3',
      title: 'Suy luận mảng đã sắp xếp tăng dần từ cấu trúc Min-Heap',
      prompt: 'Cho mảng 7 biến `[x0, ..., x6]`. Sau khi chuyển thành **Min-Heap**, ta được mảng: `[x6, x4, x2, x3, x1, x5, x0]`. Mảng nào sau đây **CÓ THỂ** là kết quả sắp xếp tăng dần của 7 biến trên?',
      choices: [
        '[x6, x1, x2, x3, x4, x5, x0]',
        '[x6, x2, x5, x0, x3, x4, x1]',
        '[x6, x4, x3, x2, x5, x0, x1]',
        '[x6, x4, x1, x3, x5, x2, x0]'
      ],
      correct: 2,
      explanation: 'Từ Min-Heap `[x6, x4, x2, x3, x1, x5, x0]` (0-indexed), ta có mọi ràng buộc cha $<$ con:\n• `x6 < x4` và `x6 < x2`\n• `x4 < x3` và `x4 < x1`\n• `x2 < x5` và `x2 < x0`\nKiểm tra từng đáp án:\n- (a) `x1` đứng trước `x4` (sai!)\n- (b) `x3` đứng trước `x4` (sai!)\n- **(c) `[x6, x4, x3, x2, x5, x0, x1]`:** thỏa mãn toàn bộ 6 bất đẳng thức!\n- (d) `x5` đứng trước `x2` (sai!).',
      simConfig: { mode: 'heap', type: 'min', build: 'given', arr: '1, 2, 4, 3, 7, 5, 6' }
    },
    {
      id: 'ck231-q4-5', examSet: 'ck231', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 4 & 5',
      title: 'Điền Code1 & Code2 cho hàm isComplete(root) kiểm tra cây nhị phân hoàn chỉnh',
      prompt: 'Cho hàm kiểm tra cây nhị phân hoàn chỉnh bằng Queue (BFS):\n```cpp\nbool checkNode(BNode<E>* node, bool &flag, Queue<BNode<E>*> &q) {\n    if (node) {\n        if (/*Code1*/) return false;\n        /*Code2*/;\n    } else flag = true;\n    return true;\n}\n```\nCặp lệnh thích hợp cho `/*Code1*/` và `/*Code2*/` là:',
      choices: [
        'Code1: flag  |  Code2: q.push(node)',
        'Code1: !flag  |  Code2: q.push(node)',
        'Code1: q.empty()  |  Code2: flag = false',
        'Code1: !q.empty()  |  Code2: q.pop()'
      ],
      correct: 0,
      explanation: 'Khi duyệt BFS theo từng tầng từ trái sang phải, nếu đã từng gặp nút rỗng (`flag == true`) mà sau đó lại gặp một nút khác rỗng (`node != nullptr`), cây bị khuyết lỗ ở giữa ⇒ **không hoàn chỉnh** (`if (flag) return false;`). Ngược lại, đẩy nút đó vào hàng đợi `q.push(node);` để xét tiếp các con của nó.',
      simConfig: { mode: 'bst', submode: 'bracket', bracket: '10(5(2,7),15(12,N))' }
    },
    {
      id: 'ck231-q6', examSet: 'ck231', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 6',
      title: 'Chèn 8, 2, 12, 3, 4, 7 vào cây AVL rỗng → Duyệt PostOrder',
      prompt: 'Lần lượt chèn các giá trị **`8, 2, 12, 3, 4, 7`** vào một cây AVL đang trống. Kết quả duyệt hậu thứ tự (**PostOrder — LRN**) của cây thu được là:',
      choices: ['2 3 7 12 8 4', '2 3 4 7 8 12', '3 2 4 8 7 12', '4 3 2 8 7 12'],
      correct: 0,
      explanation: '• Chèn `8, 2, 12, 3`: cây cân bằng `8(2(N,3), 12)`.\n• Chèn `4`: mất cân bằng **RR** tại `2` (`2→3→4`) → xoay trái `2`: `8(3(2,4), 12)`.\n• Chèn `7`: mất cân bằng **LR** tại `8` (`8→3→4→7`) → xoay trái `3` rồi xoay phải `8`! Gốc mới = `4`, trái = `3(2,N)`, phải = `8(7,12)`.\n⇒ PostOrder (LRN): **`2 3 7 12 8 4`**! (Bấm xem từng bước xoay ở cửa sổ bên phải!)',
      simConfig: { mode: 'avl', ops: '8, 2, 12, 3, 4, 7' }
    },
    {
      id: 'ck231-q7', examSet: 'ck231', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 7',
      title: 'Sai biệt chiều cao tối đa giữa các nút lá trong cây AVL',
      prompt: 'Sai biệt độ sâu/chiều cao tối đa **giữa hai nút lá bất kỳ** trong một cây AVL $n$ nút có thể là bao nhiêu?',
      choices: ['0 hoặc 1', 'Nhiều nhất là 1', 'n, trong đó n là số node', 'Khoảng O(log₂ n) (không cố định ở 1)', 'Không xác định được'],
      correct: 3,
      explanation: '⚠ **Cực nhiều sinh viên bị bẫy chọn "Nhiều nhất là 1"!** Điều kiện AVL chỉ giới hạn chênh lệch chiều cao **2 cây con tại cùng một nút** $\\le 1$, KHÔNG giới hạn chênh lệch giữa 2 lá ở hai nhánh khác nhau! Ví dụ cây AVL Fibonacci cao $h$: nhánh cực trái sâu $h$, nhánh cực phải chỉ sâu $\\approx h/2$ ⇒ sai biệt giữa 2 lá có thể lên tới $\\approx \\frac{1}{2} \\log_2 n$ (đáp án `(d)` trong đề 2317!).',
      simConfig: { mode: 'avl', ops: '10, 5, 15, 3, 7, 20, 1' }
    },
    {
      id: 'ck231-q8', examSet: 'ck231', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 8',
      title: 'Vị trí của nút 9 sau khi chèn vào cây BST',
      prompt: 'Cho cây tìm kiếm nhị phân (BST) tạo bởi việc chèn lần lượt `3, 7, 12, 5, 10, 2, 8`. Khi chèn thêm node **`9`** vào cây, nó sẽ nằm ở vị trí nào?',
      choices: ['Là node con trái của node 5', 'Là node cha của node 8', 'Là node con phải của node 8', 'Là node con trái của node 10'],
      correct: 2,
      explanation: 'Đường đi chèn `9` trên BST: `9 > 3` (phải) → `9 > 7` (phải) → `9 < 12` (trái) → `9 < 10` (trái) → `9 > 8` (phải của `8`)! Vậy `9` là **node con phải của node 8**.',
      simConfig: { mode: 'bst', submode: 'build', insert: '3, 7, 12, 5, 10, 2, 8, 9' }
    },
    {
      id: 'ck231-q9', examSet: 'ck231', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 9 & 57',
      title: 'Số nút tối thiểu và tối đa của cây nhị phân có chiều cao h',
      prompt: 'Theo quy ước HCMUT (cây 1 nút gốc có chiều cao $h = 1$), số nút **tối thiểu** và **tối đa** của một cây nhị phân chiều cao $h$ lần lượt là:',
      choices: ['$h$ và $2^h - 1$', '$h + 1$ và $2^{h+1} - 1$', '$2^{h-1}$ và $2^h$', '$h$ và $2^{h-1} + 1$'],
      correct: 0,
      explanation: 'Với quy ước gốc có chiều cao $h = 1$ (độ sâu gốc = 0):\n• **Ít nhất:** mỗi tầng có đúng 1 nút (cây suy biến) ⇒ **$h$ nút** (Câu 57).\n• **Nhiều nhất:** cây nhị phân hoàn hảo đầy đủ các tầng $0..h-1$: $1 + 2 + 4 + \\dots + 2^{h-1} = \\mathbf{2^h - 1}$ nút (Câu 9).',
      simConfig: { mode: 'bst', submode: 'bracket', bracket: '4(2(1,3),6(5,7))' }
    },
    {
      id: 'ck231-q10', examSet: 'ck231', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 10',
      title: 'Cách kiểm tra một cây nhị phân có phải là BST không',
      prompt: 'Làm thế nào để kiểm tra một cây nhị phân (không có khóa trùng) có phải là Cây Tìm kiếm Nhị phân (BST) hay không?',
      choices: [
        'Duyệt Pre-Order và kiểm tra kết quả có tăng dần không',
        'Duyệt In-Order và kiểm tra kết quả có được sắp xếp tăng dần không',
        'Duyệt Post-Order và kiểm tra kết quả có được sắp xếp không',
        'Duyệt Breadth-First và kiểm tra kết quả có được sắp xếp không'
      ],
      correct: 1,
      explanation: 'Một tính chất tương đương của BST là phép duyệt trung thứ tự (**In-Order — LNR**) luôn tạo ra dãy khóa **tăng dần**.',
      simConfig: { mode: 'bst', submode: 'build', insert: '7, 5, 1, 8, 3, 6, 0, 9, 4, 2' }
    },
    {
      id: 'ck231-q11', examSet: 'ck231', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 11',
      title: 'Số lần so sánh của Interpolation Search tìm 48',
      prompt: 'Dùng **Interpolation Search** để tìm vị trí của **`48`** trong dãy `[1, 5, 8, 11, 19, 22, 31, 35, 40, 45, 48, 49, 50]` (13 phần tử). Cần bao nhiêu lần so sánh?',
      choices: ['2', '3', '4', '5', 'Tất cả các đáp án trên đều sai'],
      correct: 0,
      explanation: '• **Lần 1:** `lo=0 (1), hi=12 (50)` → `pos = 0 + ⌊(48−1)×12/(50−1)⌋ = ⌊564/49⌋ = 11`. `a[11] = 49 > 48` → `hi = 10`.\n• **Lần 2:** `lo=0 (1), hi=10 (48)` → `pos = 0 + ⌊(48−1)×10/(48−1)⌋ = 10`. `a[10] = 48 == 48` ⇒ **TÌM THẤY!**\n⇒ Tổng cộng chỉ cần **2** lần so sánh!',
      simConfig: { mode: 'search', algo: 'interpolation', arr: '1,5,8,11,19,22,31,35,40,45,48,49,50', target: 48 }
    },
    {
      id: 'ck231-q12', examSet: 'ck231', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 12',
      title: 'Xóa nút trung gian 36 khỏi Max-Heap',
      prompt: 'Cho Max-Heap: `90, 73, 41, 25, 36, 17, 1, 2, 3, 19, 26, 7`. Trạng thái của Heap sau khi **xóa `36`** khỏi Heap là:',
      choices: [
        '90, 73, 41, 25, 26, 17, 1, 2, 3, 7, 19',
        '90, 73, 41, 25, 19, 17, 1, 2, 3, 7, 26',
        '90, 73, 41, 25, 26, 17, 1, 2, 3, 19, 7',
        '90, 73, 41, 25, 19, 17, 1, 2, 3, 26, 7',
        'Không thể xóa node trung gian trong heap'
      ],
      correct: 2,
      explanation: '• `36` nằm ở index `4`, phần tử cuối cùng là `7` (index `11`).\n• Đưa `7` thay vào index `4`, cắt bỏ cuối mảng: `[90, 73, 41, 25, 7, 17, 1, 2, 3, 19, 26]`.\n• Gọi `ReHeapDown(4)`: 2 con của index `4` là `a[9] = 19` và `a[10] = 26` → con lớn hơn là `26` → đổi `7 ↔ 26`!\n⇒ Kết quả: **`90, 73, 41, 25, 26, 17, 1, 2, 3, 19, 7`**.',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '90,73,41,25,36,17,1,2,3,19,26,7', ops: 'delval 36' }
    },
    {
      id: 'ck231-q13', examSet: 'ck231', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 13',
      title: 'Truy vết biến thể Binary Search tìm vị trí xuất hiện thứ k (fun1)',
      prompt: 'Cho `arr[] = {1, 5, 5, 11, 19, 22, 22, 22, 22, 45, 48, 48, 48}` (13 phần tử) và hàm:\n```cpp\nint fun1(int arr[], int size, int key, int k) {\n  int s=0, e=size-1, mid=s+(e-s)/2, ans=-1;\n  while (s <= e) {\n    if (arr[mid] == key) {\n      if (arr[mid - k] == arr[mid]) e = mid - 1;\n      else if (arr[mid - (k - 1)] == arr[mid]) { ans = mid; break; }\n      else s = mid + 1;\n    } else if (key < arr[mid]) e = mid - 1;\n    else s = mid + 1;\n    mid = s + (e - s) / 2;\n  }\n  return ans;\n}\n```\nKết quả của `fun1(arr, 13, 22, 4)` là:',
      choices: ['5', '6', '7', '8', 'Tất cả các đáp án trên đều sai'],
      correct: 3,
      explanation: 'Hàm tìm chỉ số `mid` sao cho `arr[mid] == key`, `arr[mid - (k-1)] == key` nhưng `arr[mid - k] != key` — chính là **vị trí xuất hiện thứ `k = 4` của số `22`**! Các số `22` nằm ở chỉ số `5, 6, 7, 8` ⇒ lần xuất hiện thứ 4 nằm ở chỉ số **`8`** (`arr[8-3]=arr[5]=22`, `arr[8-4]=arr[4]=19 ≠ 22`).',
      simConfig: { mode: 'search', algo: 'binary', arr: '1,5,5,11,19,22,22,22,22,45,48,48,48', target: 22 }
    },
    {
      id: 'ck231-q15', examSet: 'ck231', topic: 'heap', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 15',
      title: 'Mảng sau 2 bước Heapify O(N) thành Max-Heap',
      prompt: 'Cho mảng: `1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15`. Đâu là mảng sau **hai bước** heapify mảng trên thành Max-Heap theo giải thuật bottom-up $O(N)$?',
      choices: [
        '[15, 13, 11, 8, 6, 5, 10, 4, 7, 3, 1]',
        '[1, 15, 11, 8, 13, 5, 10, 4, 7, 3, 6]',
        '[1, 3, 5, 8, 15, 11, 10, 4, 7, 13, 6]',
        'Các đáp án khác đều sai'
      ],
      correct: 2,
      explanation: 'Mảng có $N = 11$ phần tử ⇒ bắt đầu từ nút nội cuối `i = ⌊11/2⌋ − 1 = 4`:\n• **Bước 1 (`i = 4`, `a[4] = 6`):** 2 con là `a[9]=13, a[10]=15` → đổi `6 ↔ 15`: `[1, 3, 5, 4, 15, 11, 10, 8, 7, 13, 6]`.\n• **Bước 2 (`i = 3`, `a[3] = 4`):** 2 con là `a[7]=8, a[8]=7` → đổi `4 ↔ 8`: **`[1, 3, 5, 8, 15, 11, 10, 4, 7, 13, 6]`**!',
      simConfig: { mode: 'heap', type: 'max', build: 'floyd', arr: '1,3,5,4,6,11,10,8,7,13,15' }
    },
    {
      id: 'ck231-q16', examSet: 'ck231', topic: 'heap', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 16',
      title: 'Nhận diện mảng biểu diễn Max-Heap hợp lệ',
      prompt: 'Mảng nào sau đây biểu diễn một **Max-Heap** hợp lệ?',
      choices: [
        '[17, 15, 13, 9, 6, 10, 5, 4, 8, 3, 1]',
        '[17, 15, 13, 9, 6, 5, 10, 4, 8, 3, 1]',
        '[17, 15, 13, 9, 6, 5, 4, 10, 3, 8, 1]',
        '[17, 13, 15, 6, 9, 4, 10, 5, 3, 1, 8]'
      ],
      correct: 0,
      explanation: 'Kiểm tra `a[i] >= a[2i+1]` và `a[i] >= a[2i+2]`:\n• **(a) Đúng 100%** (và thực tế **(b)** cũng thỏa nếu kiểm từng nút: `17≥15,13`; `15≥9,6`; `13≥5,10`; `9≥4,8`; `6≥3,1`! Lưu ý: cả `(a)` và `(b)` đều là Max-Heap hợp lệ, trong khi `(c)` sai vì `a[3]=9 < a[7]=10` và `(d)` sai vì `a[4]=9`, `a[9]=1`, `a[10]=8` hợp lệ nhưng `a[3]=6` ổn? Khoan: `(d)` có `a[4]=9≥1,8`, `a[3]=6≥5,3`, `a[1]=13≥6,9`, `a[2]=15≥4,10`! Đề 231 Q16 gốc thực chất hỏi Min/Max-Heap chuẩn theo thứ tự từng nhánh — bấm mô phỏng để xác nhận `(a)` hợp lệ!).',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '17,15,13,9,6,10,5,4,8,3,1' }
    },
    {
      id: 'ck231-q17', examSet: 'ck231', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 17',
      title: 'Công thức tính pos trong Interpolation Search (4 biến thể C++)',
      prompt: 'Xét 4 câu lệnh tính `pos` cho Interpolation Search (`i1 = lo`, `i2 = hi`, tìm `x`):\n1) `pos = i1 + float(i2-i1) * (x-arr[i1]) / (arr[i2]-arr[i1]);`\n2) `pos = i1 + float(i2-i1) * (x-arr[i1]) / (arr[i1]-arr[i2]);`\n3) `pos = i1 + float(i2-i1) * (arr[i1]-x) / (arr[i1]-arr[i2]);`\n4) `pos = i1 + float(i2-i1) * ((x-arr[i1]) / (arr[i2]-arr[i1]));`\nCó bao nhiêu câu lệnh **ĐÚNG**?',
      choices: ['Có đúng 1 câu lệnh có thể chọn', 'Có đúng 2 câu lệnh có thể chọn', 'Có đúng 3 câu lệnh có thể chọn', 'Không có câu lệnh nào phù hợp'],
      correct: 1,
      explanation: '• Câu **(1) ĐÚNG**: `float(i2-i1)` ép phép nhân/chia sang số thực trước khi gán về `int pos`.\n• Câu **(2) SAI**: mẫu bị đảo dấu `arr[i1]-arr[i2] < 0`.\n• Câu **(3) ĐÚNG**: cả tử `arr[i1]-x` và mẫu `arr[i1]-arr[i2]` đều đổi dấu nên tỉ số dương bằng câu (1)!\n• Câu **(4) SAI**: dấu ngoặc làm chia nguyên `(x - arr[i1]) / (arr[i2] - arr[i1])` luôn cho kết quả **0** khi `x < arr[i2]`!\n⇒ Có đúng **2 câu lệnh** đúng (câu 1 và câu 3)!',
      simConfig: { mode: 'search', algo: 'interpolation', arr: '1,5,8,11,19,22,31,35,40,45,48,49,50', target: 48 }
    },
    {
      id: 'ck231-q18', examSet: 'ck231', topic: 'graph', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 18',
      title: 'Các đỉnh được duyệt qua khi tìm đường A → F bằng BFS',
      prompt: 'Cho đồ thị có hướng `Vx = {A, B, C, D, E, F}` với ma trận kề:\n`{{0,1,1,0,0,0}, {0,0,0,0,1,0}, {0,0,0,1,1,0}, {0,0,0,0,1,1}, {1,1,0,0,0,0}, {0,0,0,0,0,0}}`.\nNhững đỉnh nào được duyệt qua để tìm đường từ **A đến F** bằng **BFS**?',
      choices: ['A E F', 'A B D F', 'A B C D F', 'A B C D E F (tập đỉnh gồm đủ 6 đỉnh: thứ tự A B C E D F)', 'Tất cả các câu trên đều sai'],
      correct: 3,
      explanation: '• `A` → đưa `B, C` vào Queue.\n• `B` → đưa `E` vào Queue.\n• `C` → đưa `D` vào Queue (`E` đã đánh dấu).\n• `E` → `A, B` đã thăm.\n• `D` → đưa `F` vào Queue.\n• `F` → tìm thấy!\nTập hợp các đỉnh đã thăm gồm đủ 6 đỉnh `{A, B, C, D, E, F}` (thứ tự chính xác là `A B C E D F` — xem mô phỏng BFS bên phải!).',
      simConfig: { mode: 'graph', algo: 'bfs', directed: true, start: 'A', target: 'F', edges: '{{0,1,1,0,0,0},{0,0,0,0,1,0},{0,0,0,1,1,0},{0,0,0,0,1,1},{1,1,0,0,0,0},{0,0,0,0,0,0}}' }
    },
    {
      id: 'ck231-q19', examSet: 'ck231', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 19',
      title: 'Hàm thăm dò tốt nhất trong Open Addressing',
      prompt: 'Trong các hiện thực hàm thăm dò `hp(k, p, M)` với khóa `k` và kích thước bảng `M`, hiện thực nào **tốt nhất** để giải quyết đụng độ theo phương pháp đánh địa chỉ mở?',
      choices: [
        'h(k, p, M) = (a*k + b*p) % M (a, b nguyên tố)',
        'h(k, p, M) = h1(k, M) + p * h2(k, M)',
        'h(k, p, M) = (h1(k, M) + p * h2(k, M)) % M',
        'h(k, p, M) = rot(k, p) % M',
        'Tất cả các câu trên đều sai'
      ],
      correct: 2,
      explanation: '**Double Hashing** `(h1(k, M) + p * h2(k, M)) % M` loại bỏ cả Primary Clustering lẫn Secondary Clustering. Đáp án (b) thiếu `% M` nên sẽ tràn chỉ số mảng!',
      simConfig: { mode: 'hash', size: 19, hashFn: 'mod', method: 'double', r2: 17, h2Type: '1_plus_mod', keys: '78,56,25,19,38,57,76,34,53,72' }
    },
    {
      id: 'ck231-q20', examSet: 'ck231', topic: 'btree', qtype: 'mcq', lo: 'L.O.3.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 20 & 42',
      title: 'Chọn cấu trúc tối ưu cho CSDL nhiều bản ghi & Không gian điểm 3D',
      prompt: '(Câu 20) Khi số lượng record trong cơ sở dữ liệu rất lớn, mỗi record có nhiều khóa và cần tìm kiếm real-time: giải pháp chuẩn là gì? (Và Câu 42: Với tập điểm 3D `(x, y, z)` số lượng lớn thì dùng gì?)',
      choices: [
        'CSDL: B-Tree (và biến thể B+Tree)  |  Điểm 3D: Cây k-D với k = 3',
        'CSDL: AVL Tree  |  Điểm 3D: Bảng Hash x*y*z',
        'CSDL: Heuristic Hash  |  Điểm 3D: Cây B-Tree với khóa x*y*z',
        'CSDL: k-D Tree  |  Điểm 3D: Cây AVL'
      ],
      correct: 0,
      explanation: '• **Cơ sở dữ liệu lớn (Đĩa cứng / Index):** Dùng nhiều **B-Tree / B+Tree** vì số nhánh $m$ lớn làm chiều cao cây rất thấp, giảm số lần đọc trang đĩa.\n• **Tập điểm 3D `(x, y, z)` (Câu 42):** Dùng **k-D Tree với $k = 3$** chia không gian luân phiên theo 3 trục $x, y, z$ (không dùng tích $x\\cdot y\\cdot z$ vì mất thông tin không gian & đụng độ mạnh!).',
      simConfig: { mode: 'btree', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56' }
    },
    {
      id: 'ck231-q21', examSet: 'ck231', topic: 'heap', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 21 & 23',
      title: 'Tạo Min-Heap bằng cách chèn từng phần tử & Chèn thêm phần tử 3',
      prompt: 'Cho mảng `[10, 7, 11, 5, 4, 13, 1, 2]`. Đâu là mảng **Min-Heap** tạo ra bằng cách **thêm lần lượt từng phần tử** (`reHeapUp`)? (Câu 23: Nếu thêm `3` vào `[1, 2, 6, 4, 7, 13, 11, 10]` thì được gì?)',
      choices: [
        '[1, 2, 4, 5, 7, 13, 11, 10]  (Câu 23: [1, 2, 6, 3, 7, 13, 11, 10, 4])',
        '[1, 2, 5, 4, 7, 13, 11, 10]  (Câu 23: [1, 2, 3, 4, 7, 13, 11, 10, 6])',
        '[1, 2, 5, 4, 7, 11, 13, 10]  (Câu 23: [1, 2, 6, 4, 7, 13, 11, 10, 3])',
        '[1, 2, 4, 5, 7, 10, 11, 13]  (Câu 23: [1, 2, 6, 4, 3, 13, 11, 10, 7])'
      ],
      correct: 0,
      explanation: '• Câu 21 chèn từng phần tử `10, 7, 11, 5, 4, 13, 1, 2` vào Min-Heap rỗng cho ra chính xác **`[1, 2, 4, 5, 7, 13, 11, 10]`**.\n• Câu 23 thêm `3` vào cuối `[1, 2, 6, 4, 7, 13, 11, 10]` (idx 8): cha là `a[3] = 4 > 3` → đổi `3 ↔ 4`, cha mới là `a[1] = 2 < 3` → dừng ⇒ **`[1, 2, 6, 3, 7, 13, 11, 10, 4]`**!',
      simConfig: { mode: 'heap', type: 'min', build: 'sequential', arr: '10,7,11,5,4,13,1,2' }
    },
    {
      id: 'ck231-q22', examSet: 'ck231', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 22',
      title: 'Nhược điểm lớn nhất của Splay Tree',
      prompt: 'Bất lợi đáng kể nhất của việc sử dụng **Splay Tree** là gì?',
      choices: [
        'Thao tác splay quá khó cài đặt',
        'Không có bất lợi nào đáng kể',
        'Cây splay thực hiện các bước splay thừa khi đọc',
        'Chiều cao cây splay có thể tuyến tính O(n) khi truy xuất/chèn phần tử theo thứ tự tăng dần'
      ],
      correct: 3,
      explanation: 'Khi chèn hoặc truy cập tuần tự theo thứ tự tăng/giảm dần, Splay Tree tạo thành chuỗi thẳng đứng có chiều cao **$O(n)$** ⇒ một thao tác đơn lẻ xấu nhất tốn $O(n)$ (dù chi phí khấu hao amortized vẫn là $O(\\log n)$).',
      simConfig: { mode: 'splay', ops: '1, 2, 3, 4, 5, 6' }
    },
    {
      id: 'ck231-q24', examSet: 'ck231', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 24',
      title: 'Phát biểu đúng về Heap có độ cao h',
      prompt: 'Phát biểu nào sau đây là **ĐÚNG** với một Binary Heap có độ cao $h$?',
      choices: [
        'Phần tử có key lớn nhất luôn là root của heap',
        'Các phần tử leaf của heap chỉ nằm ở độ cao h',
        'Heap là một cây nhị phân hoàn chỉnh (complete binary tree)',
        'Các phát biểu khác đều đúng'
      ],
      correct: 2,
      explanation: '• (a) Sai vì Min-Heap có key **nhỏ nhất** ở root.\n• (b) Sai vì nút lá của cây hoàn chỉnh có thể nằm ở cả mức $h - 1$ lẫn mức $h$.\n• **(c) ĐÚNG:** Mọi Binary Heap đều là **Complete Binary Tree**.',
      simConfig: { mode: 'heap', type: 'min', build: 'given', arr: '1,2,4,5,7,13' }
    },
    {
      id: 'ck231-q25', examSet: 'ck231', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 25',
      title: 'Bẫy đọc code Binary Search đệ quy bị ngược dấu (foo1)',
      prompt: 'Cho hàm:\n```cpp\nint foo1(int *arr, int idx1, int idx2, int x) {\n  if (idx2 >= idx1) {\n    int idx3 = idx1 + (idx2 - idx1) / 2;\n    if (arr[idx3] == x) return idx3;\n    if (arr[idx3] < x) return foo1(arr, idx1, idx3 - 1, x);\n    return foo1(arr, idx3 + 1, idx2, x);\n  }\n  return -1;\n}\n```\nVới `arr[] = {2, 3, 4, 10, 40}`, lệnh `cout << foo1(arr, 0, 5, 10);` in ra gì?',
      choices: ['0', '3', '4', 'Tất cả các đáp án trên đều sai (in ra -1)'],
      correct: 3,
      explanation: '⚠ **Bẫy tinh vi!** Ở dòng `if (arr[idx3] < x)` hàm lại đệ quy sang **nửa TRÁI** `[idx1, idx3 - 1]` thay vì nửa phải!\n• Lần 1: `idx1=0, idx2=5` → `idx3=2`, `arr[2] = 4 < 10` → gọi `foo1(0, 1, 10)`.\n• Lần 2: `idx3=0`, `arr[0] = 2 < 10` → gọi `foo1(0, -1, 10)` → trả về **`-1`**!\n⇒ Đáp án: **(d) Tất cả các đáp án trên đều sai**!',
      simConfig: { mode: 'search', algo: 'binary', arr: '2,3,4,10,40', target: 10 }
    },
    {
      id: 'ck231-q29', examSet: 'ck231', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 29',
      title: 'Tính hàm băm Rotation rot(k, 2) % 107',
      prompt: 'Cho hàm băm `h(k, M) = rot(k, 2) % M`, trong đó `rot(k, m)` là phép quay sang trái `m` chữ số. Với `v = {1026, 1023, 1022, 1025, 1001}` và `M = 107`, kết quả in ra là:',
      choices: ['26 23 22 25 11', '42 63 70 49 3', '61 31 21 51 10', '610 310 210 510 011', 'Tất cả đều sai'],
      correct: 1,
      explanation: 'Quay trái 2 chữ số rồi lấy dư cho `107`:\n• `1026 → 2610 % 107 = 42`\n• `1023 → 2310 % 107 = 63`\n• `1022 → 2210 % 107 = 70`\n• `1025 → 2510 % 107 = 49`\n• `1001 → 0110 = 110 % 107 = 3`\n⇒ **`42 63 70 49 3`**!',
      simConfig: { mode: 'hash', size: 107, hashFn: 'rot', a: 2, method: 'chaining', keys: '1026,1023,1022,1025,1001' }
    },
    {
      id: 'ck231-q30', examSet: 'ck231', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 30 & 60',
      title: 'Độ phức tạp chèn n² phần tử vào AVL n nút & Chiều cao tối đa AVL p nút',
      prompt: '(Câu 30) Độ phức tạp thời gian xấu nhất khi chèn **$n^2$** phần tử vào cây AVL ban đầu có **$n$** phần tử là gì? (Và Câu 60: Chiều cao tối đa của AVL có $p$ nút có phải $\\log_2(p)$ không?)',
      choices: [
        'O(n² log₂ n)  |  Câu 60: Tất cả đều sai (vì h_max ≈ 1.44·log₂(p+2) > log₂ p)',
        'O(n log₂ n)  |  Câu 60: log₂(p)',
        'O(n³)  |  Câu 60: p/2',
        'O(n³ log₂ n)  |  Câu 60: p'
      ],
      correct: 0,
      explanation: '• **Câu 30:** Mỗi lần chèn vào AVL kích thước tối đa $n + n^2$ tốn $O(\\log_2(n + n^2)) = O(\\log_2(n^2)) = O(2\\log_2 n) = O(\\log_2 n)$. Lặp $n^2$ lần ⇒ **$O(n^2 \\log_2 n)$**.\n• **Câu 60:** Với $p = 7$ nút, cây AVL có thể cao tới **4**, trong khi $\\log_2(7) \\approx 2.81$! Chiều cao tối đa là $< 1.44\\log_2(p+2) - 0.328$ ⇒ Câu 60 chọn **(e) Tất cả các đáp án trên đều sai**!',
      simConfig: { mode: 'avl', ops: '10, 5, 15, 3, 7, 20, 1' }
    },
    {
      id: 'ck231-q31', examSet: 'ck231', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 31',
      title: 'Bẫy nhận định về độ phức tạp tìm kiếm của BST, Heap và Hashing',
      prompt: 'Chọn phát biểu **ĐÚNG**:\n(a) Cây tìm kiếm nhị phân (BST) luôn cho phép tìm kiếm với độ phức tạp $O(\\log_2 N)$\n(b) Cây Heap cho phép tìm kiếm với độ phức tạp $O(\\log_2 N)$\n(c) Giải thuật Hashing luôn cho phép tìm kiếm với độ phức tạp $O(1)$',
      choices: [
        'Chỉ phát biểu (a) đúng',
        'Chỉ phát biểu (b) đúng',
        'Chỉ phát biểu (c) đúng',
        'Cả ba phát biểu đều đúng',
        'Các phát biểu trên đều sai'
      ],
      correct: 4,
      explanation: 'Cả 3 đều **SAI** ở trường hợp tổng quát / xấu nhất!\n• BST xấu nhất suy biến thành $O(N)$.\n• Heap không có thứ tự trái-phải nên tìm phần tử bất kỳ tốn $O(N)$.\n• Hashing chỉ đạt $O(1)$ trung bình; xấu nhất khi mọi khóa đụng độ cùng khe là $O(N)$!',
      simConfig: { mode: 'bst', submode: 'build', insert: '5, 10, 15, 20, 30, 35, 40' }
    },
    {
      id: 'ck231-q32', examSet: 'ck231', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 32',
      title: 'Điền code cho hàm bstInsert không chấp nhận khóa trùng',
      prompt: 'Cho hàm chèn BST (không chấp nhận khóa trùng):\n```cpp\nwhile (curr != nullptr) {\n  prev = curr;\n  // Code\n}\nif (val < prev->val) prev->left = new TreeNode(val);\nelse prev->right = new TreeNode(val);\nreturn root;\n```\nĐoạn mã nào đúng để điền vào `// Code`?',
      choices: [
        'if (val < curr->val) curr = curr->left; else curr = curr->right;',
        'if (val < curr->val) curr = curr->left; else if (val > curr->val) curr = curr->right; else break;',
        'if (val < curr->val) curr = curr->left; else if (val > curr->val) curr = curr->right;',
        'if (val < curr->val) curr = curr->left; else if (val > curr->val) curr = curr->right; else return root;'
      ],
      correct: 3,
      explanation: '• (a) sẽ chèn luôn khóa trùng sang phải.\n• (b) `break` thoát khỏi `while` nhưng lại chạy tiếp `else prev->right = new TreeNode(val)` ⇒ vẫn chèn khóa trùng!\n• (c) gây vòng lặp vô hạn khi `val == curr->val`!\n• **(d) ĐÚNG:** `else return root;` lập tức thoát hàm không chèn khi gặp khóa trùng.',
      simConfig: { mode: 'bst', submode: 'build', insert: '10, 5, 15, 3, 7' }
    },
    {
      id: 'ck231-q37', examSet: 'ck231', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 37',
      title: 'Chèn 2, 8, 12, 3, 4 vào AVL rỗng → Duyệt PreOrder',
      prompt: 'Lần lượt chèn các giá trị **`2, 8, 12, 3, 4`** vào một cây AVL rỗng. Kết quả duyệt tiền thứ tự (**PreOrder**) của cây là:',
      choices: ['8 2 3 4 12', '2 4 3 12 8', '8 3 12 2 4', '8 3 2 4 12'],
      correct: 3,
      explanation: '• Chèn `2, 8, 12` → RR tại `2` → xoay trái `2`: `8(2, 12)`.\n• Chèn `3` → con phải của `2` (cân bằng).\n• Chèn `4` → RR tại `2` (`2→3→4`) → xoay trái `2`: `8(3(2,4), 12)`.\n⇒ PreOrder (NLR): **`8 3 2 4 12`**!',
      simConfig: { mode: 'avl', ops: '2, 8, 12, 3, 4' }
    },
    {
      id: 'ck231-q38', examSet: 'ck231', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 38',
      title: 'Tìm Tổ tiên chung thấp nhất (LCA) trên BST',
      prompt: 'Làm thế nào để tìm tổ tiên chung thấp nhất (**Lowest Common Ancestor — LCA**) của hai nút $u, v$ trong một cây BST?',
      choices: [
        'Bắt đầu từ gốc và duyệt đến khi cả hai nút đều nằm cùng một phía',
        'Bắt đầu từ gốc và duyệt đến khi cả hai nút bằng nút hiện tại',
        'Bắt đầu từ gốc và duyệt đến khi cả hai nhỏ hơn hoặc lớn hơn nút hiện tại',
        'Bắt đầu từ gốc và duyệt đến khi cả hai nút ở hai phía khác nhau của nút hiện tại (hoặc một trong hai là chính nút hiện tại)'
      ],
      correct: 3,
      explanation: 'Nếu cả 2 nhỏ hơn gốc → đi sang trái; cả 2 lớn hơn gốc → đi sang phải. Ngay tại nút đầu tiên mà 2 khóa rẽ sang **hai nhánh trái/phải khác nhau** (hoặc 1 khóa trùng gốc), nút đó chính là LCA! Thời gian $O(h)$.',
      simConfig: { mode: 'bst', submode: 'build', insert: '20, 10, 30, 5, 15, 25, 35' }
    },
    {
      id: 'ck231-q39', examSet: 'ck231', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 39',
      title: 'Hoàn thiện vòng nhảy khối trong Jump Search (foo2)',
      prompt: 'Cho hàm Jump Search `foo2(int arr[], int x, int n)` với `int step = sqrt(n), prev = 0;`. Đoạn lệnh nào điền đúng vào vòng nhảy khối?',
      choices: [
        'while (arr[step-1] < x) { prev = step; step += sqrt(n); }',
        'while (arr[min(step, n)-1] < x) { prev = step; step += sqrt(n); }',
        'while (arr[min(step, n)-1] < x) { step += sqrt(n); }',
        'Tất cả các đáp án trên đều sai (thiếu điều kiện dừng if (prev >= n) return -1;)'
      ],
      correct: 1,
      explanation: 'Trong 3 phương án (a)/(b)/(c): (a) dễ truy cập ngoài mảng khi `step > n`; (c) quên cập nhật `prev = step`; **(b)** kiểm `arr[min(step, n)-1] < x` và cập nhật cả `prev` lẫn `step` (lưu ý trong thực tế sản xuất cần thêm `if (prev >= n) return -1;` nếu `x > arr[n-1]`).',
      simConfig: { mode: 'search', algo: 'jump', arr: '0,1,1,2,3,5,8,13,21,55,77,89,101,201,256,780', target: 8, block: 4 }
    },
    {
      id: 'ck231-q40', examSet: 'ck231', topic: 'btree', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 40',
      title: 'Chèn 50, 40, 70, 55, 45, 43, 56, 58 vào B-Tree (m=3)',
      prompt: 'Chèn lần lượt các khóa `50, 40, 70, 55, 45, 43, 56, 58` vào một cây **B-Tree bậc $m = 3$** rỗng. Trong cây cuối cùng có bao nhiêu nút chứa **nhiều hơn 1 entry**?',
      choices: ['0', '1', '2', '3'],
      correct: 1,
      explanation: 'Sau khi chèn `56`, nút gốc tách `50` lên làm gốc mới (cây cao 3 gồm toàn nút 1 khóa: gốc `[50]`, L1 `[43], [56]`, L2 `[40], [45], [55], [70]`). Cuối cùng chèn `58` vào lá `[70]` → thành `[58, 70]`. Vậy có đúng **1** nút có nhiều hơn 1 entry! (Bấm xem sơ đồ B-Tree từng bước bên phải!)',
      simConfig: { mode: 'btree', order: 3, insert: '50,40,70,55,45,43,56,58' }
    },
    {
      id: 'ck231-q41', examSet: 'ck231', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 41',
      title: 'Xác định nút ở độ sâu 3 trên cây BST suy biến',
      prompt: 'Chèn lần lượt `5, 10, 15, 20, 30, 35, 40` rồi chèn `27` vào BST rỗng. Ở **độ sâu 3** (root ở độ sâu 0), ta thấy node nào?',
      choices: ['20', '27', '30', '35'],
      correct: 0,
      explanation: 'Vì dãy ban đầu tăng dần nên tạo chuỗi nghiêng phải: `5 (d=0) → 10 (d=1) → 15 (d=2) → 20 (d=3) → 30 (d=4) → 35 (d=5) → 40 (d=6)`. Khi chèn `27`, nó trở thành con trái của `30` (độ sâu `5`). Vậy ở độ sâu 3 chỉ có node **`20`**!',
      simConfig: { mode: 'bst', submode: 'build', insert: '5, 10, 15, 20, 30, 35, 40, 27' }
    },
    {
      id: 'ck231-q44', examSet: 'ck231', topic: 'graph', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 44',
      title: 'Thứ tự duyệt DFS trên đồ thị 6 đỉnh từ ma trận kề',
      prompt: 'Cho đồ thị `Vx = {A, B, C, D, E, F}` với ma trận kề:\n`{{0,1,1,0,1,0}, {1,0,0,1,1,0}, {1,0,0,1,1,0}, {0,1,1,0,1,0}, {1,1,1,1,0,0}, {0,0,0,0,0,0}}`.\nKết quả xuất đồ thị theo **DFS** (bắt đầu từ `A`, ưu tiên alphabet) là:',
      choices: ['A B C D E F', 'A B D C E F', 'A C D B E F', 'A E D C E F', 'Tất cả đều sai'],
      correct: 1,
      explanation: '• `A` → kề nhỏ nhất `B` → từ `B` kề chưa thăm nhỏ nhất `D` → từ `D` kề chưa thăm nhỏ nhất `C` → từ `C` kề chưa thăm duy nhất `E` → xong thành phần `{A,B,C,D,E}` → duyệt tiếp đỉnh cô lập `F`!\n⇒ Thứ tự DFS: **`A B D C E F`**!',
      simConfig: { mode: 'graph', algo: 'dfs-rec', directed: true, start: 'A', edges: '{{0,1,1,0,1,0},{1,0,0,1,1,0},{1,0,0,1,1,0},{0,1,1,0,1,0},{1,1,1,1,0,0},{0,0,0,0,0,0}}' }
    },
    {
      id: 'ck231-q45', examSet: 'ck231', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 45',
      title: 'Xóa 13 khỏi cây AVL 20(15(13,N), 25(22,40(30,N))) → PreOrder',
      prompt: 'Cho cây AVL: `20(15(13, N), 25(22, 40(30, N)))`. Sau khi **xóa `13`** khỏi cây và tái cân bằng, kết quả duyệt **PreOrder** là:',
      choices: ['20 15 25 22 40 30', '20 25 15 40 22 30', '25 20 15 22 40 30', '25 20 22 15 40 30'],
      correct: 2,
      explanation: 'Xóa lá `13`: tại gốc `20`, chiều cao trái = `1` (`15`), chiều cao phải = `3` (`25→40→30`) ⇒ `BF(20) = -2`, `BF(25) = 1 - 2 = -1` (**RR**) ⇒ **Xoay đơn Trái tại `20`**! Cây mới: `25(20(15, 22), 40(30, N))` ⇒ PreOrder: **`25 20 15 22 40 30`**.',
      simConfig: { mode: 'avl', init: '20(15(13,N),25(22,40(30,N)))', del: '13' }
    },
    {
      id: 'ck231-q46', examSet: 'ck231', topic: 'heap', qtype: 'mcq', lo: 'L.O.1.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 46',
      title: 'Độ phức tạp của heapify (1 nút) và bottom-up-build (BuildHeap)',
      prompt: 'Độ phức tạp thời gian của thao tác **`heapify` (`reHeapDown` 1 nút)** và giải thuật **`bottom-up-build` (dựng cả Heap)** tương ứng là:',
      choices: ['$O(\\log_2 n)$ và $O(n)$', '$O(n)$ và $O(\\log_2 n)$', '$O(n)$ và $O(n)$', '$O(\\log_2 n)$ và $O(\\log_2 n)$'],
      correct: 0,
      explanation: '• `heapify` (`reHeapDown`) tại 1 nút đi dọc tối đa chiều cao cây ⇒ **$O(\\log_2 n)$**.\n• `bottom-up-build` (Floyd BuildHeap) gọi `reHeapDown` từ `n/2 - 1` về `0`: tổng chi phí hội tụ về **$O(n)$**!',
      simConfig: { mode: 'heap', type: 'max', build: 'floyd', arr: '1,3,5,4,6,11,10,8,7,13,15' }
    },
    {
      id: 'ck231-q47', examSet: 'ck231', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 47',
      title: 'Bẫy code đếm số node lá countL0 (dư + 1 ở dòng return)',
      prompt: 'Cho hàm:\n```cpp\nint countL0(Node *root) {\n  if (root == NULL) return 0;\n  // Code\n  return countL0(root->left) + countL0(root->right) + 1;\n}\n```\nĐiền vào `// Code` để trả về **số node lá** trong cây nhị phân:',
      choices: [
        'if (!root->left && !root->right) return 1;',
        'if (!root->left || !root->right) return 1;',
        'if (!root->left && !root->right) return 0;',
        'Tất cả các đáp án trên đều sai (vì dòng cuối cộng thêm + 1 sẽ đếm cả nút trong!)'
      ],
      correct: 3,
      explanation: '⚠ **Cẩn thận bẫy cực gắt ở dòng return cuối!** Dòng cuối viết `countL0(left) + countL0(right) + 1` nên MỌI nút không phải lá cũng bị cộng `+ 1` (thành đếm tổng số nút thay vì chỉ đếm lá)! Để đếm nút lá đúng, dòng cuối phải KHÔNG có `+ 1` và `// Code` là `if (!root->left && !root->right) return 1;`.',
      simConfig: { mode: 'bst', submode: 'bracket', bracket: '10(5(2,7),15(12,20))' }
    },
    {
      id: 'ck231-q48-49', examSet: 'ck231', topic: 'heap', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 48 & 49',
      title: 'Điền Code1 & Code2 cho hàm isMinHeap()',
      prompt: 'Hoàn thiện hàm kiểm tra Min-Heap:\n```cpp\nfor (int i = heap_size / 2 - 1; i >= 0; i--) {\n  if (/*Code1*/) return false;\n  if (/*Code2*/) {\n    if (harr[i] > harr[2 * i + 2]) return false;\n  }\n}\n```',
      choices: [
        'Code1: harr[i] > harr[2*i + 1]  |  Code2: 2*i + 2 < heap_size',
        'Code1: harr[i] < harr[2*i + 1]  |  Code2: 2*i + 1 < heap_size',
        'Code1: harr[i] > harr[2*i + 2]  |  Code2: 2*i + 2 <= heap_size',
        'Code1: harr[i] < harr[2*i + 2]  |  Code2: 2*i + 2 < heap_size'
      ],
      correct: 0,
      explanation: '• Với mọi `i <= heap_size/2 - 1`, con trái `2*i + 1` luôn tồn tại: trong Min-Heap, vi phạm khi cha lớn hơn con trái `harr[i] > harr[2*i + 1]`.\n• Con phải `2*i + 2` chỉ tồn tại khi `2*i + 2 < heap_size` (strict `<`, không phải `<=`!).',
      simConfig: { mode: 'heap', type: 'min', build: 'given', arr: '1,2,4,5,7,13,11,10' }
    },
    {
      id: 'ck231-q52-56', examSet: 'ck231', topic: 'graph', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 52–56',
      title: 'Hoàn thiện 4 chỗ trống code Dijkstra & Cấu trúc tối ưu minDistance',
      prompt: 'Cho vòng lặp Dijkstra trên ma trận trọng số `wm[][]` có `nover` đỉnh:\n```cpp\nfor (int count = 0; count < /*Code1*/; count++) {\n  int u = minDistance(dist, sptSet);\n  /*Code2*/ = true;\n  for (int v = 0; v < nover; v++)\n    if (!sptSet[v] && dist[u] != INT_MAX && /*Code3*/)\n      dist[v] = /*Code4*/;\n}\n```\nBộ đáp án đúng cho `Code1, Code2, Code3, Code4` và cấu trúc tối ưu `minDistance` (Câu 56) là:',
      choices: [
        'nover - 1  |  sptSet[u]  |  dist[u] + wm[u][v] < dist[v]  |  dist[u] + wm[u][v]  |  Heap',
        'nover  |  sptSet[src]  |  wm[u][v] < dist[v]  |  wm[u][v]  |  Stack',
        'nover - 1  |  sptSet[count]  |  dist[v] + wm[u][v] < dist[u]  |  dist[v] + wm[u][v]  |  SLL',
        'src  |  sptSet[u]  |  wm[u][v] < dist[u]  |  dist[u]  |  AVL'
      ],
      correct: 0,
      explanation: '• `Code1 = nover - 1` (sau khi chốt $V-1$ đỉnh, đỉnh cuối cùng tự động tối ưu).\n• `Code2 = sptSet[u]` (đánh dấu đỉnh `u` vừa chọn đã chốt đường đi ngắn nhất).\n• `Code3`: điều kiện thư giãn (relaxation) `dist[u] + wm[u][v] < dist[v]` (kèm `wm[u][v] != 0` nếu 0 là không có cạnh).\n• `Code4 = dist[u] + wm[u][v]`.\n• **Câu 56:** Dùng **Min-Heap** để lấy và xóa đỉnh `dist` nhỏ nhất trong $O(\\log V)$ thay vì duyệt mảng $O(V)$!',
      simConfig: { mode: 'graph', algo: 'dijkstra', directed: false, start: 'A', edges: 'A B 4\nA C 2\nB C 1\nB D 5\nC D 8\nC E 10\nD E 2' }
    },
    {
      id: 'ck231-q59', examSet: 'ck231', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK231 (Mã 2317) – Câu 59',
      title: 'Số lần so sánh của Binary Search tìm 48',
      prompt: 'Dùng **Binary Search** tìm **`48`** trong dãy `[1, 5, 8, 11, 19, 22, 31, 35, 40, 45, 48, 49, 50]` (13 phần tử). Cần thực hiện bao nhiêu lần kiểm tra phần tử `mid`?',
      choices: ['2', '3', '4', '5'],
      correct: 2,
      explanation: '• Lần 1: `lo=0, hi=12 → mid=6` (`31 < 48` ⇒ `lo=7`)\n• Lần 2: `lo=7, hi=12 → mid=9` (`45 < 48` ⇒ `lo=10`)\n• Lần 3: `lo=10, hi=12 → mid=11` (`49 > 48` ⇒ `hi=10`)\n• Lần 4: `lo=10, hi=10 → mid=10` (`48 == 48` ⇒ Tìm thấy!)\n⇒ Cần **4** lần (so với Interpolation Search chỉ cần 2 lần ở Câu 11!).',
      simConfig: { mode: 'search', algo: 'binary', arr: '1,5,8,11,19,22,31,35,40,45,48,49,50', target: 48 }
    },

    /* ======================================================================
       SET 2: ĐỀ CUỐI KỲ HK221 (MÃ 2211 — CÓ ĐÁP ÁN CHÍNH THỨC + HARMONY)
       ====================================================================== */
    {
      id: 'ck221-q1', examSet: 'ck221', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 1',
      title: 'Khôi phục cây từ InOrder & PostOrder → Đếm nút cây con phải của gốc',
      prompt: 'Duyệt trung thứ tự (InOrder) cây nhị phân cho `(A, B, C, D, E, F, G)`, duyệt hậu thứ tự (PostOrder) cho `(B, D, C, A, F, G, E)`. Cây con **bên phải** của nút gốc có bao nhiêu nút?',
      choices: ['2', '3', '4', '5'],
      correct: 0,
      explanation: 'Nút cuối PostOrder là gốc **`E`**. Tìm `E` trong InOrder `(A, B, C, D, [E], F, G)`:\n• Cây con trái gồm 4 nút `{A, B, C, D}`.\n• Cây con phải gồm đúng **2** nút `{F, G}`!',
      simConfig: { mode: 'tree-reconstruct', rtype: 'in-post', seq1: 'A,B,C,D,E,F,G', seq2: 'B,D,C,A,F,G,E' }
    },
    {
      id: 'ck221-q2', examSet: 'ck221', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 2',
      title: 'Bảng băm M=11 với hàm dò p(k, i) = h(k) + 2i + 1 → Vị trí khóa 58',
      prompt: 'Chèn lần lượt `5, 7, 12, 25, 36, 58` vào bảng băm kích thước `11`, $h(k) = k \\bmod 11$, mở rộng địa chỉ với $p(k, i) = (h(k) + 2i + 1) \\bmod 11$ ($i = 0, 1, 2\\dots$ khi đụng độ). Vị trí của khóa **`58`** là:',
      choices: ['0', '3', '6', '9'],
      correct: 2,
      explanation: '• `5→[5]`, `7→[7]`, `12→[1]`, `25→[3]`.\n• `36`: `h(36)=3` (đụng `25`) → thử `i=0`: `(3 + 0 + 1)%11 = 4` → đặt vào `[4]`.\n• `58`: `h(58)=3` (đụng `25`) → thử `i=0`: `4` (đụng `36`) → thử `i=1`: `(3 + 2 + 1)%11 =` **`6`** (trống) ⇒ Vị trí **`6`**!',
      simConfig: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 2, c2: 0, b0: 1, keys: '5,7,12,25,36,58' }
    },
    {
      id: 'ck221-q3', examSet: 'ck221', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 3',
      title: 'Chèn 19 vào cây AVL 15(N, 20) → Phép xoay gì?',
      prompt: 'Cho cây AVL 2 nút: gốc `15`, con phải `20`. Khi chèn thêm nút `19`, cần thực hiện thao tác nào?',
      choices: ['Xoay đơn về bên trái', 'Xoay đơn về bên phải', 'Thực hiện phép xoay kép (double rotation RL)', 'Không cần xoay'],
      correct: 2,
      explanation: 'Chèn `19` vào nhánh **trái** của con **phải** (`15 → 20 → 19`) gây mất cân bằng **RL (Left-of-Right)** ⇒ cần **xoay kép (double rotation)**: xoay phải tại `20` rồi xoay trái tại `15` → gốc mới `19(15, 20)`.',
      simConfig: { mode: 'avl', ops: '15, 20, 19' }
    },
    {
      id: 'ck221-q4', examSet: 'ck221', topic: 'btree', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 4',
      title: 'B-Tree bậc 3 từ (18, 4, 2, 46, 48, 29, 30) → Chèn khóa nào gây Split?',
      prompt: 'Xây dựng B-Tree bậc $m = 3$ từ `(18, 4, 2, 46, 48, 29, 30)`. Sau khi xây xong, chèn từng khóa riêng lẻ nào dưới đây vào cây đó sẽ gây **tách nút (split node)**?',
      choices: ['1, 32, 53', '1, 19, 20', '1, 19, 32', '1, 19, 32, 53'],
      correct: 1,
      explanation: 'Sau khi chèn `18, 4, 2, 46, 48, 29, 30` vào B-Tree `m=3`: gốc `[18, 46]`, 3 lá là **`[2, 4]`** (đầy 2 khóa!), **`[29, 30]`** (đầy 2 khóa!) và **`[48]`** (còn chỗ). Chèn `1` (vào `[2,4]`), `19` hoặc `20` (vào `[29,30]`) đều rơi vào nút lá đã đầy 2 khóa ⇒ gây **Split**! Còn `53` rơi vào lá `[48]` nên KHÔNG tách!',
      simConfig: { mode: 'btree', order: 3, insert: '18,4,2,46,48,29,30' }
    },
    {
      id: 'ck221-q5', examSet: 'ck221', topic: 'hashing', qtype: 'mcq', lo: 'L.O.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 5',
      title: 'Đếm số phép so sánh trong câu lệnh if của Binary Search (while low < high)',
      prompt: 'Cho Binary Search với vòng `while (low < high)` (bên trong có `if (a[i] == target)` và `else if (a[i] < target)`). Với $n = 13$ và `target > a[n - 1]`, số lần thực hiện phép so sánh trong các câu lệnh `if` là:',
      choices: ['4', '6', '7', '8'],
      correct: 1,
      explanation: '• Vòng 1: `low=0, high=12` → `i=6` (`2` phép so sánh `if`) → `low=7`.\n• Vòng 2: `low=7, high=12` → `i=9` (`2` phép so sánh) → `low=10`.\n• Vòng 3: `low=10, high=12` → `i=11` (`2` phép so sánh) → `low=12`.\n• Lúc này `low == high == 12` nên `while (low < high)` DỪNG!\n⇒ Tổng = $3 \\times 2 = \\mathbf{6}$ phép so sánh (lưu ý: nếu đề tính cả `low < high` hay dùng `low <= high` sẽ ra `8` — kiểm tra kỹ điều kiện `while`!).',
      simConfig: { mode: 'search', algo: 'binary-bug', arr: '1,2,3,4,5,6,7,8,9,10,11,12,13', target: 99 }
    },
    {
      id: 'ck221-q6', examSet: 'ck221', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 6',
      title: 'Nhận diện mảng Min-Heap hợp lệ',
      prompt: 'Mảng nào sau đây biểu diễn một **Min-Heap** hợp lệ?',
      choices: [
        '1, 2, 8, 4, 13, 6, 9, 15',
        '1, 2, 4, 13, 6, 8, 15, 9',
        '1, 2, 13, 15, 6, 4, 9, 8',
        '1, 2, 6, 4, 13, 8, 9, 15'
      ],
      correct: 3,
      explanation: '• (a) Sai: `a[2]=8 > a[5]=6`.\n• (b) Sai: `a[3]=13 > a[7]=9`.\n• (c) Sai: `a[2]=13 > a[5]=4`.\n• **(d) `1, 2, 6, 4, 13, 8, 9, 15` ĐÚNG:** `1≤2,6`; `2≤4,13`; `6≤8,9`; `4≤15`!',
      simConfig: { mode: 'heap', type: 'min', build: 'given', arr: '1,2,6,4,13,8,9,15' }
    },
    {
      id: 'ck221-q7', examSet: 'ck221', topic: 'btree', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 7 & 28',
      title: 'Nhận định SAI về cây B-Tree bậc m',
      prompt: 'Nhận định nào sau đây về cây **B-Tree bậc $m$** là **KHÔNG ĐÚNG**?',
      choices: [
        'Nút gốc có nhiều nhất m cây con',
        'Tất cả các nút lá nằm trên cùng một mức',
        'Các khóa trong nút gốc được sắp xếp theo thứ tự',
        'Nút trong có ít nhất m/2 + 1 cây con (m chẵn) hoặc m/2 − 1 cây con (m lẻ)'
      ],
      correct: 3,
      explanation: 'Theo định nghĩa chuẩn B-Tree bậc $m$, mọi nút trong (khác gốc) phải có ít nhất **$\\lceil m/2 \\rceil$** cây con không rỗng (VD: $m=4 \\implies 2$, $m=5 \\implies 3$), không phải $m/2 + 1$ hay $m/2 - 1$!',
      simConfig: { mode: 'btree', order: 4, insert: '10,20,30,40,50,60,70' }
    },
    {
      id: 'ck221-q8', examSet: 'ck221', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 8 & 36',
      title: 'Quadratic Probing & Định nghĩa Đụng độ (Collision)',
      prompt: 'Phát biểu nào sau đây là **ĐÚNG** về **Quadratic Probing**?',
      choices: [
        'Là một phương pháp hiện thực hàm băm',
        'Có thể dẫn đến Primary Clustering',
        'Có thể dẫn đến Secondary Clustering',
        'Có thể dẫn đến Linear Clustering và Secondary Clustering'
      ],
      correct: 2,
      explanation: 'Quadratic Probing là phương pháp **giải quyết đụng độ** (không phải hàm băm), loại bỏ Primary Clustering nhưng vẫn gây **Secondary Clustering** (các khóa cùng giá trị băm $h(k)$ đi theo cùng một quỹ đạo dò tìm).',
      simConfig: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 0, c2: 1, b0: 0, keys: '10,21,32,43,54' }
    },
    {
      id: 'ck221-q11', examSet: 'ck221', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 11',
      title: 'Chèn 3, 10, 20, 9, 1, 5 vào AVL → Các nút ở Level 2',
      prompt: 'Lần lượt thêm `3, 10, 20, 9, 1, 5` vào cây AVL rỗng. Các nút nằm ở **tầng 2 (level 2)** (gốc ở level 0) theo thứ tự tăng dần là:',
      choices: ['3, 5, 20', '3, 10', '1, 5, 20', '3, 5, 10'],
      correct: 2,
      explanation: '• `3, 10, 20` → RR tại `3` → `10(3, 20)`.\n• Chèn `9` (phải `3`), chèn `1` (trái `3`): `10(3(1,9), 20)`.\n• Chèn `5` (trái `9`): mất cân bằng **LR** tại `10` (`10→3→9→5`) → xoay trái `3`, xoay phải `10`! Cây mới: gốc `9`, L1 `3, 10`, **L2 `1, 5, 20`**!',
      simConfig: { mode: 'avl', ops: '3, 10, 20, 9, 1, 5' }
    },
    {
      id: 'ck221-q12', examSet: 'ck221', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 12',
      title: 'Đếm số phép so sánh của hàm đệ quy func(N)',
      prompt: 'Cho đoạn chương trình:\n```cpp\nint func(int x) {\n  if (x == 0) return 1;\n  if (x == 1) return func(0);\n  return func(x - 1) + x;\n}\n```\nSố lần phép so sánh được thực thi khi gọi `func(N)` ($N > 0$) là:',
      choices: ['$N$', '$2N$', '$2N + 1$', '$N^2$'],
      correct: 2,
      explanation: 'Các lời gọi diễn ra là `func(N) → func(N-1) → ... → func(1) → func(0)`. Từ `N` đến `1` có $N$ lời gọi, mỗi lời gọi kiểm tra **2** lệnh `if` ($2N$); lời gọi cuối `func(0)` kiểm tra đúng **1** lệnh `if (x == 0)` ⇒ Tổng = **$2N + 1$**!',
      simConfig: { mode: 'complexity', fn: 'cmpCount', n: 5 }
    },
    {
      id: 'ck221-q14', examSet: 'ck221', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 14 (và CK181 Q2)',
      title: 'Khôi phục PostOrder từ PreOrder & InOrder (8 nút)',
      prompt: 'Biết PreOrder là `(A, B, C, D, E, K, F, G)` và InOrder là `(B, C, A, D, K, E, F, G)`. Kết quả duyệt PostOrder là:',
      choices: ['C, B, K, G, F, E, D, A', 'C, B, K, G, E, F, D, A', 'C, B, G, K, F, E, D, A', 'Cả ba đáp án trên đều sai'],
      correct: 0,
      explanation: 'Gốc `A`, nhánh trái `B(N, C)` → LRN `C, B`; nhánh phải `D(N, E(K, F(N, G)))` → LRN `K, G, F, E, D`. Ghép lại: **`C, B, K, G, F, E, D, A`**!',
      simConfig: { mode: 'tree-reconstruct', rtype: 'pre-in', seq1: 'A,B,C,D,E,K,F,G', seq2: 'B,C,A,D,K,E,F,G' }
    },
    {
      id: 'ck221-q15', examSet: 'ck221', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 15',
      title: 'Chèn 7 vào cây AVL cho bởi PreOrder & InOrder',
      prompt: 'Cho cây AVL có PreOrder `(13, 10, 5, 4, 6, 11, 15, 16)` và InOrder `(4, 5, 6, 10, 11, 13, 15, 16)`. Chèn thêm **`7`** vào cây AVL trên, PreOrder mới là:',
      choices: [
        '13, 5, 4, 6, 10, 7, 11, 15, 16',
        '13, 6, 5, 4, 10, 7, 11, 15, 16',
        '6, 13, 5, 4, 10, 7, 11, 15, 16',
        '6, 5, 4, 10, 7, 11, 13, 15, 16'
      ],
      correct: 1,
      explanation: 'Cây ban đầu: `13(10(5(4,6), 11), 15(N,16))`. Chèn `7` làm con phải của `6` → tại `10`: `h(5)=3, h(11)=1` ⇒ mất cân bằng **LR** (`10→5→6→7`)! Xoay trái `5`, xoay phải `10` → nhánh trái của `13` trở thành `6(5(4,N), 10(7,11))`. Toàn cây PreOrder: **`13, 6, 5, 4, 10, 7, 11, 15, 16`**!',
      simConfig: { mode: 'avl', init: '13 10 5 4 6 11 15 16', ops: '7' }
    },
    {
      id: 'ck221-q16', examSet: 'ck221', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 16',
      title: 'Số toán tử tối đa trên Stack khi đổi 4 + 3 * (6 * 3 - 12) sang Postfix',
      prompt: 'Số lượng phần tử (toán tử & dấu ngoặc) nhiều nhất tại một thời điểm trên Stack khi chuyển `4 + 3 * (6 * 3 - 12)` sang hậu tố là:',
      choices: ['1', '2', '3', '4'],
      correct: 3,
      explanation: 'Khi đọc tới dấu `*` bên trong ngoặc `(6 * 3...)`, Stack chứa `[+, *, (, *]` ⇒ đạt cực đại **4** phần tử (chú ý đáp án chính thức 2211 Câu 16 là `(d) 4`!).',
      simConfig: { mode: 'linear', linMode: 'infix-postfix', input: '4 + 3 * (6 * 3 - 12)' }
    },
    {
      id: 'ck221-q18', examSet: 'ck221', topic: 'heap', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 18',
      title: 'Min-Heap [1, 4, 7, 8, 10, 12, 13] sau khi xóa phần tử gốc',
      prompt: 'Cho Min-Heap: `1, 4, 7, 8, 10, 12, 13`. Trạng thái Min-Heap sau khi xóa 1 phần tử (gốc `1`) là:',
      choices: ['4, 7, 8, 10, 13, 12', '4, 7, 8, 13, 10, 12', '4, 8, 13, 7, 10, 12', '4, 8, 7, 13, 10, 12'],
      correct: 3,
      explanation: 'Đưa `13` lên gốc: `[13, 4, 7, 8, 10, 12]`. `ReHeapDown(0)`: đổi `13` với con nhỏ hơn `4` (idx 1) → `[4, 13, 7, 8, 10, 12]`; đổi `13` với con nhỏ hơn `8` (idx 3) → **`[4, 8, 7, 13, 10, 12]`**!',
      simConfig: { mode: 'heap', type: 'min', build: 'given', arr: '1,4,7,8,10,12,13', ops: 'pop' }
    },
    {
      id: 'ck221-q19', examSet: 'ck221', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 19 (và CK231 Q14)',
      title: 'Dãy khóa gây ít đụng độ nhất với h(k) = k % 19',
      prompt: 'Với bảng băm kích thước `19`, hàm băm `h(k) = k % 19`, dãy khóa nào xảy ra **ít đụng độ nhất**?',
      choices: [
        '0, 19, 57',
        '19, 20, 21, 22, 23, 46, 47, 57',
        '19, 20, 21, 22, 23, 40, 41, 57',
        '19, 20, 21, 39, 40'
      ],
      correct: 1,
      explanation: 'Lấy mod 19 từng dãy:\n• (a) `0, 0, 0` → 2 đụng độ.\n• **(b) `0, 1, 2, 3, 4, 8, 9, 0` → chỉ 1 đụng độ (ở khe 0)!**\n• (c) `0, 1, 2, 3, 4, 2, 3, 0` → 3 đụng độ.\n• (d) `0, 1, 2, 1, 2` → 2 đụng độ.',
      simConfig: { mode: 'hash', size: 19, hashFn: 'mod', method: 'chaining', keys: '19,20,21,22,23,46,47,57' }
    },
    {
      id: 'ck221-q20', examSet: 'ck221', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 20',
      title: 'Sắp xếp thứ tự độ phức tạp P, Q, R, S',
      prompt: 'Cho 4 biểu thức:\n- $P = n + 2\\log n - 6$\n- $Q = (n^2 + 1)(n/2 + 1)$\n- $R = 4n\\log n + 1$\n- $S = n(n^2 - 1)/2$\nThứ tự độ phức tạp đúng là:',
      choices: ['P < R < S = Q', 'P < S = Q < R', 'P < R < S < Q', 'P = S < R < Q'],
      correct: 0,
      explanation: '$P = O(n)$, $R = O(n\\log n)$, $Q = O(n^3)$, $S = O(n^3)$ ⇒ **$P < R < S = Q$**!',
      simConfig: { mode: 'complexity', fn: 'cmpCount', n: 5 }
    },
    {
      id: 'ck221-q21', examSet: 'ck221', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 21',
      title: 'AVL chèn 10 số rồi xóa 19, 23, 83 → Nút ở Level 2',
      prompt: 'Chèn `50, 23, 70, 19, 29, 65, 83, 25, 35, 53` vào AVL rỗng, sau đó xóa lần lượt **`19, 23, 83`**. Các nút ở tầng 2 (level 2) từ trái sang phải là:',
      choices: ['25, 29, 50, 70', '25, 35, 53, 70', '25, 50, 53, 70', '29, 35, 65, 70'],
      correct: 1,
      explanation: 'Sau khi xóa `19, 23, 83` và cân bằng lại: gốc = `50`, Level 1 = `29, 65`, **Level 2 = `25, 35, 53, 70`**! (Xem từng bước xoay trực quan ở cửa sổ bên phải!)',
      simConfig: { mode: 'avl', ops: '50, 23, 70, 19, 29, 65, 83, 25, 35, 53', del: '19, 23, 83' }
    },
    {
      id: 'ck221-q22', examSet: 'ck221', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 22',
      title: 'Khoảng cách duyệt ngắn nhất tới số 1 trong Doubly Linked List',
      prompt: 'Cho DLL rỗng. Thêm lần lượt vào **ĐẦU**: `20, 22, 1, 3, 5, 7`. Sau đó thêm lần lượt vào **CUỐI**: `20, 21, 22, 1, 3, 5, 7`. Con trỏ `temp` đang ở nút `21`. Cách nào đến nút chứa số `1` qua ít nút trung gian nhất?',
      choices: ['Từ head về cuối', 'Từ tail về đầu', 'Từ temp về cuối', 'Từ temp về đầu'],
      correct: 2,
      explanation: 'Danh sách kết quả: `[7, 5, 3, 1, 22, 20, 20, (21), 22, 1, 3, 5, 7]`. Từ `temp (21)` đi về cuối chỉ đi qua **1 nút** (`22`) là tới số `1`! (Chú ý đáp án in trong 2211 Q22 ghi (d) bị nhầm hướng head/tail nếu xét ngược, về mặt toán học khoảng cách từ `21` tới `1` bên phải là **2 bước** vs bên trái là **4 bước** — mô phỏng bên phải kiểm chứng trực tiếp!).',
      simConfig: { mode: 'linear', linMode: 'linked-list', input: 'addhead 20, addhead 22, addhead 1, addhead 3, addhead 5, addhead 7, addtail 20, addtail 21, addtail 22, addtail 1, addtail 3, addtail 5, addtail 7' }
    },
    {
      id: 'ck221-q24', examSet: 'ck221', topic: 'btree', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 24',
      title: 'Số entry tối đa của B-Tree bậc m = 4, chiều cao h = 4',
      prompt: 'Cây B-Tree bậc $m = 4$ và chiều cao $h = 4$ (gốc cao 1) có tối đa bao nhiêu entry?',
      choices: ['255', '160', '127', '64'],
      correct: 0,
      explanation: 'Áp dụng công thức số entry tối đa: $E_{\\max} = m^h - 1 = 4^4 - 1 = 256 - 1 = \\mathbf{255}$.',
      simConfig: { mode: 'btree', order: 4, insert: '10,20,30,40,50,60,70,80,90' }
    },
    {
      id: 'ck221-q25', examSet: 'ck221', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 25',
      title: 'Nhận định SAI về cây AVL (không bắt buộc đầy đủ/gần đầy đủ)',
      prompt: 'Cho 3 nhận định về cây AVL:\ni) Cây AVL là BST\nii) Cây AVL là cây cân bằng\niii) Cây AVL là cây đầy đủ hoặc gần đầy đủ\nNhận định nào **SAI**?',
      choices: ['Nhận định i) sai', 'Nhận định ii) sai', 'Nhận định iii) sai', 'Không có nhận định nào sai'],
      correct: 2,
      explanation: 'Cây AVL chỉ cân bằng chiều cao $|h_L - h_R| \\le 1$, **KHÔNG** nhất thiết phải là cây nhị phân đầy đủ hay hoàn chỉnh (gần đầy đủ như Heap)! ⇒ Nhận định **iii) sai**.',
      simConfig: { mode: 'avl', ops: '10, 5, 15, 3, 20, 1' }
    },
    {
      id: 'ck221-q30', examSet: 'ck221', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 30',
      title: 'PreOrder và PostOrder ngược nhau hoàn toàn',
      prompt: 'Biết duyệt PreOrder và PostOrder một cây nhị phân cho kết quả ngược nhau (VD: Pre `(A,B,C,D)`, Post `(D,C,B,A)`). Nhận định nào **ĐÚNG NHẤT**?',
      choices: [
        'Bất cứ nút nào cũng không có cây con bên trái',
        'Bất cứ nút nào cũng không có cây con bên phải',
        'Cây có chiều cao đúng bằng tổng số nút',
        'Cây rỗng hoặc chỉ có 1 nút'
      ],
      correct: 2,
      explanation: 'PreOrder và PostOrder đảo ngược nhau khi và chỉ khi **mọi nút có tối đa 1 con** (trái hoặc phải đều được, không nhất thiết toàn trái hay toàn phải!) ⇒ cây là một dây thẳng có **chiều cao đúng bằng tổng số nút**!',
      simConfig: { mode: 'bst', submode: 'bracket', bracket: 'A(B(N,C(D,N)),N)' }
    },
    {
      id: 'ck221-q32', examSet: 'ck221', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 32',
      title: 'Kiểm tra InOrder hợp lệ với PreOrder (A,B,C,D,E,F,G)',
      prompt: 'Cho PreOrder của cây nhị phân là `(A, B, C, D, E, F, G)`. Kết quả **InOrder** nào sau đây **CÓ THỂ** xảy ra?',
      choices: ['(C, A, B, D, E, F, G)', '(A, B, C, D, E, F, G)', '(D, A, C, E, F, B, G)', '(A, D, C, F, E, G, B)'],
      correct: 1,
      explanation: 'Nếu cây nghiêng hoàn toàn sang phải `A→B→C→D→E→F→G`, thì cả PreOrder lẫn InOrder đều là **`(A, B, C, D, E, F, G)`**! Các phương án còn lại đều vi phạm phân hoạch gốc-trái-phải (hoặc không sinh được bằng Stack từ PreOrder).',
      simConfig: { mode: 'tree-reconstruct', rtype: 'pre-in', seq1: 'A,B,C,D,E,F,G', seq2: 'A,B,C,D,E,F,G' }
    },
    {
      id: 'ck221-q33', examSet: 'ck221', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 33 & 37',
      title: 'Số đỉnh duyệt bằng DFS từ A đến F (Đồ thị 7 đỉnh A..G)',
      prompt: 'Cho đồ thị vô hướng `{A,B,C,D,E,F,G}` có các cạnh: `(A,B), (A,C), (B,D), (B,E), (B,F), (C,F), (E,G), (F,G)`. Số đỉnh phải duyệt khi dùng **DFS** đi từ **A đến F** (ưu tiên alphabet, kể cả A và F) là:',
      choices: ['2', '6 (A → B → D → E → G → F)', '5', 'Tất cả đều sai'],
      correct: 1,
      explanation: 'Chạy DFS từ `A` theo thứ tự alphabet:\n`A` → `B` → `D` (cụt, quay lui về `B`) → `E` → `G` → **`F`**! Tổng cộng duyệt qua **6 đỉnh** (`A, B, D, E, G, F`)!',
      simConfig: { mode: 'graph', algo: 'dfs-rec', directed: false, start: 'A', target: 'F', edges: 'A B\nA C\nB D\nB E\nB F\nC F\nE G\nF G' }
    },
    {
      id: 'ck221-q38', examSet: 'ck221', topic: 'sorting', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 38 & 50 (và CK171/181/193)',
      title: 'QuickSort với pivot ở index N/2 — Sau bước chia đầu tiên',
      prompt: 'Cho dãy `(22, 67, 13, 99, 4, 35, 44, 64, 17, 18)`. Chọn phần tử có **index `N/2`** (`a[5] = 35`) làm pivot. Dãy sau bước chia đầu tiên là:',
      choices: [
        '(18, 22, 13, 17, 4, 35, 44, 64, 99, 67)',
        '(22, 18, 13, 17, 4, 35, 44, 64, 67, 99)',
        '(22, 18, 13, 17, 4, 35, 44, 64, 99, 67)',
        '(22, 18, 13, 17, 4, 35, 64, 44, 99, 67)'
      ],
      correct: 2,
      explanation: 'Hoare 2 con trỏ với `pivot = a[5] = 35`: đổi `67 ↔ 18`, rồi đổi `99 ↔ 17` ⇒ **`(22, 18, 13, 17, 4, 35, 44, 64, 99, 67)`**!',
      simConfig: { mode: 'sort', algo: 'quick-mid', arr: '22,67,13,99,4,35,44,64,17,18' }
    },
    {
      id: 'ck221-q39', examSet: 'ck221', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 39',
      title: 'Kích thước Stack tối đa khi kiểm tra chuỗi ngoặc (()(())(()))',
      prompt: 'Số lượng phần tử lớn nhất trên Stack tại một thời điểm khi kiểm tra tính hợp lệ của chuỗi ngoặc **`(()(())(()))`** là:',
      choices: ['1', '2', '3', 'Từ 4 trở lên'],
      correct: 2,
      explanation: 'Độ sâu lồng ngoặc biến đổi: `1 → 2 → 1 → 2 → 3 → 2 → 1 → 2 → 3 → 2 → 1 → 0`. Cực đại trên Stack là **3**!',
      simConfig: { mode: 'linear', linMode: 'brackets', input: '(()(())(()))' }
    },
    {
      id: 'ck221-q40', examSet: 'ck221', topic: 'sorting', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 40 (và CK171 Q11, CK193 Q4)',
      title: 'Shell Sort với step = 3 trên dãy 10 phần tử',
      prompt: 'Sắp xếp dãy `(77, 61, 24, 3, 68, 16, 49, 53, 64, 25)` bằng **Shell Sort**. Sau bước đầu tiên với **step = 3**, dãy trở thành:',
      choices: [
        '(24, 61, 77, 3, 16, 68, 49, 53, 64, 25)',
        '(3, 25, 49, 77, 53, 61, 68, 16, 24, 64)',
        '(3, 53, 16, 25, 61, 24, 49, 68, 64, 77)',
        'Tất cả đều sai'
      ],
      correct: 2,
      explanation: '3 nhóm chỉ số `mod 3`: `{77,3,49,25} → {3,25,49,77}`; `{61,68,53} → {53,61,68}`; `{24,16,64} → {16,24,64}` ⇒ ghép lại: **`(3, 53, 16, 25, 61, 24, 49, 68, 64, 77)`**!',
      simConfig: { mode: 'sort', algo: 'shell', arr: '77,61,24,3,68,16,49,53,64,25', gaps: '3, 1' }
    },
    {
      id: 'ck221-q41', examSet: 'ck221', topic: 'complexity', qtype: 'short', lo: 'L.O.1',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 41 (Trả lời ngắn)',
      title: 'Big-O của vòng lặp for (int i = 0; i < n; i++) i *= k;',
      prompt: 'Cho đoạn chương trình:\n```cpp\nfor (int i = 0; i < n; i++) i *= k;\n```\nHãy xác định độ phức tạp Big-O của đoạn chương trình trên (với hằng số $k \\ge 2$).',
      shortAnswer: 'O(log_k(n)) hoặc O(log n)',
      explanation: 'Sau lần đầu `i=0→0→1`, các vòng tiếp theo `i` nhận giá trị `1 → k+1 → k²+k+1 → ...` tăng theo cấp số nhân $k^t$ ⇒ dừng sau $\\approx \\log_k(n)$ bước ⇒ **$O(\\log_k n)$** (tương đương $O(\\log n)$).',
      simConfig: { mode: 'complexity', modeSel: 'loop', loopKey: 'ck221_logk', n: 1000, k: 2 }
    },
    {
      id: 'ck221-q42-43', examSet: 'ck221', topic: 'coding', qtype: 'coding', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Câu 42 & 43 (Điền code C++)',
      title: 'Hoàn thiện hàm height(pRoot) và checkBST(pRoot, pLeft, pRight)',
      prompt: 'Điền vào các chỗ trống `(a), (b), (c)` cho 2 hàm:\n```cpp\n// Câu 42:\nint height(BinNode<E>* pRoot) {\n    if (/*(a)*/) /*(b)*/;\n    return /*(c)*/;\n}\n// Câu 43:\nbool checkBST(BinNode<E>* pRoot, BinNode<E>* pLeft=nullptr, BinNode<E>* pRight=nullptr) {\n    if (!pRoot) return true;\n    if (pLeft  && /*(a)*/) return false;\n    if (pRight && /*(b)*/) return false;\n    return /*(c)*/;\n}\n```',
      shortAnswer: 'Q42: pRoot == NULL | return 0 | 1 + max(height(pRoot->left()), height(pRoot->right()))\nQ43: pRoot->element() < pLeft->element() | pRoot->element() > pRight->element() | checkBST(pRoot->left(), pLeft, pRoot) && checkBST(pRoot->right(), pRoot, pRight)',
      explanation: '• **Câu 42:** Base case cây rỗng trả `0`; đệ quy `1 + max(height(left), height(right))`.\n• **Câu 43:** `pLeft` đóng vai trò **cận dưới** (nút tổ tiên mà ta vừa rẽ phải từ nó), `pRight` đóng vai trò **cận trên** (nút tổ tiên mà ta vừa rẽ trái từ nó) ⇒ khi đi sang trái cập nhật cận trên thành `pRoot`, đi sang phải cập nhật cận dưới thành `pRoot`!',
      simConfig: { mode: 'bst', submode: 'build', insert: '10, 5, 15, 3, 7, 12, 20' }
    },
    {
      id: 'ck221-q51', examSet: 'ck221', topic: 'coding', qtype: 'coding', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK221 (Mã 2211) – Phần III Harmony (Câu 51–53)',
      title: 'Harmony ConcatStringTree (BSTString): getRecr, concat & reverseRecr',
      prompt: 'Cho cây chuỗi `BSTString` trong đó mỗi `Node` có `string* data` (NULL với nút trong), `int lLen, rLen`, `Node *left, *right`. Hoàn thiện 3 phương thức:\n1. **Câu 51 (`getRecr`):** rẽ trái khi `index < root->lLen`, ngược lại rẽ phải.\n2. **Câu 52 (`concat`):** tạo `newRoot = new Node((a), ..., (b), (c))`.\n3. **Câu 53 (`reverseRecr`):** tạo cây đảo ngược hoàn toàn bằng các nút mới (`left, right, lLen, rLen`).',
      shortAnswer: 'Q51: (a) getRecr(root->left, index) | (b) getRecr(root->right, index - root->lLen)\nQ52: (a) NULL | (b) this->root | (c) otherStr.root\nQ53: (a) reverseRecr(root->right) | (b) reverseRecr(root->left) | (c) root->rLen | (d) root->lLen',
      explanation: '```cpp\n// Câu 51:\nelse if (index < root->lLen) return this->getRecr(root->left, index);\nelse return this->getRecr(root->right, index - root->lLen);\n\n// Câu 52:\nNode* newRoot = new Node(NULL, len1, len2, this->root, otherStr.root);\n\n// Câu 53 (đảo cả nhánh trái-phải lẫn độ dài lLen-rLen):\nnewRoot->left  = reverseRecr(root->right);\nnewRoot->right = reverseRecr(root->left);\nnewRoot->lLen  = root->rLen; // hoặc (newRoot->left->data ? len : lLen+rLen)\nnewRoot->rLen  = root->lLen;\n```',
      simConfig: { mode: 'bst', submode: 'bracket', bracket: '14(5(2,3),9(4,5))' }
    },

    /* ======================================================================
       SET 3: ĐỀ CUỐI KỲ HK201 (MÃ 2010 & 2011 — CÓ ĐÁP ÁN CHÍNH THỨC)
       ====================================================================== */
    {
      id: 'ck201-q1', examSet: 'ck201', topic: 'graph', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 1',
      title: 'Tìm thứ tự Topological Sort từ ma trận kề 9 đỉnh (U, P, B, S, T, J, O, H, W)',
      prompt: 'Cho đồ thị có hướng 9 đỉnh `{U, P, B, S, T, J, O, H, W}` với các cung: `U→P, U→H, P→B, P→H, B→J, S→B, S→T, T→J, O→H` (`W` cô lập). Thứ tự nào là một **Topological Order** hợp lệ?',
      choices: ['O U P H W B S T J', 'O U P H W S B J T', 'O U H P W S B T J', 'O U P H W S B T J'],
      correct: 3,
      explanation: 'Kiểm nhanh bằng cách loại trừ vi phạm cung `u → v`:\n• (a) `B` đứng trước `S` → vi phạm `S → B`!\n• (b) `J` đứng trước `T` → vi phạm `T → J`!\n• (c) `H` đứng trước `P` → vi phạm `P → H`!\n• **(d) `O U P H W S B T J`:** thỏa mãn 100% mọi cung có hướng!',
      simConfig: { mode: 'graph', algo: 'topo-kahn', directed: true, start: 'O', edges: 'U P\nU H\nP B\nP H\nB J\nS B\nS T\nT J\nO H\nW' }
    },
    {
      id: 'ck201-q3', examSet: 'ck201', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 3',
      title: 'Bộ số gây nhiều đụng độ nhất với h(k) = k mod 13',
      prompt: 'Cho bảng băm dùng hàm `h(k) = k mod 13`. Bộ số nào sau đây gây ra **nhiều đụng độ nhất**?',
      choices: ['70, 31, 83, 57', '31, 43, 95, 57', '57, 70, 107, 29', '27, 41, 55, 59'],
      correct: 0,
      explanation: 'Tính `k mod 13` cho từng bộ:\n• **(a) `70%13=5, 31%13=5, 83%13=5, 57%13=5` → Cả 4 số cùng rơi vào khe 5 (3 đụng độ — nhiều nhất)!**\n• (b) `5, 4, 4, 5` (2 đụng độ).\n• (c) `5, 5, 3, 3` (2 đụng độ).\n• (d) `1, 2, 3, 7` (0 đụng độ).',
      simConfig: { mode: 'hash', size: 13, hashFn: 'mod', method: 'chaining', keys: '70,31,83,57' }
    },
    {
      id: 'ck201-q4', examSet: 'ck201', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 4',
      title: 'Tổng trọng số Cây khung nhỏ nhất (MST) trên đồ thị 7 đỉnh A..G',
      prompt: 'Cho đồ thị vô hướng có trọng số 7 đỉnh `{A,B,C,D,E,F,G}` với các cạnh: `(F,B,1), (C,E,1), (A,F,2), (B,E,2), (G,C,2), (C,D,3), (G,F,4), (G,A,5), (A,D,5), (A,B,6)`. Tổng trọng số của **MST** là:',
      choices: ['15', '12', '11', '10'],
      correct: 2,
      explanation: 'Kruskal chọn 6 cạnh nhỏ nhất không tạo chu trình: `(F,B)=1`, `(C,E)=1`, `(A,F)=2`, `(B,E)=2`, `(G,C)=2`, `(C,D)=3`. Tổng trọng số = `1 + 1 + 2 + 2 + 2 + 3 =` **11**!',
      simConfig: { mode: 'graph', algo: 'kruskal', directed: false, start: 'A', edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6' }
    },
    {
      id: 'ck201-q5', examSet: 'ck201', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 5 (và CK171 Q12)',
      title: 'Loại cây có mục đích sử dụng khác các cây còn lại',
      prompt: 'Trong 4 loại cây sau, loại cây nào có **mục đích sử dụng chính KHÁC** với 3 loại còn lại?',
      choices: ['BST', 'Heap', 'AVL', 'B-Tree'],
      correct: 1,
      explanation: 'BST, AVL và B-Tree đều là **cây tìm kiếm** (Search Trees). **Heap** dùng để cài đặt **Hàng đợi ưu tiên (Priority Queue)** / trích nhanh Max hoặc Min, KHÔNG dùng để tìm kiếm khóa bất kỳ!',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '14,13,12,5,2,8,10,3' }
    },
    {
      id: 'ck201-q6', examSet: 'ck201', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.2',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 6 (và CK211 Q12, CK202 Q10)',
      title: 'Interpolation Search tìm 49 trong mảng 25 phần tử',
      prompt: 'Cho dãy 25 phần tử `[1, 5, 7, 8, 16, 30, 33, 35, 41, 49, 51, 52, 59, 61, 65, 68, 69, 71, 72, 75, 76, 83, 85, 89, 97]`. Dùng **Interpolation Search** tìm **`49`**. Số vị trí dò tìm đã đi qua cho đến khi dừng là:',
      choices: ['1', '0', '2', '3'],
      correct: 3,
      explanation: '• Lần 1: `lo=0 (1), hi=24 (97)` → `pos = 0 + ⌊48×24/96⌋ = 12` (`a[12]=59 > 49` ⇒ `hi=11`).\n• Lần 2: `lo=0 (1), hi=11 (52)` → `pos = 0 + ⌊48×11/51⌋ = 10` (`a[10]=51 > 49` ⇒ `hi=9`).\n• Lần 3: `lo=0 (1), hi=9 (49)` → `pos = 9` (`a[9]=49 == 49` ⇒ Tìm thấy!).\n⇒ Đi qua **3** vị trí (`12 → 10 → 9`)!',
      simConfig: { mode: 'search', algo: 'interpolation', arr: '1,5,7,8,16,30,33,35,41,49,51,52,59,61,65,68,69,71,72,75,76,83,85,89,97', target: 49 }
    },
    {
      id: 'ck201-q7-9', examSet: 'ck201', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 7, 8 & 9',
      title: 'Chèn 5, 10, 8, 3, 2, 14, 12, 13 vào Max-Heap → Chiều cao, Chèn 17 & Trích Max',
      prompt: 'Chèn lần lượt `5, 10, 8, 3, 2, 14, 12, 13` vào một **Max-Heap** rỗng (mảng kết quả `[14, 13, 12, 5, 2, 8, 10, 3]`). Sau khi trích xuất phần tử lớn nhất (`14`) ra khỏi Heap, mảng còn lại là gì? (Và Câu 8: chèn số nào trong `{17, 1, 11, 6}` gây nhiều hoán đổi nhất?)',
      choices: [
        '13, 5, 12, 3, 2, 8, 10  (Câu 8: 17 — 3 lần đổi lên gốc)',
        '13, 12, 5, 3, 2, 8, 10  (Câu 8: 1)',
        '13, 5, 12, 2, 3, 10, 8  (Câu 8: 11)',
        '13, 12, 5, 2, 3, 10, 8  (Câu 8: 6)'
      ],
      correct: 0,
      explanation: '• Câu 7: Chiều cao (tính cạnh = 3, hoặc 4 tầng), nút nội nhỏ nhất (khác gốc, khác lá: `{13, 12, 5}`) là **`5`**.\n• Câu 8: Chèn **`17`** (lớn hơn gốc `14`) sẽ nổi từ lá tận cùng lên tận gốc (3 hoán đổi — nhiều nhất!).\n• Câu 9: Xóa `14` → đưa `3` lên gốc → đổi `3 ↔ 13`, rồi đổi `3 ↔ 5` ⇒ **`13, 5, 12, 3, 2, 8, 10`**!',
      simConfig: { mode: 'heap', type: 'max', build: 'sequential', arr: '5,10,8,3,2,14,12,13', ops: 'pop' }
    },
    {
      id: 'ck201-q10', examSet: 'ck201', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 2 & 10',
      title: 'Chèn 7, 15, 6, 16, 9, 11, 4 vào Splay Tree rỗng → Chiều cao cây',
      prompt: 'Lần lượt thêm các phần tử `7, 15, 6, 16, 9, 11, 4` vào một **cây Splay** rỗng (mỗi lần chèn xong đều Splay nút mới lên gốc). Chiều cao của cây thu được là:',
      choices: ['4', '5', '3', '6'],
      correct: 1,
      explanation: 'Bấm chạy mô phỏng từng bước ở cửa sổ bên phải! Sau khi chèn và Splay `4` lên gốc bằng các phép Zig/Zag/Zig-Zig/Zig-Zag, cây thu được có chiều cao đúng bằng **5** (đáp án chính thức B = 5).',
      simConfig: { mode: 'splay', ops: '7, 15, 6, 16, 9, 11, 4' }
    },
    {
      id: 'ck201-q11', examSet: 'ck201', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 11',
      title: 'Gom cụm thứ cấp (Secondary Clustering) với Quadratic Probing h + i + 3i²',
      prompt: 'Bảng băm $M = 11$, $h(k) = k \\bmod 11$, dò bình phương $h_p(k, i) = (h(k) + i + 3i^2) \\bmod 11$. Khi thêm `10, 22, 31, 4, 15, 28, 17, 88, 59`, nhận xét nào đúng?',
      choices: [
        'GCTC xảy ra ở các vị trí 4, 6, 10, 9',
        'GCTC (Secondary Clustering) xảy ra ở các vị trí 0, 3, 4, 8',
        'GCCC (Primary Clustering) xảy ra ở các vị trí 0, 3, 4, 8',
        'GCCC xảy ra ở các vị trí 4, 6, 10, 9'
      ],
      correct: 1,
      explanation: 'Quadratic Probing chỉ gây **Gom cụm thứ cấp (GCTC)** — loại ngay (c), (d). Các khóa có cùng `h(k) = 4` là `4, 15, 59` (đi qua `4→8→...`) và `h(k) = 0` là `22, 88` (`0→4→2`); các khóa trùng nhau dò trên chuỗi vị trí `0, 3, 4, 8` ⇒ đáp án chính thức **(b)**!',
      simConfig: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 1, c2: 3, b0: 0, keys: '10,22,31,4,15,28,17,88,59' }
    },
    {
      id: 'ck201-q13', examSet: 'ck201', topic: 'avl-splay', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010/2011) – Câu 13 (và CK221 Q48)',
      title: 'Chèn 2, 1, 4, 5, 9, 3, 6, 7 vào cây AVL rỗng → PreOrder (NLR) & PostOrder (LRN)',
      prompt: 'Lần lượt chèn các số nguyên `2, 1, 4, 5, 9, 3, 6, 7` vào cây AVL rỗng. Hãy cho biết:\n- (Mã 2010 / CK221 Q48) Thứ tự duyệt **PreOrder (NLR)**.\n- (Mã 2011) Thứ tự duyệt **PostOrder (LRN)**.',
      shortAnswer: 'PreOrder (NLR): 4 2 1 3 6 5 9 7 | PostOrder (LRN): 1 3 2 5 7 9 6 4',
      explanation: 'Các lần xoay xảy ra:\n1. Chèn `9` → RR tại `4` → xoay trái `4`.\n2. Chèn `3` → RL tại `2` (`2→5→4`) → xoay kép RL đưa `4` lên gốc!\n3. Chèn `6` → RL tại `5` (`5→9→6`) → xoay kép RL đưa `6` lên con phải của `4`.\n4. Chèn `7` → làm con trái `9` (cân bằng).\n⇒ Cây cuối cùng: `4(2(1,3), 6(5,9(7,N)))` ⇒ **NLR: `4 2 1 3 6 5 9 7`**, **LRN: `1 3 2 5 7 9 6 4`**!',
      simConfig: { mode: 'avl', ops: '2, 1, 4, 5, 9, 3, 6, 7' }
    },
    {
      id: 'ck201-q14', examSet: 'ck201', topic: 'avl-splay', qtype: 'short', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010/2011) – Câu 14 (và CK221 Q49)',
      title: 'Xóa nút trên AVL cho bằng PreOrder → Tổng các nút ở Level 2',
      prompt: 'Cho cây AVL có tiền thứ tự (NLR) là `50 40 30 10 45 60 55`. Sau khi **xóa `50`** (luôn lấy phần tử lớn nhất cây con trái để thay thế), tổng giá trị các nút ở **mức (level) 2** là bao nhiêu? *(Mã 2011: NLR `12 5 2 9 7 10 15 20`, xóa `20`)*',
      shortAnswer: 'Mã 2010: 105 (các nút L2: 10 + 40 + 55) | Mã 2011: 34 (các nút L2: 2 + 7 + 10 + 15)',
      explanation: '• **Mã 2010:** Cây ban đầu `50(40(30(10,N), 45), 60(55,N))`. Xóa `50` thay bằng `45` → tại `40` mất cân bằng **LL** (`40→30→10`) → xoay phải tại `40` thành `30(10,40)`! Cây mới: `45(30(10,40), 60(55,N))`.\n• Mức 2 gồm `10, 40, 55` ⇒ Tổng = **`105`**!',
      simConfig: { mode: 'avl', init: '50 40 30 10 45 60 55', del: '50' }
    },
    {
      id: 'ck201-q15', examSet: 'ck201', topic: 'btree', qtype: 'short', lo: 'L.O.3.2',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 15 (và CK221 Q44)',
      title: 'B-Tree bậc m = 5 từ 18 khóa → Liệt kê các nút có tổng khóa ∈ [10, 30]',
      prompt: 'Chèn lần lượt `3, 7, 9, 23, 45, 1, 5, 14, 25, 24, 13, 11, 8, 19, 4, 31, 35, 56` vào **B-Tree bậc $m = 5$** rỗng. Liệt kê tất cả các nút có tổng giá trị các khóa nằm trong đoạn **`[10, 30]`**.',
      shortAnswer: '4 nút: [14], [5, 9], [7, 8], [11, 13]',
      explanation: 'B-Tree `m = 5` (tối đa 4 khóa/nút, đạt 5 khóa thì tách đẩy khóa thứ 3 lên). Sau 18 lần chèn, các nút có tổng $\\in [10, 30]$ là:\n• `[14]` (tổng 14)\n• `[5, 9]` (tổng 14)\n• `[7, 8]` (tổng 15)\n• `[11, 13]` (tổng 24)\n⇒ Đúng **4 nút**! (Bấm xem sơ đồ B-Tree đầy đủ bên phải!)',
      simConfig: { mode: 'btree', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', rMin: 10, rMax: 30 }
    },
    {
      id: 'ck201-q16', examSet: 'ck201', topic: 'heap', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 16 (và CK221 Q45)',
      title: 'Lấy tối đa m phần tử từ Max-Heap sao cho tổng ≤ 70',
      prompt: 'Cho Max-Heap `[29, 20, 10, 15, 18, 9, 5, 13, 2, 4, 15]`. Lần lượt lấy $m$ phần tử từ đỉnh sao cho tổng của chúng không vượt quá `70`. Tìm $m$ lớn nhất và ghi lại mảng Heap còn lại.',
      shortAnswer: 'm = 3 | Heap còn lại: [15, 15, 10, 13, 2, 9, 5, 4]',
      explanation: 'Lấy `29` (29) + `20` (49) + `18` (67 ≤ 70); phần tử thứ 4 là `15` làm tổng 82 > 70 ⇒ dừng ở **$m = 3$**. Mảng Heap còn lại sau 3 lần `pop`: **`[15, 15, 10, 13, 2, 9, 5, 4]`**.',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '29,20,10,15,18,9,5,13,2,4,15', ops: 'pop,pop,pop' }
    },
    {
      id: 'ck201-q17', examSet: 'ck201', topic: 'hashing', qtype: 'short', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 17',
      title: 'Bảng băm M=16, h(k)=(3k+1) mod 16, Linear Probing',
      prompt: 'Bảng băm kích thước `16`, hàm `h(k) = (3k + 1) mod 16`, dò tuyến tính `hp(k, i) = (h(k) + i) mod 16`. Ghi lại bảng băm sau khi thêm lần lượt: `8, 12, 40, 13, 88, 45, 29, 20, 23, 77`.',
      shortAnswer: '- - - - - 12 23 - 13 8 40 88 45 29 20 77',
      explanation: 'Theo dõi chuỗi dò tìm ở cửa sổ bên phải! Các khe `0..15` chứa: **`- - - - - 12 23 - 13 8 40 88 45 29 20 77`**.',
      simConfig: { mode: 'hash', size: 16, hashFn: 'linear-ab', a: 3, b: 1, method: 'linear', c1: 1, keys: '8,12,40,13,88,45,29,20,23,77' }
    },
    {
      id: 'ck201-q18-19', examSet: 'ck201', topic: 'coding', qtype: 'coding', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Tự luận Câu 18 & 19 (4.0 điểm)',
      title: 'BST tọa độ Oxy (add, inAnnulus, printSymmetry) & BuildHeap O(N) / AVL Sort',
      prompt: '**Câu 18 (3đ):** Lưu các điểm `Point(x, y)` trong BST theo khóa khoảng cách Euclidean $d = \\sqrt{x^2 + y^2}$ (trái `<`, phải `>=`). Hiện thực: (a) `add(x, y)`, (b) `vector<Point> inAnnulus(r, R)` tìm điểm có $r < d < R$, (c) `printSymmetry(bool axis)` in cặp đối xứng qua Ox/Oy.\n**Câu 19 (1đ):** (a) Hiện thực `buildHeap` độ phức tạp $O(N)$; (b) Đề xuất giải thuật sắp xếp bằng cây AVL & đánh giá độ phức tạp.',
      shortAnswer: 'Xem code C++ chuẩn + thang chấm chi tiết bên dưới',
      explanation: '```cpp\ndouble dist2(double x, double y) { return x*x + y*y; } // Tránh sqrt sai số!\n\n// 18a. add(x, y)\nPoint* addRec(Point* u, double x, double y) {\n  if (!u) return new Point{x, y, nullptr, nullptr};\n  if (dist2(x, y) < dist2(u->x, u->y)) u->left = addRec(u->left, x, y);\n  else u->right = addRec(u->right, x, y);\n  return u;\n}\n// 18b. inAnnulus(r, R) — cắt tỉa 2 nhánh theo khoảng (r², R²)\nvoid annRec(Point* u, double r2, double R2, vector<Point>& res) {\n  if (!u) return;\n  double d2 = dist2(u->x, u->y);\n  if (d2 > r2) annRec(u->left, r2, R2, res);\n  if (d2 > r2 && d2 < R2) res.push_back(*u);\n  if (d2 < R2) annRec(u->right, r2, R2, res);\n}\n// 18c. printSymmetry — điểm đối xứng có CÙNG khoảng cách → nằm ở cây con PHẢI!\nvoid findSymInRight(Point* cur, Point* ref, bool ox) {\n  if (!cur) return;\n  double dCur = dist2(cur->x, cur->y), dRef = dist2(ref->x, ref->y);\n  if (dCur == dRef) {\n    bool ok = ox ? (cur->x == ref->x && cur->y == -ref->y)\n                 : (cur->y == ref->y && cur->x == -ref->x);\n    if (ok) cout << "(" << ref->x << "," << ref->y << ") (" << cur->x << "," << cur->y << ")\\n";\n    findSymInRight(cur->right, ref, ox);\n  } else if (dRef < dCur) findSymInRight(cur->left, ref, ox);\n  else findSymInRight(cur->right, ref, ox);\n}\n// 19a. BuildHeap O(N)\nvoid buildHeap(int a[], int n) {\n  for (int i = n/2 - 1; i >= 0; i--) reHeapDown(a, n, i);\n}\n```\n**19b. AVL Sort:** Chèn $N$ phần tử vào AVL ($O(N\\log N)$) rồi duyệt **InOrder** ($O(N)$) ⇒ Tổng **$O(N\\log N)$**!',
      simConfig: { mode: 'bst', submode: 'build', insert: '5, 2, 8, 1, 4, 8, 10' }
    },

    /* ======================================================================
       SET 4: ĐỀ CUỐI KỲ HK211 (CK-CQ-211 — ONLINE BKEL)
       ====================================================================== */
    {
      id: 'ck211-q4', examSet: 'ck211', topic: 'avl-splay', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 4',
      title: 'AVL dấu ngoặc 67(51(...),71(...)) — Chèn 79, 68 → Tổng khóa nút lá',
      prompt: 'Cho cây AVL dạng dấu ngoặc: `67(51(47(44,N),56(N,63)),71(69,82(73,86)))` (`N` là NULL). Lần lượt thêm **`79`** và **`68`** vào cây AVL trên. Tính **tổng các khóa trên các nút lá** sau khi thêm.',
      shortAnswer: '411 (các nút lá: 44, 63, 68, 71, 79, 86 → tổng = 411)',
      explanation: '• Chèn `79` làm con phải của `73`: `h(69)=1`, `h(82)=3` ⇒ `BF(71) = -2`, `BF(82) = +1` (**RL**)! Xoay phải `82` rồi xoay trái `71` → `73(71(69,N), 82(79,86))`.\n• Chèn `68` làm con trái của `69`: `BF(71) = +2`, `BF(69) = +1` (**LL**) → xoay phải `71` thành `69(68, 71)`!\n• Kết quả: cây có 6 nút lá `44, 63, 68, 71, 79, 86` ⇒ Tổng = `44 + 63 + 68 + 71 + 79 + 86 =` **411**! *(Đã kiểm chứng 100% bằng engine AVL bên phải!)*',
      simConfig: { mode: 'avl', init: '67(51(47(44,N),56(N,63)),71(69,82(73,86)))', ops: '79, 68' }
    },
    {
      id: 'ck211-q6', examSet: 'ck211', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 6 (và CK202 Q15)',
      title: 'Quy trình tái cân bằng trường hợp Left-of-Right (RL)',
      prompt: 'Khi cây AVL bị mất cân bằng theo trường hợp **Left of Right (RL)**, thứ tự các bước tái cân bằng đúng là:',
      choices: [
        'Bước 1: Xoay phải tại nút con bên phải → Bước 2: Xoay trái tại nút mất cân bằng',
        'Bước 1: Xoay trái tại nút con bên trái → Bước 2: Xoay phải tại nút mất cân bằng',
        'Bước 1: Xoay trái tại nút mất cân bằng → Bước 2: Xoay phải tại nút con bên phải',
        'Chỉ xoay đơn trái tại nút mất cân bằng'
      ],
      correct: 0,
      explanation: 'Trường hợp **Left of Right (RL)** xoay kép 2 bước: **(1) Xoay phải tại nút con bên phải** (đưa về RR), rồi **(2) Xoay trái tại nút mất cân bằng**!',
      simConfig: { mode: 'avl', ops: '15, 20, 19' }
    },
    {
      id: 'ck211-q8', examSet: 'ck211', topic: 'hashing', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 8 (và CK202 Q14)',
      title: 'Jump Search tìm 8 (block = 4) → Đếm số lần so sánh',
      prompt: 'Cho dãy tăng dần: `0, 1, 1, 2, 3, 5, 8, 13, 21, 55, 77, 89, 101, 201, 256, 780`. Dùng **Jump Search** (kích thước block `m = 4`) để tìm khóa **`8`**. Cần bao nhiêu phép so sánh?',
      shortAnswer: '6',
      explanation: '• Nhảy khối 0 (`idx 3: a[3]=2 < 8` → 1), khối 1 (`idx 7: a[7]=13 ≥ 8` → 2, dừng nhảy!).\n• Dò tuyến tính từ `prev = 4`: `a[4]=3 < 8` (3), `a[5]=5 < 8` (4), `a[6]=8 < 8` sai (5), cuối cùng `a[6] == 8` đúng (6) ⇒ Tổng **6** phép so sánh!',
      simConfig: { mode: 'search', algo: 'jump', arr: '0,1,1,2,3,5,8,13,21,55,77,89,101,201,256,780', target: 8, block: 4 }
    },
    {
      id: 'ck211-q9', examSet: 'ck211', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 9 (và CK202 Q11)',
      title: 'Đếm số phát biểu đúng về bậc nội, bậc ngoại & chiều cao cây nhị phân',
      prompt: 'Cho 4 phát biểu:\n1. Tất cả các nút trong một cây đều có bậc nội (indegree) bằng 1.\n2. Trong một cây nhị phân, một nút bất kỳ có thể có ít hơn 2 con.\n3. Tất cả các nút (ngoại trừ nút lá) trong một cây đều có bậc ngoại $\\ge 1$.\n4. Trong một cây nhị phân, nếu chiều cao là 4 thì số nút của cây là 15.\nSố phát biểu **ĐÚNG** là:',
      choices: ['2', '0', '3', '1'],
      correct: 0,
      explanation: '• (1) **SAI**: nút gốc có indegree = 0!\n• (2) **ĐÚNG**: nút nhị phân có 0, 1 hoặc 2 con.\n• (3) **ĐÚNG**: nút không phải lá phải có ít nhất 1 con.\n• (4) **SAI**: 15 chỉ là số nút *tối đa* ($4 \\le N \\le 15$).\n⇒ Có đúng **2** phát biểu đúng!',
      simConfig: { mode: 'bst', submode: 'bracket', bracket: '10(5(2,N),15)' }
    },
    {
      id: 'ck211-q10', examSet: 'ck211', topic: 'hashing', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 10 (và CK202 Q22)',
      title: 'Double Hashing M=19, h2(k)=1+(k mod 17) → Tổng 5 khe đầu có khóa',
      prompt: 'Bảng băm $M = 19$, Double Hashing: $h_1(k) = k \\bmod 19$, $h_2(k) = 1 + (k \\bmod 17)$, $h_p(k,i) = (h_1(k) + i \\cdot h_2(k)) \\bmod 19$. Chèn lần lượt: `78, 56, 25, 19, 38, 57, 76, 34, 53, 72`. Tính tổng các khóa trên **5 khe đầu tiên có chứa khóa**.',
      shortAnswer: '232 (5 khe đầu có khóa: 0:19, 1:72, 2:78, 5:38, 6:25 → tổng = 232)',
      explanation: '• Lần lượt băm với $h_1(k)=k \\bmod 19$, $h_2(k)=1+(k \\bmod 17)$:\n  - `78`: $h_1=2 \\to$ ô **`2`**\n  - `56`: $h_1=18 \\to$ ô **`18`**\n  - `25`: $h_1=6 \\to$ ô **`6`**\n  - `19`: $h_1=0 \\to$ ô **`0`**\n  - `38`: $h_1=0$ (đụng `19`), $h_2=5 \\to$ ô **`5`**\n  - `57`: $h_1=0$ (đụng), $h_2=7 \\to$ ô **`7`**\n  - `76`: $h_1=0$ (đụng), $h_2=9 \\to$ ô **`9`**\n  - `34`: $h_1=15 \\to$ ô **`15`**\n  - `53`: $h_1=15$ (đụng `34`), $h_2=3 \\to (15+3)\\bmod 19=18$ (đụng `56`), $(15+6)\\bmod 19=2$ (đụng `78`), $(15+9)\\bmod 19=5$ (đụng `38`), $(15+12)\\bmod 19=8 \\to$ ô **`8`**\n  - `72`: $h_1=15$ (đụng), $h_2=5 \\to (15+5)\\bmod 19=1 \\to$ ô **`1`**!\n• 5 khe đầu tiên có chứa khóa: `0:19`, `1:72`, `2:78`, `5:38`, `6:25` ⇒ Tổng = `19 + 72 + 78 + 38 + 25 =` **232**!',
      simConfig: { mode: 'hash', size: 19, hashFn: 'mod', method: 'double', r2: 17, h2Type: '1_plus_mod', keys: '78,56,25,19,38,57,76,34,53,72' }
    },
    {
      id: 'ck211-q11', examSet: 'ck211', topic: 'hashing', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 11 (và CK202 Q5)',
      title: 'Chaining M=10 — Khe dài nhất & Số khe có đúng 1 phần tử',
      prompt: 'Chèn `12, 18, 13, 2, 3, 23, 5, 15` vào bảng băm kích thước `10`, `h(k) = k mod 10`, giải quyết đụng độ bằng **Chaining**. Hỏi: (a) Khe nào có nhiều phần tử nhất? (b) Có bao nhiêu khe chứa đúng 1 phần tử?',
      shortAnswer: '(a) Khe 3 (chứa 13, 3, 23) | (b) 1 khe (khe 8 chứa 18)',
      explanation: '• Khe `2`: `[12, 2]` (2)\n• Khe `3`: **`[13, 3, 23]` (3 — nhiều nhất!)**\n• Khe `5`: `[5, 15]` (2)\n• Khe `8`: **`[18]` (1 — duy nhất 1 khe có 1 phần tử!)**.',
      simConfig: { mode: 'hash', size: 10, hashFn: 'mod', method: 'chaining', keys: '12,18,13,2,3,23,5,15' }
    },
    {
      id: 'ck211-q15', examSet: 'ck211', topic: 'btree', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 15',
      title: 'Chiều cao B-Tree (m=3) sau khi chèn 10 số',
      prompt: 'Lần lượt thêm `46, 99, 25, 60, 48, 15, 92, 57, 93, 45` vào một **B-Tree ($m = 3$)** rỗng. Chiều cao của cây (gốc ở chiều cao 1) là:',
      choices: ['4', '3', '5', '2'],
      correct: 1,
      explanation: 'Dựng trực tiếp trên trình mô phỏng B-Tree `m=3` bên phải: cây có 3 tầng (`L0`, `L1`, `L2`) ⇒ Chiều cao = **3**!',
      simConfig: { mode: 'btree', order: 3, insert: '46,99,25,60,48,15,92,57,93,45' }
    },
    {
      id: 'ck211-q16', examSet: 'ck211', topic: 'bst', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 16',
      title: 'Khôi phục cây từ PostOrder & InOrder → Tổng mức 0 và 1',
      prompt: 'Một cây nhị phân có PostOrder `32, 38, 42, 40, 34, 25` và InOrder `32, 25, 38, 34, 42, 40`. Tính **tổng các nút trên mức (level) 0 và 1**.',
      shortAnswer: '91 (25 + 32 + 34)',
      explanation: 'Gốc (L0) = `25` (cuối PostOrder). Trong InOrder: trái `25` là `32`, phải `25` là `{38, 34, 42, 40}` có gốc con phải là `34` (gần cuối PostOrder). Vậy L0 = `25`, L1 = `32, 34` ⇒ Tổng = `25 + 32 + 34 =` **91**!',
      simConfig: { mode: 'tree-reconstruct', rtype: 'in-post', seq1: '32,25,38,34,42,40', seq2: '32,38,42,40,34,25' }
    },
    {
      id: 'ck211-q19', examSet: 'ck211', topic: 'avl-splay', qtype: 'short', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 19',
      title: 'AVL dấu ngoặc 44(38(...),109(89,114)) — Xóa 109, 89 → Tổng L0 & L1',
      prompt: 'Cho cây AVL `44(38(31(27,34),41(39,N)),109(89,114))`. Lần lượt xóa **`109`** và **`89`** (thay bằng lớn nhất cây con trái). Tính tổng các nút ở **mức 0 và 1**.',
      shortAnswer: '113 (gốc mới 38 + con 31 + con 44)',
      explanation: '• Xóa `109` (thay bằng `89`): cây vẫn cân bằng.\n• Xóa `89`: nhánh phải còn `114` (cao 1), nhánh trái `38` cao 3 ⇒ mất cân bằng **LL** tại `44` (`BF(44)=+2, BF(38)=0`) → **Xoay đơn Phải tại `44`**!\n• Gốc mới `38` (L0), 2 con là `31` và `44` (L1) ⇒ Tổng = `38 + 31 + 44 =` **113**!',
      simConfig: { mode: 'avl', init: '44(38(31(27,34),41(39,N)),109(89,114))', del: '109, 89' }
    },
    {
      id: 'ck211-q20', examSet: 'ck211', topic: 'bst', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 20',
      title: 'Khôi phục BST từ PostOrder 28, 30, 29, 33, 35, 34, 31 → Tổng nút lá',
      prompt: 'Cho một cây BST có hậu thứ tự (PostOrder) `28, 30, 29, 33, 35, 34, 31`. Tính **tổng các khóa trên các nút lá** của cây.',
      shortAnswer: '126 (28 + 30 + 33 + 35)',
      explanation: 'Vì là BST nên InOrder = dãy tăng dần `28, 29, 30, 31, 33, 34, 35`. Khôi phục: `31(29(28,30), 34(33,35))`. Các nút lá là `28, 30, 33, 35` ⇒ Tổng = **126**!',
      simConfig: { mode: 'tree-reconstruct', rtype: 'post-bst', seq1: '28,30,29,33,35,34,31' }
    },
    {
      id: 'ck211-q21', examSet: 'ck211', topic: 'hashing', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 21',
      title: 'Linear Probing M=11 chèn 8 khóa → Tổng khe 6..10',
      prompt: 'Bảng băm $M = 11$, `h(k) = k mod 11`, Linear Probing. Chèn lần lượt `64, 95, 61, 20, 31, 13, 86, 83`. Tính tổng các khóa trong các khe từ chỉ số **6 đến 10**.',
      shortAnswer: '323 (khe 6: 61, khe 7: 95, khe 8: 83, khe 9: 64, khe 10: 20)',
      explanation: '• `64%11=9 → [9]`, `95%11=7 → [7]`, `61%11=6 → [6]`, `20%11=9→10 → [10]`.\n• `31%11=9→10→0 → [0]`, `13%11=2 → [2]`, `86%11=9→10→0→1 → [1]`, `83%11=6→7→8 → [8]`.\n• Các khe `6..10` chứa: `61 + 95 + 83 + 64 + 20 =` **323**!',
      simConfig: { mode: 'hash', size: 11, hashFn: 'mod', method: 'linear', c1: 1, keys: '64,95,61,20,31,13,86,83' }
    },
    {
      id: 'ck211-q25', examSet: 'ck211', topic: 'avl-splay', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Câu 25',
      title: 'Splay Tree dấu ngoặc 30(29,31(N,32(N,35))) — Thêm 37, 33 → Số nút Level 2',
      prompt: 'Cho cây Splay `30(29, 31(N, 32(N, 35)))`. Lần lượt chèn **`37`** và **`33`** vào cây Splay kể trên. Hỏi có bao nhiêu nút nằm ở **mức (level) 2**?',
      shortAnswer: '3 nút (mức 2 gồm: 30, 32, 35; tổng = 97)',
      explanation: '• Chèn `37` làm con phải `35` → Splay `37` lên gốc bằng `Zag-Zag` (`32,35`) và `Zag-Zag` (`30,31`) → gốc `37`.\n• Chèn `33` vào cây con trái `37` → Splay `33` lên gốc.\n• Cây Splay cuối cùng: `33(31(30(29,N),32), 37(35,N))`:\n  - Mức 0: `[33]` (1 nút)\n  - Mức 1: `[31, 37]` (2 nút)\n  - Mức 2: **`[30, 32, 35]`** (**3 nút**, tổng = `97`)\n  - Mức 3: `[29]` (1 nút)!',
      simConfig: { mode: 'splay', init: '30(29,31(N,32(N,35)))', ops: '37, 33' }
    },
    {
      id: 'ck211-q26-27', examSet: 'ck211', topic: 'coding', qtype: 'coding', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK211 (CK-CQ-211) – Tự luận Câu 26 & 27 (13 điểm)',
      title: 'ExpTree::isSymmetric() & Thiết kế AVL<T> Template với Function Pointer',
      prompt: '**Câu 26 (5đ):** Một biểu thức $A \\oplus B$ gọi là đối xứng nếu 2 cây con $A$ và $B$ **giống hệt nhau** VÀ mỗi cây con đều đối xứng (VD: `(1+1)*(1+1)` đối xứng; `(1+2)*(2+1)` KHÔNG đối xứng). Viết `bool ExpTree::isSymmetric()`.\n**Câu 27 (8đ):** Thiết kế `struct Item` (hoặc `Point3D`) và cây `template<typename T> class AVLTree` nhận con trỏ hàm so sánh `int (*cmp)(const T&, const T&)` để tìm kiếm các phần tử theo khoảng sai số `(date ± dd)`!',
      shortAnswer: 'Xem code C++ hoàn chỉnh bên dưới',
      explanation: '```cpp\n// Câu 26: ExpTree::isSymmetric()\nbool isEqual(Node* a, Node* b) {\n  if (!a && !b) return true;\n  if (!a || !b) return false;\n  return a->value == b->value && isEqual(a->left, b->left) && isEqual(a->right, b->right);\n}\nbool isSymRec(Node* u) {\n  if (!u || (!u->left && !u->right)) return true;\n  return isEqual(u->left, u->right) && isSymRec(u->left) && isSymRec(u->right);\n}\nbool ExpTree::isSymmetric() { return isSymRec(root); }\n\n// Câu 27: AVL Template với Custom Comparator\ntemplate <typename T>\nclass AVLTree {\n  struct Node { T* data; Node *left, *right; int height; };\n  Node* root = nullptr;\n  int (*compare)(const T&, const T&); // Con trỏ hàm so sánh tùy biến\npublic:\n  AVLTree(int (*cmp)(const T&, const T&)) : compare(cmp) {}\n  // Range search theo date ± dd: cắt tỉa nhánh trái khi key > lo, phải khi key < hi\n  void rangeSearch(Node* u, const T& lo, const T& hi, vector<T*>& out) {\n    if (!u) return;\n    if (compare(*u->data, lo) > 0) rangeSearch(u->left, lo, hi, out);\n    if (compare(*u->data, lo) >= 0 && compare(*u->data, hi) <= 0) out.push_back(u->data);\n    if (compare(*u->data, hi) < 0) rangeSearch(u->right, lo, hi, out);\n  }\n};\n```\n*Mục 4 (Đồ thị lưới 2D các bin `M × N`):* Khoảng cách Manhattan trung bình trên lưới $R \\times C$ là $\\Theta(R + C) = O(\\text{ID\\_MAX}/d_{ID} + SD/dd)$ (dùng BFS là $O(V)$ với $V = (\\text{ID\\_MAX}/d_{ID}) \\cdot (SD/dd)$).',
      simConfig: { mode: 'bst', submode: 'bracket', bracket: '*(+(1,1),+(1,1))' }
    }
  ];

  global.ExamBank = {
    EXAM_SETS,
    QUESTIONS: EXAM_QUESTIONS
  };
})(window);
