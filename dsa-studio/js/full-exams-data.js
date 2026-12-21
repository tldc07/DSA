/* ==========================================================================
   Authentic HCMUT CO2003 Exam, Midterm, Quiz & Lab Bank — Part 2
   Appends: CK HK202 (CQ/DT), CK HK171/181/182/191/193, Midterms (HK232/211/212),
   All 10-Chapter Quizzes (Vương Bá Thịnh & Trần Ngọc Bảo Duy) & Lab Finals!
   ========================================================================== */
(function (global) {
  'use strict';

  const EXTRA_QUESTIONS = [
    /* ======================================================================
       SET 5: ĐỀ CUỐI KỲ HK202 (CQ & DT — BKEL)
       ====================================================================== */
    {
      id: 'ck202-dt-q1', examSet: 'ck202', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK202 (DT) – Câu 1',
      title: 'Số lượng hoán đổi tối thiểu biến mảng thành Max-Heap',
      prompt: 'Số lượng hoán đổi tối thiểu cần thiết để chuyển mảng `89, 19, 40, 17, 12, 10, 2, 5, 7, 11, 6, 9, 70` thành một **Max-Heap** là:',
      choices: ['1', '0', '2', '3'],
      correct: 2,
      explanation: 'Mảng gần như đã là Max-Heap, ngoại trừ lá cuối `a[12] = 70`! Đường từ `a[12]` lên gốc: `a[12]=70` → cha `a[5]=10` (đổi 1: `70 ↔ 10`) → cha `a[2]=40` (đổi 2: `70 ↔ 40`) → cha `a[0]=89 > 70` (dừng!). Chỉ cần đúng **2** lần hoán đổi!',
      simConfig: { mode: 'heap', type: 'max', build: 'floyd', arr: '89,19,40,17,12,10,2,5,7,11,6,9,70' }
    },
    {
      id: 'ck202-dt-q2', examSet: 'ck202', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK202 (DT) – Câu 2',
      title: 'Bảng băm M=7, h(x)=(3x+4) mod 7, Linear Probing chèn 1, 3, 8, 10',
      prompt: 'Cho bảng băm kích thước `7`, hàm `h(x) = (3x + 4) mod 7`, băm đóng (Linear Probing). Nội dung bảng sau khi chèn `1, 3, 8, 10` là:',
      choices: ['1, 8, 10, _, _, _, 3', '1, 3, _, _, _, _, 8', '1, 10, 8, _, _, _, 3', '8, _, _, _, _, 10, 3'],
      correct: 0,
      explanation: '• `1`: `(3+4)%7 = 0` → `[0]=1`\n• `3`: `(9+4)%7 = 6` → `[6]=3`\n• `8`: `(24+4)%7 = 0` (đụng `1`) → `[1]=8`\n• `10`: `(30+4)%7 = 6` (đụng `3`) → `0` (đụng `1`) → `1` (đụng `8`) → `[2]=10`\n⇒ Bảng: **`1, 8, 10, _, _, _, 3`**!',
      simConfig: { mode: 'hash', size: 7, hashFn: 'linear-ab', a: 3, b: 4, method: 'linear', c1: 1, keys: '1,3,8,10' }
    },
    {
      id: 'ck202-dt-q4', examSet: 'ck202', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK202 (DT) – Câu 4',
      title: 'Hàm băm phép nhân (Multiplication Method) với A = (√5 − 1)/2 ≈ 0.618033',
      prompt: 'Cho bảng băm $m = 100$ và hàm băm nhân $h(k) = \\lfloor m(k A \\bmod 1) \\rfloor$ với $A = \\frac{\\sqrt{5}-1}{2} \\approx 0.618033$. Vị trí của khóa **`k = 123456`** là:',
      choices: ['77', '89', '88', '82'],
      correct: 2,
      explanation: '• Đề in làm tròn $A = 0.618033$: $123456 \\times 0.618033 = 76299.882048$.\n• Phần thập phân: $kA \\bmod 1 = 0.882048$.\n• Nhân với $m = 100$ rồi lấy phần nguyên: $\\lfloor 100 \\times 0.882048 \\rfloor =$ **`88`** (**Đáp án C**)! *(Lưu ý: nếu dùng `A` đủ 10 chữ số `0.6180339887` sẽ ra `0` — luôn dùng đúng chữ số làm tròn mà đề bài cho!)*',
      simConfig: { mode: 'hash', size: 100, hashFn: 'mult', multA: 0.618033, method: 'chaining', keys: '123456' }
    },
    {
      id: 'ck202-dt-q6', examSet: 'ck202', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK202 (DT) – Câu 6',
      title: 'Max-Heap [25, 14, 16, 13, 10, 8, 12] sau 2 lần delete',
      prompt: 'Cho Max-Heap `25, 14, 16, 13, 10, 8, 12`. Sau khi thực thi **2 tác vụ `delete`** (xóa gốc), Heap trở thành:',
      choices: ['14, 13, 8, 12, 10', '14, 13, 12, 8, 10', '14, 13, 12, 10, 8', '14, 12, 13, 8, 10'],
      correct: 1,
      explanation: '• Delete 1 (xóa `25`): đưa `12` lên → đổi `12 ↔ 16` → `[16, 14, 12, 13, 10, 8]`.\n• Delete 2 (xóa `16`): đưa `8` lên → đổi `8 ↔ 14` → đổi `8 ↔ 13` → **`[14, 13, 12, 8, 10]`**!',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '25,14,16,13,10,8,12', ops: 'pop,pop' }
    },
    {
      id: 'ck202-dt-q8', examSet: 'ck202', topic: 'linear', qtype: 'short', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK202 (DT) – Câu 8',
      title: 'Số lần lặp tối đa của thuật toán sắp xếp Queue bằng 1 Stack (n = 16)',
      prompt: 'Queue `Q` chứa 16 số, Stack `S` rỗng:\n```text\nwhile Q is not Empty:\n  if S is Empty or Top(S) <= Head(Q): Push(S, Dequeue(Q))\n  else: Enqueue(Q, Pop(S))\n```\nSố lần lặp tối đa có thể có của vòng `while` là bao nhiêu?',
      shortAnswer: '256 (tổng quát n² với n = 16)',
      explanation: 'Đây chính là thuật toán chèn (Insertion Sort) trên Queue bằng Stack! Trường hợp xấu nhất (mảng giảm dần `[16, 15, ..., 1]`): để đưa số thứ $k$ vào đúng thứ tự, phải đẩy qua lại $2(k-1) + 1$ lần ⇒ Tổng số lần lặp $= \\sum_{k=1}^{n} (2k - 1) = n^2 = 16^2 = \\mathbf{256}$!',
      simConfig: { mode: 'linear', linMode: 'brackets', input: '(((())))' }
    },
    {
      id: 'ck202-dt-q12', examSet: 'ck202', topic: 'linear', qtype: 'short', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK202 (DT) – Câu 12',
      title: 'Đổi Infix có toán tử lũy thừa ^ liên kết phải: a + b * c - d ^ e ^ f',
      prompt: 'Biết `+, -, *` liên kết trái và `^` **liên kết phải (right-associative)**, ưu tiên `^ > * > +, -`. Biểu thức hậu tố của `a + b * c - d ^ e ^ f` là:',
      shortAnswer: 'abc*+def^^-',
      explanation: 'Vì `^` liên kết phải nên `d ^ e ^ f` = `d ^ (e ^ f)` → hậu tố `def^^` (KHÔNG phải `de^f^`!). Ghép toàn bộ: **`abc*+def^^-`**!',
      simConfig: { mode: 'linear', linMode: 'infix-postfix', input: 'a + b * c - d ^ e ^ f' }
    },
    {
      id: 'ck202-dt-q13', examSet: 'ck202', topic: 'sorting', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Đề Cuối kỳ HK202 (DT) – Câu 13',
      title: 'Worst-case của QuickSort nếu tìm chính xác trung vị (median) trong O(n)',
      prompt: 'Giả sử có thuật toán $O(n)$ tìm đúng phần tử **trung vị (median)** của mảng chưa sắp xếp, rồi dùng trung vị đó làm pivot cho QuickSort. Độ phức tạp thời gian **trường hợp xấu nhất** của QuickSort này là:',
      choices: ['$O(n \\log n)$', '$O(n \\log n \\log n)$', '$O(n^2 \\log n)$', '$O(n^2)$'],
      correct: 0,
      explanation: 'Khi pivot luôn là trung vị, mảng luôn chia đều làm 2 nửa $n/2$! Phương trình truy hồi: $T(n) = 2T(n/2) + O(n) \\implies \\mathbf{O(n \\log n)}$ ngay cả trong trường hợp xấu nhất!',
      simConfig: { mode: 'sort', algo: 'quick-mid', arr: '22,67,13,99,4,35,44,64,17,18' }
    },
    {
      id: 'ck202-dt-q16', examSet: 'ck202', topic: 'linear', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Đề Cuối kỳ HK202 (DT) – Câu 16',
      title: 'Tìm phần tử thứ 8 từ đầu và thứ 8 từ cuối trong Singly Linked List',
      prompt: 'Độ phức tạp thời gian tìm phần tử thứ **8 từ đầu** và phần tử thứ **8 từ cuối** trong Singly Linked List độ dài $n$ ($n \\gg 8$) lần lượt là:',
      choices: ['$O(1)$ và $O(1)$', '$O(1)$ và $O(n)$', '$O(n)$ và $O(n)$', '$O(n)$ và $O(1)$'],
      correct: 1,
      explanation: '• Phần tử thứ 8 từ đầu: đi đúng 7 bước hằng số từ `head` ⇒ **$O(1)$**!\n• Phần tử thứ 8 từ cuối: không thể đi ngược từ `tail` nên phải duyệt từ đầu (hoặc dùng 2 con trỏ cách nhau 8 bước) ⇒ **$O(n)$**!',
      simConfig: { mode: 'linear', linMode: 'linked-list', input: '1,2,3,4,5,6,7,8,9,10' }
    },
    {
      id: 'ck202-cq-q2', examSet: 'ck202', topic: 'avl-splay', qtype: 'short', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK202 (CQ) – Câu 2 & 20',
      title: 'AVL dấu ngoặc 49(33(...),55(...)) — Xóa 55, 53, 51 → Tổng mức 1 và 2',
      prompt: 'Cho cây AVL `49(33(29(26,N),38(N,45)),55(51(50,53),64(61,68)))`. Lần lượt xóa **`55, 53, 51`** (thay bằng lớn nhất cây con trái). Tính tổng các khóa trên mức (level) 1 và 2.',
      shortAnswer: '282 (Mức 1: 33 + 64 = 97; Mức 2: 29 + 38 + 50 + 68 = 185; Tổng = 282)',
      explanation: '• Xóa `55`: thay bằng lớn nhất cây con trái là `53` → `53(51(50,N), 64(61,68))` (vẫn cân bằng).\n• Xóa `53`: thay bằng `51` → `51(50, 64(61,68))` (vẫn cân bằng).\n• Xóa `51`: thay bằng `50` → `50(N, 64(61,68))` ⇒ `BF(50) = -2`, `BF(64) = 0` (**RR**) → xoay trái `50` thành **`64(50(N,61), 68)`**!\n• Cây cuối cùng: `49(33(29(26,N),38(N,45)), 64(50(N,61),68))`:\n  - Mức 0: `[49]` (`49`)\n  - Mức 1: `[33, 64]` (tổng = **`97`**)\n  - Mức 2: `[29, 38, 50, 68]` (tổng = **`185`**)\n  - Mức 3: `[26, 45, 61]` (tổng = `132`)\n⇒ Tổng mức 1 + mức 2 = `97 + 185 =` **`282`**!',
      simConfig: { mode: 'avl', init: '49(33(29(26,N),38(N,45)),55(51(50,53),64(61,68)))', del: '55, 53, 51' }
    },

    /* ======================================================================
       SET 6: ĐỀ CUỐI KỲ HK171 · HK181 · HK182 · HK191 · HK193
       ====================================================================== */
    {
      id: 'ck171-q1', examSet: 'ck171_193', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK171 (1714) – Câu 1 (và HK193 Q1/18)',
      title: 'Trạng thái Circular Queue mảng 6 phần tử sau enqueue & dequeue',
      prompt: 'Dùng mảng `A[0..5]` làm hàng đợi vòng (Circular Queue). Giả sử `front = 3, rear = 0`. Sau khi **xóa 1 phần tử** và **thêm 2 phần tử mới**, giá trị của `(rear, front)` lần lượt là (Đề 193 Q1):',
      choices: ['1 và 5', '2 và 4', '4 và 2', '5 và 1'],
      correct: 1,
      explanation: '• Xóa 1 phần tử: `front = (3 + 1) % 6 =` **`4`**.\n• Thêm 2 phần tử: `rear = (0 + 2) % 6 =` **`2`**.\n⇒ `(rear, front) = (2, 4)`!',
      simConfig: { mode: 'linear', linMode: 'circular-queue', input: '6 | 3 | 0 | 10,20,30,40', param: 'deq, enq 50, enq 60' }
    },
    {
      id: 'ck171-q2', examSet: 'ck171_193', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Đề Cuối kỳ HK171 – Câu 2 (và HK181 Q18, HK193 Q16)',
      title: 'Big-O của giải thuật tính f1(n) = 100 + 2n và f2(n) = f2(n/3 + 1)',
      prompt: 'Cho 2 hàm $f_1(n) = 100 + 2n$ và $f_2(n) = f_2(n/3 + 1)$ (giải thuật tính giá trị từng hàm). Big-O của **giải thuật tính** 2 hàm trên lần lượt là:',
      choices: ['$O(2n)$ và $O(\\log n + 1)$', '$O(n)$ và $O(\\ln n)$', '$O(1)$ và $O(\\log_3 n)$', '$O(1)$ và $O(\\log_3 n + 1)$'],
      correct: 2,
      explanation: '• Để tính giá trị công thức đóng `100 + 2 * n` chỉ cần 1 phép nhân và 1 phép cộng ⇒ **$O(1)$**!\n• Hàm đệ quy `f2(n)` mỗi bước chia 3 kích thước bài toán ⇒ số bước gọi là **$O(\\log_3 n)$**!',
      simConfig: { mode: 'complexity', fn: 'fooPow2', n: 1024 }
    },
    {
      id: 'ck171-q4', examSet: 'ck171_193', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK171 – Câu 4 (và HK193 Q11)',
      title: 'Double Hashing f1(k) = k % 29, f2(k) = k % 11 → Địa chỉ của 189',
      prompt: 'Cho 2 hàm hash $f_1(k) = k \\bmod 29$ và $f_2(k) = k \\bmod 11$. Dùng **Double Hashing**, bảng đã chèn `(44, 3, 160, 18, 2422, 27)`. Chèn thêm **`189`**, địa chỉ của `189` là:',
      choices: ['15', '17', '19', '21'],
      correct: 2,
      explanation: '• Chèn trước: `44%29=15`, `3%29=3`, `160%29=15` (đụng! `f2(160)=6` → `15+6=21`), `18%29=18`, `2422%29=15` (đụng! `f2(2422)=2` → `15+2=17`), `27%29=27`.\n• Chèn **`189`**: `f1(189)=15` (đụng `44`), `f2(189) = 189 % 11 = 2`:\n  - `i = 1`: `15 + 2 = 17` (đụng `2422`!)\n  - `i = 2`: `15 + 4 =` **`19`** (trống) ⇒ Địa chỉ **`19`**!',
      simConfig: { mode: 'hash', size: 29, hashFn: 'mod', method: 'double', r2: 11, h2Type: 'raw_mod', keys: '44,3,160,18,2422,27,189' }
    },
    {
      id: 'ck171-q5', examSet: 'ck171_193', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3',
      source: 'Đề Cuối kỳ HK171 – Câu 5 (và HK193 Q9)',
      title: '2 giải thuật sắp xếp cùng độ phức tạp thời gian nhưng khác bộ nhớ',
      prompt: 'Trong các giải thuật sắp xếp đã học, cặp nào có độ phức tạp **thời gian ngang nhau ở cả 3 trường hợp** ($O(n\\log n)$) nhưng **khác nhau về bộ nhớ phụ**?',
      choices: ['QuickSort & MergeSort', 'MergeSort & HeapSort', 'HeapSort & QuickSort', 'Không tồn tại'],
      correct: 1,
      explanation: '**MergeSort** và **HeapSort** đều có Best = Avg = Worst = **$O(n \\log n)$**, nhưng MergeSort tốn **$O(n)$** bộ nhớ phụ còn HeapSort chỉ tốn **$O(1)$** (In-place)!',
      simConfig: { mode: 'sort', algo: 'heap', arr: '22,67,13,99,4,35,44,64,17,18' }
    },
    {
      id: 'ck171-q7', examSet: 'ck171_193', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1',
      source: 'Đề Cuối kỳ HK171 – Câu 7 (và HK193 Q10)',
      title: 'Đếm số vòng lặp: for(i=0, acc=0; acc<1000; acc += i*2) i += 10',
      prompt: 'Vòng lặp sau thực thi đúng bao nhiêu lần?\n```cpp\nfor (int i = 0, acc = 0; acc < 1000; acc += i * 2)\n    i += 10;\n```',
      choices: ['10', '11', '12', 'Tất cả đều sai'],
      correct: 0,
      explanation: 'Mỗi vòng tăng `i` thêm 10 rồi cộng `2*i` vào `acc`: sau vòng 1 `acc=20`, vòng 2 `60`, ..., vòng 9 `acc=900 < 1000` → chạy vòng 10 (`i=100`, `acc = 900 + 200 = 1100 ≥ 1000`) → DỪNG! Tổng đúng **10** lần!',
      simConfig: { mode: 'complexity', modeSel: 'loop', loopKey: 'ck171_acc', n: 1000 }
    },
    {
      id: 'ck171-q8', examSet: 'ck171_193', topic: 'complexity', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK171 – Câu 8 (và HK193 Q3)',
      title: 'Giới hạn input i để hàm đệ quy f(i)=f(i/2)+f(i-2) không tràn Stack kích thước N',
      prompt: 'Cho Stack kích thước $N$, mỗi lời gọi đệ quy chiếm 1 block kích thước $M$. Với hàm `f(i) = f(i/2) + f(i - 2)` (dừng khi `i < 2`), điều kiện giới hạn của `i` để không tràn Stack là:',
      choices: ['$N/M < \\log_2(i)$', '$i < 2N/M$', '$i < N/M + 1$', '$i < N/M$'],
      correct: 1,
      explanation: 'Chiều sâu lớn nhất của cây gọi đệ quy đi theo nhánh giảm chậm hơn `i → i-2 → i-4 → ... → 1`, gồm $\\approx i/2$ khung Stack. Để không tràn Stack: $i/2 < N/M \\iff \\mathbf{i < 2N/M}$!',
      simConfig: { mode: 'complexity', fn: 'hanoi', n: 4 }
    },
    {
      id: 'ck181-q4', examSet: 'ck171_193', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK181 – Câu 4',
      title: 'Tính đối xứng của Ma trận kề & Đồ thị có hướng / vô hướng',
      prompt: 'Giả sử biểu diễn đồ thị có trọng số $G$ bằng ma trận kề $M$. Phát biểu nào sau đây **ĐÚNG**?',
      choices: [
        'Nếu M đối xứng qua đường chéo chính thì G chắc chắn là đồ thị vô hướng',
        'Nếu M không đối xứng qua đường chéo chính thì G có thể là đồ thị vô hướng',
        'Số cạnh của đồ thị chính là số lượng ô khác 0 trong M',
        'Cả A, B và C đều sai'
      ],
      correct: 3,
      explanation: '• (a) Sai: Đồ thị **có hướng** mà mọi cung đều có cung ngược cùng trọng số cũng có ma trận đối xứng!\n• (b) Sai: Đồ thị vô hướng luôn có ma trận kề đối xứng.\n• (c) Sai: Với đồ thị vô hướng, số cạnh = (số ô khác 0) / 2!\n⇒ **Cả A, B và C đều sai!**',
      simConfig: { mode: 'graph', algo: 'bfs', directed: true, start: 'A', edges: 'A B 2\nB A 2\nB C 3\nC B 3' }
    },
    {
      id: 'ck181-q8', examSet: 'ck171_193', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK181 – Câu 8 (và HK193 Q8)',
      title: 'Nhận diện giải thuật sắp xếp biến {15,9,7,8,20,-1,4} → {4,9,-1,8,20,7,15}',
      prompt: 'Sắp xếp dãy `{15, 9, 7, 8, 20, -1, 4}`. Sau **một bước (one pass)**, dãy trở thành `{4, 9, -1, 8, 20, 7, 15}`. Giải thuật nào đã được sử dụng?',
      choices: ['Selection Sort', 'Quick Sort', 'Shell Sort (với step k = 3)', 'Bubble Sort'],
      correct: 2,
      explanation: 'Kiểm tra Shell Sort `k = 3`: nhóm `{0,3,6}={15,8,4}→{4,8,15}`, `{1,4}={9,20}→{9,20}`, `{2,5}={7,-1}→{-1,7}` ⇒ ghép lại đúng **`{4, 9, -1, 8, 20, 7, 15}`**! (Không thể là QuickSort vì `20 > 15` đứng trước `15`!).',
      simConfig: { mode: 'sort', algo: 'shell', arr: '15,9,7,8,20,-1,4', gaps: '3, 1' }
    },
    {
      id: 'ck181-q15', examSet: 'ck171_193', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.2',
      source: 'Đề Cuối kỳ HK181 – Câu 15 (và HK232 Q36)',
      title: 'Insertion Sort: dãy nào cần ít phép so sánh nhất?',
      prompt: 'Dùng **Straight Insertion Sort** sắp xếp tăng dần 4 dãy sau. Dãy nào cần **số phép so sánh ít nhất**?',
      choices: [
        '94, 32, 40, 90, 80, 46, 21, 69',
        '32, 40, 21, 46, 69, 94, 90, 80',
        '21, 32, 46, 40, 80, 69, 90, 94',
        '90, 69, 80, 46, 21, 32, 94, 40'
      ],
      correct: 2,
      explanation: 'Insertion Sort có số phép so sánh tỷ lệ với **số cặp nghịch thế (inversions)**. Dãy **(c) `21, 32, 46, 40, 80, 69, 90, 94`** gần như đã tăng dần hoàn toàn (chỉ có 2 nghịch thế: `(46,40)` và `(80,69)`) ⇒ chỉ tốn đúng **9** phép so sánh!',
      simConfig: { mode: 'sort', algo: 'insertion', arr: '21,32,46,40,80,69,90,94' }
    },
    {
      id: 'ck182-a2', examSet: 'ck171_193', topic: 'complexity', qtype: 'short', lo: 'L.O.1.1',
      source: 'Đề Cuối kỳ HK182 – Phần A2 & A3',
      title: 'Ước lượng thời gian chạy thực nghiệm f(N) từ bảng đo (1000→1s, 8000→32s)',
      prompt: 'Cho bảng thời gian chạy đo được:\n- $N = 1,000 \\to 1.00\\text{ s}$\n- $N = 8,000 \\to 32.00\\text{ s}$\n- $N = 64,000 \\to 1,024.00\\text{ s}$\n- $N = 512,000 \\to 32,768.00\\text{ s}$\nHãy ước lượng công thức thời gian chạy $f(N)$ theo $N$.',
      shortAnswer: 'f(N) = 10⁻⁵ · N^(5/3) = O(N^(5/3))',
      explanation: 'Mỗi lần $N$ tăng **$8 = 2^3$ lần**, thời gian tăng **$32 = 2^5$ lần** ⇒ số mũ $p = \\log_8(32) = \\frac{5}{3}$. Thay $N = 1000 = 10^3$: $c \\cdot (10^3)^{5/3} = c \\cdot 10^5 = 1 \\implies c = 10^{-5} \\implies \\mathbf{f(N) = 10^{-5} \\cdot N^{5/3}}$.',
      simConfig: { mode: 'complexity', modeSel: 'loop', loopKey: 'ck182_shrink', n: 10 }
    },
    {
      id: 'ck182-c2', examSet: 'ck171_193', topic: 'avl-splay', qtype: 'short', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK182 – Phần C2',
      title: 'AVL xoay kép liên hoàn 2 lần khi xóa nút 1',
      prompt: 'Cho cây AVL `19(10(1,15(13,N)), 30(25(21(N,23),27), 34(N,37)))`. Vẽ lại (ghi PreOrder) cây AVL sau khi **xóa nút `1`**.',
      shortAnswer: 'PreOrder: 25 19 13 10 15 21 23 30 27 34 37 (Xoay kép RL tại 10, rồi xoay kép RL tại 19!)',
      explanation: '• Xóa `1` → nút `10` mất cân bằng **RL** (`10→15→13`) → xoay kép RL thành `13(10, 15)` (chiều cao nhánh trái của `19` tụt từ 3 xuống **2**, nhánh phải `30` vẫn cao **4**!).\n• Lên gốc `19`: `BF(19) = 2 - 4 = -2`, `BF(30) = 3 - 2 = +1` ⇒ mất cân bằng **RL** tiếp tại `19` (`19→30→25`)!\n• Xoay phải tại `30`, xoay trái tại `19` → gốc mới **`25`**! (Bấm xem mô phỏng bên phải để thấy cực rõ 2 lần xoay kép liên tiếp!).',
      simConfig: { mode: 'avl', init: '19(10(1,15(13,N)),30(25(21(N,23),27),34(N,37)))', del: '1' }
    },
    {
      id: 'ck182-e1', examSet: 'ck171_193', topic: 'sorting', qtype: 'short', lo: 'L.O.4.1',
      source: 'Đề Cuối kỳ HK182 – Phần E1',
      title: 'Tìm tất cả phần tử có thể là Pivot sau bước Partition đầu tiên',
      prompt: 'Sau lượt phân chia đầu tiên của QuickSort, mảng có trạng thái: `1, 4, 3, 6, 5, 7, 10, 8, 20, 19, 25`. Những phần tử nào **CÓ THỂ** đã là phần tử `pivot`?',
      shortAnswer: '1, 7, 25',
      explanation: 'Phần tử `a[i]` có thể là pivot ⇔ mọi phần tử bên trái $\\le a[i]$ VÀ mọi phần tử bên phải $\\ge a[i]$:\n• `1`: trái rỗng, phải toàn $\\ge 1$ ✓\n• `7`: trái `{1,4,3,6,5} ≤ 7`, phải `{10,8,20,19,25} ≥ 7` ✓\n• `25`: trái toàn $\\le 25$, phải rỗng ✓\n⇒ Đúng 3 ứng viên: **`1, 7, 25`**!',
      simConfig: { mode: 'sort', algo: 'quick-last', arr: '1,4,3,6,5,7,10,8,20,19,25' }
    },
    {
      id: 'ck182-e3', examSet: 'ck171_193', topic: 'coding', qtype: 'coding', lo: 'L.O.4.2',
      source: 'Đề Cuối kỳ HK182 – Phần E3 & D3 & C3',
      title: 'Cải tiến QuickSort Lomuto + MaxHeap::replace(idx, val) + BST::maxNode()',
      prompt: 'Tổng hợp 3 câu tự luận kinh điển Đề HK182:\n1. **(C3)** Viết `Node* BST::maxNode()` hiệu quả nhất.\n2. **(D3)** Viết `void MaxHeap::replace(int idx, int val)` dùng sẵn `reHeapUp/Down`.\n3. **(E3)** Nêu tối thiểu 3 cách cải tiến hiệu năng QuickSort Lomuto (`pivot = a[hi]`).',
      shortAnswer: 'Xem code C++ & 3 giải pháp cải tiến bên dưới',
      explanation: '```cpp\n// C3: BST::maxNode() — O(h) thời gian, O(1) không gian (đi thẳng sang phải)\nNode* BST::maxNode() {\n  if (!root) return nullptr;\n  Node* cur = root;\n  while (cur->right) cur = cur->right;\n  return cur;\n}\n// D3: MaxHeap::replace(idx, val) — O(log n)\nvoid MaxHeap::replace(int idx, int val) {\n  int old = a[idx];\n  a[idx] = val;\n  if (val > old) reHeapUp(idx);\n  else if (val < old) reHeapDown(idx);\n}\n```\n**E3 — 4 cách cải tiến QuickSort:** (1) Chọn pivot **Median-of-Three** hoặc ngẫu nhiên để tránh $O(n^2)$ khi mảng đã sắp xếp; (2) Chuyển sang **Insertion Sort** khi đoạn con nhỏ (`hi - lo < 16`); (3) **3-Way Partition** để xử lý nhiều khóa trùng; (4) Khử đệ quy đuôi cho nhánh lớn để giữ Stack $O(\\log n)$.',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '8,5,7,2,4,6,1', ops: 'replace 1 9' }
    },
    {
      id: 'ck182-f1-2', examSet: 'ck171_193', topic: 'hashing', qtype: 'short', lo: 'L.O.4.1',
      source: 'Đề Cuối kỳ HK182 – Phần F1 & F2',
      title: 'Linear Probing M=11 chèn 12, 23, 13, 21, 32, 44, 45 rồi XÓA 12',
      prompt: 'Cho bảng băm $m = 11$, `f(x) = x % 11`, Linear Probing. Chèn lần lượt `12, 23, 13, 21, 32, 44, 45` (F1), sau đó **xóa `12`** (F2). Trạng thái bảng là gì và tại sao không được để ô xóa thành trống bình thường?',
      shortAnswer: 'Sau F1: [0]=32, [1]=12, [2]=23, [3]=13, [4]=44, [5]=45, [10]=21 | Sau F2: [1]=DEL (Tombstone) để không đứt mạch tìm 23, 45!',
      explanation: 'Chèn `12→[1], 23→[2], 13→[3], 21→[10], 32→[0], 44→[0..4], 45→[1..5]`. Nếu xóa `12` ở `[1]` mà để `NULL` (trống hoàn toàn), khi tìm `23` hoặc `45` (vốn có `h=1`) sẽ dừng ngay ở `[1]` và báo sai! Do đó phải đánh dấu **Tombstone (`DEL`)** (hoặc dịch các khóa sau trong cụm lên).',
      simConfig: { mode: 'hash', size: 11, hashFn: 'mod', method: 'linear', c1: 1, keys: '12,23,13,21,32,44,45', delKeys: '12' }
    },
    {
      id: 'ck182-g2', examSet: 'ck171_193', topic: 'graph', qtype: 'short', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK182 – Phần G1 & G2',
      title: 'Khôi phục đồ thị có hướng từ thứ tự gọi hàm DFS & MST đồ thị 9 đỉnh',
      prompt: '**G2:** Từ nhật ký gọi DFS: `dfs(1) → [isMark(3), dfs(3) → [isMark(2), dfs(2) → [isMark(4), dfs(4), isMark(5), dfs(5)], isMark(4), isMark(5)], isMark(2)]`. Hãy liệt kê chính xác tất cả các cung có hướng của đồ thị! *(Và G1: MST đồ thị 9 đỉnh A..J có tổng trọng số bao nhiêu?)*',
      shortAnswer: 'G2 các cung: 1→3, 1→2, 3→2, 3→4, 3→5, 2→4, 2→5 | G1 MST = 20',
      explanation: '• Đọc theo mức thụt lề: trong `dfs(1)` gọi `isMark(3)` và cuối cùng gọi `isMark(2)` ⇒ `1→3, 1→2`. Trong `dfs(3)` kiểm `2, 4, 5` ⇒ `3→2, 3→4, 3→5`. Trong `dfs(2)` kiểm `4, 5` ⇒ `2→4, 2→5`. `4` và `5` không có cung ra.\n• **G1:** MST có 8 cạnh với tổng trọng số = `1+2+2+2+3+3+3+4 =` **20**!',
      simConfig: { mode: 'graph', algo: 'dfs-rec', directed: true, start: '1', edges: '1 3\n1 2\n3 2\n3 4\n3 5\n2 4\n2 5' }
    },
    {
      id: 'ck193-q6', examSet: 'ck171_193', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK193 – Câu 6 (và HK232 GK Q33)',
      title: 'QuickSort Partition với pivot là phần tử đầu tiên (28)',
      prompt: 'Dùng QuickSort sắp xếp `(28, 16, 32, 12, 60, 2, 5, 72)` tăng dần với `pivot = arr[low] = 28` (Hoare: đổi `arr[left] ↔ arr[right]`, cuối vòng đổi `arr[low] ↔ arr[right]`). Kết quả sau Partition đầu tiên là:',
      choices: [
        '(2, 5, 12, 16) 28 (60, 32, 72)',
        '(5, 16, 2, 12) 28 (60, 32, 72)',
        '(2, 16, 5, 12) 28 (60, 32, 72)',
        '(5, 16, 12, 2) 28 (32, 60, 72)'
      ],
      correct: 2,
      explanation: '• `left` dừng ở `32 (idx 2)`, `right` dừng ở `5 (idx 6)` → đổi: `[28, 16, 5, 12, 60, 2, 32, 72]`.\n• `left` dừng ở `60 (idx 4)`, `right` dừng ở `2 (idx 5)` → đổi: `[28, 16, 5, 12, 2, 60, 32, 72]`.\n• `left=5 > right=4` → dừng, đổi `arr[0] ↔ arr[4]` (`28 ↔ 2`) ⇒ **`(2, 16, 5, 12) 28 (60, 32, 72)`**!',
      simConfig: { mode: 'sort', algo: 'quick-first', arr: '28,16,32,12,60,2,5,72' }
    },

    /* ======================================================================
       SET 7: ĐỀ GIỮA KỲ (HK232 · HK211 · HK212 · MIDTERM REVIEW 241)
       ====================================================================== */
    {
      id: 'gk232-q2', examSet: 'midterms', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1',
      source: 'Đề Giữa kỳ HK232 (Mã 3200) – Câu 2',
      title: 'Bẫy Big-O giá trị hàm f(n) = 2f(n-1) - 1, f(0) = 1',
      prompt: 'Tìm Big-O của **giá trị hàm (output)** $f(n)$ biết $f(n) = 2f(n-1) - 1$ ($n > 0$) và $f(0) = 1$:',
      choices: ['$O(1)$', '$O(n)$', '$O(n^3)$', '$O(3^n)$'],
      correct: 0,
      explanation: 'Thay trực tiếp: $f(0) = 1$, $f(1) = 2(1)-1 = 1$, $f(2) = 2(1)-1 = 1, \\dots \\implies f(n) = 1$ với mọi $n \\ge 0$ ⇒ Output có độ phức tạp hằng số **$O(1)$**!',
      simConfig: { mode: 'complexity', fn: 'fibo', n: 5 }
    },
    {
      id: 'gk232-q5', examSet: 'midterms', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.1',
      source: 'Đề Giữa kỳ HK232 – Câu 5 (và Midterm Review Q1)',
      title: 'Bẫy vòng lặp lồng có break & vòng lặp chia đôi i /= 2',
      prompt: 'Độ phức tạp của cả 2 đoạn mã sau là gì?\n(1) `for(i=1; i<=n; i++) for(j=1; j<=n; j++){ cout<<"*"; break; }`\n(2) `for(i=n; i>0; i/=2) for(j=0; j<i; j++) count++;`',
      choices: ['Cả hai đều O(n²)', 'Cả hai đều O(n)', '(1) O(n) và (2) O(n log n)', '(1) O(1) và (2) O(n)'],
      correct: 1,
      explanation: '• Đoạn (1): lệnh `break` làm vòng trong luôn chạy đúng 1 lần ⇒ $n \\times 1 = \\mathbf{O(n)}$.\n• Đoạn (2): tổng số lần chạy $= n + n/2 + n/4 + \\dots < 2n = \\mathbf{O(n)}$ (KHÔNG phải $O(n\\log n)$)!',
      simConfig: { mode: 'complexity', modeSel: 'loop', loopKey: 'halving_nested', n: 16 }
    },
    {
      id: 'gk232-q6', examSet: 'midterms', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1',
      source: 'Đề Giữa kỳ HK232 (Mã 3200) – Câu 6',
      title: 'Đếm chính xác số lần chạy vòng lặp tam giác i=1..m-1, j=0..i',
      prompt: 'Cho đoạn mã:\n```cpp\nfor (int i = 1; i < m; i++)\n  for (int j = 0; j <= i; j++)\n    s += j; // Line 1\n```\nLệnh `Line 1` được thực thi đúng bao nhiêu lần?',
      choices: ['(m + 1)(m − 1) / 2', 'm(m − 1) / 2', '(m + 2)(m − 1) / 2', 'm(m + 1) / 2'],
      correct: 2,
      explanation: 'Với $i = 1, 2, \\dots, m-1$, số vòng `j` là $2, 3, \\dots, m$. Tổng cấp số cộng: $\\frac{(2 + m)(m - 1)}{2}$! (Thử ngay $m = 3$: $2 + 3 = 5$, công thức $(3+2)(3-1)/2 = 5$!).',
      simConfig: { mode: 'complexity', modeSel: 'loop', loopKey: 'triangle_m', n: 6 }
    },
    {
      id: 'gk232-q12-13', examSet: 'midterms', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Đề Giữa kỳ HK232 – Câu 12 & 13',
      title: 'Đệ quy in nhị phân func(301) & Đếm số lời gọi fibo(5)',
      prompt: '(Câu 12) Gọi `func(301)` in ra chuỗi nào (`func(n/2); cout << n%2;`)?\n(Câu 13) Gọi `fibo(5)` (base `n==1→0, n==2→1`) thực hiện tổng cộng bao nhiêu lời gọi hàm `fibo`?',
      choices: ['100101101 và 9 lời gọi', '101101001 và 8 lời gọi', '100101010 và 5 lời gọi', '100101101 và 6 lời gọi'],
      correct: 0,
      explanation: '• $301 = 256 + 32 + 8 + 4 + 1 = \\mathbf{100101101_2}$ (vì `cout` sau đệ quy nên in từ bit cao nhất xuống bit thấp nhất!).\n• `fibo(5)`: $C(1)=1, C(2)=1, C(3)=3, C(4)=5, C(5) = 5 + 3 + 1 =$ **9 lời gọi**!',
      simConfig: { mode: 'complexity', fn: 'fibo', n: 5 }
    },
    {
      id: 'gk232-q17-19', examSet: 'midterms', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Giữa kỳ HK232 – Câu 17 & 19',
      title: 'DSLK vòng 1 con trỏ tail & Chèn q trước p trong Doubly Linked List',
      prompt: '(Câu 17) Cấu trúc tiết kiệm nhất khi thường xuyên **thêm cuối** và **xóa đầu**? (Câu 19) Chèn nút `q` **trước** nút `p` (ở giữa DLL), thứ tự gán con trỏ nào ĐÚNG?',
      choices: [
        'Circular SLL chỉ dùng tail  |  q->next=p; q->prev=p->prev; p->prev->next=q; p->prev=q;',
        'SLL chỉ dùng head  |  p->prev=q; q->next=p; p->prev->next=q; q->prev=p->prev;',
        'Circular SLL chỉ dùng head  |  p->prev=q; p->prev->next=q; q->next=p;',
        'DLL  |  q->prev=p->prev; q->next=q; p->prev=q;'
      ],
      correct: 0,
      explanation: '• Trong Circular SLL chỉ dùng `tail`: `tail` là cuối (thêm cuối $O(1)$), còn `tail->next` chính là `head` (xóa đầu $O(1)$)!\n• Chèn `q` trước `p`: phải nối 2 con trỏ của `q` trước, rồi sửa `p->prev->next = q` trước khi ghi đè `p->prev = q`!',
      simConfig: { mode: 'linear', linMode: 'linked-list', input: 'addtail 1, addtail 2, addtail 3, addtail 4, rearrange' }
    },
    {
      id: 'gk232-q23', examSet: 'midterms', topic: 'linear', qtype: 'mcq', lo: 'L.O.2',
      source: 'Đề Giữa kỳ HK232 – Câu 22 & 23',
      title: 'Tính biểu thức Postfix 1 2 + 3 * 15 3 / 6 + - 7 *',
      prompt: 'Giá trị của biểu thức hậu tố (Postfix): **`1 2 + 3 * 15 3 / 6 + - 7 *`** là:',
      choices: ['21', '-21', '14', '-14'],
      correct: 3,
      explanation: '• `1 2 +` = `3` → `3 *` = `9`.\n• `15 3 /` = `5` → `6 +` = `11`.\n• `9 11 -` = `-2` → `7 *` = **`-14`**!',
      simConfig: { mode: 'linear', linMode: 'eval-prefix', input: '1 2 + 3 * 15 3 / 6 + - 7 *' }
    },
    {
      id: 'gk232-q38-39', examSet: 'midterms', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Giữa kỳ HK232 – Câu 38 & 39',
      title: 'Tìm 10 phần tử lớn nhất trong 10000 số & ShellSort step = 5',
      prompt: '(Câu 38) Mảng 10,000 phần tử, chỉ cần tìm **10 phần tử lớn nhất**, giải thuật nào nhanh nhất trong 4 thuật toán: Bubble, Quick, Selection, Insertion?\n(Câu 39) ShellSort `(81,94,11,96,12,35,17,95,28,58,41,75,15)` với `step = 5` ra dãy nào?',
      choices: [
        'Selection Sort (chỉ chạy 10 pass = O(10·n))  |  35,17,11,28,12,41,75,15,96,58,81,94,95',
        'QuickSort  |  35,17,11,28,12,41,75,15,58,96,81,94,95',
        'Bubble Sort  |  35,17,11,12,28,41,75,15,96,58,81,94,95',
        'Insertion Sort  |  35,17,11,41,12,12,75,15,96,58,81,94,95'
      ],
      correct: 0,
      explanation: '• **Câu 38:** Selection Sort chỉ cần chạy đúng **10 vòng lặp** tìm max ($10 \\times 10000 = 10^5$ so sánh, tốt hơn QuickSort $n\\log_2 n \\approx 1.3\\times 10^5$ và ít thao tác hơn Bubble Sort vì chỉ 10 swap!).\n• **Câu 39:** ShellSort `k = 5`: nhóm `idx {3,8} = {96,28} → {28,96}`, nhóm `{4,9} = {12,58}` ⇒ vị trí `8,9` là `96, 58`!',
      simConfig: { mode: 'sort', algo: 'shell', arr: '81,94,11,96,12,35,17,95,28,58,41,75,15', gaps: '5, 1' }
    },

    /* ======================================================================
       SET 8: TỔNG HỢP QUIZ 10 CHƯƠNG (VƯƠNG BÁ THỊNH & TRẦN NGỌC BẢO DUY)
       ====================================================================== */
    {
      id: 'quiz-avl-q1', examSet: 'quizzes', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz AVL (ThS. Vương Bá Thịnh) – Câu 1–3',
      title: 'Tái cân bằng tại gốc cây AVL viết bằng dấu ngoặc 18(12 44(23(20 -) 52))',
      prompt: 'Sau khi tái cân bằng tại nút gốc, cây `18 (12 44 (23 (20 -) 52))` (`-` là NULL) sẽ trở thành cây nào?',
      choices: [
        '18 (12 44 (23 (20 -) 52))',
        '23 (18 (12 20) 44 (- 52))',
        '44 (18 (12 23) 52)',
        '20 (18 (12 -) 44 (23 52))'
      ],
      correct: 1,
      explanation: 'Tại gốc `18`: `h(12)=1`, `h(44)=3` (`BF = -2`); con phải `44` có `h(23)=2`, `h(52)=1` (`BF = +1`) ⇒ **RL (Left-of-Right)**!\n• Xoay phải `44` → `23(20, 44(N, 52))`.\n• Xoay trái `18` → **`23 (18 (12 20) 44 (- 52))`**!',
      simConfig: { mode: 'avl', init: '18 (12 44 (23 (20 -) 52))', ops: '' }
    },
    {
      id: 'quiz-splay-q1-6', examSet: 'quizzes', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Quiz Splay Tree (ThS. Trần Ngọc Bảo Duy) – Câu 1, 4 & 6',
      title: 'Ứng dụng Splay Tree & Chèn 250, 900, 700, 650, 545, 1250 → Nút Level 2',
      prompt: '(Q1/Q4) Splay Tree vượt trội hơn AVL Tree trong ứng dụng nào?\n(Q6) Chèn `250, 900, 700, 650, 545, 1250` vào Splay Tree rỗng, các nút ở **Level 2** là:',
      choices: [
        'Cache (truy cập nhanh phần tử vừa dùng)  |  Level 2: 545, 900',
        'Priority Queue  |  Level 2: 250, 650',
        'CSDL lưu trên đĩa  |  Level 2: 650, 700',
        'Tối ưu tìm kiếm xấu nhất O(log n)  |  Level 2: 250, 900'
      ],
      correct: 0,
      explanation: '• Splay Tree đưa nút vừa truy cập lên gốc ⇒ cực hiệu quả cho **Cache Implementation** (tính cục bộ thời gian).\n• Chèn `250, 900, 700, 650, 545, 1250` → cây cuối `1250(650(545(250,N), 900(700,N)), N)` ⇒ **Level 2 gồm `545, 900`**!',
      simConfig: { mode: 'splay', ops: '250, 900, 700, 650, 545, 1250' }
    },
    {
      id: 'quiz-splay-q9', examSet: 'quizzes', topic: 'avl-splay', qtype: 'short', lo: 'L.O.3.1',
      source: 'Quiz Splay Tree (ThS. Trần Ngọc Bảo Duy) – Câu 8 & 9',
      title: 'Splay Tree Top-Down Remove 215, 101 sau khi chèn 10 khóa',
      prompt: 'Chèn `100, 200, 300, 250, 175, 220, 400, 210, 11, 215` vào Splay Tree rỗng. Sau đó **Remove (Top-Down): `215, 101`** (lưu ý `101` không có trong cây → Splay nút cuối cùng truy cập!). Chiều cao cuối cùng của cây là bao nhiêu?',
      shortAnswer: '7',
      explanation: '• Chèn 10 số, sau đó xóa Top-Down `215` (gốc hiện tại) rồi tìm/xóa `101` (không thấy → Splay nút cuối `100` lên gốc!).\n• Chiều cao cây kết quả = **7**! (Bấm xem từng bước trên trình mô phỏng Splay Top-Down bên phải!).',
      simConfig: { mode: 'splay', splayMode: 'top-down', ops: '100, 200, 300, 250, 175, 220, 400, 210, 11, 215, D:215, D:101' }
    },
    {
      id: 'quiz-bt-q9', examSet: 'quizzes', topic: 'btree', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Quiz B-Tree (ThS. Vương Bá Thịnh) – Câu 8 & 9',
      title: 'B-Tree (m=3) chèn 1,3,5,7,9,2,4,6,8,10,12 rồi xóa 3 và 12',
      prompt: 'Chèn lần lượt `1, 3, 5, 7, 9, 2, 4, 6, 8, 10, 12` vào B-Tree ($m = 3$), sau đó xóa **`3`** và **`12`**. Các khóa nằm ở **tầng lá (leaf level)** là:',
      choices: ['1, 4, 5, 8, 10', '1, 5, 9, 4, 10', '1, 4, 6, 8, 10', '1, 2, 4, 7, 10'],
      correct: 2,
      explanation: 'Chèn xong 11 khóa vào B-Tree `m=3`: cây cao 3. Xóa `3` (nút trong → thay bằng lớn nhất cây trái `2` hoặc gộp/mượn) rồi xóa `12` (lá → mượn/gộp). Kiểm chứng từng bước Split/Borrow/Merge ở cửa sổ B-Tree bên phải!',
      simConfig: { mode: 'btree', order: 3, insert: '1,3,5,7,9,2,4,6,8,10,12', del: '3, 12' }
    },
    {
      id: 'quiz-hash-q2-5', examSet: 'quizzes', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Quiz Hashing (ThS. Vương Bá Thịnh) – Câu 2, 4 & 5',
      title: 'So sánh Linear vs Quadratic Probing trên bảng M=7 (3, 5, 7, 10, 4, 17) & Đếm so sánh',
      prompt: 'Cho bảng băm $M = 7$, `h(k) = k mod 7`, chèn `3, 5, 7, 10, 4, 17`:\n(Q4) Với **Linear Probing**, bảng thu được là `{7, 17, -, 3, 10, 5, 4}`.\n(Q5) Trên bảng `{7, 17, -, 3, 10, 5, 11}`, tìm khóa **`17`** bằng Linear Probing tốn bao nhiêu phép so sánh?',
      choices: ['2', '4', '6', '1'],
      correct: 2,
      explanation: '`h(17) = 17 % 7 = 3`. Chuỗi dò Linear Probing bắt đầu từ khe `3`: `[3]=3 (1)` → `[4]=10 (2)` → `[5]=5 (3)` → `[6]=11 (4)` → `[0]=7 (5)` → **`[1]=17 (6 — tìm thấy!)`** ⇒ Tổng cộng **6** phép so sánh!',
      simConfig: { mode: 'hash', size: 7, hashFn: 'mod', method: 'linear', c1: 1, keys: '3,5,7,10,4,17' }
    },
    {
      id: 'quiz-sort-q1', examSet: 'quizzes', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Quiz Sắp xếp (ThS. Vương Bá Thịnh) – Câu 1',
      title: 'Giải thuật sắp xếp tốt nhất cho Danh sách liên kết (Linked List)',
      prompt: 'Giải thuật sắp xếp nào tốt nhất cho **Danh sách liên kết (Linked List)**?',
      choices: ['Selection, Insertion, Bubble Sort', 'Merge Sort', 'Quick Sort', 'Heap Sort'],
      correct: 1,
      explanation: '**Merge Sort** không cần truy xuất ngẫu nhiên theo chỉ số, trộn 2 danh sách liên kết chỉ cần đổi con trỏ với bộ nhớ phụ $O(1)$ và luôn đạt **$O(n \\log n)$**!',
      simConfig: { mode: 'sort', algo: 'merge', arr: '38,27,43,3,9,82,10' }
    },

    /* ======================================================================
       SET 9: ĐỀ THI THỰC HÀNH, LAB & TỰ LUẬN CODE C++ (HK203 · LAB 211/241)
       ====================================================================== */
    {
      id: 'lab-hk203-q1-2', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.2.2',
      source: 'Đề thi Thực hành CK HK203 – Câu 1 & 2',
      title: 'printHailstone(n) (Đệ quy thuần) & reduceDuplicate(Node* root) trên SLL',
      prompt: '**Câu 1:** Viết hàm đệ quy `void printHailstone(int n)` (KHÔNG dùng `for/while`, không dư space cuối) in dãy Hailstone (chẵn → `n/2`, lẻ → `3n+1`, dừng ở `1`).\n**Câu 2:** Viết `void reduceDuplicate(Node* root)` xóa các phần tử trùng lặp **liên tiếp** trong SLL (VD `1 2 2 2 3 4 4 5 2` → `1 2 3 4 5 2`).',
      shortAnswer: 'Xem lời giải C++ pass 100% testcases bên dưới',
      explanation: '```cpp\n// Câu 1: printHailstone(int n)\nvoid printHailstone(int n) {\n  cout << n;\n  if (n == 1) return;\n  cout << " ";\n  if (n % 2 == 0) printHailstone(n / 2);\n  else printHailstone(n * 3 + 1);\n}\n// Câu 2: reduceDuplicate(Node* root) — O(n), giải phóng bộ nhớ tránh leak!\nvoid reduceDuplicate(Node* root) {\n  Node* cur = root;\n  while (cur && cur->getNext()) {\n    if (cur->getData() == cur->getNext()->getData()) {\n      Node* tmp = cur->getNext();\n      cur->setNext(tmp->getNext());\n      delete tmp;\n    } else cur = cur->getNext();\n  }\n}\n```',
      simConfig: { mode: 'complexity', fn: 'hailstone', n: 5 }
    },
    {
      id: 'lab-hk203-q3-4', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.3.3',
      source: 'Đề thi Thực hành CK HK203 – Câu 3 & 4',
      title: 'Binary Tree findS(root) = max − min & isPermutation(string a, string b)',
      prompt: '**Câu 3:** Cho cây nhị phân bất kỳ ($\\ge 2$ nút), viết `int findS(Node* root)` tính $S = \\max - \\min$ của toàn cây.\n**Câu 4:** Viết `bool isPermutation(string a, string b)` kiểm tra 2 chuỗi chữ thường `a, b` có phải hoán vị của nhau không trong $O(n)$.',
      shortAnswer: 'Xem lời giải C++ tối ưu O(n) bên dưới',
      explanation: '```cpp\n// Câu 3: findS(Node* root) — Duyệt cây 1 lần O(n)\nvoid dfsMinMax(Node* u, int& mn, int& mx) {\n  if (!u) return;\n  mn = min(mn, u->getData());\n  mx = max(mx, u->getData());\n  dfsMinMax(u->getLeft(), mn, mx);\n  dfsMinMax(u->getRight(), mn, mx);\n}\nint findS(Node* root) {\n  int mn = root->getData(), mx = root->getData();\n  dfsMinMax(root, mn, mx);\n  return mx - mn;\n}\n// Câu 4: isPermutation(a, b) — Bảng đếm tần suất 26 chữ cái O(n)\nbool isPermutation(string a, string b) {\n  if (a.size() != b.size()) return false;\n  int cnt[26] = {0};\n  for (char c : a) cnt[c - \'a\']++;\n  for (char c : b) if (--cnt[c - \'a\'] < 0) return false;\n  return true;\n}\n```',
      simConfig: { mode: 'bst', submode: 'bracket', bracket: '7(5,2)' }
    },
    {
      id: 'lab-hk211-addll', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.2.2',
      source: 'Đề thi Thực hành Lab Final Test (HK211 L08) – Câu 1',
      title: 'Cộng 2 số nguyên lớn lưu ngược trong Linked List: addLinkedList(l0, l1)',
      prompt: 'Cho 2 danh sách liên kết đơn `l0, l1` biểu diễn 2 số nguyên dương ngược chữ số (head là chữ số hàng đơn vị, VD `[2, 3]` = 32, `[1, 8]` = 81). Viết `LLNode* addLinkedList(LLNode* l0, LLNode* l1)` trả về danh sách tổng (`[3, 1, 1]` = 113).',
      shortAnswer: 'Dùng nút giả dummy + biến nhớ carry, độ phức tạp O(max(n, m))',
      explanation: '```cpp\nLLNode* addLinkedList(LLNode* l0, LLNode* l1) {\n  LLNode dummy(0, nullptr), *tail = &dummy;\n  int carry = 0;\n  while (l0 || l1 || carry) {\n    int sum = carry + (l0 ? l0->val : 0) + (l1 ? l1->val : 0);\n    carry = sum / 10;\n    tail->next = new LLNode(sum % 10, nullptr);\n    tail = tail->next;\n    if (l0) l0 = l0->next;\n    if (l1) l1 = l1->next;\n  }\n  return dummy.next;\n}\n```',
      simConfig: { mode: 'linear', linMode: 'linked-list', input: 'addtail 3, addtail 1, addtail 1' }
    },
    {
      id: 'lab-ck191-floodfill', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK191 (1915) – Câu 3 & 4a',
      title: 'Tìm nhóm quân cờ liên thông trên bàn cờ N×N (BFS/DFS) & Range Search trên AVL',
      prompt: '**Câu 3:** Cho bàn cờ `N × N` gồm quân trắng/đen. Viết `void getGroup(Board2D &b, int x, int y, vector<pos> &rList)` tìm tất cả quân cờ cùng màu kề nhau (4 hướng ngang/dọc) bắt đầu từ `(x, y)`.\n**Câu 4a:** Cho cây AVL sắp xếp theo `timestamp`, viết `bool find(AVLNode<iRecord*>* pR, int bTime, int eTime, vector<iRecord*>& ret)` tìm các bản ghi trong đoạn `[bTime, eTime]`.',
      shortAnswer: 'Dùng BFS/DFS 4 hướng có mảng visited[][] + Cắt tỉa cây AVL theo [bTime, eTime]',
      explanation: '```cpp\n// Câu 3: BFS 4 hướng O(N²)\nvoid getGroup(Board2D &b, int sx, int sy, vector<pos> &rList) {\n  int color = b.at(sx, sy), N = b.size();\n  vector<vector<bool>> vis(N, vector<bool>(N, false));\n  queue<pos> q; q.push({sx, sy}); vis[sx][sy] = true;\n  int dx[4] = {-1, 1, 0, 0}, dy[4] = {0, 0, -1, 1};\n  while (!q.empty()) {\n    auto cur = q.front(); q.pop(); rList.push_back(cur);\n    for (int d = 0; d < 4; d++) {\n      int nx = cur.x + dx[d], ny = cur.y + dy[d];\n      if (nx>=0 && nx<N && ny>=0 && ny<N && !vis[nx][ny] && b.at(nx, ny)==color) {\n        vis[nx][ny] = true; q.push({nx, ny});\n      }\n    }\n  }\n}\n// Câu 4a: Range Search AVL O(log n + k)\nbool find(AVLNode<iRecord*>* pR, int bTime, int eTime, vector<iRecord*>& ret) {\n  if (!pR) return false;\n  int t = pR->data->timestamp;\n  bool found = false;\n  if (t > bTime) found |= find(pR->left, bTime, eTime, ret);\n  if (t >= bTime && t <= eTime) { ret.push_back(pR->data); found = true; }\n  if (t < eTime) found |= find(pR->right, bTime, eTime, ret);\n  return found;\n}\n```',
      simConfig: { mode: 'graph', algo: 'bfs', directed: false, start: 'A', edges: 'A B\nA C\nB D\nC D\nD E' }
    },

    /* ======================================================================
       BỔ SUNG TOÀN DIỆN: CK201 Q12 · QUIZ BẢO DUY · QUIZ [CÓ ĐÁP ÁN] · GK212 · LAB 241
       ====================================================================== */
    {
      id: 'ck201-q12', examSet: 'ck201', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Cuối kỳ HK201 (Mã 2010) – Câu 12',
      title: 'Tính giá trị biểu thức tiền tố (Prefix): - + * 8 - 3 12 * + 2 9 7 3',
      prompt: 'Giá trị của biểu thức tiền tố **`- + * 8 - 3 12 * + 2 9 7 3`** là:',
      choices: ['1', '3', '2', '0'],
      correct: 2,
      explanation: 'Quét từ **PHẢI → TRÁI** (6 toán tử, 7 toán hạng `8, 3, 12, 2, 9, 7, 3`):\n• `+ 2 9 = 11` → Stack `[3, 7, 11]`\n• `* 11 7 = 77` → Stack `[3, 77]`\n• `- 3 12 = -9` → Stack `[3, 77, -9]`\n• `* 8 (-9) = -72` → Stack `[3, 77, -72]`\n• `+ (-72) 77 = 5` → Stack `[3, 5]`\n• `- 5 3 =` **`2`** (**Đáp án C**)!',
      simConfig: { mode: 'linear', linMode: 'prefix-eval', input: '- + * 8 - 3 12 * + 2 9 7 3' }
    },
    {
      id: 'gk212-q1', examSet: 'midterms', topic: 'sorting', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Đề Giữa kỳ HK212 – Câu 1',
      title: 'Giải thuật sắp xếp KHÔNG có worst-case O(n²)',
      prompt: 'Trong trường hợp xấu nhất (worst-case), giải thuật sắp xếp nào **KHÔNG** có độ phức tạp $O(n^2)$?',
      choices: ['Merge Sort', 'Quick Sort', 'Bubble Sort', 'Insertion Sort'],
      correct: 0,
      explanation: '**Merge Sort** luôn chia đôi đều ở mọi trạng thái đầu vào nên worst-case vẫn là **$O(n \\log n)$** (còn QuickSort với pivot xấu, Bubble Sort và Insertion Sort đều có worst-case $O(n^2)$).',
      simConfig: { mode: 'sort', algo: 'merge', arr: '38,27,43,3,9,82,10' }
    },
    {
      id: 'gk212-q2', examSet: 'midterms', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Giữa kỳ HK212 – Câu 2',
      title: 'Chèn (71, 65, 84, 67, 69, 83) vào BST rỗng → Phần tử ở level lớn nhất',
      prompt: 'Lần lượt chèn các phần tử **`71, 65, 84, 67, 69, 83`** vào một cây BST rỗng. Phần tử nằm ở tầng (**level**) lớn nhất là:',
      choices: ['69', '67', '83', '65'],
      correct: 0,
      explanation: '• `71` ở L0; `65, 84` ở L1; `67` (con phải `65`) và `83` (con trái `84`) ở L2; **`69`** (con phải `67`) nằm sâu nhất ở **L3**!',
      simConfig: { mode: 'bst', submode: 'build', insert: '71,65,84,67,69,83' }
    },
    {
      id: 'gk212-q3', examSet: 'midterms', topic: 'sorting', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Đề Giữa kỳ HK212 – Câu 3',
      title: 'Giải thuật sắp xếp vẫn có Best-Case là O(n²)',
      prompt: 'Trong trường hợp tốt nhất (best-case — mảng đã sắp xếp sẵn), giải thuật sắp xếp nào vẫn có độ phức tạp **$O(n^2)$**?',
      choices: ['Quick Sort', 'Selection Sort', 'Bubble Sort (có cờ dừng)', 'Insertion Sort'],
      correct: 1,
      explanation: '**Selection Sort** luôn quét toàn bộ phần mảng chưa sắp để tìm `min` bất kể mảng đã tăng dần hay chưa ⇒ luôn tốn chính xác $\\frac{n(n-1)}{2}$ phép so sánh = **$\\Theta(n^2)$** ở cả Best, Avg và Worst!',
      simConfig: { mode: 'sort', algo: 'selection', arr: '1,2,3,4,5,6' }
    },
    {
      id: 'gk212-q4', examSet: 'midterms', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Giữa kỳ HK212 – Câu 4',
      title: 'Cấu trúc dữ liệu mô tả đồ thị liên thông không có chu trình',
      prompt: 'Cấu trúc dữ liệu nào mô tả chính xác một **đồ thị liên thông và không có chu trình** (connected acyclic graph)?',
      choices: ['Stack', 'Linked List', 'Queue', 'Tree (Cây)'],
      correct: 3,
      explanation: 'Theo định nghĩa lý thuyết đồ thị: **Cây (Tree)** là đồ thị vô hướng liên thông không có chu trình ($|E| = |V| - 1$, giữa mọi cặp đỉnh có duy nhất 1 đường đi đơn).',
      simConfig: { mode: 'graph', algo: 'bfs', directed: false, start: 'A', edges: 'A B\nA C\nB D\nB E\nC F' }
    },
    {
      id: 'gk212-q5', examSet: 'midterms', topic: 'complexity', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Đề Giữa kỳ HK212 – Câu 5',
      title: 'Khử đệ quy (Recursion Elimination) cho Knight Tour, Tower of Hanoi, Fibonacci',
      prompt: 'Bài toán nào sau đây **có thể không dùng đệ quy** để giải?',
      choices: ['Knight\'s tour', 'Tower of Hanoi', 'Fibonacci number', 'Cả 3 bài toán trên đều có thể'],
      correct: 3,
      explanation: '**Mọi thuật toán đệ quy đều có thể khử đệ quy** để viết thành vòng lặp bằng cách sử dụng một **Stack tường minh** (mô phỏng Call Stack) hoặc Quy hoạch động (với Fibonacci)!',
      simConfig: { mode: 'complexity', fn: 'fibo', n: 5 }
    },
    {
      id: 'quiz-bd-sort-q1', examSet: 'quizzes', topic: 'sorting', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Quiz Sorting (ThS. Trần Ngọc Bảo Duy) – Câu 1',
      title: 'Dự đoán kích thước mảng n cho Merge Sort từ 30 giây (n=64) lên 6 phút',
      prompt: 'Giả sử giải thuật **Merge Sort** trong trường hợp tệ nhất mất **30 giây** để sắp xếp mảng **`64`** phần tử. Với kích thước $n$ bao nhiêu thì giải thuật mất **6 phút** (360 giây) để sắp xếp?',
      choices: ['256', '128', '1024', '512'],
      correct: 3,
      explanation: '• Merge Sort có $T(n) = c \\cdot n \\log_2 n$.\n• $T(64) = c \\cdot 64 \\cdot 6 = 384c = 30\\text{s}$.\n• Để tăng thời gian gấp $\\frac{360}{30} = 12$ lần: cần $n \\log_2 n = 12 \\times 384 = 4608$.\n• Thử $n = 512$: $512 \\times \\log_2(512) = 512 \\times 9 = \\mathbf{4608}$ (chính xác tuyệt đối) ⇒ **`512`**!',
      simConfig: { mode: 'complexity', masterA: 2, masterB: 2, masterD: 1 }
    },
    {
      id: 'quiz-bd-list-q1', examSet: 'quizzes', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Quiz ArrayList & Linked List (ThS. Trần Ngọc Bảo Duy) – Câu 1',
      title: 'Chức năng của phương thức ensureCapacity() trong ArrayList',
      prompt: 'Trong cài đặt `ArrayList` (mảng động) chuẩn của môn CO2003, hàm **`ensureCapacity(int minCapacity)`** dùng để làm gì?',
      choices: [
        'Phát hiện sự dư thừa lưu trữ và nén mảng hiện tại xuống kích thước nhỏ hơn',
        'Kiểm tra xem dung lượng hiện tại có đủ không; nếu không đủ thì cấp phát mảng mới lớn hơn (thường ×1.5 hoặc ×2), sao chép dữ liệu cũ sang và giải phóng mảng cũ',
        'Sắp xếp lại các phần tử trong mảng theo thứ tự tăng dần',
        'Xóa toàn bộ các phần tử trùng lặp trong ArrayList'
      ],
      correct: 1,
      explanation: 'Khi `count >= capacity`, `ensureCapacity` cấp phát động vùng nhớ mới có `newCapacity = capacity * 3 / 2 + 1` (hoặc `capacity * 2`), copy toàn bộ phần tử sang rồi `delete[] data` để tránh tràn mảng, giúp `add()` ở cuối đạt độ phức tạp **amortized $O(1)$**!',
      simConfig: { mode: 'linear', linMode: 'linked-list', input: 'addtail 10, addtail 20, addtail 30' }
    },
    {
      id: 'quiz-bd-sq-q1', examSet: 'quizzes', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Quiz DLL, Stack & Queue (ThS. Trần Ngọc Bảo Duy) – Câu 1',
      title: 'Phân biệt bài toán dùng Stack vs bài toán dùng Queue',
      prompt: 'Cấu trúc dữ liệu **Stack** (LIFO) thường **KHÔNG** phù hợp trực tiếp cho bài toán nào sau đây?',
      choices: [
        'Chuyển đổi số thập phân sang hệ nhị phân',
        'Đảo ngược chuỗi ký tự & Kiểm tra dấu ngoặc cân bằng',
        'Duyệt đồ thị theo chiều rộng (BFS) và lập lịch tiến trình FIFO',
        'Đánh giá biểu thức hậu tố (Postfix) và hỗ trợ Undo/Redo'
      ],
      correct: 2,
      explanation: '**BFS** và lập lịch công bằng FIFO yêu cầu nguyên lý vào trước ra trước (**Queue**), trong khi chuyển nhị phân, đảo chuỗi, kiểm tra ngoặc, Postfix, DFS và Undo/Redo đều dựa trên **Stack (LIFO)**.',
      simConfig: { mode: 'linear', linMode: 'brackets', input: '({[()]})' }
    },
    {
      id: 'quiz-bd-tree-q1', examSet: 'quizzes', topic: 'bst', qtype: 'short', lo: 'L.O.2.1',
      source: 'Quiz Basic Tree (ThS. Trần Ngọc Bảo Duy) – Câu 1',
      title: 'Số nút tối thiểu A và tối đa B của cây nhị phân chiều cao H = 5',
      prompt: 'Cho một cây nhị phân có chiều cao **`H = 5`** (quy ước HCMUT: gốc có chiều cao 1). Gọi $N$ là số nút trên cây thỏa $A \\le N \\le B$. Tính tổng **$A + B$**.',
      shortAnswer: '36 (A = H = 5, B = 2^5 - 1 = 31 → A + B = 36)',
      explanation: '• Số nút ít nhất (cây suy biến thành đường thẳng): $A = H = 5$.\n• Số nút nhiều nhất (cây nhị phân hoàn hảo / đầy đủ mọi tầng): $B = 2^H - 1 = 2^5 - 1 = 31$.\n⇒ Tổng $A + B = 5 + 31 =$ **`36`**!',
      simConfig: { mode: 'bst', submode: 'build', insert: '16,8,24,4,12,20,28,2,6,10,14,18,22,26,30' }
    },
    {
      id: 'quiz-bd-advtree-q1', examSet: 'quizzes', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Quiz Advanced Tree (ThS. Trần Ngọc Bảo Duy) – Câu 1',
      title: 'Mục đích cốt lõi của việc giữ cây BST luôn cân bằng về chiều cao',
      prompt: 'Tại sao phải giữ cho cây tìm kiếm nhị phân (như AVL Tree) luôn cân bằng về chiều cao?',
      choices: [
        'Để đơn giản hóa cấu trúc Node không cần con trỏ',
        'Tránh cây bị suy biến thành cây xiên (skew tree) khiến thao tác tìm kiếm/chèn/xóa tụt xuống $O(n)$, đảm bảo luôn đạt $O(\\log n)$',
        'Để giảm số lượng nút lưu trữ xuống một nửa',
        'Để cây có thể lưu được dữ liệu không thể so sánh'
      ],
      correct: 1,
      explanation: 'Nếu chèn dãy tăng dần `1, 2, 3, ..., n` vào BST thường, cây suy biến thành danh sách liên kết (skew tree) có $h = n \\implies$ tìm kiếm $O(n)$. Cây AVL giữ $h = O(\\log n)$ nhờ các phép xoay nên mọi thao tác luôn đảm bảo $O(\\log n)$!',
      simConfig: { mode: 'avl', ops: '1,2,3,4,5,6,7' }
    },
    {
      id: 'quiz-bd-hash-q1', examSet: 'quizzes', topic: 'hashing', qtype: 'mcq', lo: 'L.O.4.1',
      source: 'Quiz Hash Table & Searching (ThS. Trần Ngọc Bảo Duy) – Câu 1',
      title: 'Đặc điểm của Bảng địa chỉ trực tiếp (Direct-Address Table)',
      prompt: 'Bảng địa chỉ trực tiếp (**Direct-Address Table**) có đặc điểm nào sau đây?',
      choices: [
        'Ít vị trí hơn số lượng khóa trong không gian vũ trụ $U$',
        'Có một vị trí (slot) riêng biệt dành cho mỗi khóa có thể có trong tập vũ trụ khóa $U$ (truy cập $O(1)$ không đụng độ, nhưng tốn bộ nhớ $O(|U|)$)',
        'Mọi khóa đều ánh xạ về cùng một vị trí',
        'Bắt buộc dùng dò tìm bậc hai để xử lý đụng độ'
      ],
      correct: 1,
      explanation: 'Direct-Address Table dùng chính giá trị khóa $k$ làm chỉ số mảng `T[k]`, nên mỗi khóa có 1 ô riêng biệt (không bao giờ đụng độ, tìm/chèn/xóa $O(1)$) — chỉ thực tế khi tập vũ trụ $U$ nhỏ; khi $U$ lớn ta phải dùng **Hash Table**!',
      simConfig: { mode: 'hash', size: 11, hashFn: 'mod', method: 'chaining', keys: '10,22,31,4,15' }
    },
    {
      id: 'quiz-bd-heap-q1', examSet: 'quizzes', topic: 'heap', qtype: 'short', lo: 'L.O.3.1',
      source: 'Quiz Heap (ThS. Trần Ngọc Bảo Duy) – Câu 1',
      title: 'Max-Heap [99, 66, 59, 57, 55, 13] — Chèn 67 → Các khóa ở Level 2',
      prompt: 'Cho Max-Heap `[99, 66, 59, 57, 55, 13]`. Thêm khóa **`67`** vào Max-Heap trên. Liệt kê các khóa ở **level 2** từ trái sang phải (cách nhau bởi dấu phẩy).',
      shortAnswer: '57,55,13,59',
      explanation: '• Ban đầu: L0 `[99]`, L1 `[66, 59]`, L2 `[57, 55, 13]`.\n• Chèn `67` vào vị trí cuối (index `6`, con phải của `59` ở index `2`): `67 > 59` → `ReHeapUp` đổi chỗ `67 ↔ 59`! So sánh `67 < 99` → dừng!\n• Mảng mới: `[99, 66, 67, 57, 55, 13, 59]` ⇒ Level 2 từ trái sang phải: **`57,55,13,59`**!',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '99,66,59,57,55,13', ops: 'push 67' }
    },
    {
      id: 'quiz-tc-q2', examSet: 'quizzes', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.1',
      source: 'Tổng hợp Quiz HCMUT [Có đáp án] – Time Complexity Q2',
      title: 'Phân biệt func(n-1) + func(n-1) [O(2ⁿ)] với 2 * func(n-1) [O(n)]',
      prompt: 'Cho hàm C++:\n```cpp\nint func(int n) {\n  if (n == 1) return 1;\n  return func(n - 1) + func(n - 1);\n}\n```\nĐộ phức tạp thời gian theo Big-O của `func(n)` là:',
      choices: ['$O(n \\log n)$', '$O(n)$', '$O(2^n)$', '$O(n^2)$'],
      correct: 2,
      explanation: 'Gọi đệ quy **2 lần độc lập** `func(n-1) + func(n-1)` cho phương trình $T(n) = 2T(n-1) + O(1) \\implies$ cây gọi nhị phân đầy đủ $2^n - 1$ nút ⇒ **$O(2^n)$**! *(Nếu viết `2 * func(n-1)` chỉ gọi 1 lần thì là $O(n)$ — bẫy kinh điển!)*',
      simConfig: { mode: 'complexity', fn: 'doubleRec', n: 4 }
    },
    {
      id: 'quiz-tree-q1', examSet: 'quizzes', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Tổng hợp Quiz HCMUT [Có đáp án] – Tree Q1 & Q2',
      title: 'Khái niệm Indegree, Outdegree, Siblings và Parent trên Cây nhị phân',
      prompt: 'Phát biểu nào sau đây **SAI** về cây nhị phân (Binary Tree) theo quy ước giáo trình HCMUT?',
      choices: [
        'Một nút bất kỳ trên cây không thể có nhiều hơn 2 cây con',
        'Nút gốc (root) luôn có bậc vào (indegree) bằng 0',
        'Nút cha (parent) là nút có bậc ra (outdegree) lớn hơn 0',
        'Mọi nút nội (internal node) luôn bắt buộc có bậc ra (outdegree) bằng đúng 2'
      ],
      correct: 3,
      explanation: '**(d) SAI!** Một nút nội trên cây nhị phân có thể chỉ có **1 con** (outdegree = 1) hoặc 2 con (outdegree = 2); chỉ có **Full / Strict Binary Tree** mới đòi hỏi mọi nút nội có đúng 2 con!',
      simConfig: { mode: 'bst', submode: 'build', insert: '50,30,70,20,60' }
    },
    {
      id: 'lab241-bst-kth', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.3.3',
      source: 'DSA Lab HK241 (Lab 4 – BST) – Bài toán kinh điển',
      title: 'Tìm phần tử nhỏ thứ k (kthSmallest) & đếm nút trong đoạn [lo, hi] trên BST',
      prompt: '**Bài 1:** Cho BST các số nguyên phân biệt và số $k \\ge 1$. Viết `int kthSmallest(BSTNode* root, int k)` trả về giá trị nhỏ thứ $k$ trong $O(h + k)$.\n**Bài 2:** Viết `int rangeCount(BSTNode* root, int lo, int hi)` đếm số nút có giá trị thuộc $[lo, hi]$ tận dụng tính chất BST để cắt nhánh.',
      shortAnswer: 'Duyệt In-Order (LNR) đếm đến k + Cắt tỉa nhánh trái/phải theo [lo, hi]',
      explanation: '```cpp\n// Bài 1: kthSmallest bằng In-Order (LNR) dừng sớm — O(h + k)\nvoid inorderK(BSTNode* u, int& k, int& ans) {\n  if (!u || k <= 0) return;\n  inorderK(u->left, k, ans);\n  if (--k == 0) { ans = u->val; return; }\n  inorderK(u->right, k, ans);\n}\nint kthSmallest(BSTNode* root, int k) {\n  int ans = -1; inorderK(root, k, ans); return ans;\n}\n// Bài 2: rangeCount cắt tỉa BST — O(h + m)\nint rangeCount(BSTNode* u, int lo, int hi) {\n  if (!u) return 0;\n  if (u->val < lo) return rangeCount(u->right, lo, hi);\n  if (u->val > hi) return rangeCount(u->left, lo, hi);\n  return 1 + rangeCount(u->left, lo, hi) + rangeCount(u->right, lo, hi);\n}\n```',
      simConfig: { mode: 'bst', submode: 'build', insert: '50,30,70,20,40,60,80' }
    },
    {
      id: 'lab241-graph-cycle', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.3.3',
      source: 'DSA Lab HK241 (Lab 5 – Graph) – Bài toán kinh điển',
      title: 'Kiểm tra Chu trình trên Đồ thị Có hướng (isCyclic) bằng DFS 3 màu',
      prompt: 'Cho đồ thị có hướng lưu bằng danh sách kề `adj[0..V-1]`. Viết `bool isCyclic(int V, vector<vector<int>>& adj)` kiểm tra đồ thị có chứa chu trình hay không (độ phức tạp $O(V + E)$).',
      shortAnswer: 'DFS 3 trạng thái color[u]: 0 = chưa thăm, 1 = đang trên recursion stack, 2 = đã xong',
      explanation: '```cpp\n// Phát hiện Back-Edge trên Recursion Stack — O(V + E)\nbool dfsCycle(int u, const vector<vector<int>>& adj, vector<int>& color) {\n  color[u] = 1; // Đang duyệt (trên đường đi hiện tại)\n  for (int v : adj[u]) {\n    if (color[v] == 1) return true; // Gặp cung ngược → CÓ CHU TRÌNH!\n    if (color[v] == 0 && dfsCycle(v, adj, color)) return true;\n  }\n  color[u] = 2; // Đã duyệt xong hoàn toàn\n  return false;\n}\nbool isCyclic(int V, const vector<vector<int>>& adj) {\n  vector<int> color(V, 0);\n  for (int i = 0; i < V; i++)\n    if (color[i] == 0 && dfsCycle(i, adj, color)) return true;\n  return false;\n}\n```',
      simConfig: { mode: 'graph', algo: 'dfs-rec', directed: true, start: 'A', edges: 'A B\nB C\nC A\nC D' }
    },
    {
      id: 'lab241-ll-reverse', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.2.2',
      source: 'DSA Lab HK241 (Lab 1 – Singly Linked List) – Câu hỏi kinh điển',
      title: 'Đảo ngược Singly Linked List tại chỗ (In-place O(n), O(1) space)',
      prompt: 'Viết hàm `LLNode* reverseLinkedList(LLNode* head)` đảo ngược toàn bộ danh sách liên kết đơn trong **$O(n)$ thời gian** và **$O(1)$ bộ nhớ phụ** (không cấp phát Node mới).',
      shortAnswer: 'Dùng 3 con trỏ prev = nullptr, cur = head, next = cur->next',
      explanation: '```cpp\nLLNode* reverseLinkedList(LLNode* head) {\n  LLNode *prev = nullptr, *cur = head;\n  while (cur != nullptr) {\n    LLNode* next = cur->next; // Lưu nút kế trước khi bẻ liên kết!\n    cur->next = prev;         // Đảo mũi tên về trước\n    prev = cur;               // Tịnh tiến prev\n    cur = next;               // Tịnh tiến cur\n  }\n  return prev; // prev trở thành head mới\n}\n```',
      simConfig: { mode: 'linear', linMode: 'linked-list', input: 'addtail 10, addtail 20, addtail 30, addtail 40, reverse' }
    }
  ];

  if (global.ExamBank && Array.isArray(global.ExamBank.QUESTIONS)) {
    global.ExamBank.QUESTIONS.push(...EXTRA_QUESTIONS);
  }
})(window);
