/* ==========================================================================
   Comprehensive Systematic Theory, Formula Sheet & 36 Exam Exercise Types
   Aligned 100% with HCMUT CO2003 Slides, Quizzes, Midterms, Labs & Final Exams
   ========================================================================== */
(function (global) {
  'use strict';

  const THEORY_SECTIONS = {
    /* ===================== 1. COMPLEXITY & RECURSION ===================== */
    'complexity': {
      title: '1. Độ phức tạp Giải thuật & Đệ quy (Chương 1–3 · L.O.1)',
      shortLabel: 'Độ phức tạp & Đệ quy (Ch1–3)',
      examTopics: ['complexity'],
      theory: `### 1. Các Ký hiệu Tiệm cận (Asymptotic Notations)
- **Big-O ($O(g(n))$ — Cận trên):** $f(n) = O(g(n))$ nếu tồn tại hằng số $c > 0, n_0 > 0$ sao cho $0 \\le f(n) \\le c \\cdot g(n), \\forall n \\ge n_0$. Biểu diễn thời gian chạy **xấu nhất** (hoặc cận trên bất kỳ: chú ý $O(n^2)$ bao hàm cả $O(1), O(n), O(n \\log n)$!).
- **Big-Omega ($\\Omega(g(n))$ — Cận dưới):** $f(n) \\ge c \\cdot g(n)$ — cận dưới tốt nhất.
- **Big-Theta ($\\Theta(g(n))$ — Cận chặt):** Vừa là $O(g(n))$ vừa là $\\Omega(g(n))$.

### 2. Thứ tự Tăng trưởng Bắt buộc Thuộc lòng
$$O(1) < O(\\log \\log n) < O(\\log n) < O(\\sqrt{n}) < O(n) < O(n \\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$
- Quy tắc rút gọn: bỏ hằng số nhân, bỏ hạng tử bậc thấp hơn ($n + 2\\log n - 6 = O(n)$; $(n^2+1)(n/2+1) = O(n^3)$).
- Cơ số logarit không đổi bậc Big-O: $O(\\log_2 n) = O(\\log_3 n) = O(\\ln n)$ (vì $\\log_a n = \\frac{\\log_b n}{\\log_b a}$).

### 3. Đệ quy (Recursion) & Ngăn xếp thực thi (Call Stack)
- Mỗi hàm đệ quy hợp lệ cần 2 phần: **Điều kiện dừng (Base Case)** và **Bước gọi đệ quy tiến dần về Base Case**.
- Nếu không chạm tới Base Case (VD: gọi \`fibo(-1)\` khi chỉ kiểm tra \`n == 1 || n == 2\`) ⇒ **Infinite Recursion → Stack Overflow (Runtime Error)**!
- **Đệ quy gián tiếp** (A gọi B, B gọi A) KHÔNG nhất thiết gây lặp vô hạn nếu có điều kiện dừng hợp lệ.
- **Bộ nhớ Stack:** Tỷ lệ với **độ sâu cực đại của cây gọi** (VD: Tháp Hà Nội thời gian $O(2^n)$ nhưng độ sâu Stack chỉ $O(n)$!).

> ⚠ **Bẫy hay gặp khi đi thi:**
> - Hai vòng lặp **nối tiếp** chạy đến \`n\` và \`m\`: độ phức tạp là **$O(n + m)$** (KHÔNG phải $O(n \\cdot m)$!).
> - Vòng lặp lồng nhau \`for(i=n; i>0; i/=2) for(j=0; j<i; j++)\`: tổng số bước là $n + n/2 + n/4 + \\dots \\le 2n \\implies$ **$O(n)$** (KHÔNG phải $O(n \\log n)$!).
> - Vòng lặp có \`break\` ngay trong vòng trong ⇒ vòng trong chỉ chạy 1 lần ⇒ $O(n)$!

### 4. Ôn tập C++ Nền tảng Buổi 1 (Đề cương HK261: ADT · OOP · Templates · Exceptions)
- **ADT (Abstract Data Type — Kiểu dữ liệu trừu tượng):** Định nghĩa *cái gì* cần làm (tập dữ liệu + giao diện các phép toán như \`push/pop\`, \`enqueue/dequeue\`), **chưa quan tâm** cài bên dưới bằng mảng hay Linked List. **Data Structure** mới là cách *hiện thực cụ thể* ADT đó trong bộ nhớ.
- **Generic Programming (\`template <typename T>\`):** Cho phép viết 1 lớp/hàm dùng chung cho mọi kiểu dữ liệu (\`int\`, \`string\`, \`Student\`...) thay vì lặp code nhiều lần. Lưu ý kiểu \`T\` cần hỗ trợ toán tử dùng bên trong (như \`<\`, \`==\`).
- **Exception Handling (\`try / throw / catch\`):** Dùng để bắt và xử lý tình huống bất thường (pop Stack rỗng, chia 0, truy cập chỉ số \`index < 0 || index >= size\`) mà không làm crash đột ngột hay trộn mã lỗi \`-1\` với dữ liệu hợp lệ.

### 5. Giới thiệu lớp bài toán P & NP (Buổi 2 HK261)
- **Lớp P (Polynomial time):** Các bài toán **giải được** trong thời gian đa thức $O(n^k)$ trên máy tất định (VD: Sorting $O(n\\log n)$, Binary Search, Dijkstra/Prim/Kruskal).
- **Lớp NP (Nondeterministic Polynomial time):** Các bài toán mà nếu ai đó cho trước 1 lời giải ứng viên (*certificate*), ta có thể **kiểm chứng** nó đúng/sai trong thời gian đa thức (lưu ý: $P \\subseteq NP$; câu hỏi $P = NP?$ vẫn chưa có lời giải!).
- **NP-Complete:** Các bài toán *khó nhất trong NP* (mọi bài toán NP đều quy về được nó trong thời gian đa thức), VD: \`SAT\`, \`3-SAT\`, \`Hamiltonian Cycle\`, \`Vertex Cover\`, quyết định \`TSP\`.
- **NP-Hard:** Khó ít nhất bằng mọi bài trong NP (có thể **không** thuộc NP nếu không kiểm chứng nhanh được, VD: bài toán tối ưu TSP tổng quát, Halting Problem).`,
      formulas: `### Công thức Tổng thường gặp khi Đếm Vòng lặp
- $\\sum_{i=1}^{n} 1 = n$, $\\quad \\sum_{i=1}^{n} i = \\frac{n(n+1)}{2} = \\Theta(n^2)$, $\\quad \\sum_{i=1}^{n} i^2 = \\frac{n(n+1)(2n+1)}{6} = \\Theta(n^3)$
- Cấp số nhân giảm: $\\sum_{k=0}^{\\log_2 n} \\frac{n}{2^k} < 2n = \\Theta(n)$
- Vòng lặp nhân \`i *= k\` hoặc chia \`i /= k\`: số bước $= \\lfloor \\log_k n \\rfloor + 1 = O(\\log n)$

### Định lý Thợ (Master Theorem)
Với $T(n) = a \\cdot T(n/b) + \\Theta(n^d)$ ($a \\ge 1, b > 1, d \\ge 0$):
1. Nếu $d < \\log_b a$: $T(n) = \\Theta(n^{\\log_b a})$ (VD: $T(n) = 4T(n/2) + n \\implies \\Theta(n^2)$)
2. Nếu $d = \\log_b a$: $T(n) = \\Theta(n^d \\log n)$ (VD: MergeSort $T(n) = 2T(n/2) + n \\implies \\Theta(n \\log n)$, BinarySearch $T(n) = T(n/2) + 1 \\implies \\Theta(\\log n)$)
3. Nếu $d > \\log_b a$: $T(n) = \\Theta(n^d)$

### Ước lượng thực nghiệm $T(N) = c \\cdot N^p$ (Đề HK182 A2)
- Nếu $N$ tăng $k$ lần và thời gian $T$ tăng $m$ lần:
$$p = \\log_k m = \\frac{\\log m}{\\log k}$$
- Ví dụ Đề 182 A2: $N$ tăng $8$ lần ($1000 \\to 8000$), $T$ tăng $32$ lần ($1s \\to 32s$) $\\implies p = \\log_8 32 = \\frac{5}{3} \\implies f(N) = 10^{-5} \\cdot N^{5/3}$.`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Đếm chính xác số lần thực thi lệnh & tìm Big-O vòng lặp',
          tag: 'Cực hay thi • HK232, CK221, CK182, CK171',
          method: '1. Kiểm tra biến chạy tăng theo **cộng** (`i += c` → tuyến tính) hay **nhân/chia** (`i *= k` → logarit).\n2. Kiểm tra xem giới hạn vòng trong có phụ thuộc vòng ngoài không; nếu có hãy viết tổng $\\sum$ rồi rút gọn.\n3. Soi kỹ các lệnh nhảy như `break`, `return` hoặc điều kiện dừng phụ (`acc < 1000`).',
          example: 'Cho đoạn mã: `for(int i=1; i<m; i++) for(int j=0; j<=i; j++) s += j;` (HK232 Q6). Hỏi lệnh `s += j` chạy đúng bao nhiêu lần?',
          solution: 'Với mỗi `i` từ `1` đến `m-1`, biến `j` chạy từ `0` đến `i` gồm **`i + 1`** lần.\nTổng số lần: $2 + 3 + 4 + \\dots + m = \\frac{(2 + m)(m - 1)}{2} = \\frac{(m+2)(m-1)}{2}$ ⇒ Độ phức tạp $O(m^2)$.',
          relatedExamId: 'gk232-q6'
        },
        {
          name: 'Dạng 2: Sắp xếp thứ tự tăng trưởng Big-O & Đo thực nghiệm',
          tag: 'Hay thi • CK221 Q20, CK182 A2',
          method: '1. Rút gọn từng biểu thức về bậc lớn nhất (bỏ hằng số & hạng tử nhỏ).\n2. So sánh theo thang chuẩn: $1 < \\log n < n < n\\log n < n^2 < n^3 < 2^n$.\n3. Với bảng đo thực nghiệm `(N, Time)`: lấy tỉ số 2 hàng liên tiếp $k = N_2/N_1$ và $m = T_2/T_1$, tính số mũ $p = \\log_k m$.',
          example: 'Sắp xếp thứ tự Big-O của: $P = n + 2\\log n - 6$, $Q = (n^2+1)(n/2+1)$, $R = 4n\\log n + 1$, $S = n(n^2-1)/2$ (CK221 Q20).',
          solution: '• $P = O(n)$, $R = O(n\\log n)$, $Q = O(n^3)$, $S = O(n^3)$.\n• Thứ tự tăng dần: **$P < R < S = Q$**.',
          relatedExamId: 'ck221-q20'
        },
        {
          name: 'Dạng 3: Truy vết kết quả, số lời gọi & giới hạn Stack của Hàm Đệ quy',
          tag: 'Cực hay thi • HK232 Q8–14, CK221 Q12, CK171 Q8/16',
          method: '1. Vẽ nhanh cây gọi (hoặc ngăn xếp) từ lời gọi gốc xuống Base Case.\n2. Chú ý vị trí `cout`: nếu `cout` đặt **SAU** lời gọi đệ quy thì kết quả in theo thứ tự **ngược lại** (từ sâu nhất quay ra — VD in nhị phân `func(301)`).\n3. Với giới hạn kích thước Stack $N$, mỗi frame tốn $M$: độ sâu tối đa $D_{\\max} < N/M$. Ví dụ $f(i) = f(i/2) + f(i-2)$ có nhánh sâu nhất đi theo $i - 2$ gồm $i/2$ tầng ⇒ $i/2 < N/M \\implies i < 2N/M$!',
          example: 'Cho `int func(int x){ if(x==0) return 1; if(x==1) return func(0); return func(x-1)+x; }`. Gọi `func(N)` với $N > 0$ thực hiện bao nhiêu phép so sánh? (CK221 Q12)',
          solution: '• Với $x = N, N-1, \\dots, 1$ (gồm $N$ lần gọi): mỗi lần kiểm tra cả 2 lệnh `if(x==0)` và `if(x==1)` ⇒ $2N$ phép so sánh.\n• Khi `func(1)` gọi `func(0)`: kiểm tra thêm `if(x==0)` đúng ngay ⇒ $+1$ phép so sánh.\n• Tổng cộng: **$2N + 1$** phép so sánh!',
          relatedExamId: 'ck221-q12'
        },
        {
          name: 'Dạng 4: Giải phương trình Truy hồi & Viết hàm Đệ quy (không dùng vòng lặp)',
          tag: 'Tự luận & Thực hành • CK203 Q1, HK232 Q2',
          method: '1. Viết công thức truy hồi $T(n)$: nếu $T(n) = T(n/k) + O(1) \\implies O(\\log n)$; nếu $T(n) = 2T(n-1) + c \\implies O(2^n)$.\n2. Khi viết hàm đệ quy C++ (như `printHailstone`, `isPalindrome`, `gcd`): luôn viết Base Case ở dòng đầu tiên trước khi gọi đệ quy.',
          example: 'Tìm Big-O của hàm $f(n) = 2f(n-1) - 1$ với $f(0) = 1$ (HK232 Q2 — bẫy cực kinh điển!).',
          solution: '• Chú ý đề hỏi Big-O của **giá trị hàm $f(n)$** (hoặc khai triển): $f(0)=1, f(1)=2(1)-1=1, f(2)=1, \\dots, f(n) = 1 \\implies$ giá trị output là **$O(1)$**! (Còn số lời gọi hàm đệ quy nếu gọi 1 lần `2*f(n-1)` là $O(n)$, gọi 2 lần `f(n-1)+f(n-1)` là $O(2^n)$ — đọc kỹ đề!).',
          relatedExamId: 'gk232-q2'
        }
      ]
    },

    /* ===================== 2. LIST, STACK & QUEUE ===================== */
    'linear': {
      title: '2. Danh sách, Stack & Queue (Chương 4–6 · L.O.2)',
      shortLabel: 'List, Stack & Queue (Ch4–6)',
      examTopics: ['linear'],
      theory: `### 1. So sánh ArrayList vs Linked List
| Tiêu chí | ArrayList (Mảng động) | Singly Linked List (\`head, tail\`) | Doubly Linked List (\`head, tail\`) |
| :--- | :---: | :---: | :---: |
| Truy cập ngẫu nhiên \`get(i)\` | **$O(1)$** | $O(n)$ | $O(n)$ |
| Thêm / Xóa đầu | $O(n)$ | **$O(1)$** | **$O(1)$** |
| Thêm cuối | $O(1)$ (amortized) | **$O(1)$** | **$O(1)$** |
| Xóa cuối | **$O(1)$** | **$O(n)$** *(phải tìm nút kế cuối!)* | **$O(1)$** |
| Bộ nhớ phụ / phần tử | Không (nhưng có thể dư capacity) | 1 con trỏ \`next\` (8B) | 2 con trỏ \`prev, next\` (16B) |

- **Lưu ý Node trong Linked List:** Node có thể chứa **nhiều trường dữ liệu** (không bắt buộc 1 biến \`int\` hay kiểu \`T\`), nhưng bắt buộc có ít nhất 1 liên kết tới nút khác.
- Khi DSLK chỉ có **1 phần tử** và xóa phần tử cuối: bắt buộc cập nhật cả **\`head = NULL; tail = NULL;\`**!

### 2. Stack (Ngăn xếp — LIFO)
- Chỉ thêm (\`push\`) và xóa (\`pop\`) ở 1 đầu \`top\`. Không hỗ trợ truy cập phần tử ở giữa.
- **4 Ứng dụng trọng tâm thi:**
  1. Chuyển **Trung tố → Hậu tố / Tiền tố** (Shunting-Yard).
  2. Tính giá trị **Biểu thức Tiền tố / Hậu tố**.
  3. **Kiểm tra cân bằng dấu ngoặc** \`() [] {}\` & tính kích thước Stack cực đại.
  4. Lưu trữ **Stack Frame của đệ quy** và cài đặt **DFS**.

### 3. Queue & Circular Queue (Hàng đợi vòng — FIFO)
- Dùng 2 đầu: thêm ở \`rear\` (\`enqueue\`), xóa ở \`front\` (\`dequeue\`).
- **Circular Queue** trên mảng \`A[0..m-1]\`: tăng chỉ số bằng phép chia dư \`(idx + 1) % m\`.
  - Có thể xảy ra \`rear < front\` khi quay vòng!
  - Không phải cứ \`rear == m - 1\` là đầy (có thể ô 0, 1 đã trống do dequeue).
- **Ứng dụng:** Duyệt đồ thị **BFS**, định thời CPU **Round-Robin** (Đề HK182 B3: Queue vòng cài bằng DSLK đơn/mảng).

> ⚠ **Bẫy hay gặp khi đi thi:**
> - Toán tử lũy thừa \`^\` là **liên kết PHẢI (right-associative)**: \`d ^ e ^ f\` phải hiểu là \`d ^ (e ^ f)\` ⇒ hậu tố \`def^^\` (Đề 202-DT Q12)!
> - Trong **Circular Singly Linked List**, chỉ cần giữ **1 con trỏ \`tail\`** là thao tác được cả thêm cuối (\`tail\`) lẫn xóa đầu (\`tail->next\`) trong $O(1)$ (Đề HK232 Q17)!

### 4. Các biến thể Danh sách khác (Buổi 3 HK261)
- **Circular Linked List (DSLK vòng):** \`tail->next == head\` (đơn) hoặc thêm \`head->prev == tail\` (kép). Tiện cho duyệt xoay vòng Round-Robin; chú ý điều kiện dừng là \`cur != start\` (dùng \`do ... while\`) thay vì \`cur != nullptr\` để tránh lặp vô hạn!
- **Sentinel / Dummy Head Node (Nút giả đầu/cuối):** Đặt 1 nút không chứa dữ liệu thật ở đầu (và có thể ở cuối) giúp **loại bỏ gần hết các câu \`if (head == nullptr)\`** khi chèn/xóa đầu — code sạch, ít lỗi con trỏ.`,
      formulas: `### Quy tắc Độ ưu tiên & Chuyển đổi Biểu thức
1. **Độ ưu tiên toán tử:** \`^ \` (cao nhất, liên kết phải) \`>\` \`*, /\` (liên kết trái) \`>\` \`+, -\` (thấp nhất, liên kết trái).
2. **Đọc Tiền tố (Prefix):** Duyệt **từ PHẢI sang TRÁI**; gặp toán tử pop \`a\` trước, \`b\` sau → tính \`a op b\`.
3. **Đọc Hậu tố (Postfix):** Duyệt **từ TRÁI sang PHẢI**; gặp toán tử pop \`b\` trước, \`a\` sau → tính \`a op b\`.

### Công thức Circular Queue mảng kích thước $m$
- Tiến chỉ số: $\\text{front} = (\\text{front} + 1) \\bmod m$, $\\quad \\text{rear} = (\\text{rear} + 1) \\bmod m$
- Số phần tử (khi \`rear\` trỏ phần tử cuối hiện có):
$$\\text{count} = (\\text{rear} - \\text{front} + m) \\bmod m + 1$$
- Kích thước bộ nhớ \`DoubleLinkedList\` $N$ nút (64-bit, \`int\` = 4B, con trỏ = 8B):
  - Mỗi Node: $4 + 8 + 8 = 20\\text{ B}$ (không tính padding) hoặc $24\\text{ B}$ (có alignment 8B).
  - Header list: \`head\` (8B) + \`tail\` (8B) + \`count\` (4B) $= 20\\text{ B}$.`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Chuyển Infix → Postfix / Prefix & Đếm kích thước Stack cực đại',
          tag: 'Cực hay thi • CK221 Q16, CK181 Q17, CK202-DT Q12, HK232 Q24',
          method: '1. Kẻ 3 cột: `Token đọc vào | Stack | Output`.\n2. Toán hạng đưa thẳng ra Output; `(` push vào Stack; `)` pop tới khi gặp `(`.\n3. Toán tử: pop các toán tử ở đỉnh Stack có độ ưu tiên `>=` (nếu liên kết trái) hoặc `>` (nếu liên kết phải `^`) rồi mới push toán tử mới.\n4. Chú ý đề hỏi **số lượng toán tử nhiều nhất** (hoặc tổng phần tử kể cả `(`) tại 1 thời điểm trên Stack!',
          example: 'Tính số lượng phần tử nhiều nhất trên Stack khi chuyển `4 + 3 * (6 * 3 - 12)` sang hậu tố (CK221 Q16).',
          solution: '• Đọc `+` → Stack `[+]` (1)\n• Đọc `*` → Stack `[+, *]` (2)\n• Đọc `(` → Stack `[+, *, (]` (3)\n• Đọc `*` → Stack `[+, *, (, *]` (**4** — cực đại!)\n• Đọc `-` → pop `*`, push `-` → `[+, *, (, -]` (4)\n• Đọc `)` → pop `-` và `(` → `[+, *]`.\n⇒ Kết quả: **4** (hậu tố: `4 3 6 3 * 12 - * +`).',
          relatedExamId: 'ck221-q16'
        },
        {
          name: 'Dạng 2: Tính giá trị Biểu thức Tiền tố (Prefix) & Hậu tố (Postfix)',
          tag: 'Cực hay thi • CK201 Q12, CK181 Q12, CK171 Q25, HK232 Q22–23',
          method: '1. **Tiền tố (Prefix):** Quét từ **PHẢI → TRÁI**. Gặp số thì Push. Gặp toán tử `op`: Pop `a` (trái), Pop `b` (phải) → Push `a op b`.\n2. **Hậu tố (Postfix):** Quét từ **TRÁI → PHẢI**. Gặp toán tử `op`: Pop `b` (phải), Pop `a` (trái) → Push `a op b`.\n3. Cẩn thận thứ tự phép trừ `-` và chia `/`!',
          example: 'Tính giá trị biểu thức tiền tố `- + * 8 - 3 12 * + 2 9 7 3` (CK201 Q12) và hậu tố `1 2 + 3 * 15 3 / 6 + - 7 *` (HK232 Q23).',
          solution: '• **CK201 Q12** (6 toán tử `- + * - * +`, 7 toán hạng `8, 3, 12, 2, 9, 7, 3`), quét PHẢI → TRÁI:\n  1. `+ 2 9 = 11` → `Stack: [3, 7, 11]`\n  2. `* 11 7 = 77` → `Stack: [3, 77]`\n  3. `- 3 12 = -9` → `Stack: [3, 77, -9]`\n  4. `* 8 (-9) = -72` → `Stack: [3, 77, -72]`\n  5. `+ (-72) 77 = 5` → `Stack: [3, 5]`\n  6. `- 5 3 =` **`2`** (Đáp án C)!\n• **HK232 Q23** hậu tố: `((1+2)*3 - (15/3 + 6)) * 7 = (9 - 11) * 7 =` **`−14`**!',
          relatedExamId: 'ck201-q12'
        },
        {
          name: 'Dạng 3: Truy vết Circular Queue (front, rear, mảng) & Bài toán Ngoặc',
          tag: 'Hay thi • CK171 Q1, CK193 Q1/18, CK221 Q39, HK232 Q30/32',
          method: '1. Vẽ rõ mảng `0..m-1` và đánh dấu `front`, `rear` ban đầu.\n2. Mỗi lần `enqueue(x)`: tăng `rear = (rear + 1) % m`, ghi `A[rear] = x`.\n3. Mỗi lần `dequeue()`: xóa `A[front]`, tăng `front = (front + 1) % m`.\n4. Với bài toán ngoặc: mỗi ngoặc mở `+1`, ngoặc đóng `-1`, tìm đỉnh cao nhất.',
          example: 'Dùng mảng `A[0..5]` làm hàng đợi vòng: ban đầu `{3, 5, 1, 8}` tại `front = 2, rear = 5` (`[_, _, 3, 5, 1, 8]`). Thêm `5, 2, 6` rồi xóa 2 phần tử? (Chú ý: nếu thêm 3 mà chỉ còn 2 ô trống thì `6` bị tràn hoặc xóa trước thêm sau — Đề 171 Q1).',
          solution: '• Ban đầu: `A[2]=3, A[3]=5, A[4]=1, A[5]=8` (còn 2 ô trống `0, 1`).\n• Thêm `5` vào `A[0]`, thêm `2` vào `A[1]` → hàng đợi đầy (`6` không thêm được nếu chưa xóa; nếu xóa `3, 5` tại `A[2], A[3]` trước thì `A[2]=6` hoặc còn `[5, 2, _, _, 1, 8]`).\n• Xem chi tiết trên trình mô phỏng Circular Queue ở Tab 1.2!',
          relatedExamId: 'ck171-q1'
        },
        {
          name: 'Dạng 4: Truy vết & Lập trình Con trỏ Linked List (SLL / DLL)',
          tag: 'Hay thi • CK221 Q17/22, HK232 Q19–20, CK203 Q2',
          method: '1. Luôn kiểm tra trường hợp biên: `head == NULL`, danh sách 1 phần tử, xóa đầu/cuối.\n2. Khi nối lại con trỏ DLL: gán 2 con trỏ của nút mới `q` **TRƯỚC**, sau đó mới sửa `p->prev->next` và `p->prev` để không làm mất địa chỉ!\n3. Khi truy vết hàm `rearrange` hay đệ quy trên SLL: vẽ sơ đồ mũi tên từng vòng lặp.',
          example: 'Cho DLL rỗng, thêm lần lượt vào ĐẦU: `20, 22, 1, 3, 5, 7`, rồi thêm vào CUỐI: `20, 21, 22, 1, 3, 5, 7`. Con trỏ `temp` đang ở `21`. Đi từ đâu tới số `1` gần nhất? (CK221 Q22)',
          solution: '• Thêm vào đầu đảo thứ tự: `7 ↔ 5 ↔ 3 ↔ 1 ↔ 22 ↔ 20`.\n• Nối thêm vào cuối: `7 ↔ 5 ↔ 3 ↔ 1 ↔ 22 ↔ 20 ↔ 20 ↔ [21] ↔ 22 ↔ 1 ↔ 3 ↔ 5 ↔ 7`.\n• Khoảng cách tới `1`: từ `head` (3 bước), từ `tail` (3 bước), từ `temp (21)` về cuối (`21→22→1`: **2 bước**), về đầu (4 bước) ⇒ **Từ temp duyệt về phía cuối** (lưu ý nếu đề tính số Node đi qua ở giữa: `21→22→1` chỉ qua 1 node trung gian `22`!).',
          relatedExamId: 'ck221-q22'
        }
      ]
    },

    /* ===================== 3. SORTING ALGORITHMS ===================== */
    'sorting': {
      title: '3. Các Giải thuật Sắp xếp (Sorting · Chương 10–11 · L.O.3)',
      shortLabel: 'Sắp xếp (Sorting)',
      examTopics: ['sorting'],
      theory: `### 1. Bảng Tổng hợp So sánh 7 Giải thuật Sắp xếp Trọng tâm
| Giải thuật | Best-Case | Average | Worst-Case | Bộ nhớ phụ | Ổn định (Stable)? | Đặc điểm cốt lõi |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Không** | Số so sánh cố định $n(n-1)/2$, ít hoán đổi nhất ($\\le n-1$). |
| **Insertion Sort** | **$O(n)$** | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Có ✓** | Nhanh nhất trên mảng gần như đã sắp xếp hoặc mảng rất nhỏ. |
| **Bubble Sort (flag)** | **$O(n)$** | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Có ✓** | Đổi chỗ kề nhau, dừng sớm khi không có swap. |
| **Shell Sort** | $O(n \\log n)$ | $O(n^{1.25})$ | $O(n^2)$ | $O(1)$ | **Không** | Chèn theo bước nhảy $k$ giảm dần về $1$. |
| **Quick Sort** | $O(n \\log n)$ | $O(n \\log n)$ | **$O(n^2)$** | $O(\\log n)$ | **Không** | Nhanh nhất thực tế trên mảng nhờ cache locality; chậm khi pivot lệch. |
| **Merge Sort** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | **$O(n)$** | **Có ✓** | Đảm bảo $O(n\\log n)$, tối ưu cho **Linked List** & External Sort. |
| **Heap Sort** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | **$O(1)$** | **Không** | Vừa $O(n\\log n)$ mọi trường hợp vừa In-place $O(1)$! |

### 2. Tính Ổn định (Stability) & Nhận diện Giải thuật
- **Định nghĩa:** Giải thuật sắp xếp là **ổn định (stable)** nếu hai phần tử có **khóa bằng nhau** giữ nguyên **thứ tự tương đối ban đầu** sau khi sắp xếp (KHÔNG liên quan tới việc có cho phép trùng khóa hay không — bẫy Đề 181 Q1!).
- Các giải thuật có hoán đổi tầm xa (**Selection, Shell, Quick, Heap**) đều **KHÔNG ổn định**.

### 3. Quy ước QuickSort & ShellSort trong Đề thi HCMUT
- **QuickSort chọn \`index = N/2\` làm pivot** (Đề 171, 181, 193, 221): dùng 2 con trỏ \`i\` từ trái (tìm \`>= pivot\`) và \`j\` từ phải (tìm \`<= pivot\`) rồi đổi chỗ \`a[i] ↔ a[j]\` cho đến khi \`i > j\`.
- **QuickSort chọn \`a[low]\` làm pivot** (Đề 193 Q6, HK232 Q33): tìm \`a[left] > pivot\` và \`a[right] <= pivot\`, đổi chỗ; cuối vòng đổi \`a[low] ↔ a[right]\`.
- **Shell Sort bước \`k\`:** Tách thành \`k\` dãy con cách đều \`k\` chỉ số (\`{0, k, 2k...}\`, \`{1, k+1...}\`), sắp xếp chèn từng dãy con rồi ghép lại!

> ⚠ **Bẫy hay gặp khi đi thi:**
> - **HeapSort Best-case là $O(n\\log n)$** (KHÔNG phải $O(n)$ — Đề 221 Q34)!
> - QuickSort trên khóa phân bố đều trong $[1, M]$ (Đề 181 Q27, 191 Q5): khi **$M \\ll N$** có rất nhiều phần tử trùng khóa → phân hoạch 2 chiều truyền thống dễ lệch thành $O(n^2)$ (cần 3-way partition); khi $M \\sim N$ hoặc $M \\gg N$ thì khóa ít trùng → chạy hiệu quả $O(n \\log n)$!

### 4. Sắp xếp KHÔNG dựa trên so sánh (Non-Comparison Sorting) & External Sorting (Buổi 8 HK261)
- **Counting Sort:** Đếm tần suất khóa nguyên trong đoạn $[0, k]$, tính tổng tiền tố rồi đặt ngược từ cuối mảng → **$O(n + k)$**, **ổn định**, tốn $O(n + k)$ RAM. Chỉ hợp khi $k$ không quá lớn so với $n$.
- **Radix Sort (LSD):** Sắp xếp từng chữ số từ hàng đơn vị lên bằng Queue/Counting Sort ổn định → **$O(d(n + k))$** với $d$ chữ số (phá vỡ cận dưới $\\Omega(n\\log n)$ của comparison sort!).
- **Bucket Sort:** Chia dữ liệu (thường phân bố đều trong $[0, 1)$) vào $n$ xô (buckets), sort từng xô rồi nối lại → **$O(n)$ trung bình**, **$O(n^2)$ xấu nhất** nếu mọi phần tử dồn hết vào 1 xô.
- **External Sorting (Sắp xếp ngoài):** Dùng khi dữ liệu **quá lớn không nằm vừa RAM** (lưu trên đĩa cứng):
  1. **Tạo Run (Run Generation):** Đọc từng khối vừa RAM (size $M$), sort nội bộ (hoặc dùng *Replacement Selection* tạo run dài trung bình $2M$) rồi ghi thành các file *run* đã sắp xếp.
  2. **Trộn nhiều đường ($k$-Way Merge):** Mở đồng thời $k$ run, dùng **Min-Heap kích thước $k$** để chọn phần tử nhỏ nhất ghi ra đĩa — chỉ cần $\\lceil \\log_k R \\rceil$ lượt quét đĩa cho $R$ run! (*Polyphase Merge* tối ưu phân bố run theo số Fibonacci khi số file/băng từ hạn chế.)`,
      formulas: `### Công thức Số phép So sánh & Cận dưới Sắp xếp
- **Cận dưới mọi giải thuật sắp xếp dựa trên so sánh (Comparison Sort):**
$$\\Omega(n \\log_2 n) \\quad (\\text{vì cây quyết định có } n! \\text{ lá} \\implies h \\ge \\log_2(n!) = \\Theta(n\\log n))$$
- **Số phép so sánh Selection Sort (mọi TH) & Bubble/Insertion (xấu nhất):**
$$C = \\frac{n(n-1)}{2}$$
- **Điều kiện để phần tử \`a[i]\` có thể là Pivot sau 1 lần Partition của QuickSort (Đề 182 E1):**
$$\\max_{0 \\le k < i} a[k] \\le a[i] \\le \\min_{i < k < n} a[k]$$`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Truy vết 1 bước Partition của QuickSort & Tìm ứng viên Pivot',
          tag: 'Cực hay thi • CK221 Q38/50, CK193 Q6/14, HK232 Q33, CK182 E1',
          method: '1. Đọc kỹ đề chọn pivot ở đâu: **index `N/2`** (Hoare 2 đầu), **phần tử đầu `a[low]`** (Hoare + đổi `a[low]` với `a[right]`), hay **phần tử cuối `a[high]`** (Lomuto).\n2. Với dạng ngược tìm ứng viên pivot sau Partition: kiểm tra từng vị trí `i` xem mọi số bên trái đều `≤ a[i]` VÀ mọi số bên phải đều `≥ a[i]` hay không.',
          example: 'Cho dãy `(22, 67, 13, 99, 4, 35, 44, 64, 17, 18)`. Chọn `index = N/2 = 5` (`a[5] = 35`) làm pivot. Dãy sau bước chia đầu tiên là gì? (CK221 Q38)',
          solution: '• Pivot = `35`. Con trỏ `i=0`, `j=9`.\n• `i` dừng ở `a[1]=67 ≥ 35`; `j` dừng ở `a[9]=18 ≤ 35` → đổi `67 ↔ 18`: `(22, 18, 13, 99, 4, 35, 44, 64, 17, 67)`.\n• `i` dừng ở `a[3]=99 ≥ 35`; `j` dừng ở `a[8]=17 ≤ 35` → đổi `99 ↔ 17`: `(22, 18, 13, 17, 4, 35, 44, 64, 99, 67)`.\n• `i=5 (35)`, `j=5 (35)` gặp nhau và dừng!\n⇒ Kết quả: **`(22, 18, 13, 17, 4, 35, 44, 64, 99, 67)`**.',
          relatedExamId: 'ck221-q38'
        },
        {
          name: 'Dạng 2: Truy vết 1 bước Shell Sort theo khoảng nhảy (Step / Gap)',
          tag: 'Cực hay thi • CK221 Q40, CK171 Q11, CK191 Q1a, HK232 Q39',
          method: '1. Chia các chỉ số `0..n-1` thành `k` nhóm đồng dư theo `mod k`: nhóm `0 = {0, k, 2k...}`, nhóm `1 = {1, k+1, 2k+1...}`, ...\n2. Sắp xếp tăng dần các phần tử **trong từng nhóm riêng biệt**.\n3. Đặt lại vào đúng các vị trí chỉ số ban đầu của nhóm đó.',
          example: 'Sắp xếp `(77, 61, 24, 3, 68, 16, 49, 53, 64, 25)` bằng Shell Sort với step `k = 3`. Kết quả sau bước đầu? (CK221 Q40)',
          solution: '• Nhóm 0 (`idx 0,3,6,9`): `{77, 3, 49, 25}` → `{3, 25, 49, 77}`.\n• Nhóm 1 (`idx 1,4,7`): `{61, 68, 53}` → `{53, 61, 68}`.\n• Nhóm 2 (`idx 2,5,8`): `{24, 16, 64}` → `{16, 24, 64}`.\n• Ghép theo chỉ số `0..9`: **`(3, 53, 16, 25, 61, 24, 49, 68, 64, 77)`**.',
          relatedExamId: 'ck221-q40'
        },
        {
          name: 'Dạng 3: Nhận diện Giải thuật Sắp xếp sau 1 pass & So sánh số phép so sánh',
          tag: 'Hay thi • CK181 Q8/15, CK193 Q8, HK232 Q34–38',
          method: '1. Nhận diện sau 1 pass của `{15, 9, 7, 8, 20, -1, 4}` → `{4, 9, -1, 8, 20, 7, 15}`: phần tử đầu `15` đã rơi về đúng vị trí cuối cùng và mọi phần tử bên trái đều `≤ 15` (cùng 2 cặp đổi `15↔4`, `7↔-1`) ⇒ **QuickSort** (hoặc ShellSort nếu chia nhóm đều; kiểm tra nhóm `k=2`: `{15,7,20,4}` → `{4,7,15,20}` không khớp `a[4]=20, a[6]=15`, vậy chắc chắn **QuickSort**? Chú ý: kiểm tra nhóm `k=3`: `{15,8,4}`→`{4,8,15}`, `{9,20}`→`{9,20}`, `{7,-1}`→`{-1,7}` ⇒ ghép lại đúng **`{4, 9, -1, 8, 20, 7, 15}`** = **Shell Sort k=3**!!).\n2. Với Insertion Sort so sánh ít nhất: chọn dãy có ít cặp nghịch thế nhất (gần tăng dần nhất).',
          example: 'Dãy `{15, 9, 7, 8, 20, -1, 4}` sau 1 pass thành `{4, 9, -1, 8, 20, 7, 15}` là giải thuật nào? (CK181 Q8 / CK193 Q8)',
          solution: '• Kiểm tra Shell Sort với `k = 3`:\n  - Nhóm `{0,3,6}`: `{15, 8, 4}` → `{4, 8, 15}`\n  - Nhóm `{1,4}`: `{9, 20}` → `{9, 20}`\n  - Nhóm `{2,5}`: `{7, -1}` → `{-1, 7}`\n  - Ghép lại: **`{4, 9, -1, 8, 20, 7, 15}`** khớp 100%! ⇒ **Shell Sort**! (Nếu là QuickSort pivot=15 thì `20` không thể nằm trước `15`!).',
          relatedExamId: 'ck181-q8'
        },
        {
          name: 'Dạng 4: Cải tiến QuickSort & Thiết kế Giải thuật Sắp xếp Lai (Tự luận)',
          tag: 'Tự luận • CK182 E3, CK181 Q27, CK191 Q5',
          method: 'Nêu tối thiểu 3 cải tiến chuẩn cho QuickSort Lomuto:\n1. **Chọn Pivot tốt hơn:** Random pivot hoặc **Median-of-Three** (`first, mid, last`) để tránh $O(n^2)$ khi mảng đã sắp xếp.\n2. **Hybrid với Insertion Sort:** Khi kích thước mảng con `hi - lo < 16` thì dùng Insertion Sort.\n3. **3-Way Partitioning (Dutch National Flag):** Gom nhóm `< pivot`, `== pivot`, `> pivot` để xử lý dãy nhiều phần tử trùng ($M \\ll N$).\n4. **Tail-Recursion Elimination:** Đệ quy nhánh nhỏ trước, dùng vòng lặp cho nhánh lớn để giữ độ sâu Stack $\\le O(\\log n)$.',
          example: 'Mô tả tối thiểu 3 cách cải tiến QuickSort trong Đề CK182 E3 và phân tích QuickSort khi khóa đều trong $[1, M]$ với $M \\ll N$ vs $M \\gg N$.',
          solution: '• Áp dụng 3–4 kỹ thuật trên.\n• Khi $M \\ll N$: rất nhiều khóa trùng nhau ⇒ QuickSort 2-way chuẩn phân chia lệch về $O(N^2)$ (kém hiệu quả nếu không dùng 3-way).\n• Khi $M \\sim N$ hoặc $M \\gg N$: ít khóa trùng ⇒ phân hoạch cân bằng trung bình $O(N \\log N)$.',
          relatedExamId: 'ck182-e3'
        }
      ]
    },

    /* ===================== 4. SEARCHING & HASH TABLE ===================== */
    'hashing': {
      title: '4. Tìm kiếm & Bảng Băm (Searching & Hashing · L.O.3/4)',
      shortLabel: 'Tìm kiếm & Bảng Băm',
      examTopics: ['hashing'],
      theory: `### 1. Các Giải thuật Tìm kiếm & Danh sách Tự tổ chức (Buổi 9 HK261)
- **Linear Search ($O(n)$):** Mảng bất kỳ.
- **Binary Search ($O(\\log n)$):** Mảng đã sắp xếp. Kiểm tra \`mid = low + (high - low) / 2\`.
- **Jump Search ($O(\\sqrt{n})$):** Nhảy bước \`m = √n\`, chỉ nhảy tiến (phù hợp hệ thống lùi tốn kém), sau đó dò tuyến tính trong khối chứa \`x\`.
- **Exponential Search ($O(\\log i)$):** Nhảy nhân đôi \`1, 2, 4, 8, ...\` tìm khoảng chứa \`x\` rồi Binary Search — tối ưu khi \`x\` ở gần đầu hoặc mảng vô hạn.
- **Interpolation Search ($O(\\log \\log n)$ đều, $O(n)$ xấu nhất):** Nội suy tuyến tính vị trí \`pos\` theo giá trị khóa \`x\`.
- **Fibonacci Search ($O(\\log n)$):** Chia khoảng theo dãy số Fibonacci (chỉ dùng phép cộng/trừ, không chia 2).
- **Danh sách Tự tổ chức (Self-Organizing Lists):** Sắp lại thứ tự danh sách sau mỗi lần tìm thấy khóa \`x\` để phần tử hay dùng tiến dần về đầu (giảm thời gian tìm trung bình trên dữ liệu không đều):
  1. **Move-to-Front (MTF):** Đưa \`x\` **lên thẳng đầu danh sách** — thích ứng cực nhanh khi dữ liệu có tính cục bộ (mới dùng sẽ dùng lại).
  2. **Transpose (Đổi chỗ kề):** Chỉ đổi chỗ \`x\` với **phần tử đứng ngay trước nó** — ổn định hơn, tránh 1 truy vấn lẻ đẩy phần tử hiếm lên đầu.
  3. **Frequency Count (Đếm tần suất):** Lưu thêm biến đếm \`count\` số lần truy cập và sắp giảm dần theo \`count\` — tối ưu dài hạn nếu xác suất cố định, nhưng tốn thêm bộ nhớ đếm.

### 2. Hàm Băm (Hash Functions) Phổ biến (Buổi 10 HK261)
1. **Modulo Division:** $h(k) = k \\bmod M$ (chọn $M$ nguyên tố để giảm đụng độ) hoặc $(a \\cdot k + b) \\bmod M$.
2. **Multiplication Method:** $h(k) = \\lfloor M \\cdot (k \\cdot A \\bmod 1) \\rfloor$, với $A = \\frac{\\sqrt{5}-1}{2} \\approx 0.6180339887$ (Đề 202-DT Q4).
3. **Mid-Square (Bình phương giữa):** Tính $k^2$ rồi trích các **chữ số ở giữa** (mọi chữ số của $k$ đều ảnh hưởng tới kết quả!). VD: $k=56 \\implies k^2=3\\mathbf{13}6 \\implies h(56)=13$.
4. **Folding (Phương pháp Gấp):** Chia khóa thành các đoạn bằng nhau rồi cộng lại \`% M\`:
   - *Shift Folding:* giữ nguyên chiều các đoạn. VD \`12|34|56\` → \`(12 + 34 + 56) % 100 = 2\`.
   - *Boundary Folding:* đảo ngược đoạn xen kẽ (đoạn ở giữa). VD \`12|43|56\` → \`(12 + 43 + 56) % 100 = 11\`.
5. **Digit Extraction / Rotation / Radix Transformation:** Trích chữ số, xoay chữ số \`rot(k, d) % M\` (Đề 231 Q29), hoặc đổi cơ số của khóa rồi \`% M\`.

### 3. Giải quyết Đụng độ (Collision Resolution)
- **Đụng độ (Collision):** Hai khóa **khác nhau** ($k_1 \\ne k_2$) nhưng cho **cùng** địa chỉ băm ($h(k_1) = h(k_2)$).
- **Separate Chaining (Tạo chuỗi — Open Hashing):** Mỗi ô là 1 Linked List chứa các khóa cùng giá trị băm. Không bị gom cụm, $\\alpha$ có thể $> 1$.
- **Open Addressing (Địa chỉ mở — Closed Hashing):** Mọi khóa lưu trực tiếp trong mảng $M$ ô ($\\alpha \\le 1$):
  - **Linear Probing:** $h_p(k, i) = (h(k) + i) \\bmod M$ → gây **Primary Clustering** (Gom cụm chính cấp).
  - **Quadratic Probing:** $h_p(k, i) = (h(k) + c_1 i + c_2 i^2) \\bmod M$ → loại bỏ Primary, còn **Secondary Clustering** (Gom cụm thứ cấp).
  - **Double Hashing:** $h_p(k, i) = (h_1(k) + i \\cdot h_2(k)) \\bmod M$ → **tốt nhất**, loại bỏ cả Primary lẫn Secondary Clustering!

> ⚠ **Bẫy hay gặp khi đi thi:**
> - **Bẫy Xóa trong Linear Probing (Đề 182 F2):** Nếu xóa trực tiếp thành ô rỗng \`NULL\`, việc tìm các khóa bị đẩy sang phải phía sau sẽ dừng sớm và báo không tìm thấy! Phải đánh dấu **Tombstone (DELETED)** hoặc dịch/rehash các khóa cùng cụm.
> - **Bẫy Đề 231 Q31:** "Hashing cho phép tìm kiếm với độ phức tạp $O(1)$" — chú ý: chỉ $O(1)$ **trung bình** (average-case), còn **xấu nhất là $O(n)$** khi mọi khóa đụng độ về 1 khe!`,
      formulas: `### Công thức Tìm kiếm & Bảng Băm
- **Interpolation Search:**
$$\\text{pos} = \\text{lo} + \\left\\lfloor \\frac{(x - a[\\text{lo}]) \\cdot (\\text{hi} - \\text{lo})}{a[\\text{hi}] - a[\\text{lo}]} \\right\\rfloor$$
- **Hệ số tải (Load Factor):** $\\alpha = \\frac{n}{M}$ (với $n$ là số phần tử, $M$ là kích thước bảng).
- **Double Hashing chuẩn:**
$$h_p(k, i) = \\big(h_1(k) + i \\cdot h_2(k)\\big) \\bmod M, \\quad h_2(k) = 1 + (k \\bmod R)$$
- **Multiplication Hash (Knuth):**
$$h(k) = \\left\\lfloor M \\cdot \\big((k \\cdot A) - \\lfloor k \\cdot A \\rfloor\\big) \\right\\rfloor, \\quad A = \\frac{\\sqrt{5}-1}{2} \\approx 0.618033$$`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Truy vết chèn & xóa trên Bảng Băm (Linear / Quadratic / Double / Chaining)',
          tag: 'Cực hay thi • CK201 Q11/17, CK211 Q7/10/11/21, CK221 Q2/19, CK182 F1–2',
          method: '1. Tính $h_1(k)$ cho từng khóa theo đúng thứ tự đề cho.\n2. Nếu ô trống → đặt vào. Nếu bị chiếm → tính lần lượt $i = 1, 2, \\dots$ theo công thức dò của đề (chú ý nếu đề ghi $p(k,i) = h(k)+2i+1$ không có $i=0$ trả về $h(k)$ thì thử $h(k)$ trước rồi mới thử $p(k,0), p(k,1)\\dots$).\n3. Kiểm tra kỹ yêu cầu câu hỏi: vị trí khóa cuối, tổng khóa trên 5 khe đầu/cuối, hay cụm Primary/Secondary Clustering.',
          example: 'Bảng băm $M = 16$, $h(k) = (3k + 1) \\bmod 16$, Linear Probing. Chèn lần lượt: `8, 12, 40, 13, 88, 45, 29, 20, 23, 77` (CK201 Q17).',
          solution: '• `8`: `(25)%16=9` → `[9]=8`.\n• `12`: `(37)%16=5` → `[5]=12`.\n• `40`: `(121)%16=9` (đụng!) → `[10]=40`.\n• `13`: `(40)%16=8` → `[8]=13`.\n• `88`: `(265)%16=9→10→11` → `[11]=88`.\n• `45`: `(136)%16=8→9→10→11→12` → `[12]=45`.\n• `29`: `(88)%16=8→...→13` → `[13]=29`.\n• `20`: `(61)%16=13→14` → `[14]=20`.\n• `23`: `(70)%16=6` → `[6]=23`.\n• `77`: `(232)%16=8→...→15` → `[15]=77`.\n⇒ Kết quả khe `0..15`: **`- - - - - 12 23 - 13 8 40 88 45 29 20 77`**.',
          relatedExamId: 'ck201-q17'
        },
        {
          name: 'Dạng 2: Đếm số đụng độ & Phân biệt Primary vs Secondary Clustering',
          tag: 'Hay thi • CK201 Q3/11, CK221 Q8/19, CK231 Q14',
          method: '1. Tính `k % M` cho từng dãy khóa; dãy có nhiều khóa trùng số dư nhất gây nhiều đụng độ nhất (và ngược lại: số cặp trùng ít nhất ⇒ ít đụng độ nhất).\n2. **Primary Clustering** chỉ xảy ra ở **Linear Probing**; **Secondary Clustering** xảy ra ở **Quadratic Probing** tại các vị trí có nhiều khóa trùng cùng giá trị $h(k)$!',
          example: 'Với $h(k) = k \\bmod 19$, dãy nào ít đụng độ nhất trong: `(a) 0,19,57`, `(b) 19,20,21,22,23,46,47,57`, `(c) 19,20,21,22,23,40,41,57`, `(d) 19,20,21,39,40`? (CK221 Q19 / CK231 Q14)',
          solution: '• (a) `0, 0, 0` → 2 đụng độ.\n• (b) `0, 1, 2, 3, 4, 8, 9, 0` → chỉ trùng `0` (**1 đụng độ — ít nhất!**).\n• (c) `0, 1, 2, 3, 4, 2, 3, 0` → 3 đụng độ.\n• (d) `0, 1, 2, 1, 2` → 2 đụng độ.\n⇒ Chọn **(b)**!',
          relatedExamId: 'ck221-q19'
        },
        {
          name: 'Dạng 3: Truy vết Binary Search, Jump Search & Interpolation Search',
          tag: 'Cực hay thi • CK201 Q6, CK211 Q8/12, CK221 Q5, CK231 Q11/39/59',
          method: '1. **Interpolation:** Tính đúng phép chia nguyên `pos = lo + floor((x - a[lo]) * (hi - lo) / (a[hi] - a[lo]))`, cập nhật `lo = pos + 1` hoặc `hi = pos - 1`.\n2. **Jump Search:** Nhảy `min(step, n) - 1` tới khi `>= x`, rồi dò tuyến tính từ `prev`.\n3. **Binary Search:** Đếm kỹ số lần gọi `if` (hay số lần dò `mid`) tùy đúng wording câu hỏi!',
          example: 'Tìm số `48` trong `[1,5,8,11,19,22,31,35,40,45,48,49,50]` (13 phần tử, index `0..12`) bằng Interpolation Search cần mấy lần so sánh? (CK231 Q11)',
          solution: '• Lần 1: `lo=0 (1), hi=12 (50)` → `pos = 0 + ⌊(48-1)*12/(50-1)⌋ = ⌊564/49⌋ = 11`. `a[11] = 49 > 48` ⇒ `hi = 10`.\n• Lần 2: `lo=0 (1), hi=10 (48)` → `pos = 0 + ⌊(48-1)*10/(48-1)⌋ = 10`. `a[10] = 48 == 48` ⇒ **TÌM THẤY!**\n⇒ Cần **2** lần so sánh!',
          relatedExamId: 'ck231-q11'
        },
        {
          name: 'Dạng 4: Hàm băm Xoay chữ số (Rotation), Nhân (Multiplication) & Tự luận',
          tag: 'Hay thi • CK231 Q29/58, CK202-DT Q4, CK191 Q4b',
          method: '1. `rot(k, d)`: quay chuỗi chữ số sang trái `d` vị trí (VD: `rot(1026, 2) = 2610`), sau đó `% M` (`2610 % 107 = 42`).\n2. Multiplication: tính phần thập phân `k * 0.6180339887 - floor(...)`, nhân `M`, lấy `floor`.',
          example: 'Với $h(k, 107) = \\text{rot}(k, 2) \\bmod 107$, tính cho `1026, 1023, 1022, 1025, 1001` (CK231 Q29).',
          solution: '• `1026 → 2610 % 107 = 42`\n• `1023 → 2310 % 107 = 63`\n• `1022 → 2210 % 107 = 70`\n• `1025 → 2510 % 107 = 49`\n• `1001 → 0110 = 110 % 107 = 3`\n⇒ **`42 63 70 49 3`**!',
          relatedExamId: 'ck231-q29'
        }
      ]
    },

    /* ===================== 5. BINARY TREE & BST ===================== */
    'bst': {
      title: '5. Cây Nhị phân & Cây Nhị phân Tìm kiếm (BST · Chương 7 · L.O.2/3)',
      shortLabel: 'Cây Nhị phân & BST (Ch7)',
      examTopics: ['bst'],
      theory: `### 1. Các Khái niệm Cốt lõi trên Cây (Tree)
- **Bậc vào (In-degree):** Gốc có in-degree = **0**; mọi nút khác có in-degree = **1** (bẫy Đề 211 Q9: "Tất cả các nút đều có indegree = 1" là **SAI** vì trừ nút gốc!).
- **Bậc ra (Out-degree):** Số nút con trực tiếp. Mọi nút trừ nút lá đều có out-degree $\\ge 1$.
- **Bậc của nút (Degree):** Số nút kề trực tiếp (= in-degree + out-degree; hoặc trong một số tài liệu = số con).
- **Độ sâu (Depth) của nút:** Số cạnh từ gốc đến nút đó (= số nút tổ tiên trực tiếp và gián tiếp; gốc có depth = 0).
- **Chiều cao (Height) chuẩn HCMUT:** Cây rỗng $H = 0$, cây 1 nút gốc $H = 1$ (số mức = max level + 1).
- **Cây nhị phân Hoàn chỉnh (Complete Binary Tree):** Mọi mức trừ mức cuối đều đầy đủ, mức cuối điền từ **trái sang phải** không ngắt quãng.

### 2. Bốn Phép duyệt Cây Nhị phân
1. **Tiền thứ tự (PreOrder — NLR):** Nút → Trái → Phải. Phần tử **đầu tiên** luôn là gốc!
2. **Trung thứ tự (InOrder — LNR):** Trái → Nút → Phải. Trên **BST luôn cho dãy tăng dần**!
3. **Hậu thứ tự (PostOrder — LRN):** Trái → Phải → Nút. Phần tử **cuối cùng** luôn là gốc!
4. **Theo chiều rộng (LevelOrder — BFS):** Dùng **Queue**, duyệt từng mức từ trái sang phải.

### 3. Cây Nhị phân Tìm kiếm (BST) & Xóa nút
- Tính chất: mọi khóa cây con trái $<$ gốc $\\le$ mọi khóa cây con phải.
- **Tổ tiên chung thấp nhất (LCA) của $u, v$ trên BST (Đề 231 Q38):** Đi từ gốc, nút đầu tiên mà $u$ và $v$ nằm ở **2 phía khác nhau** (hoặc bằng chính nút đó) là LCA!
- **Xóa nút có 2 con:** Thay bằng **lớn nhất cây con trái (In-order Predecessor)** (chuẩn HCMUT) hoặc nhỏ nhất cây con phải (Successor), rồi xóa nút thay thế đó.

### 4. Cây Biểu thức (Expression Tree — Buổi 5 HK261)
- Là cây nhị phân biểu diễn biểu thức số học/logic: **nút lá = toán hạng**, **nút trong = toán tử** (nên với toán tử 2 ngôi, \`số toán hạng = số toán tử + 1\`).
- **3 phép duyệt tương ứng 3 ký pháp:** \`NLR\` → **Prefix**, \`LNR\` *(thêm cặp ngoặc mỗi nút trong)* → **Infix**, \`LRN\` → **Postfix**.
- **Cách dựng từ Postfix bằng 1 Stack:** Gặp toán hạng → đẩy nút lá vào Stack; gặp toán tử \`op\` → pop **\`right\` trước, \`left\` sau**, tạo cây \`op(left, right)\` rồi đẩy lại Stack!

> ⚠ **Bẫy hay gặp khi đi thi:**
> - **Kiểm tra \`isBST\`:** KHÔNG ĐỦ nếu chỉ kiểm tra \`left->val < root->val < right->val\`! Phải duyệt **InOrder kiểm tra tăng dần** HOẶC truyền cặp cận \`(minNode, maxNode)\` (Đề 221 Q43, 231 Q10)!
> - Cây nhị phân chiều cao 4 KHÔNG nhất thiết có đúng 15 nút — đó chỉ là số nút **tối đa** ($4 \\le N \\le 15$)!`,
      formulas: `### Công thức Số nút & Chiều cao Cây Nhị phân (Quy ước gốc $H = 1$)
- **Số nút tối đa ở mức (level) $L$ ($L \\ge 0$):** $2^L$
- **Cây chiều cao $H$:**
$$H \\le N \\le 2^H - 1$$
- **Cây có $N$ nút:**
$$\\lfloor \\log_2 N \\rfloor + 1 \\le H \\le N$$
- **Cây nhị phân chặt (Full/Strict — mỗi nút có 0 hoặc 2 con, Đề 181 Q16):**
  - Chiều cao tối đa với $N$ nút (lẻ): $H_{\\max} = \\frac{N + 1}{2}$ (mỗi tầng chỉ tách 1 nhánh có 2 con).
  - Số lá $n_0$ và số nút 2 con $n_2$: $n_0 = n_2 + 1$.`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Khôi phục Cây từ (PreOrder + InOrder) hoặc (InOrder + PostOrder)',
          tag: 'Cực hay thi • CK221 Q1/14, CK181 Q2, CK211 Q16, CK171 Q22',
          method: '1. Tìm **gốc**: đầu PreOrder (hoặc cuối PostOrder).\n2. Định vị gốc đó trong **InOrder**: bên trái gốc là toàn bộ cây con trái, bên phải là toàn bộ cây con phải.\n3. Đếm số nút từng phía để cắt đúng đoạn tương ứng trong PreOrder/PostOrder rồi lặp đệ quy.\n4. Nếu đề chỉ cho **PostOrder (hoặc PreOrder) của BST**: tự sắp xếp tăng dần để có ngay **InOrder**!',
          example: 'PreOrder = `(A, B, C, D, E, K, F, G)`, InOrder = `(B, C, A, D, K, E, F, G)`. Tìm PostOrder (CK221 Q14 / CK181 Q2).',
          solution: '• Gốc = `A`. Trái(`A`) trong InOrder = `[B, C]` (Pre: `B, C` → gốc `B`, con phải `C` → Post trái = `C, B`).\n• Phải(`A`) trong InOrder = `[D, K, E, F, G]` (Pre: `D, E, K, F, G` → gốc `D`, phải `D` là `E` có trái `K` và phải `F`→`G` → Post phải = `K, G, F, E, D`).\n• Ghép `Trái + Phải + Gốc`: **`C, B, K, G, F, E, D, A`**!',
          relatedExamId: 'ck221-q14'
        },
        {
          name: 'Dạng 2: Chèn / Xóa BST, Đếm nút theo mức & Tìm cây khác biệt',
          tag: 'Hay thi • CK231 Q8/41/50, CK211 Q13/20, CK171 Q15, CK182 C1',
          method: '1. Chèn từng khóa lần lượt từ gốc: nhỏ hơn rẽ trái, lớn hơn/bằng rẽ phải.\n2. Ghi rõ chỉ số mức `L0 (gốc), L1, L2...` bên cạnh từng tầng để tính nhanh tổng mức hoặc tìm mức đông nút nhất.\n3. Để so sánh 2 dãy chèn có tạo cùng BST không (Đề 171 Q15): 2 nhánh độc lập chèn xen kẽ không đổi cây, nhưng đổi thứ tự cha–con trong cùng nhánh sẽ tạo cây khác!',
          example: 'BST có PostOrder = `28, 30, 29, 33, 35, 34, 31`. Tính tổng khóa các nút lá? (CK211 Q20)',
          solution: '• Vì là BST nên InOrder = `28, 29, 30, 31, 33, 34, 35`.\n• Gốc = `31` (cuối PostOrder). Trái = `29(28, 30)`. Phải = `34(33, 35)`.\n• Các nút lá là `28, 30, 33, 35` ⇒ Tổng = `28 + 30 + 33 + 35 =` **126**!',
          relatedExamId: 'ck211-q20'
        },
        {
          name: 'Dạng 3: Điều kiện Hợp lệ của Cặp Thứ tự Duyệt & Cây suy biến',
          tag: 'Phân loại • CK221 Q30/32',
          method: '1. Nếu PreOrder và PostOrder ngược nhau hoàn toàn (`ABCD` vs `DCBA`): mỗi nút chỉ có **tối đa 1 con** ⇒ chiều cao cây đúng bằng tổng số nút!\n2. Cho PreOrder `(A,B,C,D,E,F,G)`, kiểm tra InOrder nào hợp lệ: dùng tư duy Stack (PreOrder là thứ tự Push, InOrder là thứ tự Pop) — không thể có phần tử bị kẹt dưới phần tử khác đã pop sai thứ tự!',
          example: 'PreOrder = `(A,B,C,D,E,F,G)`. InOrder nào sau đây CÓ THỂ xảy ra: `(a) C,A,B...`, `(b) A,B,C,D,E,F,G`, `(c) D,A,C,E,F,B,G`, `(d) A,D,C,F,E,G,B`? (CK221 Q32)',
          solution: '• `(b) A,B,C,D,E,F,G` hoàn toàn hợp lệ (cây nghiêng hẳn sang phải: `A→B→C→D→E→F→G`!).\n• Kiểm nhanh loại trừ: `(a)` có `C` trước `A` rồi `B` sau `A` (vô lý vì `B` phải thuộc trái `A` nếu `C` ở trái `A`); tương tự `(c)` và `(d)` vi phạm thứ tự phân hoạch.',
          relatedExamId: 'ck221-q32'
        },
        {
          name: 'Dạng 4: Tự luận C++ & Harmony trên BST / Binary Tree',
          tag: 'Tự luận 3–5 điểm • CK201 Q18, CK211 Q26, CK221 Q51–53, CK231 Q4–5/32/47',
          method: '1. Nắm chắc khung đệ quy trên cây: `if (!root) return ...;` rồi xử lý trái/phải.\n2. Tìm kiếm theo khoảng trên BST (VD: `inAnnulus(r, R)` — CK201 Q18b, hoặc `find(tA, deltaT)` — CK181 Q28): chỉ đệ quy nhánh trái nếu `key > r`, chỉ đệ quy nhánh phải nếu `key < R` (cắt tỉa để đạt $O(\\log n + k)$!).\n3. Cây chuỗi `BSTString` (Harmony CK221): so sánh `index < root->lLen` để rẽ trái, ngược lại rẽ phải với `index - root->lLen`!',
          example: 'Hoàn thiện hàm `BSTString::getRecr(Node* root, int index)` (CK221 Q51) và `isBST` (CK221 Q43).',
          solution: '• `getRecr`: `(a)` `this->getRecr(root->left, index)` ; `(b)` `this->getRecr(root->right, index - root->lLen)`.\n• `checkBST`: `(a)` `pRoot->element() < pLeft->element()`, `(b)` `pRoot->element() > pRight->element()`, `(c)` `checkBST(pRoot->left(), pLeft, pRoot) && checkBST(pRoot->right(), pRoot, pRight)`.',
          relatedExamId: 'ck221-q51'
        }
      ]
    },

    /* ===================== 6. AVL & SPLAY TREE ===================== */
    'avl-splay': {
      title: '6. Cây Cân bằng AVL & Splay Tree (Chương 8 · L.O.2/3)',
      shortLabel: 'Cây AVL & Splay Tree (Ch8)',
      examTopics: ['avl-splay'],
      theory: `### 1. Cây AVL (Adelson-Velsky & Landis)
- Là cây **BST tự cân bằng**: tại mọi nút, hệ số cân bằng $BF(u) = h(u.\\text{left}) - h(u.\\text{right}) \\in \\{-1, 0, +1\\}$ (hoặc LH / EH / RH).
- **4 Trường hợp mất cân bằng ($|BF| = 2$) & Cách xoay:**
  | Trường hợp | Dấu hiệu ($BF$ cha, $BF$ con) | Thao tác tái cân bằng |
  | :--- | :---: | :--- |
  | **LL (Left of Left)** | Cha $+2$, Con trái $\\ge 0$ | **1 Xoay Phải** tại nút mất cân bằng |
  | **RR (Right of Right)** | Cha $-2$, Con phải $\\le 0$ | **1 Xoay Trái** tại nút mất cân bằng |
  | **LR (Right of Left)** | Cha $+2$, Con trái $-1$ | **Xoay kép:** Xoay Trái con trái → Xoay Phải nút mất cân bằng |
  | **RL (Left of Right)** | Cha $-2$, Con phải $+1$ | **Xoay kép:** Xoay Phải con phải → Xoay Trái nút mất cân bằng |
- **Chèn (Insert):** Tối đa **1 lần xoay** (đơn hoặc kép) ở nút mất cân bằng thấp nhất dọc đường lên gốc.
- **Xóa (Delete):** Thay nút 2 con bằng **Max cây con trái** (chuẩn HCMUT). Khi quay lui lên gốc có thể phải **xoay nhiều lần** (VD: Đề 182 C2 xóa \`1\` phải xoay kép RL ở \`10\` rồi xoay kép RL ở \`19\`!).

### 2. Splay Tree (Cây Tự điều chỉnh)
- Không lưu chiều cao hay Balance Factor. Mọi thao tác **Insert, Search, Delete** đều thực hiện phép **Splay** đưa nút mục tiêu (hoặc nút cuối cùng chạm tới khi Search không thấy) lên làm **GỐC**.
- **6 Phép xoay Splay chuẩn slide HCMUT:**
  1. **Zig / Zag:** Nút \`x\` là con trực tiếp của gốc → xoay 1 lần đưa \`x\` lên gốc.
  2. **Zig-Zig / Zag-Zag (thẳng hàng):** Xoay tại **Ông nội (\`g\`) TRƯỚC**, rồi xoay tại **Cha (\`p\`) SAU**! *(Khác move-to-root!)*
  3. **Zig-Zag / Zag-Zig (gấp khúc):** Xoay tại **Cha (\`p\`) TRƯỚC**, rồi xoay tại **Ông nội (\`g\`) SAU**.
- **2 Cách Xóa trong Splay Tree:**
  - **Bottom-Up (Đề HK231 Q27):** Xóa như BST chuẩn (thay bằng Max cây con trái), sau đó Splay **nút cha \`p\`** của nút bị gỡ lên gốc.
  - **Top-Down (Quiz Splay Q9):** Splay khóa cần xóa lên gốc → cắt thành cây trái \`L\` và phải \`R\` → Splay phần tử lớn nhất của \`L\` lên gốc rồi gắn \`R\` vào nhánh phải của nó.

> ⚠ **Bẫy hay gặp khi đi thi:**
> - **Bẫy AVL (CK231 Q7 & CK221 Q25):** Chênh lệch chiều cao **giữa 2 lá bất kỳ** trong cây AVL có thể **LỚN HƠN 1** (cây AVL KHÔNG phải cây đầy đủ/gần đầy đủ; ví dụ cây AVL 7 nút cao 4 có lá ở mức 1 và lá ở mức 3 → lệch 2!).
> - **Bẫy AVL Sort (CK201 Q19b, CK181 Q29):** Chèn $N$ phần tử vào AVL ($O(N\\log N)$) rồi duyệt InOrder ($O(N)$) ⇒ tổng thời gian $O(N\\log N)$, không gian $O(N)$ (tốn nhiều bộ nhớ con trỏ & hằng số xoay lớn hơn QuickSort/HeapSort).

### 4. So sánh nhanh: AVL Tree vs Red-Black Tree (Cây Đỏ-Đen)
- **AVL Tree:** \`|BF| ≤ 1\`, chiều cao chặt hơn ($< 1.44\\log_2(n+2)$) ⇒ **tìm kiếm nhanh hơn**, nhưng có thể xoay $O(\\log n)$ lần khi xóa.
- **Red-Black Tree:** mỗi nút tô Đỏ/Đen (gốc Đen, không có 2 Đỏ kề nhau, số nút Đen trên mọi đường từ gốc → lá bằng nhau), chiều cao $\\le 2\\log_2(n+1)$ ⇒ **chèn/xóa nhanh hơn** (tối đa 2 phép xoay khi chèn, 3 khi xóa), nên được dùng cho \`std::map\`, \`std::set\` trong C++ STL!`,
      formulas: `### Công thức Số nút & Chiều cao Cây AVL
- Số nút tối thiểu của cây AVL có chiều cao $h$ (gốc $h=1$):
$$N(1)=1,\\; N(2)=2,\\; N(3)=4,\\; N(4)=7,\\; N(5)=12,\\; N(h) = N(h-1) + N(h-2) + 1 = F_{h+2} - 1$$
- Chiều cao tối đa của cây AVL có $n$ nút:
$$h < 1.44 \\log_2(n + 2) - 0.328$$
- Độ phức tạp chèn $n^2$ phần tử vào cây AVL đang có $n$ phần tử (Đề 231 Q30, Quiz AVL Q4):
$$O\\big(n^2 \\log_2(n + n^2)\\big) = O(n^2 \\log_2 n)$$`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Chèn tuần tự vào cây AVL → Xác định PreOrder / PostOrder / Nút ở Level k',
          tag: 'Cực hay thi • CK201 Q13, CK221 Q3/11/15/48, CK231 Q6/37',
          method: '1. Chèn từng khóa theo quy tắc BST.\n2. Cập nhật chiều cao & BF từ nút mới đi ngược lên gốc; dừng ngay tại nút ĐẦU TIÊN có `|BF| = 2`.\n3. Xác định hướng đi 2 bước từ nút đó tới nhánh nặng hơn (`LL, RR, LR, RL`) rồi xoay tương ứng.\n4. Sau khi xong hết, ghi rõ từng tầng `L0, L1, L2...` và đọc NLR/LRN.',
          example: 'Chèn lần lượt `2, 1, 4, 5, 9, 3, 6, 7` vào cây AVL rỗng. Tìm PreOrder (NLR) và PostOrder (LRN) (CK201 Q13, CK221 Q48).',
          solution: '• Chèn `2, 1, 4, 5` (cân bằng). Chèn `9` → RR tại `4` → xoay trái `4`: `2(1, 5(4, 9))`.\n• Chèn `3` → RL tại `2` (`2→5→4`) → xoay phải `5`, xoay trái `2`: gốc mới `4(2(1,3), 5(N,9))`.\n• Chèn `6` → RL tại `5` (`5→9→6`) → xoay phải `9`, xoay trái `5`: `4(2(1,3), 6(5,9))`.\n• Chèn `7` → con trái `9` (cân bằng!).\n⇒ **NLR:** `4 2 1 3 6 5 9 7`; **LRN:** `1 3 2 5 7 9 6 4`!',
          relatedExamId: 'ck201-q13'
        },
        {
          name: 'Dạng 2: Xóa nút trên cây AVL (biểu diễn ngoặc / PreOrder) & Xoay liên hoàn',
          tag: 'Cực hay thi • CK201 Q14, CK211 Q19, CK221 Q21/46/49, CK231 Q45, CK182 C2',
          method: '1. Dựng lại cây từ biểu diễn dấu ngoặc (hoặc từ PreOrder BST).\n2. Xóa nút: nếu có 2 con thì **luôn thay bằng lớn nhất cây con trái**.\n3. Duyệt ngược từ cha nút bị xóa thật sự lên tận gốc: mọi nút có `|BF|=2` đều phải xoay! (Nếu con nặng có `BF = 0` thì ưu tiên **xoay đơn** LL hoặc RR!).',
          example: 'Cho cây AVL `20(15(13,N), 25(22,40(30,N)))`. Xóa `13`, tìm PreOrder sau khi tái cân bằng (CK231 Q45).',
          solution: '• Xóa `13`: nhánh trái `20` chỉ còn `15` (cao 1), nhánh phải `25` cao 3 (`25→40→30`).\n• Tại `20`: `BF = 1 - 3 = -2`; con phải `25` có `BF = 1 - 2 = -1` ⇒ **RR**!\n• Xoay đơn trái tại `20`: `25(20(15, 22), 40(30, N))`.\n⇒ PreOrder: **`25 20 15 22 40 30`**!',
          relatedExamId: 'ck231-q45'
        },
        {
          name: 'Dạng 3: Chèn, Tìm kiếm & Xóa (Bottom-Up / Top-Down) trên Splay Tree',
          tag: 'Hay thi • CK201 Q2/10, CK211 Q25, CK231 Q22/27, Quiz Splay Q1–9',
          method: '1. **Chèn:** chèn như BST rồi Splay nút mới lên gốc (nhớ Zig-Zig xoay **ông nội trước, cha sau**!).\n2. **Tìm kiếm:** nếu thấy → Splay nút tìm thấy; nếu không thấy → Splay nút cuối cùng truy cập trước khi gặp NULL.\n3. **Xóa Bottom-Up:** xóa như BST → Splay **cha** của nút bị xóa. **Top-Down:** Splay nút xóa lên gốc → tách `L, R` → Splay max(`L`) rồi nối `R`.',
          example: 'Chèn `7, 15, 6, 16, 9, 11, 4` vào cây Splay rỗng. Tính chiều cao cây? (CK201 Q10)',
          solution: '• Chèn lần lượt và Splay từng nút (kiểm chứng từng bước trên Tab 1.6 → chọn Splay Tree → Preset CK201 Q10!).\n• Sau khi chèn `4` và Splay `4` lên gốc, chiều cao cuối cùng của cây là **5**!',
          relatedExamId: 'ck201-q10'
        }
      ]
    },

    /* ===================== 7. B-TREE ===================== */
    'btree': {
      title: '7. Cây Đa phân & Cây B-Tree (Chương 8 · L.O.2/3)',
      shortLabel: 'Cây Đa phân & B-Tree (Ch8)',
      examTopics: ['btree'],
      theory: `### 1. Định nghĩa M-Way Search Tree & B-Tree bậc $m$ ($m \\ge 3$)
- **M-Way Search Tree:** Mỗi nút có tối đa $m$ cây con và $m - 1$ khóa (entries) đã sắp xếp tăng dần; cây con giữa khóa $K_i$ và $K_{i+1}$ chứa các khóa $\\ge K_i$ và $< K_{i+1}$. Tuy nhiên M-Way Tree có thể bị mất cân bằng.
- **B-Tree bậc $m$ (Bayer & McCreight 1970)** thêm 4 ràng buộc cân bằng chặt:
  1. **Nút gốc:** Là lá (có $1..m-1$ khóa) HOẶC có từ **$2$ đến $m$** cây con không rỗng.
  2. **Mọi nút trong (trừ gốc):** Có ít nhất **$\\lceil m/2 \\rceil$** và nhiều nhất **$m$** cây con không rỗng.
  3. **Mọi nút (trừ gốc):** Chứa ít nhất **$\\lceil m/2 \\rceil - 1$** và nhiều nhất **$m - 1$** khóa (entries).
  4. **Tất cả nút lá nằm trên cùng một mức** (cây hoàn toàn cân bằng chiều cao!).

### 2. Chèn vào B-Tree (Bottom-Up Split)
1. Luôn tìm và chèn khóa mới vào **nút lá** phù hợp.
2. Nếu nút lá có $\\le m - 1$ khóa → xong!
3. Nếu **tràn (overflow — đạt $m$ khóa):** tách nút làm đôi, đẩy **khóa giữa (median)** lên nút cha; nửa trái giữ các khóa nhỏ hơn, nửa phải giữ các khóa lớn hơn.
4. Quá trình tách có thể lan truyền lên tận gốc → nếu gốc tách thì sinh gốc mới gồm 1 khóa, **chiều cao tăng thêm 1**!

### 3. Xóa khỏi B-Tree (Predecessor + Borrow / Merge)
1. Nếu khóa nằm ở **nút trong**: thay thế bằng **khóa lớn nhất trên cây con bên trái** (nằm ở lá), rồi chuyển về xóa khóa đó ở lá!
2. Nếu nút lá sau khi xóa bị **thiếu khóa (underflow — nhỏ hơn $\\lceil m/2 \\rceil - 1$):**
   - **Mượn (Borrow / Rotate):** Nếu anh em liền kề (trái hoặc phải) có $> \\lceil m/2 \\rceil - 1$ khóa → kéo khóa phân cách từ cha xuống, đẩy khóa biên của anh em lên cha!
   - **Gộp (Combine / Merge):** Nếu cả 2 anh em đều tối thiểu → gộp nút thiếu với 1 anh em + khóa phân cách từ cha thành 1 nút; kiểm tra underflow tiếp ở cha!

> ⚠ **Bẫy hay gặp khi đi thi:**
> - Đề CK221 Q7: "Nút trong có ít nhất $m/2 + 1$ (m chẵn) hoặc $m/2 - 1$ (m lẻ) cây con" là **SAI**! Đúng phải là **$\\lceil m/2 \\rceil$** cây con!
> - Đề CK221 Q28: "Mỗi nút phải có ít nhất 2 cây con" là **SAI** (nút lá không có cây con nào; và với $m=5$ nút trong cần ít nhất $\\lceil 5/2 \\rceil = 3$ cây con!).`,
      formulas: `### Bảng Số khóa & Cây con B-Tree theo Bậc $m$
| Bậc $m$ | Min khóa (khác gốc) $\\lceil m/2 \\rceil - 1$ | Max khóa $m - 1$ | Min con (nút trong) $\\lceil m/2 \\rceil$ | Max con $m$ |
| :---: | :---: | :---: | :---: | :---: |
| **$m = 3$** | 1 | 2 | 2 | 3 |
| **$m = 4$** | 1 | 3 | 2 | 4 |
| **$m = 5$** | 2 | 4 | 3 | 5 |
| **$m = 6$** | 2 | 5 | 3 | 6 |

### Số lượng Entries tối đa & Chiều cao B-Tree (gốc ở $h = 1$)
- **Số entries tối đa ở chiều cao $h$:**
$$E_{\\max}(m, h) = (m - 1)(1 + m + m^2 + \\dots + m^{h-1}) = m^h - 1$$
- **Chiều cao tối thiểu với $N$ khóa:** $h_{\\min} = \\lfloor \\log_m N \\rfloor + 1$
- **Độ phức tạp tìm kiếm:** $O(\\log_{\\lceil m/2 \\rceil} n)$ (tổng quát $O(\\log n)$).`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Chèn dãy khóa vào B-Tree (m=3, 4, 5) — Tìm Split, Chiều cao & Tổng nút',
          tag: 'Cực hay thi • CK201 Q15, CK221 Q4/44/47, CK231 Q40, CK211 Q15',
          method: '1. Xác định ngưỡng tràn `maxKeys = m - 1`. (Với `m = 3`, cứ đạt 3 khóa là tách, khóa giữa lên cha; với `m = 5`, đạt 5 khóa là tách, khóa thứ 3 lên cha).\n2. Vẽ rõ từng lần tách nút để không sót trường hợp lan lên cha.\n3. Kiểm tra lại toàn bộ nút lá xem có nằm trên cùng 1 tầng và khóa có tăng dần từ trái sang phải không.',
          example: 'Chèn `50, 40, 70, 55, 45, 43, 56, 58` vào B-Tree `m = 3` rỗng. Hỏi có bao nhiêu nút có nhiều hơn 1 entry? (CK231 Q40)',
          solution: '• Chèn `50, 40` → `[40,50]`. Chèn `70` → tách `50`: `[50]` có con `[40]`, `[70]`.\n• Chèn `55` → `[55,70]`. Chèn `45` → `[40,45]`. Chèn `43` → tách `43` lên cha: gốc `[43,50]`, con `[40]`, `[45]`, `[55,70]`.\n• Chèn `56` → lá `[55,56,70]` tách `56` lên gốc `[43,50,56]` → tách tiếp gốc `50`! Cây mới: gốc `[50]`, L1 `[43]` & `[56]`, L2 `[40]`, `[45]`, `[55]`, `[70]`.\n• Chèn `58` → vào lá `[58,70]`.\n⇒ Duy nhất **1** nút (`[58, 70]`) có nhiều hơn 1 entry!',
          relatedExamId: 'ck231-q40'
        },
        {
          name: 'Dạng 2: Xóa khóa trên B-Tree (Predecessor + Borrow / Merge)',
          tag: 'Hay thi • CK181 Q20, CK171 Q21, CK211 Q17, Quiz B-Tree Q9',
          method: '1. Nếu khóa xóa không ở lá → đổi chỗ với khóa lớn nhất bên cây con trái (nằm ở lá) rồi xóa ở lá.\n2. Nếu nút còn `< ⌈m/2⌉ - 1` khóa: ưu tiên **mượn** từ anh em dư khóa; nếu không mượn được thì **gộp** với anh em + khóa cha ở giữa.',
          example: 'Chèn `1, 3, 5, 7, 9, 2, 4, 6, 8, 10, 12` vào B-Tree `m = 3`, rồi xóa `3` và `12`. Các khóa ở tầng lá là gì? (Quiz B-Tree Q9)',
          solution: '• Chạy trực tiếp Preset Quiz B-Tree Q9 ở Tab 1.7 để thấy rõ từng bước Borrow/Merge!\n• Các khóa ở tầng lá cuối cùng: **`1, 4, 5, 8, 10`** (hoặc `1, 4, 6, 8, 10` tùy thứ tự mượn trái/phải — xem chi tiết trong Walkthrough Tab 1.7!).',
          relatedExamId: 'quiz-bt-q9'
        },
        {
          name: 'Dạng 3: Tính số Entries tối đa & Kiểm tra Lý thuyết B-Tree bậc m',
          tag: 'Dễ ăn điểm • CK221 Q7/24/28, Quiz B-Tree Q1–7',
          method: '1. Áp dụng ngay $E_{\\max} = m^h - 1$ (nhớ chiều cao $h = 1$ cho cây chỉ có gốc).\n2. Nhớ cặp số vàng: nút khác gốc có $[\\lceil m/2 \\rceil - 1,\\; m - 1]$ khóa và $[\\lceil m/2 \\rceil,\\; m]$ cây con.',
          example: 'B-Tree bậc $m = 4$ và chiều cao $h = 4$ có tối đa bao nhiêu entries? (CK221 Q24)',
          solution: '$$E_{\\max} = 4^4 - 1 = 256 - 1 = \\mathbf{255}$$',
          relatedExamId: 'ck221-q24'
        }
      ]
    },

    /* ===================== 8. HEAP & PRIORITY QUEUE ===================== */
    'heap': {
      title: '8. Binary Heap & Hàng đợi Ưu tiên (Chương 9 · L.O.2/3)',
      shortLabel: 'Heap & Priority Queue (Ch9)',
      examTopics: ['heap'],
      theory: `### 1. Bản chất của Binary Heap
- Là một **Cây nhị phân Hoàn chỉnh (Complete Binary Tree)** thỏa mãn tính chất thứ tự cục bộ:
  - **Max-Heap:** Giá trị nút cha $\\ge$ giá trị 2 nút con (phần tử lớn nhất ở gốc \`A[0]\`).
  - **Min-Heap:** Giá trị nút cha $\\le$ giá trị 2 nút con (phần tử nhỏ nhất ở gốc \`A[0]\`).
- **Biểu diễn mảng 0-indexed:** Không cần con trỏ! Cha của \`i\` là \`⌊(i-1)/2⌋\`; con trái \`2i+1\`; con phải \`2i+2\`. Các nút lá nằm từ chỉ số \`⌊n/2⌋\` đến \`n-1\`.

### 2. Hai Phép chỉnh cốt lõi & Độ phức tạp
- **\`ReHeapUp(i)\` ($O(\\log n)$):** Dùng khi **chèn phần tử mới** vào cuối mảng (hoặc tăng khóa trong Max-Heap) → đẩy nổi dần lên gốc.
- **\`ReHeapDown(i)\` ($O(\\log n)$):** Dùng khi **xóa gốc** (đưa phần tử cuối lên vị trí \`0\` rồi chìm dần xuống) hoặc trong **BuildHeap** bottom-up.
- **Hai cách dựng Heap từ mảng lộn xộn \`a[0..n-1]\`:**
  1. **Chèn tuần tự / Top-Down ($O(n \\log n)$):** Coi Heap ban đầu rỗng; duyệt xuôi \`k = 0..n-1\`, thêm \`a[k]\` vào cuối đoạn Heap rồi gọi **\`ReHeapUp(k)\`** nổi lên đúng chỗ (nhiều nút gần lá có thể phải leo tận gốc $\\log n$ tầng).
  2. **Floyd BuildHeap / Bottom-Up ($O(n)$):** Bỏ qua mọi lá (\`⌊n/2⌋..n-1\`, tự là Heap cỡ 1); duyệt **ngược** \`for (int i = n/2 - 1; i >= 0; i--) reHeapDown(i);\`. Khi sửa \`i\`, 2 cây con \`2i+1, 2i+2\` đã là Heap sẵn! Nhanh hơn vì đa số nút nằm sát lá nên chìm rất ít. *Lưu ý: 2 cách này thường cho ra 2 mảng Heap KHÁC NHAU dù đều hợp lệ!*

### 3. Xóa phần tử bất kỳ tại index \`idx\` & Thay giá trị \`replace(idx, val)\`
- **Xóa tại \`idx\` (Đề CK231 Q12):** Đổi \`a[idx]\` bằng phần tử cuối \`a[n-1]\`, giảm \`n--\`, sau đó kiểm tra nếu cần thì \`ReHeapUp(idx)\`, ngược lại \`ReHeapDown(idx)\`!
- **Thay giá trị \`replace(idx, val)\` (Đề CK182 D3):** Gán \`a[idx] = val\`; nếu \`val > old\` (Max-Heap) → \`ReHeapUp(idx)\`, nếu \`val < old\` → \`ReHeapDown(idx)\`.

> ⚠ **Bẫy hay gặp khi đi thi:**
> - **Bẫy HK231 Q24:** "Các nút lá của Heap chỉ nằm ở độ cao $h$" → **SAI!** Trong cây hoàn chỉnh, lá có thể nằm ở cả tầng $h-1$ và tầng $h$!
> - **Bẫy HK181 Q11:** Trong Max-Heap $n \\ge 3$ phần tử, phần tử nhỏ nhất **chắc chắn nằm ở nút lá** (ĐÚNG!). \`d-heap\` ($d$ nhánh) có chiều cao $\\log_d n$ nhỏ hơn ⇒ \`insert\` (ReHeapUp) nhanh hơn, nhưng \`deleteMax\` (ReHeapDown) phải so sánh $d$ con nên thích hợp khi **chèn nhiều hơn xóa** (ĐÚNG!).`,
      formulas: `### Công thức Chỉ số & Độ phức tạp Heap (0-based)
- Cha của $i$: $\\text{parent}(i) = \\lfloor (i - 1)/2 \\rfloor$; Con trái: $2i + 1$; Con phải: $2i + 2$
- Tập nút không phải lá (internal + root): $i \\in [0,\\; \\lfloor n/2 \\rfloor - 1]$
- Tập nút lá (leaves): $i \\in [\\lfloor n/2 \\rfloor,\\; n - 1]$
- Chiều cao Heap $n$ phần tử (gốc $h=1$): $H = \\lfloor \\log_2 n \\rfloor + 1$
- **Tổng chi phí Bottom-Up BuildHeap (Floyd):**
$$\\sum_{h=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{h+1}} \\right\\rceil \\cdot O(h) = O(n)$$`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Kiểm tra mảng là Min-Heap / Max-Heap & Suy luận mảng đã sắp xếp',
          tag: 'Cực hay thi • CK221 Q6/10, CK231 Q3/16, CK171 Q9, CK181 Q14',
          method: '1. Kiểm tra mọi chỉ số $i = 0, 1, \\dots, \\lfloor n/2 \\rfloor - 1$ xem `a[i]` có thỏa quan hệ với `a[2i+1]` và `a[2i+2]` hay không.\n2. Với dạng suy luận từ Min-Heap `[x6, x4, x2, x3, x1, x5, x0]` (CK231 Q3): ghi ra tất cả bất đẳng thức cha < con (`x6 < x4, x2`; `x4 < x3, x1`; `x2 < x5, x0`) rồi loại ngay các đáp án vi phạm!',
          example: 'Min-Heap `[x6, x4, x2, x3, x1, x5, x0]`. Mảng nào có thể là kết quả sắp xếp tăng dần? (CK231 Q3)',
          solution: '• Quan hệ bắt buộc của Min-Heap: `x6 < x4 < {x3, x1}` và `x6 < x2 < {x5, x0}`.\n• Loại từng đáp án: `(a)` có `x1` trước `x4` (vi phạm `x4 < x1`); `(b)` có `x3` trước `x4` (vi phạm `x4 < x3`); `(d)` có `x5` trước `x2` (vi phạm `x2 < x5`).\n• Duy nhất **`(c) [x6, x4, x3, x2, x5, x0, x1]`** thỏa mãn 100% mọi bất đẳng thức cha < con!',
          relatedExamId: 'ck231-q3'
        },
        {
          name: 'Dạng 2: Dựng Heap (Floyd O(n) vs Chèn tuần tự) & Đếm số hoán đổi',
          tag: 'Cực hay thi • CK231 Q15/21, CK201 Q7–8, CK202-CQ Q18, CK202-DT Q1',
          method: '1. Đọc kỹ đề yêu cầu **BuildHeap O(n)** (đi từ `i = n/2 - 1` về `0` gọi `ReHeapDown`) hay **thêm từng phần tử** (`ReHeapUp`).\n2. Khi đếm số hoán đổi tối thiểu để biến mảng thành Max-Heap (Đề 202-DT Q1): chỉ kiểm tra các nút vi phạm và xem đổi chỗ 1 cặp có sửa được ngay không.',
          example: 'Cho mảng `1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15`. Kết quả sau **2 bước** heapify O(N) thành Max-Heap? (CK231 Q15)',
          solution: '• $n = 11 \\implies$ bắt đầu từ `i = ⌊11/2⌋ - 1 = 4` (`a[4]=6`).\n• **Bước 1 (`i = 4`):** con `a[9]=13, a[10]=15` → đổi `6 ↔ 15` ⇒ `[1, 3, 5, 4, 15, 11, 10, 8, 7, 13, 6]`.\n• **Bước 2 (`i = 3`):** `a[3]=4`, con `a[7]=8, a[8]=7` → đổi `4 ↔ 8` ⇒ **`[1, 3, 5, 8, 15, 11, 10, 4, 7, 13, 6]`**!',
          relatedExamId: 'ck231-q15'
        },
        {
          name: 'Dạng 3: Trích xuất (Delete Root), Xóa nút giữa & Chèn thêm vào Heap',
          tag: 'Cực hay thi • CK201 Q9/16, CK221 Q18/45, CK231 Q12/23, CK182 D1–2',
          method: '1. **Xóa gốc:** đưa phần tử cuối mảng lên `a[0]`, cắt bỏ ô cuối, rồi `ReHeapDown(0)` (Max-Heap luôn đổi với con **LỚN HƠN**, Min-Heap đổi với con **NHỎ HƠN**!).\n2. **Xóa nút giữa (VD: xóa 36 trong CK231 Q12):** đưa phần tử cuối mảng thay vào đúng vị trí của `36`, rồi chỉnh lại bằng `ReHeapUp`/`ReHeapDown`.',
          example: 'Cho Max-Heap `[29, 20, 10, 15, 18, 9, 5, 13, 2, 4, 15]`. Lấy tối đa $m$ phần tử sao cho tổng $\\le 70$. Tìm $m$ và mảng còn lại (CK201 Q16 / CK221 Q45).',
          solution: '• Pop lần 1: lấy `29` (tổng = 29) → `[20, 18, 10, 15, 15, 9, 5, 13, 2, 4]`.\n• Pop lần 2: lấy `20` (tổng = 49) → `[18, 15, 10, 15, 4, 9, 5, 13, 2]`.\n• Pop lần 3: lấy `18` (tổng = 67 ≤ 70) → **`[15, 15, 10, 13, 2, 9, 5, 4]`**.\n• Nếu lấy thêm `15` sẽ thành `82 > 70` ⇒ **$m = 3$**!',
          relatedExamId: 'ck201-q16'
        }
      ]
    },

    /* ===================== 9. GRAPH ALGORITHMS ===================== */
    'graph': {
      title: '9. Đồ thị: Biểu diễn, BFS/DFS, Topo, MST & Dijkstra (Ch13–14 · L.O.2/3)',
      shortLabel: 'Đồ thị (Graph Algorithms)',
      examTopics: ['graph'],
      theory: `### 1. Biểu diễn Đồ thị $G = (V, E)$
- **Ma trận kề (Adjacency Matrix):** Kích thước $|V| \\times |V|$, bộ nhớ $\\Theta(V^2)$, kiểm tra cạnh $(u, v)$ trong $O(1)$. Thích hợp đồ thị **dày** ($|E| \\approx |V|^2$).
- **Danh sách kề (Adjacency List):** Mảng $|V|$ danh sách, bộ nhớ $\\Theta(V + E)$ (tổng số nút danh sách là $|E|$ nếu có hướng, $2|E|$ nếu vô hướng). Thích hợp đồ thị **thưa**.

### 2. Duyệt Đồ thị (BFS & DFS)
- **BFS (Duyệt Chiều rộng):** Dùng **Queue (FIFO)**. Thăm theo từng vòng khoảng cách ⇒ tìm **đường đi ít cạnh nhất** trên đồ thị không trọng số.
- **DFS (Duyệt Chiều sâu):** Dùng **Đệ quy / Stack (LIFO)**. Đi sâu nhất có thể rồi quay lui.
- **Quy ước HCMUT:** Luôn xét/thêm các đỉnh kề theo **thứ tự bảng chữ cái (A → Z)** hoặc số tăng dần!

### 3. Sắp xếp Tô-pô (Topological Sort)
- Chỉ áp dụng cho **DAG (Directed Acyclic Graph — đồ thị có hướng không chu trình)**.
- Thứ tự $(v_1, v_2, \\dots, v_n)$ hợp lệ ⇔ mọi cung có hướng $u \\to v$ thì $u$ đứng **trước** $v$.
- **Kahn (BFS):** Khởi tạo bộ đếm bậc vào \`in-degree[v]\`; đưa các đỉnh \`in-degree = 0\` vào Queue; mỗi lần lấy \`u\` ra thì giảm \`in-degree\` các đỉnh kề đi 1!
- **DFS:** Chạy DFS, đẩy đỉnh vào Stack ngay khi **kết thúc (finish)** việc duyệt nó; lấy ra theo thứ tự đảo ngược.

### 4. Cây khung nhỏ nhất (MST) & Đường đi ngắn nhất (Dijkstra)
- **Prim:** Bắt đầu từ 1 đỉnh, mỗi bước chọn **cạnh nhỏ nhất** nối tập đỉnh đã thuộc MST với đỉnh ngoài MST (tổng cộng $|V|-1$ cạnh).
- **Kruskal:** Sắp xếp toàn bộ cạnh theo trọng số tăng dần; lần lượt lấy cạnh nếu **không tạo chu trình** (kiểm tra nhanh bằng Disjoint Set Union — DSU).
- **Dijkstra:** Khởi tạo \`dist[src] = 0\`, còn lại $\\infty$. Lặp $|V|-1$ lần: chọn đỉnh $u$ chưa chốt có \`dist[u]\` nhỏ nhất, đánh dấu \`sptSet[u] = true\`, rồi cập nhật (relax): nếu \`dist[u] + w(u, v) < dist[v]\` thì gán \`dist[v] = dist[u] + w(u, v)\`. **Không hoạt động nếu có cạnh trọng số âm!**

> ⚠ **Bẫy hay gặp khi đi thi:**
> - **Bẫy HK231 Q1:** Đồ thị đơn $V$ đỉnh có $C$ thành phần liên thông. Xóa 1 đỉnh: số TPLT có thể **giảm 1** (nếu xóa đỉnh cô lập ⇒ $C - 1$), hoặc **tăng tối đa đến $V - 1$** (nếu xóa đỉnh tâm của đồ thị hình sao ⇒ còn toàn đỉnh cô lập)! Vậy số TPLT $\\in [C - 1,\\; V - 1]$.
> - **Bẫy HK181 Q4:** Ma trận kề đối xứng KHÔNG chứng minh được đồ thị chắc chắn là vô hướng (đồ thị có hướng có đủ cặp cung 2 chiều cũng đối xứng)!`,
      formulas: `### Độ phức tạp các Giải thuật Đồ thị
| Giải thuật | Danh sách kề (Adj List) | Ma trận kề (Adj Matrix) | Cấu trúc phụ chính |
| :--- | :---: | :---: | :--- |
| **BFS / DFS** | $O(V + E)$ | $O(V^2)$ | Queue (BFS) / Stack (DFS) |
| **Topological Sort** | $O(V + E)$ | $O(V^2)$ | Queue + \`in-degree[]\` / Stack |
| **Prim MST** | $O((V + E) \\log V)$ (Min-Heap) | $O(V^2)$ | Priority Queue (Min-Heap) |
| **Kruskal MST** | $O(E \\log E)$ | $O(E \\log E)$ | Sort edges + Union-Find |
| **Dijkstra** | $O((V + E) \\log V)$ (Min-Heap) | $O(V^2)$ | Priority Queue (Min-Heap) |
| **Bellman-Ford (SSSP âm)** | $O(V \\cdot E)$ | $O(V^3)$ | Relax $V-1$ vòng; vòng $V$ bắt chu trình âm |
| **Floyd-Warshall (APSP)** | — | $O(V^3)$ | DP 3 vòng \`for k, i, j\` trên ma trận $V \\times V$ |`,
      exerciseTypes: [
        {
          name: 'Dạng 1: Truy vết BFS / DFS từ Ma trận kề hoặc Hình vẽ & Tìm đường A → F',
          tag: 'Cực hay thi • CK231 Q18/44, CK221 Q33/37, CK211 Q3, CK171 Q23',
          method: '1. Từ ma trận kề, viết nhanh Danh sách kề theo thứ tự alphabet (`A: B, C...`).\n2. Với **BFS**: kẻ bảng `Đỉnh lấy ra | Queue sau bước | Thứ tự thăm`. Khi đề hỏi "tìm đường đi từ A đến F", dừng ngay khi lấy (hoặc thăm) đến `F`!\n3. Với **DFS đệ quy**: luôn đi vào đỉnh kề nhỏ nhất chưa thăm trước, hết đường mới quay lui.',
          example: 'Đồ thị có hướng `A→{B,C}`, `B→{E}`, `C→{D,E}`, `D→{E,F}`, `E→{A,B}`, `F→∅`. Tìm các đỉnh được duyệt qua khi tìm đường A → F bằng BFS (CK231 Q18).',
          solution: '• Khởi tạo: `Q = [A]`. Thăm `A` → enqueue `B, C` (`Q = [B, C]`).\n• Thăm `B` → enqueue `E` (`Q = [C, E]`).\n• Thăm `C` → enqueue `D` (`Q = [E, D]`).\n• Thăm `E` → `A, B` đã thăm (`Q = [D]`).\n• Thăm `D` → enqueue `F` (`Q = [F]`).\n• Thăm `F` → dừng!\n⇒ Thứ tự thăm: **`A B C E D F`** (6 đỉnh)!',
          relatedExamId: 'ck231-q18'
        },
        {
          name: 'Dạng 2: Kiểm tra & Xây dựng Thứ tự Topological Sort (Kahn / DFS)',
          tag: 'Cực hay thi • CK201 Q1, CK211 Q1, CK231 Q43, CK171 Q3, CK181 Q19',
          method: '1. **Mẹo trắc nghiệm siêu nhanh:** Thay vì chạy từ đầu, hãy đọc danh sách cung có hướng `u → v` rồi **gạch bỏ ngay** các đáp án nào có `v` đứng trước `u`!\n2. **Kahn đếm bậc vào (CK231 Q43):** Đếm số mũi tên đi vào mỗi đỉnh; mỗi lần xóa 1 đỉnh bậc vào 0 thì giảm bộ đếm các đỉnh mà nó trỏ tới đi 1.',
          example: 'Cho ma trận kề có hướng CK201 Q1 (`U→P,H`; `P→B,H`; `B→J`; `S→B,T`; `T→J`; `O→H`; `W` cô lập). Chọn thứ tự Topo đúng.',
          solution: '• Kiểm tra ràng buộc: `U` trước `P`, `P` trước `B`, `B` trước `J`, `S` trước `B` và `T`, `T` trước `J`, `O,U,P` trước `H`.\n• Đáp án `(a)` có `B` trước `S` (sai cạnh `S→B`); `(b)` có `J` trước `T` (sai `T→J`); `(c)` có `H` trước `P` (sai `P→H`).\n⇒ Đáp án đúng duy nhất: **`(d) O U P H W S B T J`**!',
          relatedExamId: 'ck201-q1'
        },
        {
          name: 'Dạng 3: Tìm Cây khung nhỏ nhất (MST) bằng Prim & Kruskal',
          tag: 'Cực hay thi • CK201 Q4, CK182 G1, CK181 Q9, CK211 Q22, CK202-CQ Q1',
          method: '1. **Kruskal:** Liệt kê tất cả cạnh tăng dần theo trọng số (chú ý quy tắc phá hòa của đề, VD: ưu tiên tổng 2 đỉnh nhỏ hơn!). Chọn cạnh không tạo chu trình đến đủ `V - 1` cạnh.\n2. **Prim:** Xuất phát từ đỉnh gốc đề cho, mỗi bước chọn cạnh nhẹ nhất nối 1 đỉnh ĐÃ CHỌN với 1 đỉnh CHƯA CHỌN.',
          example: 'Đồ thị vô hướng CK201 Q4: `(F,B,1), (C,E,1), (A,F,2), (B,E,2), (G,C,2), (C,D,3), (G,F,4), (G,A,5), (A,D,5), (A,B,6)` (7 đỉnh). Tính tổng trọng số MST.',
          solution: '• Chọn 6 cạnh nhỏ nhất không tạo chu trình (Kruskal):\n  1. `(F,B)=1`, 2. `(C,E)=1`, 3. `(A,F)=2`, 4. `(B,E)=2`, 5. `(G,C)=2`, 6. `(C,D)=3`.\n• Tổng trọng số = `1 + 1 + 2 + 2 + 2 + 3 =` **11**!',
          relatedExamId: 'ck201-q4'
        },
        {
          name: 'Dạng 4: Hoàn thiện Code Dijkstra & Khôi phục Đồ thị từ Trace DFS',
          tag: 'Hay thi & Tự luận • CK231 Q52–56, CK182 G2',
          method: '1. **Dijkstra:** Vòng ngoài lặp `nover - 1` (hoặc `nover`) lần → chọn `u = minDistance(dist, sptSet)` → đánh dấu `sptSet[u] = true` → kiểm `dist[u] + wm[u][v] < dist[v]` → gán `dist[v] = dist[u] + wm[u][v]`.\n2. **Khôi phục đồ thị từ trace DFS (CK182 G2):** Mỗi lệnh `isMark(w)` nằm ở mức thụt lề bên trong `dfs(v)` chứng tỏ có cung có hướng **`v → w`**!',
          example: 'Từ trace DFS Đề 182 G2: `dfs(1) → isMark(3) → dfs(3) → [isMark(2)→dfs(2)→[isMark(4)→dfs(4), isMark(5)→dfs(5)], isMark(4), isMark(5)], isMark(2)`. Hãy suy ra tập cung có hướng của đồ thị.',
          solution: '• Trong `dfs(1)`: kiểm `3` và `2` ⇒ cung **`1→3, 1→2`**.\n• Trong `dfs(3)`: kiểm `2, 4, 5` ⇒ cung **`3→2, 3→4, 3→5`**.\n• Trong `dfs(2)`: kiểm `4, 5` ⇒ cung **`2→4, 2→5`**.\n• Trong `dfs(4)` và `dfs(5)`: không gọi `isMark` nào ⇒ không có cung đi ra!',
          relatedExamId: 'ck182-g2'
        }
      ]
    }
  };

  global.TheoryNotesData = {
    SECTIONS: THEORY_SECTIONS
  };
})(window);
