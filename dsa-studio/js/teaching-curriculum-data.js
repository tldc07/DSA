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
            "Giả sử bạn và một người bạn cùng viết hai hàm tìm kiếm khác nhau rồi bấm giờ trên máy tính. Máy bạn đời mới chạy mất `0.02s`, còn máy bạn kia cũ hơn mất `0.05s`. Liệu có thể kết luận ngay thuật toán của bạn nhanh hơn không?\n\n**Chưa chắc!** Thời gian chạy thực tế (bằng giây) bị ảnh hưởng bởi rất nhiều yếu tố bên ngoài thuật toán: tốc độ CPU, dung lượng RAM, trình biên dịch, các ứng dụng đang chạy ngầm, thậm chí là kích thước dữ liệu thử nghiệm còn quá nhỏ. Nếu đổi sang máy tính khác, kết quả có thể đảo ngược hoàn toàn.\n\nVì thế, trong Khoa học Máy tính, chúng ta cần một thước đo **độc lập với phần cứng**: thay vì đếm giây, ta đếm **số phép toán cơ bản** $T(n)$ (so sánh, gán, cộng trừ...) theo kích thước đầu vào $n$, rồi quan sát **tốc độ phình to** của $T(n)$ khi $n$ ngày càng lớn ($n \\to \\infty$).\n\n### 1. Ba ký pháp tiệm cận — nói bằng lời dễ hiểu\nThay vì viết chính xác kiểu $T(n) = 3n^2 + 5n + 2$, ta chỉ giữ lại \"hình dáng\" tăng trưởng thông qua 3 ký pháp:\n\n- **$O(g(n))$ (Chặn trên — Upper Bound):** Hiểu nôm na là \"trần tốc độ\" — khi $n$ đủ lớn (vượt qua một ngưỡng $n_0$ nào đó), thời gian chạy *không bao giờ vượt quá* một bội số hằng $c \\cdot g(n)$. Ta thường dùng $O$ để mô tả **trường hợp xấu nhất** (*Worst Case* — khi dữ liệu đầu vào \"khó nhằn\" nhất).\n- **$\\Omega(g(n))$ (Chặn dưới — Lower Bound):** Ngược lại, đây là \"sàn tốc độ\" — khi $n$ đủ lớn, thuật toán *tốn ít nhất* $c \\cdot g(n)$ bước. Thường dùng cho **trường hợp tốt nhất** (*Best Case*) hoặc để chứng minh một bài toán không thể giải nhanh hơn giới hạn lý thuyết.\n- **$\\Theta(g(n))$ (Chặn chặt — Tight Bound):** Khi chặn trên và chặn dưới cùng một bậc (vừa là $O$, vừa là $\\Omega$), ta có $\\Theta$ — mô tả đúng nhất tốc độ tăng trưởng thực sự của thuật toán.\n\n### 2. Hai quy tắc rút gọn vàng\n1. **Bỏ hằng số nhân:** Dù là $5n^2$ hay $0.001n^2$, khi $n$ tăng gấp đôi thì cả hai đều tăng gấp 4 lần. Ta đều viết gọn là $O(n^2)$.\n2. **Chỉ giữ số hạng thống trị (lớn nhất):** Trong $3n^2 + 1000n \\log n + 99999$, khi $n$ lên hàng triệu thì $n^2$ áp đảo hoàn toàn phần còn lại, nên ta rút gọn thành $O(n^2)$.\n\n### 3. Con số biết nói ở `N = 64`\nHãy nhìn đúng ví dụ **`N = 64`** trong mô phỏng bên phải để cảm nhận sức mạnh khủng khiếp của bậc tăng trưởng:\n\n- $O(1)$: `1` bước (gần như tức thời).\n- $O(\\log_2 n)$: $\\log_2 64 = 6$ bước (chỉ cần chia đôi 6 lần!).\n- $O(n)$: `64` bước.\n- $O(n \\log_2 n)$: $64 \\times 6 = 384$ bước.\n- $O(n^2)$: $64^2 = 4{,}096$ bước (đã gấp hơn **10 lần** $n \\log n$!).\n- $O(2^n)$: $2^{64} \\approx 1.84 \\times 10^{19}$ bước — ngay cả siêu máy tính chạy 1 tỷ phép toán mỗi giây cũng phải mất hơn **580 năm** mới xong!\n\n> **Thang chuẩn phải khắc cốt ghi tâm:** $O(1) < O(\\log n) < O(\\sqrt{n}) < O(n) < O(n \\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$.\n\n### 4. Hai bẫy rất hay nhầm khi thi CO2003\n- **Bẫy 1:** Cho rằng $O(n)$ luôn chạy nhanh hơn $O(n^2)$ với mọi $n$. Thực tế, nếu $n$ nhỏ (ví dụ $n = 50$), hàm $1000n$ lại tốn nhiều bước hơn $n^2$; ký pháp tiệm cận chỉ nói chuyện khi $n$ **đủ lớn**.\n- **Bẫy 2:** Đồng nhất ký hiệu $O$ chỉ là Worst Case. Về mặt toán học, $O$ chỉ là **chặn trên** — bạn vẫn có thể viết $O(n)$ cho Best Case, hay thậm chí $n = O(n^2)$ vẫn đúng về định nghĩa (chỉ là chặn quá lỏng!).\n\n### 5. Ôn tập nền tảng Buổi 1 (Đề cương HK261): ADT, OOP, Template & Exception\nTrước khi bước sâu vào từng cấu trúc dữ liệu, đề cương **DCMH.CO2003.14.1** nhắc lại 4 viên gạch C++ nền tảng từ môn Kỹ thuật Lập trình (CO1027):\n\n- **ADT (Abstract Data Type — Kiểu dữ liệu trừu tượng) vs Data Structure:** Hãy tưởng tượng **ADT** giống như *bảng điều khiển trên ô tô* (có nút gas, phanh, vô-lăng — mô tả **làm gì / what**), còn **Data Structure** là *cỗ máy bên dưới nắp capo* (mảng động hay danh sách liên kết — mô tả **cài thế nào / how**). Ví dụ: `Stack` là ADT (`push`, `pop`, `top`, `empty`), và bạn có thể cài nó bằng mảng hoặc Linked List.\n- **OOP & Đóng gói (Encapsulation):** Ta giấu các biến nội bộ nhạy cảm (như `head`, `tail`, `size`) vào `private` để người dùng chỉ thao tác qua các hàm `public` an toàn — tránh làm hỏng bất biến của cấu trúc dữ liệu.\n- **Generic Programming (`template <typename T>`):** Thay vì viết 3 lớp giống hệt nhau là `IntStack`, `DoubleStack`, `StringStack`, ta viết **1 khuôn mẫu** `template <typename T> class Stack`. Trình biên dịch sẽ tự sinh mã phù hợp cho từng kiểu `T` (miễn là kiểu `T` hỗ trợ các toán tử bạn dùng như `<` hay `==`).\n- **Exception Handling (`try / throw / catch`):** Khi người dùng gọi `pop()` trên Stack rỗng hoặc truy cập `get(-1)`, trả về `-1` rất nguy hiểm vì `-1` có thể là *dữ liệu hợp lệ*! Thay vào đó, ta **`throw std::out_of_range(...)`** (hoặc `underflow_error`) để tách biệt hoàn toàn luồng báo lỗi khỏi dữ liệu trả về.",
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
            "Hãy tưởng tượng bạn cần quét dọn một hành lang dài gồm 64 phòng. Ngày đầu bạn dọn 64 phòng, ngày hôm sau chỉ dọn một nửa (32 phòng), ngày kế tiếp 16 phòng... cứ thế giảm dần còn 1 phòng. Liệu tổng công sức của bạn có phải là \"số ngày nhân với 64\" không? **Chắc chắn không** — tổng số phòng bạn thực sự quét chỉ là $64 + 32 + 16 + \\dots + 1 = 127$, chưa tới $2 \\times 64$!\n\nThế nhưng, sai lầm kinh điển nhất khi mới học DSA là hễ thấy **2 vòng lặp `for` lồng nhau** liền phán ngay $O(n^2)$, hoặc thấy `i /= 2` lồng `j++` liền đoán vội $O(n \\log n)$. Bài học này giúp bạn tháo gỡ hoàn toàn phản xạ nguy hiểm đó.\n\n### 1. Nguyên tắc vàng: Luôn viết tổng Sigma $\\sum$\nKhi số lần chạy của vòng lặp **trong** phụ thuộc vào biến chạy của vòng lặp **ngoài**, đừng nhân mù hai cận trên lại với nhau. Hãy liệt kê xem mỗi lượt vòng ngoài thì vòng trong chạy bao nhiêu bước, rồi **cộng tất cả lại**:\n\n1. **Vòng lặp tam giác (`i = 1..m-1`, `j = 0..i`):**\n   - Khi `i = 1`, vòng trong chạy `2` lần (`j = 0, 1`); khi `i = 2`, chạy `3` lần... cho đến `i = m-1` chạy `m` lần.\n   - Tổng số bước là:\n   $$\\sum_{i=1}^{m-1} (i + 1) = 2 + 3 + \\dots + m = \\frac{(m + 2)(m - 1)}{2} = \\Theta(m^2)$$\n   - Tuy bị cắt mất một nửa so với hình vuông $m \\times m$, nhưng bỏ hằng số $\\frac{1}{2}$ đi thì bậc tăng trưởng vẫn là $\\Theta(m^2)$.\n\n2. **Vòng chia đôi lồng tuyến tính (`i = n; i > 0; i /= 2` lồng `j = 0; j < i; j++`):**\n   - Ở đây số lần chạy của `j` **phụ thuộc trực tiếp vào `i`**, chứ không phải luôn bằng `n`!\n   - Hãy truy vết trực tiếp với **`N = 64`** (khớp mô phỏng bên phải):\n     - Lượt 1 (`i = 64`): vòng trong chạy `64` bước.\n     - Lượt 2 (`i = 32`): chạy `32` bước.\n     - Lượt 3 (`i = 16`): chạy `16` bước.\n     - Tiếp tục: `8 → 4 → 2 → 1` bước.\n   - Tổng cộng dồn: $64 + 32 + 16 + 8 + 4 + 2 + 1 = 127 < 2 \\times 64$.\n   - Với $n$ bất kỳ, tổng cấp số nhân $n + \\frac{n}{2} + \\frac{n}{4} + \\dots < 2n$, suy ra độ phức tạp thật sự là **$\\Theta(n)$** chứ **KHÔNG PHẢI $O(n \\log n)$**! *(Chỉ khi nào vòng trong luôn chạy cố định `j < n` không phụ thuộc `i`, lúc đó mỗi lượt đều tốn $n$ bước mới thành $\\Theta(n \\log n)$.)*\n\n### 2. Ba cái bẫy cực hay xuất hiện trong đề thi CO2003\n1. **Hai vòng lặp nối tiếp (không lồng nhau):** Một vòng chạy $n$ lần, kết thúc rồi mới tới vòng khác chạy $m$ lần. Tổng công việc phải là **phép cộng $O(n + m)$**, tuyệt đối không nhân thành $O(n \\cdot m)$!\n2. **Vòng lặp trong có `break` vô điều kiện:** Thoạt nhìn giống $O(n^2)$, nhưng nếu bên trong có câu lệnh `break;` chạy ở ngay lượt đầu tiên thì vòng trong chỉ lặp đúng **1 lần** rồi thoát. Tổng cộng cả đoạn code chỉ là **$O(n)$**!\n3. **Biến lặp bị nhân trong thân vòng:** Xét đoạn code `for (int i = 0; i < n; i++) i *= k;` (với hằng số $k \\ge 2$). Hãy cẩn thận truy vết từng lượt:\n   - Lượt 1: `i = 0`, `i *= k` vẫn là `0`, rồi `i++` đưa `i` lên `1`.\n   - Lượt 2: `i = 1`, `i *= k` thành `k`, rồi `i++` thành `k + 1`.\n   - Lượt 3: `i` nhảy lên $k^2 + k + 1$...\n   Vì `i` tăng theo **cấp số nhân** (gần bằng $k^{t-1}$ sau $t$ lượt), vòng lặp chạm ngưỡng `n` rất nhanh — chỉ tốn **$O(\\log_k n)$** bước! *(Lưu ý ngoại lệ: nếu `k == 1` thì vòng lặp tăng từng đơn vị thành $O(n)$, còn nếu `k == 0` thì lặp vô tận!)*\n\n> **Mẹo phòng thi:** Trước khi chốt đáp án, hãy thử thay `n = 8` hoặc `n = 16` rồi tự tay đếm số lần chạy của câu lệnh sâu nhất. Đôi khi mất 15 giây nháp tay lại cứu nguyên cả câu trắc nghiệm!",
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
            "Bạn có bao giờ thắc mắc: vì sao chỉ cần 4 dòng code đệ quy ngắn gọn là có thể đổi số thập phân `301` sang chuỗi nhị phân `100101101` mà không cần bất kỳ mảng phụ nào để đảo ngược?\n\nHãy hình dung bạn đang đứng trong một hàng dài và muốn biết mình là người thứ mấy, nhưng lại không nhìn thấy đầu hàng. Bạn quay sang hỏi người đứng ngay trước mình: *\"Bạn là thứ mấy?\"*. Người đó cũng chưa biết nên giữ nguyên câu hỏi của bạn trong đầu rồi lại hỏi tiếp người phía trước... Cứ thế đến tận người đứng đầu tiên — người này trả lời ngay: *\"Tôi là số 1!\"*. Lúc này, từng người mới lần lượt lấy câu trả lời cộng thêm 1 rồi truyền ngược về sau!\n\n**Đệ quy (Recursion)** hoạt động y hệt như vậy. Nó không phải phép màu mà dựa hoàn toàn vào một cơ chế phần cứng gọi là **Call Stack (ngăn xếp cuộc gọi)** — hãy hiểu nó như một chồng đĩa trong nhà bếp: đĩa nào đặt vào sau sẽ nằm trên cùng và được lấy ra đầu tiên. Mỗi khi một hàm tự gọi lại chính nó, CPU gói toàn bộ thông tin của lần gọi đó (tham số, biến cục bộ và dòng lệnh cần quay về) thành một gói gọi là **Stack Frame (khung ngăn xếp)** rồi đặt lên đỉnh Call Stack.\n\n### 1. Hai trụ cột bắt buộc của mọi hàm đệ quy\n1. **Điều kiện dừng (*Base Case*):** Là bài toán nhỏ nhất có thể trả lời trực tiếp mà không gọi đệ quy nữa (như người đứng đầu hàng). Nếu viết thiếu Base Case hoặc truyền tham số mãi không tiến về Base Case, các Stack Frame sẽ chồng chất mãi cho tới khi tràn vùng nhớ — gây lỗi **Stack Overflow**!\n2. **Bước đệ quy (*Recursive Step*):** Chia nhỏ đầu vào tiến gần hơn tới Base Case, gọi lại chính hàm đó và ghép kết quả khi hàm con quay về.\n\n### 2. Bí mật vị trí của lệnh in `cout`\n- **Đặt `cout` TRƯỚC lời gọi đệ quy (*Pre-order*):** CPU in ngay trên đường **đi xuống** (từ giá trị lớn về nhỏ) rồi mới gọi hàm con.\n- **Đặt `cout` SAU lời gọi đệ quy (*Post-order*):** Lệnh `cout` bị **treo tạm trong Stack Frame**, phải kiên nhẫn chờ hàm con chạy xong và rút khỏi Stack mới được thực thi ⇒ thứ tự in ra tự động **ngược lại**!\n\n### 3. Truy vết `printBinary(301)` khớp với mô phỏng\n```cpp\nvoid func(int n) {\n    if (n == 0) return;   // Base Case\n    func(n / 2);          // Goi con truoc\n    cout << (n % 2);      // In SAU -> treo tren Call Stack!\n}\n```\nKhi chạy `func(301)`, có **2 pha rõ rệt**:\n\n- **Pha đi xuống (10 lời gọi được đẩy dần lên Stack):**\n  `func(301)` (giữ dư `1`) → `func(150)` (dư `0`) → `func(75)` (dư `1`) → `func(37)` (dư `1`) → `func(18)` (dư `0`) → `func(9)` (dư `1`) → `func(4)` (dư `0`) → `func(2)` (dư `0`) → `func(1)` (dư `1`) → `func(0)` (chạm Base Case, quay về ngay!).\n- **Pha rút Stack ngược (9 lệnh `cout` được tháo ra từ đỉnh):**\n  `func(1)` in `1` → `func(2)` in `0` → `func(4)` in `0` → `func(9)` in `1` → `func(18)` in `0` → `func(37)` in `1` → `func(75)` in `1` → `func(150)` in `0` → `func(301)` in `1`.\n\nGhép lại ta thu được đúng **`100101101`** (kiểm tra: $256 + 32 + 8 + 4 + 1 = 301$)!\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Thời gian:** Mỗi bước chia đôi $n$, nên số lời gọi chỉ khoảng $\\log_2 n + 1 \\implies O(\\log_2 n)$.\n- **Không gian (Space):** Đỉnh Call Stack giữ đồng thời tối đa khoảng $\\log_2 n$ Stack Frame $\\implies O(\\log_2 n)$.\n- **Bẫy rất hay gặp:** Sinh viên thường thấy trong hàm không khai báo mảng nên vội ghi Space là $O(1)$ — sai! Bộ nhớ **Call Stack** luôn phải được tính vào độ phức tạp không gian. Và khi đọc đề truy vết đệ quy, hãy kiểm tra kỹ xem `cout` đứng trước hay sau lời gọi để không in ngược thứ tự!",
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
            "Hãy so sánh hai tình huống đời thường:\n- Tình huống A: Bạn kể một tin đồn cho 2 người, rồi mỗi người nghe xong lại đi kể cho 2 người khác. Chỉ sau 20 vòng, số người nghe có thể vượt qua 1 triệu!\n- Tình huống B: Giáo viên cần chấm 100 bài kiểm tra, liền chia đều thành hai xấp 50 bài cho 2 trợ giảng; mỗi trợ giảng lại chia tiếp thành 25 bài. Tổng số bài cần chấm vẫn chỉ là 100, không hề bị nhân đôi!\n\nTrong lập trình đệ quy, khi một hàm tự gọi chính nó **từ 2 lần trở lên** trong mỗi bước, nó tạo ra một **cây gọi đệ quy phân nhánh**. Để đo tốc độ của những hàm này, ta viết **phương trình truy hồi (*Recurrence Relation*)** $T(n)$ — công thức diễn tả thời gian chạy bài toán cỡ $n$ thông qua thời gian chạy các bài toán con nhỏ hơn.\n\n### 1. Giảm theo hiệu ($n - 1, n - 2$): Bẫy bùng nổ $O(2^n)$\nHãy nhìn hàm Fibonacci ngây thơ `fibo(n) = fibo(n-1) + fibo(n-2)` hay bài toán Tháp Hà Nội $T(n) = 2T(n-1) + 1$. Mỗi lần gọi, kích thước bài toán chỉ nhỏ đi `1` hoặc `2` đơn vị, nhưng số nhánh gọi lại **nhân đôi** sau từng tầng!\n\nTruy vết ngay **`fibo(5)`** (khớp mô phỏng bên phải):\n- `fibo(5)` gọi `fibo(4)` và `fibo(3)`.\n- `fibo(4)` lại gọi `fibo(3)` và `fibo(2)`.\n- Cứ tiếp tục bẻ nhánh cho tới `fibo(1)` và `fibo(0)`.\n\nKết quả là `fibo(3)` bị tính lại **2 lần**, `fibo(2)` bị tính lại **3 lần**, tổng cộng máy phải thực hiện tới **15 lời gọi** chỉ để tìm `fibo(5)`! Với $n = 50$, số lời gọi phình to hàng chục tỷ bước — bùng nổ theo hàm mũ **$O(2^n)$** (chặt hơn cho Fibonacci là $O(\\phi^n)$ với $\\phi \\approx 1.618$).\n\n> **Điểm cực kỳ tinh tế:** Dù `fibo(5)` có tới 9 lời gọi (hoặc 15 lời gọi nếu dừng ở `n = 0, 1`), tại một thời điểm **Call Stack** chỉ chứa tối đa **4 khung** dọc theo nhánh trái sâu nhất (`5 → 4 → 3 → 2`). Lý do là CPU chạy xong nhánh trái mới giải phóng Stack rồi mới sang nhánh phải! Vì thế, **Time là $O(2^n)$ nhưng Space chỉ là $O(n)$**!\n\n### 2. Giảm theo tỉ số ($n / b$): Chia để trị & Định lý Thợ (Master Theorem)\nNgược lại với bẫy trên, các thuật toán **Chia để trị (*Divide & Conquer*)** cắt kích thước bài toán theo **tỉ số** (thường chia đôi $n/2$). Ta có dạng chuẩn của **Định lý Thợ (Master Theorem)**:\n$$T(n) = a \\cdot T\\left(\\frac{n}{b}\\right) + \\Theta(n^d)$$\nTrong đó:\n- **$a \\ge 1$:** số bài toán con được gọi ở mỗi bước.\n- **$b > 1$:** hệ số thu nhỏ kích thước của mỗi bài toán con (từ $n$ giảm còn $n/b$).\n- **$\\Theta(n^d)$:** công việc làm thêm bên ngoài đệ quy (tách dữ liệu, ghép kết quả...).\n\nHãy tưởng tượng một \"cuộc kéo co\" giữa **tổng công ở tầng lá** ($n^{\\log_b a}$) và **công ở gốc** ($n^d$):\n1. **Case 1 ($d < \\log_b a$) — Lá áp đảo:** Số nhánh con mọc quá nhanh, chi phí dồn hết xuống đáy cây ⇒ $T(n) = \\Theta(n^{\\log_b a})$. *(VD: $4T(n/2) + n$ có $\\log_2 4 = 2 > 1 \\Rightarrow \\Theta(n^2)$.)*\n2. **Case 2 ($d = \\log_b a$) — Cân bằng:** Mọi tầng đều tốn công ngang nhau; vì chia theo $b$ nên có $\\log_b n$ tầng ⇒ $T(n) = \\Theta(n^d \\log n)$. *(VD: Merge Sort $2T(n/2) + \\Theta(n)$ cho $\\Theta(n \\log n)$; Binary Search $T(n/2) + \\Theta(1)$ có $a=1, b=2, d=0$ cho $\\Theta(\\log n)$.)*\n3. **Case 3 ($d > \\log_b a$) — Gốc áp đảo:** Chi phí tách/gộp ngay tầng đầu đã lớn hơn mọi tầng con cộng lại ⇒ $T(n) = \\Theta(n^d)$. *(VD: $2T(n/2) + n^2$ cho $\\Theta(n^2)$.)*\n\n### 3. Ba bẫy thi CO2003 cần tránh\n- **Không** áp dụng Master Theorem cho $T(n) = 2T(n-1) + 1$ vì bài toán con giảm theo hiệu ($n-1$), không phải phép chia $n/b$!\n- **Không** ghi Space của `fibo(n)` là $O(2^n)$ — bộ nhớ chỉ phụ thuộc **độ sâu** cây ($O(n)$), không phải tổng số nút.\n- **Nhớ kỹ:** $T(n) = 2T(n/2) + n$ rơi vào **Case 2** ($\\Theta(n \\log n)$), đừng quên mất thừa số $\\log n$!\n\n### 4. Giới thiệu lớp bài toán P, NP, NP-Complete & NP-Hard (Buổi 2 HK261)\nKhi độ phức tạp vọt lên $O(2^n)$ hoặc $O(n!)$, người ta gom các bài toán khó/dễ thành 4 lớp nổi tiếng (ở CO2003 chỉ cần hiểu đúng bản chất, chưa yêu cầu chứng minh quy dẫn):\n\n- **Lớp P (*Polynomial time*):** Gồm những bài toán **giải được** trong thời gian đa thức $O(n^k)$ trên máy tính bình thường. Ví dụ quen thuộc suốt môn học: *Sorting* ($O(n \\log n)$), *Binary Search* ($O(\\log n)$), *Dijkstra / Prim / Kruskal*.\n- **Lớp NP (*Nondeterministic Polynomial time*):** Rất nhiều bạn đọc nhầm thành \"Non-Polynomial\" — **SAI!** `NP` nghĩa là nếu ai đó đưa sẵn một lời giải ứng viên (*certificate*), ta **kiểm chứng được** nó đúng hay sai trong thời gian đa thức. Ví dụ: bài toán giải Sudoku $n \\times n$ rất khó tìm đáp án, nhưng nếu có sẵn bảng đã điền thì kiểm tra từng hàng/cột chỉ mất $O(n^2)$. Vì thế luôn có **$P \\subseteq NP$** (còn câu hỏi $P = NP?$ vẫn bỏ ngỏ đến tận nay!).\n- **Quy dẫn đa thức (*Polynomial-time Reduction*):** Hiểu nôm na là biến đổi đầu vào của bài toán `A` thành đầu vào của bài toán `B` trong thời gian đa thức, để nếu có cách giải `B` thì giải được ngay `A` (tức `B` *khó ít nhất bằng* `A`).\n- **NP-Complete:** Các bài toán *khó nhất nằm trong NP* (mọi bài thuộc NP đều quy dẫn được về chúng trong thời gian đa thức), ví dụ: `SAT`, `3-SAT`, `Hamiltonian Cycle`, `Vertex Cover`, và phiên bản quyết định của `TSP` (có tồn tại hành trình ngắn hơn $K$ không?).\n- **NP-Hard:** Khó ít nhất bằng mọi bài trong NP (có thể *không* nằm trong NP nếu không kiểm chứng nhanh được — ví dụ bài toán tối ưu TSP tổng quát hay *Halting Problem*).",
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
            "Nhiều bạn khi mới bắt đầu môn CO2003 thường thấy ngợp vì phải học tận 9 chương từ Mảng, Danh sách liên kết, Ngăn xếp, Sắp xếp, Cây nhị phân, Cây cân bằng, Heap cho tới Bảng băm và Đồ thị — tưởng chừng như 9 hòn đảo chẳng liên quan gì nhau.\n\nThực ra, toàn bộ môn học này chỉ kể **một câu chuyện liên hoàn duy nhất**: hành trình của các nhà khoa học máy tính tìm cách phá vỡ những nút thắt tốc độ — kéo độ phức tạp từ **$O(n^2) \\to O(n) \\to O(\\log n) \\to O(1)$**. Giống như cách con người nâng cấp việc tìm địa chỉ: từ đi bộ hỏi từng nhà, sang xem mục lục sách, rồi tới nhớ thẳng số phòng!\n\n### 1. Bản đồ tiến hóa của mọi cấu trúc dữ liệu trong CO2003\n\n| Nút thắt ở cấu trúc cũ | Giải pháp sinh ra cấu trúc mới | Lợi ích Big-O đạt được |\n|---|---|---|\n| Mảng chèn/xóa ở đầu hoặc giữa tốn $O(n)$ dịch phần tử | **Linked List** (bẻ con trỏ) | Chèn/xóa đầu giảm còn **$O(1)$** |\n| Tìm kiếm tuần tự trên dữ liệu lộn xộn mất $O(n)$ | **Sorting + Binary Search** | Tìm kiếm giảm mạnh còn **$O(\\log n)$** |\n| Muốn tìm/chèn/xóa nhanh hơn cả $O(\\log n)$ | **Hash Table** (bảng băm) | Trung bình đạt **$O(1)$** |\n| Hash Table làm mất thứ tự, khó tìm theo khoảng `[a..b]` | **BST** (cây tìm kiếm nhị phân) | Vừa giữ thứ tự vừa tìm $O(h)$ |\n| BST bị suy biến thành đường thẳng ($h = n$) | **AVL / Splay / B-Tree** | Ép chiều cao luôn **$O(\\log n)$** |\n| Chỉ cần lấy phần tử lớn nhất/nhỏ nhất liên tục | **Binary Heap** (cài trên mảng) | Xem Max/Min **$O(1)$**, sửa **$O(\\log n)$** |\n| Dữ liệu có quan hệ mạng lưới nhiều–nhiều phức tạp | **Graph (BFS/DFS/MST/Dijkstra)** | Giải bài toán kết nối & đường đi ngắn nhất |\n\nMỗi cấu trúc mới đều ra đời để khắc phục điểm đau của cấu trúc trước — nhưng cũng đi kèm một sự **đánh đổi** (ví dụ Linked List chèn đầu nhanh nhưng mất khả năng truy cập ngẫu nhiên `a[i]` trong $O(1)$; Hash Table siêu nhanh nhưng mất thứ tự sắp xếp). Hiểu được sự đánh đổi này, bạn sẽ luôn biết *nên chọn công cụ nào* cho từng bài toán!\n\n### 2. Kết nối lý thuyết Big-O với giới hạn phần cứng thực tế\nLý thuyết độ sâu đệ quy không chỉ dùng để đi thi — nó quyết định chương trình của bạn có bị sập (**Stack Overflow**) khi chạy thật hay không. Hệ điều hành thường chỉ cấp cho **Call Stack** một dung lượng khiêm tốn (khoảng vài MB). Do đó, số tầng đệ quy tối đa mà chương trình chịu được tuân theo công thức:\n$$D_{\\max} < \\frac{\\text{StackSize}}{\\text{FrameSize}}$$\n- Nếu một hàm đệ quy có độ sâu tuyến tính **$O(n)$** (ví dụ duyệt Linked List $10^6$ nút bằng đệ quy), `1,000,000` Stack Frame dễ dàng làm nổ bộ nhớ Stack!\n- Ngược lại, hãy quan sát mô phỏng **`foo(1024)`** bên phải: nhờ chia đôi đầu vào mỗi lần gọi ($O(\\log_2 n)$), chương trình chỉ tốn đúng **12 lời gọi** để đi từ `1024` xuống `1` (và nhân dồn $2^{10} \\cdot 2^9 \\cdots 2^1 = 2^{55}$!). Ngay cả khi $n = 10^9$ (một tỷ phần tử), $\\log_2(10^9)$ cũng chỉ khoảng **30 lời gọi** — hoàn toàn an toàn trên mọi máy tính!\n\n### 3. Ba câu hỏi kim chỉ nam cho cả kỳ CO2003\nMỗi lần bước sang chương mới, bạn chỉ cần tự hỏi 3 câu ngắn gọn này:\n1. Cấu trúc mới này sinh ra để chữa \"căn bệnh Big-O\" nào của cấu trúc cũ?\n2. Để có tốc độ đó, ta phải đánh đổi thứ gì (bộ nhớ, thứ tự, hay độ phức tạp khi cài đặt)?\n3. Nếu cài thuật toán trên cấu trúc này bằng đệ quy, độ sâu Call Stack là $O(\\log n)$ hay $O(n)$?\n\nGiữ vững mạch tư duy đó từ hôm nay, các chương sau sẽ trở nên vô cùng mạch lạc và dễ nhớ thay vì phải học vẹt từng dòng code!",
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
            "Hãy hình dung một hàng ghế trong rạp chiếu phim được đánh số liền kề nhau từ `0` đến `n - 1`. Nếu muốn biết ai đang ngồi ở ghế số `7`, bạn bước thẳng tới ghế `7` mà không cần đếm từ đầu hàng! Nhưng nếu có một người mới muốn chen vào ngồi ngay ghế số `0`, cả hàng ghế phía sau phải đứng dậy dịch sang phải một ô. Và tệ hơn: nếu cả hàng đã kín chỗ mà hai bên đều sát tường, cả nhóm buộc phải dời sang một hàng ghế dài hơn ở nơi khác.\n\nĐó chính xác là cách một **mảng (*Array*)** hoạt động trong bộ nhớ máy tính! Trong RAM, các phần tử của mảng nằm **sát cạnh nhau không có khe hở**. Nhờ đó, chỉ cần biết địa chỉ ô đầu tiên (`base`) và kích thước một phần tử (`sizeof(T)`), CPU nhảy thẳng tới phần tử thứ `i` bằng đúng **1 phép tính**:\n$$\\text{addr}(a[i]) = \\text{base} + i \\times \\text{sizeof}(T) \\implies \\mathbf{O(1)}$$\nVí dụ, nếu mảng `int` (`sizeof(int) = 4` byte) bắt đầu ở địa chỉ `1000`, thì `a[3]` nằm ngay tại `1000 + 3 × 4 = 1012`. Dù mảng có 10 phần tử hay 10 triệu phần tử, việc đọc `a[i]` đều nhanh như nhau!\n\n### 1. Hai điểm đau của mảng tĩnh\n1. **Chèn hoặc xóa ở đầu/giữa tốn $O(n)$:** Muốn chèn vào vị trí `idx`, mọi phần tử từ `idx` tới `count - 1` phải dịch sang phải 1 ô (lưu ý phải dịch **ngược từ cuối về `idx`**, nếu dịch xuôi sẽ ghi đè mất dữ liệu!). Tương tự, xóa ở đầu phải kéo toàn bộ phần sau sang trái 1 ô.\n2. **Đầy dung lượng (`count == capacity`):** Mảng không thể tự nới rộng ngay tại chỗ vì các ô RAM sát bên phải có thể đã thuộc về biến khác!\n\n### 2. Cơ chế `ensureCapacity()` của `ArrayList` (Mảng động)\n**`ArrayList`** giải quyết giới hạn cố định của mảng bằng một chiêu rất thông minh trong hàm `ensureCapacity()`: mỗi khi mảng đầy, nó xin hệ điều hành cấp một khối RAM mới lớn hơn theo **tỉ số nhân** (thường là **$\\times 2$** hoặc $\\times 1.5$), chép toàn bộ phần tử cũ sang nhà mới, rồi gọi **`delete[]`** trả lại vùng nhớ cũ để tránh rò rỉ bộ nhớ (*memory leak*).\n\n### 3. Vì sao `add()` ở cuối lại đạt *Amortized $O(1)$*?\nThuật ngữ **Amortized $O(1)$ (độ phức tạp trung bình khấu hao)** nghe có vẻ cao siêu nhưng thực chất giống hệt việc trả tiền thuê nhà theo tháng rồi chia đều ra từng ngày: có một ngày trả khoản lớn, nhưng những ngày còn lại không tốn đồng nào!\n\nHãy truy vết cụ thể 8 lần chèn cuối liên tiếp khi `capacity` nhân đôi **`2 → 4 → 8`** (khớp mô phỏng bên phải):\n- Chèn lần 1, 2 (`cap = 2`): ghi thẳng `1` ô mỗi lần (chi phí: `1, 1`).\n- Chèn lần 3 (`cap = 2 → 4`): phải chép `2` ô cũ + ghi `1` ô mới (chi phí: **`3`**).\n- Chèn lần 4 (`cap = 4`): ghi thẳng `1` ô (chi phí: `1`).\n- Chèn lần 5 (`cap = 4 → 8`): phải chép `4` ô cũ + ghi `1` ô mới (chi phí: **`5`**).\n- Chèn lần 6, 7, 8 (`cap = 8`): ghi thẳng `1` ô mỗi lần (chi phí: `1, 1, 1`).\n\nTổng chi phí cho 8 lần chèn là `1 + 1 + 3 + 1 + 5 + 1 + 1 + 1 = 14` thao tác ⇒ trung bình chỉ **`1.75 ≤ 3`** thao tác mỗi lần! Nhờ dung lượng tăng theo cấp số nhân, các lần sao chép đắt đỏ ngày càng thưa dần, nên trung bình mỗi lần `add(end)` luôn nhỏ hơn 3 thao tác — **Amortized $O(1)$**.\n\n### 4. Bẫy hay gặp trong đề thi CO2003\n- **Bẫy cộng hằng số:** Nếu ai đó sửa `ensureCapacity()` thành cộng thêm cố định (`capacity += 10` hoặc `+= 1`) thay vì nhân đôi, chi phí sao chép sẽ dồn lại thành $1 + 2 + \\dots + n = O(n^2)$ ⇒ **Amortized $O(n)$**, chậm hơn rất nhiều!\n- **Phân biệt Worst Case vs Amortized:** Một lần chèn *đơn lẻ* rơi đúng lúc mảng đầy vẫn tốn **$O(n)$** (Worst Case); chỉ khi tính trung bình trên cả chuỗi dài mới gọi là Amortized $O(1)$.\n- **Đừng quên `delete[]` mảng cũ** sau khi chuyển dữ liệu sang mảng mới!",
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
            "Ở bài trước, mảng bắt các phần tử nằm sát cạnh nhau nên chèn đầu rất cực. Giờ hãy nghĩ tới trò tìm kho báu: mỗi mảnh giấy (**`Node`**) nằm rải rác trên vùng nhớ động **Heap RAM**, ghi giá trị (`data`) và mũi tên chỉ tới mảnh tiếp theo (con trỏ **`next`**). Muốn chèn vào đầu, bạn chỉ việc đổi mũi tên — chẳng ai phải nhích chỗ!\n\nĐó là **Linked List (Danh sách liên kết)**. Đổi lại, ta mất quyền nhảy thẳng `a[i]` trong $O(1)$: muốn tới nút thứ `k`, buộc phải lần dây từ đầu mất $O(k)$.\n\n### 1. Hai biến thể nền tảng: SLL và DLL\n- **Singly Linked List (SLL — DSLK đơn):** Mỗi nút gồm `{ data, next }`, quản lý bằng **`head`** (và thường thêm **`tail`** để chèn cuối $O(1)$). *Lưu ý:* dù có `tail`, **xóa cuối vẫn $O(n)$** vì không có dây lùi để tìm nút kế cuối!\n- **Doubly Linked List (DLL — DSLK kép):** Mỗi nút gồm `{ data, prev, next }`, đi được hai chiều nên **xóa `tail` còn $O(1)$** (đổi lại tốn thêm 1 con trỏ RAM và gấp đôi thao tác nối dây).\n\n### 2. Quy tắc vàng: \"Nối nút mới TRƯỚC, cắt dây cũ SAU\"\nGhi đè dây cũ trước khi giữ địa chỉ đuôi sẽ làm mất cả phần sau danh sách! Hãy nắm 3 thao tác cơ bản trước khi vào các hàm khó:\n- **Chèn đầu SLL (`insertHead(x)`):** Tạo nút mới `q` $\\rightarrow$ **`q->next = head;`** (nối vào chuỗi cũ trước) $\\rightarrow$ **`head = q;`** (nếu rỗng thì `tail = q`).\n- **Chèn sau nút `p` trên SLL (`insertAfter(p, x)`):** **`q->next = p->next;`** (giữ phần đuôi sau `p`) $\\rightarrow$ **`p->next = q;`** (nếu `p == tail` thì `tail = q`).\n- **Xóa đầu SLL (`deleteHead()`):** Lưu `tmp = head;` $\\rightarrow$ `head = head->next;` (nếu `head == nullptr` thì `tail = nullptr`) $\\rightarrow$ **`delete tmp;`**.\n- **Chèn `q` TRƯỚC `p` trên DLL:**\n  1. Nối 2 tay của `q` trước: `q->next = p; q->prev = p->prev;`.\n  2. Sau đó mới sửa dây quanh `p`: nếu `p->prev` khác `nullptr` thì `p->prev->next = q;` (không thì `head = q`), rồi `p->prev = q;`.\n\n### 3. Truy vết `reduceDuplicate()` (xóa trùng liền kề)\nXét `1 → 1 → 1 → 2 → 2 → 3` với `cur = head`, lặp khi `cur && cur->next`:\n- Nếu `cur->val == cur->next->val`: lưu `dup = cur->next`, **nối tắt `cur->next = dup->next`**, gọi **`delete dup;`**. **KHÔNG dịch `cur`**, vì nút kế mới vẫn có thể trùng tiếp! Nhờ vậy `cur` ở số `1` đầu tiên lần lượt xóa sạch cả hai số `1` sau → còn `1 → 2 → 2 → 3`.\n- Chỉ khi `cur->val != cur->next->val` mới dịch `cur = cur->next`. Lặp tiếp cho hai số `2` ⇒ **`1 → 2 → 3`**.\n\n### 4. Truy vết `reverseList()` — Đảo SLL bằng 3 con trỏ\nDùng `prev = nullptr`, `cur = head`, `nxt`. Mỗi bước chạy 4 lệnh: `nxt = cur->next; cur->next = prev; prev = cur; cur = nxt;`.\n\nChạy tay trên `10 → 20 → 30 → nullptr`:\n1. `cur = 10`: `nxt = 20`, lật `10->next = nullptr`, trượt `prev = 10, cur = 20`.\n2. `cur = 20`: `nxt = 30`, lật `20->next = 10`, trượt `prev = 20, cur = 30`.\n3. `cur = 30`: `nxt = nullptr`, lật `30->next = 20`, trượt `prev = 30, cur = nullptr`. Dừng!\n4. Gán **`head = prev;`** (`30`) ⇒ **`30 → 20 → 10 → nullptr`**. *(Nếu có `tail`, cập nhật `tail` thành `head` cũ trước khi đảo!)*\n\n### 5. Độ phức tạp & Bẫy thi CO2003\nCả hai hàm đều quét 1 lượt nên **Time $O(n)$**, **Extra Space $O(1)$**. Coi chừng: (1) dịch `cur` ngay sau khi xóa trùng sẽ bỏ sót nút trùng thứ 3; (2) quên **`head = tail = nullptr`** khi xóa nút cuối cùng còn lại; (3) quên `delete dup` gây rò rỉ bộ nhớ, hoặc truy cập `p->prev->next` khi `p == head`!\n\n### 6. Bổ sung đề cương HK261 (Buổi 3): Circular Linked List & Dummy / Sentinel Head\nNgoài SLL và DLL thông thường, có hai biến thể cực hay gặp khi làm Lab và thi trắc nghiệm:\n\n- **Circular Singly Linked List (DSLK vòng đơn):** Con trỏ `tail->next` không trỏ tới `nullptr` mà **nối vòng về lại `head`**. Điểm cực hay là bạn **chỉ cần giữ 1 con trỏ `tail`** là thao tác được cả thêm cuối (`tail`) lẫn lấy/xóa đầu (`tail->next`) trong **$O(1)$**! Khi duyệt qua tất cả các nút, **bắt buộc dùng `do { ... cur = cur->next; } while (cur != tail->next);`** — nếu dùng `while (cur != nullptr)` sẽ lặp vô hạn, còn `while (cur != tail)` sẽ bỏ sót nút `tail`!\n- **Dummy / Sentinel Head Node (Nút giả đầu danh sách):** Đặt cố định 1 nút không chứa dữ liệu thật ở ngay trước nút dữ liệu đầu tiên (`dummy->next` mới là phần tử thứ 0). Đổi lại chỉ tốn đúng `1` nút phụ ($O(1)$ RAM), **mọi nút thật đều luôn có nút đứng trước (`prev`)** — ví dụ khi chèn hoặc xóa ở vị trí `0`, ta vẫn làm y hệt như ở giữa (`prev = dummy; q->next = prev->next; prev->next = q;`), loại bỏ sạch các nhánh `if (head == nullptr)` dễ sai!",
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
            "Hãy hình dung một chồng đĩa sạch ở quán ăn: bạn chỉ đặt thêm đĩa lên trên cùng và cũng chỉ lấy đĩa từ trên cùng ra trước. Chiếc đĩa đặt vào **sau cùng** lại được dùng **đầu tiên** — đó chính là kỷ luật **LIFO (*Last-In, First-Out*)** của **Stack (Ngăn xếp)**. Vì mọi thao tác `push` (thêm), `pop` (lấy ra), `top` (xem đỉnh) đều diễn ra ở đúng một đầu, cả ba đều chỉ tốn **$O(1)$**.\n\nChính sự \"khó tính\" chỉ cho truy cập ở đỉnh này lại giải quyết cực kỳ gọn một bài toán lớn: **chuyển biểu thức từ Trung tố (*Infix*) sang Hậu tố (*Postfix*)**!\n\n### 1. Tại sao máy tính thích Postfix hơn Infix?\nCon người quen viết Trung tố như `a + b * c` (toán tử nằm *giữa*), nên phải nhớ quy tắc \"nhân chia trước, cộng trừ sau\" và dùng dấu ngoặc. Máy tính ghét đọc qua đọc lại biểu thức như vậy. Ở dạng Hậu tố `a b c * +` (toán tử nằm *sau* hai toán hạng của nó), **không cần bất kỳ dấu ngoặc nào** mà thứ tự tính toán vẫn rõ ràng tuyệt đối!\n\n### 2. Thuật toán Shunting-Yard (\"sân ga phân loại tàu\")\nDijkstra ví thuật toán này như một ngã ba đường ray: **toán hạng** (số, biến) chạy thẳng sang đường `Output`, còn **toán tử** rẽ tạm vào nhánh cụt `Stack` chờ tới lượt mới được thả ra.\n\nTrước khi đi vào 4 luật, cần phân biệt 2 tính chất của toán tử:\n- **Độ ưu tiên (*precedence*):** `^` cao nhất (`3`), tiếp theo là `* /` (`2`), thấp nhất là `+ -` (`1`).\n- **Tính liên kết (*associativity*):**\n  - `+ - * /` **liên kết TRÁI:** `a - b - c` hiểu là `(a - b) - c` ⇒ dấu `-` đến trước phải làm trước (`a b - c -`).\n  - `^` **liên kết PHẢI:** `d ^ e ^ f` hiểu là `d ^ (e ^ f)` ⇒ dấu `^` đến sau phải làm trước (`d e f ^ ^`).\n\n**Bốn luật xử lý từng token từ trái sang phải:**\n1. Gặp **toán hạng** (`a, b, 12...`): đưa thẳng ra `Output`.\n2. Gặp **`(`**: `push` vào `Stack` để làm rào chắn tạm thời.\n3. Gặp **`)`**: `pop` liên tục ra `Output` cho tới khi gặp `(` rồi vứt bỏ cặp ngoặc đó.\n4. Gặp **toán tử `op`**: liên tục `pop` toán tử ở đỉnh Stack ra `Output` (dừng lại nếu Stack rỗng hoặc gặp `(`) chừng nào đỉnh có độ ưu tiên:\n   - **`>=` `op`** nếu `op` liên kết **TRÁI** (`+ - * /`).\n   - **`>` `op` (KHÔNG có dấu `=`)** nếu `op` liên kết **PHẢI** (`^`).\n   Sau đó mới `push(op)`. Cuối cùng, khi hết chuỗi, `pop` sạch phần còn lại trong Stack ra `Output`.\n\n### 3. Truy vết từng bước: `a + b * c - d ^ e ^ f`\n| Đọc token | Hành động | Stack (đáy → đỉnh) | Output |\n|---|---|---|---|\n| `a` | Toán hạng → ra Output | `[]` | `a` |\n| `+` | Stack rỗng → push `+` | `[+]` | `a` |\n| `b` | Toán hạng → ra Output | `[+]` | `a b` |\n| `*` | `*` > `+` → push `*` | `[+, *]` | `a b` |\n| `c` | Toán hạng → ra Output | `[+, *]` | `a b c` |\n| `-` | Pop `*` (2≥1), pop `+` (1≥1), push `-` | `[-]` | `a b c * +` |\n| `d` | Toán hạng → ra Output | `[-]` | `a b c * + d` |\n| `^` | `^` > `-` → push `^` | `[-, ^]` | `a b c * + d` |\n| `e` | Toán hạng → ra Output | `[-, ^]` | `a b c * + d e` |\n| `^` | Liên kết PHẢI: đỉnh `^` không `>` `^` → **không pop**, chồng thêm! | `[-, ^, ^]` | `a b c * + d e` |\n| `f` | Toán hạng → ra Output | `[-, ^, ^]` | `a b c * + d e f` |\n| *(hết)* | Pop lần lượt `^`, `^`, `-` | `[]` | **`a b c * + d e f ^ ^ -`** |\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Time $O(n)$, Space $O(n)$:** Mỗi toán tử chỉ được `push` đúng 1 lần và `pop` đúng 1 lần (tổng thao tác tối đa $2n$).\n- **Bẫy 1:** Quên tính liên kết PHẢI của `^`, lỡ pop `^` đầu tiên khiến kết quả sai thành `d e ^ f ^`.\n- **Bẫy 2:** Khi đề hỏi **kích thước tối đa của Stack** (dạng câu **CK221 Q16** ở mô phỏng bên phải), nhớ đếm cả dấu `(` và kiểm tra độ cao Stack tại mỗi lần `push` trước khi nó bị `pop`!",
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
            "Sau khi đã biết cách biến biểu thức thông thường sang dạng **Tiền tố (*Prefix*: toán tử đứng trước, VD `- 5 3`)** hay **Hậu tố (*Postfix*: toán tử đứng sau, VD `5 3 -`)**, ta hưởng ngay \"trái ngọt\": máy tính có thể tính ra giá trị biểu thức chỉ bằng **1 Stack lưu số** và quét đúng **1 lượt duy nhất** — chẳng còn dấu ngoặc hay ưu tiên nhân chia gì cả!\n\nĐiểm duy nhất làm sinh viên mất điểm oan ở dạng bài này là **đảo nhầm thứ tự hai toán hạng khi gặp phép trừ (`-`), chia (`/`) hoặc lũy thừa (`^`)**. Với `+` và `*` thì `a + b == b + a` nên đảo nhầm vẫn thoát, nhưng với `10 - 3` mà tính thành `3 - 10` là sai cả bài!\n\n### 1. Quy tắc cho Hậu tố (Postfix): Quét TRÁI → PHẢI\n- Gặp **số**: `push` số đó vào Stack.\n- Gặp **toán tử `op`**: hai số ở đỉnh Stack chính là hai toán hạng vừa gặp gần nhất. Vì số vào sau nằm trên đỉnh, lần `pop` thứ nhất là **toán hạng PHẢI (`b`)**, lần `pop` thứ hai mới là **toán hạng TRÁI (`a`)**. Tính **`a op b`** rồi `push` kết quả lại vào Stack!\n- *Ví dụ nhanh:* `10 3 - 2 *` → push `10`, push `3` → gặp `-`: `b = 3`, `a = 10` ⇒ `10 - 3 = 7`, push `7` → push `2` → gặp `*`: `7 * 2 = 14`.\n\n### 2. Quy tắc cho Tiền tố (Prefix): Quét PHẢI → TRÁI\nVới Prefix, toán tử đứng *trước* hai toán hạng nên nếu quét từ trái sang phải ta sẽ gặp dấu trước khi có số. Bí quyết là **quét ngược từ cuối chuỗi về đầu chuỗi**:\n- Gặp **số**: `push` vào Stack.\n- Gặp **toán tử `op`**: vì ta đi ngược từ phải về trái, số vừa đọc sau cùng (nằm trên đỉnh Stack) lại chính là **toán hạng TRÁI (`a`)**! Do đó, lần `pop` thứ nhất là **`a`**, lần `pop` thứ hai là **`b`**. Tính **`a op b`** rồi `push` lại.\n\n> **Câu thần chú chống sai dấu:**\n> - **Postfix:** *Pop trước đặt sau* (`b = pop(); a = pop(); a op b`).\n> - **Prefix:** *Pop trước đặt trước* (`a = pop(); b = pop(); a op b`).\n\n### 3. Truy vết đầy đủ câu thi CK201 Q12 (Prefix)\nBiểu thức: **`- + * 8 - 3 12 * + 2 9 7 3`**. Đọc **từ phải sang trái**:\n\n| Bước | Token | Thao tác | Stack (đáy → đỉnh) |\n|---|---|---|---|\n| 1–4 | `3, 7, 9, 2` | Lần lượt đẩy 4 số vào Stack | `[3, 7, 9, 2]` |\n| 5 | `+` | `a = 2, b = 9` → `2 + 9 = 11` | `[3, 7, 11]` |\n| 6 | `*` | `a = 11, b = 7` → `11 * 7 = 77` | `[3, 77]` |\n| 7–8 | `12, 3` | Đẩy `12`, rồi đẩy `3` | `[3, 77, 12, 3]` |\n| 9 | `-` | `a = 3, b = 12` → **`3 - 12 = -9`** | `[3, 77, -9]` |\n| 10 | `8` | Đẩy `8` | `[3, 77, -9, 8]` |\n| 11 | `*` | `a = 8, b = -9` → `8 * (-9) = -72` | `[3, 77, -72]` |\n| 12 | `+` | `a = -72, b = 77` → `-72 + 77 = 5` | `[3, 5]` |\n| 13 | `-` | `a = 5, b = 3` → **`5 - 3 = 2`** | **`[2]`** |\n\nKiểm tra ngược bằng biểu thức Trung tố: `((8 × (3 − 12)) + ((2 + 9) × 7)) − 3 = (−72 + 77) − 3 = 2`. Khớp hoàn toàn với mô phỏng bên phải!\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Time $O(n)$, Space $O(n)$:** Mỗi token được duyệt đúng 1 lần; trong trường hợp biểu thức dài có nhiều số liên tiếp, Stack chứa tối đa $O(n)$ phần tử.\n- **Ba bẫy hay mất điểm:** (1) Nhầm công thức `a - b` thành `b - a` ở bước 9 và 13; (2) Đọc số có 2 chữ số như `12` thành hai số rời `1` và `2` (phải tách theo khoảng trắng!); (3) Quét nhầm chiều cho Prefix. *(Mẹo kiểm tra nhanh: khi duyệt xong biểu thức hợp lệ, trong Stack bắt buộc chỉ còn **đúng 1 số** là kết quả cuối cùng!)*",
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
          simConfig: { mode: 'linear', linMode: 'prefix-eval', input: '- + * 8 - 3 12 * + 2 9 7 3', stepIdx: 0, title: 'Tính biểu thức Prefix: - + * 8 - 3 12 * + 2 9 7 3 (= 2) · CK201 Q12' },
          altSimConfigs: [
            { label: '🧮 Prefix CK201 Q12 (= 2)', cfg: { mode: 'linear', linMode: 'prefix-eval', input: '- + * 8 - 3 12 * + 2 9 7 3', stepIdx: 0, title: 'Prefix: - + * 8 - 3 12 * + 2 9 7 3 (= 2) · CK201 Q12' } },
            { label: '🧮 Postfix HK232 Q23 (= -14)', cfg: { mode: 'linear', linMode: 'postfix-eval', input: '1 2 + 3 * 15 3 / 6 + - 7 *', stepIdx: 0, title: 'Postfix: 1 2 + 3 * 15 3 / 6 + - 7 * (= -14) · HK232 Q23' } }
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
            "Hãy tưởng tượng một quầy trà sữa kẻ sẵn 6 ô vuông thẳng hàng trên sàn từ ô `[0]` đến ô `[5]` cho khách xếp hàng theo nguyên tắc **FIFO (*First-In, First-Out* — ai đến trước được phục vụ trước)**. Quy tắc quầy là khách đứng yên tại ô của mình: có khách mới thì xếp vào sau `rear`, phục vụ xong người đầu thì dời biển báo `front` lùi xuống một ô.\n\nSau một lúc, 2 khách đầu rời đi nên ô `[0]` và `[1]` bỏ trống hoàn toàn, nhưng `rear` đã chạm tới ô cuối cùng `[5]`. Lúc này có khách thứ 5 tới, quầy lại lắc đầu: *\"Hết chỗ rồi!\"* — dù trước mặt đang trống hẳn 2 ô! Hiện tượng lãng phí kỳ cục đó gọi là **Đầy giả (*False Overflow*)**.\n\nNếu bảo toàn bộ khách dồn lên ô đầu mỗi lần có người mua xong, thao tác `dequeue()` sẽ tốn tới **$O(n)$** thay vì $O(1)$. Làm sao để giữ cả hai: không dồn người mà vẫn tận dụng sạch mọi ô trống?\n\n### 1. Biến mảng thẳng thành vòng tròn bằng Modulo (`% m`)\nHãy nghĩ tới mặt đồng hồ: sau `11` giờ, bước thêm 1 giờ không ra `12` mà quay mượt về `0`! Phép chia lấy phần dư **`% m`** biến mảng thẳng `A[0..m-1]` thành một vòng tròn khép kín — gọi là **Circular Queue (Hàng đợi vòng)**:\n\n- **Thêm phần tử (`enqueue(x)`):** `rear = (rear + 1) % m; A[rear] = x; count++;`\n- **Lấy phần tử (`dequeue()`):** `front = (front + 1) % m; count--;`\n\nChỉ một phép chia dư `% m` giúp con trỏ khi chạm `[m - 1]` sẽ tự động \"nhảy vòng\" về ô `[0]` để tái sử dụng các ô đã giải phóng!\n\n### 2. Truy vết vòng tròn trên mảng 6 ô (`m = 6`, mô phỏng CK171 Q1)\nGiả sử hàng đợi đang có **4 phần tử** nằm ở các ô `2, 3, 4, 5` — tức `F = 2`, `R = 5`, `count = 4`, và hai ô đầu `[0]`, `[1]` đang trống:\n1. **`enqueue(x1)`:** `R = (5 + 1) % 6 = 0` → ghi `x1` vào `A[0]`, `count = 5`. *(Chú ý lúc này **`R < F`** — dữ liệu đang quấn vòng qua đầu mảng, hoàn toàn hợp lệ!)*\n2. **`dequeue()`:** phục vụ `A[2]` → `F = (2 + 1) % 6 = 3`, `count = 4`.\n3. **`enqueue(x2)`:** `R = (0 + 1) % 6 = 1` → ghi `x2` vào `A[1]`, `count = 5`.\n4. **`dequeue()`:** phục vụ `A[3]` → `F = (3 + 1) % 6 = 4`, `count = 4`.\n5. **`enqueue(x3)`:** `R = (1 + 1) % 6 = 2` → ghi `x3` vào `A[2]`, `count = 5`.\n\nNhìn đúng diễn biến trong mô phỏng bên phải: `R` nhảy mượt `[5] → [0] → [1] → [2]` trong khi `F` trượt từ `[2] → [4]`, không tốn một lần dịch mảng nào!\n\n### 3. Độ phức tạp & Điểm hay bị lừa khi thi CO2003\nMọi thao tác `enqueue`, `dequeue`, `front`, `isEmpty`, `isFull` đều tốn đúng **$O(1)$**, không gian cố định **$O(m)$**. Có 3 cái bẫy đề thi rất hay gài:\n1. **Nhầm điều kiện đầy:** Tuyệt đối **không** kiểm tra `rear == m - 1` để kết luận đầy! Phải dùng **`count == m`**. *(Nếu cài đặt không có biến `count`, cả lúc rỗng lẫn lúc đầy đều có thể thỏa `(rear + 1) % m == front`, nên giáo trình thường phải **hy sinh chừa trống 1 ô** — mảng `m` ô chỉ chứa tối đa `m - 1` phần tử để phân biệt!)*\n2. **Thấy `rear < front` tưởng bị lỗi:** Không hề! Trong Circular Queue, `rear < front` là chuyện hoàn toàn bình thường khi phần tử mới đã quấn vòng qua `[0]`.\n3. **Đếm sai số phần tử hiện có (khi không có `count`):** Nhớ công thức vòng chuẩn khi hàng đợi không rỗng: `size = (rear - front + m) % m + 1`. Thử kiểm tra ngay trạng thái cuối ở trên (`F = 4, R = 2, m = 6`): `(2 - 4 + 6) % 6 + 1 = 5` phần tử (các ô `4, 5, 0, 1, 2`) — chuẩn xác!",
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
          simConfig: { mode: 'linear', linMode: 'circular-queue', input: 'deq, deq, enq 5, enq 2, enq 6', param: '6;2;5;3,5,1,8', stepIdx: 0, title: 'Circular Queue M=6, F=2, R=5 [3,5,1,8]: deq×2, enq 5,2,6 · CK171 Q1' },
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
            "Hãy hình dung trên bàn bạn có một xấp thẻ điểm sinh viên lộn xộn cần xếp tăng dần. Trước khi học các thuật toán nhanh, ta cần biết **3 tiêu chí** để chấm điểm mọi thuật toán sắp xếp:\n1. **Thời gian chạy:** Xét đủ 3 kịch bản — tốt nhất (*Best Case*), trung bình (*Average*) và xấu nhất (*Worst Case*).\n2. **Bộ nhớ phụ:** Thuật toán có phải **In-place** (sắp ngay trên mảng gốc, chỉ tốn vài biến tạm $O(1)$ như đổi chỗ ngay trong phòng học) hay cần mượn thêm mảng phụ $O(n)$?\n3. **Tính ổn định (*Stable*):** Nếu hai sinh viên bằng điểm — ví dụ `(An, 8)` đứng trước `(Bình, 8)` — thì sau khi sắp xếp, **`(An, 8)` vẫn phải đứng trước `(Bình, 8)`**. Tính chất này cực quan trọng khi bạn muốn sắp theo tên trước rồi sắp tiếp theo điểm!\n\n### 1. Selection Sort — Sắp xếp Chọn trực tiếp\nChia mảng thành đoạn **đã chốt** `[0..i-1]` và **chưa xét** `[i..n-1]`. Với mỗi `i = 0..n-2`: quét toàn bộ `[i..n-1]` tìm vị trí `minIdx` nhỏ nhất, rồi hoán đổi **`swap(a[i], a[minIdx])`** (mỗi lượt chỉ **tối đa 1 lần swap!**).\n\n**Truy vết `[29, 10, 14, 37, 13]`:**\n- Pass 1 (`i=0`): min là `10` → đổi `29 ↔ 10` ⇒ **`[10 | 29, 14, 37, 13]`**.\n- Pass 2 (`i=1`): min là `13` → đổi `29 ↔ 13` ⇒ **`[10, 13 | 14, 37, 29]`**.\n- Pass 3 (`i=2`): min là `14` → giữ nguyên ⇒ **`[10, 13, 14 | 37, 29]`**.\n- Pass 4 (`i=3`): min là `29` → đổi `37 ↔ 29` ⇒ **`[10, 13, 14, 29, 37]`**.\n\nVì dù mảng đã tăng sẵn thuật toán vẫn phải quét hết phần còn lại để chắc chắn không có số nhỏ hơn, nên **Best = Avg = Worst = $\\Theta(n^2)$**. Nó là In-place $O(1)$, nhưng **KHÔNG ổn định** (đổi chỗ nhảy xa có thể làm `(5a)` nhảy qua sau `(5b)`: `[5a, 5b, 2] → [2, 5b, 5a]`).\n\n### 2. Insertion Sort — Sắp xếp Chèn trực tiếp (như xếp bài trên tay)\nCoi `a[0]` là đoạn đã sắp. Với mỗi `i = 1..n-1`: rút **`key = a[i]`** (lá bài mới), dịch tất cả phần tử **lớn hơn `key`** ở đoạn `[0..i-1]` sang phải 1 ô (`a[j+1] = a[j]`), rồi đặt `key` vào khe trống.\n\n**Truy vết `[29, 10, 14, 37, 13]`:**\n- Pass 1 (`key=10`): đẩy `29` sang phải, chèn `10` ⇒ **`[10, 29 | 14, 37, 13]`**.\n- Pass 2 (`key=14`): đẩy `29` sang phải, chèn `14` ⇒ **`[10, 14, 29 | 37, 13]`**.\n- Pass 3 (`key=37`): thấy `29 <= 37` → **dừng ngay!** ⇒ **`[10, 14, 29, 37 | 13]`**.\n- Pass 4 (`key=13`): đẩy `37, 29, 14` sang phải, chèn `13` ⇒ **`[10, 13, 14, 29, 37]`**.\n\nInsertion Sort có tính **Adaptive (thích nghi)**: mảng càng gần tăng thì vòng `while` dừng càng sớm! *(Ghi nhớ khái niệm **cặp nghịch thế — Inversion**: là cặp chỉ số `i < j` nhưng `a[i] > a[j]`, tức hai phần tử đang đứng ngược thứ tự; số lần dịch trong Insertion Sort đúng bằng số cặp nghịch thế của mảng!)* Nhờ vậy **Best = $O(n)$** (như trong mô phỏng bên phải), Avg/Worst = $O(n^2)$, In-place $O(1)$, và **ỔN ĐỊNH tuyệt đối** (chỉ dịch khi `a[j] > key`, không dịch khi `==`).\n\n### 3. Bubble Sort — Sắp xếp Nổi bọt\nĐi qua từng cặp kề nhau `(a[j], a[j+1])`; nếu **`a[j] > a[j+1]`** thì đổi chỗ. Số lớn nhất sẽ từ từ \"nổi\" về cuối mảng sau mỗi lượt:\n- Pass 1 trên `[29, 10, 14, 37, 13]`: đổi `29↔10`, `29↔14`, giữ `29<37`, đổi `37↔13` ⇒ **`[10, 14, 29, 13 | 37]`** (`37` chốt cuối!).\n- Pass 2: đổi `29↔13` ⇒ **`[10, 14, 13 | 29, 37]`**. Pass 3: đổi `14↔13` ⇒ **`[10, 13 | 14, 29, 37]`**.\n- Thêm cờ `swapped` (dừng ngay nếu cả lượt không có swap nào) giúp Pass 4 dừng sớm ⇒ **Best = $O(n)$**, Avg/Worst = $O(n^2)$, In-place $O(1)$, và **ỔN ĐỊNH** (chỉ đổi khi lớn hơn chặt `>`).\n\n> **Bẫy thi CO2003:** Selection Sort vẫn $\\Theta(n^2)$ trên mảng đã sắp; Bubble Sort *không có cờ `swapped`* cũng là $\\Theta(n^2)$. Tuy vậy, Selection Sort lại tối ưu nhất khi chi phí **hoán đổi** cực đắt (chỉ tối đa $n - 1$ swap). Và cẩn thận đừng viết `a[j] >= key` trong Insertion Sort vì sẽ làm mất tính ổn định!",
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
          simConfig: { mode: 'sort', algo: 'insertion', arr: '12, 11, 13, 5, 6, 7', stepIdx: 0, title: 'Insertion Sort trên mảng [12, 11, 13, 5, 6, 7]' },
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
            "Hãy nghĩ đến điểm yếu khó chịu của Insertion Sort: nếu số nhỏ nhất `1` đang nằm tận cuối hàng `a[n-1]`, nó giống như một học sinh đứng cuối lớp muốn lên bàn đầu nhưng chỉ được phép đổi chỗ từng bạn một — phải đi lê thê suốt `n - 1` bước!\n\nNăm 1959, Donald Shell nghĩ ra một cải tiến thiên tài cho phép các phần tử ở xa được **\"nhảy cóc\"** về gần đúng vị trí trước khi sắp xếp tinh chỉnh. Khái niệm cốt lõi là **`gap`-sorted**: một mảng gọi là **`gap`-sorted** khi nếu bạn cứ cách đúng `gap` chỉ số nhặt ra một nhóm con (`{a[0], a[gap], a[2*gap]...}`, `{a[1], a[1+gap]...}`), thì mọi nhóm con đó đều đã tăng dần!\n\n### 1. Cách hoạt động từng bước của Shell Sort\nTa chọn một dãy bước nhảy `gap` giảm dần và **bắt buộc kết thúc bằng `gap = 1`** (thường gặp: `n/2 → n/4 → ... → 1`, hoặc đề cho sẵn như `3 → 1`, hoặc dãy Knuth `1, 4, 13, 40...` theo công thức $h_{k+1} = 3h_k + 1$):\n1. Với mỗi giá trị `gap`, ta tưởng tượng mảng được tách làm **`gap` nhóm con xen kẽ** (các chỉ số có cùng số dư `i % gap`).\n2. Chạy **Insertion Sort độc lập** trên từng nhóm con đó (trong code C++, ta chỉ cần viết một vòng `for` chạy từ `gap` đến `n-1`, thay bước lùi `1` bằng bước lùi `gap`!). Nhờ bước nhảy rộng, các số bé ở cuối mảng lập tức bay vọt lên đầu.\n3. Thu nhỏ `gap` rồi lặp lại. Đến vòng cuối cùng **`gap = 1`**, thuật toán thực chất là Insertion Sort bình thường — nhưng lúc này mảng đã **gần như có thứ tự**, nên tính *Adaptive* của Insertion Sort phát huy tối đa, chạy nhanh đến bất ngờ!\n\n### 2. Truy vết tay câu thi CK231 Q20 (khớp mô phỏng bên phải)\nCho mảng **`[23, 12, 1, 8, 34, 54, 2, 3]`** với dãy bước nhảy **`gaps = 3, 1`**:\n\n**Lượt 1 — `gap = 3` (tách thành 3 nhóm theo `i % 3`):**\n- **Nhóm 0** (chỉ số `0, 3, 6`): `[23, 8, 2]` → chạy Insertion Sort ⇒ **`[2, 8, 23]`**.\n- **Nhóm 1** (chỉ số `1, 4, 7`): `[12, 34, 3]` → chạy Insertion Sort ⇒ **`[3, 12, 34]`**.\n- **Nhóm 2** (chỉ số `2, 5`): `[1, 54]` → đã tăng sẵn ⇒ giữ nguyên **`[1, 54]`**.\n\nĐặt từng nhóm về đúng các chỉ số ban đầu (`0..7`), ta thu được trạng thái sau `gap = 3`:\n**`[2, 3, 1, 8, 12, 54, 23, 34]`**\nHãy nhìn xem: cả ba số bé `2, 3, 1` đều đã vọt thẳng lên đầu mảng chỉ sau 1 lượt duy nhất!\n\n**Lượt 2 — `gap = 1` (Insertion Sort bình thường):**\n- `2, 3` đã đúng; số `1` chỉ cần đẩy 2 ô về đầu → `[1, 2, 3, 8, 12, 54, 23, 34]`.\n- `8, 12, 54` đã đúng; số `23` và `34` chỉ cần lùi qua `54` 1 ô!\n- Kết quả cuối cùng: **`[1, 2, 3, 8, 12, 23, 34, 54]`**!\n\n### 3. Độ phức tạp & Bẫy thi CO2003\n- **Bộ nhớ:** **In-place $O(1)$** (chỉ đổi/dịch ngay trên mảng gốc, code lại rất ngắn gọn — rất hợp hệ thống nhúng ít RAM).\n- **Tính ổn định:** **KHÔNG ổn định (*Unstable*)!** Nhiều bạn bị lừa vì tưởng \"bên trong dùng Insertion Sort nên ổn định\". Sai! Hai phần tử bằng nhau nằm ở hai nhóm con khác nhau hoàn toàn có thể bị nhảy cóc vượt qua nhau!\n- **Thời gian:** Phụ thuộc chặt chẽ vào cách chọn dãy `gap`: trung bình khoảng **$O(n^{1.3})$ đến $O(n^{1.5})$** (với dãy chia đôi `n/2`, Worst Case vẫn rơi về $O(n^2)$ vì các phần tử chỉ số chẵn và lẻ mãi đến `gap = 1` mới được so sánh với nhau!).\n- **Mẹo thi:** Sau pass `gap = k`, nhớ kiểm tra lại từng nhóm `i, i+k, i+2k...` xem đã tăng chưa — nếu chỉ sai một chỉ số khi ghép lại là trượt cả câu! Và đừng quên lượt cuối luôn phải có `gap = 1`.",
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
          simConfig: { mode: 'sort', algo: 'shell', arr: '23, 12, 1, 8, 34, 54, 2, 3', gaps: '3, 1', stepIdx: 0, title: 'Shell Sort (gaps = 3, 1) trên [23, 12, 1, 8, 34, 54, 2, 3] · CK231 Q20' },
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
            "Hãy hình dung hai trợ giảng vừa xếp xong hai xấp bài thi tăng dần riêng biệt. Giờ bạn muốn gộp cả hai lại thành một xấp duy nhất cũng tăng dần. Bạn có cần xáo tung lên rồi xếp lại từ đầu không? Không hề! Bạn chỉ việc liếc nhìn **đúng hai lá trên cùng** của hai xấp, nhặt lá nhỏ hơn bỏ sang xấp kết quả, lặp lại cho tới khi hết bài!\n\n**Merge Sort** biến ý tưởng giản dị đó thành một thuật toán **Chia để trị (*Divide & Conquer*)** vô cùng an toàn: không cố sắp ngay trên mảng lớn mà **liên tục cắt đôi mảng** cho tới khi mỗi mảnh chỉ còn **1 phần tử** (một mảng 1 phần tử thì hiển nhiên đã có thứ tự!), sau đó **trộn ngược** từng cặp mảnh đã sắp lại với nhau.\n\n### 1. Truy vết cả hai pha trên mảng `[38, 27, 43, 3]`\n- **Pha Chia (*Divide*):** Cắt đôi tại **`mid = lo + (hi - lo) / 2`** *(viết kiểu này thay vì `(lo + hi) / 2` để không bị tràn số nguyên khi chỉ số quá lớn!)*:\n  - `[38, 27, 43, 3]` → tách thành `[38, 27]` và `[43, 3]`.\n  - Tách tiếp thành **`[38]`**, **`[27]`**, **`[43]`**, **`[3]`** → mỗi đoạn còn 1 phần tử, dừng đệ quy!\n- **Pha Trộn (*Combine*) bằng hàm `merge(L, R)`:**\n  - Tầng 1 trộn nhanh các cặp 1 phần tử: `[38]` + `[27]` ⇒ **`[27, 38]`**; `[43]` + `[3]` ⇒ **`[3, 43]`**.\n  - Tầng 2 trộn **`L = [27, 38]`** và **`R = [3, 43]`** dùng 2 con trỏ **`i = 0`** (đầu `L`), **`j = 0`** (đầu `R`), và vị trí ghi **`k = 0`** trên mảng kết quả `out`:\n    1. So `L[0] = 27` với `R[0] = 3`: `3` nhỏ hơn → ghi **`3`**, tăng `j = 1`.\n    2. So `L[0] = 27` với `R[1] = 43`: `27 <= 43` → ghi **`27`**, tăng `i = 1`.\n    3. So `L[1] = 38` với `R[1] = 43`: `38 <= 43` → ghi **`38`**, tăng `i = 2`. Lúc này `L` đã cạn!\n    4. **Vét dư:** chép toàn bộ phần còn lại của `R` (`43`) nối vào cuối `out` ⇒ thu được **`[3, 27, 38, 43]`**!\n\n*(Chú ý ở bước 2–3: phép so sánh bắt buộc là **`<=`** chứ không phải `<`! Nhờ vậy, khi gặp hai phần tử bằng khóa `L[i] == R[j]`, phần tử bên trái luôn được lấy trước — bảo toàn tuyệt đối **tính Ổn định**!)*\n\n### 2. Vì sao độ phức tạp luôn là $\\Theta(n \\log n)$?\n- Chia đôi liên tiếp tạo ra đúng $\\log_2 n$ tầng (ví dụ 8 phần tử chỉ cần 3 tầng chia).\n- Ở *mỗi* tầng, tổng số phần tử đi qua thao tác trộn cộng dồn lại luôn đúng bằng $n$ (mỗi phần tử chỉ được so và chép 1 lần mỗi tầng).\n- Theo **Master Theorem Case 2**:\n$$T(n) = 2T\\left(\\frac{n}{2}\\right) + \\Theta(n) \\implies \\mathbf{\\Theta(n \\log n)} \\quad (\\text{Best = Avg = Worst!})$$\nMảng dù đã sắp sẵn hay đảo ngược hoàn toàn cũng vẫn đảm bảo tốc độ chắc nịch $\\Theta(n \\log n)$!\n\n### 3. Đánh đổi bộ nhớ & Ứng dụng tỏa sáng\n- **Nhược điểm trên mảng:** Cần tạo mảng phụ khi trộn nên tốn **$O(n)$ bộ nhớ phụ** (không phải In-place).\n- **Siêu phẩm cho Linked List & External Sort:** Khi sắp **Linked List**, việc trộn hai danh sách liên kết chỉ là bẻ con trỏ `next`, **không hề tốn mảng phụ $O(n)$**! Merge Sort cũng là vua của **External Sort** (sắp dữ liệu khổng lồ nằm trên ổ cứng lớn hơn RAM).\n\n> **Bẫy thi CO2003:** (1) Quên hai vòng `while` vét phần tử dư ở cuối hàm `merge()`; (2) Viết `L[i] < R[j]` làm mất tính **Stable**; (3) Ghi nhầm Space trên mảng là $O(\\log n)$ (quên mất mảng tạm $O(n)$!); (4) Nghĩ Best Case của Merge Sort chuẩn là $O(n)$.",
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
          simConfig: { mode: 'sort', algo: 'merge', arr: '38, 27, 43, 3, 9, 82, 10', stepIdx: 0, title: 'Merge Sort trên mảng [38, 27, 43, 3, 9, 82, 10]' },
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
            "Hãy hình dung cô giáo muốn xếp một lớp học theo chiều cao. Thay vì cắt đôi lớp mù quáng rồi trộn lại cực nhọc như Merge Sort, cô làm ngược lại: chọn đại một bạn làm **mốc (*Pivot*)**, rồi bảo tất cả bạn thấp hơn hoặc bằng mốc đứng bên trái, các bạn cao hơn hoặc bằng mốc đứng bên phải. Xong lượt đó, cô không cần bước trộn nào cả — chỉ việc lặp lại y hệt cho nhóm trái và nhóm phải!\n\nĐó chính là **QuickSort** — thuật toán **Chia để trị tại chỗ** làm gần hết công việc ngay trong pha chia bằng hàm **`partition()`** (phân hoạch) tốn $O(n)$. Trong đề thi CO2003, bạn bắt buộc phải phân biệt rành mạch **2 kiểu Partition**: **Lomuto** và **Hoare**!\n\n### 1. Lomuto Partition (quét 1 chiều, thường chọn `pivot = a[hi]`)\nGiữ biến `i = lo - 1` làm biên cuối của vùng `<= pivot`. Duyệt `j` từ `lo` tới `hi - 1`: mỗi khi gặp `a[j] <= pivot`, tăng `i++` rồi `swap(a[i], a[j])`. Cuối cùng gọi `swap(a[i + 1], a[hi])` ⇒ **`pivot` rơi chính xác vào vị trí cuối cùng `p = i + 1`**!\n\n**Truy vết `[10, 80, 30, 90, 40, 70]` (`pivot = 70`, `i = -1`):**\n- `j=0 (10 <= 70)`: `i=0`, đổi chỗ tại chỗ → `[10, 80, 30, 90, 40, 70]`.\n- `j=1 (80 > 70)`: bỏ qua.\n- `j=2 (30 <= 70)`: `i=1`, đổi `80 ↔ 30` → `[10, 30, 80, 90, 40, 70]`.\n- `j=3 (90 > 70)`: bỏ qua.\n- `j=4 (40 <= 70)`: `i=2`, đổi `80 ↔ 40` → `[10, 30, 40, 90, 80, 70]`.\n- Cuối vòng: đổi `a[i+1]=a[3]` (`90`) với `pivot` (`70`) ⇒ **`[10, 30, 40, 70, 80, 90]`** (`70` chốt cứng ở chỉ số `3`!).\n- Do `p` đã đúng vị trí vĩnh viễn, ta đệ quy **`[lo..p-1]`** và **`[p+1..hi]`**.\n\n### 2. Hoare Partition (2 con trỏ chạy vào, chuẩn HCMUT)\nĐặt `i = lo - 1`, `j = hi + 1`, chọn `pivot = a[lo]` hoặc `a[(lo + hi) / 2]`. Lặp vô hạn: tăng `i` đến khi `a[i] >= pivot`; giảm `j` đến khi `a[j] <= pivot`; nếu **`i >= j`** thì **trả về `j`**; ngược lại `swap(a[i], a[j])`.\n\n**Ví dụ cho thấy cái bẫy chí mạng của Hoare:** Xét `[25, 10, 40, 30, 15]` (`pivot = a[lo] = 25`):\n- Lượt 1: `i` dừng ở `0` (`25 >= 25`), `j` dừng ở `4` (`15 <= 25`) → đổi `25 ↔ 15` ⇒ `[15, 10, 40, 30, 25]`.\n- Lượt 2: `i` dừng ở `2` (`40 >= 25`), `j` dừng ở `1` (`10 <= 25`). Thấy `i = 2 >= j = 1` → **trả về `j = 1`**!\n\nMảng bây giờ là `[15, 10 | 40, 30, 25]`: mọi số bên trái (`[0..1]`) đều `<= 25`, mọi số bên phải (`[2..4]`) đều `>= 25` — **nhưng bản thân `pivot = 25` lại KHÔNG nằm tại `j = 1`**! Vì vậy với **Hoare cổ điển (`i = lo - 1, j = hi + 1`, trả về `j`)**, bạn **bắt buộc** đệ quy **`[lo..j]`** và **`[j+1..hi]`** (tuyệt đối không loại bỏ `j`!). *(Lưu ý nhỏ so với code C++ bên phải: code dùng biến thể Hoare đối xứng `i = lo, j = hi`, `pivot = a[(lo+hi)/2]` với vòng `while (i <= j)` tự tăng `i++`, giảm `j--` sau khi đổi chỗ — lúc dừng thì `j < i` nên đệ quy `[lo..j]` và `[i..hi]`, vẫn không loại bỏ phần tử ở ranh giới!)* Đổi lại, Hoare hoán đổi ít hơn Lomuto khoảng **3 lần**!\n\n### 3. Nhận diện Pivot & Độ phức tạp / Cải tiến\n- **Mẹo nhận diện ứng cử viên Pivot (Đề CK182 E1):** Một phần tử `a[i]` có thể đã đóng vai Pivot sau 1 lượt phân hoạch khi và chỉ khi mọi số bên trái `<= a[i]` và mọi số bên phải `>= a[i]`:\n$$\\max(a[0..i-1]) \\le a[i] \\le \\min(a[i+1..n-1])$$\n- **Trung bình $O(n \\log n)$:** Cây chia tương đối cân bằng ($\\log n$ tầng), bộ nhớ Call Stack $O(\\log n)$, In-place, **KHÔNG ổn định**.\n- **Worst Case $O(n^2)$:** Xảy ra khi `pivot` liên tục là phần tử Min hoặc Max (VD mảng đã tăng sẵn mà chọn `a[lo]` hoặc `a[hi]`), khiến cây chia bị lệch `(0, n-1)` cao tới $n$ tầng (Space Stack cũng phình lên $O(n)$!).\n- **Ba cải tiến thực chiến (Đề CK182 E3):** ① Chọn **Random Pivot** hoặc **Median-of-Three** (lấy số đứng giữa trong 3 giá trị `a[lo], a[mid], a[hi]` làm pivot để tránh lệch khi mảng đã tăng/giảm); ② Chuyển sang **Insertion Sort** khi đoạn con nhỏ (`< 16`); ③ **3-Way Partition (Dutch National Flag)** — giữ 2 biên `lt, gt` tách mảng thành 3 vùng `< pivot | == pivot | > pivot`, chỉ đệ quy 2 vùng `<` và `>`, tránh suy biến $O(n^2)$ khi mảng có nhiều phần tử trùng ($M \\ll N$).",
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
          simConfig: { mode: 'sort', algo: 'quick-mid', arr: '22, 67, 13, 99, 4, 35, 44, 64, 17, 18', stepIdx: 0, title: 'QuickSort Hoare (pivot a[N/2]) trên [22, 67, 13, 99, 4, 35, 44, 64, 17, 18] · CK221 Q38' },
          altSimConfigs: [
            { label: '⚡ Hoare a[N/2]', cfg: { mode: 'sort', algo: 'quick-mid', arr: '22, 67, 13, 99, 4, 35, 44, 64, 17, 18', stepIdx: 0, title: 'Hoare a[N/2] trên [22, 67, 13, 99, 4, 35, 44, 64, 17, 18] · CK221 Q38' } },
            { label: '⚡ Hoare a[low]', cfg: { mode: 'sort', algo: 'quick-first', arr: '42, 23, 74, 11, 65, 58, 94, 36, 99, 87', stepIdx: 0, title: 'Hoare a[low] trên [42, 23, 74, 11, 65, 58, 94, 36, 99, 87] · CK193 Q6' } },
            { label: '⚡ Lomuto a[high]', cfg: { mode: 'sort', algo: 'quick-last', arr: '10, 80, 30, 90, 40, 50, 70', stepIdx: 0, title: 'Lomuto a[high] trên [10, 80, 30, 90, 40, 50, 70] · CK182 E3' } }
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
            "Không có một phương tiện nào tối ưu cho mọi quãng đường: gần nhà thì đạp xe (**Insertion Sort**), đi xa chọn cao tốc (**QuickSort**), cần chắc chắn không kẹt xe (**Merge/Heap Sort**), còn chở hàng đánh số `0..100` thì đi tuyến riêng (**Counting Sort**)!\n\n### 1. Heap Sort: $O(n \\log n)$ mọi trường hợp, In-place $O(1)$\nTrước khi sang Bài 8 học kỹ về Heap, bạn chỉ cần nắm **3 ý cốt lõi** để hiểu ngay Heap Sort:\n- **Max-Heap trên mảng:** là cách xếp mảng `a[0..n-1]` như một cây nhị phân hoàn chỉnh không cần con trỏ, trong đó nút cha ở `i` có hai con ở `2i + 1` và `2i + 2`, và luôn thỏa **cha `>=` cả hai con** ⇒ **phần tử lớn nhất luôn nằm ở gốc `a[0]`**.\n- **Hàm `reHeapDown(i, heapSize)` (\"cho nút `i` chìm xuống\"):** kiểm tra xem `a[i]` có nhỏ hơn con lớn nhất của nó (trong phạm vi `< heapSize`) không; nếu có thì **đổi chỗ `a[i]` với con lớn hơn đó** rồi lặp lại ở vị trí mới cho tới khi `a[i]` đã lớn hơn cả hai con (hoặc thành lá).\n- **Quy trình Heap Sort 2 pha:**\n  1. **Pha 1 — Dựng Max-Heap (*BuildHeap*, $O(n)$ — chứng minh chi tiết ở Bài 8):** duyệt ngược các nút còn có con `i = ⌊n/2⌋ - 1` về `0` và gọi `reHeapDown(i, n)` để đưa dần số lớn nhất lên gốc `a[0]`.\n  2. **Pha 2 — Rút Max chốt dần về cuối ($O(n \\log n)$):** lặp `end = n - 1` về `1`: **`swap(a[0], a[end])`** (đặt Max về đúng chỗ cuối mảng), thu kích thước vùng Heap còn `end`, rồi gọi **`reHeapDown(0, end)`** để số lớn nhì nổi lên gốc `a[0]`.\n\n**Truy vết `[4, 10, 3, 5, 1]` (`n = 5`):**\n- **Pha 1:** `i = 1` (`a[1]=10`, con `5, 1`) đã đúng; `i = 0` (`a[0]=4`, con `10, 3`) đổi `4 ↔ 10`, xuống `i=1` đổi `4 ↔ 5` ⇒ Max-Heap **`[10, 5, 3, 4, 1]`**.\n- **Pha 2:** `end = 4`: đổi `10 ↔ 1`, chìm `1` ⇒ `[5, 4, 3, 1 | 10]`; `end = 3`: đổi `5 ↔ 1`, chìm `1` ⇒ `[4, 1, 3 | 5, 10]`; `end = 2`: đổi `4 ↔ 3` ⇒ `[3, 1 | 4, 5, 10]`; `end = 1`: đổi `3 ↔ 1` ⇒ **`[1, 3, 4, 5, 10]`**!\n\n*(Bí mật `std::sort` — **IntroSort**: chạy QuickSort nhờ nhanh và **Cache-friendly** [đọc ô nhớ liền kề khớp bộ đệm CPU], tự đổi sang Heap Sort nếu đệ quy quá sâu để chặn $O(n^2)$, và chốt đoạn nhỏ bằng Insertion Sort.)*\n\n### 2. Cận dưới lý thuyết $\\Omega(n \\log n)$ của Sắp xếp So sánh\nMọi thuật toán đã học (**Selection, Insertion, Bubble, Shell, Merge, Quick, Heap**) đều là **Comparison Sort** — chỉ biết thứ tự thông qua so sánh từng cặp `a < b`.\n\nHãy vẽ **Cây quyết định nhị phân (*Decision Tree*)**: mỗi nút trong là một câu hỏi `a[i] < a[j]?` (rẽ 2 nhánh Đúng/Sai), còn mỗi lá là **một hoán vị kết quả**. Với `n = 3`, có $3! = 6$ hoán vị khả dĩ (vd `abc, acb, bac, bca, cab, cba`), nên cây phải có ít nhất `6` lá ⇒ chiều cao $h \\ge \\lceil \\log_2 6 \\rceil = 3$ (ít nhất 3 lần so sánh ở trường hợp xấu nhất). Tổng quát với $n$ phần tử phân biệt, $2^h \\ge n!$:\n$$h \\ge \\log_2(n!) \\approx n \\log_2 n - 1.44n = \\mathbf{\\Omega(n \\log n)}$$\nKhông thuật toán sắp xếp dựa trên so sánh nào phá nổi ngưỡng $\\Omega(n \\log n)$ ở trường hợp xấu nhất!\n\n### 3. Sắp xếp KHÔNG so sánh (Non-Comparison Sort — Buổi 8 HK261)\nCác thuật toán này phá vỡ trần $\\Omega(n \\log n)$ vì **không** so sánh từng cặp phần tử, mà tận dụng **cấu trúc giá trị của khóa** (số nguyên miền nhỏ, chữ số, hoặc phân bố đều):\n\n1. **Counting Sort ($O(n + k)$ thời gian, $O(n + k)$ RAM, Ổn định):** Áp dụng cho số nguyên trong miền nhỏ `[0..k]`.\n   - *Cách làm:* ① Đếm tần suất `cnt[x]` số lần xuất hiện của từng khóa; ② Cộng dồn thành mảng **prefix sum** (`cnt[i] += cnt[i-1]`) để biết mỗi khóa kết thúc ở vị trí nào; ③ Duyệt **ngược từ cuối mảng gốc về đầu** đặt `out[--cnt[a[i]]] = a[i]` (duyệt ngược để bảo toàn thứ tự gốc — **Ổn định**!).\n   - *Ví dụ `[4, 2, 2, 8, 3, 3, 1]` (`k = 8`):* `cnt = [0,1,2,2,1,0,0,0,1]` $\\rightarrow$ `prefix = [0,1,3,5,6,6,6,6,7]` $\\rightarrow$ đặt ngược từng số về đúng ô ⇒ **`[1, 2, 2, 3, 3, 4, 8]`**. Chỉ lợi khi `k` không quá lớn so với `n`!\n2. **Radix Sort LSD ($O(d \\cdot (n + b))$ thời gian, Ổn định):** Áp dụng cho số nguyên không âm có tối đa `d` chữ số theo cơ số `b` (thường `b = 10`).\n   - *Cách làm:* Sắp xếp **từ chữ số hàng đơn vị lên hàng cao nhất (*Least Significant Digit*)** bằng `10` xô/Queue (hoặc Counting Sort ổn định) ở mỗi lượt; vì thuật toán con ổn định nên thứ tự ở các chữ số thấp hơn luôn được giữ lại!\n   - *Ví dụ `[170, 45, 75, 90, 2]` (`d = 3`):*\n     - Hàng đơn vị: **`[170, 90, 2, 45, 75]`** (`0, 0, 2, 5, 5`).\n     - Hàng chục: **`[2, 45, 170, 75, 90]`** (`0, 4, 7, 7, 9` — `170` giữ trước `75`!).\n     - Hàng trăm: **`[2, 45, 75, 90, 170]`** (`0, 0, 0, 0, 1`).\n3. **Bucket Sort ($O(n + k)$ TB, $O(n^2)$ xấu nhất):** Dùng khi dữ liệu phân bố **khá đều** (thường trong `[0, 1)`).\n   - *Cách làm:* Tạo `k` xô (*bucket*) chia đều miền giá trị, thả từng phần tử vào xô tương ứng (`floor(k * x)`), sắp xếp bên trong từng xô bằng Insertion Sort, rồi nối các xô lại. *Ví dụ `[0.78, 0.17, 0.39, 0.26, 0.72]` với `5` xô `[0, 0.2), ..., [0.8, 1)`:* `B0:[0.17]`, `B1:[0.26, 0.39]`, `B3:[0.72, 0.78]` $\\rightarrow$ nối lại **`[0.17, 0.26, 0.39, 0.72, 0.78]`**. Nếu mọi phần tử dồn hết vào 1 xô thì tụt về $O(n^2)$.\n\n### 4. External Sorting — Sắp xếp Ngoài khi File lớn hơn RAM (Buổi 8 HK261)\nKhi file có `1000` bản ghi trên đĩa cứng nhưng RAM chỉ chứa nổi `M = 100` bản ghi, ta không thể nạp toàn bộ vào RAM để chạy QuickSort. Giải pháp chia **2 pha**:\n1. **Pha 1 — Tạo các Run (đoạn đã sắp):** Đọc từng khối `100` bản ghi vào RAM, sắp xếp nội bộ rồi ghi xuống đĩa thành **`R = 10` file *run*** đã sắp tăng dần. *(Biến thể **Replacement Selection** giữ 1 Min-Heap cỡ `M` trong RAM: mỗi khi xuất phần tử nhỏ nhất ra run hiện tại, nếu phần tử mới đọc từ đĩa `>=` phần tử vừa xuất thì nạp tiếp vào Heap ngay, ngược lại \"đóng băng\" chờ run sau — giúp mỗi run dài trung bình **`~2M`**, giảm một nửa số run!)*\n2. **Pha 2 — `k`-Way Merge (Trộn `k` đường):** Mở đồng thời `k` file run và giữ **1 Min-Heap kích thước `k`** trong RAM (mỗi run góp đúng 1 phần tử đầu). Lặp: rút phần tử nhỏ nhất từ Heap ghi ra đĩa, rồi đọc phần tử kế từ đúng file run vừa rút đẩy vào Heap. Tổng số lượt quét toàn bộ đĩa chỉ còn **$\\lceil \\log_k R \\rceil$ lượt**. *(Khi bị giới hạn số file/băng từ tạm, **Polyphase Merge** phân phối số run không đều theo dãy Fibonacci để không tốn công chép lại các run rỗng sau mỗi lượt trộn.)*\n\n### 5. Bản đồ tổng kết 8 thuật toán sắp xếp\n\n| Thuật toán | Best | Avg | Worst | Space | Stable | Khi nào dùng? |\n|---|---|---|---|---|---|---|\n| **Insertion** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Có** | Mảng nhỏ ($n < 32$) / gần tăng |\n| **Selection** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Không | Khi **swap** cực đắt (≤ $n-1$ lần) |\n| **Bubble** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | **Có** | Học thuật / mảng gần tăng nhỏ |\n| **Shell** | $O(n \\log n)$ | $O(n^{1.3})$ | $O(n^2)$ | $O(1)$ | Không | Nhúng ít RAM, code gọn |\n| **Merge** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | $O(n)$ | **Có** | Cần **Stable**, **Linked List**, External |\n| **Quick** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n^2)$ | $O(\\log n)$ | Không | Nhanh nhất thực tế (Cache-friendly) |\n| **Heap** | $O(n \\log n)$ | $O(n \\log n)$ | $O(n \\log n)$ | **$O(1)$** | Không | Chắc chắn $O(n \\log n)$ + In-place |\n| **Counting/Radix** | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | $O(n+k)$ | **Có** | Số nguyên miền hẹp / $d$ chữ số |\n\n> **Bẫy CO2003:** Build Max-Heap tốn **$O(n)$** (không phải $O(n \\log n)$ — học kỹ tại Bài 8!); Counting/Radix/Bucket không vi phạm $\\Omega(n \\log n)$ vì **không** sắp xếp bằng so sánh cặp!",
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
          simConfig: { mode: 'sort', algo: 'heap', arr: '4, 10, 3, 5, 1, 8, 2', stepIdx: 0, title: 'Heap Sort (In-place O(n log n)) trên [4, 10, 3, 5, 1, 8, 2]' },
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
            "Hãy hình dung bạn tìm tên **Minh** trong cuốn danh bạ 1.000 trang. Nếu danh bạ in lộn xộn, bạn đành lật từ đầu đến cuối — đó là **Linear Search (Tìm kiếm tuyến tính)**, tốn tối đa $O(n)$ bước. Nhưng khi mảng **đã sắp xếp tăng dần**, ta có hai cách thu hẹp không gian thông minh hơn hẳn.\n\n### 1. Binary Search (Tìm kiếm nhị phân) — Cắt đôi mảng\nMỗi lần mở ngay trang giữa `mid`: nếu tên cần tìm `x < a[mid]`, chắc chắn cả nửa phải đều quá lớn nên bỏ hết; nếu `x > a[mid]` thì bỏ nửa trái. Chỉ sau 1 phép so sánh, không gian giảm đi một nửa!\n\nĐể code không bao giờ trượt biên, ta giữ chặt **bất biến (Invariant)** — quy tắc luôn đúng ở mọi vòng lặp: *nếu `x` có trong mảng, nó chắc chắn nằm trong đoạn đóng `[lo, hi]`*.\n- Tính `mid = lo + (hi - lo) / 2` thay vì `(lo + hi) / 2` để tránh **Integer Overflow (tràn số nguyên)** khi `lo + hi` vượt giới hạn `int`.\n- Vì `a[mid]` đã kiểm tra và không khớp, ta loại bỏ `mid`: đặt `lo = mid + 1` (khi `a[mid] < x`) hoặc `hi = mid - 1` (khi `a[mid] > x`).\n\n### 2. Jump Search (Tìm kiếm nhảy bước) — Chỉ tiến về trước\nKhác với Binary Search hay nhảy lùi, **Jump Search** tiến theo từng **khối (block)** cỡ `m`:\n1. **Nhảy khối:** So sánh cuối khối `a[min(step, n) - 1]` với `x`. Nếu nhỏ hơn `x`, bỏ qua nguyên khối (`prev = step; step += m`). Dừng khi cuối khối `>= x`.\n2. **Dò tuyến tính:** Dò lần lượt từ `prev` trong khối đó tới khi gặp phần tử `>= x` hoặc chạm cuối khối.\n3. **Kiểm tra chốt:** So sánh lần cuối `a[prev] == x`.\n\nTrường hợp xấu nhất mất khoảng $\\frac{n}{m}$ bước nhảy cộng $m$ bước dò. Theo bất đẳng thức Cauchy:\n$$\\frac{n}{m} + m \\ge 2\\sqrt{n}$$\nDấu bằng xảy ra khi $\\frac{n}{m} = m$, tức kích thước khối tối ưu là **$m = \\lfloor \\sqrt{n} \\rfloor$**.\n\n### 3. Ví dụ khớp đề thi\n- **Jump Search (CK211 Q8):** `a = [0,1,1,2,3,5,8,13,21,55,77,89,101,201,256,780]` ($n=16$), tìm `55` với `m = 4`:\n  1. `a[3]=2 < 55` → nhảy (`prev=4, step=8`).\n  2. `a[7]=13 < 55` → nhảy (`prev=8, step=12`).\n  3. `a[11]=89 < 55` (sai) → dừng nhảy, dò khối `8..11`.\n  4. `a[8]=21 < 55` → `prev=9`.\n  5. `a[9]=55 < 55` (sai) → dừng vòng lặp.\n  6. `a[9]==55` (đúng) → trả về **`9`**. Đủ **6 phép so sánh**!\n- **Lỗi `while (lo < hi)` (CK221 Q5):** Mảng `[1,5,8,11,19,22,31,35,40,45,48,49,50]`, tìm `48`: đoạn thu về `[0,12] → [7,12] → [10,12] → [10,10]`. Đúng lúc `lo == hi == 10` (`a[10] = 48`), điều kiện `lo < hi` thoát sớm và báo sai `-1`! Phải viết **`lo <= hi`**.\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Binary Search:** $O(\\log_2 n)$ vì sau $k$ bước chỉ còn $n/2^k$ phần tử. **Jump Search:** $O(\\sqrt{n})$. Cả hai tốn $O(1)$ bộ nhớ phụ.\n- **Bẫy hay gặp:** Quên `<=` trong `while (lo <= hi)`; đảo ngược nhánh cập nhật (như `CK231 Q25` viết `if (a[mid] < x) hi = mid - 1`); và khi đếm so sánh Jump Search nhớ **cộng +1** cho lệnh `a[prev] == x` ở cuối.\n\n### 5. Bổ sung đề cương HK261 (Buổi 9): Danh sách Tự tổ chức, Exponential & Fibonacci Search\nKhi tìm kiếm trên **danh sách liên kết hoặc mảng chưa sắp xếp**, nếu có một vài khóa được truy vấn lặp đi lặp lại rất nhiều lần (dữ liệu *không đều*), ta dùng **Self-Organizing Lists (Danh sách Tự tổ chức)** để tự đẩy khóa hay dùng lên gần đầu:\n\n1. **Move-to-Front (MTF):** Mỗi khi tìm thấy `x`, **cắt `x` đưa thẳng lên vị trí đầu danh sách**. *Ví dụ:* ban đầu `[A, B, C, D, E]`, tìm `D` → `[D, A, B, C, E]`; tìm `B` → `[B, D, A, C, E]`; tìm `D` → **`[D, B, A, C, E]`**. Phản ứng cực nhanh với xu hướng mới nhưng dễ bị 1 truy vấn lạc phá vị trí đầu.\n2. **Transpose (Đổi chỗ kề):** Khi tìm thấy `x` (không ở đầu), chỉ **đổi chỗ `x` với phần tử đứng ngay trước nó**. *Ví dụ:* `[A, B, C, D, E]`, tìm `D` → `[A, B, D, C, E]`; tìm `B` → `[B, A, D, C, E]`; tìm `D` → **`[B, D, A, C, E]`**. Chậm hơn MTF nhưng ổn định và ít nhiễu hơn.\n3. **Frequency Count (Đếm tần suất):** Mỗi nút lưu thêm biến đếm `count` số lần được tìm và luôn giữ thứ tự giảm dần theo `count`. Tối ưu nhất về dài hạn nếu xác suất truy cập ổn định, đổi lại tốn thêm bộ nhớ cho biến đếm.\n\n**Hai thuật toán tìm kiếm nâng cao trên mảng đã sắp xếp:**\n- **Exponential Search ($O(\\log i)$):** Rất hợp khi `x` nằm gần đầu mảng hoặc không biết trước kích thước `n`.\n  - *Cách làm:* ① Kiểm tra `a[0] == x`; ② Nhảy nhân đôi chỉ số `i = 1, 2, 4, 8, ...` tới khi `i >= n` hoặc `a[i] >= x`; ③ Chạy **Binary Search** trong đoạn `[i/2 .. min(i, n - 1)]`.\n  - *Ví dụ `[2, 5, 8, 12, 16, 23, 38, 56, 72]`, tìm `23`:* thử `i=1 (5)`, `i=2 (8)`, `i=4 (16)`, `i=8 (72 >= 23, dừng!)` $\\rightarrow$ chạy Binary Search trên **`[4..8]`** ⇒ `mid=6 (38)`, `mid=5 (23)` → thấy ở chỉ số **`5`**!\n- **Fibonacci Search ($O(\\log n)$):** Tương tự Binary Search nhưng **chỉ dùng cộng/trừ**, không dùng phép chia đôi `/ 2` (hợp hệ thống xưa hoặc truy cập mảng theo khối Fibonacci).\n  - *Cách làm:* Chọn số Fibonacci nhỏ nhất $F_k \\ge n$ (dãy `1, 1, 2, 3, 5, 8, 13...`), giữ `offset = -1` (mốc bên trái đã loại). Mỗi bước thử vị trí **`i = min(offset + F_{k-2}, n - 1)`**: nếu `a[i] < x` thì cắt phần trước (`offset = i`, hạ bậc Fibonacci 1 nấc); nếu `a[i] > x` thì cắt phần sau (hạ 2 nấc); nếu bằng thì trả về `i`.\n  - *Ví dụ `[10, 22, 35, 40, 45, 50, 80, 82, 85, 90, 100]` (`n = 11`, $F_k = 13 = 8 + 5$), tìm `85`:* `i = -1 + 5 = 4 (45 < 85)` $\\rightarrow$ `offset=4`, thử `i = 4 + 3 = 7 (82 < 85)` $\\rightarrow$ `offset=7`, thử `i = 7 + 2 = 9 (90 > 85)` $\\rightarrow$ thử `i = 7 + 1 = 8 (85 == 85)` ⇒ thấy ở chỉ số **`8`**!",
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
          simConfig: { mode: 'search', algo: 'jump', arr: '0,1,1,2,3,5,8,13,21,55,77,89,101,201,256,780', target: 55, block: 4, stepIdx: 0, title: 'Jump Search (m=4) tìm 55 trong mảng 16 số Fibonacci · CK211 Q8' },
          altSimConfigs: [
            { label: '🦘 Jump Search (CK211)', cfg: { mode: 'search', algo: 'jump', arr: '0,1,1,2,3,5,8,13,21,55,77,89,101,201,256,780', target: 55, block: 4, stepIdx: 0, title: 'Jump Search tìm 55 (6 so sánh)' } },
            { label: '✅ Binary chuẩn (lo<=hi)', cfg: { mode: 'search', algo: 'binary', arr: '1,5,8,11,19,22,31,35,40,45,48,49,50', target: 48, block: 4, stepIdx: 0, title: 'Binary Search chuẩn tìm 48' } },
            { label: '⚠️ Binary lỗi (lo<hi)', cfg: { mode: 'search', algo: 'binary-bug', arr: '1,5,8,11,19,22,31,35,40,45,48,49,50', target: 48, block: 4, stepIdx: 0, title: 'Binary Search lỗi (lo < hi) tìm 48 trong mảng 13 số · CK221 Q5' } }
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
            "Khi tra từ **\"Zebra\"** trong cuốn từ điển 1.000 trang, bạn không bao giờ mở trang 500 trước mà lật thẳng gần cuối sách. **Interpolation Search (Tìm kiếm nội suy)** biến trực giác đó thành thuật toán: nó đoán vị trí `pos` dựa trên độ gần của `x` so với hai đầu mút `a[lo]` và `a[hi]`.\n\n### 1. Dẫn xuất công thức từ tỉ lệ\nTừ **nội suy (Interpolation)** nghĩa là *ước lượng vị trí ở giữa dựa theo xu hướng đều*. Khi các phần tử phân bố **đều (Uniform)** (khoảng cách giữa hai số liên tiếp xấp xỉ nhau), tỉ lệ quãng đường theo **chỉ số** bằng tỉ lệ quãng đường theo **giá trị**:\n$$\\frac{\\text{pos} - \\text{lo}}{\\text{hi} - \\text{lo}} = \\frac{x - a[\\text{lo}]}{a[\\text{hi}] - a[\\text{lo}]}$$\nNói nôm na: nếu `x` nằm ở khoảng $25\\%$ từ `a[lo]` đến `a[hi]`, thì chỉ số của nó cũng quanh mức $25\\%$ từ `lo` đến `hi`. Nhân chéo rồi lấy phần nguyên dưới để ra chỉ số hợp lệ:\n$$\\text{pos} = \\text{lo} + \\left\\lfloor \\frac{(x - a[\\text{lo}]) \\cdot (\\text{hi} - \\text{lo})}{a[\\text{hi}] - a[\\text{lo}]} \\right\\rfloor$$\nSau đó so sánh giống Binary Search: nếu `a[pos] < x` thì `lo = pos + 1`, nếu `a[pos] > x` thì `hi = pos - 1`.\n\n**Điều kiện an toàn:** Vòng lặp phải viết `while (lo <= hi && x >= a[lo] && x <= a[hi])`, đồng thời xử lý riêng `if (a[lo] == a[hi]) return (a[lo] == x) ? lo : -1;`. Nếu không, `x` nằm ngoài biên sẽ tính ra `pos` vượt mảng, còn `a[lo] == a[hi]` sẽ gây lỗi chia cho `0`!\n\n### 2. Ví dụ tính tay từng bước (CK201 Q6)\nCho mảng 25 phần tử (`0..24`):\n`[1,5,7,8,16,30,33,35,41,49,51,52,59,61,65,68,69,71,72,75,76,83,85,89,97]`, tìm `x = 49`.\n\n1. **Lần 1:** `lo = 0` (`1`), `hi = 24` (`97`).\n   $$\\text{pos} = 0 + \\left\\lfloor \\frac{(49 - 1)\\cdot 24}{97 - 1} \\right\\rfloor = \\left\\lfloor \\frac{1152}{96} \\right\\rfloor = 12$$\n   Vì `a[12] = 59 > 49` nên thu hẹp `hi = 11` (`a[11] = 52`).\n2. **Lần 2:** `lo = 0` (`1`), `hi = 11` (`52`).\n   $$\\text{pos} = 0 + \\left\\lfloor \\frac{(49 - 1)\\cdot 11}{52 - 1} \\right\\rfloor = \\left\\lfloor \\frac{528}{51} \\right\\rfloor = 10$$\n   Vì `a[10] = 51 > 49` nên thu hẹp `hi = 9` (`a[9] = 49`).\n3. **Lần 3:** `lo = 0` (`1`), `hi = 9` (`49`).\n   $$\\text{pos} = 0 + \\left\\lfloor \\frac{(49 - 1)\\cdot 9}{49 - 1} \\right\\rfloor = 9$$\n   Gặp `a[9] = 49 == 49` ⇒ **tìm thấy tại chỉ số `9`!**\n\n> Lưu ý khi đếm tay: các số quanh giữa mảng đứng khá sát (`a[9]=49, a[10]=51, a[11]=52, a[12]=59`), nên đếm cẩn thận từ chỉ số `0` kẻo lệch mất một ô!\n\n### 3. Độ phức tạp & Bẫy thi CO2003\n- **Phân bố đều (trung bình):** **$O(\\log \\log n)$**. Với 1 tỷ phần tử ($10^9$), Binary Search mất $\\log_2(10^9) \\approx 30$ bước, còn Interpolation Search chỉ khoảng $\\log_2(\\log_2(10^9)) \\approx \\mathbf{5}$ bước!\n- **Xấu nhất — $O(n)$:** Nếu dữ liệu tăng vọt kiểu hàm mũ `1, 2, 4, 8, ..., 2^n`, mẫu số `a[hi] - a[lo]` quá lớn khiến công thức cứ đoán `pos` sát biên trái. Mỗi bước chỉ loại được 1 phần tử ⇒ chậm ngang Linear Search!\n- **Bẫy thi:** Quên làm tròn xuống $\\lfloor \\cdot \\rfloor$; quên kiểm tra `a[lo] == a[hi]`; hoặc tràn số `int` ở phép nhân `(x - a[lo]) * (hi - lo)` (hãy ép sang `long long` hoặc `double`).",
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
          simWatch: 'Chạy **Interpolation Search** tìm `target = 49` trong mảng 25 phần tử `[1, 5, 7, ..., 97]` (CK201 Q6): chỉ mất **3 lần dò** (`pos = 12 → a[12] = 59 > 49`, `pos = 10 → a[10] = 51 > 49`, rồi `pos = 9 → a[9] = 49` trúng phóc)!',
          simConfig: { mode: 'search', algo: 'interpolation', arr: '1,5,7,8,16,30,33,35,41,49,51,52,59,61,65,68,69,71,72,75,76,83,85,89,97', target: 49, block: 4, stepIdx: 0, title: 'Interpolation Search tìm 49 trong mảng 25 phần tử (1..97) · CK201 Q6' },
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
            "Nếu mỗi sinh viên có mã số nhỏ từ `0..999`, ta chỉ cần mảng 1.000 ô rồi cất khóa `k` đúng vào `T[k]` — tìm hay xóa đều tốn $O(1)$. Cách này gọi là **Direct-Address Table (Bảng địa chỉ trực tiếp)**. Nhưng nếu khóa là **MSSV 7 chữ số** (10 triệu khả năng) mà lớp chỉ có 100 bạn, cấp phát mảng 10 triệu ô là quá lãng phí!\n\n### 1. Bảng băm (Hash Table) & 3 hàm băm phổ biến\nTa tạo một mảng nhỏ cỡ $M$ (các ô gọi là **khe/slot**) và dùng một **Hash Function (Hàm băm)** $h(k)$ nén mọi khóa lớn về chỉ số $\\{0, 1, \\dots, M - 1\\}$:\n- **Phép chia (Division):** $h(k) = k \\bmod M$. Hay dùng nhất; nên chọn $M$ là **số nguyên tố** xa lũy thừa của 2 ($2^p$), vì nếu $M = 10$ hay $16$ thì $h(k)$ chỉ phụ thuộc vài chữ số/bit cuối nên dễ dồn cục.\n- **Tuyến tính:** $h(k) = (ak + b) \\bmod M$.\n- **Phép nhân (Multiplication):** $h(k) = \\lfloor M \\cdot (kA \\bmod 1) \\rfloor$, trong đó `mod 1` nghĩa là lấy riêng phần thập phân và $A \\approx \\frac{\\sqrt{5}-1}{2} \\approx 0.618033$. Ví dụ `CK202 DT Q4` (`k = 123456, M = 100`): $123456 \\times 0.618033 = 76299.882048$, giữ phần lẻ `0.882048`, rồi $\\lfloor 100 \\times 0.882048 \\rfloor = \\mathbf{88}$.\n\n### 2. Đụng độ (Collision) & Separate Chaining\nNhét tập khóa lớn vào bảng chỉ có $M$ ô thì theo nguyên lý Dirichlet chắc chắn xảy ra hai khóa $k_1 \\ne k_2$ mà $h(k_1) = h(k_2)$. Hiện tượng trùng khe này gọi là **Collision (Đụng độ)**.\n\n**Separate Chaining (Nối kết riêng biệt)** xử lý cực gọn: mỗi ô `T[i]` là con trỏ đầu của một **Linked List (Danh sách liên kết)**. Mọi khóa rơi cùng khe `i` được nối thành chuỗi ở ngay ô đó nên bảng không bao giờ bị \"đầy cứng\".\n\nTa đo độ đông đúc của bảng bằng **Load Factor (Hệ số tải)** $\\alpha = \\frac{n}{M}$ ($n$ là số khóa đang lưu). Với Separate Chaining, $\\alpha$ chính là **chiều dài trung bình** của mỗi danh sách và **$\\alpha$ hoàn toàn có thể lớn hơn `1`**.\n\n### 3. Ví dụ từng bước (CK211 Q11)\nCho `M = 10`, `h(k) = k mod 10`, lần lượt chèn `12, 18, 13, 2, 3, 23, 5, 15`:\n- `12 → T[2]: [12]` · `18 → T[8]: [18]` · `13 → T[3]: [13]`\n- `2 → T[2]: [12 → 2]` (đụng `12`)\n- `3 → T[3]: [13 → 3]` (đụng `13`)\n- `23 → T[3]: [13 → 3 → 23]` (đụng lần 2, nối thành chuỗi 3 nút)\n- `5 → T[5]: [5]` · `15 → T[5]: [5 → 15]` (đụng `5`)\n\nKhe `[3]` dài nhất (3 nút cùng đuôi `3`), khe `[8]` chỉ có 1 nút (`18`), 6 khe còn lại trống. Hệ số tải $\\alpha = \\frac{8}{10} = 0.8$. *(Nếu cài chèn đầu list, thứ tự trong `[3]` đảo thành `23 → 3 → 13` nhưng số nút vẫn là 3.)*\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Trung bình:** Tính `h(k)` mất $O(1)$ rồi duyệt danh sách dài trung bình $\\alpha$ nút ⇒ **Tìm / Chèn / Xóa tốn $O(1 + \\alpha)$**. Nếu giữ $\\alpha = O(1)$, mọi thao tác gần như $O(1)$!\n- **Xấu nhất:** Mọi khóa rơi hết vào đúng 1 khe (như `10, 20, 30, 40` với `M = 10`), bảng biến thành 1 Linked List ⇒ **$O(n)$**.\n- **Bẫy thi:** Nhầm $\\alpha$ với tỉ lệ ô có dữ liệu! Dù 10 khóa dồn chung vào 1 khe trên bảng `M = 10`, hệ số tải vẫn là **$\\alpha = 10/10 = 1.0$** chứ không phải `0.1`.\n\n### 5. Bổ sung đề cương HK261 (Buổi 10): 5 Kỹ thuật Thiết kế Hàm băm Phổ biến\nMột hàm băm $h(k)$ tốt cần: **(1) tính toán cực nhanh $O(1)$**, **(2) phân phối đều khóa ra toàn bảng**, và **(3) tận dụng mọi chữ số/bit của khóa**. 5 cách chuẩn trong đề cương:\n\n1. **Modulo Division:** $h(k) = k \\bmod M$. **Mẹo:** chọn $M$ là **số nguyên tố** (tránh lũy thừa của 2 hoặc 10 vì chỉ nhìn vài bit/chữ số cuối!).\n2. **Multiplication Method (Knuth):** $h(k) = \\lfloor M \\cdot (kA \\bmod 1) \\rfloor$ với $A = (\\sqrt{5} - 1)/2 \\approx 0.6180339887$ (ít nhạy cảm với lựa chọn $M$).\n3. **Mid-Square (Bình phương giữa):** Tính $k^2$ rồi trích **các chữ số ở giữa**! *Ví dụ:* $M = 100$, $k = 56 \\implies k^2 = 3\\mathbf{13}6 \\implies h(56) = \\mathbf{13}$.\n4. **Folding (Phương pháp Gấp):** Chia khóa thành nhiều đoạn bằng nhau rồi cộng lại `% M`:\n   - *Shift Folding (giữ nguyên chiều):* `123456` → `12 | 34 | 56` → `(12 + 34 + 56) % 100 = 102 % 100 =` **`2`**.\n   - *Boundary Folding (đảo ngược đoạn xen kẽ):* `12 | 43 | 56` → `(12 + 43 + 56) % 100 = 111 % 100 =` **`11`**.\n5. **Radix Transformation / Digit Extraction / Rotation:**\n   - *Radix Transformation (Đổi cơ số):* đọc chuỗi chữ số khóa như đang ở một cơ số khác rồi `% M` (ví dụ `k = 123` hiểu theo cơ số `11` thành $1\\cdot 11^2 + 2\\cdot 11 + 3 = 146$, rồi `146 % M`).\n   - *Digit Extraction (Trích chữ số):* chọn cố định các cột chữ số phân bố đều nhất (VD: 4 chữ số cuối của MSSV).\n   - *Rotation (Xoay chữ số):* xoay vòng các chữ số sang trái/phải trước khi `% M` (VD: `rot(1026, 2) = 2610`, rồi `2610 % 107 = 42`).",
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
          simConfig: { mode: 'hash', size: 10, hashFn: 'mod', method: 'chaining', keys: '12,18,13,2,3,23,5,15', stepIdx: 0, title: 'Separate Chaining M=10, chèn [12, 18, 13, 2, 3, 23, 5, 15] · CK211 Q11' },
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
            "Thay vì nuôi thêm Linked List ở ngoài mảng như Separate Chaining, **Open Addressing (Địa chỉ mở)** cất **mọi khóa ngay trong mảng `T[0..M-1]`** (nên bắt buộc $\\alpha \\le 1$, và nên giữ $\\alpha < 0.7$). Khi khe gốc `h(k)` đã có chủ, ta đi dò các ô kế tiếp theo dãy thử $h_p(k, i)$ với $i = 0, 1, 2, \\dots$\n\n### 1. Linear Probing & Primary Clustering\nDãy thử đi từng ô liền kề (chạm cuối mảng thì vòng về `0`):\n$$h_p(k, i) = (h(k) + i) \\bmod M$$\nNhược điểm là **Primary Clustering (Gom cụm chính cấp, GCCC)**: giống hàng xe đậu nối đuôi nhau, hễ một cụm ô đã chiếm dài ra thì mọi khóa băm trúng *bất kỳ chỗ nào* trong cụm cũng phải chạy tới cuối cụm để nối thêm — cụm phình ngày càng nhanh!\n\n### 2. Xóa với bia mộ Tombstone (`DEL`)\nXét `CK231 Q14` (`M = 11`, Linear Probing): chèn `10, 21, 32, 43, 5` sẽ xếp `10` ở `T[10]`, `21` ở `T[0]`, `32` ở `T[1]`, `43` ở `T[2]`, `5` ở `T[5]`. Nếu ta xóa `21` rồi đặt `T[0]` về **`EMPTY`**, phép tìm `32` (`h(32)=10 → T[10]=10 → T[0]=EMPTY`) sẽ **dừng sớm** và báo \"không thấy\" dù `32` vẫn nằm ở `T[1]`!\n\nVì thế mỗi ô phải có **3 trạng thái**:\n- **`OCCUPIED`:** Đang giữ khóa hợp lệ.\n- **`EMPTY`:** Chưa từng có khóa (chỉ dừng tìm kiếm khi gặp `EMPTY`).\n- **`DEL` (Tombstone — \"bia mộ\"):** Từng có khóa nhưng đã xóa. **Tìm kiếm** bước xuyên qua `DEL` để dò tiếp; **Chèn mới** được ghi đè vào ô `DEL` đầu tiên *(nhớ kiểm tra tiếp đến `EMPTY` nếu cần tránh chèn khóa trùng!)*.\n\n### 3. Quadratic Probing & Secondary Clustering\nĐể tách các ô đụng độ khỏi xếp sát cạnh nhau, ta giãn bước nhảy theo bình phương $i^2$:\n$$h_p(k, i) = (h(k) + c_1 i + c_2 i^2) \\bmod M$$\nCách này **triệt tiêu Primary Clustering (GCCC)**, nhưng còn **Secondary Clustering (Gom cụm thứ cấp, GCTC)**: hai khóa khác nhau có **cùng giá trị băm gốc $h(k_1) = h(k_2)$** vẫn đi theo **đúng 1 chuỗi bước nhảy y hệt nhau**!\n\n### 4. Ví dụ từng bước (CK201 Q11)\nCho `M = 11`, `h(k) = k mod 11`, $h_p(k, i) = (h(k) + i + 3i^2) \\bmod 11$. Chèn `10, 22, 31, 4, 15, 28, 17, 88, 59`:\n- `10 → T[10]` · `22 → T[0]` · `31 → T[9]` · `4 → T[4]` · `28 → T[6]` (đều trống).\n- `15` (`h=4`, đụng `4`): `i=1 → (4+1+3)%11 = 8` → **`T[8]`**.\n- `17` (`h=6`, đụng `28`): `i=1 → 10` (đụng) → `i=2 → 9` (đụng) → `i=3 → (6+3+27)%11 = 3` → **`T[3]`**.\n- `88` (`h=0`, đụng `22`): dò `0 → 4 → 3 → 8 → 8 → 3 → 4 → 0` (giẫm lặp!) tới `i=8 → (0+8+192)%11 = 2` → **`T[2]`**.\n- `59` (`h=4`, đụng `4`): `i=1 → 8` (đụng `15`) → `i=2 → (4+2+12)%11 = 7` → **`T[7]`**.\n\nCả ba khóa `4, 15, 59` cùng có `h(k) = 4` nên đều đi đúng quỹ đạo **`4 → 8 → 7`** — chính là Secondary Clustering! Chưa kể `88` lặp lại các ô đã thăm dù bảng còn trống `1, 5`.\n\n### 5. Độ phức tạp & Bẫy thi CO2003\n| Cách dò | Primary (GCCC) | Secondary (GCTC) | Tìm thành công trung bình |\n| :--- | :---: | :---: | :---: |\n| Linear Probing | Có | Có | $O\\!\\left(\\frac{1}{1-\\alpha}\\right)$ (tăng vọt khi $\\alpha \\to 1$) |\n| Quadratic Probing | Không | **Có** | Nhanh hơn Linear khi $\\alpha$ cao |\n\nTrường hợp xấu nhất cả hai là $O(n)$. **Bẫy thi:** Quên trạng thái `DEL` khi xóa, hoặc nhầm giữa GCCC (dính thành khối liền kề) và GCTC (cùng `h(k)` thì đi chung 1 chuỗi nhảy).",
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
          simWatch: 'Chạy từng bước **Quadratic Probing `M = 11`, `p(k,i) = (k mod 11 + i + 3i²) mod 11`** trên dãy `[10, 22, 31, 4, 15, 28, 17, 88, 59]` (CK201 Q11) để chứng kiến Secondary Clustering xảy ra tại `4, 6, 10, 9`, rồi bấm nút **Linear + Xóa Tombstone** để thấy ô `DEL`!',
          simConfig: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 1, c2: 3, b0: 0, keys: '10,22,31,4,15,28,17,88,59', stepIdx: 0, title: 'Quadratic Probing M=11, c1=1, c2=3: [10, 22, 31, 4, 15, 28, 17, 88, 59] · CK201 Q11' },
          altSimConfigs: [
            { label: '⚡ Quadratic GCTC (CK201)', cfg: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 1, c2: 3, b0: 0, keys: '10,22,31,4,15,28,17,88,59', stepIdx: 0, title: 'Quadratic Probing — Secondary Clustering' } },
            { label: '🪦 Linear + Tombstone DEL', cfg: { mode: 'hash', size: 11, hashFn: 'mod', method: 'linear', c1: 1, keys: '10,21,32,43,5', delKeys: '21', stepIdx: 0, title: 'Linear Probing & Xóa Tombstone DEL' } },
            { label: '🎯 Custom h(k)+2i+1 (CK221)', cfg: { mode: 'hash', size: 11, hashFn: 'mod', method: 'quadratic', c1: 2, c2: 0, b0: 1, keys: '5,7,12,25,36,58', stepIdx: 0, title: 'Probing M=11, p=(h+2i+1)%11: [5, 7, 12, 25, 36, 58] · CK221 Q2' } }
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
            "Quadratic Probing đã diệt được Primary Clustering nhưng vẫn để hai khóa cùng `h(k)` bám đuôi nhau trên đúng 1 quỹ đạo nhảy. Làm sao để hai khóa tuy xuất phát cùng một khe nhưng lập tức tách ra hai ngã rẽ khác hẳn? Ta dùng **Double Hashing (Băm kép)**!\n\n### 1. Ý tưởng & Công thức\nTa phối hợp **hai hàm băm độc lập**: $h_1(k)$ chọn **vị trí xuất phát**, còn $h_2(k)$ quyết định **bước nhảy riêng** của khóa $k$:\n$$h_p(k, i) = \\big(h_1(k) + i \\cdot h_2(k)\\big) \\bmod M$$\nTưởng tượng hai người cùng xuất phát ở nhà số `0` nhưng người thứ nhất bước mỗi lần `3` căn, người thứ hai bước mỗi lần `5` căn — họ tách xa nhau ngay! Nhờ đó Double Hashing loại bỏ được **cả Primary lẫn Secondary Clustering**.\n\n### 2. Hai quy tắc bất di bất dịch cho $h_2(k)$\n1. **$h_2(k) \\ne 0$ với mọi khóa $k$!** Nếu $h_2(k) = 0$, biểu thức luôn bằng $h_1(k)$ dù `i` tăng mãi — rơi vào vòng lặp vô hạn tại đúng 1 ô! Vì vậy người ta hay chọn:\n   $$h_2(k) = 1 + (k \\bmod R) \\quad \\text{hoặc} \\quad h_2(k) = R - (k \\bmod R)$$\n   với $R$ là số nguyên tố nhỏ hơn $M$ (đảm bảo $1 \\le h_2(k) \\le R$).\n2. **$\\gcd(h_2(k), M) = 1$ (Coprime — nguyên tố cùng nhau)**, nghĩa là $h_2(k)$ và $M$ không có ước chung nào lớn hơn `1`. Ví dụ trên bàn tròn `M = 6` ghế, nếu bước nhảy là `2`, bạn chỉ đi vòng `0 → 2 → 4 → 0` và bỏ sót vĩnh viễn ghế `1, 3, 5`! Chọn **$M$ là số nguyên tố** và $1 \\le h_2 < M$ sẽ đảm bảo chuỗi dò quét đủ toàn bộ $M$ khe không sót ô nào.\n\n### 3. Ví dụ từng bước (CK211 Q10)\nCho `M = 19`, `h1(k) = k mod 19`, `h2(k) = 1 + (k mod 17)`. Chèn `78, 56, 25, 19, 38, 57, 76, 34, 53, 72`:\n- `78 → T[2]` · `56 → T[18]` · `25 → T[6]` (đều trống).\n- `19` (`h1 = 0, h2 = 3`) → **`T[0]`**.\n- `38` (`h1 = 0, h2 = 5`) → đụng `19` tại `0` → `i=1`: $(0 + 5)\\bmod 19 = 5$ → **`T[5]`**.\n- `57` (`h1 = 0, h2 = 7`) → đụng `19` tại `0` → `i=1`: $(0 + 7)\\bmod 19 = 7$ → **`T[7]`**.\n- `76` (`h1 = 0, h2 = 9`) → đụng `19` tại `0` → `i=1`: $(0 + 9)\\bmod 19 = 9$ → **`T[9]`**.\n- `34` (`h1 = 15, h2 = 1`) → **`T[15]`**.\n- `53` (`h1 = 15, h2 = 3`) → đụng `34` → dò `18` (`56`) → `2` (`78`) → `5` (`38`) → **`T[8]`**.\n- `72` (`h1 = 15, h2 = 5`) → đụng `34` → `i=1`: $(15 + 5)\\bmod 19 = 1$ → **`T[1]`**.\n\nBốn khóa `19, 38, 57, 76` cùng `h1 = 0` nhưng có sải chân `3, 5, 7, 9`, tản đều sang `0, 5, 7, 9`!\n\n### 4. Độ phức tạp, Bẫy thi & Điểm giới hạn của Bảng băm\n- Khi $\\alpha$ vừa phải (dưới `0.7`), Double Hashing đạt **$O(1)$ trung bình** (số lần dò xấp xỉ $\\frac{1}{\\alpha}\\ln\\frac{1}{1-\\alpha}$ khi tìm thấy, $\\frac{1}{1-\\alpha}$ khi trượt); xấu nhất vẫn $O(n)$, và xóa vẫn cần `DEL`.\n- **Bẫy CO2003:** Thiết kế `h2(k) = k mod R` (quên `+1` khiến khóa bội số `R` bị lặp vô hạn) hoặc chọn `M` hợp số có ước chung với `h2(k)`.\n- **Giới hạn lớn nhất:** Vì hàm băm cố tình xáo trộn khóa, nó **phá hủy hoàn toàn thứ tự**! Bảng băm **không thể** tìm nhanh min/max, không thể in tăng dần, và không thể làm **Range Query** (lấy mọi khóa trong `[100, 500]`). Muốn vừa tìm nhanh vừa giữ thứ tự, ta bước sang **BST** ở Bài 5!",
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
          simConfig: { mode: 'hash', size: 19, hashFn: 'mod', method: 'double', r2: 17, h2Type: '1_plus_mod', keys: '78,56,25,19,38,57,76,34,53,72', stepIdx: 0, title: 'Double Hashing M=19, h2=1+(k%17): [78, 56, 25, 19, 38, 57, 76, 34, 53, 72] · CK211 Q10' },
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
            "Mảng và Linked List đều là cấu trúc 1 chiều. Nhưng dữ liệu thực tế như cây thư mục máy tính hay sơ đồ tổ chức công ty lại mang hình dáng phân cấp — đó là lý do ta cần **Tree (Cây)**: một đồ thị liên thông không có chu trình (đi từ đỉnh xuống mỗi nút có đúng 1 đường duy nhất). Trong đó, **Binary Tree (Cây nhị phân)** có một đỉnh cao nhất gọi là **Root (Gốc)** và mỗi nút có tối đa **2 con** (`left`, `right`).\n\n### 1. Giải phẫu & Bản chất đệ quy\n- **Cha / Con / Anh em:** Nếu `A` nối trực tiếp xuống `B` và `C`, `A` là cha, `B, C` là con và anh em ruột.\n- **Bậc của nút (`in-degree`, `out-degree`, `degree`):** *Bậc vào (`in-degree`)* là số cạnh đi vào nút (**gốc có `in-degree = 0`**, mọi nút khác có `in-degree = 1`!); *bậc ra (`out-degree`)* là số con trực tiếp (tối đa `2` ở cây nhị phân).\n- **Leaf (Nút lá):** Nút không có con nào (`left == nullptr && right == nullptr`). Các nút còn lại có ít nhất 1 con gọi là **Internal Node (Nút trong)**.\n- **Subtree (Cây con):** Lấy bất kỳ nút `u` nào cùng toàn bộ con cháu bên dưới nó, ta lại thu được một cây nhị phân nhỏ hơn! Nhờ bản chất đệ quy này, hàm xử lý cây thường cực ngắn gọn.\n\n### 2. Quy ước chuẩn trong đề thi HCMUT CO2003\nMột số giáo trình đếm chiều cao từ `0`, nhưng **CO2003 HCMUT dùng chiều cao 1-based** (đếm theo số nút trên đường dài nhất từ gốc tới lá):\n- **Level (Mức) & Depth (Độ sâu):** Gốc ở **`level 0`** (`depth = 0`), con của gốc ở `level 1`, cháu ở `level 2`...\n- **Height (Chiều cao 1-based):** Cây rỗng có $H = 0$; cây chỉ có **1 nút gốc** có **$H = 1$**!\n\nVới chiều cao $H$ (1-based), tổng số nút $N$ luôn nằm gọn trong đoạn:\n$$H \\le N \\le 2^H - 1$$\nCây đạt cực tiểu $N = H$ khi xiên thẳng thành 1 sợi dây, và đạt cực đại $N = 2^H - 1$ khi mọi tầng đều kín chỗ.\n\n### 3. Phân biệt 3 dạng cây hay ra thi\n| Dạng cây | Đặc điểm nhận diện |\n| :--- | :--- |\n| **Full (Strict) Binary Tree** | Mọi nút có **đúng 0 hoặc 2 con** (không có nút 1 con) |\n| **Complete Binary Tree** | Đầy mọi tầng trên; tầng cuối điền **kín từ trái sang phải** (nền tảng của **Heap**!) |\n| **Perfect Binary Tree** | Đầy kín mọi tầng, mọi lá nằm cùng tầng sâu nhất ($N = 2^H - 1$) |\n\n### 4. Ví dụ giải phẫu bằng ký pháp ngoặc\nĐề HCMUT thường nén cây theo dạng `Cha(Trái, Phải)` (`N` là rỗng). Xét cây:\n`67(51(47(44, N), 56(N, 63)), 71(69, 82(73, 86)))`\n\n- **`L0` (`depth 0`):** `67` (tổng = `67`).\n- **`L1` (`depth 1`):** `51, 71` (tổng = `122`).\n- **`L2` (`depth 2`):** `47, 56, 69, 82` (tổng = `254`).\n- **`L3` (`depth 3`):** `44, 63, 73, 86` (tổng = `266`).\n\nCây có **`N = 11` nút**, chiều cao **`H = 4`** (1-based). Hãy tinh mắt đếm lá: ngoài 4 lá ở đáy (`44, 63, 73, 86`), nút **`69` ở `L2`** không có con nào nên cũng là lá ⇒ có **`5` lá** và **`6` nút trong**! Cây này không Full (`47, 56` chỉ 1 con) và không Complete (chỗ dưới `69` bị trống).\n\n### 5. Độ phức tạp & Bẫy thi CO2003\n- `height(root)` và `countNodes(root)` ghé mỗi nút 1 lần ⇒ **$O(n)$** thời gian, $O(h)$ ngăn xếp đệ quy.\n- **Bẫy thi:** Đếm chiều cao nhầm sang 0-based (lệch mất 1 đơn vị!); nhầm Complete với Perfect; hoặc bỏ sót nút lá nằm lơ lửng ở tầng trên (như `69`).",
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
            "Trên mảng, ta chỉ cần đi từ đầu đến cuối. Còn trên cây, tại mỗi nút có tới hai ngã rẽ nên người ta thiết kế **4 phép duyệt cây (Tree Traversal)**. Đừng học thuộc vẹt mấy chữ cái — hãy nhớ **mục đích thực tế** của từng phép!\n\n### 1. Bốn phép duyệt & Ứng dụng thật\nVới `N` = thăm nút hiện tại (Node), `L` = cây con trái (Left), `R` = cây con phải (Right):\n1. **PreOrder (`N → L → R` — Cha trước):** Thích hợp để **nhân bản (clone) cây**, xuất mục lục sách, hoặc ghi cây ra tệp để sau này dựng lại nguyên vẹn.\n2. **InOrder (`L → N → R` — Cha giữa):** Trên **BST**, InOrder luôn in ra dãy khóa **tăng dần chặt** — dùng để kiểm tra BST hoặc tìm phần tử nhỏ thứ $k$.\n3. **PostOrder (`L → R → N` — Cha sau cùng):** **Bắt buộc** dùng khi **hủy cây `~BinaryTree()`** (phải `delete` hai con xong mới được `delete` cha!) hoặc tính giá trị cây biểu thức.\n4. **Level-Order (`BFS` — Theo tầng):** Duyệt ngang `L0 → L1 → L2...`, dùng tính tổng từng tầng hoặc tìm nút lá nông nhất.\n\n### 2. Cơ chế thật sự bên dưới: Queue (FIFO) vs Call Stack (LIFO)\n- **BFS dùng Queue (Hàng đợi — Vào trước ra trước):** Đẩy gốc vào Queue. Mỗi bước rút nút đầu `FRONT` ra in, rồi đẩy `left` và `right` vào cuối `REAR`. Chính quy tắc *vào trước – ra trước* ép toàn bộ tầng $L_d$ ra hết trước khi tầng $L_{d+1}$ được lấy!\n- **3 phép DFS (`NLR, LNR, LRN`) dùng Call Stack (Ngăn xếp — Vào sau ra trước):** Khi `inorder(50)` gọi `inorder(30)`, CPU **đóng băng** khung `inorder(50)` trên Call Stack để chờ nhánh trái xong rồi quay lại in `50`. Thực chất cả 3 phép DFS đều đi qua **đúng cùng 1 hành trình quanh cây** — chỉ khác vị trí đặt lệnh `cout` (đầu hàm / giữa hai lời gọi / cuối hàm)!\n\n### 3. Ví dụ từng bước trên cùng một BST\nXét cây BST `50(30(20, 40), 70(60, 80))` ($H = 3$):\n- **PreOrder (`NLR`):** In `50` → trái `30` (in `30`, `20`, `40`) → phải `70` (in `70`, `60`, `80`) ⇒ **`50, 30, 20, 40, 70, 60, 80`**.\n- **InOrder (`LNR`):** Chờ trái `50`, chờ trái `30`, in **`20`** → quay lui in **`30`** → in **`40`** → quay lui gốc in **`50`** → sang phải `70` chờ trái, in **`60`** → quay lui in **`70`** → in **`80`** ⇒ **`20, 30, 40, 50, 60, 70, 80`** *(tăng dần!)*.\n- **PostOrder (`LRN`):** Xong `20, 40` mới in `30`; xong `60, 80` mới in `70`; cuối cùng in `50` ⇒ **`20, 40, 30, 60, 80, 70, 50`**.\n- **Level-Order (`BFS`):**\n  1. Queue `[50]` → rút **`50`**, đẩy `30, 70`.\n  2. Queue `[30, 70]` → rút **`30`**, đẩy `20, 40`.\n  3. Queue `[70, 20, 40]` → rút **`70`**, đẩy `60, 80`.\n  4. Rút lần lượt **`20, 40, 60, 80`** ⇒ **`50, 30, 70, 20, 40, 60, 80`**.\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Thời gian:** Cả 4 phép đều ghé mỗi nút 1 lần ⇒ **$O(n)$**.\n- **Bộ nhớ phụ:** 3 phép DFS tốn **$O(h)$** theo chiều sâu Call Stack; BFS tốn **$O(w)$** với $w$ là tầng rộng nhất (tầng đáy cây đầy có $n/2$ nút ⇒ $O(n)$).\n- **Bẫy kinh điển:** Viết `delete u;` trước khi gọi đệ quy xóa `u->left` (dùng PreOrder để hủy cây) gây lỗi **Use-After-Free** sập chương trình! Luôn hủy cây bằng **PostOrder**.\n\n### 5. Bổ sung đề cương HK261 (Buổi 5): Cây Biểu thức (Expression Tree)\nMột ứng dụng kinh điển kết hợp cả **Stack** lẫn **3 phép duyệt DFS** là **Expression Tree** — cây nhị phân lưu biểu thức số học:\n\n- **Quy tắc cấu tạo:** **Nút lá** luôn là **toán hạng** (số/biến `3, 4, a, b`); **nút trong** luôn là **toán tử** (`+, -, *, /`). Nếu mọi toán tử đều là **2 ngôi**, cây là *Full Binary Tree* nên luôn thỏa **`số toán hạng = số toán tử + 1`**.\n- **Cách dựng từ biểu thức Hậu tố (Postfix) bằng 1 Stack:** Duyệt từ trái sang phải; gặp toán hạng thì tạo nút lá đẩy vào Stack; gặp toán tử `op` thì **pop `right` TRƯỚC, pop `left` SAU** (cực dễ đảo nhầm với `-` và `/`!), nối thành cây con `op(left, right)` rồi đẩy lại vào Stack.\n  - *Ví dụ `3 4 + 5 2 - *`:* đẩy `3`, `4` $\\rightarrow$ gặp `+`: pop `4 (R)`, `3 (L)`, tạo `+(3,4)` đẩy lại $\\rightarrow$ đẩy `5`, `2` $\\rightarrow$ gặp `-`: pop `2 (R)`, `5 (L)`, tạo `-(5,2)` đẩy lại $\\rightarrow$ gặp `*`: pop `-(5,2) (R)`, `+(3,4) (L)`, tạo **`*(+(3,4), -(5,2))`**!\n- **Đọc 3 dạng biểu thức ngay từ cùng 1 cây** *(ví dụ cây `((3 + 4) * (5 - 2))`)*:\n  - **`NLR` (PreOrder) → Prefix:** `* + 3 4 - 5 2`\n  - **`LNR` (InOrder, thêm ngoặc mỗi nút trong) → Infix:** `((3 + 4) * (5 - 2))`\n  - **`LRN` (PostOrder) → Postfix:** `3 4 + 5 2 - *` *(và tính giá trị cây cũng chạy theo PostOrder: `7 * 3 = 21`!)*",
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
          simConfig: { mode: 'tree-traversal', algo: 'bfs', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'BFS & FIFO Queue trên BST [50, 30, 70, 20, 40, 60, 80]' },
          altSimConfigs: [
            { label: '🌊 BFS + Queue từng bước', cfg: { mode: 'tree-traversal', algo: 'bfs', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'BFS Level-Order + Live FIFO Queue' } },
            { label: '📚 Đệ quy NLR + Call Stack', cfg: { mode: 'tree-traversal', algo: 'nlr', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'PreOrder (NLR) + Live Call Stack' } },
            { label: '📚 Đệ quy LNR + Call Stack', cfg: { mode: 'tree-traversal', algo: 'lnr', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'InOrder (LNR) + Live Call Stack (Tăng dần!)' } },
            { label: '📚 Đệ quy LRN + Call Stack', cfg: { mode: 'tree-traversal', algo: 'lrn', tree: '50,30,70,20,40,60,80', stepIdx: 0, title: 'PostOrder (LRN) + Live Call Stack (Xóa cây!)' } },
            { label: '📝 CK221 Q25 (LNR)', cfg: { mode: 'tree-traversal', algo: 'lnr', tree: '3,7,12,5,10,2,8,9', stepIdx: 0, title: 'Duyệt InOrder (LNR) trên BST [3, 7, 12, 5, 10, 2, 8, 9] · CK221 Q25' } }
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
            "Đề thi CO2003 rất thích bài toán ngược: *\"Cho hai dãy duyệt, hãy khôi phục đúng cây ban đầu!\"* Cách giải cực kỳ dễ nhớ nếu bạn phân đúng **2 vai trò**:\n- **`PreOrder` / `PostOrder`** chịu trách nhiệm **chỉ mặt đâu là gốc**.\n- **`InOrder`** chịu trách nhiệm **chẻ đôi nhánh trái và nhánh phải**.\n\n### 1. Cây nhị phân bất kỳ (các khóa phân biệt nhau)\n- **`PreOrder + InOrder`:** Phần tử **ĐẦU** của PreOrder là gốc `r`. Tìm `r` trong InOrder: nửa bên trái `r` là cây con trái, nửa bên phải là cây con phải, rồi đệ quy **dựng `left` TRƯỚC `right`**.\n- **`InOrder + PostOrder`:** Phần tử **CUỐI** của PostOrder là gốc `r`. Vẫn dùng InOrder chẻ trái/phải, nhưng khi đọc lùi `postIdx--` từ cuối về đầu (`N ← R ← L`), **bắt buộc dựng `right` TRƯỚC `left`**!\n- **Vì sao `PreOrder + PostOrder` KHÔNG đủ?** Xét gốc `A` có đúng 1 con `B`: dù `B` là con trái hay con phải, cả hai cây đều cho cùng `Pre = A, B` và cùng `Post = B, A` — không có InOrder làm trọng tài nên không thể phân biệt!\n\n### 2. Đặc quyền của BST: Chỉ cần 1 dãy!\nTrên **BST**, ta luôn tự suy ra được InOrder (chính là dãy khóa sắp tăng dần!). Vì vậy chỉ cần **một mình PreOrder** hoặc **một mình PostOrder** là dựng lại được duy nhất 1 BST.\n\n### 3. Ba ví dụ cắt từng bước khớp đề thi\n1. **`Pre + In` (CK221 Q18/20):** `Pre = [A,B,C,D,E,K,F,G]`, `In = [B,C,A,D,K,E,F,G]`.\n   - Gốc đầu `Pre` là **`A`**. Cắt `In` tại `A`: trái `[B,C]`, phải `[D,K,E,F,G]`.\n   - Nhánh trái (`Pre=[B,C], In=[B,C]`): gốc **`B`**, trái rỗng, con phải **`C`**.\n   - Nhánh phải (`Pre=[D,E,K,F,G], In=[D,K,E,F,G]`): gốc **`D`**, trái rỗng, phải `[K,E,F,G]`.\n   - Với `[E,K,F,G]` / `[K,E,F,G]`: gốc **`E`**, trái **`K`**, phải `[F,G]`.\n   - Với `[F,G]` / `[F,G]`: gốc **`F`**, con phải **`G`**.\n   - Đọc ra ngay `PostOrder = C, B, K, G, F, E, D, A`.\n\n2. **`In + Post` (CK231 Q46):** `In = [D,B,E,A,F,C,G]`, `Post = [D,E,B,F,G,C,A]`.\n   - Cuối `Post` là gốc **`A`**, chẻ `In` thành trái `[D,B,E]` và phải `[F,C,G]`.\n   - Lùi `Post` dựng **phải trước**: **`C`** (chẻ `F | G`), rồi con phải **`G`**, con trái **`F`**.\n   - Tiếp tục dựng **trái**: **`B`** (chẻ `D | E`), rồi con phải **`E`**, con trái **`D`** ⇒ **`A(B(D,E), C(F,G))`**.\n\n3. **Chỉ từ `PostOrder` của BST (CK231 Q52):** `Post = [2, 5, 4, 9, 12, 10, 7]`.\n   - Gốc cuối là **`7`**. Nhỏ hơn `7` là `[2,5,4]` (cuối **`4`** làm con trái; chia tiếp **`2`** trái, **`5`** phải). Lớn hơn `7` là `[9,12,10]` (cuối **`10`** làm con phải; chia **`9`** trái, **`12`** phải).\n   - Cây thu được: **`7(4(2,5), 10(9,12))`**.\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- Tra vị trí `root` trong `InOrder` bằng vòng lặp tuyến tính tốn **$O(n^2)$** (khi cây xiên). Lập sẵn bảng băm (`unordered_map`) lưu `giá trị → chỉ số` giúp mỗi bước chỉ tốn $O(1)$, đưa tổng chi phí về **$O(n)$** (bộ nhớ $O(n)$).\n- **Bẫy thi:** Quên dựng `right` trước `left` khi làm `In + Post`, hoặc áp dụng cách dựng này khi cây có khóa trùng lặp (sẽ mất tính duy nhất).",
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
          simConfig: { mode: 'tree-reconstruct', rtype: 'pre-in', seq1: 'A,B,C,D,E,K,F,G', seq2: 'B,C,A,D,K,E,F,G', title: 'Dựng cây từ Pre=[A,B,C,D,E,K,F,G] & In=[B,C,A,D,K,E,F,G] · CK221 Q18/20' },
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
            "Bảng băm tìm cực nhanh nhưng làm mất sạch thứ tự tăng dần. **Binary Search Tree (BST — Cây Tìm kiếm Nhị phân)** khắc phục bằng cách đặt một quy luật xuyên suốt cây: ở mọi ngã rẽ, bạn biết ngay phải đi trái hay phải mà không bao giờ cần quay lui!\n\n### 1. Bất biến toàn cục & Bẫy định nghĩa cục bộ\nĐịnh nghĩa chính xác của BST mang tính **toàn cục**:\n> Tại **mọi nút `u`**, **TOÀN BỘ** khóa trong cây con trái đều **$< u.\\text{key}$**, và **TOÀN BỘ** khóa trong cây con phải đều **$> u.\\text{key}$** *(hoặc $\\ge$ nếu đề cho phép trùng khóa bên phải)*.\n\n**Cảnh báo bẫy kinh điển:** Rất nhiều bạn chỉ kiểm tra cục bộ `u->left->key < u->key < u->right->key` — cách này **SAI**! Xem phản ví dụ **`10(5(2, 12), 15)`**: tại `10` thì `5 < 10 < 15`, tại `5` thì `2 < 5 < 12`, nhưng **`12`** nằm trong nhánh trái của `10` mà lại `> 10` nên **KHÔNG phải BST**!\n\nCách kiểm tra đúng (`isValidBST`) là truyền khoảng hợp lệ `(minV, maxV)` xuống đệ quy: đi sang trái thì thắt cận trên thành `u->key`, đi sang phải thì thắt cận dưới thành `u->key` (hoặc kiểm tra `InOrder` tăng dần chặt).\n\n### 2. Sức mạnh cắt tỉa (Pruning)\n**Pruning (Cắt tỉa)** nghĩa là mỗi lần so sánh ta loại bỏ nguyên một nửa cây con:\n- **Tìm kiếm & Chèn:** So với `u->key`, nhỏ hơn rẽ trái, lớn hơn rẽ phải. Khi chèn, chạm `nullptr` là gắn nút mới ngay tại đó.\n- **Tổ tiên chung thấp nhất `LCA(a, b)` (*Lowest Common Ancestor*, CK231 Q38):** Là **nút tổ tiên chung nằm sâu nhất** (gần cả `a` và `b` nhất; lưu ý một nút có thể là tổ tiên của chính nó). Đi từ gốc `u`: nếu cả `a, b < u->key` thì rẽ trái; cả `a, b > u->key` thì rẽ phải; ngược lại (hai khóa rẽ đôi hoặc một khóa trùng `u`) thì **`u` chính là LCA!**\n- **Range Query `[lo, hi]` (Truy vấn theo khoảng — liệt kê mọi khóa `x` thỏa `lo <= x <= hi`):** Chỉ bước sang nhánh trái khi `u->key > lo`, chỉ bước sang nhánh phải khi `u->key < hi` — không bao giờ lạc vào vùng ngoài đoạn!\n\n### 3. Ví dụ từng bước trên BST `50(30(20, 40), 70(60, 80))`\n- **Tìm `40`:** `50` (`40 < 50`, cắt bỏ `{70,60,80}`, sang trái `30`) → `30` (`40 > 30`, bỏ `{20}`, sang phải `40`) → khớp **`40`** (3 phép so sánh!).\n- **Tìm `45` (không thấy):** `50 → trái 30 → phải 40 → phải nullptr` ⇒ dừng và kết luận không có `45`.\n- **LCA:** `LCA(20, 40)`: ở `50` cả hai `< 50` nên đi `30`; tại `30`, `20 < 30 < 40` ⇒ **`30`**. Còn `LCA(40, 60)` rẽ ngay tại gốc ⇒ **`50`**.\n- **Range Query `[35, 65]`:** Ở `50` (lấy `50`), rẽ trái `30` (bỏ `20` vì `30 < 35`, lấy `40`), rẽ phải `70` (bỏ `80` vì `70 > 65`, lấy `60`) ⇒ **`{40, 50, 60}`**.\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- `isValidBST`: **$O(n)$**. `search`, `insert`, `lcaBST`: **$O(h)$** (riêng `lcaBST` dùng vòng `while` tốn $O(1)$ bộ nhớ). `rangeQuery`: **$O(h + k)$** ($k$ là số phần tử trong đoạn).\n- **Bẫy thi:** Chỉ so sánh với 2 con trực tiếp khi kiểm tra BST; và quên dùng kiểu `long long` (`LLONG_MIN`, `LLONG_MAX`) cho `(minV, maxV)` khiến cây chứa `INT_MIN`/`INT_MAX` bị báo sai!",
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
          simConfig: { mode: 'bst-search', tree: '50,30,70,20,40,60,80', target: 40, stepIdx: 0, title: 'Tìm target = 40 trên BST [50, 30, 70, 20, 40, 60, 80]' },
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
            "Chèn vào BST rất êm vì nút mới luôn nằm ở lá. Nhưng **Xóa nút có đủ 2 con** ở giữa cây lại cần khéo léo rút nút ra mà vẫn giữ nguyên bất biến `mọi khóa trái < cha < mọi khóa phải`.\n\n### 1. Đủ 3 trường hợp khi xóa khóa `k` tại nút `u`\n1. **Nút lá (0 con):** Giải phóng `u` (`delete u`) và gán con trỏ từ cha về `nullptr`.\n2. **Nút có 1 con:** Lưu địa chỉ người con duy nhất, `delete u`, rồi nối thẳng cha của `u` tới người con ấy — toàn bộ cây con bên dưới vẫn đúng phía so với cha của `u`.\n3. **Nút có 2 con (Chuẩn HCMUT — Predecessor):** Ta tìm một giá trị thay thế `p` sao cho `p` *vẫn lớn hơn mọi nút còn lại bên trái* và *nhỏ hơn mọi nút bên phải*. Có đúng 2 ứng cử viên:\n   - **Max-Left — In-Order Predecessor (lớn nhất cây con trái, chuẩn bắt buộc CO2003 — gọi là *tiền nhiệm* vì đứng ngay trước `u` khi duyệt InOrder!):** Bước **1 nhịp sang TRÁI** (`p = u->left`), rồi đi **hết sang PHẢI** (`while (p->right) p = p->right`).\n   - *(Hoặc Min-Right — In-Order Successor: 1 bước phải rồi hết trái, nếu đề chỉ định khác.)*\n\n   Ta chép khóa `p` đè lên `u`, rồi xóa bản gốc của `p` trong nhánh trái. Vì `p` đã đi kịch bên phải nên `p` **không bao giờ có con phải** (tối đa chỉ có 1 con trái!) ⇒ việc xóa `p` luôn quy về Trường hợp 1 hoặc 2 cực gọn!\n\n### 2. Ví dụ xóa nút 2 con từng bước\nTrên BST tạo bởi `50, 30, 70, 20, 40, 60, 80, 35, 45`, hãy **xóa nút gốc `50`**:\n1. `50` có 2 con (`30` và `70`) ⇒ Trường hợp 3.\n2. Tìm **Max-Left Predecessor**: từ `50` bước 1 trái sang `30`, rồi hết phải `30 → 40 → 45` ⇒ chọn **`p = 45`**.\n3. Chép **`45`** thay lên gốc cũ (gốc mới là `45`).\n4. Gỡ lá **`45`** ở nhánh trái (`40->right = nullptr`). *(Nếu `45` có con trái `42`, ta chỉ việc nối `40->right = 42` trước khi xóa `45`!)*\n5. Kiểm tra `InOrder`: `20, 30, 35, 40, 45, 60, 70, 80` — tăng dần hoàn hảo!\n\n### 3. Điểm yếu chí mạng: Thảm họa Skew Tree!\nMọi thao tác BST đều tốn $O(h)$. Cây càng lùn thì càng nhanh — nhưng thử chèn dãy **tăng dần** `10, 20, 30, 40, 50, 60` vào BST rỗng: mỗi số mới lại móc sang phải số trước, biến cây thành một sợi dây nghiêng hẳn sang phải gọi là **Skew Tree (Cây xiên)** với chiều cao **`h = n = 6`**. Lúc này Tìm / Chèn / Xóa đồng loạt tụt về **$O(n)$** — mất sạch ưu thế!\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Trung bình (chèn ngẫu nhiên):** $O(\\log n)$. **Xấu nhất (Skew Tree):** $O(n)$.\n- **Bẫy thi:** Quên chuẩn HCMUT chọn **Max-Left Predecessor** mà lại lỡ dùng Min-Right Successor (làm lệch đáp án hình cây!); hoặc khi xóa `p` có 1 con trái quên nối con trái đó lên cha của `p` gây đứt nhánh. Chính thảm họa Skew Tree này buộc ta tiến hóa sang **Cây AVL** ở Bài 6!",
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
          simConfig: { mode: 'bst-delete-trace', init: '50,30,70,20,40,60,80,35,45', target: 50, stepIdx: 0, title: 'Xóa nút 50 (2 con) trên BST [50,30,70,20,40,60,80,35,45] → thay 45' },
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
            "Ở cuối Bài 5, dãy tăng dần `10, 20, 30, 40, 50, 60` đã bẻ gãy BST thành một sợi dây `H = 6` ($O(n)$). Thực tế dữ liệu có thứ tự sẵn rất phổ biến, nên năm 1962 hai nhà khoa học **Adelson-Velsky & Landis** tạo ra **Cây AVL**: một BST **tự cân bằng**, gắn thêm một \"chiếc cân\" ở mỗi nút để hai nhánh con không bao giờ lệch nhau quá 1 tầng!\n\n### 1. Balance Factor (Hệ số cân bằng)\nMỗi nút `u` lưu thêm 1 số nguyên `height` (chiều cao 1-based). Ta định nghĩa **Balance Factor (`BF`)**:\n$$\\text{BF}(u) = h(u.\\text{left}) - h(u.\\text{right})$$\n- **`BF = +1`:** Nhánh trái cao hơn 1 · **`BF = 0`:** Hai nhánh bằng nhau · **`BF = -1`:** Nhánh phải cao hơn 1.\n- Ngay khi **`BF = +2`** hoặc **`BF = -2`** ⇒ nút `u` **mất cân bằng**, bắt buộc thực hiện **Rotation (Xoay cây)**!\n\nTóm lại, cây AVL là cây BST thỏa **$|\\text{BF}(u)| \\le 1$** tại **mọi nút**.\n\n### 2. Chứng minh Fibonacci: Vì sao chiều cao luôn $O(\\log n)$?\nHỏi ngược lại: muốn xây 1 cây AVL cao $h$ (1-based) dùng **ít nút nhất**, ta cần tối thiểu $N(h)$ nút?\n- $N(0) = 0$, $N(1) = 1$, $N(2) = 2$.\n- Với $h \\ge 3$: một nhánh phải cao $h - 1$, nhánh kia tiết kiệm nhất chỉ cần cao $h - 2$ (lệch đúng 1), cộng thêm gốc:\n$$N(h) = 1 + N(h - 1) + N(h - 2) = F_{h+2} - 1$$\n| Chiều cao $h$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |\n| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| Số nút tối thiểu $N(h)$ | 0 | 1 | 2 | 4 | 7 | 12 | 20 |\n\nVì dãy Fibonacci tăng theo hàm mũ $\\phi^h \\approx 1.618^h$, đảo ngược lại với $n \\ge N(h)$ ta được:\n$$h < 1.44 \\log_2(n + 2) = \\mathbf{O(\\log n)}$$\nVới **1 triệu nút**, BST xiên có thể cao 1 triệu tầng, còn cây AVL chỉ cao tối đa khoảng **28 tầng**!\n\n### 3. Giải cứu dãy `10, 20, 30, 40, 50, 60`\n- Chèn `10, 20`: `H = 2`, `BF(10) = -1`. Chèn `30`: `BF(10) = -2` → xoay trái tại `10` thành **`20(10, 30)`** (`H = 2`).\n- Chèn `40`: `H = 3`, vẫn cân bằng. Chèn `50`: `BF(30) = -2` → xoay trái tại `30` thành `20(10, 40(30, 50))` (`H = 3`).\n- Chèn `60`: `BF(20) = -2` → xoay trái tại `20` thành **`40(20(10, 30), 50(N, 60))`**!\nCả 6 số tăng dần giờ chỉ cao **`H = 3`** thay vì `6`!\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- `getHeight` và `getBF` tốn **$O(1)$** nhờ lưu sẵn `height`; **Search** luôn chắc chắn **$O(\\log n)$**.\n- **Bẫy thi:** Một số tài liệu định nghĩa `BF = hR - hL` (ngược dấu!). Trong CO2003 HCMUT, nhớ **`BF = hL - hR`**: dương nặng trái, âm nặng phải — và luôn kiểm tra xem đề có tự định nghĩa riêng không.",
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
            "Làm sao xoay dựng đứng một nhánh lệch mà vẫn giữ nguyên thứ tự BST `trái < cha < phải` chỉ trong $O(1)$? **Rotation (Phép xoay cây)** chỉ là đổi vai trò cha–con giữa 2 nút kề nhau và bàn giao đúng 1 cây con kẹt ở giữa. Ta xem kỹ **cả hai phép xoay đơn** cho hai dáng lệch thẳng hàng!\n\n### 1. Trường hợp LL (Nghiêng Trái–Trái `/`) → `rotateRight(z)`\nXảy ra khi **`BF(z) = +2`** và con trái `y` có **`BF(y) >= 0`**. Trước khi xoay: gốc `z` có `z->right = T4`, `z->left = y`; dưới `y` có `y->right = T3` và `y->left = x(T1, T2)`. Thứ tự khóa luôn là `T1 < x < T2 < y < T3 < z < T4`.\n\nBa bước con trỏ của **`rotateRight(z)`**:\n1. **Chuyển giao `T3`:** Lưu `y = z->left`, rồi chuyển cây con phải cũ của `y` là `T3` sang làm **con trái mới của `z`** (`z->left = y->right`). Hợp lệ 100% vì mọi khóa trong `T3` đều lớn hơn `y` và nhỏ hơn `z`.\n2. **Đảo vai cha–con:** Đưa `y` lên đỉnh và cho `z` tụt xuống làm **con phải của `y`** (`y->right = z`). (`x, T1, T2` đi theo `y->left` và `T4` đi theo `z->right` giữ nguyên!)\n3. **Cập nhật chiều cao từ dưới lên:** Gọi **`updateHeight(z)` TRƯỚC**, rồi mới **`updateHeight(y)`**, trả về `y`.\n\n**Kiểm chứng InOrder (LNR):** Trước xoay: `T1 — x — T2 — y — T3 — z — T4`. Sau xoay (`y(x(T1, T2), z(T3, T4))`): **`T1 — x — T2 — y — T3 — z — T4`** — bất biến 100%!\n\n### 2. Trường hợp RR (Nghiêng Phải–Phải `\\`) → `rotateLeft(x)`\nXảy ra khi **`BF(x) = -2`** và con phải `y` có **`BF(y) <= 0`**. Trước khi xoay: gốc `x` có `x->left = T1`, `x->right = y`; dưới `y` có `y->left = T2` và `y->right = z(T3, T4)`. Thứ tự khóa vẫn là `T1 < x < T2 < y < T3 < z < T4`.\n\nBa bước con trỏ của **`rotateLeft(x)`**:\n1. **Chuyển giao `T2`:** Lưu `y = x->right`, rồi chuyển cây con trái cũ của `y` là `T2` sang làm **con phải mới của `x`** (`x->right = y->left`). Hợp lệ vì mọi khóa trong `T2` đều lớn hơn `x` và nhỏ hơn `y`.\n2. **Đảo vai cha–con:** Đưa `y` lên đỉnh và cho `x` tụt xuống làm **con trái của `y`** (`y->left = x`). (`T1` giữ ở `x->left`, còn `z, T3, T4` giữ nguyên ở `y->right`!)\n3. **Cập nhật chiều cao từ dưới lên:** Gọi **`updateHeight(x)` TRƯỚC**, rồi mới **`updateHeight(y)`**, trả về `y`.\n\n**Kiểm chứng InOrder (LNR):** Trước xoay: `T1 — x — T2 — y — T3 — z — T4`. Sau xoay (`y(x(T1, T2), z(T3, T4))`): **`T1 — x — T2 — y — T3 — z — T4`** — bất biến 100%!\n\n### 3. Ví dụ từng bước (CK231 Q37)\nChèn **`2, 8, 12, 3, 4`** vào cây AVL rỗng:\n1. Chèn `2, 8, 12` → `2(N, 8(N, 12))`. `BF(2) = -2, BF(8) = -1` ⇒ **`RR`: `rotateLeft(2)`** → **`8(2, 12)`**.\n2. Chèn `3` → `8(2(N, 3), 12)`. Các `BF` đều nằm trong `[-1, +1]`.\n3. Chèn `4` → `8(2(N, 3(N, 4)), 12)`. Tại `2`: **`BF(2) = -2, BF(3) = -1`** ⇒ **`RR`: `rotateLeft(2)`** → `3` lên thay `2` làm con trái của `8`, `2` tụt làm con trái của `3`.\n4. Cây cuối: **`8(3(2, 4), 12)`**, cho **`PreOrder (NLR) = 8 3 2 4 12`**.\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Time $O(1)$, Space $O(1)$** (số phép gán con trỏ cố định).\n- **Bẫy code:** Cập nhật `height` của gốc mới `y` *trước* `z`/`x` (sai dây chuyền!); quên gán lại con trỏ cha trỏ tới gốc mới `y`; hoặc quên chuyển giao cây con ở giữa (`T3` / `T2`) làm rụng cả nhánh!",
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
          simWatch: 'Bấm từng bước chèn **AVL `[2, 8, 12, 3, 4]`** bên phải (CK231 Q37): bạn sẽ thấy **2 phép xoay RR liên tiếp** — lần 1 tại `2` khi chèn `12`, lần 2 tại `2` khi chèn `4` → cho ra đúng PreOrder `8 3 2 4 12`!',
          simConfig: { mode: 'avl', ops: '2, 8, 12, 3, 4', stepIdx: 0, title: 'Chèn AVL [2, 8, 12, 3, 4] (2 phép xoay đơn RR) · CK231 Q37' },
          altSimConfigs: [
            { label: '↺ Xoay đơn RR (CK231 Q37)', cfg: { mode: 'avl', ops: '2, 8, 12, 3, 4', stepIdx: 0, title: 'Chèn AVL [2, 8, 12, 3, 4] (2 phép xoay đơn RR) · CK231 Q37' } },
            { label: '↻ Xoay đơn LL (kèm T3 dời cha)', cfg: { mode: 'avl', ops: '50, 30, 70, 20, 40, 10', stepIdx: 0, title: 'Chèn AVL [50, 30, 70, 20, 40, 10] — Xoay phải LL & xem T3 (40) dời cha!' } }
          ],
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
            "Khác với đường thẳng `LL` và `RR`, nhiều khi cây bị **gấp khúc chữ \"cùi chỏ\"**:\n- **LR (Left–Right):** `BF(u) = +2` và con trái `BF(u->left) < 0`.\n- **RL (Right–Left):** `BF(u) = -2` và con phải `BF(u->right) > 0`.\n\n### 1. Vì sao không xoay 1 phát ngay tại gốc được?\nThử với **LR**: `10 → trái 5 → phải 8`. Nếu cố xoay phải ngay tại `10`, nút `8` bị đá sang làm con trái của `10`, biến cây thành `5 → phải 10 → trái 8` (`BF(5) = -2`) — chỉ **đảo thành dáng RL chứ vẫn mất cân bằng y nguyên!**\n\nThử với **RL**: `10 → phải 15 → trái 12`. Nếu xoay trái ngay tại `10`, cây đảo thành `15 → trái 10 → phải 12` (`BF(15) = +2`) — quay ngược lại thành **LR**, chẳng cân bằng được!\n\n### 2. Giải pháp 2 bước: Duỗi thẳng → Xoay đơn!\n- **Trường hợp LR (`BF(u) = +2, BF(u->left) < 0`):**\n  1. **Xoay TRÁI con trái (`u->left = rotateLeft(u->left)`):** Biến `10 → trái 5 → phải 8` thành đường thẳng **LL** (`10 → trái 8 → trái 5`).\n  2. **Xoay PHẢI gốc (`rotateRight(u)`):** Đưa nút giữa **`8`** lên đỉnh ⇒ **`8(5, 10)`**!\n- **Trường hợp RL (`BF(u) = -2, BF(u->right) > 0`):**\n  1. **Xoay PHẢI con phải (`u->right = rotateRight(u->right)`):** Biến `10 → phải 15 → trái 12` thành đường thẳng **RR** (`10 → phải 12 → phải 15`).\n  2. **Xoay TRÁI gốc (`rotateLeft(u)`):** Đưa nút giữa **`12`** lên đỉnh ⇒ **`12(10, 15)`**!\n\n### 3. Bảng tra nhanh 4 trường hợp AVL\n| `BF(u)` | `BF(con nặng)` | Case | Cách xoay |\n| :---: | :---: | :---: | :--- |\n| `+2` | `BF(left) >= 0` | **LL** | `rotateRight(u)` |\n| `+2` | `BF(left) < 0` | **LR** | `rotateLeft(u->left)` rồi `rotateRight(u)` |\n| `-2` | `BF(right) <= 0` | **RR** | `rotateLeft(u)` |\n| `-2` | `BF(right) > 0` | **RL** | `rotateRight(u->right)` rồi `rotateLeft(u)` |\n\n*(Mẹo nhẩm: ở cả 4 trường hợp, **nút mang giá trị ở giữa** luôn bay lên làm gốc mới!)*\n\n### 4. Ví dụ từng bước (CK201 Q13)\nChèn **`2, 1, 4, 5, 9, 3, 6, 7`** vào AVL rỗng:\n1. Chèn `2, 1, 4, 5` → `2(1, 4(N, 5))` (cân bằng).\n2. Chèn `9` → `BF(4) = -2, BF(5) = -1` ⇒ **`RR` tại `4`**: `rotateLeft(4)` → `2(1, 5(4, 9))`.\n3. Chèn `3` → `2(1, 5(4(3, N), 9))`. Tại gốc `2`: `BF(2) = -2, BF(5) = +1` ⇒ **`RL` tại `2`**: `rotateRight(5)` rồi `rotateLeft(2)` → **`4(2(1, 3), 5(N, 9))`**.\n4. Chèn `6` → `4(2(1, 3), 5(N, 9(6, N)))`. Tại `5`: `BF(5) = -2, BF(9) = +1` ⇒ **`RL` tại `5`**: `rotateRight(9)` rồi `rotateLeft(5)` → **`4(2(1, 3), 6(5, 9))`**.\n5. Chèn `7` → gắn vào trái `9`: **`4(2(1, 3), 6(5, 9(7, N)))`** — mọi `|BF| ≤ 1`, không cần xoay thêm!\n6. Kết quả: **`PreOrder (NLR) = 4 2 1 3 6 5 9 7`**.\n\n### 5. Định lý Chèn & Độ phức tạp\nKhi **Chèn** 1 khóa mới, chỉ cần **tối đa 1 lần tái cân bằng** (1 xoay đơn hoặc 1 xoay kép) tại nút mất cân bằng **thấp nhất**, vì sau khi xoay chiều cao cây con quay về **đúng như cũ** nên mọi tổ tiên phía trên tự động cân bằng! Chi phí chèn luôn là **$O(\\log n)$**. Bẫy thi hay gặp: xoay ngược thứ tự hai bước trong `LR`/`RL` hoặc quên cập nhật lại `u->left`/`u->right` sau bước 1.",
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
          simWatch: 'Chạy từng bước **CK201 Q13** (`2, 1, 4, 5, 9, 3, 6, 7`) ở bên phải: quan sát mũi tên xoay cong ngay trên trục — chèn **`9`** gây **`RR`** tại `4`, chèn **`3`** gây xoay kép **`RL`** 2 bước tại `2`, chèn **`6`** gây xoay kép **`RL`** 2 bước tại `5`! Hoặc bấm tab **Xoay kép LR** để xem dáng gấp `<`!',
          simConfig: { mode: 'avl', ops: '2, 1, 4, 5, 9, 3, 6, 7', stepIdx: 0, title: 'Chèn AVL [2, 1, 4, 5, 9, 3, 6, 7] (xoay RR & 2× RL) · CK201 Q13' },
          altSimConfigs: [
            { label: '🌀 CK201 Q13 (RR & RL)', cfg: { mode: 'avl', ops: '2, 1, 4, 5, 9, 3, 6, 7', stepIdx: 0, title: 'Chèn AVL [2, 1, 4, 5, 9, 3, 6, 7] (xoay RR & 2× RL) · CK201 Q13' } },
            { label: '↩️ Xoay kép LR (gấp <)', cfg: { mode: 'avl', ops: '30, 10, 20, 5, 15, 18', stepIdx: 0, title: 'Xoay kép LR trên AVL [30, 10, 20, 5, 15, 18] (Bước ① duỗi LL → ② xoay Phải)' } }
          ],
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
            "Khi **Chèn** vào AVL, ta chỉ xoay tối đa 1 lần là xong. Nhưng khi **Xóa**, chỉ rút đi đúng 1 lá ở đáy có thể kích hoạt chuỗi phép xoay liên hoàn như quân domino — gọi là **hiệu ứng Cascade** — chạy ngược lên tận gốc!\n\n### 1. Quy trình 2 pha khi Xóa trên AVL\n1. **Pha 1 (Xóa như BST chuẩn HCMUT):** Xử lý 0 con, 1 con, hoặc 2 con bằng **Max-Left Predecessor** (1 bước trái → hết phải).\n2. **Pha 2 (Quay lui tới gốc):** Khi đệ quy thoát ngược từ nút vừa xóa lên tận gốc, gọi **`rebalance(u)` tại MỌI tổ tiên `u`** trên đường đi (không được dừng sớm sau 1 lần xoay!).\n\n**Vì sao Chèn chỉ xoay 1 lần còn Xóa lại có thể Cascade?**\nKhi Chèn, xoay xong kéo chiều cao cây con **về đúng mức `h` cũ** nên nút cha chẳng bị ảnh hưởng. Khi Xóa, một phép xoay có thể làm chiều cao cây con **giảm từ `h` xuống `h - 1`** — khiến ông cha phía trên đột ngột bị lệch `±2` và tiếp tục phải xoay! Do đó xóa 1 nút có thể tốn tới $O(\\log n)$ phép xoay.\n\n### 2. Ví dụ Cascade từng bước (CK182 C2)\nXét cây AVL (`H = 5`): `5(2(1, 3(N, 4)), 8(6(N, 7), 10(9, 11(N, 12))))`. Lúc đầu `BF(2) = -1, BF(8) = -1, BF(5) = -1`. Hãy **xóa lá `1`**:\n1. **Về nút `2`:** Trái cao `0`, phải (`3→4`) cao `2` ⇒ `BF(2) = -2, BF(3) = -1` ⇒ xoay **`RR`: `rotateLeft(2)`**. Nhánh con trở thành `3(2, 4)` — chiều cao **tụt từ `3` xuống `2`!**\n2. **Lên tiếp gốc `5`:** Trái (`3`) giờ chỉ còn cao `2`, phải (`8`) vẫn cao `4` ⇒ `BF(5) = -2, BF(8) = -1` ⇒ xoay lần 2 **`RR`: `rotateLeft(5)`**! Cây con `6(N, 7)` chuyển sang làm con phải mới của `5`.\n3. **Kết quả:** **`8(5(3(2, 4), 6(N, 7)), 10(9, 11(N, 12)))`**, **`H = 4`**, **`NLR = 8 5 3 2 4 6 7 10 9 11 12`**.\n\n### 3. Bẫy tinh tế khi con nặng có `BF = 0` lúc xóa!\nLúc Chèn, người con phía nặng luôn lệch (`±1`). Riêng lúc **Xóa**, con phía nặng **có thể có `BF = 0`**! Xem cây `10(5, 20(15, 25))` (`H = 3`), xóa `5`:\n- Tại `10`: `BF(10) = -2`, còn con phải `20` có **`BF(20) = 0`**.\n- Ta dùng **1 phép xoay đơn `RR` (`rotateLeft(10)`)** (chứ không phải xoay kép `RL`!).\n- Cây thành **`20(10(N, 15), 25)`**: `BF(20) = +1`, `BF(10) = -1`, **chiều cao vẫn giữ nguyên `H = 3`** nên không lan cascade nữa!\n\nTương tự, nếu `BF(u) = +2` và `BF(u->left) == 0`, cũng chỉ xoay đơn `LL` (`rotateRight(u)`). Vì vậy điều kiện xoay kép trong `rebalance()` bắt buộc là **`getBF(u->right) > 0`** và **`getBF(u->left) < 0`** (chặt, không lấy dấu `=`)!\n\n### 4. Độ phức tạp & Bẫy thi CO2003\n- **Thời gian:** Đi xuống $O(\\log n)$ + quay lui tối đa $O(\\log n)$ lần `rebalance` ($O(1)$ mỗi lần) ⇒ tổng **$O(\\log n)$**.\n- **Bẫy thi:** Quên kiểm tra tiếp các tổ tiên phía trên sau lần xoay đầu tiên (sai bài Cascade!); hoặc nhầm `BF(con) == 0` thành xoay kép.",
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
          simConfig: { mode: 'avl', init: '5(2(1,3(N,4)),8(6(N,7),10(9,11(N,12))))', del: '1', stepIdx: 0, title: 'Xóa 1 khỏi AVL 5(2(1,3(N,4)),8(6(N,7),10(9,11(N,12)))) (Cascade) · CK182 C2' },
          altSimConfigs: [
            { label: '💥 Cascade (CK182 C2)', cfg: { mode: 'avl', init: '5(2(1,3(N,4)),8(6(N,7),10(9,11(N,12))))', del: '1', stepIdx: 0, title: 'Xóa 1 khỏi AVL 5(2(1,3(N,4)),8(6(N,7),10(9,11(N,12)))) · CK182 C2' } },
            { label: '✂️ Xóa gốc 50 (CK201 Q14)', cfg: { mode: 'avl', init: '50 40 30 10 45 60 55', del: '50', stepIdx: 0, title: 'Xóa gốc 50 khỏi AVL [50,40,30,10,45,60,55] · CK201 Q14' } },
            { label: '✂️ Xóa 13 (CK231 Q45)', cfg: { mode: 'avl', init: '25(13(10,20(15,22)),40(30,N))', del: '13', stepIdx: 0, title: 'Xóa 13 khỏi AVL 25(13(10,20(15,22)),40(30,N)) · CK231 Q45' } }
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
            "Theo **nguyên lý 80/20 (Locality of Reference — tính cục bộ truy cập)**, 20% dữ liệu thường chiếm 80% lượt tra cứu. Năm 1985, Sleator & Tarjan phát minh **Splay Tree** dựa trên ý tưởng ấy: **KHÔNG lưu `height` hay `BF`**, thay vào đó sau mỗi lần truy cập, ta gọi **`splay(x)`** kéo nút `x` bay thẳng lên làm gốc để lần sau chạm phát ăn ngay!\n\n### 1. Amortized $O(\\log n)$ là gì?\nMột thao tác đơn lẻ trên Splay Tree vẫn có thể tệ **$O(n)$** nếu cây lỡ xiên. Nhưng **Amortized (Chi phí khấu hao trung bình)** giống mua vé tháng xe buýt: có chuyến dài, có chuyến ngắn, tính trung bình trên **mọi chuỗi $m$ thao tác bất kỳ** từ cây rỗng, tổng thời gian không vượt quá $O(m \\log n)$ — tức trung bình **$O(\\log n)$ mỗi thao tác**!\n\n### 2. Đủ 6 phép xoay của `splay(x)`\nLặp lại cho tới khi `x` lên gốc (gọi `p = x->parent`, `g = p->parent`):\n1. **Cha là gốc (`g == nullptr`):** 1 xoay đơn.\n   - **`Zig` (`x` trái `p`):** `rotateRight(p)`.\n   - **`Zag` (`x` phải `p`):** `rotateLeft(p)`.\n2. **Thẳng hàng cùng phía: xoay ÔNG (`g`) TRƯỚC, CHA (`p`) SAU!**\n   - **`Zig-Zig` (`x` trái `p`, `p` trái `g`):** `rotateRight(g)`, rồi `rotateRight(p)`.\n   - **`Zag-Zag` (`x` phải `p`, `p` phải `g`):** `rotateLeft(g)`, rồi `rotateLeft(p)`.\n3. **Gấp khúc trái–phải: xoay CHA (`p`) TRƯỚC, ÔNG (`g`) SAU!**\n   - **`Zig-Zag` (`x` phải `p`, `p` trái `g`):** `rotateLeft(p)`, rồi `rotateRight(g)`.\n   - **`Zag-Zig` (`x` trái `p`, `p` phải `g`):** `rotateRight(p)`, rồi `rotateLeft(g)`.\n\n**Vì sao `Zig-Zig` phải xoay `g` trước (khác `Move-to-Root` ngây thơ)?** Chiến lược *Move-to-Root* chỉ xoay đơn `x` với cha `p` lặp đi lặp lại. Thử kéo nút đáy `10` trên chuỗi xiên 7 nút `70→60→50→40→30→20→10` (`H = 7`): xoay `p` trước `g` vẫn để cây xiên `H = 7`, còn xoay **`g` trước `p`** lập tức gập cây thành `10(N, 60(40(20(N,30),50),70))` — chiều cao **tụt xuống `H = 5`**!\n\n### 3. Ví dụ từng bước (CK201 Q10)\nChèn **`7, 15, 6, 16, 9, 11, 4`** vào Splay rỗng:\n1. **`7`**: gốc `7` (`H=1`).\n2. **`15`**: `Zag(7)` → `15(7, N)` (`H=2`).\n3. **`6`**: `Zig-Zig(15, 7)` → `6(N, 7(N, 15))` (`H=3`).\n4. **`16`**: `Zag-Zag(7, 15)` rồi `Zag(6)` → `16(6(N, 15(7, N)), N)` (`H=4`).\n5. **`9`**: `Zig-Zag(7, 15)` rồi `Zig-Zag(6, 16)` → `9(6(N, 7), 16(15, N))` (`H=3`).\n6. **`11`**: `Zig-Zig(16, 15)` rồi `Zag(9)` → `11(9(6(N, 7), N), 15(N, 16))` (`H=4`).\n7. **`4`**: `Zig-Zig(9, 6)` rồi `Zig(11)` → **`4(N, 11(6(N, 9(7, N)), 15(N, 16)))`**.\n\nNhánh dài nhất là `4→11→6→9→7`: **`H = 5` theo chuẩn 1-based** (hay độ sâu lớn nhất `depth = 4` tính theo số cạnh!).\n\n### 4. Search trượt, Delete & Bẫy thi CO2003\n- **Search KHÔNG thấy:** Splay **nút cuối cùng khác `nullptr` đã ghé thăm** lên làm gốc!\n- **Delete (đọc kỹ biến thể đề hỏi!):**\n  - **Bottom-Up:** Xóa như BST rồi `splay` cha của nút vừa bị gỡ lên gốc.\n  - **Top-Down:** `splay` nút cần xóa lên gốc → bỏ gốc để tách hai cây `L`, `R` → `splay` phần tử **`Max(L)`** lên làm gốc của `L` (nó sẽ trống con phải) → gắn `R` làm con phải của `Max(L)`.\n- **Độ phức tạp & Bẫy thi:** Amortized $O(\\log n)$, nhưng **Single Worst $O(n)$**. Tránh 3 bẫy: xoay `p` trước `g` trong `Zig-Zig`/`Zag-Zag`; quên splay khi Search trượt; và nhầm chiều cao **1-based (`5`)** với số cạnh **0-based (`4`)**!",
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
          simWatch: 'Chạy từng bước **CK201 Q10** (`7, 15, 6, 16, 9, 11, 4`) ở bên phải: quan sát mỗi khóa vừa chèn bay vèo lên gốc qua các phép `Zag`, `Zig-Zag`, `Zig-Zig` — cuối cùng chiều cao đúng **`H = 5`** (chuẩn 1-based HCMUT; `depth = 4` theo số cạnh)!',
          simConfig: { mode: 'splay', ops: '7, 15, 6, 16, 9, 11, 4', stepIdx: 0, title: 'Splay Tree chèn [7, 15, 6, 16, 9, 11, 4] (H=5, 1-based) · CK201 Q10' },
          altSimConfigs: [
            { label: '🌀 Splay Insert (CK201 Q10)', cfg: { mode: 'splay', ops: '7, 15, 6, 16, 9, 11, 4', stepIdx: 0, title: 'Splay Tree chèn [7, 15, 6, 16, 9, 11, 4] (Zig / Zag / Zig-Zig / Zig-Zag) · CK201 Q10' } },
            { label: '✂️ Search trượt & Top-Down Delete', cfg: { mode: 'splay', init: '15(10(8,12),20(17,25))', ops: 'S:13', del: '15', splayMode: 'top-down', stepIdx: 0, title: 'Splay Search 13 (404 → Splay 12) & Top-Down Delete 15 (Tách L | R)' } },
            { label: '✂️ Bottom-Up Delete (HCMUT)', cfg: { mode: 'splay', init: '30(20(10,25),40(35,50))', ops: '', del: '30', splayMode: 'bottom-up', stepIdx: 0, title: 'Splay Bottom-Up Delete 30 (Thay Max-Left 25 → Splay cha 20)' } }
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
            "Hãy tưởng tượng bạn làm việc trong một thư viện khổng lồ chứa hàng tỷ hồ sơ. **RAM** giống như mặt bàn làm việc trước mặt: cầm một tờ giấy mất khoảng 100 nanosecond (tức thời). Còn **ổ đĩa cứng (Disk/SSD)** giống như kho lưu trữ dưới tầng hầm: mỗi lần cần hồ sơ mới, bạn phải đi thang máy xuống tìm đúng ngăn và rút hộp ra — thao tác đọc theo khối **Block / Page** (4KB–16KB) gọi là **Disk I/O**, mất vài trăm microsecond đến millisecond, **chậm hơn RAM hàng chục nghìn lần**!\n\nMột khi đã xuống kho mở ngăn tủ, lấy **1 tờ giấy** hay bê cả **1 hộp hàng trăm tờ** (trọn 1 trang đĩa) tốn thời gian gần như nhau. Vì vậy, cây **AVL** rất nhanh trên RAM nhưng lại thất bại trên cơ sở dữ liệu lớn: mỗi nút AVL chỉ giữ **1 khóa** và rẽ **2 nhánh**. Với 1 tỷ bản ghi, cây cao khoảng $\\log_2(10^9) \\approx 30$ tầng; nếu các nút nằm rải rác trên đĩa, bạn có thể phải xuống kho tới **30 lần** chỉ để tìm một dòng dữ liệu!\n\n### Ý tưởng của B-Tree (Bayer & McCreight, 1972)\nThay vì mỗi nút chỉ chứa 1 khóa, ta thiết kế mỗi nút **B-Tree bậc $m$** vừa khít **1 trang đĩa**, chứa tối đa $m - 1$ khóa (xếp tăng dần) và rẽ ra tối đa $m$ cây con. Nhờ \"lùn mà rộng\", mỗi lần đọc đĩa lập tức loại bỏ gần hết dữ liệu không liên quan!\n\n### Công thức $\\text{maxKeys}(H)$ và sức mạnh cơ số lớn\nĐếm chiều cao $H$ theo số tầng nút (chỉ có gốc là $H = 1$), một B-Tree bậc $m$ chứa tối đa:\n$$\\text{maxKeys}(H) = m^H - 1$$\nTầng 1 tối đa $m - 1$ khóa; tầng 2 thêm tối đa $m(m - 1)$ khóa (tổng $m^2 - 1$); cộng dồn đến tầng $H$ được đúng $m^H - 1$!\n- Với **$m = 1000$**: chiều cao $H = 3$ chứa tới $1000^3 - 1 \\approx$ **1 tỷ khóa**, nên tìm 1 bản ghi chỉ tốn **3 lần Disk I/O** thay vì ~30 lần!\n- Với **$m = 5$** (xem **CK201 Q15** bên phải): chiều cao $h = 3$ chứa tối đa $5^3 - 1 = 124$ khóa. Cây chứa **18 khóa** vẫn ở $h = 3$ vì các nút không bắt buộc nhồi đầy kín — chỉ cần ít nhất nửa dung lượng, và mọi nút lá đều nằm thẳng hàng ở cùng một tầng!\n\n### Cấu trúc 1 nút B-Tree (`btree_node.cpp`)\n```cpp\nstruct BTreeNode {\n    int keys[M - 1];        // tối đa m - 1 khóa, tăng dần\n    BTreeNode* children[M]; // tối đa m nhánh con\n    int numKeys;            // số khóa hiện có\n    bool isLeaf;            // nút lá hay không\n};\n```\nMỗi thao tác Tìm/Chèn/Xóa đi theo đúng một đường từ gốc đến lá nên tốn **$O(\\log_m n)$ Disk I/Os**.\n\n> **Bẫy hay nhầm (CO2003):**\n> - **Bậc $m$ là số CON tối đa**, không phải số khóa tối đa (số khóa tối đa là **$m - 1$**).\n> - Đề quy ước gốc là $H = 1$ thì $\\text{maxKeys}(H) = m^H - 1$; nếu đếm theo số cạnh (gốc là $h = 0$) thì là $m^{h+1} - 1$.",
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
          simConfig: { mode: 'btree', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', del: '', rMin: 10, rMax: 30, title: 'B-Tree m=5, chèn 18 khóa [3, 7, 9, 23, 45, 1, ...] (h=3) · CK201 Q15' },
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
            "Nếu quản lý kho bằng các hộp hồ sơ lớn (**nút B-Tree bậc $m$**), bạn sẽ đặt luật: hộp không được nhét quá đầy, cũng không được chỉ bỏ lèo tèo vài tờ (lãng phí trang đĩa và làm cây cao vô ích). Đồng thời, mọi hộp tầng đáy phải xếp **thẳng tắp cùng một hàng** để tìm kiếm luôn đồng đều!\n\nĐó là định nghĩa **B-Tree bậc $m$** — cây tìm kiếm nhiều nhánh cân bằng thỏa đồng thời **5 quy tắc bắt buộc**:\n\n### 5 quy tắc vàng của B-Tree bậc $m$\n1. **Số con tối đa:** Mỗi nút có tối đa **$m$ cây con** $\\Rightarrow$ tối đa **$m - 1$ khóa** (tăng dần). Như $m - 1$ vách chia tạo ra $m$ ngăn!\n2. **Số con tối thiểu (khác gốc):** Nút nội khác gốc có ít nhất **$\\lceil m/2 \\rceil$ cây con** $\\Rightarrow$ mọi nút không phải gốc (cả lá lẫn nội) có ít nhất **$\\lceil m/2 \\rceil - 1$ khóa**.\n3. **Ngoại lệ nút gốc (Root):** Gốc là lá có thể chứa $0 \\dots m - 1$ khóa; gốc **không phải lá** chỉ cần ít nhất **2 cây con** (tức **1 khóa**), vì 1 con thì chẳng phân nhánh được gì!\n4. **Cân bằng hoàn hảo:** **Mọi nút lá đều nằm cùng một tầng.**\n5. **Khớp khóa và con:** Nút nội có $t$ khóa $k_0 < \\dots < k_{t-1}$ phải có đúng **$t + 1$ cây con** xen kẽ: con $0$ chứa khóa $< k_0$, con $1$ trong $(k_0, k_1)$, ..., con $t$ chứa khóa $> k_{t-1}$.\n\n| Bậc `m` | Tên gọi | Min khóa (khác gốc) | Max khóa | Min con | Max con |\n|---|---|---|---|---|---|\n| `m = 3` | 2-3 Tree | `1` | `2` | `2` | `3` |\n| `m = 4` | 2-3-4 Tree | `1` | `3` | `2` | `4` |\n| `m = 5` | B-Tree bậc 5 | **`2`** | **`4`** | `3` | `5` |\n| `m = 6` | B-Tree bậc 6 | `2` | `5` | `3` | `6` |\n\n### Ví dụ cụ thể (`m = 3`, 7 khóa `10..70` bên phải)\n- **Tầng 1 (Gốc):** `[40]` (1 khóa, 2 con).\n- **Tầng 2:** `[20]` (trái) và `[60]` (phải).\n- **Tầng 3 (Lá):** `[10]`, `[30]` dưới `[20]`; `[50]`, `[70]` dưới `[60]`.\n\nMọi nút đều có 1 khóa (hợp lệ trong `[1, 2]`), mỗi nút nội có `1` khóa + `2` con, và 4 lá đều thẳng hàng ở tầng 3!\n\n### Cách tìm kiếm (`btree_search.cpp`)\nTừ gốc, quét `keys[0..t-1]` tìm vị trí đầu tiên thỏa `k <= keys[i]`. Nếu bằng thì trả về ngay; nếu không, xuống `children[i]` (hoặc kết luận không thấy khi đang ở lá).\n\n### Độ phức tạp & bẫy khi thi CO2003\n- **Disk I/O:** đi 1 đường từ gốc đến lá $\\Rightarrow$ **$O(\\log_m n)$**.\n- **CPU:** quét tuyến tính trong mỗi nút tốn $O(m \\cdot \\log_m n)$; dùng **tìm kiếm nhị phân** trong mỗi nút tốn $O(\\log_2 m \\cdot \\log_m n) = \\mathbf{O(\\log_2 n)}$!\n\n> **Bẫy hay nhầm:** Quên làm tròn **lên** $\\lceil m/2 \\rceil$ (với `m = 5`, $\\lceil 5/2 \\rceil = 3 \\Rightarrow$ min khóa là **`2`**, không phải `1`!), hoặc áp nhầm mức tối thiểu đó cho **nút gốc**.",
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
            "Trong BST/AVL, khóa mới luôn gắn thành lá mới ở đáy (**mọc từ gốc xuống**). B-Tree không thể làm vậy vì sẽ phá luật *\"mọi lá cùng một tầng\"*. Thay vào đó, **B-Tree mọc từ dưới lên gốc** — chiều cao chỉ tăng khi chính **nút gốc bị tách**!\n\nHãy ví mỗi nút như kẹp hồ sơ. Với **`m = 5`**, mỗi kẹp chứa tối đa **4 tờ** (`m - 1 = 4`). Nhét tờ thứ 5 vào sẽ gây **tràn (Overflow)**: ta xé đôi thành 2 kẹp mới mỗi kẹp 2 tờ, rồi **rút tờ chính giữa (Trung vị — Median)** đẩy lên kẹp cha ở trên làm vách ngăn!\n\n### Quy trình chèn khóa `k` gồm 3 bước\n1. **Đi xuống lá thích hợp:** So sánh `k` với các khóa từ gốc xuống để rẽ vào đúng nhánh cho tới tầng lá, rồi chèn `k` vào đúng thứ tự tăng dần.\n2. **Kiểm tra tràn (Overflow):** Nếu nút có $\\le m - 1$ khóa $\\Rightarrow$ **Xong!**\n3. **Tách nút (Split) khi chạm `m` khóa:**\n   - Chọn **khóa trung vị (Median)** tại `mid = ⌊m/2⌋` *(nếu $m$ chẵn có thể lấy lệch trái `⌊(m-1)/2⌋` hoặc lệch phải `⌊m/2⌋` tùy quy ước môn học — cả hai nửa đều đạt $\\ge \\lceil m/2 \\rceil - 1$ khóa)*.\n   - Chia thành nửa trái `[0 .. mid-1]` và nửa phải `[mid+1 .. m-1]` (nếu là nút nội thì chia luôn mảng con trỏ con tương ứng!).\n   - **Đẩy `keys[mid]` lên nút cha** nằm giữa hai nửa vừa tách.\n   - Nếu cha lại tràn `m` khóa, tiếp tục tách ngược lên trên. Khi **nút gốc** bị tách, tạo **gốc mới** chứa duy nhất khóa trung vị $\\Rightarrow$ cả cây cao thêm 1 tầng mà mọi lá vẫn thẳng hàng tuyệt đối!\n\n### Ví dụ minh họa cơ chế `SPLIT` (`m = 5`: min `2`, max `4`, tách ở `mid = 2`)\n*(Đối chiếu chuỗi nhãn vàng `SPLIT` của mô phỏng **CK201 Q15** bên phải!)*\n1. **Đẩy `9` lên làm gốc:** Gốc lá đang có `[3, 7, 9, 12]`. Chèn `15` $\\rightarrow$ `[3, 7, 9, 12, 15]` (tràn!). Median là `keys[2] = 9`. Tách thành `[3, 7]` và `[12, 15]`, đẩy **`9`** lên làm gốc mới `[9]` (chiều cao: `1 → 2`).\n2. **Đẩy `24` lên gốc:** Lá phải đang có `[12, 15, 24, 30]`. Chèn `35` $\\rightarrow$ `[12, 15, 24, 30, 35]` (tràn!). Median `24` đẩy lên gốc $\\rightarrow$ gốc thành `[9, 24]`, có 3 lá `[3, 7]`, `[12, 15]`, `[30, 35]`.\n3. **Gốc tách đẩy `14` lên tầng 0:** Khi các lá phía dưới tiếp tục tách làm gốc chạm 5 khóa — giả sử `[5, 9, 14, 24, 30]` — gốc tách đôi tại **`14`**: tạo gốc mới tầng 0 là `[14]`, với 2 con `[5, 9]` và `[24, 30]` (chiều cao: `2 → 3`).\n\n### Độ phức tạp & bẫy khi thi CO2003\n- Mỗi phép **Split** chép tối đa $m$ phần tử trong RAM $\\Rightarrow$ **$O(m)$**.\n- Xấu nhất tách dây chuyền tới gốc $\\Rightarrow$ tổng thể **$O(\\log_m n)$ Disk I/Os**.\n\n> **Bẫy hay nhầm:**\n> - **Giữ lại bản sao median ở lá:** đó là *B+Tree* (biến thể dùng trong CSDL, học ngay ở Chặng 5), không phải B-Tree! Trong B-Tree, median chỉ nằm ở cha sau khi đẩy lên.\n> - **Chèn trực tiếp vào nút nội** hoặc **quên tạo gốc mới khi gốc tràn**. Với `m` chẵn (như `m = 4`), nhớ kiểm tra quy ước chọn `mid` lệch trái hay lệch phải.",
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
          simWatch: 'Bấm từng bước chèn vào **B-Tree** bên phải: mỗi khi nút chạm ngưỡng tràn **`m` khóa**, hệ thống sẽ dừng ở khung **TRÀN (viền đỏ nét đứt + mũi tên `↑` chỉ trung vị)** rồi mới tách thành 2 nửa và đẩy trung vị lên Cha!',
          simConfig: { mode: 'btree', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', del: '', rMin: 10, rMax: 30, stepIdx: 0, title: 'B-Tree m=5, chèn 18 khóa [3, 7, 9, 23, 45, ...] — theo dõi TRÀN & SPLIT · CK201 Q15' },
          altSimConfigs: [
            { label: '📝 CK201 Q15 (m=5)', cfg: { mode: 'btree', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56', del: '', rMin: 10, rMax: 30, stepIdx: 0, title: 'B-Tree m=5, chèn 18 khóa — theo dõi TRÀN & SPLIT · CK201 Q15' } },
            { label: '⚡ Split nhanh (m=3)', cfg: { mode: 'btree', order: 3, insert: '10,20,30,40,50,60,70', del: '', rMin: 10, rMax: 50, stepIdx: 0, title: 'B-Tree m=3 chèn [10..70] — Split dây chuyền lên gốc!' } }
          ],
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
            "Xóa trên B-Tree chỉ là tấm gương soi ngược của Chèn: nếu Chèn sợ *tràn* (Overflow) phải tách, thì Xóa sợ **hụt dưới mức tối thiểu (Underflow: $< \\lceil m/2 \\rceil - 1$ khóa)**.\n\nVí như rút hồ sơ khỏi một kệ tủ có quy định mức tối thiểu: nếu vẫn đủ thì xong ngay; nếu hụt, ta nhìn kệ hàng xóm có dư để **mượn xoay vòng** qua nhãn ở kệ cha (**Borrow**), còn nếu hàng xóm cũng sát đáy thì **gom 3 mảnh** lại làm một (**Merge**)!\n\n### 3 bước xóa khóa `k` trên B-Tree bậc `m`\n\n#### Bước 1: Quy việc xóa về nút lá\nNếu `k` ở nút nội, ta không rút thẳng (vì sẽ còn $t - 1$ khóa nhưng vẫn $t + 1$ con, phá luật số 5!). Hãy tìm **khóa lớn nhất của cây con trái liền kề (`Predecessor`)** — khóa này luôn nằm ở một nút lá — chép nó đè lên `k`, rồi chuyển sang xóa Predecessor đó ở lá. *(Nếu lá vẫn còn $\\ge \\lceil m/2 \\rceil - 1$ khóa $\\Rightarrow$ **Xong!**)*\n\n#### Bước 2: Mượn khóa (**Borrow / Rotation**)\nKhi nút bị Underflow, kiểm tra anh em liền kề trái/phải. Nếu có anh em **dư khóa** ($> \\lceil m/2 \\rceil - 1$), **không mượn thẳng ngang hàng** (sẽ sai thứ tự cây tìm kiếm!), mà **xoay qua cầu cha**:\n1. Kéo **khóa phân cách ở cha** xuống nút bị thiếu.\n2. Đẩy **khóa biên của anh em dư** (lớn nhất nếu mượn trái, nhỏ nhất nếu mượn phải) lên thế chỗ ở cha! *(Với nút nội, chuyển kèm nhánh con sát khóa biên đó.)*\nVì cha không mất khóa nào nên **dừng ngay!**\n\n#### Bước 3: Hợp nhất (**Merge**)\nNếu cả hai anh em đều sát đáy ($= \\lceil m/2 \\rceil - 1$ khóa), gộp 3 mảnh:\n$$\\text{[Nút thiếu]} + \\text{[Khóa phân cách Cha]} + \\text{[Nút anh em]} \\longrightarrow \\text{1 nút}$$\nTổng số khóa là $2\\lceil m/2 \\rceil - 2 \\le m - 1$ (luôn vừa khít!). Vì **cha vừa mất 1 khóa**, phải kiểm tra Underflow ngược lên cha; nếu **gốc rỗng hẳn**, bỏ gốc cũ và lấy nút vừa gộp làm gốc mới $\\Rightarrow$ **cây giảm chiều cao đi 1!**\n\n### Ví dụ minh họa Borrow & Merge (`m = 3`: min `1`, max `2`)\n*(Đối chiếu hai thao tác xóa `3` và `12` ở **Quiz B-Tree Q9** bên phải!)*\nXét 2-3 Tree hợp lệ cao 3 tầng: gốc `[10]` $\\rightarrow$ trái `[5]` (lá `[3]`, `[7, 8]`) và phải `[15]` (lá `[12]`, `[18]`).\n1. **Xóa `3` (Borrow):** `[3]` rỗng (Underflow). Anh em phải `[7, 8]` dư khóa (`2 > 1`) $\\Rightarrow$ xoay qua cầu cha `5`: kéo `5` xuống lá trái (`[5]`), đẩy `7` lên cha (`[7]`), lá phải còn `[8]`. Xong!\n2. **Xóa `12` (Merge lan lên gốc):** `[12]` rỗng; anh em phải `[18]` sát đáy (`1` khóa) $\\Rightarrow$ **Merge** `[rỗng] + [15] + [18] = [15, 18]`. Cha `[15]` giờ rỗng; anh em trái `[7]` cũng sát đáy $\\Rightarrow$ **Merge** qua gốc `10`: `[7] + [10] + [rỗng] = [7, 10]` (nhận 3 con `[5]`, `[8]`, `[15, 18]`). Gốc cũ rỗng bị bỏ $\\Rightarrow$ chiều cao giảm từ `3` xuống `2`!\n\n### Độ phức tạp & bẫy khi thi CO2003\n- Merge xấu nhất lan từ lá lên gốc $\\Rightarrow$ **$O(\\log_m n)$ Disk I/Os**.\n\n> **Bẫy hay nhầm:** Mượn ngang không qua cầu cha; quên kiểm tra Underflow ngược lên cha sau Merge (và quên hạ chiều cao khi gốc rỗng); nhầm đề dùng *Predecessor* (Max-Left) hay *Successor* (Min-Right).",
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
          simWatch: 'Cây B-Tree `m = 3` đã dựng sẵn ngay ở Bước 1! Bấm **Sau ▶** từng bước để xem trực tiếp: **Thay Max-Left Predecessor → Trạng thái THIẾU (Underflow `[∅]`) → Mượn qua Cầu Cha (Borrow) / Hợp nhất (Merge) & Hạ gốc**!',
          simConfig: { mode: 'btree', order: 3, init: '50,62,70,77,79,85,90,40,30,65', insert: '', del: '62, 77, 79', rMin: 50, rMax: 150, stepIdx: 0, title: 'B-Tree m=3 (dựng sẵn 10 khóa): xóa 62 (Borrow), 77 (Merge), 79 (Hạ gốc!)' },
          altSimConfigs: [
            { label: '✂️ Xóa 62, 77, 79 (Đủ Borrow + Merge + Hạ gốc)', cfg: { mode: 'btree', order: 3, init: '50,62,70,77,79,85,90,40,30,65', insert: '', del: '62, 77, 79', rMin: 50, rMax: 150, stepIdx: 0, title: 'B-Tree m=3: xóa 62 (Borrow), 77 (Merge), 79 (Merge lan & Hạ gốc!)' } },
            { label: '✂️ Xóa 3, 12 (Quiz Q9)', cfg: { mode: 'btree', order: 3, init: '1,2,3,4,5,6,7,8,9,10,11,12', insert: '', del: '3, 12', rMin: 5, rMax: 20, stepIdx: 0, title: 'B-Tree m=3 [1..12]: xóa 3 (Merge dây chuyền) và 12 · Quiz Q9' } }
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
            "Học xong 4 họ cây tìm kiếm, điều quan trọng nhất là biết **chọn đúng công cụ**. Hãy ví chúng như 4 phương tiện: **BST thường** như xe đạp đơn giản (dễ kẹt dốc khi dữ liệu xấu); **AVL** như xe điện tự cân bằng (ổn định mọi lúc); **Splay** như xe có ngăn đồ quen đặt sát tay (vừa lấy gì thì lần sau lấy siêu nhanh); còn **B-Tree** như đoàn tàu container chở trăm kiện một chuyến — sinh ra cho **ổ đĩa cứng**!\n\n### So sánh 4 họ cây tìm kiếm\n\n| Tiêu chí | BST thường | AVL Tree | Splay Tree | B-Tree (bậc $m$) |\n|---|---|---|---|---|\n| **Khóa / nút** | `1` | `1` | `1` | $\\lceil m/2 \\rceil - 1 \\dots m - 1$ |\n| **Tìm/Chèn/Xóa (Worst)** | $O(n)$ (xiên) | **$O(\\log n)$** chặt | $O(n)$ lẻ / **$O(\\log n)$ amortized** | **$O(\\log_m n)$ I/Os** |\n| **Bộ nhớ cân bằng** | Không | `height` / nút | **Không** | Không (tự cân bằng tầng) |\n| **Thế mạnh số 1** | Đơn giản nhất | Đọc nhiều trên RAM, độ trễ chặt | Truy cập lặp lại cục bộ (Cache, GC) | **Đĩa cứng, DB Index (B+Tree)** |\n\n*Giải thích nhanh:* **$O(\\log n)$ amortized (khấu hao)** nghĩa là dù 1 thao tác lẻ đôi khi mất $O(n)$, chuỗi $k$ thao tác liên tiếp vẫn chỉ tốn tối đa $O(k \\log n)$ — trung bình rất nhanh!\n\n### Tại sao CSDL thực tế dùng **B+Tree**?\nCác hệ quản trị CSDL như **MySQL InnoDB, SQLite** dùng **B+Tree** — biến thể cải tiến của B-Tree:\n1. Đưa toàn bộ dữ liệu xuống tầng lá (nút nội chỉ giữ khóa dẫn đường nên chứa được nhiều nhánh hơn nữa).\n2. Nối mọi lá thành **Danh sách liên kết đôi (Doubly Linked List)** $\\Rightarrow$ truy vấn khoảng `BETWEEN a AND b` chỉ cần tìm điểm đầu rồi trượt ngang siêu tốc!\n\n### Ví dụ tổng hợp (`btree_range_sum.cpp` — CK201 Q15)\nĐôi khi đề thi yêu cầu duyệt toàn cây lọc các nút có tổng khóa nằm trong `[a, b]` và kiểm chứng $\\text{maxKeys}(H) = m^H - 1$. Xét B-Tree bậc **`m = 4`** cao `h = 2` (tối đa $4^2 - 1 = 15$ khóa):\n- Gốc `[20]` (tổng `20`), lá trái `[5, 10]` (tổng `15`), lá phải `[30, 40, 50]` (tổng `120`).\n- Tổng `6` khóa ($\\le 15$, hợp lệ!). Lọc tổng $\\in [15, 25]$ sẽ trả về `[5, 10]` và `[20]`. *(Xem hộp tóm tắt dưới sơ đồ `m = 4` bên phải!)*\n\n### Độ phức tạp & bẫy khi thi CO2003\n- Tìm 1 khóa mất $O(\\log_m n)$, nhưng **duyệt lọc toàn cây** như `btree_range_sum.cpp` phải ghé mọi nút nên tốn **$O(N_{\\text{nodes}})$**.\n\n> **Bẫy hay nhầm:** Nghĩ rằng B-Tree luôn nhanh hơn AVL ngay cả trên RAM (sai! dữ liệu nhỏ trong RAM thì dịch mảng trong nút B-Tree tốn công hơn AVL), hoặc nhầm `maxKeys(H)` với số nút tối đa.",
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
          simConfig: { mode: 'btree', order: 4, insert: '10,20,30,40,50,60,70,80,90,100,15,25,35', del: '30, 60', rMin: 30, rMax: 100, stepIdx: 0, title: 'B-Tree m=4 chèn [10..100, 15, 25, 35], xóa 30 & 60' },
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
            "Hãy hình dung **phòng cấp cứu bệnh viện**: bệnh nhân không khám theo thứ tự *\"ai tới trước khám trước\"* (`Queue` thường), mà bác sĩ luôn gọi người **nguy kịch nhất** (độ ưu tiên cao nhất) vào trước! Bài toán liên tục thêm phần tử mới và luôn rút phần tử ưu tiên nhất gọi là **Hàng đợi Ưu tiên (Priority Queue)**.\n\nVới mảng thường, ta luôn bị kẹt:\n- **Mảng chưa sắp:** thêm $O(1)$, nhưng rút Max phải quét cả mảng mất **$O(n)$**.\n- **Mảng đã sắp:** rút Max $O(1)$, nhưng chèn mới phải dời chỗ mất **$O(n)$**.\n\n**Binary Heap** phá vỡ thế kẹt: cả thêm lẫn rút đều **$O(\\log n)$**, xem Max/Min **$O(1)$**, và **không tốn 1 byte con trỏ `left/right` nào**!\n\n### Hai tính chất bắt buộc của Binary Heap\n1. **Hình dáng — Complete Binary Tree (Cây nhị phân hoàn chỉnh):**\n   Mọi tầng trên đều lấp kín 100%, riêng tầng cuối **dồn sát từ trái sang phải**, không có lỗ trống! Nhờ vậy ta đánh số từng nút theo từng tầng bắt đầu từ **`0`** (**0-indexed**) để nén gọn vào mảng `a[0..n-1]`:\n   - **Cha của `i` (`i > 0`):** $\\lfloor (i - 1) / 2 \\rfloor$\n   - **Con trái của `i`:** $2i + 1$ · **Con phải của `i`:** $2i + 2$\n   - **Nút nội cuối cùng (còn có con):** $\\lfloor n / 2 \\rfloor - 1$ (từ $\\lfloor n / 2 \\rfloor$ đến $n - 1$ toàn là lá!).\n\n2. **Thứ tự (Heap Order):**\n   - **Max-Heap:** `a[cha] >= a[con]` (Max luôn ở gốc `a[0]`).\n   - **Min-Heap:** `a[cha] <= a[con]` (Min luôn ở gốc `a[0]`).\n\n### Ví dụ ánh xạ mảng `[0]..[5]` sang cây\nXét Max-Heap `a = [99, 66, 59, 57, 55, 13]` (`n = 6`, đối chiếu sơ đồ cây và dải mảng bên phải):\n- `[0] = 99` có con trái `[1] = 66`, con phải `[2] = 59`.\n- `[1] = 66` có con trái `[3] = 57`, con phải `[4] = 55`.\n- `[2] = 59` có con trái `[5] = 13` (không có con phải vì `2*2+2 = 6 >= n`).\n- Kiểm chứng ngược: cha của `[5]` (`13`) là $\\lfloor (5 - 1)/2 \\rfloor = \\lfloor 4/2 \\rfloor = [2]$ (`59`)! Nút nội cuối cùng là $\\lfloor 6/2 \\rfloor - 1 = 2$.\n\n### Kiểm tra Max-Heap (`heap_validate.cpp`)\nChỉ cần lặp `i` từ `0` đến `⌊n/2⌋ - 1` (bỏ qua lá!), kiểm tra `left < n ⇒ a[i] >= a[left]` và `right < n ⇒ a[i] >= a[right]`.\n- **Độ phức tạp:** Thời gian **$O(n)$**, Bộ nhớ phụ **$O(1)$**.\n\n> **Bẫy hay nhầm (CO2003):**\n> - **Heap KHÔNG phải BST!** Con trái không cần `<` con phải (`a[3] = 57 > a[4] = 55` vẫn hoàn toàn hợp lệ!).\n> - **Nhầm công thức `0-indexed` với `1-indexed`** (`i/2`, `2i`, `2i+1` là khi đếm từ `1`).\n> - Quên điều kiện `right < n` ở nút nội cuối cùng khi kiểm tra Heap.",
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
          simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '99,66,59,57,55,13', ops: '', title: 'Max-Heap [99, 66, 59, 57, 55, 13] song song mảng [0..5]' },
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
            "Toàn bộ sức mạnh của Binary Heap gói gọn trong **2 phép toán nguyên tử**: **`ReHeapUp`** (nổi lên khi `push`) và **`ReHeapDown`** (chìm xuống khi `pop`).\n\nHãy ví Max-Heap như sơ đồ nhân sự (sếp luôn giỏi hơn cấp dưới):\n- **Tuyển người mới (`push`):** xếp vào ghế cuối cùng cho ngay ngắn, nếu giỏi hơn sếp trực tiếp thì đổi ghế leo lên dần cho tới khi gặp sếp giỏi hơn (hoặc lên ghế đỉnh `[0]`).\n- **Giám đốc nghỉ việc (`pop`):** không để trống ghế `[0]`, tạm đưa người ở ghế cuối lên ngồi giữ nguyên đội hình Complete, rồi so tài dần với cấp dưới để chìm xuống đúng chỗ!\n\n### 1. Chèn `push(val)` → `ReHeapUp(n - 1)`\n1. Đặt `val` vào cuối mảng `a[n]`, tăng `n++` (bảo toàn tính Complete!).\n2. Lặp khi `i > 0`: tính `parent = ⌊(i - 1) / 2⌋`. Với Max-Heap, nếu `a[i] > a[parent]` thì đổi chỗ và đặt `i = parent`; ngược lại dừng!\n\n**Ví dụ khớp Quiz Bảo Duy Q1:** Từ `[99, 66, 59, 57, 55, 13]` (`n = 6`), gọi **`push(67)`**:\n- Gắn `67` vào `[6]` $\\rightarrow$ `[99, 66, 59, 57, 55, 13, 67]`.\n- Cha của `[6]` là `[2] = 59`: thấy `67 > 59` $\\Rightarrow$ đổi chỗ $\\rightarrow$ `[99, 66, 67, 57, 55, 13, 59]`.\n- Cha của `[2]` là `[0] = 99`: thấy `67 <= 99` $\\Rightarrow$ **Dừng!**\n\n### 2. Rút gốc `pop()` → `ReHeapDown(0)`\n1. Đưa cuối mảng `a[n - 1]` lên thế chỗ `a[0]`, giảm `n--`.\n2. Lặp khi còn con trái (`2*i + 1 < n`): tìm **con LỚN NHẤT** giữa trái và phải (nhớ kiểm tra `right < n`). Nếu `a[i] < a[largestChild]` thì đổi chỗ và chìm tiếp; ngược lại dừng!\n\n> **Tại sao phải đổi với con LỚN NHẤT (Max-Heap)?** Nếu `13` có hai con `66` và `59` mà lỡ đổi với con nhỏ hơn `59`, thì `59` lên làm cha của `66` — lập tức `59 < 66`, phá hỏng ngay Max-Heap! Đổi với con lớn nhất đảm bảo người lên làm cha luôn thắng cả anh em của nó.\n\n**Ví dụ 2 lần `pop()` liên tiếp trên `[99, 66, 67, 57, 55, 13, 59]`** *(bấm thử **CK202 DT Q6** bên phải để xem hoạt ảnh!)*:\n- **`pop` #1** (lấy `99`): đưa `59` lên `[0]`, `n = 6` $\\rightarrow$ `[59, 66, 67, 57, 55, 13]`. Con lớn nhất của `[0]` là `[2] = 67` $\\Rightarrow$ đổi chỗ $\\rightarrow$ `[67, 66, 59, 57, 55, 13]`. Tại `[2]`, `59 >= 13` $\\Rightarrow$ **Dừng!**\n- **`pop` #2** (lấy `67`): đưa `13` lên `[0]`, `n = 5` $\\rightarrow$ `[13, 66, 59, 57, 55]`. Đổi `13` với con lớn nhất `[1] = 66` $\\rightarrow$ `[66, 13, 59, 57, 55]`, rồi đổi `13` với `[3] = 57` $\\rightarrow$ **`[66, 57, 59, 13, 55]`**!\n\n### Độ phức tạp & bẫy khi thi CO2003\n- Cây cao $\\lfloor \\log_2 n \\rfloor$ nên `push` và `pop` đều tốn **$O(\\log n)$**, bộ nhớ phụ **$O(1)$** (dùng vòng lặp).\n\n> **Bẫy hay nhầm:** Quên giảm `n--` trước khi kiểm tra `child < n` trong `ReHeapDown` (kéo nhầm phần tử vừa xóa quay lại!), hoặc đổi với con trái thay vì con lớn nhất.",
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
          simWatch: 'Chạy từng bước **`push 67` vào Max-Heap `[99, 66, 59, 57, 55, 13]`** (Quiz Bảo Duy Q1): xem `67` gắn vào cuối `[6]` rồi `ReHeapUp` đổi chỗ với `59`! Sau đó bấm nút thử **2 lần `pop` (CK202 DT Q6)** để xem `ReHeapDown`!',
          simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '99,66,59,57,55,13', ops: 'push 67', stepIdx: 0, title: 'Chèn 67 (ReHeapUp) vào Max-Heap [99, 66, 59, 57, 55, 13] · Quiz Q1' },
          altSimConfigs: [
            { label: '⬆️ ReHeapUp (push 67)', cfg: { mode: 'heap', type: 'max', build: 'given', arr: '99,66,59,57,55,13', ops: 'push 67', stepIdx: 0, title: 'ReHeapUp: Chèn 67' } },
            { label: '⬇️ ReHeapDown (2× pop)', cfg: { mode: 'heap', type: 'max', build: 'given', arr: '25,14,16,13,10,8,12', ops: 'pop, pop', stepIdx: 0, title: 'Max-Heap [25, 14, 16, 13, 10, 8, 12]: pop 2 lần · CK202 Q6' } }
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
          subtitle: 'Định nghĩa tường minh cả 2 thuật toán dựng Heap — rồi mới so sánh vì sao Floyd NHANH HƠN và KHÁC hình dáng',
          narrative:
            "Ở Chặng 2 ta đã biết **`push` (`ReHeapUp`)** và **`pop` (`ReHeapDown`)** trên một Heap **có sẵn**. Giờ ta đối mặt bài toán **BuildHeap (Dựng Heap / Heapify):** *Cho trước một mảng `a[0..n-1]` hoàn toàn lộn xộn (chưa thỏa thứ tự Heap), làm sao biến nó thành một **Max-Heap** (hoặc Min-Heap) hợp lệ?*\n\nChú ý: bản thân mảng `a[0..n-1]` đã **tự động có hình dáng Complete Binary Tree** rồi (nhờ công thức cha–con `2i+1`, `2i+2`), thứ duy nhất còn thiếu là **thứ tự Heap Order (`cha >= con`)**. Có **2 thuật toán hoàn toàn khác nhau** để giải bài toán này:\n\n---\n\n### 1. Cách 1 — Chèn tuần tự (*Sequential Insert* / Top-Down — Williams)\n- **Ý tưởng:** Xem như bắt đầu từ một **Heap rỗng**, sau đó lần lượt \"nạp\" từng phần tử `a[0], a[1], ..., a[n-1]` vào Heap bằng đúng phép **`push()`** đã học ở Chặng 2.\n- **Cách làm từng bước (duyệt xuôi `k = 0 → n - 1`):**\n  1. Sau vòng `k - 1`, đoạn đầu **`a[0..k-1]`** đã là một Max-Heap hợp lệ.\n  2. Ở bước `k`, ta thêm phần tử `a[k]` vào cuối đoạn Heap hiện tại (chính tại vị trí `k`, **không cần cấp mảng mới**!).\n  3. Gọi **`reHeapUp(a, k)`**: nếu `a[k]` lớn hơn cha `(k-1)/2` thì đổi chỗ, lặp lại leo dần lên trên cho tới khi `a[idx] <= a[parent]` hoặc chạm gốc `0`.\n- **Tại sao tốn $O(n \\log n)$?** Tầng càng sâu càng đông nút! Với `n` phần tử, có tới **~`n/2` nút nằm ở tầng lá**, và mỗi nút khi được chèn vào cuối đều có thể phải **leo ngược lên tận gốc** qua `⌊log₂ k⌋` tầng. Tổng chi phí xấu nhất xấp xỉ $\\sum_{k=1}^{n} \\log_2 k = \\log_2(n!) = \\mathbf{O(n \\log n)}$.\n\n### 2. Cách 2 — Thuật toán Floyd (*Bottom-Up BuildHeap* / `heapify`)\n- **Ý tưởng:** Thay vì nhặt từng phần tử nạp lại từ rỗng, Floyd **để nguyên toàn bộ cây** và sửa dần **từ dưới đáy đi lên gốc**. Hãy nhớ một sự thật cực quan trọng: **mỗi nút lá không có con nên tự nó ĐÃ là một Max-Heap hợp lệ cỡ 1!** Trên mảng 0-indexed `n` phần tử, mọi chỉ số từ **`⌊n/2⌋` đến `n - 1`** đều là lá — ta **không cần đụng tới chúng**!\n- **Cách làm từng bước (duyệt ngược `i = ⌊n/2⌋ - 1 → 0`):**\n  1. Xuất phát từ **nút nội cuối cùng** `i = ⌊n/2⌋ - 1` (nút cuối cùng vẫn còn con), đi lùi dần về gốc `i = 0`.\n  2. **Bất biến trước khi xử lý `i`:** Nhờ đi từ dưới lên, cả **hai cây con trái (`2i+1`) và phải (`2i+2`) đều ĐÃ là Max-Heap hợp lệ** từ các bước trước đó!\n  3. Gọi **`reHeapDown(a, n, i)`**: nếu `a[i]` nhỏ hơn con lớn nhất thì đổi chỗ và cho `a[i]` chìm xuống cho tới khi yên vị. Gộp nút `i` + 2 Heap con hợp lệ ⇒ **cả cây con gốc `i` trở thành Max-Heap!**\n- **Tại sao BẮT BUỘC đi ngược (`n/2 - 1 → 0`), KHÔNG được đi xuôi (`0 → n/2 - 1`)?**\n  Hãy thử phản ví dụ nhỏ nhất **`[1, 2, 3, 4]`** nếu đi xuôi:\n  - `i = 0` (`1`, con `2, 3`): đổi `1 ↔ 3` ⇒ `[3, 2, 1, 4]` (số `4` nằm tít dưới lá nên gốc `0` chẳng hề hay biết!).\n  - `i = 1` (`2`, con `4`): đổi `2 ↔ 4` ⇒ **`[3, 4, 1, 2]`** — **SAI!** (`3 < 4` vi phạm Max-Heap!).\n  Đi ngược đảm bảo khi đến `i`, số lớn nhất của hai nhánh con luôn đã nổi sẵn ngay tại `2i+1` và `2i+2`!\n\n### 3. Chứng minh trực giác: Vì sao Floyd chỉ tốn $O(n)$?\nTrái ngược với Chèn tuần tự (tầng đông nhất phải *leo lên xa nhất*), ở Floyd **tầng đông nhất lại nằm sát đáy nên chìm ÍT nhất**:\n- **50% số nút (lá):** chìm tối đa **`0` bước**.\n- **25% số nút (sát lá):** chìm tối đa **`1` bước**.\n- **12.5% số nút:** chìm tối đa **`2` bước**... *(chỉ duy nhất 1 nút gốc mới có thể chìm `⌊log₂ n⌋` bước!)*.\n\nCộng tổng số bước xấu nhất:\n$$n \\sum_{k=1}^{\\infty} \\frac{k}{2^{k+1}} = n \\cdot 1 = \\mathbf{O(n)}$$\n\n### 4. Đối chiếu trực tiếp từng bước trên `[1, 2, 3, 4, 5, 6, 7]` (`n = 7`)\n**Cách 1 — Chèn tuần tự (`push` từng số từ `k = 0..6`, dùng `ReHeapUp`):**\n- `push 1`: `[1]` *(0 swap)* · `push 2`: `[2, 1]` *(1)* · `push 3`: `[3, 1, 2]` *(1)*.\n- `push 4`: `[4, 3, 2, 1]` *(2)* · `push 5`: `[5, 4, 2, 1, 3]` *(2)*.\n- `push 6`: `[6, 4, 5, 1, 3, 2]` *(2)* · `push 7`: **`[7, 4, 6, 1, 3, 2, 5]`** *(2)*.\n- **Tổng: `10` swaps!**\n\n**Cách 2 — Floyd BuildHeap (`i` lùi từ `⌊7/2⌋ - 1 = 2` về `0`, dùng `ReHeapDown`):**\n- `i = 2` (`3`, con `6, 7`): đổi `3 ↔ 7` ⇒ `[1, 2, 7, 4, 5, 6, 3]` *(1 swap)*.\n- `i = 1` (`2`, con `4, 5`): đổi `2 ↔ 5` ⇒ `[1, 5, 7, 4, 2, 6, 3]` *(1 swap)*.\n- `i = 0` (`1`, con `5, 7`): đổi `1 ↔ 7`, rồi tại `[2]` đổi `1 ↔ 6` ⇒ **`[7, 5, 6, 4, 2, 1, 3]`** *(2 swaps)*.\n- **Tổng: `4` swaps!**\n\n*(Thử ngay với mảng 11 phần tử `[1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15]` ở mô phỏng bên phải: Floyd đi từ `i = 4 → 0` chỉ tốn **8 swaps** ra `[15, 13, 11, 8, 6, 5, 10, 4, 7, 3, 1]`!)*\n\n### 5. Độ phức tạp & bẫy khi thi CO2003\n| Tiêu chí | Chèn tuần tự (Top-Down) | Floyd BuildHeap (Bottom-Up) |\n| :--- | :---: | :---: |\n| **Phép sửa dùng** | `ReHeapUp(k)` (`k = 0 → n-1`) | `ReHeapDown(i)` (`i = ⌊n/2⌋-1 → 0`) |\n| **Thời gian xấu nhất** | **$O(n \\log n)$** | **$O(n)$** |\n| **Bộ nhớ phụ** | $O(1)$ (tại chỗ) | $O(1)$ (tại chỗ) |\n| **Dùng khi nào?** | Nhận luồng phần tử **đến từng cái một** | Có **sẵn cả mảng** đầu vào |\n\n> **Cảnh báo thi cử:** Cả hai thuật toán đều cho ra Max-Heap **hợp lệ**, nhưng **KHÔNG nhất thiết giống nhau từng ô mảng**! Hãy đọc kỹ đề hỏi *\"chèn từng phần tử vào heap rỗng\"* (**Cách 1 — `ReHeapUp`**, CK201 Q7–9) hay *\"xây dựng heap / heapify $O(n)$\"* (**Cách 2 — Floyd `ReHeapDown`**, CK231 Q13).",
          codeTitle: 'build_heap_compare.cpp — Chèn tuần tự O(n log n) vs Floyd O(n)',
          codeComplexity: 'Sequential: O(n log n) · Floyd: O(n) · Space O(1)',
          code:
            '// Cách 1: Chèn tuần tự (Top-Down) — O(n log n)\n' +
            'void buildMaxHeapSequential(vector<int>& a) {\n' +
            '  int n = a.size();\n' +
            '  for (int k = 1; k < n; k++) {\n' +
            '    reHeapUp(a, k);      // Xem a[0..k-1] là Heap, nổi a[k] lên đúng chỗ\n' +
            '  }\n' +
            '}\n\n' +
            '// Cách 2: Thuật toán Floyd (Bottom-Up) — O(n)\n' +
            'void buildMaxHeapFloyd(vector<int>& a) {\n' +
            '  int n = a.size();\n' +
            '  // Toàn bộ chỉ số từ n/2 .. n-1 đều là lá -> đã là Heap sẵn!\n' +
            '  for (int i = n / 2 - 1; i >= 0; i--) {\n' +
            '    reHeapDown(a, n, i); // 2 cây con đã là Heap => gộp thành Heap gốc i\n' +
            '  }\n' +
            '}',
          codeNotes: [
            { tag: 'Cách 1 (Top-Down)', text: '`k = 0` (1 phần tử) tự là Heap sẵn nên vòng lặp bắt đầu từ `k = 1`, mỗi bước mở rộng thêm 1 phần tử rồi gọi `reHeapUp(a, k)`.' },
            { tag: 'Cách 2 (CK231 Q13)', text: 'Mảng 11 phần tử `[1,3,5,4,6,11,10,8,7,13,15]` bắt đầu tại `i = ⌊11/2⌋ - 1 = 4` (`a[4]=6`), bước 2 tại `i = 3` (`a[3]=4`) → kết quả `[15,13,11,8,6,5,10,4,7,3,1]` (8 swaps)!' }
          ],
          simWatch: 'Chạy **Floyd Build Max-Heap O(n)** cho mảng **`[1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15]`** (CK231 Q13), rồi bấm nút **So sánh Chèn tuần tự** ngay phía trên để tận mắt thấy cùng 1 mảng đầu vào nhưng **2 cách cho 2 mảng kết quả và số Swap hoàn toàn khác nhau**!',
          simConfig: { mode: 'heap', type: 'max', build: 'floyd', arr: '1,3,5,4,6,11,10,8,7,13,15', ops: '', stepIdx: 0, title: 'Floyd Build Max-Heap O(n) trên dãy [1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15] · CK231 Q13' },
          altSimConfigs: [
            { label: '⚡ Floyd O(n) (CK231 Q13)', cfg: { mode: 'heap', type: 'max', build: 'floyd', arr: '1,3,5,4,6,11,10,8,7,13,15', ops: '', stepIdx: 0, title: 'Floyd Build Max-Heap O(n) trên [1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15]' } },
            { label: '➕ Chèn tuần tự O(n log n)', cfg: { mode: 'heap', type: 'max', build: 'sequential', arr: '1,3,5,4,6,11,10,8,7,13,15', ops: '', stepIdx: 0, title: 'Chèn tuần tự Max-Heap trên [1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15]' } },
            { label: '📝 CK201 Q7–9 (Chèn + Pop)', cfg: { mode: 'heap', type: 'max', build: 'sequential', arr: '5,10,8,3,2,14,12,13', ops: 'pop', stepIdx: 0, title: 'Chèn tuần tự [5, 10, 8, 3, 2, 14, 12, 13] rồi pop×1 · CK201 Q7–9' } }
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
            "Ở phòng cấp cứu, đôi khi một bệnh nhân **giữa hàng** rời đi (`deleteAt`), hoặc tình trạng thay đổi đột ngột (`replace`). Tận dụng `pop` lặp lại, ta còn có thuật toán sắp xếp tại chỗ kinh điển: **Heap Sort**!\n\n### 1. Xóa tại vị trí bất kỳ `deleteAt(idx)` (CK231 Q12)\n1. Nếu `idx == n - 1`, chỉ cần giảm `n--`. Ngược lại, đưa cuối mảng **`a[n - 1]` đè vào `a[idx]`**, rồi giảm `n--`.\n2. **Chi tiết cực dễ sai — kiểm tra cả 2 chiều!** Phần tử cuối mới đưa vào giữa cây có thể **lớn hơn cha** hoặc **nhỏ hơn con** của `idx`:\n   - Nếu `idx > 0 && a[idx] > a[(idx - 1) / 2]` $\\Rightarrow$ gọi **`ReHeapUp(idx)`**.\n   - Ngược lại $\\Rightarrow$ gọi **`ReHeapDown(idx)`**.\n*(Nếu xóa theo giá trị `delval x`, phải tìm `idx` mất $O(n)$ trước rồi mới gọi `deleteAt(idx)`.)*\n\n**Ví dụ cần `ReHeapUp`:** Max-Heap `[50, 20, 40, 10, 15, 30, 35]`, xóa `[3] = 10`: đưa `35` vào `[3]` $\\rightarrow$ `[50, 20, 40, 35, 15, 30]`. Vì `35 > cha [1] = 20`, phải gọi **`ReHeapUp(3)`** $\\rightarrow$ `[50, 35, 40, 20, 15, 30]`!\n\n### 2. Thay khóa `replace(idx, newVal)` (CK182 D3)\nLưu `oldVal = a[idx]`, gán `a[idx] = newVal`. Trên **Max-Heap**: `newVal > oldVal` $\\Rightarrow$ **`ReHeapUp(idx)`**; `newVal < oldVal` $\\Rightarrow$ **`ReHeapDown(idx)`** *(Min-Heap thì đảo chiều)*.\n- Ví dụ trên `[29, 20, 18, 12, 15, 7]`, gọi `replace(3, 25)`: vì `25 > 12`, gọi `ReHeapUp(3)` đổi `25` $\\leftrightarrow$ `20` $\\rightarrow$ `[29, 25, 18, 20, 15, 7]`.\n\n### 3. Pop tham lam (`CK201 Q16`) & Heap Sort 2 pha\n- Mô phỏng **CK201 Q16** bên phải rút liên tiếp tối đa $m$ phần tử sao cho tổng $\\le 70$: lấy `29 + 20 + 18 = 67 <= 70` (phần tử kế vượt `70`) $\\Rightarrow$ **`m = 3`**!\n- **Heap Sort (In-place — $O(n \\log n)$ time, $O(1)$ space):**\n  1. **Pha 1:** Dựng **Max-Heap** bằng Floyd BuildHeap ($O(n)$) *(sắp tăng dần cần Max-Heap để đẩy số lớn nhất về cuối!)*.\n  2. **Pha 2:** Lặp `end` từ `n - 1` về `1`: đổi `a[0]` với `a[end]`, rồi gọi **`ReHeapDown(a, end, 0)`** trên phần chưa sắp dài `end`.\n\n**Minh họa `[4, 1, 7, 3]`:** Floyd $\\rightarrow$ `[7, 3, 4, 1]` $\\rightarrow$ đổi `7`↔`1`, down(3): `[4, 3, 1 | 7]` $\\rightarrow$ đổi `4`↔`1`, down(2): `[3, 1 | 4, 7]` $\\rightarrow$ đổi `3`↔`1`, down(1): **`[1, 3, 4, 7]`**!\n\n### Độ phức tạp & bẫy khi thi CO2003\n- `deleteAt` / `replace`: **$O(\\log n)$** (`delval`: $O(n)$).\n- **Heap Sort:** luôn **$O(n \\log n)$** kể cả tệ nhất, bộ nhớ **$O(1)$**, nhưng **không ổn định (*unstable*)** vì đổi xa làm xáo trộn thứ tự các phần tử bằng nhau!\n\n> **Bẫy hay nhầm:** Quên `ReHeapUp` trong `deleteAt`, hoặc truyền nhầm `n` thay vì `end` vào `ReHeapDown` trong Heap Sort (kéo ngược số đã sắp trở lại Heap!).",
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
          simWatch: 'Xem **Max-Heap `[29, 20, 10, 15, 18, 9, 5, 13, 2, 4, 15]`** (CK201 Q16: Pop liên tiếp tối đa $m$ phần tử sao cho tổng $\\le 70$: lấy `29 + 20 + 18 = 67` ⇒ $m = 3$), rồi bấm nút thử **`delval 12`** và **`replace`**!',
          simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '29,20,10,15,18,9,5,13,2,4,15', ops: 'pop, pop, pop', stepIdx: 0, title: 'Max-Heap [29, 20, 10, 15, 18, 9, 5, 13, 2, 4, 15]: pop 3 lần (tổng 67) · CK201 Q16' },
          altSimConfigs: [
            { label: '🎯 CK201 Q16 (3× pop)', cfg: { mode: 'heap', type: 'max', build: 'given', arr: '29,20,10,15,18,9,5,13,2,4,15', ops: 'pop, pop, pop', stepIdx: 0, title: 'Max-Heap [29, 20, 10, 15, 18, 9, 5, 13, 2, 4, 15]: pop×3 · CK201 Q16' } },
            { label: '✂️ Min-Heap delval 12', cfg: { mode: 'heap', type: 'min', build: 'floyd', arr: '36,12,20,5,18,25,8', ops: 'delval 12', stepIdx: 0, title: 'Min-Heap (Floyd) [36, 12, 20, 5, 18, 25, 8]: delval 12 · CK231 Q12' } },
            { label: '🔄 Replace key (CK182 D3)', cfg: { mode: 'heap', type: 'max', build: 'given', arr: '50,30,40,10,20,35,25', ops: 'replace 3 45, replace 1 5', stepIdx: 0, title: 'Max-Heap [50, 30, 40, 10, 20, 35, 25]: replace 3→45, 1→5 · CK182 D3' } }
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
            "Viết tay `ReHeapUp/Down` giúp bạn hiểu tận gốc Binary Heap, còn khi lập trình thực tế hay thi code, C++ STL có sẵn lớp **`std::priority_queue`** (thư viện `<queue>`). Đây chính là \"động cơ\" nối thẳng sang **Bài 9 (Đồ thị)**!\n\n### 1. Cú pháp `std::priority_queue` (`stl_min_heap.cpp`)\n5 thao tác cốt lõi: `push(x)` ($O(\\log n)$), `pop()` ($O(\\log n)$), `top()` ($O(1)$), `empty()`, `size()`.\n- **Mặc định là Max-Heap** (số lớn nhất ở `top()`).\n- Muốn **Min-Heap** (nhỏ nhất ở `top()` — dùng cho Prim & Dijkstra!), phải truyền đủ **3 tham số**: kiểu phần tử, container `vector<T>`, và bộ so sánh (**comparator**) `greater<T>`:\n\n```cpp\npriority_queue<int> maxPQ;                             // Mặc định: Max-Heap\npriority_queue<int, vector<int>, greater<int>> minPQ;  // Min-Heap chuẩn!\n\nusing PII = pair<int, int>; // (trọng số, đỉnh) cho Prim & Dijkstra\npriority_queue<PII, vector<PII>, greater<PII>> edgePQ;\n```\n\n*Mẹo nhớ:* trong STL, bộ so sánh trả về `true` nghĩa là phần tử đầu \"kém ưu tiên hơn\" nên chìm xuống dưới. Với `greater<int>` (`a > b`), số lớn bị đẩy xuống đáy $\\Rightarrow$ **số nhỏ nhất nổi lên `top()`**!\n\n**Ví dụ nhanh:** Đẩy dãy trọng số `[7, 3, 9, 1, 5]` vào `minPQ` (như sơ đồ bên phải), `top()` luôn giữ **`1`**, và các lần `pop` liên tiếp nhả ra đúng thứ tự tăng dần: **`1, 3, 5, 7, 9`**.\n\n### 2. \"Động cơ tăng tốc\" cho Prim & Dijkstra\nCả **Prim** và **Dijkstra** đều liên tục hỏi: *\"Trong các đỉnh chưa chốt, đỉnh nào có trọng số / khoảng cách NHỎ NHẤT?\"*\n- **Quét mảng thường:** $V$ vòng lặp, mỗi vòng quét $V$ đỉnh $\\Rightarrow$ **$O(V^2)$**. Với bản đồ 1 triệu giao lộ ($V = 10^6$), $V^2 = 10^{12}$ phép toán — quá chậm!\n- **Dùng Min-Heap:** mỗi đỉnh và mỗi cạnh có thể đẩy thêm 1 mục vào Heap (tối đa $O(V + E)$ thao tác), mỗi thao tác $O(\\log V)$ (vì $\\log E \\le \\log V^2 = 2 \\log V$) $\\Rightarrow$ giảm còn **$O((V + E) \\log V)$**, nhanh hơn hàng chục nghìn lần trên đồ thị thưa!\n\n> **Bẫy hay nhầm (C++ & CO2003):**\n> - Viết thiếu `vector<int>` thành `priority_queue<int, greater<int>>` sẽ **lỗi biên dịch**.\n> - `pq.pop()` trả về `void` — luôn lấy `pq.top()` trước khi `pop()`.\n> - **Bỏ qua bản ghi cũ (*lazy deletion*):** STL không có `decreaseKey` tại chỗ nên ta cứ đẩy cặp mới nhỏ hơn vào Heap; khi rút trúng cặp cũ có `d > dist[v]` thì bỏ qua (`continue`).\n> - Trên **đồ thị cực dày ($E \\approx V^2$)**, mảng thường $O(V^2)$ có thể còn nhỉnh hơn $O(V^2 \\log V)$!",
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
          simConfig: { mode: 'heap', type: 'min', build: 'floyd', arr: '6,5,4,3,2,2,2,1,1', ops: 'pop, pop', stepIdx: 0, title: 'Floyd Build Min-Heap từ [6, 5, 4, 3, 2, 2, 2, 1, 1] rồi pop×2' },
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
            "Ở các bài trước, **Cây** chỉ có 1 gốc, mỗi nút 1 cha và không bao giờ có vòng lặp. Nhưng đời thực phức tạp hơn nhiều: bản đồ giao thông có ngã tư, đường vòng, đường một chiều kèm khoảng cách khác nhau; mạng xã hội thì ai cũng kết bạn tự do. **Đồ thị (Graph)** chính là sự tổng quát hóa tối thượng của Cây!\n\n### Định nghĩa cơ bản $G = (V, E)$\nMột đồ thị gồm tập **đỉnh** $V$ (các đối tượng: giao lộ, môn học, người dùng) và tập **cạnh/cung** $E$ (mối liên kết giữa 2 đỉnh). Có 2 cách phân loại chính:\n- **Vô hướng** (liên kết 2 chiều: `A—B`, như bạn bè Facebook) vs **Có hướng** (mũi tên 1 chiều: `A→B`, như nút *Follow*).\n- **Không trọng số** vs **Có trọng số** (mỗi cạnh gắn thêm khoảng cách, thời gian hoặc chi phí).\n- **Đồ thị đơn (*Simple Graph*):** không có **khuyên** (cạnh tự nối 1 đỉnh với chính nó) và không có **đa cạnh** (nhiều cạnh nối cùng 1 cặp đỉnh).\n- **Chu trình (*Cycle*):** đường đi khép kín quay về đỉnh xuất phát (không lặp cạnh). **Liên thông (*Connected*):** mọi cặp đỉnh đều đi tới được nhau; nếu bị tách thành nhiều cụm rời thì mỗi cụm là 1 **Thành phần liên thông**.\n- **Bậc (`deg(u)`)** là số cạnh nối với `u`. Đồ thị **thưa** có $E \\ll V^2$ (đa số thực tế); **dày** có $E \\approx V^2$.\n\n### Ma trận kề vs Danh sách kề\nXét đồ thị vô hướng 4 đỉnh gồm các cạnh `A—B`, `A—C`, `B—D`, `C—D` (kề xếp theo bảng chữ cái giống đồ thị 7 đỉnh `A..G` bên phải):\n\n**1. Ma trận kề (`adj[V][V]`):** bảng vuông $|V| \\times |V|$; ô là `1` (hoặc trọng số `w`) nếu có cạnh, `0` (hoặc `∞`) nếu không:\n\n| | `A` | `B` | `C` | `D` |\n|---|---|---|---|---|\n| **`A`** | `0` | `1` | `1` | `0` |\n| **`B`** | `1` | `0` | `0` | `1` |\n| **`C`** | `1` | `0` | `0` | `1` |\n| **`D`** | `0` | `1` | `1` | `0` |\n\n**2. Danh sách kề (`adj[u]`):** mỗi đỉnh chỉ lưu các hàng xóm thực có (có trọng số thì lưu `pair<int, int>` như `graph_repr.cpp`): `A: [B, C]`, `B: [A, D]`, `C: [A, D]`, `D: [B, C]`.\n\n### So sánh & vì sao Danh sách kề là mặc định\n\n| Tiêu chí | Ma trận kề (`adj[V][V]`) | Danh sách kề (`adj[u]`) |\n|---|---|---|\n| **Bộ nhớ** | **$O(V^2)$** | **$O(V + E)$** |\n| **Hỏi có cạnh `(u, v)`?** | **$O(1)$** | $O(\\deg(u))$ |\n| **Duyệt hàng xóm của `u`** | $O(V)$ | **$O(\\deg(u))$** |\n| **Phù hợp nhất khi** | Đồ thị rất dày ($E \\approx V^2$) | **Đồ thị thưa ($E \\ll V^2$)** |\n\nDanh sách kề chỉ tốn **$O(V + E)$** vì tạo `V` danh sách và lưu mỗi cạnh 1 lần (có hướng) hoặc 2 lần (vô hướng). Với mạng xã hội $V = 10^6$ người dùng, Ma trận kề cần $10^{12}$ ô (hàng terabyte — bất khả thi!), còn Danh sách kề chỉ lưu đúng các kết bạn thực tế!\n\n> **Bẫy lý thuyết (`CK181 Q4`):** Đồ thị **vô hướng** luôn cho Ma trận kề đối xứng (`M[u][v] == M[v][u]`), **nhưng ngược lại SAI**: một đồ thị **có hướng** có đủ cặp cung ngược chiều cùng trọng số vẫn cho ma trận đối xứng! Khi thi, nếu đề không nói khác, hãy duyệt hàng xóm theo **thứ tự bảng chữ cái tăng dần**.",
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
          simConfig: { mode: 'graph', algo: 'bfs', directed: false, start: 'A', edges: 'A B\nA C\nA D\nB E\nC E\nC F\nD F\nE G\nF G', stepIdx: 0, title: 'Đồ thị vô hướng 7 đỉnh A..G (9 cạnh) · CK221 Q33' },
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
            "Thao tác đầu tiên trên mọi đồ thị là **duyệt qua mọi đỉnh đi tới được từ đỉnh xuất phát**. Hai thuật toán nền tảng **BFS** và **DFS** đều đạt **$O(V + E)$** và chỉ khác nhau đúng 1 cấu trúc dữ liệu (`Queue` vs `Stack / Đệ quy`), nhưng cho hai thứ tự thăm hoàn toàn khác nhau!\n\n### 1. BFS — Duyệt theo chiều rộng (**Queue FIFO**)\nNhư **gợn sóng lan tròn** khi ném đá xuống mặt hồ: thăm hết đỉnh cách 1 cạnh rồi mới tới 2 cạnh, 3 cạnh... (**FIFO**: *First In, First Out* — vào trước ra trước):\n1. Đánh dấu `visited[src] = true` rồi `q.push(src)`.\n2. Khi `Queue` chưa rỗng, lấy `u = q.front(); q.pop();` và xử lý `u`.\n3. Với mỗi hàng xóm `v` chưa thăm (`!visited[v]`): **đánh dấu `visited[v] = true` NGAY LÚC NÀY** rồi mới `q.push(v)`.\n\n*Tại sao đánh dấu lúc `push`?* Nếu đợi lúc `pop`, nhiều đỉnh cùng kề `v` sẽ đẩy `v` trùng lặp vào `Queue`! Trên đồ thị **không trọng số**, BFS **luôn tìm được đường đi ít cạnh nhất** từ `src` tới mọi đỉnh!\n\n### 2. DFS — Duyệt theo chiều sâu (**Đệ quy / Stack LIFO**)\nNhư người **đi trong mê cung**: gặp ngã rẽ là lao ngay vào lối đầu tiên tới tận ngõ cụt mới **quay lui (Backtracking)** thử lối khác (**LIFO**: *Last In, First Out* — vào sau ra trước):\n1. Đánh dấu `visited[u] = true` và xử lý `u`.\n2. Gặp hàng xóm `v` chưa thăm đầu tiên thì gọi đệ quy `dfs(v)` lao sâu ngay!\n\n**Phát hiện chu trình có hướng bằng DFS 3 màu (Lab 241):** tô `0` (chưa thăm), `1` (đang mở trên Call Stack đệ quy), `2` (đã duyệt xong). Gặp cung `u → v` trỏ về đỉnh **màu `1`** $\\Rightarrow$ chắc chắn có **chu trình**! *(Không dùng 2 màu trên đồ thị có hướng, vì gặp đỉnh màu `2` đã xong không phải vòng lặp!)*\n\n### Ví dụ đối chiếu trên đồ thị `A..F`\nCho cạnh vô hướng (kề tăng dần): `A:[B, C]`, `B:[A, D, E]`, `C:[A, F]`, `D:[B]`, `E:[B, F]`, `F:[C, E]`.\n- **BFS từ `A` (Queue FIFO):** `Q=[A]` $\\rightarrow$ pop `A`, đẩy `B, C` (`Q=[B, C]`) $\\rightarrow$ pop `B`, đẩy `D, E` (`Q=[C, D, E]`) $\\rightarrow$ pop `C`, đẩy `F` (`Q=[D, E, F]`) $\\rightarrow$ pop `D`, `E`, `F`. **Kết quả:** **`A → B → C → D → E → F`** *(theo lớp `{A}`, `{B, C}`, `{D, E, F}`)*.\n- **DFS Đệ quy từ `A`:** `A → B → D` (cụt, quay lui `B`) `→ E → F → C`. **Kết quả:** **`A → B → D → E → F → C`**.\n- **DFS Stack (đẩy xuôi `B` rồi `C`, đỉnh bên phải):** pop `A`, đẩy `B, C` (`[B, C]`) $\\rightarrow$ pop `C` trước, đẩy `F` (`[B, F]`) $\\rightarrow$ pop `F`, đẩy `E` $\\rightarrow$ pop `E`, đẩy `B` $\\rightarrow$ pop `B`, đẩy `D` $\\rightarrow$ pop `D`, bỏ `B` trùng. **Kết quả:** **`A → C → F → E → B → D`**! *(Đối chiếu trực tiếp trên mô phỏng **CK231 Q18** bên phải!)*\n\n### Độ phức tạp & bẫy khi thi CO2003\n- Danh sách kề: Thời gian **$O(V + E)$**, Bộ nhớ **$O(V)$** *(Ma trận kề là $O(V^2)$)*.\n\n> **Bẫy hay nhầm:** Đẩy xuôi vào DFS Stack khiến `pop()` đi ngược nhánh so với DFS Đệ quy (muốn giống nhau phải đẩy ngược thứ tự!); và **BFS không tìm đường ngắn nhất** khi đồ thị có trọng số (phải dùng Dijkstra!).",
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
          simConfig: { mode: 'graph', algo: 'bfs', directed: true, start: 'A', target: 'F', edges: 'A B\nA C\nB E\nC D\nC E\nD E\nD F\nE A\nE B', stepIdx: 0, title: 'BFS có hướng tìm đường A → F (6 đỉnh, 9 cạnh) · CK231 Q18' },
          altSimConfigs: [
            { label: '🌊 BFS (CK231 Q18)', cfg: { mode: 'graph', algo: 'bfs', directed: true, start: 'A', target: 'F', edges: 'A B\nA C\nB E\nC D\nC E\nD E\nD F\nE A\nE B', stepIdx: 0, title: 'BFS có hướng A → F (6 đỉnh, 9 cạnh) · CK231 Q18' } },
            { label: '🕳 DFS Đệ quy', cfg: { mode: 'graph', algo: 'dfs-rec', directed: false, start: 'A', edges: 'A B\nA C\nA D\nB E\nC E\nC F\nD F\nE G\nF G', stepIdx: 0, title: 'DFS Đệ quy từ A (đồ thị vô hướng 7 đỉnh A..G, 9 cạnh)' } },
            { label: '📚 DFS Stack', cfg: { mode: 'graph', algo: 'dfs-iter', directed: false, start: 'A', edges: 'A B\nA C\nA D\nB E\nC E\nC F\nD F\nE G\nF G', stepIdx: 0, title: 'DFS Stack từ A (đồ thị vô hướng 7 đỉnh A..G, 9 cạnh)' } }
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
            "Hãy tưởng tượng bạn **xếp lịch học các môn tiên quyết**: phải qua *Kỹ thuật lập trình* trước *CTDL&GT*, rồi mới học *Thuật toán nâng cao*. Nếu vẽ mũi tên `u → v` nghĩa là *\"xong `u` mới được làm `v`\"*, bài toán tìm một hàng ngang hợp lệ không vi phạm bất kỳ mũi tên nào chính là **Sắp xếp Tô-pô (Topological Sort)**!\n\nĐể tồn tại thứ tự Topo, đồ thị bắt buộc là **DAG** (*Directed Acyclic Graph* — đồ thị **có hướng và không chu trình**). Nếu *\"A cần B, B lại cần A\"*, không thể bắt đầu được môn nào! Ngoài ra, thứ tự Topo **không nhất thiết duy nhất** khi có nhiều đỉnh độc lập nhau.\n\n### 1. Thuật toán Kahn (BFS + Bậc vào `in-degree`)\n**Bậc vào (`inDeg[v]`)** là số mũi tên đi vào `v` (số môn tiên quyết `v` còn phải chờ):\n1. Tính `inDeg[v]` cho mọi đỉnh.\n2. Đưa tất cả đỉnh có **`inDeg[v] == 0`** (không chờ ai!) vào `Queue`.\n3. Lặp khi `Queue` chưa rỗng: lấy `u` ra, ghi vào kết quả; với mỗi cung `u → v`, giảm **`inDeg[v]--`**. Nếu `inDeg[v]` vừa tụt về **`0`** $\\Rightarrow$ đẩy `v` vào `Queue`!\n4. **Kiểm tra DAG:** Nếu số đỉnh lấy ra **$< |V|$** $\\Rightarrow$ đồ thị **CÓ CHU TRÌNH** (không có thứ tự Topo!).\n\n### 2. DFS Finish Order (đảo ngược thứ tự kết thúc)\nChạy DFS kèm 3 màu (gặp màu `1` là có chu trình!). Điểm mấu chốt: **chỉ sau khi** duyệt xong mọi hàng xóm của `u` (khi chuyển sang màu `2`), mới đẩy `u` vào `Stack`. Cuối cùng **pop ngược toàn bộ `Stack`** $\\Rightarrow$ với mọi cung `u → v`, vì `v` kết thúc trước `u`, khi đảo ngược **`u` luôn đứng trước `v`**!\n\n### Ví dụ truy vết cả 2 cách (`A→B`, `A→C`, `B→D`, `C→D`, `D→E`)\n- **Kahn (`in-deg` ban đầu: `A:0, B:1, C:1, D:2, E:1`):**\n  - `Q=[A]` $\\rightarrow$ pop `A`, giảm `B:0, C:0` (`Q=[B, C]`).\n  - Pop `B`, giảm `D:1` *(chưa về 0!)* (`Q=[C]`).\n  - Pop `C`, giảm `D:0` (`Q=[D]`) $\\rightarrow$ pop `D`, giảm `E:0` (`Q=[E]`) $\\rightarrow$ pop `E`.\n  - Kết quả: **`[A, B, C, D, E]`** (đủ `5 = |V|` đỉnh $\\Rightarrow$ DAG hợp lệ!).\n- **DFS Finish Order:** `dfs(A)→B→D→E` (xong `E, D, B`), quay `A` sang `C` (xong `C`), xong `A`. Mảng kết thúc `[E, D, B, C, A]`; đảo ngược được **`[A, C, B, D, E]`**! *(Cả hai đều hợp lệ vì `B` và `C` độc lập!)*\n\nBấm **`Sau ▶`** trên **CK201 Q1 (Topo Kahn)** bên phải để xem `in-deg` giảm về `0` và đối chiếu với **DFS Finish Order**!\n\n### Độ phức tạp & mẹo trắc nghiệm (CK201 Q1)\n- Cả Kahn và DFS đều tốn **$O(V + E)$** thời gian, **$O(V)$** bộ nhớ.\n\n> **Mẹo & bẫy CO2003:** Gặp trắc nghiệm chọn thứ tự Topo (**CK201 Q1**), cứ liệt kê các cung `u → v` rồi **gạch ngay** đáp án đặt `v` trước `u`! Đừng nhầm thứ tự đi vào (*pre-order*) với *finish-order* đảo ngược trong DFS.",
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
          simConfig: { mode: 'graph', algo: 'topo-kahn', directed: true, start: 'O', edges: 'U P\nU H\nP B\nP H\nB J\nS B\nS T\nT J\nO H\nW', stepIdx: 0, title: 'Topological Sort Kahn trên DAG 10 đỉnh (O,U,P,H,W,S,B,T,J) · CK201 Q1' },
          altSimConfigs: [
            { label: '📥 Kahn (Queue in-deg=0)', cfg: { mode: 'graph', algo: 'topo-kahn', directed: true, start: 'O', edges: 'U P\nU H\nP B\nP H\nB J\nS B\nS T\nT J\nO H\nW', stepIdx: 0, title: 'Topo Sort Kahn trên DAG 10 đỉnh (O,U,P,H,W,S,B,T,J) · CK201 Q1' } },
            { label: '📚 DFS Finish (Stack đảo)', cfg: { mode: 'graph', algo: 'topo-dfs', directed: true, start: 'O', edges: 'U P\nU H\nP B\nP H\nB J\nS B\nS T\nT J\nO H\nW', stepIdx: 0, title: 'Topo Sort DFS (Stack đảo) trên DAG 10 đỉnh · CK201 Q1' } }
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
            "Hãy tưởng tượng bạn cần **kéo dây cáp quang nối liền 7 tòa nhà** sao cho mọi tòa đều liên lạc được với nhau mà **tổng chiều dài dây rẻ nhất** (nối dư tạo vòng chỉ tốn tiền!). Trên đồ thị vô hướng liên thông có trọng số $G = (V, E)$:\n- **Cây khung (Spanning Tree):** nối hết `|V|` đỉnh, không chu trình, luôn có đúng **`|V| - 1` cạnh**.\n- **MST (Minimum Spanning Tree):** cây khung có **tổng trọng số nhỏ nhất**!\n\n### 1. Kruskal ($O(E \\log E)$) — \"Chọn theo CẠNH\"\nTrước khi chạy Kruskal, ta cần công cụ phát hiện nhanh *\"thêm cạnh `(u, v)` có tạo chu trình không?\"* — đó là **DSU (*Disjoint Set Union* / *Union-Find*)**:\n- **Cấu tạo DSU:** Lưu mảng `p[0..V-1]`; ban đầu mỗi đỉnh tự làm đội trưởng của riêng mình (`p[i] = i`, tức `V` tập rời nhau). Tập nào cũng biểu diễn như 1 cây hướng về gốc là **đội trưởng (*root*)**.\n- **`find(x)` (tìm đội trưởng + *Path Compression*):** lần ngược theo `p[x]` tới khi `p[x] == x`. Trong lúc quay lui, gán thẳng **`p[x] = find(p[x])`** để \"ép phẳng\" cây — lần sau tra cứu gần như $O(1)$!\n- **`unite(a, b)` (hợp nhất 2 tập):** gọi `ra = find(a), rb = find(b)`. Nếu `ra == rb` nghĩa là `a` và `b` **đã chung nhóm** (tức đã có đường nối sẵn giữa chúng) ⇒ thêm cạnh sẽ tạo **chu trình**, trả về `false`! Ngược lại nối `p[ra] = rb` trả về `true`.\n\n**3 bước thuật toán Kruskal:**\n1. Sắp toàn bộ cạnh theo trọng số **tăng dần** *(phá hòa HCMUT **`CK211 Q22`**: bằng trọng số thì ưu tiên cạnh có **tổng mã 2 đỉnh nhỏ hơn**!)*.\n2. Duyệt từng cạnh `(u, v, w)`: gọi `dsu.unite(u, v)` — nếu trả `true` thì **chọn cạnh** vào MST; ngược lại bỏ qua vì gây chu trình.\n3. Dừng ngay khi đã chọn đủ **`|V| - 1` cạnh**.\n\n### 2. Prim ($O(E \\log V)$ với Min-Heap) — \"Mở rộng theo ĐỈNH\"\nKhác Kruskal (nhặt cạnh rời rạc toàn cục), Prim **nuôi lớn 1 cây duy nhất** lan dần từ đỉnh xuất phát `start`:\n1. **Khởi tạo:** Mảng `inMST[v] = false` (chưa thuộc cây), `key[v] = ∞` (trọng số cạnh **rẻ nhất** hiện nối `v` vào cây `T`), đặt `key[start] = 0`, đẩy `(0, start)` vào **Min-Heap**.\n2. **Chọn đỉnh gần cây nhất:** Lấy `(w, u)` nhỏ nhất từ Min-Heap. Nếu `inMST[u]` đã `true` (bản ghi cũ dư thừa — *lazy deletion*) thì bỏ qua (`continue`). Ngược lại đánh dấu **`inMST[u] = true`** và cộng `w` vào tổng MST.\n3. **Cập nhật cạnh biên:** Với mỗi cạnh `(u, v, wEdge)`: nếu `!inMST[v]` **và** `wEdge < key[v]`, cập nhật `key[v] = wEdge` và đẩy `(wEdge, v)` vào Min-Heap.\n4. **Lặp** cho tới khi đủ `|V|` đỉnh thuộc `inMST`.\n\n### Ví dụ đối chiếu Kruskal vs Prim (7 đỉnh `A..G`, tổng `11`)\n*(Cùng khuôn mẫu `1 + 1 + 2 + 2 + 2 + 3 = 11` như **CK201 Q4** bên phải!)*\nCho cạnh (`A=0..G=6`): `(A,B,1)`, `(C,D,1)`, `(B,C,2)`, `(B,D,2)`, `(D,E,2)`, `(E,F,2)`, `(F,G,3)`.\n\n- **Kruskal:**\n  1. `(A,B,1)` $\\rightarrow$ **CHỌN** (`1`, `{A,B}`) · 2. `(C,D,1)` $\\rightarrow$ **CHỌN** (`2`, `{C,D}`).\n  3. `(B,C,2)` *(tổng đỉnh `3`)* $\\rightarrow$ **CHỌN** (`4`, `{A..D}`).\n  4. `(B,D,2)` *(tổng đỉnh `4`)* $\\rightarrow$ `find(B) == find(D)` $\\rightarrow$ **BỎ (chu trình `B-C-D-B`!)**.\n  5. `(D,E,2)` $\\rightarrow$ **CHỌN** (`6`) · 6. `(E,F,2)` $\\rightarrow$ **CHỌN** (`8`) · 7. `(F,G,3)` $\\rightarrow$ **CHỌN** (**`11`**, đủ 6 cạnh $\\Rightarrow$ **DỪNG!**).\n- **Prim (từ `A`):** chọn `(A,B,1)` $\\rightarrow$ phá hòa chọn `(B,C,2)` (trước `(B,D,2)`) $\\rightarrow$ `(C,D,1)` *(lúc này `(B,D,2)` nằm trong `T` nên tự loại!)* $\\rightarrow$ `(D,E,2)` $\\rightarrow$ `(E,F,2)` $\\rightarrow$ `(F,G,3)` $\\Rightarrow$ tổng `1+2+1+2+2+3 =` **`11`**!\n\n### Độ phức tạp & bẫy khi thi CO2003\n- **Kruskal:** **$O(E \\log E)$** (chi phí chính ở bước `sort`; DSU nén đường đi gần như $O(1)$ khấu hao) — rất hợp đồ thị thưa.\n- **Prim:** **$O(E \\log V)$** với Min-Heap (hoặc $O(V^2)$ không Heap) — rất lợi đồ thị dày.\n\n> **Bẫy hay nhầm:** Quên phá hòa HCMUT (`CK211 Q22`); nghĩ MST luôn duy nhất về tập cạnh khi có trọng số bằng nhau (chỉ **tổng trọng số** là duy nhất!); áp cho đồ thị **có hướng** hoặc không liên thông (chỉ được *rừng khung*).",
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
          simWatch: 'Bấm từng bước **Kruskal MST** trên đồ thị vô hướng 7 đỉnh `A..G`, 10 cạnh (CK201 Q4): các cạnh nhẹ nhất lần lượt bật sáng màu xanh lá (`1 + 1 + 2 + 2 + 2 + 3 = 11`) và tự bỏ qua các cạnh gây chu trình! Thử bấm nút **Prim** để xem nó mọc lan từ đỉnh `A` nhưng ra đúng cùng tổng `11`!',
          simConfig: { mode: 'graph', algo: 'kruskal', directed: false, start: 'A', edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6', stepIdx: 0, title: 'Kruskal MST trên đồ thị vô hướng 7 đỉnh A..G, 10 cạnh (Tổng = 11) · CK201 Q4' },
          altSimConfigs: [
            { label: '🌲 Kruskal (CK201 Q4)', cfg: { mode: 'graph', algo: 'kruskal', directed: false, start: 'A', edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6', stepIdx: 0, title: 'Kruskal MST 7 đỉnh A..G, 10 cạnh (Tổng = 11) · CK201 Q4' } },
            { label: '🌱 Prim từ A (CK201 Q4)', cfg: { mode: 'graph', algo: 'prim', directed: false, start: 'A', edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6', stepIdx: 0, title: 'Prim MST từ A (7 đỉnh A..G, 10 cạnh, Tổng = 11) · CK201 Q4' } },
            { label: '⚖️ Kruskal phá hòa (CK211)', cfg: { mode: 'graph', algo: 'kruskal', directed: false, start: '1', edges: '1 2 2\n1 3 4\n2 3 2\n2 4 5\n3 4 3\n3 5 4\n4 5 2', stepIdx: 0, title: 'Kruskal phá hòa (5 đỉnh 1..5, 7 cạnh) · CK211 Q22' } }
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
            "Khi mở **Google Maps** tìm đường nhanh nhất từ nhà tới trường, bên trong đang chạy biến thể của **Dijkstra** — bài toán **SSSP** (*Single-Source Shortest Path*: đường đi ngắn nhất từ 1 đỉnh nguồn `src` tới mọi đỉnh còn lại) khi **mọi trọng số không âm ($w \\ge 0$)**!\n\nCốt lõi của Dijkstra là **Thư giãn cạnh (Edge Relaxation)**: ví như bạn cầm tờ nháp ghi thời gian ngắn nhất tạm thời tới từng quận; nếu đi qua quận `u` rồi rẽ sang `v` (`dist[u] + w`) nhanh hơn số cũ đang ghi cho `v`, bạn **gạch số cũ và cập nhật số nhỏ hơn**!\n\n### 4 bước giải thuật Dijkstra\n1. **Khởi tạo:** `dist[src] = 0`, mọi đỉnh khác `dist[v] = ∞`, `done[v] = false`; đẩy `(0, src)` vào **Min-Heap**.\n2. **Chọn đỉnh tốt nhất chưa chốt:** rút đỉnh `u` có `dist[u]` nhỏ nhất từ Min-Heap (nếu `done[u]` đã `true` — bản ghi cũ — thì bỏ qua). Chốt cứng **`done[u] = true`**.\n3. **Thư giãn cạnh (Relaxation):** với mỗi cạnh `u → v` trọng số `w`:\n   $$\\text{if } (\\text{dist}[u] + w(u, v) < \\text{dist}[v]) \\implies \\text{dist}[v] = \\text{dist}[u] + w(u, v)$$\n   Cập nhật xong thì đẩy `(dist[v], v)` mới vào Min-Heap (và lưu `parent[v] = u` nếu cần truy vết).\n4. **Lặp lại** đến khi chốt hết mọi đỉnh (hoặc vừa **chốt được `target`**).\n\n### Ví dụ từng bước: Từ `A` đến `F` (khớp `dist[]` bên phải)\nTình huống Relaxation kinh điển: `A→B: 4`, `A→C: 2`, `C→B: 1` — chốt `A(0)` được `B=4, C=2`; chốt `C(2)` thử đi vòng `C→B`: `2 + 1 = 3 < 4` $\\Rightarrow$ giảm **`dist[B] = 3`**! Mở rộng thêm `B→D:2, C→E:6, D→E:3, D→F:5, E→F:1`:\n\n| Lượt | Chốt `u (d)` | Thư giãn nổi bật | `A` | `B` | `C` | `D` | `E` | `F` |\n|---|---|---|---|---|---|---|---|---|\n| 1 | **`A (0)`** | `A→B(4), A→C(2)` | **`0`** | `4` | `2` | `∞` | `∞` | `∞` |\n| 2 | **`C (2)`** | `C→B` (`3<4`), `C→E(8)` | **`0`** | **`3`** | **`2`** | `∞` | `8` | `∞` |\n| 3 | **`B (3)`** | `B→D(5)` | **`0`** | **`3`** | **`2`** | `5` | `8` | `∞` |\n| 4 | **`D (5)`** | `D→E` (không đổi), `D→F(10)` | **`0`** | **`3`** | **`2`** | **`5`** | `8` | `10` |\n| 5 | **`E (8)`** | `E→F` (`9<10`) | **`0`** | **`3`** | **`2`** | **`5`** | **`8`** | **`9`** |\n| 6 | **`F (9)`** | *Chốt đích — DỪNG!* | **`0`** | **`3`** | **`2`** | **`5`** | **`8`** | **`9`** |\n\nChú ý: ở lượt 4 `F` mới tạm là `10`, chỉ khi chờ tới lúc **`F` được chốt** (lượt 6) mới tìm ra đường ngắn nhất dài **`9`**!\n\n### So sánh 1 dòng với Prim & Vì sao cấm cạnh âm ($w < 0$)?\n- **Prim:** so **1 cạnh đơn** (`if (w < key[v]) key[v] = w;`).\n- **Dijkstra:** so **tổng tích lũy từ `src`** (`if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;`).\n\n**Phản ví dụ cạnh âm:** `A→B: 5`, `A→C: 10`, `C→B: -8`. Dijkstra chốt cứng `B(5)` sớm vì `5 < 10`, nhưng thực tế `A→C→B` chỉ bằng `10 + (-8) = 2 < 5` — **sai vĩnh viễn**!\n\nKhi gặp **cạnh âm** hoặc cần tìm **mọi cặp đỉnh**, ta có 2 giải thuật thay thế:\n- **Bellman-Ford ($O(V \\cdot E)$ — có cạnh âm, từ 1 nguồn):** Thay vì chốt tham lam, thuật toán lặp **`V - 1` vòng**, mỗi vòng duyệt thư giãn (*relax*) **toàn bộ `E` cạnh**. Vì đường đi đơn dài nhất tối đa `V - 1` cạnh, sau `V - 1` vòng chắc chắn đúng. Chạy thêm vòng thứ `V`: nếu vẫn còn cạnh giảm được `dist` $\\Rightarrow$ đồ thị có **chu trình âm**!\n- **Floyd-Warshall ($O(V^3)$ — mọi cặp `(i, j)`):** Quy hoạch động dùng 3 vòng lặp `for k, i, j`: thử xem đi từ `i` tới `j` **vòng qua đỉnh trung gian `k`** có ngắn hơn không: `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`.\n\n### Độ phức tạp & bẫy khi thi CO2003\n- Min-Heap + Danh sách kề (`dijkstra_pq.cpp`): **$O((V + E) \\log V)$**, bộ nhớ $O(V + E)$ *(mảng thường: $O(V^2)$)*.\n\n> **Bẫy hay nhầm:** Dừng ngay khi vừa *chạm* `target` lúc Relaxation thay vì đợi *chốt* (`pop`) `target`; quên bỏ qua bản ghi cũ trong `priority_queue`; và dùng Dijkstra khi có **cạnh âm**!",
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
          simConfig: { mode: 'graph', algo: 'dijkstra', directed: true, start: 'A', target: 'F', edges: 'A B 4\nA C 2\nB C 1\nB D 5\nC D 8\nC E 10\nD E 2\nD F 6\nE F 3', stepIdx: 0, title: 'Dijkstra có hướng từ A → F (6 đỉnh, 9 cạnh trọng số dương)' },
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
