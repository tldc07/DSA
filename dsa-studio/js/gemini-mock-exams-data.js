/* ==========================================================================
   DSA Visual Studio — 2 Full Gemini-Authored HK261 Mock Final Exams (35×2=70 MCQ)
   Explicitly labeled as Gemini-generated practice papers (NOT official HCMUT exams).
   Every numeric trace answer was computed and verified programmatically via Node.js.
   Zero-build, 100% file:// safe IIFE exposing window.GeminiMockExams.
   ========================================================================== */
(function (global) {
  'use strict';

  const MOCK_SETS = [
    {
      id: 'mock_gemini_1',
      name: 'Đề thi thử Cuối kỳ HK261 #1 (Gemini tạo)',
      badge: '✨ Do Gemini tạo',
      durationMin: 90,
      description: '35 câu trắc nghiệm mô phỏng đúng cấu trúc CK231/CK221 & đề cương HK261 (đủ 9 chuyên đề từ Big-O đến Graph, có Self-Organizing List, Folding & Expression Tree).'
    },
    {
      id: 'mock_gemini_2',
      name: 'Đề thi thử Cuối kỳ HK261 #2 — Nâng cao (Gemini tạo)',
      badge: '✨ Do Gemini tạo',
      durationMin: 90,
      description: '35 câu trắc nghiệm thiên về trace tay & bẫy đề CO2003 (Circular Queue, ^ liên kết phải, Shell/Pivot, Quadratic Probing, Boundary Folding, Mid-Square, AVL Cascade, Floyd & Prim vs Dijkstra).'
    }
  ];

  const MOCK_QUESTIONS = [
  {
    "id": "m1-q01",
    "examSet": "mock_gemini_1",
    "topic": "complexity",
    "qtype": "mcq",
    "lo": "L.O.1.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "So sánh thứ tự tăng trưởng Big-O",
    "prompt": "Sắp xếp các hàm tăng trưởng sau theo thứ tự **tăng dần** độ phức tạp khi $n \\to \\infty$:\n$$f_1 = 50n\\log n, \\quad f_2 = n^2 + 100n, \\quad f_3 = 2^{n/2}, \\quad f_4 = 1000n$$",
    "choices": [
      "$f_4 < f_1 < f_2 < f_3$",
      "$f_4 < f_2 < f_1 < f_3$",
      "$f_1 < f_4 < f_2 < f_3$",
      "$f_3 < f_4 < f_1 < f_2$"
    ],
    "correct": 0,
    "explanation": "Rút gọn bỏ hằng số: $f_4 = O(n)$, $f_1 = O(n\\log n)$, $f_2 = O(n^2)$, $f_3 = O((\\sqrt{2})^n)$ ⇒ $f_4 < f_1 < f_2 < f_3$.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q02",
    "examSet": "mock_gemini_1",
    "topic": "complexity",
    "qtype": "mcq",
    "lo": "L.O.1.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Đếm lời gọi đệ quy f(6)",
    "prompt": "Cho hàm đệ quy:\n```cpp\nint f(int n) {\n  if (n <= 1) return n;\n  return f(n - 1) + f(n - 2);\n}\n```\nKhi gọi `f(6)`, **tổng số lần hàm `f` được gọi** (kể cả lời gọi đầu `f(6)`) là:",
    "choices": [
      "21",
      "13",
      "15",
      "25"
    ],
    "correct": 3,
    "explanation": "$C(n) = C(n-1) + C(n-2) + 1$ với $C(0)=C(1)=1$: $C(2)=3, C(3)=5, C(4)=9, C(5)=15, C(6)=\\mathbf{25}$ (giá trị trả về là 8).\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q03",
    "examSet": "mock_gemini_1",
    "topic": "complexity",
    "qtype": "mcq",
    "lo": "L.O.1.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Master Theorem Case 2",
    "prompt": "Theo **Định lý Thợ (Master Theorem)**, phương trình truy hồi $T(n) = 4T(n/2) + n^2$ có độ phức tạp là:",
    "choices": [
      "$\\Theta(n^4)$",
      "$\\Theta(n \\log n)$",
      "$\\Theta(n^2 \\log n)$",
      "$\\Theta(n^2)$"
    ],
    "correct": 2,
    "explanation": "$a=4, b=2, d=2 \\implies \\log_b a = \\log_2 4 = 2 = d$ (Case 2!) ⇒ $T(n) = \\Theta(n^2 \\log n)$.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q04",
    "examSet": "mock_gemini_1",
    "topic": "linear",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Độ phức tạp SLL có head & tail",
    "prompt": "Một **Singly Linked List** quản lý cả hai con trỏ `head` và `tail` ($n > 10$). Cặp thao tác nào có độ phức tạp thời gian **lần lượt** là **$O(1)$** và **$O(n)$**?",
    "choices": [
      "`removeFirst` và `addLast`",
      "`addFirst` và `removeFirst`",
      "`addLast` và `removeLast`",
      "`removeLast` và `addFirst`"
    ],
    "correct": 2,
    "explanation": "`addLast` nối trực tiếp qua `tail` nên $O(1)$. `removeLast` phải duyệt từ `head` để tìm nút kế cuối ⇒ $O(n)$!\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q05",
    "examSet": "mock_gemini_1",
    "topic": "linear",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Đánh giá Postfix bằng Stack",
    "prompt": "Giá trị của biểu thức hậu tố (Postfix) **`5 1 2 + 4 * + 3 -`** là:",
    "choices": [
      "21",
      "18",
      "14",
      "11"
    ],
    "correct": 2,
    "explanation": "Quét trái → phải: `1+2=3`; `3*4=12`; `5+12=17`; `17-3=` **`14`**!\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q06",
    "examSet": "mock_gemini_1",
    "topic": "linear",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Infix sang Postfix",
    "prompt": "Chuyển biểu thức trung tố **`(A + B) * (C - D / E)`** sang **hậu tố (Postfix)** (ưu tiên `/ > +, -`):",
    "choices": [
      "`A B + * C D E / -`",
      "`A B + C D E / - *`",
      "`A B C D E / - * +`",
      "`A B + C D - E / *`"
    ],
    "correct": 1,
    "explanation": "`A+B` → `AB+`; `C - (D/E)` → `CDE/-`; nối `*` cuối ⇒ `A B + C D E / - *`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q07",
    "examSet": "mock_gemini_1",
    "topic": "linear",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Circular SLL chỉ giữ tail",
    "prompt": "Trong **Circular Singly Linked List** không rỗng chỉ có 1 con trỏ `tail` (`tail->next` trỏ về nút đầu `head`), thao tác nào **KHÔNG** đạt $O(1)$?",
    "choices": [
      "Xóa phần tử đầu (`removeFirst`)",
      "Chèn phần tử đầu (`addFirst`)",
      "Chèn phần tử cuối (`addLast`)",
      "Xóa phần tử cuối (`removeLast`)"
    ],
    "correct": 3,
    "explanation": "`addFirst`, `addLast`, `removeFirst` đều chỉ động tới `tail` và `tail->next` ($O(1)$). Riêng `removeLast` vẫn phải duyệt cả vòng tìm nút trước `tail` ⇒ $O(n)$.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q08",
    "examSet": "mock_gemini_1",
    "topic": "sorting",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Trace 1 bước Shell Sort gap=3",
    "prompt": "Cho mảng `[45, 22, 60, 11, 33, 50, 18, 29, 7]`. Sau đúng 1 lượt **Shell Sort với `gap = 3`**, mảng trở thành:",
    "choices": [
      "[11, 22, 7, 18, 29, 50, 45, 33, 60]",
      "[11, 33, 7, 18, 22, 50, 45, 29, 60]",
      "[7, 11, 18, 22, 29, 33, 45, 50, 60]",
      "[18, 22, 60, 11, 29, 50, 45, 33, 7]"
    ],
    "correct": 0,
    "explanation": "3 nhóm: `{45,11,18}→{11,18,45}`, `{22,33,29}→{22,29,33}`, `{60,50,7}→{7,50,60}`. Ghép lại: `[11, 22, 7, 18, 29, 50, 45, 33, 60]`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q09",
    "examSet": "mock_gemini_1",
    "topic": "sorting",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Trace QuickSort Hoare pivot mid",
    "prompt": "Cho mảng `[30, 12, 48, 8, 25, 40, 15, 35, 10]` (N = 9). Thực hiện 1 bước phân hoạch **QuickSort Hoare 2 con trỏ** với pivot tại chỉ số `mid = floor(N/2) = 4` (`a[4] = 25`). Mảng thu được sau khi hai con trỏ vượt qua nhau là:",
    "choices": [
      "[10, 12, 8, 15, 25, 40, 48, 35, 30]",
      "[10, 12, 15, 8, 25, 40, 48, 35, 30]",
      "[10, 12, 48, 8, 25, 40, 15, 35, 30]",
      "[8, 10, 12, 15, 25, 30, 35, 40, 48]"
    ],
    "correct": 1,
    "explanation": "Pivot = `25`. Swap `30↔10`, `48↔15`, rồi `i=4, j=4` gặp `25` và vượt qua nhau. Kết quả: `[10, 12, 15, 8, 25, 40, 48, 35, 30]`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q10",
    "examSet": "mock_gemini_1",
    "topic": "sorting",
    "qtype": "mcq",
    "lo": "L.O.3.3",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Chọn thuật toán theo 3 tiêu chí",
    "prompt": "Thuật toán sắp xếp nào đảm bảo **Worst-Case $O(n \\log n)$**, chỉ tốn **$O(1)$ bộ nhớ phụ**, và **KHÔNG ổn định (Unstable)**?",
    "choices": [
      "Insertion Sort",
      "Quick Sort",
      "Heap Sort",
      "Merge Sort"
    ],
    "correct": 2,
    "explanation": "Heap Sort đạt $O(n\\log n)$ mọi TH và In-place $O(1)$ (không ổn định). Merge Sort tốn $O(n)$ phụ; Quick Sort worst-case $O(n^2)$.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q11",
    "examSet": "mock_gemini_1",
    "topic": "sorting",
    "qtype": "mcq",
    "lo": "L.O.3.3",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "External Sorting khi file > RAM",
    "prompt": "Khi dữ liệu cần sắp xếp là file `50 GB` nằm trên đĩa nhưng RAM chỉ có `2 GB`, phương pháp nào phù hợp nhất?",
    "choices": [
      "QuickSort đệ quy trực tiếp toàn bộ trên mảng",
      "Counting Sort trực tiếp trong RAM",
      "Bubble Sort có cờ dừng sớm",
      "External Sorting (chia run vừa RAM rồi trộn $k$-way bằng Min-Heap)"
    ],
    "correct": 3,
    "explanation": "External Sorting tạo các run vừa RAM rồi dùng Min-Heap kích thước $k$ trộn trong $\\lceil \\log_k R \\rceil$ lượt quét đĩa.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q12",
    "examSet": "mock_gemini_1",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Interpolation Search trên mảng đều",
    "prompt": "Tìm khóa `26` trong mảng `[2, 6, 10, 14, 18, 22, 26, 30, 34, 38]` (index `0..9`) bằng **Interpolation Search** mất bao nhiêu lần dò `pos`?",
    "choices": [
      "3",
      "1",
      "4",
      "5"
    ],
    "correct": 1,
    "explanation": "Mảng đều nên $\\text{pos} = 0 + \\lfloor (26-2)\\cdot 9/(38-2)\\rfloor = 6$; `a[6] = 26` trúng ngay lần thứ **1**!\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q13",
    "examSet": "mock_gemini_1",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Self-Organizing List Move-to-Front",
    "prompt": "Danh sách tự tổ chức (**Self-Organizing List**) ban đầu là `[P, Q, R, S, T]` dùng chiến lược **Move-to-Front (MTF)**. Sau chuỗi tìm kiếm `S, Q, S`, danh sách trở thành:",
    "choices": [
      "[S, P, Q, R, T]",
      "[S, Q, P, R, T]",
      "[Q, S, P, R, T]",
      "[P, S, Q, R, T]"
    ],
    "correct": 1,
    "explanation": "Tìm `S` → `[S,P,Q,R,T]`; tìm `Q` → `[Q,S,P,R,T]`; tìm `S` → **`[S, Q, P, R, T]`**.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q14",
    "examSet": "mock_gemini_1",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Linear Probing quay vòng",
    "prompt": "Bảng băm `M = 7`, `h(k) = k mod 7`, **Linear Probing**. Chèn lần lượt `10, 17, 24, 3, 12`. Nội dung bảng từ khe `0..6` là:",
    "choices": [
      "[12, _, _, 10, 17, 24, 3]",
      "[_, _, _, 10, 3, 17, 24]",
      "[3, _, _, 10, 17, 24, 12]",
      "[_, _, _, 10, 17, 24, 12]"
    ],
    "correct": 0,
    "explanation": "`10→[3]`, `17→[4]`, `24→[5]`, `3→[6]`, `12` (5→6→0) → `[0]`. Bảng: `[12, _, _, 10, 17, 24, 3]`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q15",
    "examSet": "mock_gemini_1",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Double Hashing h1 và h2",
    "prompt": "Bảng băm `M = 7`, **Double Hashing** với `h₁(k) = k mod 7` và `h₂(k) = 5 - (k mod 5)`. Chèn lần lượt `10, 17, 24`. Khóa `24` nằm ở khe nào?",
    "choices": [
      "Khe 1",
      "Khe 6",
      "Khe 5",
      "Khe 4"
    ],
    "correct": 3,
    "explanation": "`10→[3]`; `17` đụng 3, h2=3 → `[6]`; `24` đụng 3, h2=1 → `[4]`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q16",
    "examSet": "mock_gemini_1",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Shift Folding trên M=100",
    "prompt": "Dùng hàm băm **Shift Folding** chia khóa `k = 246813` thành 3 đoạn 2 chữ số (`24 | 68 | 13`) trên bảng `M = 100`. Giá trị băm là:",
    "choices": [
      "13",
      "5",
      "23",
      "92"
    ],
    "correct": 1,
    "explanation": "Shift Folding cộng giữ nguyên chiều: `(24 + 68 + 13) % 100 = 105 % 100 =` **`5`**.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q17",
    "examSet": "mock_gemini_1",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.3",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Tombstone khi xóa Linear Probing",
    "prompt": "Trong bảng băm dùng **Open Addressing (Linear Probing)**, vì sao **KHÔNG** nên xóa 1 khóa bằng cách đặt thẳng ô đó về `EMPTY`?",
    "choices": [
      "Làm hệ số tải $\\alpha$ tăng vượt quá 1",
      "Vì Linear Probing không cho phép xóa bất kỳ khóa nào",
      "Làm chuỗi dò bị ngắt quãng khiến không tìm thấy các khóa từng va chạm đẩy về sau",
      "Làm bảng băm tự đổi kích thước về 0"
    ],
    "correct": 2,
    "explanation": "Tìm kiếm dừng ngay khi gặp `EMPTY` ⇒ phải dùng **Tombstone (`DELETED`)** để tiếp tục dò qua ô đã xóa.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q18",
    "examSet": "mock_gemini_1",
    "topic": "bst",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "BST PostOrder sau khi chèn",
    "prompt": "Chèn lần lượt `40, 20, 60, 10, 30, 50, 70, 25` vào BST rỗng. Thứ tự duyệt **PostOrder (LRN)** của cây là:",
    "choices": [
      "25, 10, 30, 20, 50, 70, 60, 40",
      "10, 20, 25, 30, 40, 50, 60, 70",
      "10, 25, 30, 20, 50, 70, 60, 40",
      "40, 20, 10, 30, 25, 60, 50, 70"
    ],
    "correct": 2,
    "explanation": "Trái gốc `20` → `10, 25, 30, 20`. Phải gốc `60` → `50, 70, 60`. Gốc `40`. ⇒ `10, 25, 30, 20, 50, 70, 60, 40`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q19",
    "examSet": "mock_gemini_1",
    "topic": "bst",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Khôi phục cây từ PreOrder + InOrder",
    "prompt": "Cho **PreOrder = `A B D E C F`** và **InOrder = `D B E A C F`**. Thứ tự **PostOrder** của cây nhị phân này là:",
    "choices": [
      "`E D B F C A`",
      "`B D E C F A`",
      "`D E B C F A`",
      "`D E B F C A`"
    ],
    "correct": 3,
    "explanation": "Gốc `A`. Trái `DBE` → Post `DEB`. Phải `CF` (gốc `C`, phải `F`) → Post `FC`. ⇒ **`D E B F C A`**.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q20",
    "examSet": "mock_gemini_1",
    "topic": "bst",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Đọc Infix từ Expression Tree",
    "prompt": "Trên một **Expression Tree** đọc theo **PreOrder** là `* + a b - c d`, biểu thức **Infix đầy đủ ngoặc** tương ứng là:",
    "choices": [
      "`((a + b) * c) - d`",
      "`(a + (b * (c - d)))`",
      "`((a + b) * (c - d))`",
      "`(a + b) * c - d`"
    ],
    "correct": 2,
    "explanation": "Gốc `*`, trái `+(a, b)`, phải `-(c, d)`. Duyệt `LNR` kèm ngoặc ⇒ `((a + b) * (c - d))`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q21",
    "examSet": "mock_gemini_1",
    "topic": "bst",
    "qtype": "mcq",
    "lo": "L.O.2.3",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Duyệt PostOrder để hủy cây",
    "prompt": "Cách giải phóng bộ nhớ (hủy) toàn bộ cây nhị phân bằng đệ quy nào **an toàn**, không gây lỗi Use-After-Free?",
    "choices": [
      "Không cần `delete` khi dùng `new Node` trong C++",
      "PostOrder (xóa `left`, xóa `right`, rồi mới `delete node`)",
      "PreOrder (`delete node` trước rồi mới gọi xóa con)",
      "InOrder (xóa `left`, `delete node`, rồi gọi xóa `right`)"
    ],
    "correct": 1,
    "explanation": "Phải hủy 2 con trước khi `delete node` để không đọc vào vùng nhớ đã giải phóng.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q22",
    "examSet": "mock_gemini_1",
    "topic": "avl-splay",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Số nút tối thiểu cây AVL cao 5",
    "prompt": "Quy ước gốc `H = 1`. Số nút **tối thiểu** của một cây AVL có chiều cao **`H = 5`** là:",
    "choices": [
      "20",
      "12",
      "15",
      "7"
    ],
    "correct": 1,
    "explanation": "$N(1)=1, N(2)=2, N(3)=4, N(4)=7, N(5)=7+4+1=$ **`12`**.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q23",
    "examSet": "mock_gemini_1",
    "topic": "avl-splay",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Trace AVL 50,30,20,40,10",
    "prompt": "Chèn lần lượt `50, 30, 20, 40, 10` vào cây **AVL** rỗng. Sau khi cân bằng xong, **gốc (root)** và phép xoay đã dùng là:",
    "choices": [
      "Gốc `50` (không cần xoay)",
      "Gốc `40` (xoay đơn RR)",
      "Gốc `20` (xoay kép LR)",
      "Gốc `30` (chỉ dùng xoay đơn LL)"
    ],
    "correct": 3,
    "explanation": "Chèn `50,30,20` → lệch LL tại `50` → xoay phải gốc `30(20,50)`. Chèn `40, 10` vẫn cân bằng. Xoay: `LL(50)`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q24",
    "examSet": "mock_gemini_1",
    "topic": "avl-splay",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Nhận diện xoay kép LR",
    "prompt": "Chèn `30, 10, 20` vào **AVL rỗng** thì trường hợp mất cân bằng và phép xoay cần dùng là:",
    "choices": [
      "Lệch **RL**: xoay phải con phải, rồi xoay trái gốc",
      "Lệch **LL**: xoay phải gốc (`30`) → gốc mới `10`",
      "Lệch **LR**: xoay trái con trái (`10`), rồi xoay phải gốc (`30`) → gốc mới `20`",
      "Lệch **RR**: xoay trái gốc"
    ],
    "correct": 2,
    "explanation": "`20` nằm ở nhánh phải của con trái (`10`) ⇒ dáng `<` (LR). Xoay kép LR đưa `20` lên làm gốc!\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q25",
    "examSet": "mock_gemini_1",
    "topic": "avl-splay",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "So sánh Splay Tree vs AVL Tree",
    "prompt": "Điểm khác biệt cốt lõi nhất giữa **Splay Tree** và **AVL Tree** là gì?",
    "choices": [
      "Splay luôn đảm bảo chiều cao chặt $< 1.44\\log_2(n+2)$ sau mọi phép chèn",
      "Splay chỉ dùng cho mảng tĩnh không thể chèn/xóa",
      "Splay không lưu chiều cao/BF; mỗi khi truy cập sẽ đưa nút đó lên gốc (đạt $O(\\log n)$ khấu hao)",
      "Splay không phải là Binary Search Tree"
    ],
    "correct": 2,
    "explanation": "Splay Tree tự điều chỉnh theo nguyên lý 80/20, đạt amortized $O(\\log n)$.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q26",
    "examSet": "mock_gemini_1",
    "topic": "btree",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Bậc m=5 số khóa min/max",
    "prompt": "Một **B-Tree bậc `m = 5`** (mỗi nút có tối đa 5 con). Số khóa **tối thiểu** và **tối đa** trong một nút nội bộ **khác gốc** lần lượt là:",
    "choices": [
      "`3` và `5`",
      "`2` và `4`",
      "`2` và `5`",
      "`1` và `4`"
    ],
    "correct": 1,
    "explanation": "Min $= \\lceil 5/2 \\rceil - 1 = 2$; Max $= 5 - 1 = 4$.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q27",
    "examSet": "mock_gemini_1",
    "topic": "btree",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Tách nút B-Tree bậc 3",
    "prompt": "Trong **B-Tree bậc `m = 3`** (cây 2-3, tối đa 2 khóa/nút), chèn khóa thứ 3 làm nút đầy 3 khóa tạm `[10, 20, 30]`. Khi **Split**, khóa nào được đẩy lên nút cha?",
    "choices": [
      "`10` (khóa nhỏ nhất)",
      "Đẩy cả `10` và `20` lên cha",
      "`30` (khóa lớn nhất)",
      "`20` (khóa ở giữa)"
    ],
    "correct": 3,
    "explanation": "Split B-Tree luôn đẩy khóa trung vị (`20`) lên cha, tách `[10]` và `[30]`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q28",
    "examSet": "mock_gemini_1",
    "topic": "heap",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Floyd Build Max-Heap",
    "prompt": "Xây dựng **Max-Heap** (0-indexed) từ mảng `[10, 20, 15, 30, 40, 5, 25]` bằng thuật toán **Floyd (bottom-up siftDown)**. Mảng Max-Heap kết quả là:",
    "choices": [
      "[40, 30, 25, 10, 20, 5, 15]",
      "[40, 30, 25, 20, 10, 5, 15]",
      "[40, 20, 25, 30, 10, 5, 15]",
      "[40, 30, 15, 20, 10, 5, 25]"
    ],
    "correct": 0,
    "explanation": "i=2 (`15↔25`), i=1 (`20↔40`), i=0 (`10↔40`, `10↔30`) → `[40, 30, 25, 10, 20, 5, 15]` (4 swap).\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q29",
    "examSet": "mock_gemini_1",
    "topic": "heap",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "deleteMax trên Max-Heap",
    "prompt": "Tiếp nối Max-Heap `[40, 30, 25, 10, 20, 5, 15]` ở trên, sau khi thực hiện đúng **1 lần `pop/deleteMax`**, mảng mới là:",
    "choices": [
      "[25, 30, 15, 10, 20, 5]",
      "[30, 20, 25, 10, 15, 5]",
      "[30, 25, 20, 10, 5, 15]",
      "[30, 20, 25, 15, 10, 5]"
    ],
    "correct": 1,
    "explanation": "Thay gốc `40` bằng `15` rồi siftDown: `15↔30`, `15↔20` → `[30, 20, 25, 10, 15, 5]`.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q30",
    "examSet": "mock_gemini_1",
    "topic": "heap",
    "qtype": "mcq",
    "lo": "L.O.1.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Độ phức tạp BuildHeap Floyd vs Insert",
    "prompt": "Độ phức tạp thời gian của thao tác **Build-Heap theo Floyd (bottom-up)** so với chèn lần lượt `n` phần tử (top-down siftUp) lần lượt là:",
    "choices": [
      "$O(n \\log n)$ và $O(n)$",
      "$O(n)$ và $O(n)$",
      "$O(n)$ và $O(n \\log n)$",
      "$O(\\log n)$ và $O(n \\log n)$"
    ],
    "correct": 2,
    "explanation": "Floyd bottom-up đạt $O(n)$; chèn từng phần tử từ rỗng tốn worst-case $O(n \\log n)$.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q31",
    "examSet": "mock_gemini_1",
    "topic": "heap",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Công thức chỉ số Heap 0-indexed",
    "prompt": "Trên **Binary Heap lưu mảng 0-indexed**, một nút nằm ở chỉ số `i = 9`. Chỉ số **nút cha** và **con phải** của nó lần lượt là:",
    "choices": [
      "`4` và `20`",
      "`4` và `19`",
      "`5` và `20`",
      "`3` và `18`"
    ],
    "correct": 0,
    "explanation": "Cha $= \\lfloor (9-1)/2 \\rfloor = 4$; Con phải $= 2(9)+2 = 20$.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q32",
    "examSet": "mock_gemini_1",
    "topic": "graph",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Cạnh tối đa và Spanning Tree",
    "prompt": "Một đồ thị **vô hướng đơn** (không khuyên, không cạnh song song) có `|V| = 10` đỉnh. Số cạnh tối đa và số cạnh của bất kỳ **Cây khung (Spanning Tree)** nào trên đồ thị liên thông đó lần lượt là:",
    "choices": [
      "`100` và `10`",
      "`45` và `10`",
      "`90` và `9`",
      "`45` và `9`"
    ],
    "correct": 3,
    "explanation": "Cạnh tối đa $= 10\\cdot 9 / 2 = 45$; Spanning Tree luôn có `|V| - 1 = 9` cạnh.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q33",
    "examSet": "mock_gemini_1",
    "topic": "graph",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Trace Dijkstra 5 đỉnh",
    "prompt": "Cho đồ thị có hướng trọng số dương: `A→B (4)`, `A→C (1)`, `C→B (2)`, `B→D (1)`, `C→D (5)`, `D→E (3)`. Chạy **Dijkstra** từ `A`, khoảng cách ngắn nhất **`dist[B]`**, **`dist[D]`**, **`dist[E]`** lần lượt là:",
    "choices": [
      "3, 6, 9",
      "3, 4, 7",
      "4, 6, 9",
      "4, 5, 8"
    ],
    "correct": 1,
    "explanation": "`A→C(1)→B(3)→D(4)→E(7)` ⇒ **`3, 4, 7`**.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q34",
    "examSet": "mock_gemini_1",
    "topic": "graph",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Nhận diện chu trình bằng Kahn Topo",
    "prompt": "Thuật toán **Kahn (BFS theo `in-degree`)** sắp xếp Tô-pô một đồ thị có hướng `|V| = 6` đỉnh nhưng kết thúc sớm khi hàng đợi rỗng và chỉ in ra được **`4` đỉnh**. Kết luận nào **CHẮC CHẮN** đúng?",
    "choices": [
      "Đồ thị bị mất liên thông nên thiếu 2 đỉnh",
      "Đồ thị luôn là đồ thị vô hướng",
      "Đồ thị có chứa **ít nhất 1 chu trình có hướng** (không phải DAG)",
      "Bắt buộc đổi sang dùng Stack (DFS) sẽ hết chu trình"
    ],
    "correct": 2,
    "explanation": "Queue rỗng sớm nghĩa là các đỉnh còn lại đều còn `in-degree >= 1` ⇒ chắc chắn tồn tại chu trình!\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m1-q35",
    "examSet": "mock_gemini_1",
    "topic": "graph",
    "qtype": "mcq",
    "lo": "L.O.3.3",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #1 (không phải đề thi thật HCMUT)",
    "title": "Dijkstra với cạnh âm",
    "prompt": "Trong các thuật toán đường đi ngắn nhất sau, thuật toán nào **KHÔNG** đảm bảo kết quả đúng nếu đồ thị có cạnh trọng số **âm**?",
    "choices": [
      "Dijkstra",
      "Bellman-Ford",
      "Floyd-Warshall (không có chu trình âm)",
      "Bellman-Ford khi cần phát hiện chu trình âm"
    ],
    "correct": 0,
    "explanation": "Dijkstra chốt sớm khoảng cách nên sai khi gặp cạnh âm đi sau.\n\n*(Đề thi thử HK261 #1 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q01",
    "examSet": "mock_gemini_2",
    "topic": "complexity",
    "qtype": "mcq",
    "lo": "L.O.1.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Đếm vòng lặp phụ thuộc i..n",
    "prompt": "Đoạn mã sau thực hiện câu lệnh `cnt++` chính xác **bao nhiêu lần** với `n = 10`?\n```cpp\nint cnt = 0;\nfor (int i = 1; i <= n; i++)\n  for (int j = i; j <= n; j++)\n    cnt++;\n```",
    "choices": [
      "55",
      "50",
      "45",
      "100"
    ],
    "correct": 0,
    "explanation": "$10 + 9 + \\dots + 1 = 10\\cdot 11 / 2 =$ **`55`**.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q02",
    "examSet": "mock_gemini_2",
    "topic": "complexity",
    "qtype": "mcq",
    "lo": "L.O.1.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Ước lượng thực nghiệm p = log_k(m)",
    "prompt": "Nếu thời gian chạy thực nghiệm $T(N) = c \\cdot N^p$: khi $N$ tăng **$4$ lần** thì thời gian $T$ tăng **$8$ lần**. Số mũ **$p$** xấp xỉ:",
    "choices": [
      "`1.5` ($3/2$)",
      "`0.5`",
      "`3.0`",
      "`2.0`"
    ],
    "correct": 0,
    "explanation": "$p = \\log_4 8 = 3/2 = 1.5$.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q03",
    "examSet": "mock_gemini_2",
    "topic": "complexity",
    "qtype": "mcq",
    "lo": "L.O.1.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Bẫy khái niệm NP và C++ template",
    "prompt": "Phát biểu nào sau đây **SAI** về độ phức tạp và lớp bài toán `P / NP`?",
    "choices": [
      "Trong C++, `template<typename T>` kết hợp `throw` giúp viết ADT dùng lại an toàn cho nhiều kiểu dữ liệu",
      "Với mọi bài toán thuộc `P`, ta cũng kiểm chứng được lời giải trong thời gian đa thức",
      "`SAT` và `3-SAT` là các bài toán `NP-Complete` kinh điển",
      "Một bài toán thuộc `NP` đồng nghĩa chắc chắn không tồn tại thuật toán thời gian đa thức nào giải được nó"
    ],
    "correct": 3,
    "explanation": "`NP` là kiểm chứng đa thức, không phải 'không giải được đa thức' ($P \\subseteq NP$).\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q04",
    "examSet": "mock_gemini_2",
    "topic": "linear",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Trace Circular Queue quay vòng",
    "prompt": "Hàng đợi vòng `A[0..4]` (mảng 5 ô) ban đầu chứa `7, 8, 9` tại `front = 2, rear = 4` (`[_, _, 7, 8, 9]`). Thực hiện lần lượt: `enqueue(1)`, `dequeue()`, `enqueue(2)`. Giá trị `(front, rear)` và mảng `A[0..4]` lúc này là:",
    "choices": [
      "`(3, 0)` và `[1, _, _, 8, 9]`",
      "`(2, 1)` và `[1, 2, 7, 8, 9]`",
      "`(3, 1)` và `[1, 2, _, 8, 9]`",
      "`(4, 1)` và `[1, 2, _, _, 9]`"
    ],
    "correct": 2,
    "explanation": "`enq(1)`→r=0; `deq()`→f=3; `enq(2)`→r=1. Mảng: `[1, 2, _, 8, 9]`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q05",
    "examSet": "mock_gemini_2",
    "topic": "linear",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Infix có ^ liên kết phải",
    "prompt": "Biết toán tử lũy thừa `^` **liên kết phải (right-associative)**, ưu tiên `^ > * > +`. Hậu tố (Postfix) của **`x + y * z ^ p ^ q`** là:",
    "choices": [
      "`x y z * p q ^ ^ +`",
      "`x y z p q ^ ^ * +`",
      "`x y z p ^ q ^ * +`",
      "`x y + z * p q ^ ^`"
    ],
    "correct": 1,
    "explanation": "`z ^ (p ^ q)` → `z p q ^ ^`, sau đó `* y` rồi `+ x` ⇒ `x y z p q ^ ^ * +`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q06",
    "examSet": "mock_gemini_2",
    "topic": "linear",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Đánh giá Prefix từ phải sang trái",
    "prompt": "Tính giá trị biểu thức **Tiền tố (Prefix)** **`- * + 2 3 4 / 10 2`** (đọc từ phải sang trái):",
    "choices": [
      "18",
      "10",
      "15",
      "25"
    ],
    "correct": 2,
    "explanation": "Từ phải → trái: `10/2 = 5`; `2+3 = 5`; `5*4 = 20`; `20-5 = 15`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q07",
    "examSet": "mock_gemini_2",
    "topic": "linear",
    "qtype": "mcq",
    "lo": "L.O.2.3",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Thứ tự bẻ con trỏ chèn DLL",
    "prompt": "Trong **Doubly Linked List**, cho con trỏ `p` trỏ vào 1 nút ở giữa (không phải `head`/`tail`). Thứ tự nào **ĐÚNG** để chèn nút mới `q` vào **NGAY TRƯỚC `p`** mà không làm mất liên kết?",
    "choices": [
      "`p->prev->next = q; p->prev = q; q->prev = p->prev; q->next = p;`",
      "`q->prev = p->prev; p->prev = q; p->prev->next = q; q->next = p;`",
      "`p->prev = q; q->next = p; q->prev = p->prev; p->prev->next = q;`",
      "`q->next = p; q->prev = p->prev; p->prev->next = q; p->prev = q;`"
    ],
    "correct": 3,
    "explanation": "Nối 2 dây của nút mới `q` trước rồi mới bẻ `p->prev->next` và `p->prev`!\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q08",
    "examSet": "mock_gemini_2",
    "topic": "sorting",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Shell Sort gap=4",
    "prompt": "Cho mảng `[80, 35, 19, 64, 12, 47, 55, 23, 9]`. Kết quả sau 1 lượt **Shell Sort `gap = 4`** là:",
    "choices": [
      "[9, 35, 19, 23, 12, 47, 55, 64, 80]",
      "[9, 23, 19, 47, 12, 35, 55, 64, 80]",
      "[12, 35, 19, 23, 9, 47, 55, 64, 80]",
      "[9, 23, 19, 47, 80, 35, 55, 64, 12]"
    ],
    "correct": 0,
    "explanation": "`{80,12,9}→{9,12,80}`, `{35,47}`, `{19,55}`, `{64,23}→{23,64}` ⇒ `[9, 35, 19, 23, 12, 47, 55, 64, 80]`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q09",
    "examSet": "mock_gemini_2",
    "topic": "sorting",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Tìm ứng viên Pivot sau Partition",
    "prompt": "Cho mảng sau 1 bước Partition của QuickSort: **`[3, 1, 4, 5, 9, 6, 8]`**. Phần tử nào sau đây **CÓ THỂ** là `pivot` vừa được đặt cố định sau bước Partition?",
    "choices": [
      "`5` (chỉ số 3)",
      "`6` (chỉ số 5)",
      "`1` (chỉ số 1)",
      "`9` (chỉ số 4)"
    ],
    "correct": 0,
    "explanation": "Tại `a[3]=5`: trái `{3,1,4} ≤ 5` và phải `{9,6,8} ≥ 5`. (`1`, `9`, `6` đều vi phạm!)\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q10",
    "examSet": "mock_gemini_2",
    "topic": "sorting",
    "qtype": "mcq",
    "lo": "L.O.3.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Bẫy <= vs < trong Merge Sort",
    "prompt": "Trong hàm `merge(L, R)` của **Merge Sort**, nếu ta viết nhầm `if (L[i] < R[j])` thay vì `if (L[i] <= R[j])`, thuật toán sẽ bị ảnh hưởng gì?",
    "choices": [
      "Tăng bộ nhớ phụ lên $O(n^2)$",
      "Sai thứ tự tăng dần của mảng kết quả",
      "Mất tính **ổn định (Stable)** khi `L[i] == R[j]`",
      "Độ phức tạp thời gian xấu nhất tăng lên $O(n^2)$"
    ],
    "correct": 2,
    "explanation": "Dùng `<` lấy `R[j]` trước `L[i]` khi bằng khóa ⇒ đảo thứ tự tương đối, mất tính ổn định!\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q11",
    "examSet": "mock_gemini_2",
    "topic": "sorting",
    "qtype": "mcq",
    "lo": "L.O.1.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Bẫy Best-Case Heap Sort vs Insertion",
    "prompt": "Độ phức tạp **Best-Case** của **Heap Sort** và **Insertion Sort** (mảng đã tăng dần sẵn) lần lượt là:",
    "choices": [
      "$O(n \\log n)$ và $O(n \\log n)$",
      "$O(n)$ và $O(n^2)$",
      "$O(n \\log n)$ và $O(n)$",
      "$O(n)$ và $O(n)$"
    ],
    "correct": 2,
    "explanation": "Heap Sort luôn $O(n\\log n)$ kể cả mảng đã tăng sẵn; Insertion Sort đạt $O(n)$.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q12",
    "examSet": "mock_gemini_2",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Self-Organizing List Transpose",
    "prompt": "Danh sách tự tổ chức **`[A, B, C, D, E]`** áp dụng **Transpose** (đổi chỗ phần tử tìm thấy với phần tử **liền trước**). Sau chuỗi tìm **`E, C, E`**, danh sách là:",
    "choices": [
      "[E, C, A, B, D]",
      "[A, C, E, B, D]",
      "[C, A, B, E, D]",
      "[A, B, E, C, D]"
    ],
    "correct": 1,
    "explanation": "Tìm `E` → `[A,B,C,E,D]`; tìm `C` → `[A,C,B,E,D]`; tìm `E` → **`[A, C, E, B, D]`**!\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q13",
    "examSet": "mock_gemini_2",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Quadratic Probing (h + i^2) mod 11",
    "prompt": "Bảng băm `M = 11`, `h(k) = k mod 11`, **Quadratic Probing** `h_p(k, i) = (h(k) + i²) mod 11`. Chèn `12, 23, 34, 45`. Vị trí của khóa **`45`** là:",
    "choices": [
      "Khe 0",
      "Khe 10",
      "Khe 2",
      "Khe 5"
    ],
    "correct": 1,
    "explanation": "Cả 4 khóa `h=1`: `12→[1]`, `23→[2]`, `34→[5]`, `45→(1+9)%11=` **`[10]`**.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q14",
    "examSet": "mock_gemini_2",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Boundary Folding k=246813",
    "prompt": "Dùng hàm băm **Boundary Folding** (chia đoạn 2 chữ số và đảo ngược đoạn giữa) cho khóa **`k = 246813`** (`24 | 68 | 13` → `24 | 86 | 13`) trên bảng `M = 100`. Kết quả là:",
    "choices": [
      "86",
      "13",
      "23",
      "5"
    ],
    "correct": 2,
    "explanation": "`(24 + 86 + 13) % 100 = 123 % 100 =` **`23`**.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q15",
    "examSet": "mock_gemini_2",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Mid-Square cho k=72",
    "prompt": "Cho bảng băm **`M = 100`** dùng phương pháp **Mid-Square** (lấy 2 chữ số ở giữa của $k^2$ dạng 4 chữ số). Với **`k = 72`**, giá trị băm `h(72)` là:",
    "choices": [
      "84",
      "51",
      "27",
      "18"
    ],
    "correct": 3,
    "explanation": "$72^2 = 5\\mathbf{18}4$ → **`18`**.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q16",
    "examSet": "mock_gemini_2",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.1.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Độ phức tạp Jump vs Exponential Search",
    "prompt": "Tìm kiếm bằng **Jump Search** (bước nhảy $\\sqrt{n}$) và **Exponential Search** (nhảy $1, 2, 4, 8...$ rồi Binary Search) trên mảng đã sắp xếp có độ phức tạp xấu nhất lần lượt là:",
    "choices": [
      "$O(\\sqrt{n})$ và $O(n)$",
      "$O(\\log n)$ và $O(\\sqrt{n})$",
      "$O(\\sqrt{n})$ và $O(\\log n)$",
      "$O(\\log \\log n)$ và $O(\\log n)$"
    ],
    "correct": 2,
    "explanation": "Jump Search là $O(\\sqrt{n})$; Exponential Search là $O(\\log i) \\le O(\\log n)$.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q17",
    "examSet": "mock_gemini_2",
    "topic": "hashing",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Phân biệt Secondary Clustering",
    "prompt": "Hiện tượng **Secondary Clustering (Gom cụm thứ cấp)** xuất hiện đặc trưng ở phương pháp xử lý đụng độ nào?",
    "choices": [
      "Separate Chaining",
      "Direct-Address Table",
      "Quadratic Probing (các khóa cùng `h(k)` dò theo hệt một chuỗi bước)",
      "Double Hashing"
    ],
    "correct": 2,
    "explanation": "Quadratic Probing vẫn gây Secondary Clustering khi nhiều khóa trùng `h(k)`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q18",
    "examSet": "mock_gemini_2",
    "topic": "bst",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Tìm tổng nút lá BST từ PostOrder",
    "prompt": "Cho **BST** có dãy **PostOrder = `15, 30, 40, 35, 25, 65, 85, 75, 50`**. Tổng giá trị các **nút lá** của BST này là:",
    "choices": [
      "185",
      "225",
      "190",
      "235"
    ],
    "correct": 3,
    "explanation": "Các lá: `15, 30, 40, 65, 85` ⇒ tổng = **`235`**!\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q19",
    "examSet": "mock_gemini_2",
    "topic": "bst",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Bẫy kiểm tra isBST cục bộ",
    "prompt": "Để kiểm tra một cây nhị phân có phải **BST hợp lệ** hay không, vì sao chỉ kiểm tra `node->left->val < node->val && node->val < node->right->val` tại từng nút là **CHƯA ĐỦ**?",
    "choices": [
      "Vì có thể tồn tại nút nằm sâu ở cây con trái lại **lớn hơn tổ tiên** phía trên (cần truyền khoảng `(min, max)`)",
      "Vì phép so sánh `<` chạy tốn $O(n^2)$",
      "Vì nó bỏ qua các nút lá",
      "Vì điều kiện BST không yêu cầu so sánh nút gốc"
    ],
    "correct": 0,
    "explanation": "Cần truyền cặp cận `(min, max)` hoặc kiểm tra dãy `InOrder` tăng dần.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q20",
    "examSet": "mock_gemini_2",
    "topic": "bst",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Dựng Expression Tree từ Postfix",
    "prompt": "Một **Expression Tree** được dựng từ hậu tố **`a b c * + d -`**. Theo quy ước chuẩn, cây con nào là **con TRÁI** và **con PHẢI** của nút gốc `-`?",
    "choices": [
      "Trái: `+(a, *(b, c))` · Phải: `d`",
      "Gốc không phải `-` mà là `+`",
      "Trái: `d` · Phải: `+(a, *(b, c))`",
      "Trái: `*(a, b)` · Phải: `+(c, d)`"
    ],
    "correct": 0,
    "explanation": "Gặp `-` ở cuối Postfix: pop **phải trước là `d`**, pop **trái sau là `+(a, *(b, c))`**.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q21",
    "examSet": "mock_gemini_2",
    "topic": "bst",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Quy ước xóa nút 2 con BST HCMUT",
    "prompt": "Theo **quy ước HCMUT**, khi xóa một nút có **2 con** trên BST, ta thay khóa của nó bằng khóa nào?",
    "choices": [
      "Lớn nhất cây con trái (In-order Predecessor)",
      "Lớn nhất cây con phải",
      "Nhỏ nhất cây con trái",
      "Nút bất kỳ ở mức sâu nhất"
    ],
    "correct": 0,
    "explanation": "Quy ước HCMUT chọn **Max-Left Predecessor** (1 bước trái → hết phải).\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q22",
    "examSet": "mock_gemini_2",
    "topic": "avl-splay",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Trace AVL 10,30,20,40,50,45",
    "prompt": "Chèn lần lượt `10, 30, 20, 40, 50, 45` vào cây **AVL** rỗng. **Duyệt PreOrder (NLR)** của cây sau khi cân bằng xong là:",
    "choices": [
      "40, 20, 10, 30, 45, 50",
      "20, 10, 40, 30, 45, 50",
      "30, 20, 10, 45, 40, 50",
      "40, 20, 10, 30, 50, 45"
    ],
    "correct": 3,
    "explanation": "Các phép xoay: `RL(10) → RR(30) → RR(20)`. PreOrder cuối: **`40, 20, 10, 30, 50, 45`**!\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q23",
    "examSet": "mock_gemini_2",
    "topic": "avl-splay",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Hiệu ứng Cascade khi xóa AVL",
    "prompt": "Khác với phép **Chèn AVL** (luôn dừng cân bằng sau tối đa **1 lần xoay đơn hoặc xoay kép**), phép **Xóa nút trên AVL** có thể:",
    "choices": [
      "Phải dựng lại cả cây từ đầu tốn $O(n^2)$",
      "Luôn chỉ cần tối đa 1 phép xoay đơn LL",
      "Gây hiệu ứng dây chuyền (**cascade**) buộc xoay tới $O(\\log n)$ lần ngược lên tới gốc",
      "Không bao giờ làm mất cân bằng cây"
    ],
    "correct": 2,
    "explanation": "Xóa làm giảm chiều cao nhánh có thể lan ngược lên tận gốc (tối đa $O(\\log n)$ phép xoay).\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q24",
    "examSet": "mock_gemini_2",
    "topic": "avl-splay",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Zig-Zig trong Splay Tree",
    "prompt": "Trong **Splay Tree**, khi nút `x` cần splay là **con trái của `p`** và `p` là **con trái của ông `g`** (cấu hình **Zig-Zig**), thứ tự xoay đúng để giữ chi phí khấu hao $O(\\log n)$ là:",
    "choices": [
      "Xoay phải `p` trước, sau đó xoay phải `g`",
      "Xoay phải **`g`** trước, sau đó xoay phải **`p`**",
      "Xoay trái `p` rồi xoay phải `g`",
      "Chỉ xoay trái `g` một lần"
    ],
    "correct": 1,
    "explanation": "Zig-Zig bắt buộc xoay cặp `p–g` (xoay phải `g`) TRƯỚC rồi mới xoay `x–p`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q25",
    "examSet": "mock_gemini_2",
    "topic": "avl-splay",
    "qtype": "mcq",
    "lo": "L.O.1.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "AVL vs Red-Black Tree",
    "prompt": "So sánh **AVL Tree** và **Red-Black Tree** khi xây dựng cấu trúc dữ liệu tổng quát (như `std::map`):",
    "choices": [
      "Red-Black luôn cân bằng hơn AVL về chiều cao",
      "AVL có chiều cao chặt hơn (tìm nhanh hơn chút); Red-Black ít phải xoay hơn khi chèn/xóa liên tục",
      "AVL không hỗ trợ xóa nút",
      "Red-Black không đảm bảo $O(\\log n)$ worst-case"
    ],
    "correct": 1,
    "explanation": "AVL tối ưu đọc nhiều; Red-Black tối ưu chèn/xóa nhiều (≤2 xoay chèn, ≤3 xoay xóa).\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q26",
    "examSet": "mock_gemini_2",
    "topic": "btree",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Entries tối đa B-Tree m=4, h=4",
    "prompt": "Một **B-Tree bậc `m = 4`** có chiều cao **`h = 4`** (gốc ở `h = 1`). Số khóa (**entries**) **tối đa** cây có thể lưu giữ là:",
    "choices": [
      "256",
      "127",
      "63",
      "255"
    ],
    "correct": 3,
    "explanation": "$E_{\\max} = m^h - 1 = 4^4 - 1 =$ **`255`**.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q27",
    "examSet": "mock_gemini_2",
    "topic": "btree",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Xử lý Underflow khi xóa B-Tree",
    "prompt": "Khi xóa 1 khóa trên **B-Tree** khiến nút lá bị thiếu khóa (**Underflow**), thứ tự xử lý chuẩn là:",
    "choices": [
      "Để nguyên nút rỗng không làm gì",
      "Ưu tiên **mượn (Borrow/Rotate)** từ nút anh em liền kề còn dư khóa; nếu cả 2 đều tối thiểu thì **gộp (Merge)** với 1 khóa ngăn cách từ cha",
      "Luôn xóa luôn cả nút cha",
      "Luôn tách đôi nút lá làm 2"
    ],
    "correct": 1,
    "explanation": "Ưu tiên Borrow không đổi chiều cao; chỉ Merge khi anh em cũng ở mức tối thiểu.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q28",
    "examSet": "mock_gemini_2",
    "topic": "heap",
    "qtype": "mcq",
    "lo": "L.O.2.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Floyd Max-Heap CLRS 10 phần tử",
    "prompt": "Xây **Max-Heap** (bottom-up Floyd) từ mảng `[4, 1, 3, 2, 16, 9, 10, 14, 8, 7]`. Mảng kết quả là:",
    "choices": [
      "[16, 10, 14, 8, 7, 9, 3, 2, 4, 1]",
      "[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]",
      "[16, 14, 10, 9, 8, 7, 4, 3, 2, 1]",
      "[16, 14, 10, 8, 7, 3, 9, 2, 4, 1]"
    ],
    "correct": 1,
    "explanation": "Kết quả chuẩn Floyd CLRS: **`[16, 14, 10, 8, 7, 9, 3, 2, 4, 1]`**!\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q29",
    "examSet": "mock_gemini_2",
    "topic": "heap",
    "qtype": "mcq",
    "lo": "L.O.3.3",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Top-k phần tử lớn nhất bằng Min-Heap",
    "prompt": "Cho mảng **`n = 1,000,000`** phần tử chưa sắp xếp. Cần tìm đúng **`k = 10` phần tử lớn nhất**. Cấu trúc/cách nào nhanh nhất theo Big-O?",
    "choices": [
      "Dùng Merge Sort cả mảng rồi lấy 10 cuối ($O(n \\log n)$)",
      "Duy trì **Min-Heap kích thước `k = 10`** ($O(n \\log k)$)",
      "Dùng Bubble Sort cả mảng ($O(n^2)$)",
      "Dùng Max-Heap rồi chèn cả 1 triệu phần tử và gọi `pop` 1 triệu lần"
    ],
    "correct": 1,
    "explanation": "Duy trì **Min-Heap kích thước `k = 10`** đạt $O(n \\log k) \\ll O(n \\log n)$.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q30",
    "examSet": "mock_gemini_2",
    "topic": "heap",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Vị trí phần tử nhỏ nhất Max-Heap",
    "prompt": "Trên **Max-Heap** (không phải BST!), phần tử **nhỏ nhất** chắc chắn nằm ở đâu?",
    "choices": [
      "Tại một trong các **nút lá** (nửa sau mảng `⌊n/2⌋ .. n-1`)",
      "Luôn tại con trái của gốc `a[1]`",
      "Luôn tại con phải của gốc `a[2]`",
      "Luôn tại vị trí cuối cùng của mảng `a[n-1]`"
    ],
    "correct": 0,
    "explanation": "Nút nhỏ nhất trên Max-Heap luôn là một nút lá bất kỳ (không nhất thiết cuối mảng).\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q31",
    "examSet": "mock_gemini_2",
    "topic": "heap",
    "qtype": "mcq",
    "lo": "L.O.2.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Điều kiện biểu diễn mảng Heap",
    "prompt": "Một cây nhị phân có `12` nút muốn biểu diễn gọn bằng **mảng Heap 0-indexed** không bị trống khe giữa thì bắt buộc là loại cây gì?",
    "choices": [
      "Cây nhị phân tìm kiếm (BST)",
      "Cây suy biến nghiêng phải",
      "Cây AVL bất kỳ",
      "Cây nhị phân hoàn chỉnh (**Complete Binary Tree**)"
    ],
    "correct": 3,
    "explanation": "Complete Binary Tree ánh xạ 1-1 khít vào mảng `a[0..n-1]`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q32",
    "examSet": "mock_gemini_2",
    "topic": "graph",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Dijkstra chọn đường nhiều cạnh nhưng ngắn hơn",
    "prompt": "Cho đồ thị có hướng: `S→A (6)`, `S→B (2)`, `B→A (3)`, `A→C (1)`, `B→C (7)`, `C→D (2)`. Chạy **Dijkstra** từ `S`, đường đi ngắn nhất từ `S` đến `D` có tổng độ dài là:",
    "choices": [
      "9 (`S→A→C→D`)",
      "11 (`S→B→C→D`)",
      "8 (`S→B→A→C→D`)",
      "10 (`S→B→A→D`)"
    ],
    "correct": 2,
    "explanation": "`S→B(2)→A(5)→C(6)→D(8)` ⇒ **`8`**!\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q33",
    "examSet": "mock_gemini_2",
    "topic": "graph",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Thứ tự vòng lặp k trong Floyd-Warshall",
    "prompt": "Trong thuật toán **Floyd-Warshall** tìm đường đi ngắn nhất giữa mọi cặp đỉnh (`n` đỉnh), **thứ tự 3 vòng lặp `for`** bắt buộc là gì?",
    "choices": [
      "`j` ngoài cùng, `k` giữa, `i` trong cùng",
      "`i` ngoài cùng, `j` giữa, `k` trong cùng",
      "**`k` (đỉnh trung gian) nằm NGOÀI CÙNG**, sau đó tới `i` và `j`",
      "Thứ tự `i, j, k` tùy ý đều cho cùng kết quả"
    ],
    "correct": 2,
    "explanation": "Vòng `k` bắt buộc nằm ngoài cùng để mở rộng dần tập đỉnh trung gian `{0..k}`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q34",
    "examSet": "mock_gemini_2",
    "topic": "graph",
    "qtype": "mcq",
    "lo": "L.O.3.1",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Phân biệt Prim vs Dijkstra",
    "prompt": "Trên cùng 1 tam giác vô hướng `X—Y (2)`, `Y—Z (3)`, `X—Z (4)`, khi xuất phát từ `X`: cạnh nối tới `Z` được **Prim (MST)** chọn và cạnh giữ lại của **Dijkstra** lần lượt là:",
    "choices": [
      "Cả hai đều chọn `X—Z (4)`",
      "Prim chọn `X—Z (4)` · Dijkstra giữ `Y—Z (3)`",
      "Prim chọn **`Y—Z (3)`** · Dijkstra giữ **`X—Z (4)`**",
      "Cả hai đều chọn `Y—Z (3)`"
    ],
    "correct": 2,
    "explanation": "Prim so cạnh đơn `3 < 4`; Dijkstra so tổng đường `4 < 2+3=5`.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  },
  {
    "id": "m2-q35",
    "examSet": "mock_gemini_2",
    "topic": "graph",
    "qtype": "mcq",
    "lo": "L.O.3.2",
    "source": "✨ Đề thi thử do Gemini tạo — HK261 Mock #2 (không phải đề thi thật HCMUT)",
    "title": "Thời điểm đánh dấu visited trong BFS",
    "prompt": "Khi cài **BFS** tìm đường ngắn nhất không trọng số trên đồ thị bằng **Queue**, ta nên đánh dấu `visited[v] = true` vào thời điểm nào để không bị đẩy trùng đỉnh vào Queue?",
    "choices": [
      "Chỉ đánh dấu khi gặp lại `v` lần thứ 2",
      "Sau khi `pop()` hết toàn bộ Queue",
      "Đánh dấu ở dòng cuối cùng sau khi `while` kết thúc",
      "Ngay khi **`push(v)`** vào Queue"
    ],
    "correct": 3,
    "explanation": "Đánh dấu ngay khi `push(v)` tránh đẩy trùng đỉnh vào Queue.\n\n*(Đề thi thử HK261 #2 do Gemini tạo — không phải đề thi thật HCMUT.)*"
  }
];

  global.GeminiMockExams = {
    MOCK_SETS,
    MOCK_QUESTIONS,
    getBySet: id => MOCK_QUESTIONS.filter(q => q.examSet === id)
  };
})(window);
