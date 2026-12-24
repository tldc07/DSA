/* ==========================================================================
   DSA Visual Studio — Deep Guided Teaching Curriculum (Từ Gốc Tới Ngọn)
   9 Connected First-Principles Modules × 5 Progressive Stages = 45 Lessons
   Distinct from the compact exam-focused Theory Handbook: teaches WHY each
   data structure/algorithm exists, derives invariants step-by-step, provides
   annotated C++ implementations, checkpoints, causal bridges & live sim configs.
   ========================================================================== */
(function (global) {
  'use strict';

  const MODULES = [
    /* ======================================================================
       BÀI 1: TƯ DUY HIỆU NĂNG, KÝ PHÁP TIỆM CẬN & BẢN CHẤT ĐỆ QUY
       ====================================================================== */
    {
      id: 'complexity',
      number: 1,
      icon: '⏱',
      title: 'Bài 1: Tư duy Độ phức tạp, Vòng lặp & Bản chất Đệ quy',
      shortTitle: '1. Độ phức tạp & Đệ quy',
      examTopic: 'complexity',
      overview: 'Bắt đầu từ câu hỏi cốt lõi của Khoa học Máy tính: làm sao đánh giá thuật toán độc lập với phần cứng, phân tích vòng lặp tinh vi và hiểu sâu Call Stack của đệ quy.',
      steps: [
        {
          id: 'cx-1',
          stage: '🌱 Vấn đề & Động lực',
          title: 'Tại sao không thể đo tốc độ thuật toán bằng đồng hồ bấm giây?',
          subtitle: 'Từ thời gian chạy vật lý đến hàm tăng trưởng T(n) và ký pháp Big-O',
          narrative:
            'Giả sử bạn và bạn cùng lớp viết hai hàm tìm kiếm khác nhau rồi bấm giờ trên máy tính. Máy bạn chạy chip đời mới mất `0.02s`, máy bạn kia chạy máy cũ mất `0.05s`. Liệu thuật toán của bạn có thực sự tốt hơn không?\n\n' +
            '**Câu trả lời là CHƯA CHẮC!** Thời gian vật lý phụ thuộc vào CPU, RAM, trình biên dịch và dữ liệu thử nhỏ hay lớn. Trong Khoa học Máy tính, ta cần một thước đo **độc lập với phần cứng**: đếm **số phép toán cơ bản** $T(n)$ theo kích thước đầu vào $n$, rồi quan sát **tốc độ phình to** của $T(n)$ khi $n \\to \\infty$.\n\n' +
            '### 1. Ý nghĩa hình học của 3 ký pháp tiệm cận\n' +
            '- **$O(g(n))$ (Chặn trên — Upper Bound):** Thuật toán *không bao giờ chậm hơn* $c \\cdot g(n)$ khi $n$ đủ lớn (thường dùng cho trường hợp xấu nhất — *Worst Case*).\n' +
            '- **$\\Omega(g(n))$ (Chặn dưới — Lower Bound):** Thuật toán *tốn ít nhất* $c \\cdot g(n)$ bước (dùng cho *Best Case* hoặc giới hạn lý thuyết).\n' +
            '- **$\\Theta(g(n))$ (Chặn chặt — Tight Bound):** Vừa là $O$ vừa là $\\Omega$, mô tả đúng bậc tăng trưởng thực sự.\n\n' +
            '### 2. Hai quy tắc rút gọn vàng\n' +
            '1. **Bỏ hằng số nhân:** $5n^2$ hay $0.001n^2$ đều cùng bản chất bậc hai $O(n^2)$ khi $n$ tăng lên hàng triệu.\n' +
            '2. **Giữ số hạng thống trị (bậc lớn nhất):** $3n^2 + 1000n \\log n + 99999 = O(n^2)$.\n\n' +
            '> **Thang chuẩn phải khắc cốt ghi tâm:** $O(1) < O(\\log n) < O(\\sqrt{n}) < O(n) < O(n \\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$.',
          codeTitle: 'empirical_vs_bigo.cpp — So sánh trực tiếp O(n) vs O(n²)',
          codeComplexity: 'O(n) vs O(n²)',
          code:
            '// Cách 1: Tính tổng 1 + 2 + ... + n bằng vòng lặp — T(n) = 2n + 2 = O(n)\n' +
            'long long sumLinear(int n) {\n' +
            '  long long s = 0;            // 1 phép gán\n' +
            '  for (int i = 1; i <= n; i++) // lặp n lần\n' +
            '    s += i;                   // n phép cộng\n' +
            '  return s;\n' +
            '}\n\n' +
            '// Cách 2: Dùng công thức Gauss — T(n) = 3 phép toán cố định = O(1)!\n' +
            'long long sumConstant(long long n) {\n' +
            '  return n * (n + 1) / 2;     // Không phụ thuộc n lớn tới đâu!\n' +
            '}',
          codeNotes: [
            { tag: 'Cách 1', text: 'Khi n tăng gấp 10 lần (10⁶ → 10⁷), số phép toán tăng đúng 10 lần → tăng trưởng tuyến tính O(n).' },
            { tag: 'Cách 2', text: 'Dù n = 10 hay n = 10⁹, CPU vẫn chỉ làm đúng 3 phép toán số học → độ phức tạp hằng số O(1)!' },
            { tag: 'Đo thực nghiệm', text: 'Nếu N tăng k lần mà thời gian tăng m lần thì số mũ đa thức là p = log_k(m) (VD: N tăng 8×, T tăng 32× ⇒ p = log_8(32) = 5/3).' }
          ],
          simWatch: 'Quan sát biểu đồ cột Big-O ở bên phải với `N = 64`: chỉ mới 64 phần tử mà $2^n$ đã vượt quá giới hạn tính toán của máy tính, trong khi $\\log_2 n$ chỉ là `6`! Hãy thử so sánh chênh lệch giữa $n \\log n$ và $n^2$.',
          simConfig: { mode: 'complexity', modeSel: 'bigo-rank', n: 64, k: 2, title: 'So sánh Tốc độ tăng Big-O tại N = 64' },
          checkpoint: {
            q: 'Một thuật toán tốn $T(n) = 200n \\log_2 n + 0.01 n^2 + 50000$. Khi $n$ rất lớn, độ phức tạp Big-O của nó là gì?',
            a: '**$O(n^2)$**! Dù hệ số `0.01` rất nhỏ so với `200`, nhưng khi $n > 20000 \\log_2 n$ thì số hạng $0.01 n^2$ sẽ đè bẹp hoàn toàn $200n \\log_2 n$.'
          },
          bridgeNext: 'Đã có thước đo Big-O, câu hỏi tiếp theo là: **làm sao đếm chính xác số phép toán của các đoạn mã có nhiều vòng lặp lồng nhau và điều kiện biến đổi phức tạp?** Hãy bước sang Chặng 2!'
        },
        {
          id: 'cx-2',
          stage: '🧱 Kỹ thuật Đếm Vòng lặp',
          title: 'Nghệ thuật đếm vòng lặp lồng nhau & Nhận diện bẫy ẩn',
          subtitle: 'Khi nào 2 vòng lặp lồng nhau KHÔNG phải O(n²)?',
          narrative:
            'Sai lầm kinh điển nhất của sinh viên mới học DSA là thấy **2 vòng `for` lồng nhau** liền phán ngay $O(n^2)$ hoặc thấy `i /= 2` lồng `j++` liền đoán $O(n \\log n)$!\n\n' +
            '### 1. Nguyên tắc vàng: Luôn viết tổng Sigma $\\sum$\n' +
            'Mỗi khi cận của vòng lặp **trong** phụ thuộc vào biến chạy của vòng lặp **ngoài**, tuyệt đối không nhân mù hai cận trên — hãy viết tổng chính xác số lần chạy vòng trong theo từng giá trị của vòng ngoài:\n' +
            '- **Vòng tam giác (`i = 1..m-1`, `j = 0..i`):** Tổng số bước là $2 + 3 + \\dots + m = \\frac{(m+2)(m-1)}{2} = \\Theta(m^2)$.\n' +
            '- **Vòng chia đôi lồng tuyến tính (`i = n; i > 0; i /= 2` lồng `j = 0..i-1`):**\n' +
            '  - Lần 1 ($i = n$): vòng trong chạy $n$ bước.\n' +
            '  - Lần 2 ($i = n/2$): chạy $n/2$ bước.\n' +
            '  - Lần 3 ($i = n/4$): chạy $n/4$ bước...\n' +
            '  - Tổng cộng: $n + \\frac{n}{2} + \\frac{n}{4} + \\frac{n}{8} + \\dots < 2n = \\mathbf{\\Theta(n)}$ (KHÔNG PHẢI $O(n \\log n)$!).\n\n' +
            '### 2. Ba cái bẫy kinh điển trong đề thi\n' +
            '1. **Hai vòng lặp nối tiếp** chạy đến $n$ và $m$: tổng là $O(n + m)$, không phải $O(n \\cdot m)$.\n' +
            '2. **Vòng trong có `break` vô điều kiện:** vòng trong luôn chỉ chạy đúng 1 lần ⇒ tổng chỉ là $O(n)$.\n' +
            '3. **Biến lặp bị nhân trong thân vòng:** `for(int i = 0; i < n; i++) i *= k;` ⇒ mỗi bước `i` tăng theo cấp số nhân $\\times k$ nên chỉ chạy $O(\\log_k n)$ lần!',
          codeTitle: 'loop_patterns.cpp — 3 mẫu vòng lặp cốt lõi',
          codeComplexity: 'O(n) / O(m²) / O(log_k n)',
          code:
            '// Mẫu A: Hai vòng lồng nhau nhưng tổng chỉ là O(n)!\n' +
            'int count = 0;\n' +
            'for (int i = n; i > 0; i /= 2) {   // i: n, n/2, n/4, ..., 1\n' +
            '  for (int j = 0; j < i; j++)      // chạy đúng i lần\n' +
            '    count++;\n' +
            '}\n' +
            '// Tổng = n + n/2 + n/4 + ... + 1 <= 2n => O(n)\n\n' +
            '// Mẫu B: Cận trên biến đổi theo i (Tam giác HK232 Q6)\n' +
            'for (int i = 1; i < m; i++)        // i chạy từ 1 đến m - 1\n' +
            '  for (int j = 0; j <= i; j++)     // j chạy từ 0 đến i => (i + 1) lần\n' +
            '    s += j;                        // Tổng = (m + 2)(m - 1) / 2 = O(m^2)',
          codeNotes: [
            { tag: 'Mẫu A', text: 'Nhờ biến i giảm đi một nửa sau mỗi vòng ngoài, chuỗi tổng hội tụ về 2n. Đây là nguyên lý sau này chứng minh BuildHeap Floyd đạt O(n)!' },
            { tag: 'Mẫu B', text: 'Đếm thật cẩn thận dấu `<=` hay `<`: từ `j = 0` đến `j <= i` có `i + 1` lần (không phải `i` lần!).' }
          ],
          simWatch: 'Bấm `Sau ▶` để chạy **từng lượt vòng ngoài** cho `N = 64`: thấy ngay số bước vòng trong giảm một nửa (`64 → 32 → 16 → 8 → 4 → 2 → 1`) và thanh tiến độ cộng dồn hội tụ về `127 < 2 × 64`! Bấm các nút so sánh bên dưới để thử **Tam giác**, **Bẫy `break`** và **Nhân `k`**.',
          simConfig: { mode: 'complexity', modeSel: 'loop', loopKey: 'halving_nested', n: 64, k: 2, stepIdx: 0, title: 'Chứng minh thực nghiệm: Vòng lặp chia đôi = O(n)' },
          altSimConfigs: [
            { label: '🔁 Chia đôi = O(n)', cfg: { mode: 'complexity', modeSel: 'loop', loopKey: 'halving_nested', n: 64, k: 2, stepIdx: 0, title: 'Vòng chia đôi lồng tuyến tính = O(n)' } },
            { label: '📐 Tam giác = O(m²)', cfg: { mode: 'complexity', modeSel: 'loop', loopKey: 'triangle_m', n: 10, k: 2, stepIdx: 0, title: 'Vòng lặp tam giác (m+2)(m-1)/2' } },
            { label: '⚠️ Bẫy break = O(n)', cfg: { mode: 'complexity', modeSel: 'loop', loopKey: 'break_trap', n: 20, k: 2, stepIdx: 0, title: 'Bẫy break ngay vòng trong = O(n)' } },
            { label: '⚡ Nhân k = O(log_k n)', cfg: { mode: 'complexity', modeSel: 'loop', loopKey: 'ck221_logk', n: 1000, k: 3, stepIdx: 0, title: 'Biến i bị nhân k trong vòng lặp' } }
          ],
          checkpoint: {
            q: 'Đoạn mã `for (int i = 1; i <= n; i *= 2) for (int j = 0; j < n; j++) count++;` có độ phức tạp là $O(n)$ hay $O(n \\log n)$?',
            a: '**$O(n \\log n)$**! Khác với Mẫu A, ở đây cận của vòng trong là **`n` cố định** (không phụ thuộc `i`). Vòng ngoài lặp $\\log_2 n$ lần, mỗi lần vòng trong chạy đủ $n$ bước ⇒ tổng $n \\log_2 n$.'
          },
          bridgeNext: 'Vòng lặp diễn tả sự lặp lại tường minh. Nhưng với những bài toán có cấu trúc **tự tương tự** (như chia đôi mảng, duyệt cây, tìm đường đồ thị), công cụ tự nhiên hơn cả là **Đệ quy (Recursion)**. Đệ quy thực chất chạy thế nào trong bộ nhớ?'
        },
        {
          id: 'cx-3',
          stage: '⚙️ Bản chất Đệ quy & Call Stack',
          title: 'Giải phẫu Đệ quy: Call Stack & Thứ tự thực thi trước/sau lời gọi',
          subtitle: 'Hiểu sâu cơ chế đẩy/rút khung ngăn xếp (Stack Frame) để không bao giờ truy vết nhầm',
          narrative:
            'Đệ quy KHÔNG phải phép màu: mỗi khi một hàm tự gọi lại chính nó, CPU tạo ra một **Stack Frame** (chứa tham số cục bộ và địa chỉ dòng lệnh sẽ quay về) rồi đẩy lên **Call Stack**.\n\n' +
            '### 1. Hai trụ cột sống còn của mọi hàm đệ quy\n' +
            '1. **Điều kiện dừng (Base Case):** Bài toán nhỏ nhất giải được trực tiếp mà không gọi đệ quy. Nếu thiếu hoặc gọi tham số bỏ qua Base Case ⇒ **Stack Overflow**!\n' +
            '2. **Bước đệ quy (Recursive Step):** Thu nhỏ tham số tiến gần về Base Case rồi ghép kết quả bài toán con thành bài toán lớn.\n\n' +
            '### 2. Bí mật vị trí lệnh `cout` (Trước vs Sau lời gọi đệ quy)\n' +
            '- Nếu đặt `cout` **TRƯỚC** lời gọi đệ quy (*Pre-order*): in ngay trên đường **đi xuống** (từ lớn về nhỏ).\n' +
            '- Nếu đặt `cout` **SAU** lời gọi đệ quy (*Post-order*): lệnh `cout` bị **treo lại trong Call Stack** chờ lời gọi con kết thúc mới chạy ⇒ kết quả in ra theo thứ tự **NGƯỢC LẠI**!\n\n' +
            'Đó chính là cách 4 dòng code đệ quy ngắn gọn có thể đổi số thập phân `301` sang nhị phân `100101101` mà không cần mảng đảo ngược!',
          codeTitle: 'print_binary.cpp — Đệ quy in nhị phân tận dụng Call Stack',
          codeComplexity: 'Time O(log₂ n) · Space O(log₂ n)',
          code:
            'void printBinary(int number) {\n' +
            '  if (number <= 0) return;   // (1) Base Case: dừng khi thương về 0\n' +
            '  printBinary(number / 2);   // (2) Gọi đệ quy TRƯỚC -> giữ lại bit dư trên Stack\n' +
            '  cout << (number % 2);      // (3) Chạy khi QUAY LUI -> in từ MSB xuống LSB!\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 2', text: 'Điều kiện dừng `number <= 0` bảo vệ cả số 0 lẫn số âm khỏi đệ quy vô hạn.' },
            { tag: 'Dòng 3', text: 'Gọi `printBinary(150)` trước khi in `301 % 2 = 1`. Giá trị `301` nằm yên trên Call Stack.' },
            { tag: 'Dòng 4', text: 'Khi `printBinary(0)` return, các Stack Frame bật ra ngược lại: in bit của `1`, rồi `2`, `4`, ..., cuối cùng là `301` ⇒ đúng thứ tự nhị phân `100101101`!' }
          ],
          simWatch: 'Bấm `Sau ▶` (hoặc `▶ Tự chạy`) để theo dõi trực tiếp **Cây gọi + Ngăn xếp Call Stack**: 10 bước đầu đẩy dần `func(301) → ... → func(0)` lên Stack (giữ bit dư), rồi 9 bước sau **POP ngược Call Stack** in từng bit `100101101` ra Output!',
          simConfig: { mode: 'complexity', fn: 'toBinary', n: 301, k: 2, stepIdx: 0, title: 'Call Stack trực tiếp: func(301) đẩy & quay lui in 100101101' },
          altSimConfigs: [
            { label: '🔢 In nhị phân 301', cfg: { mode: 'complexity', fn: 'toBinary', n: 301, k: 2, stepIdx: 0, title: 'Đệ quy in nhị phân func(301) + Call Stack' } },
            { label: '🌊 Dãy Hailstone(5)', cfg: { mode: 'complexity', fn: 'hailstone', n: 5, k: 1, stepIdx: 0, title: 'Đệ quy đuôi printHailstone(5) + Call Stack' } },
            { label: '🔍 Đếm so sánh CK221', cfg: { mode: 'complexity', fn: 'cmpCount', n: 5, k: 1, stepIdx: 0, title: 'Đếm 2N + 1 phép so sánh trên Call Stack' } }
          ],
          checkpoint: {
            q: 'Nếu ta đổi chỗ dòng 3 và dòng 4 trong `printBinary(301)` (`cout` trước rồi mới gọi đệ quy), màn hình sẽ in ra chuỗi nào?',
            a: 'Sẽ in ra **`101101001`** (ngược lại — từ bit thấp LSB đến bit cao MSB) vì số dư của `301` được in ra ngay lập tức trước khi gọi `150`!'
          },
          bridgeNext: 'Đệ quy 1 nhánh (`func(n/2)`) tạo thành một đường thẳng rất gọn $O(\\log n)$. Nhưng điều gì xảy ra khi một hàm gọi đệ quy **2 lần** trong thân hàm?'
        },
        {
          id: 'cx-4',
          stage: '⚠️ Bùng nổ Cây gọi & Master Theorem',
          title: 'Cây gọi Đệ quy phân nhánh & Định lý Thợ (Master Theorem)',
          subtitle: 'Phân biệt đệ quy bùng nổ O(2ⁿ) với chia để trị O(n log n)',
          narrative:
            "Khi một hàm đệ quy tự gọi chính nó **từ 2 lần trở lên** trong mỗi bước, nó tạo ra **cây gọi đệ quy phân nhánh**. Ta mô tả tổng thời gian chạy bằng **phương trình truy hồi (Recurrence Relation)** $T(n)$, rồi so sánh 2 dạng cực hay ra thi:\n\n### 1. Giảm theo hiệu ($n - 1, n - 2$): Bùng nổ hàm mũ $O(2^n)$\nTrong `fibo(n) = fibo(n-1) + fibo(n-2)` hay Tháp Hà Nội $T(n) = 2T(n-1) + 1$, kích thước bài toán chỉ giảm đi 1 hoặc 2 nhưng số nhánh tăng gấp đôi sau mỗi tầng! Với `fibo(5)`, `fibo(3)` bị tính lại 2 lần, `fibo(2)` tính lại 3 lần ⇒ cây gọi phình to theo hàm mũ $O(2^n)$.\n\n### 2. Giảm theo tỉ số ($n / b$): Chia để trị & Định lý Thợ (Master Theorem)\nNgược lại, khi ta chia bài toán thành **`a` bài toán con**, mỗi bài có kích thước **`n / b`**, cộng thêm công tách/gộp bên ngoài **`Θ(nᵈ)`**:\n$$T(n) = a \\cdot T\\left(\\frac{n}{b}\\right) + \\Theta(n^d)$$\nCuộc chiến diễn ra giữa **tốc độ sinh lá** ($n^{\\log_b a}$) và **công ở gốc** ($n^d$):\n- **Case 1 ($d < \\log_b a$):** Lá áp đảo ⇒ $\\Theta(n^{\\log_b a})$.\n- **Case 2 ($d = \\log_b a$):** Mọi tầng tốn công ngang nhau (có $\\log_b n$ tầng) ⇒ $\\Theta(n^d \\log n)$ (Merge Sort: $a=2, b=2, d=1$).\n- **Case 3 ($d > \\log_b a$):** Gốc áp đảo ⇒ $\\Theta(n^d)$.",
          codeTitle: 'recursion_branching.cpp — Bẫy O(2ⁿ) vs O(n)',
          codeComplexity: 'O(2ⁿ) vs O(n)',
          code:
            '// ❌ BẪY KINH ĐIỂN: Gọi đệ quy 2 lần -> Cây nhị phân đầy đủ O(2^n)!\n' +
            'int fiboNaive(int n) {\n' +
            '  if (n == 1) return 0;\n' +
            '  if (n == 2) return 1;\n' +
            '  return fiboNaive(n - 1) + fiboNaive(n - 2); // 2 nhánh lặp lại bài toán con!\n' +
            '}\n\n' +
            '// ✅ TỐI ƯU: Vòng lặp / Quy hoạch động -> O(n) thời gian, O(1) bộ nhớ!\n' +
            'long long fiboFast(int n) {\n' +
            '  if (n <= 1) return 0;\n' +
            '  long long a = 0, b = 1;\n' +
            '  for (int i = 3; i <= n; i++) { long long c = a + b; a = b; b = c; }\n' +
            '  return b;\n' +
            '}',
          codeNotes: [
            { tag: 'fiboNaive(5)', text: 'Chỉ tính số thứ 5 đã phải gọi 9 hàm! Tính `fiboNaive(50)` sẽ tốn hàng chục tỷ lời gọi và treo máy.' },
            { tag: 'Chú ý đề thi', text: '`return func(n-1) + func(n-1)` gọi 2 lần là O(2ⁿ), còn `return 2 * func(n-1)` chỉ gọi 1 lần nên là O(n)!' }
          ],
          simWatch: 'Bấm `Sau ▶` trên `fibo(5)`: quan sát **nút màu cam** đang thực thi, các **nút màu tím** đang treo trên Call Stack, và thấy `fibo(3)` bị gọi lại 2 lần trong khi độ sâu Stack chỉ tối đa 4! So sánh với **Tháp Hà Nội** & **Master Theorem** ngay bên trên.',
          simConfig: { mode: 'complexity', fn: 'fibo', n: 5, k: 2, stepIdx: 0, title: 'Cây gọi đệ quy fibo(5) + Call Stack từng bước' },
          altSimConfigs: [
            { label: '🌳 Cây gọi fibo(5)', cfg: { mode: 'complexity', fn: 'fibo', n: 5, k: 2, stepIdx: 0, title: 'Cây gọi fibo(5) + Call Stack (9 lời gọi)' } },
            { label: '🗼 Tháp Hà Nội (n=4)', cfg: { mode: 'complexity', fn: 'hanoi', n: 4, k: 1, stepIdx: 0, title: 'Tháp Hà Nội 2⁴ - 1 = 15 bước' } },
            { label: '📐 Master: MergeSort', cfg: { mode: 'complexity', modeSel: 'master', masterA: 2, masterB: 2, masterD: 1, title: 'Master Theorem: T(n)=2T(n/2)+n' } },
            { label: '📐 Master: BinarySearch', cfg: { mode: 'complexity', modeSel: 'master', masterA: 1, masterB: 2, masterD: 0, title: 'Master Theorem: T(n)=T(n/2)+1' } }
          ],
          checkpoint: {
            q: 'Áp dụng Master Theorem cho thuật toán chia mảng thành 4 phần bằng nhau kích thước $n/2$, tốn $O(n)$ để gộp: $T(n) = 4T(n/2) + n$. Độ phức tạp là bao nhiêu?',
            a: 'Ta có $a = 4, b = 2, d = 1 \\implies \\log_b a = \\log_2 4 = 2 > d = 1$ (Case 1) ⇒ **$T(n) = \\Theta(n^2)$**!'
          },
          bridgeNext: 'Master Theorem sẽ đồng hành với chúng ta suốt cả môn học (Binary Search, Merge Sort, QuickSort, cây cân bằng). Bây giờ hãy chốt lại cách áp dụng tư duy độ phức tạp vào việc thiết kế cấu trúc dữ liệu!'
        },
        {
          id: 'cx-5',
          stage: '🔗 Kết nối sang Toàn bộ Môn học',
          title: 'Bản đồ Độ phức tạp: Động cơ tiến hóa của mọi Cấu trúc Dữ liệu',
          subtitle: 'Mỗi chương trong CO2003 đều ra đời để phá vỡ một nút thắt Big-O của chương trước',
          narrative:
            'Đừng học 9 chương DSA như 9 hòn đảo rời rạc! Toàn bộ môn CO2003 thực chất là **một câu chuyện liên hoàn** về hành trình hạ độ phức tạp từ $O(n^2) \\to O(n) \\to O(\\log n) \\to O(1)$:\n\n' +
            '| Nút thắt ở cấu trúc cũ | Giải pháp sinh ra cấu trúc mới | Lợi ích Big-O |\n' +
            '|---|---|---|\n' +
            '| Mảng chèn/xóa giữa tốn $O(n)$ dịch phần tử | **Linked List** (bẻ con trỏ) | Chèn/xóa đầu $O(1)$ |\n' +
            '| Tìm kiếm tuyến tính mất $O(n)$ | **Sorting + Binary Search** | Tìm kiếm giảm xuống $O(\\log n)$ |\n' +
            '| Muốn tìm kiếm nhanh hơn $O(\\log n)$ | **Hash Table** (ánh xạ trực tiếp) | Tìm/chèn/xóa trung bình $O(1)$ |\n' +
            '| Hash Table mất thứ tự, không tìm theo khoảng | **BST** (cây tìm kiếm nhị phân) | Vừa có thứ tự vừa tìm $O(h)$ |\n' +
            '| BST bị suy biến thành đường thẳng $O(n)$ | **AVL / Splay / B-Tree** | Ép chiều cao luôn $O(\\log n)$ |\n' +
            '| Chỉ cần lấy Max/Min liên tục cực nhanh | **Binary Heap** (mảng không con trỏ) | Lấy Max/Min $O(1)$, sửa $O(\\log n)$ |\n' +
            '| Dữ liệu có quan hệ mạng lưới nhiều-nhiều | **Graph (BFS/DFS/MST/Dijkstra)** | Giải bài toán đường đi & kết nối |\n\n' +
            '> Khi hiểu mạch tiến hóa này, bạn sẽ luôn nhớ **TẠI SAO** một thuật toán phải được viết như vậy, thay vì học thuộc lòng!',
          codeTitle: 'stack_limit_formula.cpp — Liên hệ thực tế với giới hạn Call Stack',
          codeComplexity: 'Độ sâu tối đa D_max < StackSize / FrameSize',
          code:
            '// Ví dụ Đề thi HCMUT: f(i) = f(i/2) + f(i - 2)\n' +
            '// Nhánh i/2 chỉ sâu log2(i), nhưng nhánh i - 2 sâu tới i / 2 tầng!\n' +
            '// Nếu Stack có dung lượng N bytes và mỗi lời gọi chiếm M bytes:\n' +
            '// Để không bị Stack Overflow: (i / 2) * M < N  ==>  i < 2 * N / M',
          codeNotes: [
            { tag: 'Không gian đệ quy', text: 'Độ phức tạp không gian của đệ quy KHÔNG phải tổng số nút trên cây gọi, mà là **chiều cao lớn nhất (nhánh sâu nhất)** của cây gọi!' },
            { tag: 'Đệ quy đuôi', text: 'Khi chỉ gọi đệ quy 1 lần ở cuối hàm (như `printHailstone`), ta có thể dễ dàng chuyển sang vòng lặp `while` để giảm RAM xuống $O(1)$.' }
          ],
          simWatch: 'Quan sát mô phỏng `foo(1024)` bên phải: chỉ cần **12 lời gọi** ($O(\\log_2 n)$) đã nhân hết từ `1024` xuống `1` tạo thành $2^{55}$!',
          simConfig: { mode: 'complexity', fn: 'fooPow2', n: 1024, k: 2, title: 'Đệ quy logarit: foo(1024) = 2⁵⁵ chỉ mất 12 tầng' },
          checkpoint: {
            q: 'Hàm `fiboNaive(n)` có độ phức tạp **thời gian** là $O(2^n)$. Vậy độ phức tạp **không gian (Call Stack)** của nó là $O(2^n)$ hay $O(n)$?',
            a: '**Chỉ là $O(n)$**! Vì tại một thời điểm, CPU chỉ đi sâu xuống một nhánh từ gốc xuống lá (tối đa $n$ tầng), xong nhánh trái mới tái sử dụng vùng nhớ Stack cho nhánh phải!'
          },
          bridgeNext: '**Sẵn sàng cho Bài 2!** Chúng ta bắt đầu đi vào tổ chức dữ liệu đầu tiên trong RAM: **Mảng động (ArrayList), Danh sách liên kết (Linked List), Stack và Circular Queue**.'
        }
      ]
    },

    /* ======================================================================
       BÀI 2: ARRAYLIST, LINKED LIST, STACK & CIRCULAR QUEUE
       ====================================================================== */
    {
      id: 'linear',
      number: 2,
      icon: '🔗',
      title: 'Bài 2: Cấu trúc Tuyến tính — ArrayList, Linked List, Stack & Queue',
      shortTitle: '2. List, Stack & Queue',
      examTopic: 'linear',
      overview: 'Đi từ cách dữ liệu nằm trong thanh RAM liên tiếp đến thế giới con trỏ linh hoạt, rồi khám phá sức mạnh của 2 cấu trúc ràng buộc LIFO (Stack) và FIFO (Circular Queue).',
      steps: [
        {
          id: 'lin-1',
          stage: '🌱 Bộ nhớ Liên tiếp vs Động',
          title: 'ArrayList hoạt động ra sao trong RAM & cơ chế ensureCapacity()',
          subtitle: 'Tại sao truy cập `a[i]` tốn O(1) còn chèn đầu mảng tốn O(n)?',
          narrative:
            'Trong bộ nhớ RAM, một mảng lưu các phần tử nằm **sát cạnh nhau không khe hở**. Nhờ đó, muốn đọc phần tử thứ $i$, CPU chỉ cần làm đúng 1 phép tính địa chỉ:\n' +
            '$$\\text{addr}(a[i]) = \\text{base} + i \\times \\text{sizeof}(T) \\implies \\mathbf{O(1)}$$\n\n' +
            '### Nhưng mảng có 2 điểm đau lớn:\n' +
            '1. **Chèn / Xóa ở đầu hoặc giữa ($O(n)$):** Để nhét 1 phần tử vào vị trí `0`, toàn bộ $n$ phần tử phía sau phải dịch sang phải 1 ô để chừa chỗ!\n' +
            '2. **Đầy dung lượng (`count == capacity`):** Không thể tự nới mảng tại chỗ vì ô nhớ kế tiếp có thể đã thuộc biến khác.\n\n' +
            '### Giải pháp của `ArrayList`: Hàm `ensureCapacity()`\n' +
            'Khi mảng đầy, `ArrayList` cấp phát một vùng nhớ mới lớn hơn theo **tỉ số nhân** (thường $\\times 1.5$ hoặc $\\times 2$), chép dữ liệu cũ sang rồi `delete[]` mảng cũ. Nhờ tăng theo cấp số nhân, chi phí copy được dàn trải nên `add()` ở cuối đạt **Amortized $O(1)$**!',
          codeTitle: 'array_list.cpp — Cơ chế ensureCapacity & chèn vị trí bất kỳ',
          codeComplexity: 'get(i): O(1) · add(end): O(1)* · add(idx): O(n)',
          code:
            'template <class T>\n' +
            'void ArrayList<T>::ensureCapacity(int minCap) {\n' +
            '  if (minCap <= capacity) return;\n' +
            '  int newCap = capacity * 3 / 2 + 1;  // Tăng theo cấp số nhân\n' +
            '  if (newCap < minCap) newCap = minCap;\n' +
            '  T* newData = new T[newCap];         // Cấp phát vùng nhớ liên tiếp mới\n' +
            '  for (int i = 0; i < count; i++) newData[i] = data[i];\n' +
            '  delete[] data;                      // Bắt buộc giải phóng mảng cũ (tránh Memory Leak!)\n' +
            '  data = newData;\n' +
            '  capacity = newCap;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 4', text: 'Nếu chỉ tăng `capacity + 1` mỗi lần đầy, chèn $n$ phần tử sẽ tốn $1+2+\\dots+n = O(n^2)$. Tăng nhân $\\times 1.5$ hoặc $\\times 2$ giúp tổng chi phí copy chỉ là $O(n)$!' },
            { tag: 'Dòng 8', text: 'Quên `delete[] data` là lỗi rò rỉ bộ nhớ (Memory Leak) cực hay bị trừ điểm khi code C++.' }
          ],
          simWatch: 'Bấm `Sau ▶` để xem **ArrayList cấp phát RAM & `ensureCapacity()` nhân đôi `2 → 4 → 8`** khi mảng đầy: quan sát khối RAM cũ (đỏ) chép sang khối mới (vàng) rồi `delete[]`, còn chi phí bình quân luôn `≤ 3` ⇒ **Amortized $O(1)$**! Bấm nút kế bên để so sánh với **Linked List**.',
          simConfig: { mode: 'linear', linMode: 'arraylist-resize', input: '10,20,30,40,50,60', stepIdx: 0, title: 'ArrayList RAM & Cơ chế nhân đôi ensureCapacity() (2 → 4 → 8)' },
          altSimConfigs: [
            { label: '📦 ArrayList ×2 RAM', cfg: { mode: 'linear', linMode: 'arraylist-resize', input: '10,20,30,40,50,60', stepIdx: 0, title: 'ArrayList RAM & ensureCapacity() ×2' } },
            { label: '🔗 So sánh Linked List', cfg: { mode: 'linear', linMode: 'linked-list', input: 'addtail 10, addtail 20, addtail 30, addhead 5', stepIdx: 0, title: 'Linked List: cấp phát nút rời rạc bằng con trỏ' } }
          ],
          checkpoint: {
            q: 'Bạn cần lưu 1 triệu bản ghi ảnh, chủ yếu **truy cập ngẫu nhiên theo chỉ số `get(i)`** và chỉ thêm ở cuối. Nên chọn `ArrayList` hay `Singly Linked List`?',
            a: '**`ArrayList`**! Vì `get(i)` mất $O(1)$ và không tốn thêm 8 byte con trỏ `next` cho mỗi phần tử (SLL cần $O(n)$ cho mỗi lần `get(i)`).'
          },
          bridgeNext: 'Khi bài toán cần **chèn/xóa liên tục ở đầu, giữa** hoặc gộp/đảo chuỗi mà không muốn dịch chuyển mảng, ta phá vỡ tính liên tiếp bằng **Danh sách Liên kết (Linked List)**.'
        },
        {
          id: 'lin-2',
          stage: '🧱 Nghệ thuật Con trỏ — Linked List',
          title: 'Singly, Doubly & Circular Linked List: Thứ tự vàng khi bẻ con trỏ',
          subtitle: 'Quy tắc "nối nút mới trước, cắt dây cũ sau" để không bao giờ đánh mất phần đuôi danh sách',
          narrative:
            "### 1. Định nghĩa Linked List & 3 biến thể cơ bản\n**Linked List (Danh sách liên kết)** là tập hợp các nút **`Node`** nằm rải rác trên Heap RAM (không cần liên tiếp như mảng!), nối nhau bằng con trỏ:\n- **Singly Linked List (SLL):** Mỗi nút chứa `{ data, next }`. Quản lý bằng **`head`** (và thường thêm **`tail`** để chèn cuối $O(1)$).\n- **Doubly Linked List (DLL):** Mỗi nút chứa `{ data, prev, next }` — đi ngược lẫn đi xuôi đều được, xóa `tail` chỉ tốn **$O(1)$** (SLL tốn $O(n)$ vì phải tìm nút kế cuối!).\n- **Circular SLL:** Nút cuối `tail->next` trỏ vòng ngược về `head`. Chỉ cần giữ **1 con trỏ `tail` duy nhất** là cả `addTail` lẫn lấy/xóa đầu (`tail->next`) đều **$O(1)$**!\n\n### 2. Cách làm `reduceDuplicate()` (lọc phần tử trùng liền kề)\nDùng con trỏ `cur = head`, lặp chừng nào `cur && cur->next`:\n- Nếu `cur->val == cur->next->val`: lưu tạm `dup = cur->next`, **nối tắt `cur->next = dup->next`**, `delete dup;` (**không dịch `cur`** vì nút kế mới vẫn có thể trùng tiếp!).\n- Ngược lại: dịch `cur = cur->next`.\n\n### 3. Bốn nguyên tắc sống còn khi bẻ con trỏ\n1. **Nối nút mới TRƯỚC, bẻ dây cũ SAU** — không bao giờ làm mất địa chỉ phần đuôi!\n2. **Chèn `q` trước `p` trong DLL:** gán 2 tay của `q` (`q->next = p; q->prev = p->prev;`) **TRƯỚC**, rồi mới sửa `p->prev->next = q; p->prev = q;`.\n3. **Biên 1 phần tử:** Khi xóa nút cuối cùng còn lại, bắt buộc gán **`head = tail = nullptr`**.\n4. **Đảo ngược SLL tại chỗ (`reverseList` — $O(n)$, $O(1)$ RAM):** Dùng 3 con trỏ trượt **`prev = nullptr`, `cur = head`, `nxt`**: tại mỗi nút chạy đúng 4 lệnh: `nxt = cur->next;` → `cur->next = prev;` → `prev = cur;` → `cur = nxt;`, cuối cùng đặt **`head = prev;`**. *(Bấm qua từng bước ở mô phỏng bên phải để nhìn tận mắt cả 3 con trỏ!)*",
          codeTitle: 'linked_list_ops.cpp — Đảo ngược SLL & Xóa trùng liên tiếp (Lab HK203/241)',
          codeComplexity: 'Time O(n) · Extra Space O(1)',
          code:
            '// 1. Đảo ngược Singly Linked List tại chỗ (3 con trỏ trượt)\n' +
            'Node* reverseList(Node* head) {\n' +
            '  Node *prev = nullptr, *cur = head;\n' +
            '  while (cur != nullptr) {\n' +
            '    Node* nxt = cur->next; // B1: Lưu ngay nút kế trước khi bẻ dây!\n' +
            '    cur->next = prev;      // B2: Bẻ mũi tên quay ngược về prev\n' +
            '    prev = cur;            // B3: Tịnh tiến prev\n' +
            '    cur = nxt;             // B4: Tịnh tiến cur\n' +
            '  }\n' +
            '  return prev;             // prev lúc này chính là head mới\n' +
            '}\n\n' +
            '// 2. Xóa các nút trùng lặp liên tiếp (reduceDuplicate — không leak bộ nhớ)\n' +
            'void reduceDuplicate(Node* head) {\n' +
            '  Node* cur = head;\n' +
            '  while (cur && cur->next) {\n' +
            '    if (cur->val == cur->next->val) {\n' +
            '      Node* victim = cur->next;\n' +
            '      cur->next = victim->next; // Nối vượt qua victim\n' +
            '      delete victim;            // Giải phóng RAM!\n' +
            '    } else cur = cur->next;     // Chỉ tiến khi không xóa (phòng 3 số giống nhau!)\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'reverseList', text: 'Nếu quên dòng `Node* nxt = cur->next`, lệnh `cur->next = prev` sẽ cắt đứt toàn bộ phần đuôi danh sách!' },
            { tag: 'reduceDuplicate', text: 'Nhánh `else cur = cur->next` cực kỳ tinh tế: nếu có `2 -> 2 -> 2`, sau khi xóa số `2` thứ hai ta phải đứng yên ở `cur` để kiểm tra tiếp số `2` thứ ba!' }
          ],
          simWatch: 'Bấm `◀` / `▶` để theo dõi **từng con trỏ C++** (`cur`, `dup`, `prev`, `nxt`) chạy qua từng dòng code của **`reduceDuplicate()`** (nối tắt bỏ qua nút trùng rồi `delete dup`) và **`reverseList()`** (lưu `nxt`, lật mũi tên `←`, trượt `prev`/`cur`)!',
          simConfig: { mode: 'linear', linMode: 'linked-list', input: 'init 1 2 2 3 4 4, dedup, reverse', stepIdx: 0, title: 'Con trỏ từng bước: reduceDuplicate & reverseList' },
          checkpoint: {
            q: 'Trong Singly Linked List có cả `head` và `tail`, thao tác **xóa phần tử cuối (`removeTail`)** tốn $O(1)$ hay $O(n)$? Tại sao?',
            a: '**Tốn $O(n)$**! Dù có con trỏ `tail`, để xóa `tail` ta cần gán `prev->next = nullptr`, nhưng SLL không có con trỏ `prev` nên buộc phải duyệt từ `head` đến nút đứng ngay trước `tail`! (Chỉ DLL mới làm `removeTail` trong $O(1)$.)'
          },
          bridgeNext: 'Danh sách cho phép thao tác ở mọi vị trí. Nhưng khi ta **cố tình giới hạn** chỉ được thêm/xóa ở 1 đầu (Stack) hoặc 2 đầu cố định (Queue), ta lại có những công cụ siêu sạch để phân tích biểu thức, dấu ngoặc và duyệt đồ thị!'
        },
        {
          id: 'lin-3',
          stage: '⚙️ Ràng buộc sinh Sức mạnh — Stack',
          title: 'Ngăn xếp (Stack — LIFO) & Thuật toán Shunting-Yard (Infix → Postfix)',
          subtitle: 'Tại sao ngoặc mở gặp sau phải đóng trước, và tại sao lũy thừa ^ phải liên kết PHẢI?',
          narrative:
            '**Stack** tuân theo kỷ luật **LIFO (Last-In, First-Out)**: vào sau ra trước, chỉ `push`, `pop`, `top` tại 1 đầu duy nhất với độ phức tạp **$O(1)$**.\n\n' +
            '### 1. Bài toán chuyển Biểu thức Trung tố → Hậu tố (Infix → Postfix)\n' +
            'Con người viết `a + b * c` (cần nhớ ưu tiên và dấu ngoặc), còn máy tính thích dạng hậu tố `a b c * +` (không cần bất kỳ dấu ngoặc nào!). Thuật toán Shunting-Yard dùng 1 Stack toán tử hoạt động theo đúng 4 luật:\n' +
            '1. Gặp **toán hạng** (`a, b, 12...`): đưa thẳng ra `Output`.\n' +
            '2. Gặp **`(`**: `push` vào Stack (làm rào chắn tạm thời).\n' +
            '3. Gặp **`)`**: `pop` liên tục ra `Output` cho tới khi gặp `(` rồi hủy bỏ cặp ngoặc.\n' +
            '4. Gặp **toán tử `op`**: `pop` các toán tử ở đỉnh Stack ra `Output` chừng nào đỉnh có độ ưu tiên:\n' +
            '   - **`>=` `op`** nếu `op` là toán tử **liên kết TRÁI** (`+ - * /`): VD `a - b - c` là `(a - b) - c` ⇒ `ab-c-`.\n' +
            '   - **`>` `op` (KHÔNG có dấu `=`)** nếu `op` là toán tử **liên kết PHẢI (`^`)**: VD `d ^ e ^ f` là `d ^ (e ^ f)` ⇒ `def^^`!',
          codeTitle: 'infix_to_postfix.cpp — Chuyển Trung tố → Hậu tố chuẩn CO2003',
          codeComplexity: 'Time O(n) · Space O(n)',
          code:
            'int prec(char op) {\n' +
            '  if (op == \'^\') return 3;\n' +
            '  if (op == \'*\' || op == \'/\') return 2;\n' +
            '  if (op == \'+\' || op == \'-\') return 1;\n' +
            '  return 0;\n' +
            '}\n' +
            'string infixToPostfix(const string& s) {\n' +
            '  stack<char> st; string out;\n' +
            '  for (char c : s) {\n' +
            '    if (c == \' \') continue;\n' +
            '    if (isalnum(c)) out += c;\n' +
            '    else if (c == \'(\') st.push(c);\n' +
            '    else if (c == \')\') {\n' +
            '      while (!st.empty() && st.top() != \'(\') { out += st.top(); st.pop(); }\n' +
            '      if (!st.empty()) st.pop(); // Xóa dấu \'(\'\n' +
            '    } else {\n' +
            '      // Chú ý: \'^\' liên kết PHẢI nên dùng \'>\' thay vì \'>=\'!\n' +
            '      while (!st.empty() && st.top() != \'(\' &&\n' +
            '             (prec(st.top()) > prec(c) || (prec(st.top()) == prec(c) && c != \'^\'))) {\n' +
            '        out += st.top(); st.pop();\n' +
            '      }\n' +
            '      st.push(c);\n' +
            '    }\n' +
            '  }\n' +
            '  while (!st.empty()) { out += st.top(); st.pop(); }\n' +
            '  return out;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 18', text: 'Điều kiện `c != \'^\'` chính là chìa khóa xử lý liên kết phải! Thiếu nó sẽ biến `d^e^f` thành `de^f^` (sai hoàn toàn).' },
            { tag: 'Độ phức tạp', text: 'Mỗi toán tử chỉ bị `push` đúng 1 lần và `pop` tối đa 1 lần ⇒ tổng vòng lặp `while` qua cả thuật toán là $O(n)$ (Amortized Analysis)!' }
          ],
          simWatch: 'Bấm từng bước ở mô phỏng bên phải cho `a + b * c - d ^ e ^ f`: chú ý khi gặp dấu `^` thứ hai mà đỉnh Stack đang là `^`, nó **KHÔNG pop** mà chồng thêm `^` lên đỉnh! Thử nút chuyển sang `CK221 Q16` để xem Max Stack = 4.',
          simConfig: { mode: 'linear', linMode: 'infix-postfix', input: 'a + b * c - d ^ e ^ f', stepIdx: 0, title: 'Shunting-Yard: ^ liên kết PHẢI (abc*+def^^-)' },
          altSimConfigs: [
            { label: '⚡ ^ liên kết phải', cfg: { mode: 'linear', linMode: 'infix-postfix', input: 'a + b * c - d ^ e ^ f', stepIdx: 0, title: 'a + b * c - d ^ e ^ f → abc*+def^^-' } },
            { label: '📊 Max Stack (CK221)', cfg: { mode: 'linear', linMode: 'infix-postfix', input: '4 + 3 * (6 * 3 - 12)', stepIdx: 0, title: 'CK221 Q16: Max Stack = 4' } },
            { label: '🧩 Kiểm tra ngoặc', cfg: { mode: 'linear', linMode: 'brackets', input: '((()(()))())', stepIdx: 0, title: 'Cân bằng ngoặc & Max Stack' } }
          ],
          checkpoint: {
            q: 'Tại sao tổng độ phức tạp của `infixToPostfix` lại là $O(n)$ dù có vòng `while` lồng bên trong vòng `for`?',
            a: 'Vì mỗi ký tự chỉ có thể được đẩy vào Stack tối đa **1 lần**, nên tổng số lệnh `st.pop()` trên toàn bộ quá trình không thể vượt quá $n$ ⇒ tổng số thao tác $\\le 2n = O(n)$!'
          },
          bridgeNext: 'Sau khi có biểu thức Tiền tố (Prefix) hoặc Hậu tố (Postfix) không còn dấu ngoặc, máy tính dùng Stack để **tính ra con số kết quả** như thế nào?'
        },
        {
          id: 'lin-4',
          stage: '💻 Đánh giá Prefix & Postfix',
          title: 'Máy tính tính biểu thức Prefix / Postfix chỉ trong 1 lần quét $O(n)$',
          subtitle: 'Điểm dễ nhầm duy nhất: thứ tự Pop hai toán hạng của phép trừ (-) và chia (/)',
          narrative:
            'Điều kỳ diệu của ký pháp Ba Lan (Prefix) và Ba Lan ngược (Postfix) là ta chỉ cần **1 Stack lưu số** và quét đúng **1 lượt**:\n\n' +
            '### 1. Hậu tố (Postfix): Quét từ TRÁI → PHẢI\n' +
            '- Gặp số: `push(num)`.\n' +
            '- Gặp toán tử `op`: số nằm trên đỉnh Stack vừa vào sau chính là **toán hạng PHẢI `b`**, số nằm dưới là **toán hạng TRÁI `a`** ⇒ tính **`a op b`** rồi `push` lại!\n\n' +
            '### 2. Tiền tố (Prefix): Quét từ PHẢI → TRÁI\n' +
            '- Quét ngược từ cuối chuỗi về đầu chuỗi!\n' +
            '- Gặp số: `push(num)`.\n' +
            '- Gặp toán tử `op`: số nằm trên đỉnh Stack vừa đọc gần toán tử hơn chính là **toán hạng TRÁI `a`**, số thứ hai là **toán hạng PHẢI `b`** ⇒ tính **`a op b`** rồi `push` lại!\n\n' +
            '> **Mẹo chống sai dấu `-` và `/`:** Với Postfix, *Pop trước đặt sau* (`b = pop(); a = pop(); a - b`). Với Prefix, *Pop trước đặt trước* (`a = pop(); b = pop(); a - b`)!',
          codeTitle: 'eval_prefix_postfix.cpp — Tính giá trị biểu thức Postfix & Prefix',
          codeComplexity: 'Time O(n) · Space O(n)',
          code:
            'int evalPrefix(const vector<string>& tokens) {\n' +
            '  stack<int> st;\n' +
            '  // Quét từ PHẢI sang TRÁI cho biểu thức Tiền tố (Prefix)\n' +
            '  for (int i = (int)tokens.size() - 1; i >= 0; i--) {\n' +
            '    const string& tk = tokens[i];\n' +
            '    if (tk == "+" || tk == "-" || tk == "*" || tk == "/") {\n' +
            '      int a = st.top(); st.pop(); // Pop trước = toán hạng TRÁI\n' +
            '      int b = st.top(); st.pop(); // Pop sau   = toán hạng PHẢI\n' +
            '      if (tk == "+") st.push(a + b);\n' +
            '      else if (tk == "-") st.push(a - b);\n' +
            '      else if (tk == "*") st.push(a * b);\n' +
            '      else st.push(a / b);\n' +
            '    } else {\n' +
            '      st.push(stoi(tk));\n' +
            '    }\n' +
            '  }\n' +
            '  return st.top();\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 4', text: 'Vòng lặp chạy ngược `i = size - 1` về `0` là đặc trưng của Prefix; nếu là Postfix thì chạy xuôi `0 → size - 1`.' },
            { tag: 'Dòng 7–8', text: 'Nếu nhầm `b - a` thay vì `a - b` ở câu `CK201 Q12`, dấu kết quả sẽ bị lật ngược hoàn toàn!' }
          ],
          simWatch: 'Bấm chạy từng bước câu **CK201 Q12** (`- + * 8 - 3 12 * + 2 9 7 3`) ở bên phải: xem Stack gom từ phải sang trái `(+ 2 9 = 11)` → `(* 11 7 = 77)` → `(- 3 12 = -9)` → `(* 8 -9 = -72)` → `(+ -72 77 = 5)` → `(- 5 3 = 2)`!',
          simConfig: { mode: 'linear', linMode: 'prefix-eval', input: '- + * 8 - 3 12 * + 2 9 7 3', stepIdx: 0, title: 'CK201 Q12 — Tính Prefix từng bước (= 2)' },
          altSimConfigs: [
            { label: '🧮 Prefix CK201 Q12 (= 2)', cfg: { mode: 'linear', linMode: 'prefix-eval', input: '- + * 8 - 3 12 * + 2 9 7 3', stepIdx: 0, title: 'Prefix CK201 Q12 (= 2)' } },
            { label: '🧮 Postfix HK232 Q23 (= -14)', cfg: { mode: 'linear', linMode: 'postfix-eval', input: '1 2 + 3 * 15 3 / 6 + - 7 *', stepIdx: 0, title: 'Postfix HK232 Q23 (= -14)' } }
          ],
          checkpoint: {
            q: 'Với biểu thức tiền tố hợp lệ có đúng **6 toán tử hai ngôi**, phải có chính xác bao nhiêu toán hạng (con số)?',
            a: '**7 toán hạng** ($k$ toán tử hai ngôi luôn đi kèm $k + 1$ toán hạng). Quy tắc đếm này giúp bạn tách số chính xác ngay lập tức khi đề in chữ hơi sát nhau (như `3 12` trong CK201 Q12)!'
          },
          bridgeNext: 'Nếu Stack ưu tiên người đến sau (LIFO), thì hàng đợi công bằng như lập lịch CPU hay duyệt đồ thị theo chiều rộng BFS lại cần **vào trước ra trước (Queue — FIFO)**.'
        },
        {
          id: 'lin-5',
          stage: '🔄 Hàng đợi Vòng (Circular Queue)',
          title: 'Giải quyết bẫy "Đầy giả" trên mảng bằng Circular Queue',
          subtitle: 'Phép chia dư `(idx + 1) % capacity` biến mảng thẳng thành vòng tròn khép kín',
          narrative:
            'Nếu cài Queue trên mảng thẳng `A[0..m-1]`, mỗi lần `dequeue()` tăng `front++` và `enqueue()` tăng `rear++`. Sau vài lượt, `rear` chạm tới `m - 1` và báo "Đầy", dù các ô `0, 1, 2` ở đầu mảng đang bỏ trống hoàn toàn (**False Overflow**)!\n\n' +
            '### Phép toán Modulo biến mảng thành vòng tròn\n' +
            'Thay vì `rear++`, ta dùng phép xoay vòng:\n' +
            '- **`enqueue(x)`:** `rear = (rear + 1) % m; A[rear] = x; count++;`\n' +
            '- **`dequeue()`:** `front = (front + 1) % m; count--;`\n\n' +
            '### Điểm hay bị lừa trong đề thi\n' +
            '- Hoàn toàn bình thường khi **`rear < front`** (tức phần tử mới đã vòng quay lại các ô đầu mảng `0, 1...`)!\n' +
            '- Không thể kết luận hàng đợi đầy chỉ vì `rear == m - 1`; phải kiểm tra `count == m` (hoặc `(rear + 1) % m == front`).',
          codeTitle: 'circular_queue.cpp — Cài đặt Circular Queue O(1) không lãng phí ô nhớ',
          codeComplexity: 'enqueue / dequeue / front: O(1)',
          code:
            'class CircularQueue {\n' +
            '  int *arr, cap, frontIdx, rearIdx, count;\n' +
            'public:\n' +
            '  CircularQueue(int m) : cap(m), frontIdx(0), rearIdx(-1), count(0) {\n' +
            '    arr = new int[m];\n' +
            '  }\n' +
            '  bool enqueue(int x) {\n' +
            '    if (count == cap) return false;       // Đầy thật sự!\n' +
            '    rearIdx = (rearIdx + 1) % cap;        // Quay vòng về 0 nếu vượt cuối mảng\n' +
            '    arr[rearIdx] = x;\n' +
            '    count++;\n' +
            '    return true;\n' +
            '  }\n' +
            '  bool dequeue() {\n' +
            '    if (count == 0) return false;\n' +
            '    frontIdx = (frontIdx + 1) % cap;\n' +
            '    count--;\n' +
            '    return true;\n' +
            '  }\n' +
            '};',
          codeNotes: [
            { tag: 'Biến count', text: 'Lưu thêm 1 biến `count` giúp phân biệt cực dễ giữa trạng thái Rỗng (`count == 0`) và Đầy (`count == cap`), tránh phải hy sinh 1 ô trống.' },
            { tag: 'Công thức nhanh', text: 'Nếu đề chỉ cho `front` và `rear` (không rỗng), số phần tử là `(rear - front + m) % m + 1`.' }
          ],
          simWatch: 'Bấm từng bước trên mảng 6 ô của **CK171 Q1** ở bên phải: quan sát thẻ `R` (rear) nhảy từ ô `[5]` vòng sang `[0]` → `[1]` → `[2]` trong khi `F` (front) trượt từ `[2]` sang `[4]`!',
          simConfig: { mode: 'linear', linMode: 'circular-queue', input: 'deq, deq, enq 5, enq 2, enq 6', param: '6;2;5;3,5,1,8', stepIdx: 0, title: 'CK171 Q1 — Circular Queue quay vòng front/rear' },
          checkpoint: {
            q: 'Circular Queue kích thước `m = 8` đang có `front = 5`, `rear = 2` (không rỗng). Hỏi hiện có bao nhiêu phần tử đang nằm trong hàng đợi?',
            a: 'Các ô đang chứa dữ liệu là `5, 6, 7, 0, 1, 2` ⇒ tổng cộng **`6` phần tử**! Kiểm tra bằng công thức: `(2 - 5 + 8) % 8 + 1 = 5 + 1 = 6`.'
          },
          bridgeNext: '**Kết nối sang Bài 3:** Ta đã lưu trữ được dãy dữ liệu trong mảng/danh sách. Nhưng một dãy số lộn xộn rất khó tìm kiếm và xử lý ⇒ ta bước vào chương lớn đầu tiên về giải thuật: **Sắp xếp (Sorting)**!'
        }
      ]
    },

    /* ======================================================================
       BÀI 3: GIẢI THUẬT SẮP XẾP (SORTING)
       ====================================================================== */
    {
      id: 'sorting',
      number: 3,
      icon: '📊',
      title: 'Bài 3: Sắp xếp — Từ O(n²) sơ cấp đến Shell, Merge & QuickSort',
      shortTitle: '3. Sắp xếp (Sorting)',
      examTopic: 'sorting',
      overview: 'Hiểu bản chất bất biến của từng giải thuật sắp xếp, lý do Insertion Sort bị kẹt ở O(n²), cách Shell Sort bẻ gãy nghịch thế và sức mạnh chia để trị của Merge Sort & QuickSort.',
      steps: [
        {
          id: 'srt-1',
          stage: '🌱 3 Tiêu chí & Thuật toán O(n²)',
          title: 'Bất biến của Selection Sort vs Insertion Sort & Tính ổn định (Stability)',
          subtitle: 'Tại sao Insertion Sort vượt trội Selection Sort trên mảng gần như đã sắp xếp?',
          narrative:
            "### 0. Bài toán Sắp xếp & 3 tiêu chí đánh giá\nCho mảng `a[0..n-1]`, nhiệm vụ là sắp xếp lại các phần tử theo thứ tự **tăng dần** (hoặc giảm dần). Khi đánh giá một thuật toán sắp xếp, ta luôn soi **3 tiêu chí**:\n1. **Độ phức tạp thời gian** (Best / Average / Worst Case).\n2. **Bộ nhớ phụ:** **In-place** $O(1)$ (sắp ngay trên mảng gốc) hay tốn mảng phụ $O(n)$.\n3. **Tính ổn định (Stable):** Nếu 2 phần tử bằng khóa (VD: sinh viên `(An, 8)` đứng trước `(Bình, 8)`), sau khi sắp xếp **`(An, 8)` vẫn bắt buộc đứng trước `(Bình, 8)`**.\n\n### 1. Selection Sort — Sắp xếp Chọn trực tiếp\n- **Ý tưởng & cách làm từng bước:** Chia mảng thành phần **đã chốt** `[0..i-1]` và **chưa xét** `[i..n-1]`. Với mỗi `i = 0 .. n-2`:\n  1. Quét toàn bộ đoạn `[i..n-1]` để tìm vị trí `minIdx` chứa **phần tử nhỏ nhất**.\n  2. Hoán đổi **`swap(a[i], a[minIdx])`** (mỗi pass chỉ **tối đa 1 lần swap!**).\n- **Ví dụ truy vết tay `[29, 10, 14, 37, 13]`:**\n  - Pass 1 (`i=0`): min là `10` → đổi `29 ↔ 10` ⇒ **`[10 | 29, 14, 37, 13]`**.\n  - Pass 2 (`i=1`): min là `13` → đổi `29 ↔ 13` ⇒ **`[10, 13 | 14, 37, 29]`**.\n  - Pass 3 (`i=2`): min là `14` → giữ nguyên ⇒ **`[10, 13, 14 | 37, 29]`**.\n  - Pass 4 (`i=3`): min là `29` → đổi `37 ↔ 29` ⇒ **`[10, 13, 14, 29, 37]`**!\n- **Tính chất:** Dù mảng đã tăng dần sẵn vẫn quét hết phần còn lại ⇒ **Best = Avg = Worst = $\\Theta(n^2)$**, In-place $O(1)$, **KHÔNG ổn định** (đổi chỗ nhảy xa).\n\n### 2. Insertion Sort — Sắp xếp Chèn trực tiếp (như xếp bài trên tay)\n- **Ý tưởng & cách làm từng bước:** Coi `a[0]` đã sắp. Với mỗi `i = 1 .. n-1`:\n  1. Rút `key = a[i]` (lá bài mới cần chèn).\n  2. Dịch các phần tử lớn hơn `key` ở đoạn `[0..i-1]` **sang phải 1 ô** (`a[j+1] = a[j]`).\n  3. Đặt **`key`** vào đúng khe trống (`a[j+1] = key`).\n- **Ví dụ truy vết tay `[29, 10, 14, 37, 13]`:**\n  - Pass 1 (`key=10`): đẩy `29` sang phải, chèn `10` ⇒ **`[10, 29 | 14, 37, 13]`**.\n  - Pass 2 (`key=14`): đẩy `29` sang phải, chèn `14` ⇒ **`[10, 14, 29 | 37, 13]`**.\n  - Pass 3 (`key=37`): `29 <= 37` → **dừng ngay!** ⇒ **`[10, 14, 29, 37 | 13]`**.\n  - Pass 4 (`key=13`): đẩy `37, 29, 14` sang phải, chèn `13` ⇒ **`[10, 13, 14, 29, 37]`**!\n- **Tính chất:** Khi mảng gần tăng dần, vòng `while` dừng ngay ⇒ **Best = $O(n)$**, Avg/Worst = $O(n^2)$, In-place $O(1)$, **ỔN ĐỊNH tuyệt đối**.\n\n### 3. Bubble Sort — Sắp xếp Nổi bọt\n- **Cách làm:** Lặp qua từng cặp kề nhau `(a[j], a[j+1])`, nếu **`a[j] > a[j+1]`** thì đổi chỗ. Sau Pass 1, phần tử **LỚN NHẤT** trôi về cuối mảng (`a[n-1]`).\n  - VD `[29, 10, 14, 37, 13]` sau Pass 1 ⇒ **`[10, 14, 29, 13 | 37]`** (`37` chốt cuối!).\n- **Tính chất:** Thêm cờ `swapped` giúp **Best = $O(n)$** (dừng khi cả lượt không có swap nào), Avg/Worst = $O(n^2)$, In-place $O(1)$, **ỔN ĐỊNH** (chỉ đổi khi `>`, không đổi khi `==`).",
          codeTitle: 'insertion_vs_selection.cpp — Chèn trực tiếp (Stable, Adaptive O(n))',
          codeComplexity: 'Best O(n) · Worst O(n²) · Space O(1) · Stable',
          code:
            'void insertionSort(int a[], int n) {\n' +
            '  for (int i = 1; i < n; i++) {\n' +
            '    int key = a[i];             // Rút quân bài thứ i\n' +
            '    int j = i - 1;\n' +
            '    // Chú ý dùng \'>\' (KHÔNG dùng \'>=\') để đảm bảo tính ỔN ĐỊNH!\n' +
            '    while (j >= 0 && a[j] > key) {\n' +
            '      a[j + 1] = a[j];          // Dịch sang phải 1 ô\n' +
            '      j--;\n' +
            '    }\n' +
            '    a[j + 1] = key;             // Đặt key vào khe trống\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 6', text: 'Điều kiện `a[j] > key` (nghiêm ngặt) đảm bảo nếu `a[j] == key` thì dừng ngay → giữ đúng thứ tự gốc (Stable).' },
            { tag: 'Đếm nghịch thế', text: 'Số lần dịch chuyển trong Insertion Sort bằng đúng **số cặp nghịch thế** (cặp `i < j` mà `a[i] > a[j]`) của mảng!' }
          ],
          simWatch: 'Bấm chạy mô phỏng Insertion Sort bên phải: thấy rõ các thanh màu xanh lá phía trái mở rộng dần thành đoạn đã sắp xếp. Thử chuyển sang **Selection Sort** để thấy nó vẫn quét đủ số so sánh dù mảng đã gần tăng!',
          simConfig: { mode: 'sort', algo: 'insertion', arr: '12, 11, 13, 5, 6, 7', stepIdx: 0, title: 'Insertion Sort — Chèn quân bài vào đoạn đầu' },
          altSimConfigs: [
            { label: '🃏 Insertion Sort', cfg: { mode: 'sort', algo: 'insertion', arr: '12, 11, 13, 5, 6, 7', stepIdx: 0, title: 'Insertion Sort (Adaptive, Stable)' } },
            { label: '🎯 Selection Sort', cfg: { mode: 'sort', algo: 'selection', arr: '64, 25, 12, 22, 11', stepIdx: 0, title: 'Selection Sort (Luôn Θ(n²))' } },
            { label: '🫧 Bubble Sort', cfg: { mode: 'sort', algo: 'bubble', arr: '5, 1, 4, 2, 8', stepIdx: 0, title: 'Bubble Sort có cờ dừng sớm' } }
          ],
          checkpoint: {
            q: 'Một mảng $n$ phần tử đã được sắp xếp tăng dần sẵn. Thuật toán nào trong 4 cái sau VẪN tốn $O(n^2)$: Insertion Sort, Bubble Sort (có cờ dừng), Merge Sort, Selection Sort?',
            a: '**Selection Sort**! (Còn Insertion & Bubble có cờ chỉ tốn $O(n)$, Merge Sort tốn $O(n \\log n)$.)'
          },
          bridgeNext: 'Insertion Sort bị chậm ở $O(n^2)$ vì mỗi lần dịch chỉ sửa được **1 nghịch thế liền kề**. Làm sao sửa các nghịch thế ở rất xa nhau chỉ trong vài bước nhảy?'
        },
        {
          id: 'srt-2',
          stage: '🧱 Đột phá Khoảng cách — Shell Sort',
          title: 'Shell Sort: Đưa phần tử đi xa bằng bước nhảy `gap` giảm dần',
          subtitle: 'Bản nâng cấp thiên tài của Insertion Sort — cực kỳ hay ra trắc nghiệm trạng thái sau từng pass',
          narrative:
            "### 1. Shell Sort là gì & tại sao cần ra đời?\nTrong **Insertion Sort**, nếu số nhỏ nhất `1` đang nằm tận cuối mảng `a[n-1]`, nó phải bò từng ô một sang trái mất `n - 1` bước. Donald Shell nâng cấp Insertion Sort bằng khái niệm **`gap`-sorted**: một mảng là **`gap`-sorted** khi mọi dãy con gồm các phần tử cách đều nhau `gap` chỉ số (`{0, gap, 2*gap...}`, `{1, 1+gap...}`) đều đã tăng dần.\n\n### 2. Cách làm từng bước của Shell Sort\nChọn một dãy bước nhảy `gap` giảm dần và **luôn kết thúc bằng `gap = 1`** (VD: `n/2 → n/4 → ... → 1`, hoặc `3 → 1`, hoặc dãy Knuth `1, 4, 13, 40...`):\n1. Với mỗi giá trị `gap`, tách logic mảng thành **`gap` nhóm con xen kẽ** cách nhau đúng `gap` ô.\n2. Chạy **Insertion Sort độc lập** trên từng nhóm con đó (các số nhỏ \"nhảy cóc\" rất xa về đầu mảng!).\n3. Giảm `gap` rồi lặp lại. Vòng cuối **`gap = 1`** chính là Insertion Sort bình thường — nhưng lúc này mảng đã **gần như có thứ tự** nên chạy cực nhanh!\n\n### 3. Ví dụ truy vết tay (CK231 Q20): `[23, 12, 1, 8, 34, 54, 2, 3]` với `gaps = 3, 1`\n- **Pass `gap = 3`** (chia 3 nhóm theo `i % 3`):\n  - Nhóm 0 (`i = 0, 3, 6`): `{23, 8, 2}` → sắp tăng ⇒ **`{2, 8, 23}`**.\n  - Nhóm 1 (`i = 1, 4, 7`): `{12, 34, 3}` → sắp tăng ⇒ **`{3, 12, 34}`**.\n  - Nhóm 2 (`i = 2, 5`): `{1, 54}` → giữ nguyên **`{1, 54}`**.\n  - Ghép lại sau `gap = 3`: **`[2, 3, 1, 8, 12, 54, 23, 34]`** (thấy `2, 3, 1` đã bay hẳn về đầu!).\n- **Pass `gap = 1`:** Chạy Insertion Sort nhẹ nhàng ⇒ **`[1, 2, 3, 8, 12, 23, 34, 54]`**!\n\n> **Tính chất:** In-place $O(1)$, **KHÔNG ổn định (Unstable)** vì đổi chỗ nhảy cách `gap` ô; độ phức tạp khoảng $O(n^{1.25})$ đến $O(n^{1.5})$ tùy dãy `gap` (Worst-Case với `n/2` là $O(n^2)$).",
          codeTitle: 'shell_sort.cpp — Insertion Sort tổng quát theo bước nhảy gap',
          codeComplexity: 'Avg ~O(n^1.3 – n^1.5) · Space O(1) · Unstable',
          code:
            'void shellSort(int a[], int n, const vector<int>& gaps) {\n' +
            '  for (int gap : gaps) {                  // VD: gaps = {3, 1} hoặc {5, 3, 1}\n' +
            '    for (int i = gap; i < n; i++) {\n' +
            '      int key = a[i], j = i - gap;\n' +
            '      // So sánh & dịch theo sải chân gap thay vì 1!\n' +
            '      while (j >= 0 && a[j] > key) {\n' +
            '        a[j + gap] = a[j];\n' +
            '        j -= gap;\n' +
            '      }\n' +
            '      a[j + gap] = key;\n' +
            '    }\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 3–10', text: 'So sánh với code Insertion Sort ở Chặng 1: chỉ cần thay mọi con số `1` bằng `gap` là ta có ngay Shell Sort!' },
            { tag: 'Mẹo làm đề', text: 'Khi giải tay bài Shell Sort (VD `gap = 3`), hãy khoanh 3 nhóm chỉ số `{0,3,6...}`, `{1,4,7...}`, `{2,5,8...}`, sắp tăng dần riêng từng nhóm rồi ghép lại đúng chỉ số!' }
          ],
          simWatch: 'Xem mô phỏng Shell Sort (`CK231 Q20`, `gaps = 3, 1`) bên phải: bảng Pass ở dưới cho thấy ngay trạng thái mảng sau khi xong `gap = 3` trước khi bước vào `gap = 1`!',
          simConfig: { mode: 'sort', algo: 'shell', arr: '23, 12, 1, 8, 34, 54, 2, 3', gaps: '3, 1', stepIdx: 0, title: 'Shell Sort (CK231 Q20 — gaps = 3, 1)' },
          checkpoint: {
            q: 'Tại sao bước nhảy cuối cùng trong chuỗi `gaps` của Shell Sort **BẮT BUỘC phải là `1`**?',
            a: 'Vì chỉ khi `gap = 1` thì mọi phần tử liền kề mới được so sánh với nhau, đảm bảo tính đúng đắn 100% mảng đầu ra hoàn toàn có thứ tự!'
          },
          bridgeNext: 'Để đảm bảo toán học vững chắc **$O(n \\log n)$** trong mọi trường hợp, ta chuyển sang vũ khí mạnh nhất của ngành giải thuật: **Chia để trị (Divide & Conquer)** với Merge Sort và QuickSort!'
        },
        {
          id: 'srt-3',
          stage: '⚙️ Chia để trị An toàn — Merge Sort',
          title: 'Merge Sort: Chia đôi cân bằng & Trộn tuyến tính O(n)',
          subtitle: 'Độ phức tạp chắc chắn Θ(n log n) mọi trường hợp, ổn định và tối ưu cho Linked List',
          narrative:
            "### 1. Merge Sort là gì? (Nguyên lý Chia để trị)\n**Merge Sort** là thuật toán sắp xếp theo chiến lược **Divide & Conquer (Chia để trị)** — không sắp trực tiếp trên mảng lớn mà **liên tục cắt đôi mảng** cho tới khi mỗi mảng con chỉ còn **1 phần tử** (hiển nhiên đã có thứ tự!), rồi **trộn dần các cặp mảng đã sắp lại** thành mảng lớn có thứ tự.\n\n### 2. Cách làm từng bước trên mảng `[38, 27, 43, 3]`\n1. **Pha Chia (Divide — cắt đôi tại `mid = lo + (hi - lo) / 2`):**\n   - `[38, 27, 43, 3]` → `[38, 27]` và `[43, 3]`.\n   - Cắt tiếp → **`[38]`, `[27]`, `[43]`, `[3]`** (mỗi mảng 1 phần tử ⇒ dừng đệ quy!).\n2. **Pha Trộn `merge(L, R)` (Combine — tuyến tính $O(n)$):** Dùng **2 con trỏ `i` (đầu `L`), `j` (đầu `R`)** và biến ghi **`k` (đầu mảng kết quả `out`)**:\n   - Chừng nào cả `i < L.size()` và `j < R.size()`: so sánh `L[i]` với `R[j]`; **nếu `L[i] <= R[j]`** thì ghi `L[i++]` vào `out[k++]`, ngược lại ghi `R[j++]`.\n   - Khi 1 bên hết trước: **vét toàn bộ phần tử còn dư** của bên kia chép nối vào cuối `out`!\n   - Ví dụ trộn `[27, 38]` và `[3, 43]`: `3 < 27` (ghi `3`) → `27 < 43` (ghi `27`) → `38 < 43` (ghi `38`) → vét dư `43` ⇒ **`[3, 27, 38, 43]`**!\n\n### 3. Phương trình truy hồi (Master Theorem Case 2):\n$$T(n) = 2T(n/2) + \\Theta(n) \\implies \\mathbf{\\Theta(n \\log n)} \\text{ (Best = Avg = Worst!)}$$\n\n### 4. Hai ưu điểm nổi bật & nhược điểm bộ nhớ\n- **Ổn định tuyệt đối:** Nhờ dấu **`<=`** khi `L[i] == R[j]`, phần tử bên trái luôn được lấy trước.\n- **Tối ưu cho Linked List:** Trộn 2 danh sách liên kết chỉ cần đổi con trỏ `next`, **không tốn mảng phụ $O(n)$** (nhược điểm khi chạy trên mảng là tốn **$O(n)$** bộ nhớ phụ!).",
          codeTitle: 'merge_sort.cpp — Trộn hai mảng đã sắp & giữ tính Ổn định',
          codeComplexity: 'Best/Avg/Worst Θ(n log n) · Space O(n) · Stable',
          code:
            'void merge(int a[], int lo, int mid, int hi) {\n' +
            '  vector<int> L(a + lo, a + mid + 1);\n' +
            '  vector<int> R(a + mid + 1, a + hi + 1);\n' +
            '  size_t i = 0, j = 0; int k = lo;\n' +
            '  while (i < L.size() && j < R.size()) {\n' +
            '    if (L[i] <= R[j]) a[k++] = L[i++]; // Dấu <= bảo toàn tính ỔN ĐỊNH!\n' +
            '    else              a[k++] = R[j++];\n' +
            '  }\n' +
            '  while (i < L.size()) a[k++] = L[i++];\n' +
            '  while (j < R.size()) a[k++] = R[j++];\n' +
            '}\n' +
            'void mergeSort(int a[], int lo, int hi) {\n' +
            '  if (lo >= hi) return;\n' +
            '  int mid = lo + (hi - lo) / 2;\n' +
            '  mergeSort(a, lo, mid);\n' +
            '  mergeSort(a, mid + 1, hi);\n' +
            '  merge(a, lo, mid, hi);\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 6', text: 'Nếu viết `<` thay vì `<=`, khi 2 phần tử bằng nhau nó sẽ lấy bên phải trước ⇒ phá vỡ tính ổn định!' },
            { tag: 'Đánh đổi RAM', text: 'Điểm trừ duy nhất trên mảng là cần thêm bộ nhớ phụ $O(n)$ cho `L, R` (không In-place).' }
          ],
          simWatch: 'Theo dõi quá trình trộn từng mảng con ở bên phải: các đoạn 2 → 4 → 7 phần tử liên tục hợp nhất gọn gàng thành mảng tăng dần.',
          simConfig: { mode: 'sort', algo: 'merge', arr: '38, 27, 43, 3, 9, 82, 10', stepIdx: 0, title: 'Merge Sort — Chia đôi & Trộn O(n log n)' },
          checkpoint: {
            q: 'Nếu Merge Sort mất 30 giây để sắp xếp mảng 64 phần tử ($64 \\log_2 64 = 384$), cần kích thước $n$ bao nhiêu để mất 6 phút (360 giây = gấp 12 lần)?',
            a: 'Cần $n \\log_2 n = 12 \\times 384 = 4608$. Kiểm tra $n = 512$: $512 \\times \\log_2(512) = 512 \\times 9 = 4608$ ⇒ chính xác **`n = 512`** (Quiz Sorting ThS. Bảo Duy)!'
          },
          bridgeNext: 'Merge Sort phải tốn thêm mảng phụ $O(n)$ để trộn ở bước *Combine*. Liệu ta có thể làm việc nặng ở bước **Divide (Phân hoạch tại chỗ $O(1)$ RAM)** rồi khỏi cần trộn không? Đó chính là **QuickSort**!'
        },
        {
          id: 'srt-4',
          stage: '⚡ Chia để trị Tại chỗ — QuickSort',
          title: 'QuickSort & Giải phẫu 2 kiểu Phân hoạch: Hoare vs Lomuto',
          subtitle: 'Bất biến phân hoạch, bẫy Worst-Case O(n²) và cách nhận diện ứng cử viên Pivot',
          narrative:
            "### 1. QuickSort là gì? (Tổng quan 3 bước)\n**QuickSort** cũng dùng **Chia để trị** nhưng ngược lại với Merge Sort: thay vì chia mù rồi trộn nặng, QuickSort làm **phần việc chính ngay ở pha CHIA** nhờ hàm **`partition()`**:\n1. **Chọn 1 phần tử chốt (`pivot`).**\n2. **Phân hoạch (Partition) trong $O(n)$:** Sắp xếp lại mảng tại chỗ sao cho mọi phần tử **bên trái `<= pivot`**, mọi phần tử **bên phải `>= pivot`**.\n3. **Đệ quy:** Gọi QuickSort tiếp cho nửa trái và nửa phải (không cần bước trộn!).\n\n### 2. Hai cách cài đặt Partition hay thi ở HCMUT\n- **Lomuto Partition (`pivot = a[hi]` — quét 1 chiều):**\n  - Khởi tạo `i = lo - 1` (biên cuối vùng `<= pivot`).\n  - Duyệt `j` từ `lo` đến `hi - 1`: nếu **`a[j] <= pivot`** thì tăng `i++` rồi `swap(a[i], a[j])`.\n  - Cuối vòng lặp: `swap(a[i + 1], a[hi])` ⇒ `pivot` rơi vào **đúng vị trí cuối cùng `p = i + 1`**. Đệ quy **`[lo..p-1]`** và **`[p+1..hi]`**.\n  - *Ví dụ `[10, 80, 30, 90, 40, 70]` (`pivot=70`):* `10, 30, 40` được dồn trái → cuối pass đổi `80 ↔ 70` ⇒ **`[10, 30, 40, 70, 90, 80]`** (`70` chốt tại index 3!).\n- **Hoare Partition (`pivot = a[lo]` hoặc `a[mid]` — chuẩn HCMUT, 2 đầu chạy vào):**\n  - Đặt `i = lo - 1`, `j = hi + 1`. Lặp vô hạn: tăng `i` đến khi `a[i] >= pivot`; giảm `j` đến khi `a[j] <= pivot`; nếu `i >= j` thì **trả về `j`**; ngược lại `swap(a[i], a[j])`.\n  - **Bẫy cực hay sai:** Với Hoare, `pivot` **chưa chắc** nằm tại `j`! Phải đệ quy **`[lo..j]`** và **`[j+1..hi]`** (ít swap hơn Lomuto ~3×!).\n\n### 3. Mẹo nhận diện Pivot (Đề CK182 E1)\nMột phần tử `a[i]` có thể là Pivot sau 1 lượt phân hoạch **khi và chỉ khi**:\n$$\\max(a[0..i-1]) \\le a[i] \\le \\min(a[i+1..n-1])$$\n\n### 4. Độ phức tạp & 3 cách cải tiến chống Worst-Case $O(n^2)$\n- **Trung bình:** $O(n \\log n)$ (In-place, bộ nhớ Stack $O(\\log n)$, **KHÔNG ổn định**).\n- **Xấu nhất ($O(n^2)$):** Khi pivot luôn là Min hoặc Max (VD mảng tăng dần sẵn mà chọn `a[lo]`).\n- **Cải tiến (Đề CK182 E3):** ① Chọn **Random / Median-of-Three**, ② Hybrid **Insertion Sort** khi đoạn nhỏ (`< 16`), ③ **3-Way Partition** khi nhiều phần tử trùng ($M \\ll N$).",
          codeTitle: 'quicksort_hoare.cpp — Hoare Partition với Pivot = a[(lo + hi) / 2]',
          codeComplexity: 'Avg O(n log n) · Worst O(n²) · Space O(log n) · Unstable',
          code:
            'void quickSortHoareMid(int a[], int lo, int hi) {\n' +
            '  if (lo >= hi) return;\n' +
            '  int pivot = a[(lo + hi) / 2]; // Chọn phần tử giữa (tránh worst-case mảng tăng)\n' +
            '  int i = lo, j = hi;\n' +
            '  while (i <= j) {\n' +
            '    while (a[i] < pivot) i++;   // Tìm phần tử bên trái >= pivot\n' +
            '    while (a[j] > pivot) j--;   // Tìm phần tử bên phải <= pivot\n' +
            '    if (i <= j) {\n' +
            '      swap(a[i], a[j]);\n' +
            '      i++; j--;\n' +
            '    }\n' +
            '  }\n' +
            '  if (lo < j) quickSortHoareMid(a, lo, j);\n' +
            '  if (i < hi) quickSortHoareMid(a, i, hi);\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 3', text: 'Lưu **GIÁ TRỊ** `pivot` chứ không lưu chỉ số, vì phần tử ở giữa có thể bị hoán đổi sang chỗ khác trong lúc phân hoạch!' },
            { tag: 'Dòng 13–14', text: 'Kết thúc vòng `while`, mảng tách thành `[lo..j]` và `[i..hi]` (không hề bỏ qua phần tử giữa như Lomuto).' }
          ],
          simWatch: 'Chạy từng bước **CK221 Q38** (`quick-mid`) ở bên phải: quan sát thanh màu tím (Pivot) và bảng Pass bên dưới! Dùng nút chuyển nhanh để so sánh 3 biến thể **Hoare `a[N/2]`**, **Hoare `a[low]`**, và **Lomuto `a[high]`**.',
          simConfig: { mode: 'sort', algo: 'quick-mid', arr: '22, 67, 13, 99, 4, 35, 44, 64, 17, 18', stepIdx: 0, title: 'QuickSort Hoare a[N/2] (CK221 Q38/50)' },
          altSimConfigs: [
            { label: '⚡ Hoare a[N/2]', cfg: { mode: 'sort', algo: 'quick-mid', arr: '22, 67, 13, 99, 4, 35, 44, 64, 17, 18', stepIdx: 0, title: 'Hoare a[N/2] (CK221 Q38)' } },
            { label: '⚡ Hoare a[low]', cfg: { mode: 'sort', algo: 'quick-first', arr: '42, 23, 74, 11, 65, 58, 94, 36, 99, 87', stepIdx: 0, title: 'Hoare a[low] (CK193 Q6)' } },
            { label: '⚡ Lomuto a[high]', cfg: { mode: 'sort', algo: 'quick-last', arr: '10, 80, 30, 90, 40, 50, 70', stepIdx: 0, title: 'Lomuto a[high] (CK182 E3)' } }
          ],
          checkpoint: {
            q: 'Cho mảng sau 1 lượt phân hoạch: `[1, 4, 3, 6, 5, 7, 10, 8, 20, 19, 25]`. Số `7` có thể là Pivot không? Còn số `6` thì sao?',
            a: '• Số **`7`**: max bên trái `{1,4,3,6,5} = 6 ≤ 7` và min bên phải `{10,8,20,19,25} = 8 ≥ 7` ⇒ **CÓ thể là Pivot!**\n• Số **`6`**: bên phải có `5 < 6` ⇒ **KHÔNG thể là Pivot!**'
          },
          bridgeNext: 'Ta đã có QuickSort nhanh thực tế, Merge Sort ổn định chắc chắn $O(n \\log n)$, và sắp tới ở Bài 8 có thêm Heap Sort $O(1)$ bộ nhớ phụ. Hãy chốt lại bức tranh toàn cảnh sắp xếp!'
        },
        {
          id: 'srt-5',
          stage: '🔗 Tổng kết & Chọn Thuật toán',
          title: 'Giới hạn lý thuyết Ω(n log n) & Bản đồ chọn Thuật toán Sắp xếp',
          subtitle: 'Không thuật toán sắp xếp dựa trên so sánh nào phá nổi ngưỡng Ω(n log n)',
          narrative:
            "### 1. Heap Sort làm việc như thế nào? ($O(n \\log n)$, In-place $O(1)$)\n**Heap Sort** tận dụng cấu trúc **Max-Heap** (nút cha luôn `>=` 2 con, nên phần tử **lớn nhất luôn nằm ở gốc `a[0]`**):\n1. **Pha 1 — Build Max-Heap ($O(n)$):** Dùng Floyd (`for i = n/2 - 1` về `0`, gọi `reHeapDown(i)`) biến mảng bất kỳ thành Max-Heap.\n2. **Pha 2 — Rút dần Max ra cuối mảng ($O(n \\log n)$):** Lặp `end` từ `n - 1` về `1`:\n   - Đổi chỗ gốc **`swap(a[0], a[end])`** (chốt phần tử lớn nhất vào đúng vị trí cuối!).\n   - Giảm kích thước Heap còn `end`, rồi gọi **`reHeapDown(0)`** để đưa phần tử lớn nhất tiếp theo lên gốc `a[0]`.\n- *Tính chất:* Đảm bảo **$O(n \\log n)$ mọi trường hợp** + **In-place $O(1)$**, nhưng **KHÔNG ổn định**.\n\n### 2. Tại sao mọi thuật toán sắp xếp SO SÁNH đều chạm trần $\\Omega(n \\log n)$?\nMột mảng $n$ phần tử phân biệt có $n!$ hoán vị khả dĩ. Mỗi phép so sánh `a < b` chỉ trả về Đúng/Sai (chia đôi không gian khả năng — 1 bit). Cây quyết định nhị phân phải có ít nhất $n!$ lá ⇒ chiều cao tối thiểu (số so sánh xấu nhất):\n$$\\log_2(n!) \\approx n \\log_2 n - 1.44n = \\mathbf{\\Omega(n \\log n)}$$\n\n### 3. Làm sao phá trần $\\Omega(n \\log n)$? (Sắp xếp KHÔNG so sánh)\n- **Counting Sort ($O(n + k)$):** Khi khóa là số nguyên trong miền nhỏ `[0..k]`, **đếm tần suất** xuất hiện mỗi giá trị rồi cộng dồn vị trí (tốn RAM $O(k)$, **Ổn định**!).\n- **Radix Sort ($O(d \\cdot (n + b))$):** Sắp số có $d$ chữ số (cơ số $b=10$) **từ chữ số hàng đơn vị lên cao nhất (LSD)** bằng Counting Sort ở mỗi lượt (**Ổn định**!).\n\n### 4. Bản đồ tổng kết chọn Thuật toán Sắp xếp\n| Thuật toán | Best | Avg | Worst | Space | Stable | Khi nào dùng? |\n|---|---|---|---|---|---|---|\n| **Insertion** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Có** | Mảng nhỏ ($n < 32$) hoặc gần tăng |\n| **Selection** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Không | Khi chi phí **hoán đổi** cực đắt (tối đa $n-1$ swap) |\n| **Bubble** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Có** | Học thuật / mảng gần tăng cực nhỏ |\n| **Shell** | $O(n \\log n)$ | $O(n^{1.3})$ | $O(n^2)$ | $O(1)$ | Không | Nhúng/RAM hạn hẹp, code cực gọn |\n| **Merge** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | $O(n)$ | **Có** | Cần **Stable**, sắp **Linked List**, External Sort |\n| **Quick** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n^2)$ | $O(\\log n)$ | Không | Nhanh nhất thực tế trên mảng (Cache-friendly) |\n| **Heap** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | **$O(1)$** | Không | Đảm bảo $O(n \\log n)$ + In-place tuyệt đối |\n| **Counting/Radix** | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | **Có** | Số nguyên miền hẹp / cố định chữ số |",
          codeTitle: 'hybrid_sort_insight.cpp — Bí mật của std::sort (IntroSort)',
          codeComplexity: 'Worst O(n log n) · In-place · Siêu nhanh thực tế',
          code:
            '// Thư viện C++ std::sort kết hợp sức mạnh của 3 thuật toán:\n' +
            '// 1. Bắt đầu bằng QuickSort (tận dụng Cache Locality siêu nhanh).\n' +
            '// 2. Nếu độ sâu đệ quy vượt 2 * log2(n) -> chuyển ngay sang HeapSort\n' +
            '//    để tiêu diệt hoàn toàn Worst-Case O(n^2)!\n' +
            '// 3. Khi mảng con nhỏ (n <= 16) -> chốt bằng Insertion Sort!',
          codeNotes: [
            { tag: 'Ứng dụng thực tế', text: 'Python và Java dùng **TimSort** (Merge Sort + Insertion Sort) vì cần tính **Ổn định (Stable)** cho sắp xếp đa khóa!' }
          ],
          simWatch: 'Xem Heap Sort chạy trên mảng bên phải: giai đoạn 1 dựng Max-Heap $O(n)$, giai đoạn 2 liên tục đổi đỉnh lớn nhất ra cuối mảng và `ReHeapDown`!',
          simConfig: { mode: 'sort', algo: 'heap', arr: '4, 10, 3, 5, 1, 8, 2', stepIdx: 0, title: 'Heap Sort — In-place O(n log n)' },
          checkpoint: {
            q: 'Một đề bài yêu cầu sắp xếp danh sách sinh viên theo **Điểm giảm dần**, nhưng các sinh viên bằng điểm phải giữ nguyên thứ tự tên ABC có sẵn. Thuật toán $O(n \\log n)$ nào thỏa mãn?',
            a: '**Merge Sort**! Vì QuickSort và Heap Sort đều KHÔNG ổn định nên có thể làm xáo trộn thứ tự tên ABC của các sinh viên cùng điểm.'
          },
          bridgeNext: '**Kết nối sang Bài 4:** Khi dữ liệu đã có thứ tự, ta có thể tìm kiếm trong $O(\\log n)$ hoặc $O(\\log \\log n)$ — và thậm chí phá vỡ luôn giới hạn logarit bằng **Bảng Băm (Hash Table) $O(1)$**!'
        }
      ]
    },

    /* ======================================================================
       BÀI 4: TÌM KIẾM & BẢNG BĂM (SEARCHING & HASH TABLE)
       ====================================================================== */
    {
      id: 'hashing',
      number: 4,
      icon: '🔍',
      title: 'Bài 4: Tìm kiếm (Binary, Jump, Interpolation) & Bảng Băm O(1)',
      shortTitle: '4. Tìm kiếm & Bảng Băm',
      examTopic: 'hashing',
      overview: 'Đi từ nghệ thuật thu hẹp không gian tìm kiếm (Binary / Jump / Interpolation) đến cuộc cách mạng ánh xạ khóa trực tiếp bằng Hash Table và phân tích gom cụm.',
      steps: [
        {
          id: 'hsh-1',
          stage: '🌱 Thu hẹp Không gian Tìm kiếm',
          title: 'Binary Search (Bất biến biên & Lỗi low < high) vs Jump Search',
          subtitle: 'Mỗi phép so sánh loại bỏ nửa mảng — và tại sao lỗi 1 ký tự `<=` thành `<` làm sai cả thuật toán',
          narrative:
            'Trên mảng chưa sắp xếp, tìm kiếm tuyến tính (Linear Search) phải kiểm tra từng phần tử trong $O(n)$. Khi mảng **đã sắp xếp tăng dần**, ta có hai chiến lược cắt giảm không gian:\n\n' +
            '### 1. Binary Search ($O(\\log_2 n)$)\n' +
            'Bất biến: *nếu `x` tồn tại trong mảng, nó chắc chắn nằm trong đoạn đóng `[lo, hi]`*.\n' +
            '- Tính `mid = lo + (hi - lo) / 2` (tránh tràn số nguyên `lo + hi`!).\n' +
            '- **Cái bẫy kinh điển (Đề CK221 Q5):** Nếu viết `while (lo < hi)` thay vì `while (lo <= hi)`, khi đoạn thu về đúng 1 phần tử `lo == hi` thì vòng lặp dừng sớm và **bỏ sót** đúng phần tử đó!\n\n' +
            '### 2. Jump Search ($O(\\sqrt{n})$)\n' +
            'Thay vì nhảy lùi về sau như Binary Search (không tốt trên cấu trúc chỉ nhảy tiến), Jump Search nhảy từng khối bước `m`:\n' +
            '- Tổng số phép so sánh xấu nhất là $\\frac{n}{m} + m$. Áp dụng bất đẳng thức Cauchy: $\\frac{n}{m} + m \\ge 2\\sqrt{n}$, đạt tối ưu khi **$m = \\lfloor \\sqrt{n} \\rfloor$**!',
          codeTitle: 'binary_and_jump.cpp — Binary Search chuẩn & Jump Search chuẩn HCMUT',
          codeComplexity: 'Binary: O(log n) · Jump: O(√n)',
          code:
            'int binarySearch(const int a[], int n, int x) {\n' +
            '  int lo = 0, hi = n - 1;\n' +
            '  while (lo <= hi) {              // PHẢI là <= để không bỏ sót khi lo == hi!\n' +
            '    int mid = lo + (hi - lo) / 2;\n' +
            '    if (a[mid] == x) return mid;\n' +
            '    else if (a[mid] < x) lo = mid + 1;\n' +
            '    else                 hi = mid - 1;\n' +
            '  }\n' +
            '  return -1;\n' +
            '}\n\n' +
            'int jumpSearch(const int a[], int n, int x, int m) {\n' +
            '  int prev = 0, step = m;\n' +
            '  while (a[min(step, n) - 1] < x) { // Giai đoạn 1: Nhảy từng khối m\n' +
            '    prev = step; step += m;\n' +
            '    if (prev >= n) return -1;\n' +
            '  }\n' +
            '  while (a[prev] < x) {             // Giai đoạn 2: Dò tuyến tính trong khối\n' +
            '    prev++;\n' +
            '    if (prev == min(step, n)) return -1;\n' +
            '  }\n' +
            '  return (a[prev] == x) ? prev : -1; // Kiểm tra cuối!\n' +
            '}',
          codeNotes: [
            { tag: 'Đếm so sánh Jump', text: 'Chú ý trong `CK211 Q8`, ngoài các phép so sánh `<` của 2 vòng `while`, lệnh `if (a[prev] == x)` cuối cùng cũng tính là **+1 phép so sánh**!' },
            { tag: 'Bẫy ngược nhánh', text: 'Trong `CK231 Q25`, đề cố tình đảo `if (a[mid] < x) hi = mid - 1;` (tìm sai nửa!) ⇒ luôn đọc kỹ thân `if`!' }
          ],
          simWatch: 'Chạy mô phỏng **Jump Search (CK211 Q8)** bên phải tìm `55` với `m = 4`: đếm đủ **6 phép so sánh** (nhảy khối 0→1→2 rồi dò tuyến tính). Thử chuyển sang **Binary Search lỗi `low < high`** để xem nó dừng sớm ra sao!',
          simConfig: { mode: 'search', algo: 'jump', arr: '0,1,1,2,3,5,8,13,21,55,77,89,101,201,256,780', target: 55, block: 4, stepIdx: 0, title: 'CK211 Q8 — Jump Search tìm 55 (6 so sánh)' },
          altSimConfigs: [
            { label: '🦘 Jump Search (CK211)', cfg: { mode: 'search', algo: 'jump', arr: '0,1,1,2,3,5,8,13,21,55,77,89,101,201,256,780', target: 55, block: 4, stepIdx: 0, title: 'Jump Search tìm 55 (6 so sánh)' } },
            { label: '✅ Binary chuẩn (lo<=hi)', cfg: { mode: 'search', algo: 'binary', arr: '1,5,8,11,19,22,31,35,40,45,48,49,50', target: 48, block: 4, stepIdx: 0, title: 'Binary Search chuẩn tìm 48' } },
            { label: '⚠️ Binary lỗi (lo<hi)', cfg: { mode: 'search', algo: 'binary-bug', arr: '1,5,8,11,19,22,31,35,40,45,48,49,50', target: 48, block: 4, stepIdx: 0, title: 'CK221 Q5 — Biến thể lo < hi' } }
          ],
          checkpoint: {
            q: 'Khi tìm phần tử trên mảng có 16 phần tử phân bố đều, kích thước khối `m` tối ưu cho Jump Search là bao nhiêu?',
            a: '**$m = \\sqrt{16} = 4$** (tối đa $4 + 4 = 8$ bước so sánh).'
          },
          bridgeNext: 'Binary Search luôn bổ đôi ở đúng chính giữa `50%` mà không quan tâm giá trị `x` gần đầu hay gần cuối. Nếu ta biết mảng phân bố đều, ta có thể **đoán thẳng vị trí** bằng Interpolation Search!'
        },
        {
          id: 'hsh-2',
          stage: '⚡ Nội suy Thông minh',
          title: 'Interpolation Search: Tìm như lật từ điển với O(log log n)',
          subtitle: 'Dẫn xuất công thức hình học tuyến tính & Trường hợp suy biến O(n)',
          narrative:
            'Khi bạn tra từ **"Zebra"** trong cuốn từ điển 1000 trang, bạn có mở trang 500 trước không? Không! Bạn lật thẳng về gần cuối sách!\n\n' +
            '### Dẫn xuất công thức từ tam giác đồng dạng\n' +
            'Giả sử các giá trị trong đoạn `[lo, hi]` phân bố đều tuyến tính từ `a[lo]` đến `a[hi]`. Tỉ lệ khoảng cách vị trí phải bằng tỉ lệ khoảng cách giá trị:\n' +
            '$$\\frac{\\text{pos} - \\text{lo}}{\\text{hi} - \\text{lo}} = \\frac{x - a[\\text{lo}]}{a[\\text{hi}] - a[\\text{lo}]} \\implies \\text{pos} = \\text{lo} + \\left\\lfloor \\frac{(x - a[\\text{lo}])(\\text{hi} - \\text{lo})}{a[\\text{hi}] - a[\\text{lo}]} \\right\\rfloor$$\n\n' +
            '### Đánh đổi hiệu năng\n' +
            '- **Phân bố đều (Uniform):** Số bước trung bình chỉ là **$O(\\log \\log n)$** (với 1 tỷ phần tử, $\\log_2(10^9) \\approx 30$, còn $\\log_2(\\log_2(10^9)) \\approx \\mathbf{5}$ bước!).\n' +
            '- **Phân bố lệch cực đoan (VD hàm mũ `1, 2, 4, 8, ..., 2^n`):** Công thức đoán lệch sát biên mỗi lần chỉ loại được 1 phần tử ⇒ tụt xuống **$O(n)$**!',
          codeTitle: 'interpolation_search.cpp — Tìm kiếm Nội suy chuẩn',
          codeComplexity: 'Avg O(log log n) · Worst O(n)',
          code:
            'int interpolationSearch(const int a[], int n, int x) {\n' +
            '  int lo = 0, hi = n - 1;\n' +
            '  // Bắt buộc kiểm tra x nằm trong [a[lo], a[hi]] tránh pos văng ngoài mảng!\n' +
            '  while (lo <= hi && x >= a[lo] && x <= a[hi]) {\n' +
            '    if (a[hi] == a[lo]) return (a[lo] == x) ? lo : -1; // Tránh chia cho 0!\n' +
            '    int pos = lo + (long long)(x - a[lo]) * (hi - lo) / (a[hi] - a[lo]);\n' +
            '    if (a[pos] == x) return pos;\n' +
            '    if (a[pos] < x)  lo = pos + 1;\n' +
            '    else             hi = pos - 1;\n' +
            '  }\n' +
            '  return -1;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 4', text: 'Nếu thiếu điều kiện `x >= a[lo] && x <= a[hi]`, công thức nội suy sẽ ra `pos < 0` hoặc `pos >= n` gây lỗi truy cập bộ nhớ!' },
            { tag: 'Dòng 5', text: 'Kiểm tra `a[hi] == a[lo]` ngăn lỗi **Division by Zero** khi mảng con có các số giống hệt nhau.' }
          ],
          simWatch: 'Chạy **CK201 Q6** ở bên phải (25 phần tử, tìm `49`): chỉ mất **2 lần dò** (`pos = 12 → a[12] = 52 > 49`, rồi `pos = 9 → a[9] = 49` trúng phóc)!',
          simConfig: { mode: 'search', algo: 'interpolation', arr: '1,5,7,8,16,30,33,35,41,49,51,52,59,61,65,68,69,71,72,75,76,83,85,89,97', target: 49, block: 4, stepIdx: 0, title: 'CK201 Q6 — Interpolation Search tìm 49 (2 lần dò)' },
          checkpoint: {
            q: 'Nếu tìm `x = 100` trong mảng `[1, 5, 7, ..., 97]` bằng `interpolationSearch`, vòng `while` thực hiện bao nhiêu lần dò?',
            a: '**0 lần dò**! Vì ngay ở điều kiện vào `while (x <= a[hi])`, `100 <= 97` sai lập tức nên thoát ngay!'
          },
          bridgeNext: 'Mọi thuật toán tìm kiếm dựa trên so sánh đều bị ràng buộc bởi dữ liệu phải sắp xếp. Nếu ta muốn **tìm kiếm, chèn, xóa trong $O(1)$ mà không cần sắp xếp**, ta cần một bước nhảy tư duy: **Hàm băm & Bảng Băm (Hash Table)**!'
        },
        {
          id: 'hsh-3',
          stage: '🧱 Khái niệm Nền tảng — Hash Table',
          title: 'Từ Direct-Address Table đến Hàm băm `h(k)` & Separate Chaining',
          subtitle: 'Đánh đổi nhỏ gọn bộ nhớ bằng bài toán không thể tránh khỏi: Đụng độ (Collision)',
          narrative:
            'Nếu tập khóa chỉ từ `0..999`, ta dùng **Direct-Address Table** (mảng 1000 ô, lưu khóa `k` vào đúng ô `T[k]`) ⇒ $O(1)$ không bao giờ đụng độ. Nhưng nếu khóa là **MSSV 7 chữ số** (10 triệu khả năng) mà lớp chỉ có 100 sinh viên thì sao? Không thể cấp phát mảng 10 triệu ô!\n\n' +
            '### 1. Ý tưởng Bảng Băm (Hash Table)\n' +
            'Dùng một **Hàm băm** $h: U \\to \\{0, 1, \\dots, M-1\\}$ nén tập khóa khổng lồ vào bảng kích thước nhỏ $M$:\n' +
            '- **Phép chia (Division):** $h(k) = k \\bmod M$ (chọn $M$ là **số nguyên tố** không gần $2^p$ để phân bố đều).\n' +
            '- **Tuyến tính:** $h(k) = (ak + b) \\bmod M$.\n' +
            '- **Phép nhân (Multiplication):** $h(k) = \\lfloor M \\cdot (kA \\bmod 1) \\rfloor$ với $A \\approx \\frac{\\sqrt{5}-1}{2} \\approx 0.618033$.\n\n' +
            '### 2. Đụng độ (Collision) & Separate Chaining\n' +
            'Theo nguyên lý Dirichlet, chắc chắn tồn tại hai khóa $k_1 \\ne k_2$ mà $h(k_1) = h(k_2)$. Cách xử lý đơn giản nhất là **Separate Chaining**: mỗi ô `T[i]` là con trỏ đầu của một **Linked List**.\n' +
            '- Định nghĩa **Hệ số tải (Load Factor):** $\\alpha = \\frac{n}{M}$ (= chiều dài trung bình mỗi danh sách).\n' +
            '- Tìm/Chèn/Xóa trung bình tốn **$O(1 + \\alpha)$**; Worst-Case (mọi khóa rơi vào 1 khe) là $O(n)$.',
          codeTitle: 'hash_chaining.cpp — Bảng băm Separate Chaining chuẩn',
          codeComplexity: 'Avg O(1 + α) · Worst O(n) · α có thể > 1',
          code:
            'class HashChaining {\n' +
            '  int M;\n' +
            '  vector<list<int>> buckets;\n' +
            '  int hashFn(int k) const { return ((k % M) + M) % M; } // An toàn cả k âm!\n' +
            'public:\n' +
            '  HashChaining(int size) : M(size), buckets(size) {}\n' +
            '  void insert(int k) {\n' +
            '    int idx = hashFn(k);\n' +
            '    for (int v : buckets[idx]) if (v == k) return; // Không chèn trùng\n' +
            '    buckets[idx].push_back(k);\n' +
            '  }\n' +
            '  bool search(int k) const {\n' +
            '    for (int v : buckets[hashFn(k)]) if (v == k) return true;\n' +
            '    return false;\n' +
            '  }\n' +
            '};',
          codeNotes: [
            { tag: 'Dòng 4', text: 'Trong C++, `-5 % 11` cho ra `-5` (số âm gây lỗi chỉ số mảng!), nên luôn viết `((k % M) + M) % M`!' },
            { tag: 'Ưu điểm', text: 'Chaining không bao giờ bị "đầy cứng" bảng (vẫn chèn được khi $\\alpha > 1$), xóa cực dễ và không bị gom cụm.' }
          ],
          simWatch: 'Quan sát bảng **Chaining `M = 10` (CK211 Q11)** ở bên phải: các khóa có cùng chữ số tận cùng (`13, 3, 23`) nối thành chuỗi ở khe `[3]`, trong khi khe `[8]` chỉ có đúng 1 phần tử (`18`).',
          simConfig: { mode: 'hash', size: 10, hashFn: 'mod', method: 'chaining', keys: '12,18,13,2,3,23,5,15', stepIdx: 0, title: 'CK211 Q11 — Separate Chaining M = 10' },
          checkpoint: {
            q: 'Với bảng băm `h(k) = k mod 13`, bộ 4 khóa nào gây đụng độ nhiều nhất: `{27, 41, 55, 59}` hay `{70, 31, 83, 57}`?',
            a: '**`{70, 31, 83, 57}`**! Vì cả 4 số đều chia 13 dư **5** (`70%13 = 31%13 = 83%13 = 57%13 = 5`) ⇒ 3 lần đụng độ liên tiếp tại khe 5 (CK201 Q2)!'
          },
          bridgeNext: 'Chaining cần cấp phát động từng Node con trỏ (tốn bộ nhớ phụ & kém Cache Locality). Nếu ta muốn lưu **tất cả các khóa trực tiếp ngay trong mảng bảng băm** thì giải quyết đụng độ thế nào?'
        },
        {
          id: 'hsh-4',
          stage: '⚙️ Open Addressing & Gom cụm',
          title: 'Linear Probing, Bia mộ Tombstone khi xóa & Quadratic Probing',
          subtitle: 'Phân biệt rạch ròi Primary Clustering (GCCC) và Secondary Clustering (GCTC)',
          narrative:
            'Trong **Open Addressing (Địa chỉ mở)**, mọi khóa nằm ngay trong mảng `T[0..M-1]` (bắt buộc $\\alpha \\le 1$). Khi khe `h(k)` đã có chủ, ta dò tìm khe trống kế tiếp theo dãy thử $h_p(k, i)$:\n\n' +
            '### 1. Linear Probing: $h_p(k, i) = (h(k) + i) \\bmod M$\n' +
            '- Đi từng ô liền kề `+1, +2, +3...`.\n' +
            '- **Nhược điểm — Primary Clustering (Gom cụm chính cấp):** Các ô đã chiếm dính chùm thành từng khối dài; bất kỳ khóa nào băm trúng khối đó đều dồn về cuối khối làm khối phình to càng nhanh!\n' +
            '- **Bí mật khi XÓA (Tombstone `DEL`):** Nếu xóa `21` mà đặt ô đó về `EMPTY`, phép tìm kiếm `32` (vốn từng đụng `21` rồi nhảy sang ô sau) sẽ dừng sớm ở `EMPTY` và báo "Không thấy" sai! Phải đánh dấu ô xóa là **`DELETED` (Tombstone)**: *Tìm kiếm đi xuyên qua `DEL`, còn Chèn mới được ghi đè lên `DEL`*!\n\n' +
            '### 2. Quadratic Probing: $h_p(k, i) = (h(k) + c_1 i + c_2 i^2) \\bmod M$\n' +
            '- Bước nhảy giãn ra theo bậc hai ⇒ **triệt tiêu Primary Clustering**!\n' +
            '- Nhưng vẫn còn **Secondary Clustering (Gom cụm thứ cấp):** Hai khóa khác nhau có **cùng giá trị băm gốc $h(k_1) = h(k_2)$** vẫn đi theo **đúng 1 chuỗi bước nhảy giống hệt nhau**!',
          codeTitle: 'open_addressing.cpp — Dò tuyến tính kèm cơ chế Tombstone DEL',
          codeComplexity: 'Avg O(1 / (1 − α)) · Cần α < 0.7',
          code:
            'enum SlotState { EMPTY, OCCUPIED, DELETED };\n' +
            'struct Slot { int key; SlotState state = EMPTY; };\n\n' +
            'bool removeKey(vector<Slot>& T, int k) {\n' +
            '  int M = T.size(), base = ((k % M) + M) % M;\n' +
            '  for (int i = 0; i < M; i++) {\n' +
            '    int idx = (base + i) % M;\n' +
            '    if (T[idx].state == EMPTY) return false; // Gặp EMPTY mới chắc chắn không có!\n' +
            '    if (T[idx].state == OCCUPIED && T[idx].key == k) {\n' +
            '      T[idx].state = DELETED; // ĐẶT BIA MỘ — TUYỆT ĐỐI KHÔNG GÁN EMPTY!\n' +
            '      return true;\n' +
            '    }\n' +
            '  }\n' +
            '  return false;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 8', text: 'Gặp `DELETED` vẫn phải dò tiếp; chỉ khi gặp `EMPTY` nguyên thủy mới được kết luận khóa không tồn tại.' },
            { tag: 'Dòng 10', text: 'Khi chèn khóa mới, ta có thể tái sử dụng ô `DELETED` đầu tiên gặp được (nhưng vẫn phải kiểm tra xem khóa đã tồn tại phía sau chưa để tránh chèn trùng!).' }
          ],
          simWatch: 'Chạy từng bước mô phỏng **CK201 Q11 (Quadratic Probing)** bên phải để chứng kiến Secondary Clustering xảy ra tại `4, 6, 10, 9`, rồi bấm nút **Linear + Xóa Tombstone** để thấy ô `DEL`!',
          simConfig: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 1, c2: 3, b0: 0, keys: '10,22,31,4,15,28,17,88,59', stepIdx: 0, title: 'CK201 Q11 — Quadratic Probing & GCTC' },
          altSimConfigs: [
            { label: '⚡ Quadratic GCTC (CK201)', cfg: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 1, c2: 3, b0: 0, keys: '10,22,31,4,15,28,17,88,59', stepIdx: 0, title: 'Quadratic Probing — Secondary Clustering' } },
            { label: '🪦 Linear + Tombstone DEL', cfg: { mode: 'hash', size: 11, hashFn: 'mod', method: 'linear', c1: 1, keys: '10,21,32,43,5', delKeys: '21', stepIdx: 0, title: 'Linear Probing & Xóa Tombstone DEL' } },
            { label: '🎯 Custom h(k)+2i+1 (CK221)', cfg: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 2, c2: 0, b0: 1, keys: '5,7,12,25,36,58', stepIdx: 0, title: 'CK221 Q2 — p(k,i) = h(k) + 2i + 1' } }
          ],
          checkpoint: {
            q: 'Tại sao Quadratic Probing khắc phục được Primary Clustering nhưng vẫn bị Secondary Clustering?',
            a: 'Vì chuỗi bước nhảy $c_1 i + c_2 i^2$ **không phụ thuộc vào khóa $k$**, nên mọi khóa có cùng $h(k)$ buộc phải dò chung một quỹ đạo!'
          },
          bridgeNext: 'Muốn tiêu diệt nốt Secondary Clustering thì phải làm cho **bước nhảy phụ thuộc vào chính khóa $k$** — đó là ý tưởng của **Double Hashing**!'
        },
        {
          id: 'hsh-5',
          stage: '🏆 Đỉnh cao Open Addressing — Double Hashing',
          title: 'Double Hashing & Điểm giới hạn dẫn sang Cây Tìm kiếm',
          subtitle: 'Hai khóa cùng h₁(k) nhưng khác h₂(k) sẽ tách ra hai ngã rẽ hoàn toàn khác nhau',
          narrative:
            'Trong **Double Hashing (Băm kép)**, ta dùng hai hàm băm độc lập $h_1(k)$ (vị trí gốc) và $h_2(k)$ (kích thước bước nhảy):\n' +
            '$$h_p(k, i) = \\big(h_1(k) + i \\cdot h_2(k)\\big) \\bmod M$$\n\n' +
            '### Hai quy tắc bất di bất dịch để thiết kế $h_2(k)$:\n' +
            '1. **$h_2(k)$ KHÔNG BAO GIỜ ĐƯỢC BẰNG `0`!** (Nếu $h_2(k) = 0$, ta sẽ dò mãi tại một khe duy nhất thành vòng lặp vô hạn!). Do đó ta thường chọn $h_2(k) = 1 + (k \\bmod R)$ hoặc $R - (k \\bmod R)$ với $R$ nguyên tố nhỏ hơn $M$.\n' +
            '2. **$\\gcd(h_2(k), M) = 1$** (thường chọn $M$ là số nguyên tố) để chuỗi dò quét đủ toàn bộ $M$ khe trong bảng mà không bỏ sót ô trống nào!\n\n' +
            '### Vậy Hash Table có giải quyết được MỌI bài toán tìm kiếm không?\n' +
            '**KHÔNG!** Hash Table băm lộn xộn khóa nên nó **phá hủy hoàn toàn thứ tự**: không thể tìm phần tử lớn nhất/nhỏ nhất, không thể tìm tất cả bản ghi có giá từ `100..500` (Range Query), và Worst-Case vẫn có thể tụt xuống $O(n)$.',
          codeTitle: 'double_hashing.cpp — Chèn khóa bằng Double Hashing (CK211 Q10)',
          codeComplexity: 'Avg O(1) · Không GCCC & Không GCTC',
          code:
            'int h1(int k, int M) { return ((k % M) + M) % M; }\n' +
            'int h2(int k, int R) { return 1 + (((k % R) + R) % R); } // Luôn trong [1..R]!\n\n' +
            'int insertDoubleHash(vector<int>& T, int k, int R) {\n' +
            '  int M = T.size();\n' +
            '  int base = h1(k, M), step = h2(k, R);\n' +
            '  for (int i = 0; i < M; i++) {\n' +
            '    int idx = (base + i * step) % M;\n' +
            '    if (T[idx] == -1) { T[idx] = k; return idx; }\n' +
            '  }\n' +
            '  return -1; // Bảng đầy\n' +
            '}',
          codeNotes: [
            { tag: 'CK211 Q10', text: 'Với `M = 19`, `R = 17`: các khóa `19, 38, 57, 76` cùng có `h₁ = 0`, nhưng có `h₂` khác hẳn nhau (`3, 5, 7, 9`) nên tản ra ngay các khe `0, 5, 7, 9` mà không hề bám đuôi nhau!' }
          ],
          simWatch: 'Bấm từng bước mô phỏng **Double Hashing M=19 (CK211 Q10)** ở bên phải: để ý lúc chèn `19, 38, 57, 76` cùng ra `h₁ = 0` nhưng mỗi khóa nhảy một sải chân khác biệt!',
          simConfig: { mode: 'hash', size: 19, hashFn: 'mod', method: 'double', r2: 17, h2Type: '1_plus_mod', keys: '78,56,25,19,38,57,76,34,53,72', stepIdx: 0, title: 'CK211 Q10 — Double Hashing M=19, h2=1+(k%17)' },
          checkpoint: {
            q: 'Nếu chọn bảng băm kích thước `M = 12` và có một khóa cho ra `h₂(k) = 4`, điều gì bất thường xảy ra khi dò tìm?',
            a: 'Vì $\\gcd(4, 12) = 4 > 1$, chuỗi dò chỉ đi qua đúng $12/4 = 3$ khe (`base`, `base+4`, `base+8`) rồi lặp lại vòng tròn, dù 9 khe còn lại trong bảng đang trống!'
          },
          bridgeNext: '**Kết nối sang Bài 5:** Ta cần một cấu trúc vừa **tìm/chèn/xóa nhanh động**, vừa **giữ nguyên thứ tự tăng dần** để làm Range Query, Min/Max, Predecessor/Successor ⇒ chào đón **Cây Nhị phân & Cây Tìm kiếm Nhị phân (BST)**!'
        }
      ]
    },

    /* ======================================================================
       BÀI 5: CÂY NHỊ PHÂN & CÂY TÌM KIẾM NHỊ PHÂN (BST)
       ====================================================================== */
    {
      id: 'bst',
      number: 5,
      icon: '🌲',
      title: 'Bài 5: Cây Nhị phân & Cây Tìm kiếm Nhị phân (BST)',
      shortTitle: '5. Cây & BST',
      examTopic: 'bst',
      overview: 'Xây dựng tư duy cấu trúc phân cấp từ gốc: 4 phép duyệt và ý nghĩa thực tế, thuật toán khôi phục cây, bất biến BST, phép xóa 3 trường hợp và giới hạn dẫn sang cây cân bằng.',
      steps: [
        {
          id: 'bst-1',
          stage: '🌱 Khái niệm Phân cấp & Quy ước CO2003',
          title: 'Giải phẫu Cây Nhị phân, Chiều cao 1-based & Chặn số nút',
          subtitle: 'Mọi khái niệm về Cây đều có bản chất đệ quy: mỗi nút con lại là gốc của một cây con!',
          narrative:
            'Khác với danh sách 1 chiều (mỗi nút chỉ có 1 nút kế), **Cây (Tree)** là cấu trúc phân cấp (đồ thị liên thông không có chu trình), trong đó **Cây Nhị phân (Binary Tree)** cho phép mỗi nút có tối đa **2 con** (`left` và `right`).\n\n' +
            '### 1. Quy ước chuẩn trong đề thi HCMUT CO2003\n' +
            '- **Mức (Level) & Độ sâu (Depth):** Nút gốc ở **`level 0`** (`depth = 0`), con của gốc ở `level 1`...\n' +
            '- **Chiều cao (Height — 1-based):** Cây rỗng có $H = 0$; cây chỉ gồm 1 nút gốc có **$H = 1$**!\n' +
            '- **Chặn số nút theo chiều cao $H$:**\n' +
            '  $$H \\le N \\le 2^H - 1$$\n' +
            '  *(Ít nhất $N = H$ khi cây xiên thành đường thẳng; nhiều nhất $N = 2^H - 1$ khi mọi tầng đầy ắp!)*\n\n' +
            '### 2. Phân biệt 3 dạng cây dễ nhầm\n' +
            '- **Full / Strict Binary Tree:** Mọi nút có đúng **0 hoặc 2 con**.\n' +
            '- **Complete Binary Tree:** Mọi tầng đầy trừ tầng cuối, tầng cuối dồn kín từ **trái sang phải** (nền tảng của **Heap**!).\n' +
            '- **Perfect Binary Tree:** Mọi nút lá nằm cùng 1 tầng sâu nhất ($N = 2^H - 1$).',
          codeTitle: 'binary_tree_basics.cpp — Cấu trúc Node & Tính chiều cao đệ quy',
          codeComplexity: 'height / countNodes: O(n)',
          code:
            'struct Node {\n' +
            '  int key;\n' +
            '  Node *left, *right;\n' +
            '  Node(int k) : key(k), left(nullptr), right(nullptr) {}\n' +
            '};\n\n' +
            '// Chiều cao 1-based chuẩn CO2003: rỗng = 0, 1 nút gốc = 1\n' +
            'int getHeight(Node* u) {\n' +
            '  if (!u) return 0;\n' +
            '  return 1 + max(getHeight(u->left), getHeight(u->right));\n' +
            '}\n\n' +
            '// Đếm số nút lá (cẩn thận bẫy CK231 Q47: không cộng +1 ở dòng return đệ quy!)\n' +
            'int countLeaves(Node* u) {\n' +
            '  if (!u) return 0;\n' +
            '  if (!u->left && !u->right) return 1;\n' +
            '  return countLeaves(u->left) + countLeaves(u->right);\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 17', text: 'Nếu viết nhầm `return 1 + countLeaves(left) + countLeaves(right)` (bẫy CK231 Q47!), hàm sẽ đếm TOÀN BỘ số nút trên cây chứ không phải nút lá!' },
            { tag: 'Ký pháp ngoặc', text: 'Chuỗi `67(51(47(44,N),56(N,63)),71(...))` biểu diễn gọn cả hình dáng cây theo dạng `Gốc(Trái, Phải)`.' }
          ],
          simWatch: 'Quan sát sơ đồ SVG bên phải với đường dẫn mức `L0, L1, L2, L3`: đếm số nút lá, tổng khóa từng tầng và xem cách ký pháp ngoặc ánh xạ 1-1 lên cây!',
          simConfig: { mode: 'bst', submode: 'bracket', bracket: '67(51(47(44,N),56(N,63)),71(69,82(73,86)))', title: 'Giải phẫu Cây Nhị phân & Các mức L0..L3' },
          checkpoint: {
            q: 'Một cây nhị phân có chiều cao $H = 5$ (chuẩn 1-based). Gọi $A$ là số nút ít nhất và $B$ là số nút nhiều nhất. Tổng $A + B$ bằng bao nhiêu?',
            a: '$A = 5$, $B = 2^5 - 1 = 31 \\implies A + B =$ **`36`** (Quiz Basic Tree ThS. Bảo Duy)!'
          },
          bridgeNext: 'Đã có cây nằm trong bộ nhớ, làm sao đi thăm tất cả các nút theo đúng trật tự phục vụ từng mục đích khác nhau?'
        },
        {
          id: 'bst-2',
          stage: '🧱 4 Phép Duyệt Cây & Bản chất',
          title: 'PreOrder (NLR), InOrder (LNR), PostOrder (LRN) & Level-Order (BFS)',
          subtitle: 'Hiểu MỤC ĐÍCH của từng phép duyệt thay vì học thuộc 3 chữ cái',
          narrative:
            'Bốn phép duyệt cây không phải được bịa ra cho vui — mỗi phép giải quyết một bài toán thực tế hoàn toàn khác nhau:\n\n' +
            '1. **PreOrder (`N → L → R` — Thăm Cha trước):** Dùng để **nhân bản (clone) cây**, xuất mục lục, hoặc ghi cây ra tệp để sau này dựng lại nguyên vẹn.\n' +
            '2. **InOrder (`L → N → R` — Thăm Cha ở giữa):** Trên **BST**, InOrder luôn xuất ra dãy khóa **tăng dần chặt**! (Dùng để kiểm tra BST, tìm phần tử nhỏ thứ $k$).\n' +
            '3. **PostOrder (`L → R → N` — Thăm Con xong mới tới Cha):** Bắt buộc dùng khi **hủy cây `~BinaryTree()`** (phải `delete` hai con trước rồi mới được `delete` cha!) hoặc tính giá trị cây biểu thức.\n' +
            '4. **Level-Order (`BFS` dùng Queue):** Duyệt theo từng tầng `L0 → L1 → L2...`, dùng để tính tổng từng tầng hoặc tìm nút nông nhất.\n\n' +
            '### Cơ chế hoạt động thực sự bên dưới: Queue (BFS) vs Call Stack (Đệ quy DFS)\n' +
            '- **Trong BFS (Hàng đợi FIFO Queue):** Khởi đầu đẩy gốc vào Queue. Mỗi vòng lấy nút đứng đầu `FRONT` ra in, rồi đẩy 2 con (`left`, `right`) vào cuối `REAR`. Chính quy tắc **vào trước – ra trước** ép toàn bộ tầng $L_d$ phải đi ra hết trước khi bất kỳ nút nào ở tầng $L_{d+1}$ được lấy ra!\n' +
            '- **Trong Đệ quy NLR / LNR / LRN (Ngăn xếp LIFO Call Stack):** Khi `inorder(50)` gọi `inorder(30)`, CPU **đóng băng khung `inorder(50)`** trên Call Stack (nhớ rằng nó đang chờ nhánh trái xong để quay lại in `50`). Cả 3 phép duyệt đi qua **đúng cùng 1 đường đi trên cây**, chỉ khác duy nhất **thời điểm đặt lệnh `cout`** (vào hàm / giữa trái-phải / trước khi thoát hàm)!',
          codeTitle: 'tree_traversals.cpp — 3 phép DFS đệ quy & 1 phép BFS Queue',
          codeComplexity: 'Tất cả đều Time O(n) · Space O(h) / O(w)',
          code:
            'void preorder(Node* u)  { if (!u) return; cout << u->key << " "; preorder(u->left);  preorder(u->right); }\n' +
            'void inorder(Node* u)   { if (!u) return; inorder(u->left);  cout << u->key << " "; inorder(u->right);  }\n' +
            'void postorder(Node* u) { if (!u) return; postorder(u->left); postorder(u->right); cout << u->key << " "; }\n\n' +
            'void levelOrderBFS(Node* root) {\n' +
            '  if (!root) return;\n' +
            '  queue<Node*> q; q.push(root);\n' +
            '  while (!q.empty()) {\n' +
            '    Node* u = q.front(); q.pop();\n' +
            '    cout << u->key << " ";\n' +
            '    if (u->left)  q.push(u->left);\n' +
            '    if (u->right) q.push(u->right);\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'Bộ nhớ DFS', text: '3 phép duyệt DFS tốn không gian Call Stack bằng chiều cao $O(h)$ ($O(\\log n)$ nếu cân bằng, $O(n)$ nếu xiên).' },
            { tag: 'Bộ nhớ BFS', text: 'Queue ở tầng rộng nhất của cây đầy chứa tới $n/2$ nút ⇒ không gian BFS là $O(n)$!' }
          ],
          simWatch: 'Bấm `Sau ▶` (hoặc `▶ Tự chạy`) để xem trực tiếp **Hàng đợi Queue** nạp/rút từng nút trong **BFS**, cùng **dòng C++ đang chạy**! Sau đó bấm ngay các nút **Đệ quy NLR / LNR / LRN** phía trên để tận mắt chứng kiến **Call Stack đóng băng & quay lui** trên cùng một cây BST!',
          simConfig: { mode: 'tree-traversal', algo: 'bfs', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: '🌊 Mô phỏng BFS & Hàng đợi Queue hoạt động từng bước' },
          altSimConfigs: [
            { label: '🌊 BFS + Queue từng bước', cfg: { mode: 'tree-traversal', algo: 'bfs', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'BFS Level-Order + Live FIFO Queue' } },
            { label: '📚 Đệ quy NLR + Call Stack', cfg: { mode: 'tree-traversal', algo: 'nlr', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'PreOrder (NLR) + Live Call Stack' } },
            { label: '📚 Đệ quy LNR + Call Stack', cfg: { mode: 'tree-traversal', algo: 'lnr', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'InOrder (LNR) + Live Call Stack (Tăng dần!)' } },
            { label: '📚 Đệ quy LRN + Call Stack', cfg: { mode: 'tree-traversal', algo: 'lrn', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'PostOrder (LRN) + Live Call Stack (Xóa cây!)' } },
            { label: '📝 CK221 Q25 (LNR)', cfg: { mode: 'tree-traversal', algo: 'lnr', tree: '3,7,12,5,10,2,8,9', stepIdx: 0, title: 'CK221 Q25 — Duyệt LNR từng bước trên BST' } }
          ],
          checkpoint: {
            q: 'Trong Destructor `~BinaryTree()` giải phóng bộ nhớ toàn bộ cây bằng `delete`, bạn BẮT BUỘC phải dùng phép duyệt nào?',
            a: '**PostOrder (LRN)**! Vì nếu dùng PreOrder (`delete u` trước khi thăm `u->left`), con trỏ `u->left` sẽ trở thành vùng nhớ đã giải phóng (Use-After-Free crash)!'
          },
          bridgeNext: 'Cho cây ra dãy duyệt rất dễ. Vậy ngược lại: **từ các dãy duyệt, làm sao khôi phục lại chính xác hình dáng gốc của cây?**'
        },
        {
          id: 'bst-3',
          stage: '🧩 Khôi phục Cây từ Dãy duyệt',
          title: 'Dựng lại Cây duy nhất từ Pre+In / In+Post và BST từ 1 dãy duy nhất',
          subtitle: 'Vai trò phân công rõ ràng: Pre/Post chỉ mặt GỐC, còn InOrder chẻ 2 nửa TRÁI / PHẢI',
          narrative:
            '### 1. Cây nhị phân bất kỳ (khóa phân biệt)\n' +
            '- **`PreOrder + InOrder`:** Phần tử **ĐẦU** của PreOrder là gốc `r`. Tìm `r` trong InOrder: mọi phần tử bên trái `r` tạo thành cây con trái, bên phải `r` tạo thành cây con phải → đệ quy!\n' +
            '- **`InOrder + PostOrder`:** Phần tử **CUỐI** của PostOrder là gốc `r`. Tiếp tục dùng InOrder để chẻ hai nửa trái/phải.\n' +
            '- **Tại sao `PreOrder + PostOrder` KHÔNG đủ?** Vì khi 1 nút chỉ có 1 con duy nhất (VD `A` có 1 con `B`), cả 2 cây "B là con trái" và "B là con phải" đều cho cùng Pre=`A B` và Post=`B A`!\n\n' +
            '### 2. Đặc quyền của BST: Chỉ cần ĐÚNG 1 dãy PreOrder hoặc PostOrder!\n' +
            'Vì trên BST, InOrder luôn có sẵn (chính là dãy khóa sắp tăng dần!), nên chỉ cần biết **PreOrder** hoặc **PostOrder** là dựng lại được duy nhất 1 BST!',
          codeTitle: 'reconstruct_tree.cpp — Khôi phục cây từ PreOrder + InOrder',
          codeComplexity: 'O(n) với HashMap tra vị trí InOrder (O(n²) nếu tìm tuyến tính)',
          code:
            'Node* buildPreIn(const vector<char>& pre, int& preIdx,\n' +
            '                 const vector<char>& in, int inL, int inR,\n' +
            '                 unordered_map<char, int>& inPos) {\n' +
            '  if (inL > inR) return nullptr;\n' +
            '  char rootVal = pre[preIdx++];           // Lấy gốc từ PreOrder\n' +
            '  Node* root = new Node(rootVal);\n' +
            '  int mid = inPos[rootVal];               // Tìm ranh giới Trái/Phải trên InOrder\n' +
            '  root->left  = buildPreIn(pre, preIdx, in, inL, mid - 1, inPos);\n' +
            '  root->right = buildPreIn(pre, preIdx, in, mid + 1, inR, inPos);\n' +
            '  return root;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 8–9', text: 'Với `Pre + In`, bắt buộc dựng **`left` TRƯỚC `right`** (vì `preIdx` đi theo `N → L → R`). Với `In + Post` đi ngược từ cuối `postIdx--`, bắt buộc dựng **`right` TRƯỚC `left`**!' }
          ],
          simWatch: 'Quan sát cây được khôi phục tự động bên phải từ **CK221 Q18/20 (`Pre + In`)**. Thử bấm nút đổi sang **`In + Post`** và **`Chỉ từ PostOrder BST`**!',
          simConfig: { mode: 'tree-reconstruct', rtype: 'pre-in', seq1: 'A,B,C,D,E,K,F,G', seq2: 'B,C,A,D,K,E,F,G', title: 'CK221 Q18/20 — Dựng cây từ PreOrder + InOrder' },
          altSimConfigs: [
            { label: '🧩 Pre + In (CK221)', cfg: { mode: 'tree-reconstruct', rtype: 'pre-in', seq1: 'A,B,C,D,E,K,F,G', seq2: 'B,C,A,D,K,E,F,G', title: 'Dựng cây từ PreOrder + InOrder' } },
            { label: '🧩 In + Post (CK231)', cfg: { mode: 'tree-reconstruct', rtype: 'in-post', seq1: 'D,B,E,A,F,C,G', seq2: 'D,E,B,F,G,C,A', title: 'Dựng cây từ InOrder + PostOrder' } },
            { label: '🧩 Post-BST (CK231)', cfg: { mode: 'tree-reconstruct', rtype: 'post-bst', seq1: '2,5,4,9,12,10,7', seq2: '', title: 'Dựng BST chỉ từ PostOrder' } }
          ],
          checkpoint: {
            q: 'Cho BST có PostOrder (LRN) là `2, 5, 4, 9, 12, 10, 7`. Nút gốc là gì và hai con trực tiếp của gốc là hai số nào?',
            a: 'Gốc là phần tử cuối **`7`**. Nửa nhỏ hơn 7 là `[2, 5, 4]` ⇒ gốc con trái là **`4`**. Nửa lớn hơn 7 là `[9, 12, 10]` ⇒ gốc con phải là **`10`**!'
          },
          bridgeNext: 'Bây giờ ta khai thác sâu sức mạnh của **bất biến BST** cho các bài toán tìm kiếm động, tìm tổ tiên chung LCA và tìm phần tử nhỏ thứ $k$!'
        },
        {
          id: 'bst-4',
          stage: '⚙️ Bất biến BST & Cắt tỉa',
          title: 'Tìm kiếm, Chèn, LCA & Range Query nhờ Bất biến BST',
          subtitle: 'Cẩn thận bẫy định nghĩa BST: toàn bộ cây con trái phải < gốc, không chỉ mỗi con trái!',
          narrative:
            '### 1. Bất biến Toàn cục của BST\n' +
            'Một cây là BST khi và chỉ khi tại **mọi nút $u$**:\n' +
            '- **TOÀN BỘ** các khóa trong cây con trái đều $< u.\\text{key}$.\n' +
            '- **TOÀN BỘ** các khóa trong cây con phải đều $> u.\\text{key}$ (hoặc $\\ge$ tùy quy ước cho phép trùng).\n\n' +
            '> **Cảnh báo bẫy kinh điển:** Chỉ kiểm tra `u->left->key < u->key < u->right->key` là **SAI**! Ví dụ: `10(5(2, 12), 15)` thỏa cục bộ tại mọi nút, nhưng `12` nằm bên trái của `10` nên KHÔNG phải BST! Cách kiểm tra đúng là truyền cận `(minVal, maxVal)` xuống đệ quy hoặc kiểm tra `InOrder` có tăng dần chặt không.\n\n' +
            '### 2. Sức mạnh Cắt tỉa (Pruning)\n' +
            '- **Tìm kiếm / Chèn:** So sánh với gốc để loại bỏ nguyên 1 nửa cây ⇒ $O(h)$.\n' +
            '- **Tổ tiên chung thấp nhất `LCA(a, b)` (CK231 Q38):** Nếu cả `a, b < u->key` thì đi trái; cả `a, b > u->key` thì đi phải; ngược lại chính `u` là LCA!\n' +
            '- **Range Query `[lo, hi]`:** Chỉ đi xuống nhánh trái khi `u->key > lo`, chỉ xuống nhánh phải khi `u->key < hi` ⇒ $O(h + k)$!',
          codeTitle: 'bst_core_ops.cpp — Kiểm tra BST đúng, LCA & Range Count',
          codeComplexity: 'isBST: O(n) · insert/LCA: O(h) · rangeCount: O(h + k)',
          code:
            '// Kiểm tra BST ĐÚNG bằng truyền khoảng hợp lệ (minV, maxV)\n' +
            'bool isValidBST(Node* u, long long minV, long long maxV) {\n' +
            '  if (!u) return true;\n' +
            '  if (u->key <= minV || u->key >= maxV) return false;\n' +
            '  return isValidBST(u->left, minV, u->key) &&\n' +
            '         isValidBST(u->right, u->key, maxV);\n' +
            '}\n\n' +
            '// Tìm Tổ tiên chung thấp nhất (LCA) của hai khóa a, b trên BST — O(h)\n' +
            'Node* lcaBST(Node* u, int a, int b) {\n' +
            '  while (u) {\n' +
            '    if (a < u->key && b < u->key) u = u->left;\n' +
            '    else if (a > u->key && b > u->key) u = u->right;\n' +
            '    else return u; // Điểm rẽ nhánh đầu tiên chính là LCA!\n' +
            '  }\n' +
            '  return nullptr;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 5–6', text: 'Đi sang trái thì thắt chặt cận trên thành `u->key`; đi sang phải thì thắt chặt cận dưới thành `u->key`.' },
            { tag: 'lcaBST', text: 'Không cần lưu mảng đường đi hay đệ quy tốn Stack — chỉ 1 vòng `while` tốn $O(h)$ thời gian và $O(1)$ bộ nhớ!' }
          ],
          simWatch: 'Bấm `Sau ▶` trên **Tìm kiếm BST (`target = 40`)**: xem cách mỗi 1 phép so sánh làm **mờ (cắt tỉa)** trọn một nửa cây mà không bao giờ phải quay lui! Thử chuyển sang **Tìm không thấy (`45 → NULL`)** hoặc **Chèn tuần tự tạo BST**!',
          simConfig: { mode: 'bst-search', tree: '50,30,70,20,40,60,80', target: 40, stepIdx: 0, title: '🔍 Tìm kiếm BST (target = 40) — Cắt tỉa nửa cây từng bước' },
          altSimConfigs: [
            { label: '🔍 Tìm thấy 40 (Cắt nhánh)', cfg: { mode: 'bst-search', tree: '50,30,70,20,40,60,80', target: 40, stepIdx: 0, title: 'Tìm kiếm BST: target = 40 (3 so sánh)' } },
            { label: '❌ Không thấy 45 (→ NULL)', cfg: { mode: 'bst-search', tree: '50,30,70,20,40,60,80', target: 45, stepIdx: 0, title: 'Tìm kiếm BST: target = 45 dừng ở NULL' } },
            { label: '➕ Chèn tuần tự BST', cfg: { mode: 'bst', submode: 'build', insert: '50,30,70,20,40,60,80', stepIdx: 0, title: 'Chèn tuần tự xây dựng BST cân đối' } }
          ],
          checkpoint: {
            q: 'Trên BST hoàn chỉnh `[50, 30, 70, 20, 40, 60, 80]`, nút nào là `LCA(20, 40)` và nút nào là `LCA(40, 60)`?',
            a: '`LCA(20, 40) = 30` (đi từ 50 sang trái tới 30 thì 20 và 40 rẽ hai bên). `LCA(40, 60) = 50` (rẽ ngay tại gốc 50)!'
          },
          bridgeNext: 'Chèn vào BST rất dễ vì nút mới luôn nằm ở lá. Nhưng **Xóa một nút nằm ngay giữa (có đủ 2 con)** thì làm sao giữ nguyên bất biến BST?'
        },
        {
          id: 'bst-5',
          stage: '🔥 Xóa 3 Trường hợp & Thảm họa Skew Tree',
          title: 'Xóa nút 2 con (Max-Left Predecessor) & Điểm yếu chí mạng của BST',
          subtitle: 'Tại sao thay bằng lớn nhất cây con trái bảo toàn 100% bất biến BST — và vì sao BST cần tiến hóa lên AVL',
          narrative:
            '### 1. Ba trường hợp khi xóa khóa `k` khỏi BST\n' +
            '1. **Nút lá (0 con):** Xóa thẳng và gán con trỏ cha về `nullptr`.\n' +
            '2. **Nút 1 con:** Nối thẳng cha của nó tới người con duy nhất rồi `delete` nó.\n' +
            '3. **Nút 2 con (Chuẩn HCMUT — Predecessor):** Ta cần 1 giá trị thay thế `p` sao cho `p` vẫn **lớn hơn mọi nút còn lại bên trái** VÀ **nhỏ hơn mọi nút bên phải**. Chỉ có đúng 2 ứng cử viên thỏa mãn:\n' +
            '   - **Lớn nhất cây con trái (In-Order Predecessor — chuẩn CO2003):** Đi 1 bước sang trái, rồi đi **hết sang phải** (`while (p->right) p = p->right`).\n' +
            '   - *(Hoặc nhỏ nhất cây con phải — In-Order Successor.)*\n' +
            '   Điểm tuyệt vời: `p` **chắc chắn có tối đa 1 con** (con trái) nên xóa `p` quy về Trường hợp 1 hoặc 2!\n\n' +
            '### 2. Điểm yếu chí mạng của BST thường: Cây Xiên (Skew Tree)!\n' +
            'Nếu người dùng chèn dãy tăng dần `10, 20, 30, 40, 50, 60`, BST biến thành **Danh sách liên kết nghiêng hẳn sang phải** có chiều cao $h = n \\implies$ mọi thao tác tìm/chèn/xóa tụt thê thảm xuống **$O(n)$**!',
          codeTitle: 'bst_delete.cpp — Hàm xóa BST chuẩn HCMUT (Max-Left Predecessor)',
          codeComplexity: 'Avg O(log n) · Worst (Skew Tree) O(n)',
          code:
            'Node* deleteBST(Node* root, int k) {\n' +
            '  if (!root) return nullptr;\n' +
            '  if (k < root->key)      root->left  = deleteBST(root->left, k);\n' +
            '  else if (k > root->key) root->right = deleteBST(root->right, k);\n' +
            '  else {\n' +
            '    // TH1 & TH2: 0 con hoặc 1 con\n' +
            '    if (!root->left)  { Node* r = root->right; delete root; return r; }\n' +
            '    if (!root->right) { Node* l = root->left;  delete root; return l; }\n' +
            '    // TH3: Đủ 2 con -> Tìm lớn nhất cây con TRÁI (Predecessor)\n' +
            '    Node* pred = root->left;\n' +
            '    while (pred->right) pred = pred->right;\n' +
            '    root->key = pred->key;                     // Chép khóa lên\n' +
            '    root->left = deleteBST(root->left, pred->key); // Xóa nút pred cũ\n' +
            '  }\n' +
            '  return root;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 10–11', text: '`pred` là nút cực phải của cây con trái, nên chắc chắn `pred->right == nullptr` ⇒ đệ quy ở dòng 13 luôn rơi vào TH1/TH2!' }
          ],
          simWatch: 'Xem từng bước con trỏ **Xóa nút 50 (2 con)**: tìm `50` → bước **1 nhịp TRÁI** (`30`) → đi **hết PHẢI** (`40 → 45`) → chép `45` thay lên gốc → gỡ lá `45` cũ. Sau đó bấm **⚠️ Thảm họa Skew Tree**!',
          simConfig: { mode: 'bst-delete-trace', init: '50,30,70,20,40,60,80,35,45', target: 50, stepIdx: 0, title: 'Xóa nút 2 con 50: 1 Trái → Hết Phải → Thay 45!' },
          altSimConfigs: [
            { label: '✂️ Xóa nút 2 con 50', cfg: { mode: 'bst-delete-trace', init: '50,30,70,20,40,60,80,35,45', target: 50, stepIdx: 0, title: 'Xóa nút 50 trên BST (Predecessor = 45)' } },
            { label: '⚠️ Thảm họa Skew Tree', cfg: { mode: 'bst', submode: 'build', insert: '10,20,30,40,50,60', del: '', stepIdx: 0, title: 'BST suy biến thành đường thẳng H = N = 6!' } }
          ],
          checkpoint: {
            q: 'Tại sao nút Predecessor (lớn nhất cây con trái) chắc chắn KHÔNG THỂ có đủ 2 con?',
            a: 'Vì nếu nó có con phải thì con phải đó sẽ lớn hơn nó, mâu thuẫn với việc nó là nút **lớn nhất** cây con trái! Vậy nó luôn có `right == nullptr`.'
          },
          bridgeNext: '**Kết nối sang Bài 6:** Ta vừa tận mắt thấy BST đổ rạp thành $O(n)$ khi dữ liệu vào theo thứ tự. Làm sao để cây **tự phát hiện mình bị nghiêng và tự xoay lại thẳng đứng** trong $O(1)$? Chào đón **Cây AVL & Cây Splay**!'
        }
      ]
    },

    /* ======================================================================
       BÀI 6: CÂY CÂN BẰNG AVL & CÂY SPLAY
       ====================================================================== */
    {
      id: 'avl-splay',
      number: 6,
      icon: '⚖',
      title: 'Bài 6: Cây Tự Cân bằng — Cây AVL & Cây Splay',
      shortTitle: '6. Cây AVL & Splay',
      examTopic: 'avl-splay',
      overview: 'Chứng minh toán học chiều cao O(log n) của AVL, phẫu thuật từng con trỏ của 4 phép xoay LL/RR/LR/RL khi chèn & xóa, rồi đối chiếu với triết lý tự điều chỉnh của Splay Tree.',
      steps: [
        {
          id: 'avl-1',
          stage: '🌱 Ý tưởng Cân bằng & Chứng minh Fibonacci',
          title: 'Bất biến AVL |BF| ≤ 1 & Tại sao chiều cao luôn O(log n)?',
          subtitle: 'Khắc phục triệt để thảm họa Skew Tree bằng đúng 1 số nguyên `height` ở mỗi nút',
          narrative:
            "### 1. Cây AVL là gì? (Định nghĩa Balance Factor)\n**Cây AVL** (Adelson-Velsky & Landis, 1962) là một **Cây Tìm kiếm Nhị phân (BST) tự cân bằng**: sau mọi thao tác chèn hoặc xóa, nó luôn giữ nguyên bất biến BST (`trái < nút < phải`) **và** đảm bảo tại **mọi nút $u$**, độ chênh lệch chiều cao hai cây con (**Balance Factor — BF**) chỉ nằm trong $\\{-1, 0, +1\\}$:\n$$\\text{BF}(u) = h(u.\\text{left}) - h(u.\\text{right}) \\in \\{-1, 0, +1\\}$$\n- `BF = +1`: nhánh trái cao hơn 1 · `BF = 0`: 2 nhánh cao bằng nhau · `BF = -1`: nhánh phải cao hơn 1.\n- Ngay khi **`BF = +2`** hoặc **`BF = -2`** ⇒ nút $u$ **mất cân bằng**, bắt buộc thực hiện phép **xoay cây (Rotation)** để khôi phục!\n\n### 2. Chứng minh chiều cao AVL luôn là $O(\\log n)$\nGọi $N(h)$ là **số nút ÍT NHẤT** để xây được 1 cây AVL có chiều cao $h$ (1-based):\n- $N(0) = 0$, $N(1) = 1$, $N(2) = 2$.\n- Để cao $h$ mà ít nút nhất, 1 nhánh phải cao $h-1$ và nhánh kia chỉ cần cao $h-2$ (chênh đúng 1):\n  $$N(h) = 1 + N(h-1) + N(h-2) = F_{h+2} - 1$$\nVì dãy Fibonacci tăng theo hàm mũ $\\phi^h \\approx 1.618^h$, đảo ngược lại ta chứng minh được:\n$$h < 1.44 \\log_2(n + 2) = \\mathbf{O(\\log n)}$$\nVới 1 triệu nút, cây AVL chỉ cao tối đa **~28 tầng** (so với 1 triệu tầng của BST xiên)!",
          codeTitle: 'avl_node.cpp — Cấu trúc Node AVL & Hàm tính Balance Factor',
          codeComplexity: 'getHeight / getBF: O(1) · Search: O(log n)',
          code:
            'struct AVLNode {\n' +
            '  int key, height;\n' +
            '  AVLNode *left, *right;\n' +
            '  AVLNode(int k) : key(k), height(1), left(nullptr), right(nullptr) {}\n' +
            '};\n\n' +
            'int h(AVLNode* u) { return u ? u->height : 0; }\n' +
            'int getBF(AVLNode* u) { return u ? h(u->left) - h(u->right) : 0; }\n' +
            'void updateHeight(AVLNode* u) {\n' +
            '  if (u) u->height = 1 + max(h(u->left), h(u->right));\n' +
            '}',
          codeNotes: [
            { tag: 'Lưu height O(1)', text: 'Ta lưu sẵn trường `height` ngay trong `AVLNode` để tính `getBF(u)` chỉ tốn **$O(1)$** (nếu gọi đệ quy tính lại chiều cao thì thuật toán tụt xuống $O(n)$!).' },
            { tag: 'Quy ước dấu BF', text: '`BF > 0`: lệch Trái (Left-Heavy); `BF < 0`: lệch Phải (Right-Heavy); `|BF| == 2`: **Mất cân bằng → Cần xoay ngay!**' }
          ],
          simWatch: 'Chèn đúng dãy tăng dần `10, 20, 30, 40, 50, 60` (từng làm sập BST ở Bài 5!) vào **Cây AVL** bên phải: xem các nhãn `BF` ở góc mỗi nút và chứng kiến cây tự xoay dựng đứng chỉ cao **H = 3** thay vì 6!',
          simConfig: { mode: 'avl', ops: '10,20,30,40,50,60', stepIdx: 0, title: 'AVL giải cứu dãy tăng dần 10..60 (H = 3 thay vì 6!)' },
          checkpoint: {
            q: 'Một cây AVL chiều cao $H = 5$ (1-based) có tối thiểu bao nhiêu nút? (Dùng công thức $N(h) = 1 + N(h-1) + N(h-2)$)',
            a: '$N(1)=1, N(2)=2, N(3)=4, N(4)=7 \\implies N(5) = 1 + 7 + 4 =$ **`12` nút**!'
          },
          bridgeNext: 'Khi một nút chạm `BF = +2` hoặc `-2`, làm sao ta "bẻ trục" cây để kéo chiều cao xuống mà **không phá hỏng thứ tự BST**? Hãy mổ xẻ 2 phép xoay đơn `LL` và `RR`!'
        },
        {
          id: 'avl-2',
          stage: '⚙️ Hai phép Xoay Đơn (LL & RR)',
          title: 'Phẫu thuật Con trỏ của `rotateRight` (LL) & `rotateLeft` (RR)',
          subtitle: 'Tại sao thứ tự InOrder (LNR) vẫn bất biến 100% sau phép xoay?',
          narrative:
            "Hai trường hợp mất cân bằng **thẳng hàng** chỉ cần đúng **1 phép xoay đơn** trong $O(1)$ (chỉ đổi 2–3 con trỏ và cập nhật lại `height` của 2 nút):\n\n### 1. Trường hợp LL (Nghiêng Trái-Trái `/` → `rotateRight(z)`)\nXảy ra khi nút `z` có **`BF = +2`** và con trái `y` có **`BF >= 0`** (`T1 < x < T2 < y < T3 < z < T4`). Ta thực hiện **1 phép Xoay Phải tại `z`**:\n1. Đưa con trái **`y`** lên làm gốc mới thay `z`.\n2. Cho **`z`** tụt xuống làm **con phải** của `y`.\n3. **Chi tiết tinh tế:** Cây con phải cũ của `y` là **`T3`** (chứa các khóa giữa `y` và `z`) chuyển sang làm **con trái mới của `z`**!\n\n### 2. Trường hợp RR (Nghiêng Phải-Phải `\\` → `rotateLeft(x)`)\nXảy ra khi nút `x` có **`BF = -2`** và con phải `y` có **`BF <= 0`** (`T1 < x < T2 < y < T3 < z < T4`). Ta thực hiện **1 phép Xoay Trái tại `x`**:\n1. Đưa con phải **`y`** lên làm gốc mới thay `x`.\n2. Cho **`x`** tụt xuống làm **con trái** của `y`.\n3. **Chi tiết tinh tế:** Cây con trái cũ của `y` là **`T2`** (chứa các khóa giữa `x` và `y`) chuyển sang làm **con phải mới của `x`**!\n\n### 3. Kiểm chứng thứ tự InOrder (bất biến 100%):\n- **Trước xoay:** `T1 — x — T2 — y — T3 — z — T4`\n- **Sau xoay:** `T1 — x — T2 — y — T3 — z — T4` ⇒ **GIỐNG HỆT NHAU!** *(Bấm sơ đồ `LL` / `RR` ngay bên dưới để nhìn trực quan `T2`/`T3` đổi chủ!)*",
          codeTitle: 'avl_single_rotations.cpp — Xoay Phải (LL) & Xoay Trái (RR) trong O(1)',
          codeComplexity: 'Time O(1) · Space O(1)',
          code:
            'AVLNode* rotateLeft(AVLNode* x) {      // Dùng cho trường hợp RR\n' +
            '  AVLNode* y  = x->right;\n' +
            '  AVLNode* T2 = y->left;               // Giữ cây con kẹp giữa (x < T2 < y)\n' +
            '  y->left  = x;                        // x tụt xuống làm con trái của y\n' +
            '  x->right = T2;                       // T2 chuyển nhà sang làm con phải của x\n' +
            '  updateHeight(x);                     // CẬP NHẬT x (nút dưới) TRƯỚC!\n' +
            '  updateHeight(y);                     // RỒI MỚI cập nhật y (gốc mới)!\n' +
            '  return y;                            // Trả về gốc mới của cây con\n' +
            '}\n\n' +
            'AVLNode* rotateRight(AVLNode* y) {     // Dùng cho trường hợp LL\n' +
            '  AVLNode* x  = y->left;\n' +
            '  AVLNode* T2 = x->right;\n' +
            '  x->right = y;\n' +
            '  y->left  = T2;\n' +
            '  updateHeight(y);                     // Cập nhật y (dưới) trước\n' +
            '  updateHeight(x);                     // Cập nhật x (trên) sau\n' +
            '  return x;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 6–7', text: '**Lỗi hay gặp khi code:** Nếu gọi `updateHeight(y)` trước `updateHeight(x)`, `y` sẽ đọc chiều cao CŨ (sai) của `x`!' },
            { tag: 'Nhận diện nhanh', text: 'LL: `BF(u) = +2, BF(u->left) >= 0` → `rotateRight(u)`. RR: `BF(u) = -2, BF(u->right) <= 0` → `rotateLeft(u)`.' }
          ],
          simWatch: 'Bấm từng bước mô phỏng **CK231 Q37** (`2, 8, 12, 3, 4`) bên phải: bạn sẽ thấy **2 phép xoay RR liên tiếp** — lần 1 tại `2` khi chèn `12`, lần 2 tại `2` khi chèn `4` → cho ra đúng PreOrder `8 3 2 4 12`!',
          simConfig: { mode: 'avl', ops: '2, 8, 12, 3, 4', stepIdx: 0, title: 'CK231 Q37 — Quan sát 2 phép xoay đơn RR' },
          checkpoint: {
            q: 'Trong `rotateLeft(x)`, sau khi đổi con trỏ xong, nút nào phải được gọi `updateHeight()` trước: `x` hay `y`? Tại sao?',
            a: 'Phải gọi **`updateHeight(x)` trước**! Vì sau xoay, `x` trở thành con của `y`, nên chiều cao mới của `y` phụ thuộc vào chiều cao mới của `x`!'
          },
          bridgeNext: 'Xoay đơn hoạt động hoàn hảo khi 3 nút tạo thành đường thẳng (`LL` hoặc `RR`). Nhưng nếu 3 nút **gấp khúc hình chữ Z** (Trái rồi Phải `LR`, hoặc Phải rồi Trái `RL`) thì sao?'
        },
        {
          id: 'avl-3',
          stage: '🌀 Hai phép Xoay Kép (LR & RL)',
          title: 'Xử lý đường gấp khúc: Tại sao LR và RL cần 2 bước xoay?',
          subtitle: 'Bước 1: Duỗi thẳng góc gấp khúc thành LL/RR · Bước 2: Xoay đơn cân bằng gốc',
          narrative:
            'Thử tưởng tượng cây `10 → trái 5 → phải 8` (**LR — Right of Left**). Nếu bạn cố xoay phải ngay tại `10`, nút `8` sẽ chuyển sang thành con trái của `10` → cây biến thành `5 → phải 10 → trái 8` (lệch ngược lại thành `RL`, **vẫn mất cân bằng!**).\n\n' +
            '### Tư duy giải quyết cực kỳ trực quan:\n' +
            '- **Trường hợp LR (`BF(u) = +2` và `BF(u->left) < 0`):**\n' +
            '  1. **Xoay TRÁI** tại con trái `u->left` → duỗi thẳng gấp khúc về dạng `LL` (`10 → 8 → 5`)!\n' +
            '  2. **Xoay PHẢI** tại gốc `u` → `8` lên đỉnh cân bằng `8(5, 10)`!\n' +
            '- **Trường hợp RL (`BF(u) = -2` và `BF(u->right) > 0`):**\n' +
            '  1. **Xoay PHẢI** tại con phải `u->right` → duỗi thẳng về dạng `RR`!\n' +
            '  2. **Xoay TRÁI** tại gốc `u` → cân bằng hoàn hảo!\n\n' +
            '> **Định lý Chèn AVL:** Sau khi chèn 1 khóa mới, ta chỉ cần **tối đa 1 lần tái cân bằng** (1 xoay đơn hoặc 1 xoay kép) ở nút mất cân bằng **thấp nhất** là chiều cao cây con quay về đúng như cũ ⇒ toàn bộ tổ tiên phía trên tự động cân bằng theo!',
          codeTitle: 'avl_insert.cpp — Hàm chèn AVL hoàn chỉnh đủ cả 4 trường hợp',
          codeComplexity: 'Time O(log n) · Tối đa 1 lần tái cân bằng',
          code:
            'AVLNode* rebalance(AVLNode* u) {\n' +
            '  updateHeight(u);\n' +
            '  int bf = getBF(u);\n' +
            '  if (bf > 1) {                          // Lệch TRÁI\n' +
            '    if (getBF(u->left) < 0)              // Trường hợp LR: duỗi thẳng trước!\n' +
            '      u->left = rotateLeft(u->left);\n' +
            '    return rotateRight(u);               // Xoay phải (LL hoặc bước 2 của LR)\n' +
            '  }\n' +
            '  if (bf < -1) {                         // Lệch PHẢI\n' +
            '    if (getBF(u->right) > 0)             // Trường hợp RL: duỗi thẳng trước!\n' +
            '      u->right = rotateRight(u->right);\n' +
            '    return rotateLeft(u);                // Xoay trái (RR hoặc bước 2 của RL)\n' +
            '  }\n' +
            '  return u;\n' +
            '}\n\n' +
            'AVLNode* insertAVL(AVLNode* u, int k) {\n' +
            '  if (!u) return new AVLNode(k);\n' +
            '  if (k < u->key)      u->left  = insertAVL(u->left, k);\n' +
            '  else if (k > u->key) u->right = insertAVL(u->right, k);\n' +
            '  else return u;\n' +
            '  return rebalance(u); // Cập nhật chiều cao & xoay ngược từ dưới lên!\n' +
            '}',
          codeNotes: [
            { tag: 'Hàm rebalance()', text: 'Gom cả 4 ca `LL/RR/LR/RL` vào duy nhất 1 hàm `rebalance(u)` dùng `getBF(u->left)` và `getBF(u->right)` giúp tái sử dụng **y hệt** cho cả `insertAVL` lẫn `deleteAVL`!' }
          ],
          simWatch: 'Chạy từng bước **CK201 Q13** (`2, 1, 4, 5, 9, 3, 6, 7`) ở bên phải: đặc biệt chú ý lúc chèn **`3`** (gây xoay kép **RL** tại `2`) và chèn **`7`** (gây xoay kép **LR** tại `9`)!',
          simConfig: { mode: 'avl', ops: '2, 1, 4, 5, 9, 3, 6, 7', stepIdx: 0, title: 'CK201 Q13 — Trọn bộ RR, RL & LR trên 1 cây AVL' },
          checkpoint: {
            q: 'Trên cây AVL, nút `71` có `BF = -2` và con phải `82` có `BF = +1`. Đây là trường hợp nào và thứ tự xoay ra sao?',
            a: 'Đây là trường hợp **RL (Left of Right)** (`CK211 Q4 & Q6`): bước 1 **xoay PHẢI tại `82`**, bước 2 **xoay TRÁI tại `71`**!'
          },
          bridgeNext: 'Chèn vào AVL chỉ xoay tối đa 1 lần rồi dừng. Còn **XÓA trên AVL** có điểm gì khác biệt cực kỳ nguy hiểm mà đề thi cuối kỳ HCMUT rất thích ra?'
        },
        {
          id: 'avl-4',
          stage: '🔥 Xóa trên AVL & Hiệu ứng Cascade',
          title: 'Xóa nút trên AVL: Predecessor + Xoay liên hoàn ngược tới gốc!',
          subtitle: 'Tại sao xóa 1 nút có thể kích hoạt nhiều phép xoay liên tiếp dọc đường về gốc?',
          narrative:
            'Quy trình **Xóa trên AVL** gồm 2 pha ghép lại cực gọn:\n' +
            '1. **Pha 1:** Xóa y hệt như BST (nếu 2 con thì thay bằng **Lớn nhất cây con trái — Predecessor** chuẩn HCMUT).\n' +
            '2. **Pha 2:** Khi đệ quy quay lui từ vị trí vừa xóa ngược lên gốc, gọi **`rebalance(u)` tại MỌI tổ tiên** trên đường đi!\n\n' +
            '### Điểm khác biệt sinh tử giữa Chèn và Xóa:\n' +
            '- **Khi Chèn:** Một phép xoay giữ chiều cao cây con như cũ ⇒ **tối đa 1 lần xoay** là xong.\n' +
            '- **Khi Xóa:** Một phép xoay có thể **làm giảm chiều cao cây con đi 1** ⇒ khiến nút cha phía trên lại tiếp tục bị lệch `|BF| = 2`! Do đó xóa 1 nút trên AVL có thể kích hoạt **hiệu ứng domino (Cascade)** lên tới $O(\\log n)$ phép xoay!\n\n' +
            '### Lưu ý tinh tế khi `BF(con) == 0` lúc xóa:\n' +
            'Nếu `BF(u) = -2` mà con phải có **`BF(u->right) == 0`**, chỉ cần **1 xoay đơn Trái (`RR`)** (không phải xoay kép `RL`!). Hàm `rebalance()` ở Chặng 3 đã xử lý đúng điều này bằng `if (getBF(u->right) > 0)`!',
          codeTitle: 'avl_delete.cpp — Hàm xóa AVL gọi lại đúng rebalance(u)',
          codeComplexity: 'Time O(log n) · Tối đa O(log n) phép xoay (Cascade)',
          code:
            'AVLNode* deleteAVL(AVLNode* u, int k) {\n' +
            '  if (!u) return nullptr;\n' +
            '  if (k < u->key)      u->left  = deleteAVL(u->left, k);\n' +
            '  else if (k > u->key) u->right = deleteAVL(u->right, k);\n' +
            '  else {\n' +
            '    if (!u->left || !u->right) {\n' +
            '      AVLNode* child = u->left ? u->left : u->right;\n' +
            '      delete u;\n' +
            '      return child;\n' +
            '    }\n' +
            '    AVLNode* pred = u->left;\n' +
            '    while (pred->right) pred = pred->right; // Max-Left Predecessor\n' +
            '    u->key = pred->key;\n' +
            '    u->left = deleteAVL(u->left, pred->key);\n' +
            '  }\n' +
            '  return rebalance(u); // Chạy ngược lên TẤT CẢ tổ tiên -> bắt trọn Cascade!\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 16', text: 'Nhờ đặt `return rebalance(u)` ở cuối hàm đệ quy, mọi tổ tiên từ nơi xóa `pred` lên đến tận gốc đều được kiểm tra và tái cân bằng!' }
          ],
          simWatch: 'Chạy từng bước **CK182 C2** ở bên phải: xóa duy nhất số **`1`** làm mất cân bằng tại `2` (xoay `RR`), giảm chiều cao nhánh trái của `5`, khiến ngay tại gốc `5` lại tiếp tục mất cân bằng và xoay tiếp lần thứ 2!',
          simConfig: { mode: 'avl', init: '5(2(1,3(N,4)),8(6(N,7),10(9,11(N,12))))', del: '1', stepIdx: 0, title: 'CK182 C2 — Xóa 1 gây Cascade 2 lần xoay liên hoàn!' },
          altSimConfigs: [
            { label: '💥 Cascade (CK182 C2)', cfg: { mode: 'avl', init: '5(2(1,3(N,4)),8(6(N,7),10(9,11(N,12))))', del: '1', stepIdx: 0, title: 'CK182 C2 — Xóa 1 gây xoay liên hoàn' } },
            { label: '✂️ Xóa gốc 50 (CK201 Q14)', cfg: { mode: 'avl', init: '50 40 30 10 45 60 55', del: '50', stepIdx: 0, title: 'CK201 Q14 — Xóa 50, tổng L2 = 105' } },
            { label: '✂️ Xóa 13 (CK231 Q45)', cfg: { mode: 'avl', init: '25(13(10,20(15,22)),40(30,N))', del: '13', stepIdx: 0, title: 'CK231 Q45 — Xóa 13 → NLR 25 20 15 22 40 30' } }
          ],
          checkpoint: {
            q: 'Cho cây AVL có PreOrder `50 40 30 10 45 60 55` (CK201 Q14). Sau khi xóa `50` (thay bằng Max-Left `45`), cây có cần xoay không và tổng mức L2 là bao nhiêu?',
            a: 'Thay `50` bằng `45`: nhánh trái còn `40(30(10,N), N)` bị lệch **`LL`** (`BF(40) = +2`) → xoay phải tại `40` thành `30(10, 40)`! Các nút ở mức L2 là `10, 40, 55` ⇒ Tổng = **`105`**!'
          },
          bridgeNext: 'AVL kiểm soát chặt chiều cao bằng biến `height` nhưng phải tốn công bảo trì cân bằng ngay cả với các khóa ít ai đụng tới. Có một triết lý khác cực kỳ thông minh: **Splay Tree**!'
        },
        {
          id: 'avl-5',
          stage: '⚡ Triết lý Tự điều chỉnh — Splay Tree',
          title: 'Splay Tree: Không cần `height`/`BF`, dùng Zig-Zig & Zig-Zag đạt Amortized O(log n)',
          subtitle: 'Tận dụng tính cục bộ (Locality of Reference): nút vừa truy cập bay thẳng lên gốc!',
          narrative:
            'Sleator & Tarjan (1985) phát minh **Splay Tree** dựa trên nguyên lý 80/20 thực tế: *20% dữ liệu thường chiếm 80% lượt truy cập*. Splay Tree **KHÔNG lưu `height` hay `BF`** — thay vào đó, mỗi khi **Search, Insert hoặc Delete**, ta gọi phép **`splay(x)`** kéo nút `x` lên tận gốc bằng 3 cặp xoay:\n\n' +
            '1. **Zig / Zag (Cha là gốc):** 1 phép xoay đơn đưa `x` lên gốc.\n' +
            '2. **Zig-Zig / Zag-Zag (Thẳng hàng Trái-Trái / Phải-Phải):** **Xoay ÔNG (`g`) TRƯỚC, rồi mới xoay CHA (`p`)!** *(Chính thứ tự xoay Ông trước này giúp cắt giảm một nửa chiều sâu đường đi, đạt Amortized $O(\\log n)$!)*\n' +
            '3. **Zig-Zag / Zag-Zig (Gấp khúc Trái-Phải / Phải-Trái):** **Xoay CHA (`p`) TRƯỚC, rồi xoay ÔNG (`g`)** (giống hệt LR/RL của AVL).\n\n' +
            '### Lưu ý 2 chi tiết hay ra thi về Splay Tree:\n' +
            '- **Search KHÔNG TÌM THẤY:** Splay **nút cuối cùng đã ghé thăm** trước khi gặp `NULL` lên gốc!\n' +
            '- **Delete:** Có 2 biến thể trong slide/đề HCMUT — **Bottom-Up** (xóa như BST rồi splay cha của nút bị xóa) và **Top-Down** (splay nút cần xóa lên gốc, tách thành 2 cây `L` và `R`, splay Max của `L` lên làm gốc rồi gắn `R` sang phải).',
          codeTitle: 'splay_core.cpp — 3 trường hợp của thao tác splay(x)',
          codeComplexity: 'Amortized O(log n) · Single Worst O(n) · Không tốn bit cân bằng',
          code:
            'void splay(SNode* x) {\n' +
            '  while (x->parent != nullptr) {\n' +
            '    SNode* p = x->parent;\n' +
            '    SNode* g = p->parent;\n' +
            '    if (!g) {                                      // 1. Zig / Zag\n' +
            '      if (x == p->left) rotateRight(p);\n' +
            '      else              rotateLeft(p);\n' +
            '    } else if (x == p->left && p == g->left) {     // 2a. Zig-Zig: Ông trước!\n' +
            '      rotateRight(g); rotateRight(p);\n' +
            '    } else if (x == p->right && p == g->right) {   // 2b. Zag-Zag: Ông trước!\n' +
            '      rotateLeft(g);  rotateLeft(p);\n' +
            '    } else if (x == p->right && p == g->left) {    // 3a. Zig-Zag: Cha trước!\n' +
            '      rotateLeft(p);  rotateRight(g);\n' +
            '    } else {                                       // 3b. Zag-Zig: Cha trước!\n' +
            '      rotateRight(p); rotateLeft(g);\n' +
            '    }\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 8–11', text: 'Nếu bạn xoay `p` trước `g` trong Zig-Zig (chiến lược ngây thơ), cây xiên vẫn hoàn cây xiên và chi phí tụt về $O(n)$ mỗi bước! Xoay **`g` trước** mới là linh hồn của Splay Tree.' }
          ],
          simWatch: 'Chạy từng bước **CK201 Q10** (`7, 15, 6, 16, 9, 11, 4`) ở bên phải: quan sát mỗi khóa vừa chèn bay vèo lên gốc qua các phép `Zag`, `Zig-Zag`, `Zig-Zig` — cuối cùng chiều cao đúng `H = 4`!',
          simConfig: { mode: 'splay', ops: '7, 15, 6, 16, 9, 11, 4', stepIdx: 0, title: 'CK201 Q10 — Splay Tree chèn 7 khóa (H = 4)' },
          altSimConfigs: [
            { label: '🌀 Splay Insert (CK201)', cfg: { mode: 'splay', ops: '7, 15, 6, 16, 9, 11, 4', stepIdx: 0, title: 'CK201 Q10 — Splay Tree chèn 7 khóa' } },
            { label: '✂️ Top-Down Delete (Quiz)', cfg: { mode: 'splay', ops: '15,10,20,8,12,17,25,S:13', del: '15', splayMode: 'top-down', stepIdx: 0, title: 'Splay Search không thấy & Top-Down Delete' } }
          ],
          checkpoint: {
            q: 'Tìm kiếm khóa `13` (KHÔNG tồn tại) trên cây Splay, nút nào sẽ bị splay lên gốc?',
            a: 'Nút lá cuối cùng ghé thăm trước khi đụng `NULL` (chính là nút kế cận gần nhất của `13`, VD `12` hoặc `15`) sẽ được splay lên gốc!'
          },
          bridgeNext: '**Kết nối sang Bài 7:** Cả AVL và Splay đều chỉ chứa **1 khóa / nút** nên rất phù hợp trên RAM. Nhưng khi dữ liệu lớn tới hàng trăm GB nằm trên **đĩa cứng (SSD/HDD)** của Cơ sở dữ liệu, mỗi nút chỉ chứa 1 khóa sẽ khiến ta đọc đĩa tới 30 lần! Ta cần cây nhiều nhánh: **B-Tree**!'
        }
      ]
    },

    /* ======================================================================
       BÀI 7: CÂY B-TREE (MULTIWAY SEARCH TREE)
       ====================================================================== */
    {
      id: 'btree',
      number: 7,
      icon: '🗂',
      title: 'Bài 7: Cây B-Tree Bậc m — Tối ưu Bộ nhớ Ngoài & Cơ sở dữ liệu',
      shortTitle: '7. Cây B-Tree',
      examTopic: 'btree',
      overview: 'Hiểu lý do B-Tree thống trị hệ quản trị CSDL (MySQL, PostgreSQL), 5 tính chất bất biến, cơ chế tách nút từ dưới lên (Split) và quy trình xóa Borrow/Merge.',
      steps: [
        {
          id: 'bt-1',
          stage: '🌱 Bài toán Đĩa cứng (Disk I/O)',
          title: 'Tại sao AVL rất nhanh trên RAM nhưng thất bại trên Cơ sở dữ liệu lớn?',
          subtitle: 'Mỗi nút B-Tree chứa cả một trang đĩa (Page) gồm hàng trăm khóa để ép chiều cao xuống h = 3..4',
          narrative:
            'Truy cập RAM mất ~100 nanosecond, trong khi đọc 1 khối dữ liệu (block 4KB–16KB) từ ổ đĩa mất tới vài trăm microsecond đến millisecond (**chậm hơn gấp hàng chục nghìn lần!**). Tuy nhiên, một khi đầu đọc đã chạm đĩa, đọc 1 byte hay đọc trọn 1 trang 4KB tốn thời gian gần như nhau.\n\n' +
            '### Ý tưởng đột phá của Bayer & McCreight (1972) — B-Tree:\n' +
            'Thay vì mỗi nút chỉ chứa 1 khóa và rẽ 2 nhánh như AVL, ta thiết kế mỗi nút vừa khít **1 trang đĩa** chứa tối đa **`m - 1` khóa** (sắp tăng dần) và rẽ ra tối đa **`m` cây con**!\n\n' +
            '### Sức mạnh của cơ số logarit lớn $\\log_m N$:\n' +
            'Với bậc $m = 1000$:\n' +
            '- Chiều cao $h = 3$ đã chứa được tới $1000^3 - 1 \\approx$ **1 TỶ khóa**!\n' +
            '- Nghĩa là tìm 1 bản ghi trong 1 tỷ dòng dữ liệu chỉ cần **3 lần đọc đĩa** (so với 30 lần của cây nhị phân)!',
          codeTitle: 'btree_node.cpp — Cấu trúc 1 nút B-Tree bậc m',
          codeComplexity: 'Search / Insert / Delete: O(log_m n) Disk I/Os',
          code:
            'struct BTreeNode {\n' +
            '  int m;                       // Bậc của B-Tree (tối đa m con, m-1 khóa)\n' +
            '  vector<int> keys;            // Danh sách khóa tăng dần: k[0] < k[1] < ... < k[t-1]\n' +
            '  vector<BTreeNode*> children; // t + 1 con trỏ cây con:\n' +
            '                               // children[0] < k[0] < children[1] < k[1] < ... < children[t]\n' +
            '  bool leaf;\n' +
            '  BTreeNode(int order, bool isLeaf) : m(order), leaf(isLeaf) {}\n' +
            '};',
          codeNotes: [
            { tag: 'Bất biến phân tách', text: 'Một nút có $t$ khóa sẽ đóng vai trò như $t$ vách ngăn chia không gian khóa thành đúng $t + 1$ khoảng con!' }
          ],
          simWatch: 'Nhìn cây B-Tree bậc **`m = 5`** (CK201 Q15) bên phải: chứa trọn **18 khóa** mà chiều cao chỉ vỏn vẹn **`h = 3`**, mọi nút lá nằm thẳng tắp trên cùng một đường ngang!',
          simConfig: { mode: 'btree', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', del: '', rMin: 10, rMax: 30, title: 'CK201 Q15 — B-Tree m=5 chứa 18 khóa chỉ cao h = 3' },
          checkpoint: {
            q: 'Một cây B-Tree bậc $m = 4$ có chiều cao $h = 4$ (1-based) có thể chứa tối đa bao nhiêu khóa (entries)?',
            a: 'Tối đa $m^h - 1 = 4^4 - 1 = 256 - 1 =$ **`255` khóa** (`CK221 Q24`)!'
          },
          bridgeNext: 'Để đảm bảo không bao giờ bị nút quá rỗng (phí trang đĩa) hay cây bị lệch tầng, B-Tree bắt buộc phải tuân thủ **5 bất biến nghiêm ngặt** nào?'
        },
        {
          id: 'bt-2',
          stage: '🧱 5 Bất biến B-Tree Bậc m',
          title: 'Quy tắc Tối thiểu / Tối đa Khóa & Cây phát triển từ Dưới lên Gốc',
          subtitle: 'Mọi nút không phải gốc phải đầy ít nhất nửa dung lượng (≥ ⌈m/2⌉ − 1 khóa)',
          narrative:
            'Một cây tìm kiếm nhiều nhánh là **B-Tree bậc $m$** khi và chỉ khi thỏa đồng thời **5 luật thép**:\n' +
            '1. **Số con tối đa:** Mọi nút có tối đa $m$ cây con (⇒ tối đa **`m - 1` khóa**).\n' +
            '2. **Số con tối thiểu (nút nội khác gốc):** Ít nhất **`⌈m/2⌉` cây con** (⇒ ít nhất **`⌈m/2⌉ − 1` khóa**).\n' +
            '3. **Nút gốc (Root):** Nếu không phải lá thì có ít nhất **2 cây con** (tối thiểu **1 khóa**).\n' +
            '4. **Cân bằng hoàn hảo:** **Tất cả các nút lá đều nằm ở cùng 1 mức**!\n' +
            '5. **Số khóa & số con:** Mọi nút nội có $t$ khóa phải có đúng $t + 1$ cây con.\n\n' +
            '| Bậc `m` | Min khóa (khác gốc) | Max khóa | Min con | Max con |\n' +
            '|---|---|---|---|---|\n' +
            '| `m = 3` (2-3 Tree) | `1` | `2` | `2` | `3` |\n' +
            '| `m = 4` (2-3-4 Tree) | `1` | `3` | `2` | `4` |\n' +
            '| `m = 5` | **`2`** | **`4`** | `3` | `5` |\n' +
            '| `m = 6` | `2` | `5` | `3` | `6` |',
          codeTitle: 'btree_search.cpp — Tìm kiếm trên B-Tree bậc m',
          codeComplexity: 'Time O(m · log_m n) hay O(log_2 n) nếu tìm nhị phân trong nút',
          code:
            'BTreeNode* searchBTree(BTreeNode* u, int k) {\n' +
            '  if (!u) return nullptr;\n' +
            '  int i = 0;\n' +
            '  // Tìm khóa đầu tiên >= k trong nút hiện tại\n' +
            '  while (i < (int)u->keys.size() && k > u->keys[i]) i++;\n' +
            '  if (i < (int)u->keys.size() && u->keys[i] == k) return u; // Tìm thấy!\n' +
            '  if (u->leaf) return nullptr;                              // Tới lá mà không có\n' +
            '  return searchBTree(u->children[i], k); // Rẽ xuống đúng khoảng con thứ i\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 8', text: 'Nếu `k` lớn hơn toàn bộ $t$ khóa trong nút, `i` sẽ bằng `t` và đi thẳng xuống cây con cực phải `children[t]`.' }
          ],
          simWatch: 'Xem cây B-Tree **`m = 3`** (2-3 Tree) bên phải với 7 khóa `10..70`: để ý mọi nút đều chỉ có **1 hoặc 2 khóa**, và chiều cao chỉ tăng lên khi chính nút gốc bị tách!',
          simConfig: { mode: 'btree', order: 3, insert: '10,20,30,40,50,60,70', del: '', rMin: 10, rMax: 50, stepIdx: 0, title: 'B-Tree m=3 — Quan sát cây phát triển từ dưới lên gốc' },
          checkpoint: {
            q: 'Trong B-Tree bậc `m = 5`, một nút lá (không phải gốc) có được phép chỉ chứa đúng **1 khóa** không?',
            a: '**KHÔNG!** Vì số khóa tối thiểu của nút khác gốc là $\\lceil 5/2 \\rceil - 1 = 3 - 1 =$ **`2` khóa**. Nếu bị giảm xuống 1 khóa là xảy ra **Underflow**!'
          },
          bridgeNext: 'Nếu mọi lá bắt buộc nằm cùng 1 tầng, thì khi chèn một khóa mới ta KHÔNG được móc lá mới xuống dưới! Vậy B-Tree chèn khóa bằng cách nào?'
        },
        {
          id: 'bt-3',
          stage: '⚙️ Phép Chèn & Tách nút (Split)',
          title: 'Cơ chế Chèn B-Tree: Luôn chèn ở Lá → Tràn m khóa → Tách đẩy Median lên Cha',
          subtitle: 'Tại sao chiều cao B-Tree chỉ tăng khi chính nút GỐC bị tách đôi?',
          narrative:
            'Quy trình chèn khóa `k` vào B-Tree bậc $m$ gồm 3 bước cực kỳ mạch lạc:\n' +
            '1. **Tìm lá thích hợp:** Đi từ gốc xuống đúng nút lá chứa khoảng của `k` rồi chèn `k` vào đúng vị trí tăng dần.\n' +
            '2. **Kiểm tra tràn (Overflow):** Nếu số khóa trong nút $\\le m - 1$ ⇒ **XONG!**\n' +
            '3. **Tách nút (Split) khi chạm `m` khóa:**\n' +
            '   - Chọn **khóa trung vị (Median)** ở chỉ số `mid = ⌊m/2⌋` (hoặc `⌊(m-1)/2⌋` khi $m$ chẵn).\n' +
            '   - Tách nút hiện tại thành 2 nửa: nửa trái `[0..mid-1]` và nửa phải `[mid+1..m-1]` (cả hai đều thỏa $\\ge \\lceil m/2 \\rceil - 1$ khóa!).\n' +
            '   - **Đẩy khóa trung vị `keys[mid]` lên nút cha**!\n' +
            '   - Nếu nút cha lại tràn $m$ khóa, tiếp tục tách lan truyền lên trên. Nếu **nút gốc** bị tách, tạo ra một **gốc mới** chứa duy nhất khóa trung vị ⇒ **cả cây đồng loạt cao thêm 1 tầng**, giữ mọi lá vẫn thẳng hàng tuyệt đối!',
          codeTitle: 'btree_split.cpp — Phép tách nút khi tràn m khóa',
          codeComplexity: 'Split: O(m) · Insert tổng thể: O(log_m n)',
          code:
            '// Tách nút con tràn `fullChild` thành 2 nút và đẩy median lên `parent`\n' +
            'void splitNode(BTreeNode* parent, int childIdx) {\n' +
            '  BTreeNode* full = parent->children[childIdx];\n' +
            '  int mid = full->keys.size() / 2;\n' +
            '  int medianKey = full->keys[mid];\n' +
            '  BTreeNode* rightSibling = new BTreeNode(full->m, full->leaf);\n' +
            '  // Chuyển nửa khóa bên phải sang nút anh em mới\n' +
            '  rightSibling->keys.assign(full->keys.begin() + mid + 1, full->keys.end());\n' +
            '  full->keys.resize(mid);\n' +
            '  if (!full->leaf) {\n' +
            '    rightSibling->children.assign(full->children.begin() + mid + 1, full->children.end());\n' +
            '    full->children.resize(mid + 1);\n' +
            '  }\n' +
            '  parent->keys.insert(parent->keys.begin() + childIdx, medianKey);\n' +
            '  parent->children.insert(parent->children.begin() + childIdx + 1, rightSibling);\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 10–12', text: 'Nếu tách nút nội (không phải lá), đừng quên tách luôn mảng con trỏ `children` sang nút anh em bên phải tương ứng!' }
          ],
          simWatch: 'Bấm từng bước mô phỏng **CK201 Q15 (`m = 5`)** bên phải: chú ý các bước có nhãn màu vàng **`SPLIT`** — thấy ngay nút tràn 5 khóa tách đôi đẩy khóa giữa lên gốc (`9`, rồi `24`, rồi `14` lên làm gốc tầng 0)!',
          simConfig: { mode: 'btree', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', del: '', rMin: 10, rMax: 30, stepIdx: 4, title: 'CK201 Q15 — Quan sát từng pha SPLIT trên B-Tree m=5' },
          checkpoint: {
            q: 'Khi chèn vào B-Tree `m = 3` (tối đa 2 khóa/nút) đang có 1 nút gốc `[10, 20]`, ta chèn thêm `30`. Nút gốc mới và 2 lá mới là gì?',
            a: 'Tạm có `[10, 20, 30]` (tràn 3 khóa) ⇒ đẩy trung vị **`20`** lên làm gốc mới; lá trái là **`[10]`**, lá phải là **`[30]`**!'
          },
          bridgeNext: 'Chèn tràn thì **Tách (Split)**. Vậy khi XÓA làm một nút bị thiếu khóa (**Underflow** $< \\lceil m/2 \\rceil - 1$), ta làm thế nào để vá lại mà vẫn giữ mọi lá cùng tầng?'
        },
        {
          id: 'bt-4',
          stage: '🔥 Phép Xóa B-Tree (Borrow & Merge)',
          title: 'Xóa trên B-Tree: Thay Predecessor → Mượn anh em (Borrow) → Hợp nhất (Merge)',
          subtitle: 'Luôn quy việc xóa ở nút nội về xóa ở nút lá, rồi sửa Underflow bằng đúng 2 chiêu',
          narrative:
            'Xóa trên B-Tree nghe có vẻ đáng sợ nhưng thực chất chỉ xoay quanh **3 bước hệ thống**:\n\n' +
            '### Bước 1: Quy về xóa ở Lá\n' +
            '- Nếu khóa `k` nằm ở **nút nội**: thay `k` bằng **khóa lớn nhất của cây con trái liền kề (Predecessor — nằm ở lá!)**, rồi xóa khóa Predecessor đó khỏi lá.\n' +
            '- Nếu sau khi xóa, nút lá vẫn còn $\\ge \\lceil m/2 \\rceil - 1$ khóa ⇒ **XONG NGAY!**\n\n' +
            '### Bước 2: Sửa Underflow bằng Mượn khóa (Borrow / Rotation)\n' +
            'Kiểm tra anh em liền kề bên trái hoặc phải: nếu có anh em **dư khóa** ($> \\lceil m/2 \\rceil - 1$), ta không mượn thẳng ngang hàng mà phải **xoay qua khóa phân cách ở Cha**:\n' +
            '- Kéo khóa phân cách ở Cha xuống nút bị thiếu.\n' +
            '- Đẩy khóa biên của anh em dư lên thế chỗ ở Cha!\n\n' +
            '### Bước 3: Hợp nhất (Merge) nếu cả 2 anh em đều sát đáy\n' +
            '- Gộp **Nút bị thiếu + Khóa phân cách ở Cha + Nút anh em** thành 1 nút duy nhất!\n' +
            '- Vì Cha vừa mất 1 khóa, kiểm tra tiếp xem Cha có bị Underflow không (lặp lên trên; nếu Gốc rỗng hẳn thì cây giảm chiều cao đi 1!).',
          codeTitle: 'btree_delete_logic.cpp — Khung xử lý Underflow (Borrow vs Merge)',
          codeComplexity: 'Time O(log_m n)',
          code:
            '// Xử lý nút con `children[i]` đang bị Underflow (< minKeys)\n' +
            'void fixUnderflow(BTreeNode* parent, int i) {\n' +
            '  int minK = (parent->m + 1) / 2 - 1;\n' +
            '  // Ưu tiên 1: Mượn anh em TRÁI nếu dư khóa\n' +
            '  if (i > 0 && (int)parent->children[i - 1]->keys.size() > minK) {\n' +
            '    borrowFromLeft(parent, i);  // Kéo parent->keys[i-1] xuống, đẩy max trái lên\n' +
            '  }\n' +
            '  // Ưu tiên 2: Mượn anh em PHẢI nếu dư khóa\n' +
            '  else if (i + 1 < (int)parent->children.size() &&\n' +
            '           (int)parent->children[i + 1]->keys.size() > minK) {\n' +
            '    borrowFromRight(parent, i); // Kéo parent->keys[i] xuống, đẩy min phải lên\n' +
            '  }\n' +
            '  // Phương án 3: Cả 2 anh em đều sát đáy -> MERGE (gộp + kéo khóa cha xuống)!\n' +
            '  else {\n' +
            '    if (i > 0) mergeNodes(parent, i - 1); // Gộp trái + cha + mình\n' +
            '    else       mergeNodes(parent, i);     // Gộp mình + cha + phải\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'Tại sao qua Cha?', text: 'Nếu chuyển thẳng khóa từ anh em sang mà không đi qua khóa phân cách ở Cha, thứ tự bất biến `Left < Sep < Right` sẽ bị vi phạm ngay lập tức!' }
          ],
          simWatch: 'Chạy **Quiz B-Tree Q9 (`m = 3`, xóa `3` và `12`)** ở bên phải: bấm tới 2 bước cuối cùng để xem trực tiếp cơ chế **Borrow** và **Merge** tái cấu trúc tầng lá!',
          simConfig: { mode: 'btree', order: 3, insert: '1,2,3,4,5,6,7,8,9,10,11,12', del: '3, 12', rMin: 5, rMax: 20, stepIdx: 11, title: 'Quiz B-Tree Q9 — Xóa 3 & 12 (Borrow / Merge)' },
          altSimConfigs: [
            { label: '✂️ Xóa 3, 12 (Quiz Q9)', cfg: { mode: 'btree', order: 3, insert: '1,2,3,4,5,6,7,8,9,10,11,12', del: '3, 12', rMin: 5, rMax: 20, stepIdx: 11, title: 'Quiz B-Tree Q9 — Borrow & Merge' } },
            { label: '✂️ Xóa 62, 77, 79 (m=3)', cfg: { mode: 'btree', order: 3, insert: '50,62,70,77,79,85,90,40,30,65', del: '62, 77, 79', rMin: 50, rMax: 150, stepIdx: 9, title: 'Xóa chuỗi khóa gây Merge liên hoàn' } }
          ],
          checkpoint: {
            q: 'Trong B-Tree, nút gốc có thể giảm chiều cao đi 1 khi nào?',
            a: 'Khi nút gốc chỉ còn đúng **1 khóa**, hai con của nó bị **Merge** lại làm một và kéo khóa duy nhất của gốc xuống dưới ⇒ nút gốc cũ rỗng bị xóa, nút vừa gộp trở thành gốc mới!'
          },
          bridgeNext: 'Ta vừa đi trọn bộ 4 họ Cây Tìm kiếm kinh điển (BST, AVL, Splay, B-Tree). Hãy dừng lại 1 phút để ghép tất cả vào một bản đồ chiến lược duy nhất trước khi sang Heap!'
        },
        {
          id: 'bt-5',
          stage: '🔗 Tổng kết 4 Họ Cây Tìm kiếm',
          title: 'BST vs AVL vs Splay vs B-Tree — Khi nào chọn cây nào?',
          subtitle: 'Góc nhìn hệ thống từ RAM đến Đĩa cứng & Cơ sở dữ liệu',
          narrative:
            '| Tiêu chí | BST thường | AVL Tree | Splay Tree | B-Tree (bậc $m$) |\n' +
            '|---|---|---|---|---|\n' +
            '| **Số khóa / nút** | 1 | 1 | 1 | $\\lceil m/2 \\rceil - 1 \\dots m - 1$ |\n' +
            '| **Tìm/Chèn/Xóa (Worst)** | $O(n)$ (xiên) | **$O(\\log n)$** | $O(n)$ đơn lẻ / **$O(\\log n)$ amortized** | **$O(\\log_m n)$** |\n' +
            '| **Tốn bộ nhớ cân bằng** | Không | 1 biến `height`/nút | **Không** | Không (tự cân bằng theo tầng) |\n' +
            '| **Thế mạnh số 1** | Đơn giản nhất | Đọc cực nhiều, yêu cầu độ trễ chặt | Truy cập lặp lại cục bộ (Cache, GC) | **Đĩa cứng, Database Index (B+Tree)** |\n\n' +
            '> **Lưu ý thực tế:** Trong CSDL hiện đại (MySQL InnoDB, SQLite), người ta dùng **B+Tree** — biến thể của B-Tree đưa toàn bộ dữ liệu xuống tầng lá và nối các lá thành Doubly Linked List để quét khoảng `BETWEEN` siêu tốc!',
          codeTitle: 'btree_range_sum.cpp — Lọc nút có tổng khóa ∈ [a, b] (CK201 Q15)',
          codeComplexity: 'Time O(N_nodes)',
          code:
            'void collectRangeNodes(BTreeNode* u, int lo, int hi, vector<BTreeNode*>& out) {\n' +
            '  if (!u) return;\n' +
            '  int sum = 0;\n' +
            '  for (int k : u->keys) sum += k;\n' +
            '  if (sum >= lo && sum <= hi) out.push_back(u);\n' +
            '  for (BTreeNode* ch : u->children) collectRangeNodes(ch, lo, hi, out);\n' +
            '}',
          codeNotes: [
            { tag: 'CK201 Q15', text: 'Nhớ cộng tổng các khóa trên **từng nút** (cả nút gốc, nút nội lẫn nút lá) rồi kiểm tra có nằm trong `[10, 30]` hay không!' }
          ],
          simWatch: 'Xem hộp tóm tắt bên dưới sơ đồ B-Tree **`m = 4`** bên phải: công cụ tự tính tổng từng nút, liệt kê khóa ở gốc, khóa tầng lá và kiểm chứng giới hạn $m^h - 1$.',
          simConfig: { mode: 'btree', order: 4, insert: '10,20,30,40,50,60,70,80,90,100,15,25,35', del: '30, 60', rMin: 30, rMax: 100, title: 'B-Tree m=4 — Tổng hợp Insert Split & Delete' },
          checkpoint: {
            q: 'Trong 4 loại cây (BST, AVL, Splay, B-Tree), loại cây nào có **mọi nút lá chắc chắn nằm trên cùng một mức**?',
            a: '**B-Tree**! (AVL chỉ đảm bảo chênh lệch chiều cao các cây con $\\le 1$, nên các lá có thể nằm ở nhiều mức khác nhau!)'
          },
          bridgeNext: '**Kết nối sang Bài 8:** Cây Tìm kiếm hỗ trợ tìm mọi khóa, nhưng nếu bài toán chỉ cần **liên tục rút ra phần tử lớn nhất/nhỏ nhất** (như Lập lịch, Prim, Dijkstra), ta có một cấu trúc cây đặc biệt **KHÔNG CẦN CON TRỎ** lưu thẳng vào mảng: **Binary Heap**!'
        }
      ]
    },

    /* ======================================================================
       BÀI 8: BINARY HEAP & HÀNG ĐỢI ƯU TIÊN
       ====================================================================== */
    {
      id: 'heap',
      number: 8,
      icon: '🏔',
      title: 'Bài 8: Binary Heap & Hàng đợi Ưu tiên (Priority Queue)',
      shortTitle: '8. Heap & PQ',
      examTopic: 'heap',
      overview: 'Khám phá nghệ thuật nén Complete Binary Tree vào mảng không con trỏ, hai thao tác ReHeapUp/ReHeapDown và chứng minh trực quan vì sao Floyd BuildHeap chỉ tốn O(n).',
      steps: [
        {
          id: 'hp-1',
          stage: '🌱 Cây Không Con trỏ trên Mảng',
          title: 'Priority Queue & Cách nén Complete Binary Tree thành mảng 0-indexed',
          subtitle: 'Hai tính chất vàng của Binary Heap: Hình dáng Complete + Thứ tự Cha-Con',
          narrative:
            'Xét bài toán **Hàng đợi Ưu tiên (Priority Queue)**: liên tục thêm phần tử mới và luôn rút ra phần tử có độ ưu tiên cao nhất (lớn nhất hoặc nhỏ nhất).\n' +
            '- Mảng chưa sắp: thêm $O(1)$, nhưng rút Max mất $O(n)$.\n' +
            '- Mảng đã sắp: rút Max $O(1)$, nhưng thêm chèn mất $O(n)$.\n' +
            '- **Binary Heap:** Cả thêm và rút đều **$O(\\log n)$**, xem Max/Min **$O(1)$**, và **KHÔNG TỐN 1 BYTE CON TRỎ NÀO**!\n\n' +
            '### Hai tính chất bắt buộc của Binary Heap:\n' +
            '1. **Tính chất Hình dáng (Structure):** Phải là **Complete Binary Tree** (các tầng trên kín hết, tầng cuối dồn sát từ trái sang phải). Nhờ không có lỗ hổng, ta đánh số từng nút theo BFS vào mảng `a[0..n-1]`:\n' +
            '   - **Cha của `i`:** `⌊(i - 1) / 2⌋`\n' +
            '   - **Con trái của `i`:** `2i + 1` · **Con phải của `i`:** `2i + 2`\n' +
            '   - **Nút nội cuối cùng (có con):** `⌊n / 2⌋ - 1` (từ `⌊n / 2⌋` đến `n - 1` đều là nút lá!).\n' +
            '2. **Tính chất Thứ tự (Heap Order):**\n' +
            '   - **Max-Heap:** `a[parent] >= a[child]` (Max nằm ở gốc `a[0]`).\n' +
            '   - **Min-Heap:** `a[parent] <= a[child]` (Min nằm ở gốc `a[0]`).\n' +
            '   *(Chú ý: Heap KHÔNG bắt buộc con trái < con phải như BST!)*',
          codeTitle: 'heap_validate.cpp — Kiểm tra mảng có phải Max-Heap hợp lệ không',
          codeComplexity: 'Time O(n) · Space O(1)',
          code:
            'bool isMaxHeap(const vector<int>& a) {\n' +
            '  int n = a.size();\n' +
            '  // Chỉ cần kiểm tra các nút nội từ 0 đến n/2 - 1!\n' +
            '  for (int i = 0; i <= n / 2 - 1; i++) {\n' +
            '    int L = 2 * i + 1, R = 2 * i + 2;\n' +
            '    if (L < n && a[i] < a[L]) return false;\n' +
            '    if (R < n && a[i] < a[R]) return false;\n' +
            '  }\n' +
            '  return true;\n' +
            '}',
          codeNotes: [
            { tag: 'Chỉ số mảng', text: 'Nhớ kỹ công thức `2i + 1` (0-indexed) khác với `2i` (1-indexed). Toàn bộ đề thi C++ HCMUT dùng mảng **0-indexed**!' }
          ],
          simWatch: 'Nhìn song song **Cây nhị phân** và **Dải mảng `[0]..[n-1]`** ở bên phải: mỗi nút trên cây gắn đúng chỉ số `[i]` của nó trong mảng — thấy rõ cha của `[5]` là `⌊4/2⌋ = [2]`!',
          simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '99,66,59,57,55,13', ops: '', title: 'Cây Max-Heap song song Mảng 0-indexed' },
          checkpoint: {
            q: 'Cho Min-Heap biểu diễn dưới dạng mảng `[x6, x4, x2, x3, x1, x5, x0]` (`CK231 Q3`). Quan hệ giữa `x4` và `x2` có bắt buộc `x4 < x2` không?',
            a: '**KHÔNG!** `x4` và `x2` chỉ là hai anh em (cùng con của `x6`), Heap không hề ràng buộc thứ tự giữa 2 anh em — chỉ bắt buộc `x6 < x4 < {x3, x1}` và `x6 < x2 < {x5, x0}`!'
          },
          bridgeNext: 'Khi ta chèn 1 phần tử mới vào cuối mảng hoặc xóa nút gốc đi, tính chất Heap bị phá vỡ tại đúng 1 điểm. Ta vá nó lại như thế nào?'
        },
        {
          id: 'hp-2',
          stage: '⚙️ Hai Phép toán Nguyên tử',
          title: 'ReHeapUp (Nổi lên khi Push) & ReHeapDown (Chìm xuống khi Pop)',
          subtitle: 'Hai vòng lặp 8 dòng là toàn bộ trái tim của Binary Heap',
          narrative:
            '### 1. Chèn phần tử mới `push(val)` → `ReHeapUp(n - 1)` ($O(\\log n)$)\n' +
            '1. Đặt `val` vào ngay **cuối mảng** `a[n]` (bảo toàn 100% tính Complete Binary Tree!).\n' +
            '2. Nếu `val` lớn hơn cha của nó (với Max-Heap): đổi chỗ với cha rồi tiếp tục leo lên cho tới khi nhỏ hơn cha hoặc lên tới gốc `0`.\n\n' +
            '### 2. Xóa phần tử gốc `pop()` → `ReHeapDown(0)` ($O(\\log n)$)\n' +
            '1. Đưa phần tử **cuối mảng `a[n - 1]` lên thế chỗ ở gốc `a[0]`**, cắt bỏ ô cuối (`n--`) để bảo toàn tính Complete!\n' +
            '2. So sánh `a[0]` với **2 con**; nếu nhỏ hơn con **LỚN NHẤT** (trong Max-Heap), đổi chỗ với con lớn nhất đó rồi tiếp tục chìm xuống!\n\n' +
            '> **Tại sao phải đổi với con LỚN NHẤT?** Vì nếu đổi với con nhỏ hơn, sau khi lên làm cha nó sẽ nhỏ hơn người anh em còn lại ⇒ lập tức vi phạm tính chất Max-Heap!',
          codeTitle: 'heap_core.cpp — ReHeapUp & ReHeapDown chuẩn C++ CO2003',
          codeComplexity: 'Time O(log n) · Space O(1)',
          code:
            'void reHeapUp(vector<int>& a, int idx) {\n' +
            '  while (idx > 0) {\n' +
            '    int p = (idx - 1) / 2;\n' +
            '    if (a[idx] > a[p]) { swap(a[idx], a[p]); idx = p; }\n' +
            '    else break;\n' +
            '  }\n' +
            '}\n\n' +
            'void reHeapDown(vector<int>& a, int n, int idx) {\n' +
            '  while (true) {\n' +
            '    int L = 2 * idx + 1, R = 2 * idx + 2, best = idx;\n' +
            '    if (L < n && a[L] > a[best]) best = L; // Chọn con LỚN NHẤT!\n' +
            '    if (R < n && a[R] > a[best]) best = R;\n' +
            '    if (best != idx) { swap(a[idx], a[best]); idx = best; }\n' +
            '    else break;\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'Min-Heap', text: 'Muốn chuyển từ Max-Heap sang Min-Heap, chỉ cần đảo đúng 3 dấu `>` thành `<` trong 2 hàm trên!' }
          ],
          simWatch: 'Chạy từng bước mô phỏng **Quiz Bảo Duy Q1** (`push 67` vào `[99, 66, 59, 57, 55, 13]`): xem `67` gắn vào cuối `[6]` rồi `ReHeapUp` đổi chỗ với `59`! Sau đó bấm nút thử **2 lần `pop` (CK202 DT Q6)** để xem `ReHeapDown`!',
          simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '99,66,59,57,55,13', ops: 'push 67', stepIdx: 0, title: 'ReHeapUp: Chèn 67 vào Max-Heap (Quiz Bảo Duy Q1)' },
          altSimConfigs: [
            { label: '⬆️ ReHeapUp (push 67)', cfg: { mode: 'heap', type: 'max', build: 'given', arr: '99,66,59,57,55,13', ops: 'push 67', stepIdx: 0, title: 'ReHeapUp: Chèn 67' } },
            { label: '⬇️ ReHeapDown (2× pop)', cfg: { mode: 'heap', type: 'max', build: 'given', arr: '25,14,16,13,10,8,12', ops: 'pop, pop', stepIdx: 0, title: 'CK202 DT Q6 — 2 lần Delete Max' } }
          ],
          checkpoint: {
            q: 'Trên Max-Heap `[25, 14, 16, 13, 10, 8, 12]`, khi `pop()` xóa `25`, ta đưa `12` lên gốc `a[0]`. Nó sẽ đổi chỗ với `14` hay `16`?',
            a: 'Đổi chỗ với **`16`** (con lớn hơn trong 2 con `14` và `16`) ⇒ mảng thành `[16, 14, 12, 13, 10, 8]`!'
          },
          bridgeNext: 'Bây giờ ta có 1 mảng lộn xộn $n$ phần tử và muốn biến nó thành Heap. Có 2 cách dựng — và sự chênh lệch tốc độ giữa chúng là một trong những kết quả đẹp nhất của môn DSA!'
        },
        {
          id: 'hp-3',
          stage: '🤯 Nghịch lý Đẹp: BuildHeap O(n)',
          title: 'Floyd BuildHeap O(n) vs Chèn tuần tự O(n log n)',
          subtitle: 'Tại sao đi ngược từ nút nội cuối cùng `i = ⌊n/2⌋ - 1` về `0` lại cho kết quả NHANH HƠN và KHÁC HÌNH DÁNG?',
          narrative:
            'Cho mảng bất kỳ $n$ phần tử, có **2 cách** xây thành Max-Heap:\n' +
            '1. **Chèn tuần tự (`Top-Down`):** Bắt đầu rỗng, gọi `push` (`ReHeapUp`) $n$ lần. Các nút ở tầng lá (chiếm **50% số nút!**) đều có thể phải leo lên tận gốc $\\log_2 n$ bước ⇒ tốn **$O(n \\log n)$**.\n' +
            '2. **Floyd BuildHeap (`Bottom-Up`):** Bỏ qua toàn bộ nút lá (vì mỗi lá tự nó đã là 1 Heap 1 phần tử!), chạy ngược từ nút nội cuối cùng **`i = ⌊n/2⌋ - 1` về `0`** gọi `ReHeapDown(i)`:\n' +
            '   - 50% số nút (lá): chìm tối đa **0 bước**.\n' +
            '   - 25% số nút (tầng sát lá): chìm tối đa **1 bước**.\n' +
            '   - 12.5% số nút: chìm tối đa **2 bước**...\n' +
            '   - Tổng số bước xấu nhất: $n \\sum_{k=1}^{\\infty} \\frac{k}{2^{k+1}} = n \\cdot 1 = \\mathbf{O(n)}$!\n\n' +
            '> **Cảnh báo thi cử cực quan trọng:** 2 cách xây dựng này cho ra **2 mảng Heap hợp lệ KHÁC NHAU**! Phải đọc thật kỹ đề yêu cầu "chèn từng phần tử vào heap rỗng" (`CK201 Q7–9`) hay "heapify $O(n)$" (`CK231 Q13`)!',
          codeTitle: 'build_heap_floyd.cpp — Xây dựng Max-Heap chỉ trong O(n)',
          codeComplexity: 'Time O(n) · Space O(1) (In-place)',
          code:
            'void buildMaxHeapFloyd(vector<int>& a) {\n' +
            '  int n = a.size();\n' +
            '  // Toàn bộ chỉ số từ n/2 .. n-1 đều là lá -> đã là Heap sẵn!\n' +
            '  for (int i = n / 2 - 1; i >= 0; i--) {\n' +
            '    reHeapDown(a, n, i); // Gộp 2 cây con đã là Heap thành Heap lớn hơn\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'CK231 Q13', text: 'Mảng 11 phần tử `[1,3,5,4,6,11,10,8,7,13,15]` bắt đầu tại `i = ⌊11/2⌋ - 1 = 4` (`a[4]=6`), bước 2 tại `i = 3` (`a[3]=4`)!' }
          ],
          simWatch: 'Chạy mô phỏng **CK231 Q13 (Floyd BuildHeap O(n))** bên phải, rồi bấm nút **So sánh Chèn tuần tự** ngay phía trên để tận mắt thấy cùng 1 mảng đầu vào nhưng **2 cách cho 2 mảng kết quả và số Swap hoàn toàn khác nhau**!',
          simConfig: { mode: 'heap', type: 'max', build: 'floyd', arr: '1,3,5,4,6,11,10,8,7,13,15', ops: '', stepIdx: 0, title: 'CK231 Q13 — Floyd BuildHeap O(n)' },
          altSimConfigs: [
            { label: '⚡ Floyd O(n) (CK231 Q13)', cfg: { mode: 'heap', type: 'max', build: 'floyd', arr: '1,3,5,4,6,11,10,8,7,13,15', ops: '', stepIdx: 0, title: 'Floyd BuildHeap O(n) — ít swap hơn!' } },
            { label: '➕ Chèn tuần tự O(n log n)', cfg: { mode: 'heap', type: 'max', build: 'sequential', arr: '1,3,5,4,6,11,10,8,7,13,15', ops: '', stepIdx: 0, title: 'Chèn từng phần tử (ReHeapUp) — kết quả khác!' } },
            { label: '📝 CK201 Q7–9 (Chèn + Pop)', cfg: { mode: 'heap', type: 'max', build: 'sequential', arr: '5,10,8,3,2,14,12,13', ops: 'pop', stepIdx: 0, title: 'CK201 Q7–9 — Chèn tuần tự rồi Pop' } }
          ],
          checkpoint: {
            q: 'Với mảng 11 phần tử, thuật toán Floyd BuildHeap gọi `ReHeapDown(i)` bắt đầu từ chỉ số `i` bằng bao nhiêu?',
            a: 'Bắt đầu từ `i = ⌊11/2⌋ - 1 = 5 - 1 =` **`4`** (rồi lần lượt `3, 2, 1, 0`)!'
          },
          bridgeNext: 'Ngoài `push` và `pop` ở gốc, đề thi HCMUT còn hay hỏi **xóa một giá trị bất kỳ nằm giữa Heap** và **thay đổi giá trị tại chỉ số `idx`**!'
        },
        {
          id: 'hp-4',
          stage: '💻 Thao tác Nâng cao & Heap Sort',
          title: 'Xóa giá trị bất kỳ `deleteAt(idx)`, Thay khóa `replace` & Heap Sort',
          subtitle: 'Quy tắc 2 chiều: vừa kiểm tra nổi lên (`ReHeapUp`) vừa kiểm tra chìm xuống (`ReHeapDown`)',
          narrative:
            '### 1. Xóa phần tử tại vị trí bất kỳ `idx` (`CK231 Q12`)\n' +
            '1. Đổi `a[idx]` bằng phần tử cuối mảng `a[n - 1]`, giảm `n--`.\n' +
            '2. **Chi tiết cực dễ sai:** Phần tử cuối vừa đưa lên `idx` có thể **lớn hơn cha** HOẶC **nhỏ hơn con** của `idx`! Do đó ta phải kiểm tra: nếu vi phạm với cha thì gọi **`ReHeapUp(idx)`**, ngược lại gọi **`ReHeapDown(idx)`**!\n\n' +
            '### 2. Thay đổi giá trị `replace(idx, newVal)` (`CK182 D3`)\n' +
            '- Gán `a[idx] = newVal`.\n' +
            '- Trên Max-Heap: nếu `newVal > oldVal` → gọi **`ReHeapUp(idx)`**; nếu `newVal < oldVal` → gọi **`ReHeapDown(idx)`**.\n\n' +
            '### 3. Heap Sort ($O(n \\log n)$, $O(1)$ bộ nhớ phụ)\n' +
            '1. Gọi `buildMaxHeapFloyd(a)` ($O(n)$).\n' +
            '2. Lặp `end` từ `n - 1` về `1`: đổi `a[0]` (lớn nhất) ra cuối `a[end]` rồi gọi `reHeapDown(a, end, 0)`!',
          codeTitle: 'heap_advanced.cpp — Xóa tại idx, Replace & HeapSort In-place',
          codeComplexity: 'deleteAt / replace: O(log n) · heapSort: O(n log n), Space O(1)',
          code:
            'void deleteAt(vector<int>& a, int idx) {\n' +
            '  int n = a.size();\n' +
            '  if (idx < 0 || idx >= n) return;\n' +
            '  int oldVal = a[idx];\n' +
            '  a[idx] = a.back(); a.pop_back();   // Đưa phần tử cuối lên trám chỗ\n' +
            '  if (idx < (int)a.size()) {\n' +
            '    if (a[idx] > oldVal) reHeapUp(a, idx);              // Lớn hơn cũ -> nổi lên\n' +
            '    else                 reHeapDown(a, a.size(), idx);  // Nhỏ hơn cũ -> chìm xuống\n' +
            '  }\n' +
            '}\n\n' +
            'void heapSort(vector<int>& a) {\n' +
            '  buildMaxHeapFloyd(a);              // O(n)\n' +
            '  for (int end = (int)a.size() - 1; end > 0; end--) {\n' +
            '    swap(a[0], a[end]);              // Chốt Max về đúng cuối mảng\n' +
            '    reHeapDown(a, end, 0);           // Sửa lại Heap kích thước `end`\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 7–8', text: 'So sánh giá trị mới `a[idx]` với `oldVal` (hoặc trực tiếp với cha `a[(idx-1)/2]`) quyết định tức thì chiều vá Heap!' }
          ],
          simWatch: 'Xem mô phỏng **CK201 Q16** bên phải (Pop liên tiếp tối đa $m$ phần tử sao cho tổng $\\le 70$: lấy `29 + 20 + 18 = 67` ⇒ $m = 3$), rồi bấm nút thử **`delval 12`** và **`replace`**!',
          simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '29,20,10,15,18,9,5,13,2,4,15', ops: 'pop, pop, pop', stepIdx: 0, title: 'CK201 Q16 — Pop tối đa m phần tử tổng ≤ 70 (m = 3)' },
          altSimConfigs: [
            { label: '🎯 CK201 Q16 (3× pop)', cfg: { mode: 'heap', type: 'max', build: 'given', arr: '29,20,10,15,18,9,5,13,2,4,15', ops: 'pop, pop, pop', stepIdx: 0, title: 'CK201 Q16 — Lấy 29, 20, 18 (tổng 67)' } },
            { label: '✂️ Min-Heap delval 12', cfg: { mode: 'heap', type: 'min', build: 'floyd', arr: '36,12,20,5,18,25,8', ops: 'delval 12', stepIdx: 0, title: 'CK231 Q12 — Xóa giá trị 12 trong Min-Heap' } },
            { label: '🔄 Replace key (CK182 D3)', cfg: { mode: 'heap', type: 'max', build: 'given', arr: '50,30,40,10,20,35,25', ops: 'replace 3 45, replace 1 5', stepIdx: 0, title: 'CK182 D3 — Replace ReHeapUp & ReHeapDown' } }
          ],
          checkpoint: {
            q: 'Muốn dùng Heap Sort để sắp xếp mảng **tăng dần tại chỗ** (không dùng mảng phụ), bạn nên dựng **Max-Heap** hay **Min-Heap**?',
            a: 'Phải dựng **Max-Heap**! Vì mỗi bước ta đổi phần tử ở gốc ra **cuối mảng** (`a[end]`), nên phần tử lớn nhất sẽ xếp dần về cuối tạo thành mảng tăng dần!'
          },
          bridgeNext: 'Heap tưởng chỉ là một cấu trúc phụ, nhưng ngay ở chương cuối cùng (**Đồ thị**), Min-Heap chính là trái tim tăng tốc hai giải thuật quan trọng bậc nhất: **Prim** và **Dijkstra**!'
        },
        {
          id: 'hp-5',
          stage: '🔗 Cầu nối sang Đồ thị',
          title: 'Priority Queue trong C++ STL & Vai trò "Động cơ" cho Prim / Dijkstra',
          subtitle: 'Hạ độ phức tạp thuật toán đồ thị từ O(V²) xuống O((V + E) log V)',
          narrative:
            "### 1. Định nghĩa & cú pháp `std::priority_queue` trong C++ STL\nC++ STL cài sẵn Binary Heap qua lớp **`std::priority_queue`** (thư viện `<queue>`), cung cấp 5 thao tác cốt lõi: `push(x)` ($O(\\log n)$), `pop()` ($O(\\log n)$), `top()` ($O(1)$), `empty()`, `size()`.\n- **Mặc định là Max-Heap** (phần tử lớn nhất ở `top()`):\n  ```cpp\n  priority_queue<int> maxPQ;\n  ```\n- **Muốn Min-Heap** (phần tử nhỏ nhất ở `top()` — dùng cho Prim & Dijkstra!), phải truyền đủ **3 tham số**:\n  ```cpp\n  priority_queue<int, vector<int>, greater<int>> minPQ;\n  ```\n\n### 2. Vai trò \"Động cơ tăng tốc\" cho Prim & Dijkstra\nTrong giải thuật tìm Cây khung nhỏ nhất **Prim** và Đường đi ngắn nhất **Dijkstra**, ở mỗi vòng lặp ta liên tục phải trả lời: *\"Trong tập các đỉnh chưa chốt, đỉnh nào đang có trọng số / khoảng cách NHỎ NHẤT?\"*\n- **Quét bằng mảng thường:** mất $O(V)$ mỗi lần chọn ⇒ tổng cả thuật toán là **$O(V^2)$**.\n- **Dùng Min-Heap (`priority_queue` với `greater<>`):** rút đỉnh nhỏ nhất chỉ mất **$O(\\log V)$** ⇒ tổng giảm xuống **$O((V + E) \\log V)$** — nhanh hơn hàng trăm lần trên đồ thị thưa (như bản đồ giao thông hàng triệu giao lộ)!",
          codeTitle: 'stl_min_heap.cpp — Cách khai báo Min-Heap chuẩn thi C++',
          codeComplexity: 'push / pop: O(log n) · top: O(1)',
          code:
            '#include <queue>\n' +
            '#include <vector>\n' +
            'using namespace std;\n\n' +
            '// Mặc định priority_queue<int> là MAX-HEAP!\n' +
            'priority_queue<int> maxPQ;\n\n' +
            '// Khai báo MIN-HEAP cho cặp (khoảng_cách, đỉnh) trong Dijkstra / Prim:\n' +
            'using PII = pair<int, int>;\n' +
            'priority_queue<PII, vector<PII>, greater<PII>> minPQ;\n' +
            'minPQ.push({0, startNode}); // O(log V)',
          codeNotes: [
            { tag: 'Bẫy C++ STL', text: 'Rất nhiều sinh viên quên `greater<PII>` khiến `priority_queue` chạy thành Max-Heap và làm Dijkstra chọn nhầm đỉnh xa nhất!' }
          ],
          simWatch: 'Xem Min-Heap được dựng từ mảng cạnh trọng số bên phải: phần tử nhỏ nhất luôn nổi lên đỉnh `[0]` sẵn sàng cho bước tham lam kế tiếp của Prim/Dijkstra!',
          simConfig: { mode: 'heap', type: 'min', build: 'floyd', arr: '6,5,4,3,2,2,2,1,1', ops: 'pop, pop', stepIdx: 0, title: 'Min-Heap rút liên tiếp các cạnh trọng số nhỏ nhất' },
          checkpoint: {
            q: 'Với đồ thị bản đồ đường bộ có $V = 100{,}000$ giao lộ và $E = 250{,}000$ đoạn đường (đồ thị thưa), Dijkstra dùng mảng $O(V^2)$ hay Min-Heap $O((V+E)\\log V)$ nhanh hơn?',
            a: '**Min-Heap vượt trội tuyệt đối!** $V^2 = 10^{10}$ phép toán (treo máy), còn $(V+E)\\log_2 V \\approx 5.8 \\times 10^6$ phép toán (chạy dưới 0.05 giây)!'
          },
          bridgeNext: '**Sẵn sàng cho Bài 9 — Chương cuối cùng!** Mọi thứ ta đã học (Queue, Stack, Linked List, Sorting, Disjoint Set, Min-Heap) giờ đây hội tụ lại để chinh phục **Đồ thị (Graph Algorithms)**!'
        }
      ]
    },

    /* ======================================================================
       BÀI 9: ĐỒ THỊ (GRAPH ALGORITHMS)
       ====================================================================== */
    {
      id: 'graph',
      number: 9,
      icon: '🕸',
      title: 'Bài 9: Đồ thị — Biểu diễn, BFS/DFS, Topo, MST (Prim/Kruskal) & Dijkstra',
      shortTitle: '9. Đồ thị (Graph)',
      examTopic: 'graph',
      overview: 'Tổng hợp đỉnh cao của CO2003: mô hình hóa mạng lưới tổng quát, so sánh BFS vs DFS, sắp xếp Topo (Kahn), cây khung nhỏ nhất (Prim/Kruskal) và đường đi ngắn nhất (Dijkstra).',
      steps: [
        {
          id: 'gr-1',
          stage: '🌱 Biểu diễn Đồ thị G = (V, E)',
          title: 'Ma trận kề O(V²) vs Danh sách kề O(V + E) — Chọn đúng ngay từ đầu',
          subtitle: 'Đồ thị là sự tổng quát hóa tối thượng của Cây (mọi đỉnh có thể nối tự do, có chu trình & hướng)',
          narrative:
            'Một đồ thị $G = (V, E)$ gồm tập đỉnh $V$ và tập cạnh $E$ (có thể **vô hướng** hoặc **có hướng**, có hoặc không có **trọng số**). Có 2 cách lưu trữ kinh điển:\n\n' +
            '| Tiêu chí | Ma trận kề (`adj[V][V]`) | Danh sách kề (`adj[u] = [...]`) |\n' +
            '|---|---|---|\n' +
            '| **Bộ nhớ** | **$O(V^2)$** | **$O(V + E)$** |\n' +
            '| **Kiểm tra có cạnh `(u, v)`?** | **$O(1)$** | $O(\\deg(u))$ |\n' +
            '| **Duyệt tất cả hàng xóm của `u`** | $O(V)$ | **$O(\\deg(u))$** |\n' +
            '| **Phù hợp khi** | Đồ thị dày ($E \\approx V^2$) | Đồ thị thưa ($E \\ll V^2$ — đa số thực tế) |\n\n' +
            '> **Bẫy lý thuyết (CK181 Q4):** Ma trận kề của đồ thị vô hướng luôn đối xứng (`M[u][v] == M[v][u]`), **NHƯNG chiều ngược lại KHÔNG đúng**: một đồ thị có hướng có đủ cặp cung 2 chiều vẫn cho ma trận đối xứng!',
          codeTitle: 'graph_repr.cpp — Khởi tạo Danh sách kề có trọng số chuẩn C++',
          codeComplexity: 'Space O(V + E)',
          code:
            'struct Edge { int to, weight; };\n\n' +
            'class Graph {\n' +
            '  int V;\n' +
            '  bool directed;\n' +
            '  vector<vector<Edge>> adj;\n' +
            'public:\n' +
            '  Graph(int n, bool isDir = false) : V(n), directed(isDir), adj(n) {}\n' +
            '  void addEdge(int u, int v, int w = 1) {\n' +
            '    adj[u].push_back({v, w});\n' +
            '    if (!directed) adj[v].push_back({u, w}); // Vô hướng -> lưu cả 2 chiều!\n' +
            '  }\n' +
            '};',
          codeNotes: [
            { tag: 'Quy ước HCMUT', text: 'Khi bài thi không nêu thứ tự duyệt các đỉnh kề, luôn duyệt theo **thứ tự Alphabet (`A → Z`) hoặc số tăng dần**!' }
          ],
          simWatch: 'Quan sát đồ thị 7 đỉnh `A..G` bên phải: mỗi đường nối là một cạnh vô hướng và các đỉnh kề được sắp theo thứ tự bảng chữ cái.',
          simConfig: { mode: 'graph', algo: 'bfs', directed: false, start: 'A', edges: 'A B\nA C\nA D\nB E\nC E\nC F\nD F\nE G\nF G', stepIdx: 0, title: 'Đồ thị 7 đỉnh A..G (CK221 Q33)' },
          checkpoint: {
            q: 'Một đồ thị vô hướng đơn có $V = 10$ đỉnh có thể có tối đa bao nhiêu cạnh? Nếu là đồ thị có hướng (không khuyên) thì tối đa bao nhiêu cung?',
            a: '• Vô hướng: $\\frac{V(V-1)}{2} = \\frac{10 \\times 9}{2} =$ **`45` cạnh**.\n• Có hướng: $V(V-1) = 10 \\times 9 =$ **`90` cung**!'
          },
          bridgeNext: 'Đã lưu được đồ thị trong bộ nhớ, làm sao đi khám phá toàn bộ các đỉnh liên thông mà không bị lặp vô hạn trong chu trình? Nhờ mảng `visited[]` cùng **BFS** và **DFS**!'
        },
        {
          id: 'gr-2',
          stage: '🌊 Khám phá Đồ thị: BFS vs DFS',
          title: 'BFS (Queue — Lan từng lớp) vs DFS (Đệ quy / Stack — Đi sâu tận cùng)',
          subtitle: 'Cùng độ phức tạp O(V + E), nhưng phục vụ 2 nhóm bài toán hoàn toàn khác nhau',
          narrative:
            "Hai thuật toán duyệt đồ thị nền tảng khác nhau duy nhất ở cấu trúc dữ liệu phụ trợ (`Queue` vs `Stack / Đệ quy`), dẫn tới thứ tự thăm hoàn toàn khác nhau:\n\n### 1. BFS — Breadth-First Search (Duyệt theo chiều rộng, dùng **Queue FIFO**)\n- **Cách làm từng bước:**\n  1. Đánh dấu `visited[src] = true` và đẩy `src` vào `Queue`.\n  2. Chừng nào `Queue` chưa rỗng: lấy đỉnh đầu **`u = q.front(); q.pop();`** và in/xử lý `u`.\n  3. Duyệt mọi đỉnh kề `v` của `u`: nếu **`!visited[v]`** thì đánh dấu **`visited[v] = true` NGAY LÚC NÀY** rồi `q.push(v)`!\n- **Tính chất vàng:** Thăm theo từng lớp như gợn sóng → trên đồ thị **không trọng số**, BFS **luôn tìm ra đường đi ít cạnh nhất** từ `src` tới mọi đỉnh! *(Phải đánh dấu `visited` lúc `push` để không đẩy trùng 1 đỉnh vào Queue nhiều lần!)*\n\n### 2. DFS — Depth-First Search (Duyệt theo chiều sâu, dùng **Đệ quy / Stack LIFO**)\n- **Cách làm từng bước:**\n  1. Bắt đầu ở `u`, đánh dấu `visited[u] = true` và xử lý `u`.\n  2. Xét hàng xóm chưa thăm **`v`** đầu tiên → **gọi đệ quy `dfs(v)` lao sâu ngay** cho tới khi gặp ngõ cụt mới quay lui (Backtracking) xét hàng xóm tiếp theo!\n- **Ứng dụng mạnh:** Phát hiện chu trình đồ thị có hướng (**DFS 3 màu**: `0` chưa thăm, `1` đang trên Stack đệ quy, `2` đã xong — gặp cạnh trỏ về đỉnh **màu `1`** là có chu trình!), tìm thành phần liên thông, Topological Sort.\n- **Lưu ý đi thi:** **DFS Đệ quy** rẽ vào hàng xóm đầu tiên (`A → B`), còn **DFS lặp bằng Stack** đẩy `B, C` vào rồi `pop` đỉnh trên nên đi `C` trước (trừ khi push ngược thứ tự!).",
          codeTitle: 'bfs_dfs.cpp — BFS chuẩn & DFS 3 màu phát hiện chu trình (Lab 241)',
          codeComplexity: 'Time O(V + E) · Space O(V)',
          code:
            'void bfs(int src, const vector<vector<int>>& adj) {\n' +
            '  vector<bool> vis(adj.size(), false);\n' +
            '  queue<int> q; vis[src] = true; q.push(src); // Đánh dấu NGAY khi push!\n' +
            '  while (!q.empty()) {\n' +
            '    int u = q.front(); q.pop();\n' +
            '    cout << u << " ";\n' +
            '    for (int v : adj[u]) {\n' +
            '      if (!vis[v]) { vis[v] = true; q.push(v); }\n' +
            '    }\n' +
            '  }\n' +
            '}\n\n' +
            '// DFS 3 màu phát hiện chu trình đồ thị CÓ HƯỚNG\n' +
            'bool dfsCycle(int u, const vector<vector<int>>& adj, vector<int>& color) {\n' +
            '  color[u] = 1; // Đang nằm trên đường đi đệ quy hiện tại\n' +
            '  for (int v : adj[u]) {\n' +
            '    if (color[v] == 1) return true; // Back-edge => CÓ CHU TRÌNH!\n' +
            '    if (color[v] == 0 && dfsCycle(v, adj, color)) return true;\n' +
            '  }\n' +
            '  color[u] = 2; // Đã rời khỏi đường đi hiện tại\n' +
            '  return false;\n' +
            '}',
          codeNotes: [
            { tag: 'BFS Dòng 8', text: 'Gán `vis[v] = true` ngay trong vòng `for` đảm bảo mỗi đỉnh chỉ vào Queue đúng 1 lần!' },
            { tag: 'DFS 3 màu', text: 'Trên đồ thị có hướng, gặp đỉnh đã thăm (màu `2`, Cross-Edge) KHÔNG phải chu trình — chỉ gặp đỉnh màu `1` (đang là tổ tiên trực tiếp trên Stack) mới là chu trình!' }
          ],
          simWatch: 'Bấm `Sau ▶` trên **CK231 Q18 (BFS từ `A` đến `F`)**: theo dõi trực tiếp **Khay Hàng đợi FIFO Queue** ngay dưới đồ thị! Sau đó bấm **DFS Đệ quy** và **DFS Stack** để đối chiếu trực quan **Call Stack (LIFO)** với **Queue (FIFO)**!',
          simConfig: { mode: 'graph', algo: 'bfs', directed: true, start: 'A', target: 'F', edges: 'A B\nA C\nB E\nC D\nC E\nD E\nD F\nE A\nE B', stepIdx: 0, title: 'CK231 Q18 — BFS tìm đường A → F (A B C E D F)' },
          altSimConfigs: [
            { label: '🌊 BFS (CK231 Q18)', cfg: { mode: 'graph', algo: 'bfs', directed: true, start: 'A', target: 'F', edges: 'A B\nA C\nB E\nC D\nC E\nD E\nD F\nE A\nE B', stepIdx: 0, title: 'BFS Có hướng A → F' } },
            { label: '🕳 DFS Đệ quy', cfg: { mode: 'graph', algo: 'dfs-rec', directed: false, start: 'A', edges: 'A B\nA C\nA D\nB E\nC E\nC F\nD F\nE G\nF G', stepIdx: 0, title: 'DFS Đệ quy trên đồ thị 7 đỉnh' } },
            { label: '📚 DFS Stack', cfg: { mode: 'graph', algo: 'dfs-iter', directed: false, start: 'A', edges: 'A B\nA C\nA D\nB E\nC E\nC F\nD F\nE G\nF G', stepIdx: 0, title: 'DFS Stack (thứ tự khác DFS đệ quy!)' } }
          ],
          checkpoint: {
            q: 'Trên đồ thị có hướng `A → B`, `A → C`, `B → C`. Khi chạy DFS từ `A`, cạnh `A → C` gặp `C` đã được thăm xong (`color[C] = 2`). Đồ thị này có chu trình không?',
            a: '**KHÔNG!** Vì `C` đã có `color = 2` (đã duyệt xong ở nhánh `A → B → C`), không phải đang trên recursion stack (`color = 1`).'
          },
          bridgeNext: 'Khi đồ thị có hướng **không có chu trình (DAG)**, ta có thể xếp tất cả các đỉnh thành một hàng ngang tôn trọng mọi mũi tên phụ thuộc: **Topological Sort**!'
        },
        {
          id: 'gr-3',
          stage: '📋 Sắp xếp Tô-pô (DAG)',
          title: 'Topological Sort: Thuật toán Kahn (In-Degree) & DFS Finish Order',
          subtitle: 'Bài toán xếp lịch môn tiên quyết (môn A phải học trước môn B) — và cách phát hiện chu trình',
          narrative:
            'Nếu có cung có hướng `u → v` ("phải làm `u` trước `v`"), **Topological Sort** tìm một thứ tự tuyến tính của các đỉnh sao cho với mọi cung `u → v`, **`u` luôn đứng trước `v`**.\n\n' +
            '### 1. Thuật toán Kahn (Dựa trên BFS & Bậc vào `in-degree` — cực dễ truy vết!)\n' +
            '1. Tính `inDeg[v]` = số mũi tên đi vào mỗi đỉnh `v`.\n' +
            '2. Đưa tất cả đỉnh có **`inDeg == 0`** (không phụ thuộc ai!) vào Queue.\n' +
            '3. Lặp: lấy đỉnh `u` ra Queue, đưa vào kết quả; với mỗi cung `u → v`, giảm `inDeg[v]--`. Nếu `inDeg[v]` vừa tụt về `0` → đẩy `v` vào Queue!\n' +
            '4. **Kiểm tra DAG:** Nếu số đỉnh lấy ra **$< |V|$** ⇒ đồ thị **CÓ CHU TRÌNH** (không tồn tại thứ tự Topo)!\n\n' +
            '### 2. Mẹo trắc nghiệm siêu tốc (CK201 Q1)\n' +
            'Không cần chạy tay từ đầu: chỉ cần liệt kê các cung `u → v` rồi **gạch bỏ ngay** các đáp án đặt `v` trước `u`!',
          codeTitle: 'topo_kahn.cpp — Sắp xếp Tô-pô bằng thuật toán Kahn',
          codeComplexity: 'Time O(V + E) · Space O(V)',
          code:
            'vector<int> topoSortKahn(int V, const vector<vector<int>>& adj) {\n' +
            '  vector<int> inDeg(V, 0), order;\n' +
            '  for (int u = 0; u < V; u++)\n' +
            '    for (int v : adj[u]) inDeg[v]++;        // B1: Đếm bậc vào\n' +
            '  queue<int> q;\n' +
            '  for (int i = 0; i < V; i++)\n' +
            '    if (inDeg[i] == 0) q.push(i);           // B2: Đẩy các đỉnh tự do\n' +
            '  while (!q.empty()) {\n' +
            '    int u = q.front(); q.pop();\n' +
            '    order.push_back(u);\n' +
            '    for (int v : adj[u]) {\n' +
            '      if (--inDeg[v] == 0) q.push(v);       // B3: Gỡ ràng buộc!\n' +
            '    }\n' +
            '  }\n' +
            '  // Nếu order.size() < V => tồn tại chu trình!\n' +
            '  return order;\n' +
            '}',
          codeNotes: [
            { tag: 'Không duy nhất', text: 'Một DAG có thể có **NHIỀU** thứ tự Topological Sort hợp lệ khác nhau (tùy chọn đỉnh nào trong số các đỉnh `inDeg == 0` trước).' }
          ],
          simWatch: 'Bấm `Sau ▶` trên **CK201 Q1 (Topo Kahn)**: theo dõi trực tiếp **Khay Queue (`in=0`)** + bảng **`in-deg`** giảm dần về `0` ngay dưới đồ thị! Bấm nút kế bên để so sánh với **DFS Finish Order (Stack đảo ngược)**!',
          simConfig: { mode: 'graph', algo: 'topo-kahn', directed: true, start: 'O', edges: 'U P\nU H\nP B\nP H\nB J\nS B\nS T\nT J\nO H\nW', stepIdx: 0, title: 'CK201 Q1 — Topological Sort Kahn (O U P H W S B T J)' },
          altSimConfigs: [
            { label: '📥 Kahn (Queue in-deg=0)', cfg: { mode: 'graph', algo: 'topo-kahn', directed: true, start: 'O', edges: 'U P\nU H\nP B\nP H\nB J\nS B\nS T\nT J\nO H\nW', stepIdx: 0, title: 'CK201 Q1 — Topo Sort Kahn (Queue)' } },
            { label: '📚 DFS Finish (Stack đảo)', cfg: { mode: 'graph', algo: 'topo-dfs', directed: true, start: 'O', edges: 'U P\nU H\nP B\nP H\nB J\nS B\nS T\nT J\nO H\nW', stepIdx: 0, title: 'CK201 Q1 — Topo Sort DFS (Stack đảo)' } }
          ],
          checkpoint: {
            q: 'Một đồ thị có hướng có 6 đỉnh. Chạy thuật toán Kahn xong, danh sách `order` chỉ chứa được 4 đỉnh thì Queue rỗng. Kết luận gì về đồ thị này?',
            a: '2 đỉnh còn lại luôn có `inDeg >= 1` do khóa lẫn nhau ⇒ đồ thị **chắc chắn có chu trình** (không phải DAG)!'
          },
          bridgeNext: 'Chuyển sang đồ thị **vô hướng có trọng số**: làm sao nối tất cả $V$ thành phố bằng hệ thống cáp mạng sao cho **tổng chiều dài dây là NHỎ NHẤT**?'
        },
        {
          id: 'gr-4',
          stage: '🌲 Cây khung Nhỏ nhất (MST)',
          title: 'Minimum Spanning Tree: Kruskal (Union-Find) vs Prim (Min-Heap)',
          subtitle: 'Hai chiến lược tham lam kinh điển đều cho cùng 1 tổng trọng số tối ưu nhỏ nhất',
          narrative:
            'Cho đồ thị vô hướng liên thông có trọng số $G = (V, E)$. Một **Cây khung (Spanning Tree)** nối hết mọi đỉnh bằng đúng **`|V| - 1` cạnh** và không có chu trình. **MST** là cây khung có tổng trọng số nhỏ nhất!\n\n' +
            '### 1. Giải thuật Kruskal ($O(E \\log E)$) — "Chọn theo CẠNH"\n' +
            '1. Sắp xếp toàn bộ cạnh theo trọng số **tăng dần** *(lưu ý quy tắc phá hòa HCMUT: nếu bằng trọng số, ưu tiên cạnh có tổng 2 đỉnh nhỏ hơn — `CK211 Q22`)*.\n' +
            '2. Duyệt từng cạnh `(u, v, w)`: dùng **Disjoint Set Union (DSU)** kiểm tra `find(u) != find(v)` (không tạo chu trình!) → nhận cạnh vào MST và `unite(u, v)`.\n' +
            '3. Dừng ngay khi chọn đủ `|V| - 1` cạnh!\n\n' +
            '### 2. Giải thuật Prim ($O(E \\log V)$) — "Mở rộng theo ĐỈNH"\n' +
            '1. Bắt đầu từ 1 đỉnh gốc `start` cho vào tập cây `T`.\n' +
            '2. Mỗi bước chọn **cạnh nhẹ nhất** nối 1 đỉnh **ĐÃ ở trong `T`** với 1 đỉnh **CHƯA ở trong `T`** (dùng Min-Heap), thêm đỉnh mới vào `T` cho đến khi đủ `|V|` đỉnh!',
          codeTitle: 'kruskal_dsu.cpp — Kruskal với Union-Find (Path Compression)',
          codeComplexity: 'Kruskal: O(E log E) · Prim: O(E log V)',
          code:
            'struct DSU {\n' +
            '  vector<int> p;\n' +
            '  DSU(int n) : p(n) { iota(p.begin(), p.end(), 0); }\n' +
            '  int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); } // Nén đường!\n' +
            '  bool unite(int a, int b) {\n' +
            '    a = find(a); b = find(b);\n' +
            '    if (a == b) return false; // Cùng tập => thêm cạnh sẽ tạo CHU TRÌNH!\n' +
            '    p[a] = b; return true;\n' +
            '  }\n' +
            '};\n\n' +
            'int kruskalMST(int V, vector<tuple<int,int,int>>& edges) {\n' +
            '  sort(edges.begin(), edges.end()); // Sắp tăng theo trọng số w\n' +
            '  DSU dsu(V); int totalW = 0, picked = 0;\n' +
            '  for (auto [w, u, v] : edges) {\n' +
            '    if (dsu.unite(u, v)) {\n' +
            '      totalW += w;\n' +
            '      if (++picked == V - 1) break;\n' +
            '    }\n' +
            '  }\n' +
            '  return totalW;\n' +
            '}',
          codeNotes: [
            { tag: 'Khi nào chọn?', text: 'Đồ thị **thưa** ($E \\approx V$): Kruskal gọn và cực nhanh. Đồ thị **dày** ($E \\approx V^2$): Prim dùng mảng $O(V^2)$ không cần sort $E$ cạnh sẽ nhanh hơn!' }
          ],
          simWatch: 'Bấm từng bước **CK201 Q4 (Kruskal)** bên phải: các cạnh nhẹ nhất lần lượt bật sáng màu xanh lá (`1 + 1 + 2 + 2 + 2 + 3 = 11`) và tự bỏ qua các cạnh gây chu trình! Thử bấm nút **Prim** để xem nó mọc lan từ đỉnh `A` nhưng ra đúng cùng tổng `11`!',
          simConfig: { mode: 'graph', algo: 'kruskal', directed: false, start: 'A', edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6', stepIdx: 0, title: 'CK201 Q4 — MST Kruskal (6 cạnh, Tổng = 11)' },
          altSimConfigs: [
            { label: '🌲 Kruskal (CK201 Q4)', cfg: { mode: 'graph', algo: 'kruskal', directed: false, start: 'A', edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6', stepIdx: 0, title: 'CK201 Q4 — Kruskal MST (Tổng = 11)' } },
            { label: '🌱 Prim từ A (CK201 Q4)', cfg: { mode: 'graph', algo: 'prim', directed: false, start: 'A', edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6', stepIdx: 0, title: 'CK201 Q4 — Prim MST từ A (Tổng = 11)' } },
            { label: '⚖️ Kruskal phá hòa (CK211)', cfg: { mode: 'graph', algo: 'kruskal', directed: false, start: '1', edges: '1 2 2\n1 3 4\n2 3 2\n2 4 5\n3 4 3\n3 5 4\n4 5 2', stepIdx: 0, title: 'CK211 Q22 — Kruskal phá hòa tổng 2 đỉnh' } }
          ],
          checkpoint: {
            q: 'Một cây khung nhỏ nhất (MST) của đồ thị liên thông 7 đỉnh luôn có bao nhiêu cạnh? Đường đi giữa 2 đỉnh `A` và `D` trên MST có chắc chắn là đường đi ngắn nhất giữa `A` và `D` không?',
            a: '• Luôn có **`7 - 1 = 6` cạnh**.\n• **KHÔNG chắc chắn ngắn nhất giữa 2 đỉnh cụ thể!** MST tối ưu *tổng trọng số cả mạng lưới*, còn muốn đường đi ngắn nhất từ 1 đỉnh nguồn `A` tới mọi đỉnh khác ta phải dùng **Dijkstra**!'
          },
          bridgeNext: 'Đó chính là chặng cuối cùng của hành trình CO2003: phân biệt **Prim (tối ưu cạnh nối)** với **Dijkstra (tối ưu tổng đường đi từ nguồn)**!'
        },
        {
          id: 'gr-5',
          stage: '🧭 Đường đi Ngắn nhất — Dijkstra',
          title: 'Giải thuật Dijkstra: Kỹ thuật Thư giãn cạnh (Relaxation) & Giới hạn Cạnh âm',
          subtitle: 'Đỉnh cao kết nối Đồ thị + Min-Heap Priority Queue + Tư duy Tham lam',
          narrative:
            "### 1. Bài toán & Cách làm từng bước của giải thuật Dijkstra\nCho đồ thị có trọng số **không âm ($w \\ge 0$)** và đỉnh nguồn `src`, **Dijkstra** tìm **đường đi ngắn nhất từ `src` tới MỌI đỉnh còn lại**:\n1. **Khởi tạo:** Đặt `dist[src] = 0`, mọi đỉnh khác `dist[v] = ∞`, `done[v] = false`.\n2. **Lặp chọn đỉnh tốt nhất:** Trong các đỉnh chưa chốt (`!done[u]`), lấy đỉnh **`u` có `dist[u]` nhỏ nhất** (dùng Min-Heap!) rồi chốt **`done[u] = true`**.\n3. **Thư giãn cạnh (Edge Relaxation):** Với mỗi cạnh `u → v` có trọng số `w`:\n   $$\\text{if } (\\text{dist}[u] + w(u, v) < \\text{dist}[v]) \\implies \\text{dist}[v] = \\text{dist}[u] + w(u, v)$$\n4. Lặp lại cho tới khi chốt hết các đỉnh (hoặc chốt được đỉnh đích `target`).\n- *Ví dụ nhanh:* Từ `A` đi `B` (`A→B: 4`, `A→C: 2`, `C→B: 1`): chốt `A(0)` → cập nhật `B=4, C=2`; chốt `C(2)` → thư giãn `C→B`: `2 + 1 = 3 < 4` ⇒ giảm **`dist[B] = 3`**!\n\n### 2. So sánh 1 dòng với Prim & Bẫy Cạnh Âm\n- **Prim** chỉ so **1 cạnh đơn**: `if (w < key[v]) key[v] = w;`\n- **Dijkstra** so **tổng tích lũy từ `src`**: `if (dist[u] + w < dist[v]) ...`\n- **Vì sao cấm cạnh âm ($w < 0$)?** Khi chốt cứng `u`, Dijkstra tin rằng không đường vòng nào đi qua đỉnh `x` khác (`dist[x] >= dist[u]`) có thể ngắn hơn — nhưng cạnh âm có thể kéo tụt tổng xuống! Khi có cạnh âm phải dùng **Bellman-Ford ($O(VE)$)**; cần đường ngắn nhất giữa **mọi cặp `(i, j)`** thì dùng **Floyd-Warshall ($O(V^3)$)**.",
          codeTitle: 'dijkstra_pq.cpp — Dijkstra dùng Min-Heap Priority Queue O((V+E) log V)',
          codeComplexity: 'Time O((V + E) log V) · Space O(V + E)',
          code:
            'vector<int> dijkstra(int V, int src, const vector<vector<pair<int,int>>>& adj) {\n' +
            '  const int INF = 1e9;\n' +
            '  vector<int> dist(V, INF);\n' +
            '  using PII = pair<int, int>; // (dist, vertex)\n' +
            '  priority_queue<PII, vector<PII>, greater<PII>> pq;\n' +
            '  dist[src] = 0;\n' +
            '  pq.push({0, src});\n' +
            '  while (!pq.empty()) {\n' +
            '    auto [d, u] = pq.top(); pq.pop();\n' +
            '    if (d > dist[u]) continue; // Bỏ qua bản ghi cũ lỗi thời (Lazy Deletion)!\n' +
            '    for (auto [v, w] : adj[u]) {\n' +
            '      if (dist[u] + w < dist[v]) {  // Phép THƯ GIÃN (Relaxation)!\n' +
            '        dist[v] = dist[u] + w;\n' +
            '        pq.push({dist[v], v});\n' +
            '      }\n' +
            '    }\n' +
            '  }\n' +
            '  return dist;\n' +
            '}',
          codeNotes: [
            { tag: 'Dòng 10', text: 'Vì `priority_queue` C++ không hỗ trợ `decreaseKey` trực tiếp, ta cứ `push` bản mới tốt hơn vào Heap rồi dùng dòng `if (d > dist[u]) continue;` để bỏ qua bản cũ trong $O(1)$!' }
          ],
          simWatch: 'Chạy từng bước **Dijkstra từ `A` đến `F`** ở bên phải: quan sát nhãn **`d=...`** dưới mỗi đỉnh và bảng **`dist[]`** ở dưới cập nhật mỗi khi phép **Relaxation** tìm thấy đường vòng ngắn hơn!',
          simConfig: { mode: 'graph', algo: 'dijkstra', directed: true, start: 'A', target: 'F', edges: 'A B 4\nA C 2\nB C 1\nB D 5\nC D 8\nC E 10\nD E 2\nD F 6\nE F 3', stepIdx: 0, title: 'Dijkstra — Thư giãn cạnh tìm đường ngắn nhất từ A → F' },
          checkpoint: {
            q: 'Tại sao dòng `if (d > dist[u]) continue;` lại quan trọng trong cài đặt Dijkstra dùng `std::priority_queue`?',
            a: 'Vì một đỉnh `v` có thể được `push` vào Heap nhiều lần với các khoảng cách giảm dần. Khi rút ra bản ghi cũ có `d > dist[u]`, bỏ qua ngay giúp tránh duyệt thừa toàn bộ danh sách kề của `u` (giữ đúng $O((V+E)\\log V)$)!'
          },
          bridgeNext: '🎉 **Chúc mừng bạn đã đi trọn vẹn từ gốc tới ngọn toàn bộ 9 chuyên đề CO2003!** Hãy chuyển sang **Phòng Lab** để tự nhập dữ liệu thử nghiệm hoặc sang **Tab 2 — Ngân hàng 154 câu đề thi** để kiểm chứng bản lĩnh thi cuối kỳ!'
        }
      ]
    }
  ];

  global.TeachingCurriculumData = {
    MODULES,
    getModule(id) {
      return MODULES.find(m => m.id === id) || MODULES[0];
    }
  };
})(window);
