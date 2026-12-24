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
    },

    /* ======================================================================
       SET 10: BỔ SUNG TOÀN DIỆN TỪ QUIZ VƯƠNG BÁ THỊNH (7 FILE CHƯA KHAI THÁC + CHUYÊN ĐỀ MỎNG),
       QUIZ AVL TRẦN NGỌC BẢO DUY, DSA_FINAL_HK211, RECURSION/STACKQUEUE & LAB_DOT2_HK202
       ====================================================================== */
    /* --- A. Quiz Graph — ThS. Vương Bá Thịnh (6 câu) --- */
    {
      id: 'quiz-vbt-graph-q1', examSet: 'quizzes', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Quiz Graph (ThS. Vương Bá Thịnh) – Câu 1',
      title: 'Đọc ma trận kề đồ thị có hướng 6 đỉnh A..F (đếm cạnh & đường đi)',
      prompt: 'Cho đồ thị có hướng $G = (V, E)$ với $V = \\{A, B, C, D, E, F\\}$ và ma trận kề:\n```text\nA: 0 1 1 0 0 0\nB: 0 0 0 0 1 0\nC: 0 0 0 1 1 0\nD: 0 0 0 0 1 1\nE: 1 1 0 0 0 0\nF: 0 0 0 0 0 0\n```\nPhát biểu nào sau đây **SAI (INCORRECT)**?',
      choices: [
        'Từ D có ít nhất một đường đi đến A',
        'F có cạnh nối trực tiếp đến D',
        'G có tổng cộng 9 cạnh (cung) có hướng',
        'E nối trực tiếp đến A và B'
      ],
      correct: 1,
      explanation: '• Đếm số phần tử `1` trong ma trận: A(2) + B(1) + C(2) + D(2) + E(2) + F(0) = **9 cung** (C đúng).\n• Hàng E có `1` ở cột A, B ⇒ E→A, E→B (D đúng). Đường `D → E → A` tồn tại (A đúng).\n• Hàng **F toàn số 0** (bậc ra = 0) ⇒ chỉ có `D → F`, **KHÔNG có** `F → D` (**B SAI**)!',
      simConfig: { mode: 'graph', algo: 'bfs', directed: true, start: 'A', edges: 'A B\nA C\nB E\nC D\nC E\nD E\nD F\nE A\nE B' }
    },
    {
      id: 'quiz-vbt-graph-q2', examSet: 'quizzes', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz Graph (ThS. Vương Bá Thịnh) – Câu 2 & 3',
      title: 'Duyệt DFS đệ quy & BFS trên đồ thị có hướng 6 đỉnh A..F',
      prompt: 'Cùng ma trận kề có hướng ở trên (`A→{B,C}`, `B→{E}`, `C→{D,E}`, `D→{E,F}`, `E→{A,B}`, `F→∅`), bắt đầu từ đỉnh **`A`** (ưu tiên đỉnh kề theo thứ tự alphabet). Thứ tự duyệt **DFS (đệ quy)** và **BFS** lần lượt là:',
      choices: [
        'DFS: A B E C D F  |  BFS: A B C E D F',
        'DFS: A B C D E F  |  BFS: A B C D F E',
        'DFS: A B D E F C  |  BFS: A B C E D F',
        'DFS: A C D B F E  |  BFS: A B C D E F'
      ],
      correct: 0,
      explanation: '• **DFS đệ quy từ A:** `A → B → E` (`A, B` đã thăm, quay lui về `A`) `→ C → D → F` ⇒ **`A B E C D F`** (đã kiểm chứng bằng Graph Engine!).\n• **BFS từ A:** `Q=[A]` → lấy `A` (push `B, C`) → lấy `B` (push `E`) → lấy `C` (push `D`) → lấy `E` → lấy `D` (push `F`) → lấy `F` ⇒ **`A B C E D F`**!',
      simConfig: { mode: 'graph', algo: 'dfs-rec', directed: true, start: 'A', edges: 'A B\nA C\nB E\nC D\nC E\nD E\nD F\nE A\nE B' }
    },
    {
      id: 'quiz-vbt-graph-q6', examSet: 'quizzes', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz Graph (ThS. Vương Bá Thịnh) – Câu 6',
      title: 'Duyệt DFS đồ thị vô hướng có 1 đỉnh cô lập F',
      prompt: 'Cho đồ thị vô hướng $V = \\{A, B, C, D, E, F\\}$ với các cạnh: `A-B, A-C, A-E, B-D, B-E, C-D, C-E, D-E` (đỉnh `F` cô lập). Thứ tự duyệt **DFS (đệ quy)** bắt đầu từ `A` (sau đó xét tiếp đỉnh chưa thăm theo alphabet) là:',
      choices: [
        'A C D B E F',
        'A B D C E F',
        'A E D C B F',
        'A B C D E F'
      ],
      correct: 1,
      explanation: '• Từ `A`, kề nhỏ nhất là `B` → từ `B`, kề chưa thăm nhỏ nhất là `D` → từ `D`, kề chưa thăm nhỏ nhất là `C` → từ `C`, kề chưa thăm duy nhất là `E` → quay lui hết thành phần 1 → thăm nốt đỉnh cô lập **`F`**!\n⇒ **`A B D C E F`**!',
      simConfig: { mode: 'graph', algo: 'dfs-rec', directed: false, start: 'A', edges: 'A B\nA C\nA E\nB D\nB E\nC D\nC E\nD E' }
    },
    {
      id: 'quiz-vbt-graph-q8', examSet: 'quizzes', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Quiz Graph (ThS. Vương Bá Thịnh) – Câu 8 & 9',
      title: 'Đếm số cạnh đồ thị vô hướng từ ma trận kề đối xứng',
      prompt: 'Cho đồ thị vô hướng 5 đỉnh `A..E` có ma trận kề đối xứng với tổng cộng **16 phần tử `1`** (đường chéo chính toàn `0`). Số cạnh của đồ thị vô hướng này là bao nhiêu?',
      choices: ['16 cạnh', '8 cạnh', '10 cạnh', '4 cạnh'],
      correct: 1,
      explanation: 'Trong ma trận kề của đồ thị vô hướng không có khuyên, mỗi cạnh $(u, v)$ được tính **2 lần** (`A[u][v] = 1` và `A[v][u] = 1`). Theo định lý bắt tay: $|E| = \\frac{\\sum \\deg(v)}{2} = \\frac{16}{2} =$ **`8` cạnh**!',
      simConfig: { mode: 'graph', algo: 'bfs', directed: false, start: 'A', edges: 'A B\nA C\nA E\nB D\nB E\nC D\nC E\nD E' }
    },
    {
      id: 'quiz-vbt-graph-q10', examSet: 'quizzes', topic: 'graph', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Quiz Graph (ThS. Vương Bá Thịnh) – Câu 10',
      title: 'Tính chất cơ bản của đồ thị G = (V, E)',
      prompt: 'Với đồ thị đơn có hướng hoặc vô hướng $G = (V, E)$, phát biểu nào sau đây **ĐÚNG**?',
      choices: [
        '$E \\subseteq V \\times V$ (tập cạnh là tập con tích Đề-các của tập đỉnh)',
        '$|E| \\le |V|^2$ (tối đa mỗi cặp đỉnh có 1 cung)',
        'Biểu diễn quan hệ trừu tượng giữa các đối tượng (đỉnh)',
        'Tất cả các phát biểu trên đều đúng'
      ],
      correct: 3,
      explanation: 'Cả 3 tính chất về định nghĩa tập hợp ($E \\subseteq V \\times V$), giới hạn số cạnh ($|E| \\le |V|^2$) và ý nghĩa trừu tượng đều hoàn toàn chính xác!',
      simConfig: { mode: 'graph', algo: 'bfs', directed: false, start: 'A', edges: 'A B\nB C\nC A' }
    },
    {
      id: 'theory-graph-bellman-fw', examSet: 'quizzes', topic: 'graph', qtype: 'mcq', lo: 'L.O.3.2',
      source: 'Bổ sung Trọng tâm Đường đi ngắn nhất (CO2003 Mở rộng)',
      title: 'So sánh Dijkstra vs Bellman-Ford vs Floyd-Warshall khi có cạnh âm',
      prompt: 'Cho đồ thị có hướng có **cạnh trọng số âm** (không có chu trình âm). Thuật toán nào tìm đường đi ngắn nhất **1 nguồn (SSSP)** luôn đúng, và thuật toán nào tìm đường đi ngắn nhất **giữa mọi cặp đỉnh (APSP)**?',
      choices: [
        'Dijkstra ($O((V+E)\\log V)$) và Prim ($O(E\\log V)$)',
        'Bellman-Ford ($O(VE)$) và Floyd-Warshall ($O(V^3)$)',
        'Kruskal ($O(E\\log E)$) và BFS ($O(V+E)$)',
        'Dijkstra ($O(V^2)$) và Topological Sort ($O(V+E)$)'
      ],
      correct: 1,
      explanation: '• **Dijkstra** tham lam chốt đỉnh nhỏ nhất nên **SAI** khi có cạnh âm.\n• **Bellman-Ford** lặp relax toàn bộ $E$ cạnh đúng $|V|-1$ lần ($O(VE)$) → xử lý được **cạnh âm** và **phát hiện chu trình âm** (nếu vòng thứ $|V|$ vẫn relax được)!\n• **Floyd-Warshall** quy hoạch động 3 vòng lặp ($O(V^3)$) → tìm đường đi ngắn nhất **mọi cặp đỉnh (APSP)**!',
      simConfig: { mode: 'graph', algo: 'dijkstra', directed: true, start: 'A', edges: 'A B 4\nA C 2\nC B 1\nB D 3\nC D 5' }
    },

    /* --- B. Quiz B-Tree — ThS. Vương Bá Thịnh (5 câu) --- */
    {
      id: 'quiz-vbt-btree-q1', examSet: 'quizzes', topic: 'btree', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz B-Tree (ThS. Vương Bá Thịnh) – Câu 1 & 2',
      title: 'Xử lý thiếu khóa (underflow) khi xóa trong B-Tree',
      prompt: 'Trong B-Tree bậc $m$, khi xóa 1 khóa ở nút trong (internal node) và khi một nút bị **thiếu khóa** ($< \\lceil m/2 \\rceil - 1$), quy trình chuẩn là:',
      choices: [
        'Luôn xóa trực tiếp nút và đẩy toàn bộ con lên cha',
        'Nếu không ở lá thì thay bằng khóa **lớn nhất cây con trái** (đưa về xóa ở lá); khi thiếu khóa thì **mượn (Borrow/rotate)** anh em trái/phải, nếu không đủ thì **gộp (Merge/combine)** với anh em',
        'Chỉ mượn từ nút gốc và không bao giờ gộp nút',
        'Duyệt lại toàn bộ cây để xây lại từ đầu'
      ],
      correct: 1,
      explanation: 'Quy tắc vàng B-Tree: mọi phép xóa đều quy về **xóa ở nút lá** (thay khóa ở nút trong bằng Predecessor — lớn nhất nhánh trái hoặc Successor). Nếu lá thiếu khóa: ưu tiên **Borrow** (mượn qua nút cha từ anh em liền kề có dư), không dư thì **Merge** với anh em kèm 1 khóa của cha!',
      simConfig: { mode: 'btree', order: 3, insert: '1,3,5,7,9,2,4,6,8,10,12', del: '3,12' }
    },
    {
      id: 'quiz-vbt-btree-q5', examSet: 'quizzes', topic: 'btree', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Quiz B-Tree (ThS. Vương Bá Thịnh) – Câu 5',
      title: 'Độ phức tạp tìm kiếm trên B-Tree bậc m',
      prompt: 'Theo giáo trình CO2003 (Quiz B-Tree ThS. Vương Bá Thịnh), độ phức tạp tìm kiếm xấu nhất trên **B-Tree bậc $m$** có $n$ phần tử là:',
      choices: ['$O(1)$', '$O(n)$', '$O(\\log_{m/2} n)$', '$O(n \\log n)$'],
      correct: 2,
      explanation: 'Mỗi nút không phải gốc trong B-Tree bậc $m$ có ít nhất $\\lceil m/2 \\rceil$ nhánh con ⇒ chiều cao $h \\le \\lfloor \\log_{\\lceil m/2 \\rceil}(\\frac{n+1}{2}) \\rfloor + 1 = \\mathbf{O(\\log_{m/2} n)}$!',
      simConfig: { mode: 'btree', order: 5, insert: '3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56' }
    },
    {
      id: 'quiz-vbt-btree-q6', examSet: 'quizzes', topic: 'btree', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz B-Tree (ThS. Vương Bá Thịnh) – Câu 6',
      title: 'Vị trí tách nút (Split) khi B-Tree bị tràn (Overflow)',
      prompt: 'Khi chèn 1 khóa mới làm một nút B-Tree vượt quá $m - 1$ khóa (overflow), ta **tách nút (split)** như thế nào?',
      choices: [
        'Luôn tách ở phần tử cuối cùng và đẩy phần tử cuối sang nút mới',
        'Luôn tách tại vị trí **giữa (middle / median)** của mảng khóa đã sắp xếp; đẩy khóa giữa lên cha và chuyển nửa phải sang nút mới',
        'Luôn tách ngay tại vị trí khóa mới vừa chèn',
        'Xóa khóa nhỏ nhất để nhường chỗ cho khóa mới'
      ],
      correct: 1,
      explanation: 'Tách tại **median** (chính giữa) đảm bảo cả hai nút sau khi tách đều giữ tối thiểu $\\lceil m/2 \\rceil - 1$ khóa, bảo toàn bất biến cân bằng chiều cao của B-Tree!',
      simConfig: { mode: 'btree', order: 3, insert: '1,3,5,7,9' }
    },
    {
      id: 'quiz-vbt-btree-q8', examSet: 'quizzes', topic: 'btree', qtype: 'short', lo: 'L.O.2.2',
      source: 'Quiz B-Tree (ThS. Vương Bá Thịnh) – Câu 8',
      title: 'Chiều cao B-Tree bậc m = 3 sau khi chèn 1, 3, 5, 7, 9, 2, 4, 6, 8',
      prompt: 'Chèn lần lượt các khóa **`1, 3, 5, 7, 9, 2, 4, 6, 8`** vào **B-Tree rỗng bậc `m = 3`**. Tính **chiều cao** của cây (gốc = mức 0, 1 tầng duy nhất có chiều cao = 1)?',
      shortAnswer: '3',
      explanation: '• B-Tree bậc $m=3$ chứa tối đa $m-1 = 2$ khóa/nút (tràn ở khóa thứ 3).\n• Sau khi chèn đủ 9 khóa `1..9`, cây có 3 tầng (`H = 3`) — đã kiểm chứng trực tiếp bằng B-Tree Engine ở khung bên phải!',
      simConfig: { mode: 'btree', order: 3, insert: '1,3,5,7,9,2,4,6,8' }
    },
    {
      id: 'quiz-vbt-btree-q9', examSet: 'quizzes', topic: 'btree', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz B-Tree (ThS. Vương Bá Thịnh) – Câu 9',
      title: 'Các khóa ở tầng lá B-Tree (m=3) sau khi chèn 1..12 rồi xóa 3 và 12',
      prompt: 'Chèn lần lượt **`1, 3, 5, 7, 9, 2, 4, 6, 8, 10, 12`** vào B-Tree bậc `m = 3`, sau đó lần lượt **xóa `3` và `12`**. Tập các khóa nằm ở **tầng lá** theo thứ tự trái → phải là:',
      choices: ['1 4 5 8 10', '1 5 9 4 10', '1 4 6 8 10', '1 2 4 7 10'],
      correct: 2,
      explanation: 'Đã mô phỏng & kiểm chứng từng bước bằng B-Tree Engine: sau khi chèn đủ 11 khóa rồi xóa `3` (mượn/gộp) và xóa `12`, dãy khóa nằm ở các nút lá là **`1 4 6 8 10`** (**Đáp án C**)!',
      simConfig: { mode: 'btree', order: 3, insert: '1,3,5,7,9,2,4,6,8,10,12', del: '3,12' }
    },

    /* --- C. Quiz Heap — ThS. Vương Bá Thịnh (4 câu) --- */
    {
      id: 'quiz-vbt-heap-q2', examSet: 'quizzes', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz Heap (ThS. Vương Bá Thịnh) – Câu 2',
      title: 'Max-Heap 22 phần tử sau 3 lần xóa gốc (pop)',
      prompt: 'Cho Max-Heap `{98, 97, 88, 92, 65, 57, 43, 87, 67, 39, 30, 29, 2, 1, 23, 80, 61, 50, 3, 31, 28, 25}`. Mảng Heap còn lại sau **3 lần xóa phần tử lớn nhất** là:',
      choices: [
        '{88, 65, 57, 43, 87, 67, 39, 30, 29, 2, 1, 23, 80, 61, 50, 3, 31, 28, 25}',
        '{88, 87, 57, 80, 65, 31, 43, 61, 67, 39, 30, 29, 2, 1, 23, 25, 28, 50, 3}',
        '{92, 65, 57, 43, 87, 67, 39, 30, 29, 2, 1, 23, 80, 61, 50, 3, 31, 28, 25}',
        '{88, 87, 80, 57, 65, 31, 43, 61, 67, 39, 30, 29, 2, 1, 23, 25, 28, 50, 3}'
      ],
      correct: 1,
      explanation: '3 phần tử bị lấy ra lần lượt là `98, 97, 92` (thay bằng `25, 28, 31` rồi `ReHeapDown`). Kết quả kiểm chứng bằng Heap Engine: **`{88, 87, 57, 80, 65, 31, 43, 61, 67, 39, 30, 29, 2, 1, 23, 25, 28, 50, 3}`**!',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '98,97,88,92,65,57,43,87,67,39,30,29,2,1,23,80,61,50,3,31,28,25', ops: 'pop,pop,pop' }
    },
    {
      id: 'quiz-vbt-heap-q3', examSet: 'quizzes', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz Heap (ThS. Vương Bá Thịnh) – Câu 3',
      title: 'Chèn tuần tự xây Max-Heap từ {52, 35, 67, 27, 93, 13, 92, 23, 54, 28}',
      prompt: 'Xây dựng **Max-Heap** bằng cách **chèn tuần tự (`ReHeapUp`)** các khóa `{52, 35, 67, 27, 93, 13, 92, 23, 54, 28}`. Mảng Max-Heap thu được là:',
      choices: [
        '{93, 67, 92, 35, 54, 13, 52, 23, 27, 28}',
        '{93, 67, 92, 54, 35, 13, 52, 23, 27, 28}',
        '{93, 92, 67, 54, 52, 35, 28, 27, 23, 13}',
        '{93, 54, 92, 52, 35, 13, 67, 23, 27, 28}'
      ],
      correct: 1,
      explanation: '• **Chèn tuần tự (`ReHeapUp`):** **`{93, 67, 92, 54, 35, 13, 52, 23, 27, 28}`** (Đáp án B!).\n• *(So sánh nhanh: nếu dùng **Floyd `BuildHeap` $O(n)$** từ `i = 4..0` thì ra **`{93, 54, 92, 52, 35, 13, 67, 23, 27, 28}`** — đáp án D! Rất hay ra bẫy phân biệt hai cách build!)*',
      simConfig: { mode: 'heap', type: 'max', build: 'seq', arr: '52,35,67,27,93,13,92,23,54,28' }
    },
    {
      id: 'quiz-vbt-heap-q7', examSet: 'quizzes', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz Heap (ThS. Vương Bá Thịnh) – Câu 7 & 8',
      title: 'Thực hiện ReHeapDown trên cây ngoặc 10(21(16(13,15),12),32(20,30))',
      prompt: 'Cho cây gần là Max-Heap: `10 (21 (16 (13 15) 12) 32 (20 30))`. Kết quả sau khi gọi **`reheapDown(root)`** tại gốc `10` là:',
      choices: [
        '32 (21 (16 (13 15) 12) 30 (10 20))',
        '32 (21 (16 (13 15) 12) 10 (20 30))',
        '32 (21 (16 (12 13) 15) 30 (10 20))',
        '32 (21 (16 (13 15) 12) 30 (20 10))'
      ],
      correct: 3,
      explanation: '• Bước 1: so sánh `10` với 2 con `21, 32` → chọn con lớn hơn là **`32`**, hoán đổi `10 ↔ 32` → `32(21..., 10(20, 30))`.\n• Bước 2: so sánh `10` với 2 con `20, 30` → chọn con lớn hơn là **`30`**, hoán đổi `10 ↔ 30` → **`32 (21 (16 (13 15) 12) 30 (20 10))`**!',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '10,21,32,16,12,20,30,13,15', ops: '' }
    },
    {
      id: 'quiz-vbt-heap-q9', examSet: 'quizzes', topic: 'heap', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Quiz Heap (ThS. Vương Bá Thịnh) – Câu 9',
      title: 'Nhận diện mảng thỏa mãn bất biến Max-Heap',
      prompt: 'Mảng 0-indexed nào sau đây là một **Max-Heap hợp lệ** (`a[i] >= a[2i+1]` và `a[i] >= a[2i+2]`)?',
      choices: [
        '38, 26, 11, 21, 23, 7, 3, 2, 13, 15',
        '39, 26, 17, 18, 27, 7, 4, 21, 2, 12',
        '44, 36, 17, 25, 1, 7, 26, 2, 3, 19',
        '40, 12, 31, 20, 25, 5, 4, 1, 3, 15'
      ],
      correct: 0,
      explanation: '• **(b) Sai:** `a[1]=26 < a[4]=27` và `a[3]=18 < a[7]=21`.\n• **(c) Sai:** `a[2]=17 < a[6]=26` và `a[4]=1 < a[9]=19`.\n• **(d) Sai:** `a[1]=12 < a[3]=20` và `a[4]=25`.\n• **(a) ĐÚNG:** mọi nút cha `0..4` đều lớn hơn hoặc bằng các con của nó!',
      simConfig: { mode: 'heap', type: 'max', build: 'given', arr: '38,26,11,21,23,7,3,2,13,15' }
    },

    /* --- D. Quiz Hashing, Sorting, List, Stack-Queue, Tree-BST, Recursion — ThS. Vương Bá Thịnh (12 câu) --- */
    {
      id: 'quiz-vbt-hash-q2', examSet: 'quizzes', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Quiz Hashing (ThS. Vương Bá Thịnh) – Câu 2 & 3',
      title: 'Dò bậc hai (Quadratic) vs Băm đôi (Double Hashing) M = 7 chèn 3,5,7,10,4,17',
      prompt: 'Cho bảng băm rỗng `M = 7`, `h(k) = k mod 7`, lần lượt chèn **`3, 5, 7, 10, 4, 17`**. Kết quả bảng với **Quadratic Probing** $(h(k) + i^2) \\bmod 7$ và **Double Hashing** ($h_2(k) = 1 + k \\bmod 2$) lần lượt là:',
      choices: [
        'Quad: {7, 4, -, 3, 10, 5, -} (17 kẹt)  |  Double: {7, -, 17, 3, 10, 5, 4}',
        'Quad: {7, 4, 17, 3, 10, 5, -}  |  Double: {7, 17, 10, 3, 4, 5, -}',
        'Quad: {7, 4, -, 3, 10, 5, 17}  |  Double: {7, -, 10, 3, 4, 5, 17}',
        'Quad: {3, 5, 7, 10, 4, 17, -}  |  Double: {3, 5, 7, 10, 4, 17, -}'
      ],
      correct: 0,
      explanation: '• **Quadratic (`+ i² mod 7`):** `3→3, 5→5, 7→0, 10→3+1=4, 4→4+4=1`; tới `17`: `h=3` → thử `3+0=3`, `3+1=4`, `3+4=0`, `3+9=5` (chu kỳ mod 7 chỉ sinh `{3, 4, 0, 5}`!) ⇒ **không tìm được khe trống `2` hay `6`!**\n• **Double (`h2=1+k%2`):** `17` có `h1=3, h2=2` → `3` (đầy), `5` (đầy), `0` (đầy), **`2` (trống!)** ⇒ **`{7, -, 17, 3, 10, 5, 4}`**!',
      simConfig: { mode: 'hash', size: 7, hashFn: 'mod', method: 'quadratic', c1: 0, c2: 1, b0: 0, keys: '3,5,7,10,4,17' }
    },
    {
      id: 'quiz-vbt-hash-q5', examSet: 'quizzes', topic: 'hashing', qtype: 'short', lo: 'L.O.3.1',
      source: 'Quiz Hashing (ThS. Vương Bá Thịnh) – Câu 5',
      title: 'Số phép so sánh tìm khóa 17 trên bảng băm Linear Probing M = 7',
      prompt: 'Cho bảng băm `{7, 17, -, 3, 10, 5, 11}` (`M = 7`, `h(k) = k mod 7`, Linear Probing `+i mod 7`). Bỏ qua thời gian tính hàm băm, cần bao nhiêu phép **so sánh** để tìm thấy khóa **`17`**?',
      shortAnswer: '6',
      explanation: '• `h(17) = 17 mod 7 = 3`.\n• Dò tuyến tính vòng quanh mảng: `[3]=3` (1) → `[4]=10` (2) → `[5]=5` (3) → `[6]=11` (4) → `[0]=7` (5) → **`[1]=17` (6 — tìm thấy!)**.\n⇒ Tổng cộng **`6`** phép so sánh!',
      simConfig: { mode: 'hash', size: 7, hashFn: 'mod', method: 'linear', c1: 1, keys: '3,5,7,10,11,17' }
    },
    {
      id: 'quiz-vbt-sort-q1', examSet: 'quizzes', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.1',
      source: 'Quiz Sắp xếp (ThS. Vương Bá Thịnh) – Câu 1 & 2',
      title: 'Chọn giải thuật sắp xếp tối ưu cho Linked List & mảng gần sắp xếp / đảo ngược',
      prompt: 'Trong các tình huống sau, nhận định nào **ĐÚNG**?',
      choices: [
        'QuickSort luôn tối ưu nhất cho Linked List',
        'Merge Sort tốt nhất cho Linked List; Insertion Sort tối ưu nhất cho mảng gần đã sắp xếp; Selection Sort ít đổi chỗ nhất ($\\le n-1$) cho mảng đảo ngược',
        'Bubble Sort luôn có ít phép di chuyển nhất cho mọi mảng đảo ngược',
        'External sorting dùng khi dữ liệu nằm gọn hoàn toàn trong RAM'
      ],
      correct: 1,
      explanation: '• **Linked List:** Merge Sort tách/trộn bằng con trỏ $O(n\\log n)$, không tốn mảng phụ $O(n)$ và không cần truy cập ngẫu nhiên `a[i]`!\n• **Gần sắp xếp:** Insertion Sort chạy gần $O(n)$ (adaptive).\n• **Ít swap nhất trên mảng đảo ngược:** Selection Sort luôn $\\le n - 1$ lần hoán đổi!',
      simConfig: { mode: 'sort', algo: 'merge', arr: '38,27,43,3,9,82,10' }
    },
    {
      id: 'quiz-vbt-sort-q9', examSet: 'quizzes', topic: 'sorting', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Quiz Sắp xếp (ThS. Vương Bá Thịnh) – Câu 9 & 10',
      title: 'Phân biệt Internal Sorting vs External Sorting & Radix/Counting Sort',
      prompt: 'Khi dữ liệu **quá lớn không thể nạp vừa vào bộ nhớ chính (RAM)** thì ta dùng loại sắp xếp nào? Và nhóm thuật toán nào có thể đạt thời gian tuyến tính $O(n)$ (không dựa trên so sánh)?',
      choices: [
        'Internal Sorting  |  QuickSort',
        'External Sorting (thường dùng K-way Merge)  |  Counting Sort / Radix Sort ($O(d(n+k))$)',
        'Internal Sorting  |  Heap Sort',
        'Bubble Sorting  |  Selection Sort'
      ],
      correct: 1,
      explanation: '• **External Sorting:** dữ liệu vượt dung lượng RAM, phải chia thành các run trên ổ cứng rồi trộn (External Merge Sort).\n• **Non-comparison Sorting:** **Counting Sort** ($O(n+k)$) và **Radix Sort** ($O(d(n+k))$, dùng Queue theo từng chữ số từ hàng đơn vị LSD lên) phá vỡ cận dưới $\\Omega(n\\log n)$ của sắp xếp so sánh!',
      simConfig: { mode: 'sort', algo: 'merge', arr: '12,11,13,5,6,7' }
    },
    {
      id: 'quiz-vbt-list-q14', examSet: 'quizzes', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz List (ThS. Vương Bá Thịnh) – Câu 14 & 17',
      title: 'Xóa an toàn 1 nút p và giải phóng toàn bộ Singly Linked List',
      prompt: 'Cho Singly Linked List có con trỏ `head`, `p` là nút cần xóa và `p_pre` là nút đứng ngay trước `p` (`NULL` nếu `p == head`). Đoạn mã nào xóa nút `p` **đúng & không rò rỉ bộ nhớ / lỗi NULL**?',
      choices: [
        'if (p_pre == NULL) head = p->link; else p_pre->link = p->link; delete p_pre; count--;',
        'p_pre->link = p->link; delete p; count--;',
        'if (p_pre == NULL) head = p->link; else p_pre->link = p->link; delete p; count--;',
        'p_pre->link = p->link; p->link = p_pre; count--;'
      ],
      correct: 2,
      explanation: 'Phải kiểm tra **`if (p_pre == NULL)`** (trường hợp xóa đúng `head` → cập nhật `head = p->link`), ngược lại mới nối `p_pre->link = p->link`, cuối cùng **`delete p;`** (KHÔNG `delete p_pre;`!) và giảm `count--`.',
      simConfig: { mode: 'linear', linMode: 'linked-list', input: 'addtail 10, addtail 20, addtail 30, reverse' }
    },
    {
      id: 'quiz-vbt-list-q18', examSet: 'quizzes', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz List (ThS. Vương Bá Thịnh) – Câu 18',
      title: 'Tìm kiếm giá trị trong Ordered Linked List (tránh bẫy p->data > value)',
      prompt: 'Khi tìm `value` trong một **Singly Linked List tăng dần**, sau vòng lặp `p_pre = NULL; p = head; while (p != NULL && p->data < value) { p_pre = p; p = p->link; }`, câu lệnh `return` nào **chính xác tuyệt đối**?',
      choices: [
        'return (p != NULL);',
        'if (p == NULL) return 0; else return (p->data == value);',
        'return (p_pre != NULL);',
        'return (p == NULL);'
      ],
      correct: 1,
      explanation: 'Bẫy cực hay! Nếu `value = 15` mà danh sách là `10 → 20`, vòng lặp dừng tại `p = 20` (`p != NULL`!) nhưng `15` **không hề có trong danh sách**! Do đó bắt buộc kiểm tra **`p != NULL && p->data == value`**!',
      simConfig: { mode: 'linear', linMode: 'linked-list', input: 'addtail 10, addtail 20, addtail 30' }
    },
    {
      id: 'quiz-vbt-sq-q9', examSet: 'quizzes', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz Stack-Queue (ThS. Vương Bá Thịnh) – Câu 9 & 18',
      title: 'Đảo ngược 1 Stack bằng cấu trúc phụ (Stack vs Queue)',
      prompt: 'Cách nào sau đây **đảo ngược** đúng thứ tự các phần tử bên trong một `Stack`?',
      choices: [
        'Pop hết sang `stack_tmp`, rồi Pop `stack_tmp` Push lại về `stack`',
        'Pop hết sang `queue`, rồi Dequeue từ `queue` Push lại về `stack`',
        'Pop hết sang `list_tmp` bằng `InsertFirst`, rồi `RemoveFirst` Push lại về `stack`',
        'Top hết sang `queue`, rồi Dequeue Push lại về `stack`'
      ],
      correct: 1,
      explanation: '• Đẩy `Stack [1,2,3(top)]` sang **`Queue`**: Pop `3,2,1` → `Queue [3(front),2,1]`. Dequeue `3,2,1` Push lại `Stack` → **`Stack [3,2,1(top)]`** (ĐẢO THÀNH CÔNG!).\n• Chuyển qua `stack_tmp` bị đảo 2 lần → **về nguyên cũ**! Dùng `Top` không làm rỗng Stack → lặp vô hạn!',
      simConfig: { mode: 'linear', linMode: 'brackets', input: '((()))' }
    },
    {
      id: 'quiz-vbt-tree-q6', examSet: 'quizzes', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Quiz Tree-BST (ThS. Vương Bá Thịnh) – Câu 6',
      title: 'Bẫy NULL pointer khi duyệt BFS cây nhị phân',
      prompt: 'Khi duyệt cây nhị phân theo chiều rộng (BFS) bằng `Queue`, lỗi phổ biến nào khiến chương trình bị crash (Segmentation Fault) khi gặp **cây rỗng**?',
      choices: [
        'Dùng `Queue` thay vì `Stack`',
        'Gọi `q.enQueue(root)` mà **không kiểm tra `if (root != NULL)`** trước vòng lặp `while (!q.isEmpty())`',
        'Kiểm tra `if (p->left != NULL)` trước khi push con trái',
        'In `p->data` trước khi xét con trái và con phải'
      ],
      correct: 1,
      explanation: 'Nếu cây rỗng (`root == NULL`) mà vẫn `enQueue(NULL)`, `q.isEmpty()` sẽ trả về **`false`**, vòng lặp lấy `p = NULL` ra rồi truy cập `p->data` → **Segmentation Fault**!',
      simConfig: { mode: 'bst', submode: 'build', insert: '50,30,70,20,40,60,80' }
    },
    {
      id: 'quiz-vbt-rec-q3', examSet: 'quizzes', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.1',
      source: 'Quiz Đệ quy (ThS. Vương Bá Thịnh) – Câu 3 & 4',
      title: 'Lỗi thiếu điều kiện dừng (base case) trong binary_search và gcd đệ quy',
      prompt: 'Cho hàm đệ quy:\n```cpp\nint binary_search(int A[], int T, int L, int R) {\n  int m = (L + R) / 2;\n  if (A[m] == T) return m;\n  else if (A[m] < T) return binary_search(A, T, m+1, R);\n  else return binary_search(A, T, L, m-1);\n}\n```\nVấn đề nghiêm trọng nhất của đoạn mã trên là gì?',
      choices: [
        'Không thể tính trung điểm bằng `(L + R) / 2`',
        'Thiếu điều kiện dừng `if (L > R) return -1;` nên khi `T` không có trong `A` sẽ đệ quy vô hạn / tràn mảng',
        'Phải đổi `A[m] < T` thành `A[m] > T`',
        'Hoàn toàn đúng, chạy trong $O(\\log n)$'
      ],
      correct: 1,
      explanation: 'Mọi hàm `binary_search` đệ quy đều bắt buộc có **base case thứ hai**: `if (L > R) return -1;` để dừng an toàn khi phần tử không tồn tại trong mảng!',
      simConfig: { mode: 'search', algo: 'binary', arr: '1,5,8,11,19,22,31,35,40,45,48,49,50', target: 99 }
    },
    {
      id: 'quiz-vbt-rec-q5', examSet: 'quizzes', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.1',
      source: 'Quiz Đệ quy (ThS. Vương Bá Thịnh) – Câu 5',
      title: 'Đệ quy tương hỗ (Mutual Recursion) lặp vô hạn',
      prompt: 'Xét hai hàm:\n```cpp\nint max_rel(int a, int b) { return (a > b) ? a : min_rel(a, b); }\nint min_rel(int a, int b) { return (a > b) ? b : max_rel(a, b); }\n```\nKhi gọi `max_rel(2, 5)`, điều gì sẽ xảy ra?',
      choices: [
        'Trả về 5',
        'Trả về 2',
        'Chạy lặp vô hạn (Stack Overflow) vì `a <= b` không đổi qua hai hàm gọi qua lại',
        'Lỗi biên dịch'
      ],
      correct: 2,
      explanation: 'Với `a = 2, b = 5` (`a <= b`): `max_rel(2,5) → min_rel(2,5) → max_rel(2,5) → ...` — tham số không hề tiến về base case ⇒ **Stack Overflow**!',
      simConfig: { mode: 'complexity', fn: 'fibo', n: 4 }
    },

    /* --- E. Quiz AVL Tree — ThS. Trần Ngọc Bảo Duy (4 câu có đáp án chuẩn BKEL) --- */
    {
      id: 'quiz-bd-avl-q1', examSet: 'quizzes', topic: 'avl-splay', qtype: 'short', lo: 'L.O.2.1',
      source: 'Quiz AVL Tree (ThS. Trần Ngọc Bảo Duy) – Câu 1',
      title: 'Chiều cao tối đa của cây AVL có đúng 7 nút',
      prompt: 'Theo quy ước `chiều cao = mức lá sâu nhất + 1` (gốc có chiều cao `1`), **chiều cao tối đa** của một cây AVL có **7 nút** là bao nhiêu?',
      shortAnswer: '4',
      explanation: 'Dùng công thức số nút tối thiểu AVL: $N(1)=1, N(2)=2, N(3)=4, N(4)=7, N(5)=12$. Vì $N(4) = 7 \\le 7 < N(5) = 12$, chiều cao tối đa là **`4`**!',
      simConfig: { mode: 'avl', ops: '4,2,6,1,3,5,7' }
    },
    {
      id: 'quiz-bd-avl-q5', examSet: 'quizzes', topic: 'avl-splay', qtype: 'short', lo: 'L.O.2.2',
      source: 'Quiz AVL Tree (ThS. Trần Ngọc Bảo Duy) – Câu 5',
      title: 'Chèn 200, 250, 100, 225, 170, 210, 195 vào AVL → Nút tầng thấp nhất',
      prompt: 'Chèn lần lượt **`200, 250, 100, 225, 170, 210, 195`** vào cây AVL rỗng. Liệt kê các nút ở **tầng thấp nhất (sâu nhất)** từ trái sang phải (cách nhau dấu phẩy).',
      shortAnswer: '100, 195, 210, 250',
      explanation: 'Đã kiểm chứng bằng AVL Engine: cây cuối cùng có các mức `L0: [200]`, `L1: [170, 225]`, **`L2: [100, 195, 210, 250]`** — hoàn toàn cân bằng hoàn chỉnh!',
      simConfig: { mode: 'avl', ops: '200,250,100,225,170,210,195' }
    },
    {
      id: 'quiz-bd-avl-q7', examSet: 'quizzes', topic: 'avl-splay', qtype: 'short', lo: 'L.O.2.2',
      source: 'Quiz AVL Tree (ThS. Trần Ngọc Bảo Duy) – Câu 7',
      title: 'Chèn 2020, 128, 72, 190, 200, 120, 150, 132 vào AVL → PreOrder (NLR)',
      prompt: 'Chèn lần lượt **`2020, 128, 72, 190, 200, 120, 150, 132`** vào cây AVL rỗng. Nhập thứ tự duyệt **PreOrder (NLR)** (cách nhau dấu phẩy).',
      shortAnswer: '128, 72, 120, 200, 150, 132, 190, 2020',
      explanation: 'Đã kiểm chứng từng bước bằng AVL Engine & khớp 100% đáp án BKEL: PreOrder = **`128, 72, 120, 200, 150, 132, 190, 2020`**!',
      simConfig: { mode: 'avl', ops: '2020,128,72,190,200,120,150,132' }
    },
    {
      id: 'quiz-bd-avl-q9', examSet: 'quizzes', topic: 'avl-splay', qtype: 'short', lo: 'L.O.2.2',
      source: 'Quiz AVL Tree (ThS. Trần Ngọc Bảo Duy) – Câu 9',
      title: 'AVL chèn 9 nút rồi xóa 19, 150 → Các nút ở mức (level) 2',
      prompt: 'Chèn lần lượt **`2021, 19, 902, 100, 129, 200, 150, 140, 130`** vào cây AVL rỗng, sau đó **xóa `19` và `150`**. Liệt kê các nút ở **mức (level) 2** từ trái sang phải (gốc ở mức 0).',
      shortAnswer: '100, 130, 200, 2021',
      explanation: 'Đã kiểm chứng bằng AVL Engine & khớp 100% đáp án BKEL: `L0: [140]`, `L1: [129, 902]`, **`L2: [100, 130, 200, 2021]`**!',
      simConfig: { mode: 'avl', ops: '2021,19,902,100,129,200,150,140,130', del: '19,150' }
    },

    /* --- F. DSA_FINAL_HK211.pdf (4 câu bổ sung chưa có trong ck211) --- */
    {
      id: 'ck211-extra-q5', examSet: 'ck211', topic: 'bst', qtype: 'mcq', lo: 'L.O.3.3',
      source: 'Đề Cuối kỳ HK211 (DSA_FINAL_HK211) – Câu 5',
      title: 'Hoàn thiện hàm đếm số nút có đúng 2 con trên cây nhị phân',
      prompt: 'Hoàn thiện hàm đệ quy đếm số nút có **đúng 2 con**:\n```cpp\nint foo(Node* node) {\n  if (node == NULL) return 0;\n  if (/*C1*/) return foo(node->left) + foo(node->right) + 1;\n  else        return foo(node->left) + foo(node->right);\n}\n```\nĐiều kiện `/*C1*/` đúng là:',
      choices: [
        'node->left != NULL || node->right != NULL',
        'node->left != NULL && node->right != NULL',
        'node->left == NULL && node->right == NULL',
        'node->left != NULL'
      ],
      correct: 1,
      explanation: 'Nút có đúng 2 con khi **đồng thời** tồn tại con trái **VÀ** con phải (`&&`). (`||` đếm nút có ≥1 con; `== && ==` đếm nút lá!)',
      simConfig: { mode: 'bst', submode: 'build', insert: '50,30,70,20,40,60,80' }
    },
    {
      id: 'ck211-extra-q12', examSet: 'ck211', topic: 'hashing', qtype: 'short', lo: 'L.O.3.1',
      source: 'Đề Cuối kỳ HK211 (DSA_FINAL_HK211) – Câu 12',
      title: 'Interpolation Search tìm khóa 49 trên mảng 25 phần tử',
      prompt: 'Cho dãy `[1, 5, 7, 8, 16, 30, 33, 35, 41, 49, 51, 52, 59, 61, 65, 68, 69, 71, 72, 75, 76, 83, 85, 89, 97]`. Dùng **Interpolation Search** để tìm **`49`**. Số vị trí dò tìm (`probes`) đã đi qua cho đến khi dừng là:',
      shortAnswer: '3',
      explanation: 'Dùng công thức `pos = lo + floor((hi - lo) * (key - a[lo]) / (a[hi] - a[lo]))` — đã kiểm chứng bằng Search Engine: mất đúng **`3`** lần dò để tìm ra `49` tại chỉ số `9`!',
      simConfig: { mode: 'search', algo: 'interpolation', arr: '1,5,7,8,16,30,33,35,41,49,51,52,59,61,65,68,69,71,72,75,76,83,85,89,97', target: 49 }
    },
    {
      id: 'ck211-extra-q13', examSet: 'ck211', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK211 (DSA_FINAL_HK211) – Câu 13',
      title: 'Chiều cao BST sau khi chèn 91, 3, 62, 14, 44, 20, 58, 42, 17, 59, 76, 94',
      prompt: 'Lần lượt thêm **`91, 3, 62, 14, 44, 20, 58, 42, 17, 59, 76, 94`** vào cây BST ban đầu rỗng. **Chiều cao** của cây (1-based) sau khi thêm là:',
      choices: ['5', '6', '7', '8'],
      correct: 2,
      explanation: 'Đường dài nhất từ gốc đi qua 7 nút (`91 → 3 → 62 → 14 → 44 → 20 → 17` và nhánh `... → 58 → 59`) ⇒ Chiều cao **`H = 7`** (đã kiểm chứng bằng BST Engine!).',
      simConfig: { mode: 'bst', submode: 'build', insert: '91,3,62,14,44,20,58,42,17,59,76,94' }
    },
    {
      id: 'ck211-extra-q15', examSet: 'ck211', topic: 'btree', qtype: 'mcq', lo: 'L.O.2.2',
      source: 'Đề Cuối kỳ HK211 (DSA_FINAL_HK211) – Câu 15',
      title: 'Chiều cao B-Tree (m=3) sau khi chèn 46, 99, 25, 60, 48, 15, 92, 57, 93, 45',
      prompt: 'Lần lượt thêm các số **`46, 99, 25, 60, 48, 15, 92, 57, 93, 45`** vào một **B-Tree bậc `m = 3`**. Chiều cao của cây sau khi thêm là:',
      choices: ['2', '3', '4', '5'],
      correct: 1,
      explanation: 'Đã kiểm chứng từng bước split bằng B-Tree Engine (`m = 3`): cây cuối cùng có đúng **`3`** tầng (**`H = 3`**, Đáp án B)!',
      simConfig: { mode: 'btree', order: 3, insert: '46,99,25,60,48,15,92,57,93,45' }
    },

    /* --- G. Tổng hợp Quiz Giữa kỳ [Có đáp án]: Recursion.pdf & StackQueue.pdf (5 câu) --- */
    {
      id: 'quiz-rec-hanoi', examSet: 'quizzes', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.1',
      source: 'Tổng hợp Quiz HCMUT [Có đáp án] – Recursion Q5',
      title: 'Hoàn thiện 3 lời gọi đệ quy bài toán Tháp Hà Nội',
      prompt: 'Hoàn thiện nhánh `else` của hàm `move(int n, char src, char dest, char aux)` chuyển `n` đĩa từ `src` sang `dest` dùng cọc trung gian `aux`:',
      choices: [
        'move(n-1, src, aux, dest); move(1, src, dest, aux); move(n-1, aux, dest, src);',
        'move(n-1, src, aux, dest); move(1, dest, src, aux); move(n-1, aux, dest, src);',
        'move(n-1, src, dest, aux); move(1, src, dest, aux); move(n-1, dest, src, aux);',
        'move(n-1, aux, src, dest); move(1, src, aux, dest); move(n-1, dest, src, aux);'
      ],
      correct: 0,
      explanation: '3 bước kinh điển: (1) dời `n-1` đĩa trên từ `src → aux` (dùng `dest`); (2) dời đĩa lớn nhất từ `src → dest`; (3) dời `n-1` đĩa từ `aux → dest` (dùng `src`). Tổng số bước: $2^n - 1$.',
      simConfig: { mode: 'complexity', fn: 'hanoi', n: 4 }
    },
    {
      id: 'quiz-rec-q7', examSet: 'quizzes', topic: 'complexity', qtype: 'short', lo: 'L.O.1.2',
      source: 'Tổng hợp Quiz HCMUT [Có đáp án] – Recursion Q7',
      title: 'Đếm số dấu "*" in ra của hàm đệ quy func(32)',
      prompt: 'Cho hàm:\n```cpp\nvoid func(int n) {\n  if (n > 1) func(n - 1);\n  for (int i = 0; i < n; i++) cout << "*";\n}\n```\nVới **`n = 32`**, tổng số dấu `*` được in ra là bao nhiêu?',
      shortAnswer: '528',
      explanation: 'Số dấu `*` in ra theo thứ tự quay lui: $1 + 2 + 3 + \\dots + 32 = \\frac{32 \\times 33}{2} =$ **`528`**!',
      simConfig: { mode: 'complexity', fn: 'cmpCount', n: 5 }
    },
    {
      id: 'quiz-rec-q12', examSet: 'quizzes', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.2',
      source: 'Tổng hợp Quiz HCMUT [Có đáp án] – Recursion Q12',
      title: 'Giải phương trình truy hồi tuyến tính func(n) = 3f(n-1) + 4f(n-2)',
      prompt: 'Cho hàm:\n```cpp\nint func(int n) {\n  if (n == 0) return 1;\n  if (n == 1) return 4;\n  return 3 * func(n - 1) + 4 * func(n - 2);\n}\n```\nGiá trị của **`func(15)`** bằng:',
      choices: ['$4^{14}$', '$4^{15}$', '$3^{15} + 4^{15}$', '$2^{15}$'],
      correct: 1,
      explanation: 'Phương trình đặc trưng: $r^2 - 3r - 4 = 0 \\Rightarrow r = 4$ hoặc $r = -1$. Với `f(0) = 1 = 4⁰`, `f(1) = 4 = 4¹`, quy nạp ngay được $f(n) = \\mathbf{4^n} \\implies f(15) = 4^{15} = 1{,}073{,}741{,}824$!',
      simConfig: { mode: 'complexity', fn: 'fibo', n: 5 }
    },
    {
      id: 'quiz-rec-q15', examSet: 'quizzes', topic: 'complexity', qtype: 'short', lo: 'L.O.1.1',
      source: 'Tổng hợp Quiz HCMUT [Có đáp án] – Recursion Q15',
      title: 'Truy vết đệ quy đuôi func(7, 33)',
      prompt: 'Cho hàm:\n```cpp\nint func(int x, int y) {\n  if (x == 0) return y;\n  return func(x - 1, x + y);\n}\n```\nGiá trị của **`func(7, 33)`** là bao nhiêu?',
      shortAnswer: '61',
      explanation: 'Mỗi bước cộng thêm `x` vào `y`: $y + (7 + 6 + 5 + 4 + 3 + 2 + 1) = 33 + \\frac{7 \\times 8}{2} = 33 + 28 =$ **`61`**!',
      simConfig: { mode: 'complexity', fn: 'cmpCount', n: 5 }
    },
    {
      id: 'quiz-sq-p2-q4', examSet: 'quizzes', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Tổng hợp Quiz HCMUT [Có đáp án] – StackQueue P2 Q4',
      title: 'Điều kiện Đầy/Rỗng Circular Queue chứa tối đa n−1 phần tử trên mảng kích thước n',
      prompt: 'Một Circular Queue có sức chứa **`n - 1`** phần tử được cài đặt trên mảng kích thước **`n`**, ban đầu `REAR = FRONT = 0`. Điều kiện nhận biết **ĐẦY** và **RỖNG** là:',
      choices: [
        'Đầy: `(REAR + 1) mod n == FRONT`  |  Rỗng: `REAR == FRONT`',
        'Đầy: `(FRONT + 1) mod n == REAR`  |  Rỗng: `REAR == FRONT`',
        'Đầy: `REAR == FRONT`  |  Rỗng: `(REAR + 1) mod n == FRONT`',
        'Đầy: `(REAR + 1) mod n == FRONT`  |  Rỗng: `(FRONT + 1) mod n == REAR`'
      ],
      correct: 0,
      explanation: 'Quy ước **bỏ trống 1 ô** để phân biệt Đầy và Rỗng khi không dùng biến `count`: Rỗng khi `REAR == FRONT`; Đầy khi bước kế của `REAR` chạm `FRONT`, tức **`(REAR + 1) mod n == FRONT`**!',
      simConfig: { mode: 'linear', linMode: 'circular-queue', input: 'deq, enq 5, enq 2', param: '6;2;5;3,5,1,8' }
    },

    /* --- H. Chủ đề Lý thuyết Mở rộng (Red-Black Tree) — 1 câu nhận diện --- */
    {
      id: 'theory-rbtree-vs-avl', examSet: 'quizzes', topic: 'avl-splay', qtype: 'mcq', lo: 'L.O.2.1',
      source: 'Bổ sung So sánh Cây Cân bằng (AVL vs Red-Black Tree)',
      title: 'So sánh cây Đỏ-Đen (Red-Black Tree) với cây AVL',
      prompt: 'Phát biểu nào sau đây **ĐÚNG** khi so sánh **Red-Black Tree** (dùng trong `std::map` / `std::set` C++) với **AVL Tree**?',
      choices: [
        'Red-Black Tree cân bằng chặt hơn AVL nên tìm kiếm luôn nhanh hơn',
        'AVL cân bằng chặt hơn (chiều cao thấp hơn → tìm kiếm nhanh hơn); Red-Black Tree cho phép chiều cao $\\le 2\\log_2(n+1)$ nhưng **ít phép xoay hơn khi chèn/xóa**',
        'Cả hai đều có thể suy biến thành $O(n)$ giống BST thường',
        'Red-Black Tree không phải là Binary Search Tree'
      ],
      correct: 1,
      explanation: '• **AVL:** `|BF| ≤ 1`, chiều cao $< 1.44\\log_2(n+2)$ → tối ưu cho bài toán **đọc/tìm kiếm nhiều**.\n• **Red-Black Tree:** chiều cao $\\le 2\\log_2(n+1)$, tối đa **2 phép xoay khi chèn / 3 phép xoay khi xóa** → tối ưu cho bài toán **chèn/xóa liên tục** (nên `std::map`, `std::set`, `TreeMap` Java dùng Red-Black Tree)!',
      simConfig: { mode: 'avl', ops: '2,1,4,5,9,3,6,7' }
    },

    /* --- I. Đề thi Thực hành Lab_Dot2_HK202.docx (2 câu Tự luận Code C++/JS có Run & Check 10 testcases!) --- */
    {
      id: 'lab-hk202-largest-num', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.3.2',
      source: 'Đề thi Thực hành Lab Đợt 2 HK202 (Lab_Dot2_HK202.docx) – Bài 1',
      title: 'Largest Number — Ghép mảng số tạo số lớn nhất (Custom Sort Comparator)',
      prompt: 'Cho mảng số nguyên không âm `nums`. Sắp xếp lại các phần tử để khi **ghép chuỗi** tạo thành số lớn nhất có thể, trả về dạng `string`.\n- **Ví dụ 1:** `[10, 2]` → `"210"`\n- **Ví dụ 2:** `[3, 30, 34, 5, 9]` → `"9534330"`',
      shortAnswer: 'Sắp xếp với comparator (s1 + s2 > s2 + s1) và kiểm tra nếu kết quả bắt đầu bằng "0" thì trả "0"',
      explanation: '**Lưu ý trường hợp biên:** `[0, 0]` → `"0"` (KHÔNG trả `"00"`!).\n**Ý tưởng comparator:** So sánh chuỗi `a + b` và `b + a` (`a + b > b + a` thì `a` đứng trước `b`).\n\n```cpp\nstring largestNumber(vector<int> nums) {\n  int n = nums.size();\n  vector<string> s(n);\n  for (int i = 0; i < n; i++) s[i] = to_string(nums[i]);\n  // Sắp xếp chọn / đổi chỗ với comparator: s[i] + s[j] < s[j] + s[i]\n  for (int i = 0; i < n - 1; i++)\n    for (int j = i + 1; j < n; j++)\n      if (s[i] + s[j] < s[j] + s[i]) swap(s[i], s[j]);\n  if (s[0] == "0") return "0";\n  string ans = "";\n  for (int i = 0; i < n; i++) ans += s[i];\n  return ans;\n}\n```',
      simConfig: { mode: 'sort', algo: 'selection', arr: '3,30,34,5,9' }
    },
    {
      id: 'lab-hk202-course-sched', examSet: 'labs_coding', topic: 'coding', qtype: 'coding', lo: 'L.O.3.3',
      source: 'Đề thi Thực hành Lab Đợt 2 HK202 (Lab_Dot2_HK202.docx) – Bài 2',
      title: 'Course Schedule — Kiểm tra xếp lịch học bằng Topological Sort (Kahn BFS)',
      prompt: 'Có `numCourses` môn học đánh số `0..numCourses-1` và danh sách điều kiện tiên quyết `prereq` (mỗi cặp `[a, b]` nghĩa là phải học `b` **trước** `a`, tức có cung `b → a`).\n\nViết hàm `bool canFinish(int numCourses, vector<vector<int>> prereq)` trả về `true` nếu có thể hoàn thành tất cả các môn, ngược lại `false`.',
      shortAnswer: 'Kahn BFS: tính indeg[a]++, đưa mọi đỉnh indeg=0 vào Queue; đếm số đỉnh lấy ra == numCourses',
      explanation: '**Bản chất:** Đồ thị môn học hoàn thành được khi và chỉ khi nó là **DAG (không chứa chu trình)**. Ghi nhận thêm các đỉnh pop khỏi Queue `q` chính là một thứ tự học **Topological Sort** hợp lệ (Course Schedule II)!\n\n```cpp\nbool canFinish(int numCourses, vector<vector<int>> prereq) {\n  vector<vector<int>> adj(numCourses);\n  vector<int> indeg(numCourses, 0);\n  for (int i = 0; i < prereq.size(); i++) {\n    int a = prereq[i][0], b = prereq[i][1];\n    adj[b].push_back(a);\n    indeg[a]++;\n  }\n  queue<int> q;\n  for (int i = 0; i < numCourses; i++)\n    if (indeg[i] == 0) q.push(i);\n  int done = 0;\n  while (!q.empty()) {\n    int u = q.front(); q.pop();\n    done++;\n    for (int j = 0; j < adj[u].size(); j++) {\n      int v = adj[u][j];\n      indeg[v]--;\n      if (indeg[v] == 0) q.push(v);\n    }\n  }\n  return done == numCourses;\n}\n```',
      simConfig: { mode: 'graph', algo: 'topo-kahn', directed: true, start: 'A', edges: 'B A\nC B\nD C' }
    },

    /* ======================================================================
       SET 10: ✨ ĐỀ ÔN DO GEMINI TẠO (BỔ SUNG CÁC PHẦN THIẾU/MỎNG ĐỀ CƯƠNG HK261)
       Lưu ý: 16 câu này KHÔNG phải đề thi thật HCMUT — do Gemini tự biên soạn
       để phủ kín 100% các buổi 1, 2, 3, 5, 8, 9, 10 trong DCMH.CO2003.14.1.
       ====================================================================== */
    {
      id: 'gem-hk261-01', examSet: 'gemini_hk261', topic: 'complexity', qtype: 'mcq', lo: 'L.O.2.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 1: ADT)',
      title: '[Gemini] Phân biệt Abstract Data Type (ADT) và Data Structure',
      prompt: 'Phát biểu nào mô tả **CHÍNH XÁC** nhất sự khác nhau giữa **ADT (Kiểu dữ liệu trừu tượng)** và **Data Structure (Cấu trúc dữ liệu)**?',
      choices: [
        'ADT mô tả *hành vi & giao diện các phép toán* (what), còn Data Structure là *cách tổ chức bộ nhớ & hiện thực cụ thể* (how).',
        'ADT bắt buộc cài bằng con trỏ C++, còn Data Structure luôn cài bằng mảng tĩnh.',
        'ADT chỉ áp dụng cho kiểu nguyên thủy (`int`, `float`), còn Data Structure chỉ dùng cho lớp OOP.',
        'ADT nhanh hơn Data Structure vì không tốn bộ nhớ khi chạy.'
      ],
      correct: 0,
      explanation: 'Ví dụ: **Stack** là ADT với giao diện `push / pop / top / empty`; bạn có thể hiện thực ADT Stack đó bằng **Data Structure** mảng động hoặc Linked List.\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 1 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'linear', linMode: 'brackets', input: '({[]})' }
    },
    {
      id: 'gem-hk261-02', examSet: 'gemini_hk261', topic: 'complexity', qtype: 'mcq', lo: 'L.O.2.2',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 1: C++ Template & Exception)',
      title: '[Gemini] Lợi ích của template<typename T> và try/catch/throw khi cài DSA',
      prompt: 'Khi hiện thực lớp `Stack<T>` tổng quát trong C++, vì sao người ta thường kết hợp **`template<typename T>`** với **`throw std::underflow_error(...)`** khi gọi `pop()` trên Stack rỗng?',
      choices: [
        '`template` giúp tái sử dụng code cho nhiều kiểu dữ liệu `T`; `throw` tách biệt rõ lỗi biên khỏi giá trị trả về hợp lệ (như `-1`).',
        '`template` tự chuyển mọi thuật toán $O(n^2)$ về $O(n \\log n)$ khi biên dịch.',
        '`throw` tự động giải phóng bộ nhớ rò rỉ trong Linked List mà không cần `delete`.',
        'C++ cấm trả về giá trị số nguyên âm nên bắt buộc phải dùng `try/catch`.'
      ],
      correct: 0,
      explanation: 'Nếu `pop()` trả `-1` để báo rỗng thì khi Stack đang chứa số `-1` thật sẽ gây nhầm lẫn nghiêm trọng! `throw` xử lý lỗi tách biệt, còn `template<typename T>` tránh phải viết lặp `IntStack`, `DoubleStack`, `StringStack`.\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 1 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'linear', linMode: 'brackets', input: '((()))' }
    },
    {
      id: 'gem-hk261-03', examSet: 'gemini_hk261', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 2: P và NP)',
      title: '[Gemini] Phân biệt lớp bài toán P và NP',
      prompt: 'Phát biểu nào sau đây **ĐÚNG** về mối quan hệ giữa lớp bài toán **P** và **NP**?',
      choices: [
        'Mọi bài toán thuộc **P** đều thuộc **NP**, vì nếu giải được trong thời gian đa thức thì chắc chắn kiểm chứng được trong thời gian đa thức.',
        'Lớp **NP** có nghĩa là các bài toán "Non-Polynomial" (chắc chắn không có thuật toán nào dưới $O(2^n)$).',
        'Các nhà khoa học đã chứng minh $P = NP$ đối với mọi bài toán đồ thị.',
        'Sắp xếp mảng (`Sorting`) thuộc **NP-Hard** nhưng không thuộc **P**.'
      ],
      correct: 0,
      explanation: '`NP` viết tắt của **Nondeterministic Polynomial time** (kiểm chứng được lời giải ứng viên trong thời gian đa thức), KHÔNG phải "Non-Polynomial"! Vì vậy $P \\subseteq NP$ luôn đúng, còn câu hỏi $P = NP?$ vẫn chưa có lời giải.\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 2 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'complexity', cxMode: 'recursion', n: 5, k: 2 }
    },
    {
      id: 'gem-hk261-04', examSet: 'gemini_hk261', topic: 'complexity', qtype: 'mcq', lo: 'L.O.1.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 2: NP-Complete)',
      title: '[Gemini] Nhận diện bài toán thuộc lớp P so với NP-Complete',
      prompt: 'Trong các bài toán sau, bài toán nào **KHÔNG** phải là ví dụ kinh điển của lớp **NP-Complete** (vì đã có thuật toán giải trong thời gian đa thức)?',
      choices: [
        'Tìm đường đi ngắn nhất giữa 2 đỉnh trên đồ thị trọng số không âm (Dijkstra).',
        'Bài toán thỏa mãn công thức logic (`SAT` / `3-SAT`).',
        'Bài toán kiểm tra tồn tại chu trình Hamilton (`Hamiltonian Cycle`).',
        'Bài toán người bán hàng phiên bản quyết định (`TSP` có tổng độ dài $\\le K$).'
      ],
      correct: 0,
      explanation: 'Dijkstra chạy $O((V+E)\\log V) \\in \\mathbf{P}$! Ngược lại `SAT`, `3-SAT`, `Hamiltonian Cycle`, `TSP` (quyết định) đều là các bài toán NP-Complete kinh điển.\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 2 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'graph', algo: 'dijkstra', directed: false, start: 'A', edges: 'A B 2\nB C 3\nA C 4' }
    },
    {
      id: 'gem-hk261-05', examSet: 'gemini_hk261', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 3: Circular Linked List)',
      title: '[Gemini] Điều kiện dừng & đặc điểm của Circular Singly Linked List',
      prompt: 'Một **Circular Singly Linked List** không rỗng chỉ giữ duy nhất con trỏ **`tail`** (`tail->next` trỏ tới nút đầu `head`). Muốn duyệt qua toàn bộ danh sách đúng 1 lần mà không bị lặp vô hạn, cách viết nào đúng?',
      choices: [
        'Bắt đầu `cur = tail->next;`, dùng vòng **`do { ... cur = cur->next; } while (cur != tail->next);`**',
        'Dùng vòng `while (cur != nullptr) { ... cur = cur->next; }`',
        'Không thể truy cập `head` trong $O(1)$ nếu thiếu con trỏ `head`.',
        'Dùng vòng `while (cur != tail) { ... }` là đủ in cả nút `tail`.'
      ],
      correct: 0,
      explanation: 'Trong DSLK vòng không có nút nào mang `next == nullptr`! Nên `while (cur != nullptr)` sẽ lặp vô hạn, còn `while (cur != tail)` sẽ bỏ sót nút `tail`. Dùng `do ... while (cur != tail->next)` đảm bảo đi đủ đúng 1 vòng kể cả khi chỉ có 1 nút!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 3 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'linear', linMode: 'brackets', input: '()()()' }
    },
    {
      id: 'gem-hk261-06', examSet: 'gemini_hk261', topic: 'linear', qtype: 'mcq', lo: 'L.O.2.3',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 3: Sentinel / Dummy Head)',
      title: '[Gemini] Tác dụng của nút giả (Dummy / Sentinel Head Node)',
      prompt: 'Mục đích chính của việc dùng **Dummy / Sentinel Head Node** (một nút rỗng đặt cố định trước nút dữ liệu đầu tiên) trong Linked List là gì?',
      choices: [
        'Đơn giản hóa mã chèn/xóa ở đầu danh sách (mọi nút thật đều có nút đứng trước `prev`, tránh nhiều nhánh `if (head == nullptr)`).',
        'Giảm độ phức tạp tìm kiếm theo chỉ số `get(i)` từ $O(n)$ xuống $O(1)$.',
        'Cho phép tự động sắp xếp danh sách tăng dần mà không tốn thời gian.',
        'Giảm một nửa dung lượng RAM của mỗi nút trong danh sách.'
      ],
      correct: 0,
      explanation: 'Sentinel/Dummy Head chỉ tốn thêm đúng 1 nút phụ ($O(1)$ RAM), đổi lại việc chèn/xóa đầu hoàn toàn đồng nhất với chèn/xóa giữa — giảm lỗi con trỏ `nullptr` khi thi code C++!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 3 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'linear', linMode: 'brackets', input: '[()]' }
    },
    {
      id: 'gem-hk261-07', examSet: 'gemini_hk261', topic: 'bst', qtype: 'mcq', lo: 'L.O.2.2',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 5: Expression Tree)',
      title: '[Gemini] Dựng Cây Biểu thức từ Postfix 3 4 + 5 2 - *',
      prompt: 'Khi dựng **Cây Biểu thức (Expression Tree)** từ hậu tố **`3 4 + 5 2 - *`** bằng 1 Stack, phát biểu nào sau đây **ĐÚNG**?',
      choices: [
        'Gốc là `*`; con trái là `+ (3, 4)`; con phải là `- (5, 2)`; **PreOrder** là `* + 3 4 - 5 2`.',
        'Gốc là `+`; con trái là `3`; con phải là `4 * (5 - 2)`.',
        'Khi gặp toán tử `-`, pop nút đầu làm con **trái** (`2`), pop nút sau làm con **phải** (`5`).',
        'Giá trị biểu thức là `14`.'
      ],
      correct: 0,
      explanation: 'Dựng bằng Stack:\n• Push `3`, push `4`; gặp `+` → pop phải `4`, trái `3`, push `+(3,4)`.\n• Push `5`, push `2`; gặp `-` → pop phải `2`, trái `5`, push `-(5,2)`.\n• Gặp `*` → pop phải `-(5,2)`, trái `+(3,4)`, push `*(+(3,4), -(5,2))`.\n• Duyệt `NLR` = `* + 3 4 - 5 2`; giá trị = `(3+4)*(5-2) = 21`!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 5 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'bst', ops: '20,10,30,5,15,25,35' }
    },
    {
      id: 'gem-hk261-08', examSet: 'gemini_hk261', topic: 'bst', qtype: 'short', lo: 'L.O.2.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 5: Expression Tree)',
      title: '[Gemini] Tính nhanh số nút lá (toán hạng) trên Expression Tree có 9 toán tử 2 ngôi',
      prompt: 'Một **Expression Tree** chỉ gồm các toán tử **2 ngôi** (`+, -, *, /`). Biết cây có đúng **9 nút trong** (9 toán tử). Hỏi cây có bao nhiêu **nút lá** (toán hạng)?',
      shortAnswer: '10',
      explanation: 'Mọi Expression Tree toàn toán tử 2 ngôi đều là **Full Binary Tree** (mỗi nút có `0` hoặc `2` con), nên luôn thỏa $n_0 = n_2 + 1 = 9 + 1 = \\mathbf{10}$ nút lá!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 5 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'bst', ops: '20,10,30,5,15' }
    },
    {
      id: 'gem-hk261-09', examSet: 'gemini_hk261', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.3',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 8: External Sorting)',
      title: '[Gemini] Cấu trúc dữ liệu & số lượt trộn đĩa trong External Sorting k-way Merge',
      prompt: 'Một file có `1000` bản ghi trên đĩa, nhưng RAM chỉ giữ tối đa `100` bản ghi. Ở pha **External Sorting**, sau khi tạo các *run* ban đầu, ta nên dùng cấu trúc nào để trộn hiệu quả **`k = 10` run** trong RAM?',
      choices: [
        '**Min-Heap kích thước `10`** — mỗi bước lấy phần tử nhỏ nhất trong $O(\\log 10)$, trộn xong cả 10 run trong **1 lượt quét đĩa**.',
        'Selection Sort trên toàn bộ `1000` bản ghi ngay trong RAM.',
        'Queue vòng kích thước `1000`.',
        'Singly Linked List chưa sắp xếp rồi dò tuyến tính `1000` lần.'
      ],
      correct: 0,
      explanation: 'Chia `1000 / 100 = 10` run đã sort. Dùng **Min-Heap kích thước `k = 10`** chứa 1 phần tử đầu của mỗi run: liên tục pop min ghi ra file đích rồi nạp phần tử kế từ đúng run đó. Số lượt trộn = $\\lceil \\log_{10}(10) \\rceil = 1$ pass!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 8 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'sort', algo: 'merge', arr: '38,27,43,3,9,82,10' }
    },
    {
      id: 'gem-hk261-10', examSet: 'gemini_hk261', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 8: Non-Comparison Sort)',
      title: '[Gemini] Vì sao Counting Sort / Radix Sort nhanh hơn Ω(n log n)?',
      prompt: 'Định lý cận dưới chứng minh mọi giải thuật sắp xếp phải tốn ít nhất $\\Omega(n \\log n)$ phép so sánh trong trường hợp xấu nhất. Vì sao **Counting Sort** ($O(n + k)$) và **Radix Sort** ($O(d(n + k))$) **không** vi phạm định lý này?',
      choices: [
        'Vì chúng **không dựa trên so sánh cặp phần tử**, mà lợi dụng trực tiếp cấu trúc giá trị/chữ số của khóa.',
        'Vì chúng dùng đệ quy đuôi nên trình biên dịch tự bỏ bớt phép so sánh.',
        'Vì định lý $\\Omega(n \\log n)$ chỉ đúng cho số nguyên âm.',
        'Vì Counting Sort và Radix Sort thực chất luôn tốn $O(n^2)$ khi $n$ lớn.'
      ],
      correct: 0,
      explanation: 'Cận dưới $\\Omega(n \\log n)$ được suy ra từ mô hình **Decision Tree** (chỉ dùng phép so sánh `< / <=`). Counting/Radix/Bucket Sort dùng khóa làm chỉ số mảng/xô nên thoát khỏi ràng buộc đó — bù lại tốn thêm bộ nhớ phụ và phụ thuộc miền giá trị $k$ hoặc số chữ số $d$.\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 8 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'sort', algo: 'insertion', arr: '5,2,4,6,1,3' }
    },
    {
      id: 'gem-hk261-11', examSet: 'gemini_hk261', topic: 'sorting', qtype: 'mcq', lo: 'L.O.3.3',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 8: Bucket Sort & Chọn thuật toán)',
      title: '[Gemini] Trường hợp xấu nhất của Bucket Sort là gì?',
      prompt: 'Khi dùng **Bucket Sort** (với Insertion Sort sắp từng xô) trên `n` số thực, khi nào nó suy biến về **$O(n^2)$**?',
      choices: [
        'Khi dữ liệu phân bố quá lệch khiến gần như **toàn bộ `n` phần tử rơi vào chung 1 xô**.',
        'Khi dữ liệu đã phân bố đều trong `[0, 1)`.',
        'Khi mảng đầu vào đã được sắp xếp tăng dần sẵn.',
        'Bucket Sort luôn đảm bảo $O(n)$ trong mọi trường hợp.'
      ],
      correct: 0,
      explanation: 'Nếu cả `n` phần tử dồn hết vào 1 xô duy nhất, việc chạy Insertion Sort trên xô đó có worst-case $O(n^2)$! (Nếu muốn chắc chắn $O(n\\log n)$ worst-case cho xô, có thể đổi sang Merge/Heap Sort.)\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 8 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'sort', algo: 'merge', arr: '4,2,7,1,3,6,5' }
    },
    {
      id: 'gem-hk261-12', examSet: 'gemini_hk261', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 9: Self-Organizing List — MTF)',
      title: '[Gemini] Truy vết Self-Organizing List theo chiến lược Move-to-Front (MTF)',
      prompt: 'Cho **danh sách tự tổ chức** ban đầu **`[A, B, C, D, E]`** áp dụng chiến lược **Move-to-Front (MTF)**. Sau khi tìm kiếm lần lượt **`D, B, D`**, thứ tự danh sách là:',
      choices: [
        '`[D, B, A, C, E]`',
        '`[B, D, A, C, E]`',
        '`[D, A, B, C, E]`',
        '`[A, D, B, C, E]`'
      ],
      correct: 0,
      explanation: 'Truy vết từng lần tìm:\n• Tìm `D`: đưa `D` lên đầu → `[D, A, B, C, E]`\n• Tìm `B`: đưa `B` lên đầu → `[B, D, A, C, E]`\n• Tìm `D`: đưa `D` lên đầu → **`[D, B, A, C, E]`**!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 9 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'search', algo: 'binary', arr: '1,3,5,7,9,11,13', target: 7 }
    },
    {
      id: 'gem-hk261-13', examSet: 'gemini_hk261', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 9: Self-Organizing List — Transpose)',
      title: '[Gemini] Truy vết Self-Organizing List theo chiến lược Transpose',
      prompt: 'Cho **danh sách tự tổ chức** ban đầu **`[A, B, C, D, E]`** áp dụng chiến lược **Transpose** (đổi chỗ phần tử tìm thấy với phần tử **đứng ngay trước nó**). Sau chuỗi tìm **`D, B, D`**, thứ tự danh sách là:',
      choices: [
        '`[B, D, A, C, E]`',
        '`[D, B, A, C, E]`',
        '`[A, D, B, C, E]`',
        '`[B, A, C, D, E]`'
      ],
      correct: 0,
      explanation: 'Truy vết từng bước:\n• Tìm `D`: đổi `D ↔ C` → `[A, B, D, C, E]`\n• Tìm `B`: đổi `B ↔ A` → `[B, A, D, C, E]`\n• Tìm `D`: đổi `D ↔ A` → **`[B, D, A, C, E]`**!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 9 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'search', algo: 'binary', arr: '1,3,5,7,9,11,13', target: 7 }
    },
    {
      id: 'gem-hk261-14', examSet: 'gemini_hk261', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 9: Self-Organizing List — Frequency Count)',
      title: '[Gemini] Truy vết Self-Organizing List theo Frequency Count',
      prompt: 'Cho danh sách **`[A(0), B(0), C(0), D(0)]`** dùng chiến lược **Frequency Count** (mỗi lần tìm thấy tăng đếm `+1`, đẩy lên trước mọi phần tử có đếm nhỏ hơn nhưng giữ sau phần tử bằng đếm nếu có). Sau chuỗi tìm **`C, D, D, A, C, C`**, thứ tự mới là:',
      choices: [
        '`[C(3), D(2), A(1), B(0)]`',
        '`[D(2), C(3), A(1), B(0)]`',
        '`[C(3), A(1), D(2), B(0)]`',
        '`[A(1), C(3), D(2), B(0)]`'
      ],
      correct: 0,
      explanation: 'Số lần tìm từng khóa: `C = 3`, `D = 2`, `A = 1`, `B = 0`. Sắp giảm dần theo bộ đếm (từng bước: `[C(1),A,B,D]` → `[C(1),D(1),A,B]` → `[D(2),C(1),A,B]` → `[D(2),C(1),A(1),B]` → `[D(2),C(2),A(1),B]` → **`[C(3), D(2), A(1), B(0)]`**)!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 9 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'search', algo: 'binary', arr: '1,3,5,7,9,11,13', target: 7 }
    },
    {
      id: 'gem-hk261-15', examSet: 'gemini_hk261', topic: 'hashing', qtype: 'short', lo: 'L.O.3.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 10: Hàm băm Mid-Square)',
      title: '[Gemini] Tính hàm băm Mid-Square cho khóa k = 56, bảng M = 100',
      prompt: 'Với phương pháp hàm băm **Mid-Square (Bình phương giữa)**: tính $k^2$, sau đó lấy **2 chữ số ở giữa** của kết quả (dạng 4 chữ số). Giá trị băm $h(56)$ bằng bao nhiêu?',
      shortAnswer: '13',
      explanation: '$56^2 = 3\\mathbf{13}6$ → 2 chữ số ở giữa là **`13`**! Mid-Square có ưu điểm là mọi chữ số của khóa gốc đều góp phần tạo nên chỉ số băm.\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 10 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'hash', size: 100, hashFn: 'mod', method: 'chaining', keys: '56' }
    },
    {
      id: 'gem-hk261-16', examSet: 'gemini_hk261', topic: 'hashing', qtype: 'mcq', lo: 'L.O.3.1',
      source: '✨ Đề ôn do Gemini tạo — Đề cương HK261 (Buổi 10: Hàm băm Shift vs Boundary Folding)',
      title: '[Gemini] So sánh Shift Folding và Boundary Folding trên k = 123456',
      prompt: 'Cho khóa `k = 123456` chia thành 3 đoạn 2 chữ số (`12 | 34 | 56`), bảng băm `M = 100`. Giá trị băm theo **Shift Folding** và **Boundary Folding** (đảo ngược đoạn giữa `34 → 43`) lần lượt là:',
      choices: [
        '**`2`** và **`11`**',
        '**`11`** và **`2`**',
        '**`2`** và **`2`**',
        '**`12`** và **`43`**'
      ],
      correct: 0,
      explanation: '• **Shift Folding:** `(12 + 34 + 56) % 100 = 102 % 100 =` **`2`**.\n• **Boundary Folding:** `(12 + 43 + 56) % 100 = 111 % 100 =` **`11`**!\n\n*(Câu hỏi luyện tập do Gemini tạo để bổ sung Buổi 10 đề cương HK261 — không phải đề thi thật HCMUT.)*',
      simConfig: { mode: 'hash', size: 100, hashFn: 'mod', method: 'chaining', keys: '123456' }
    }
  ];

  if (global.ExamBank && Array.isArray(global.ExamBank.QUESTIONS)) {
    global.ExamBank.QUESTIONS.push(...EXTRA_QUESTIONS);
  }
})(window);
