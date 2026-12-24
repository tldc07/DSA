# DSA Visual Studio — Hệ thống Ôn thi Cuối kỳ Cấu trúc Dữ liệu & Giải thuật (HCMUT CO2003)

> **Phòng thí nghiệm mô phỏng trực quan tương tác + Ngân hàng đề thi/Quiz/Lab + Gia sư Gemini AI** cho môn **Cấu trúc Dữ liệu & Giải thuật (Data Structures & Algorithms — ĐH Bách Khoa TP.HCM / HCMUT CO2003)**, đi kèm trọn bộ slide bài giảng, quiz, đề thi giữa kỳ, đề thi cuối kỳ (HK171 → HK232) và đề thực hành Lab (HK203, HK211, HK241).

- **Zero-Build & Zero-Backend:** 100% HTML5 / CSS3 / JavaScript thuần — mở trực tiếp bằng trình duyệt qua `file://` hoặc GitHub Pages, không cần cài đặt thư viện hay chạy server.
- **Bao phủ toàn diện L.O.1 → L.O.4 (Trọn bộ 10 chương CO2003):** **9 phân hệ mô phỏng tương tác**, **195 câu hỏi thi thật & bài tập (9 bộ đề: 146 MCQ + 35 Trả lời ngắn + 14 Tự luận Code C++)**, **33 dạng bài tập hệ thống hóa**, **40 thẻ tra cứu Big-O & 12 khuôn mẫu C++ chuẩn thi**, và **Gia sư Gemini AI đồng bộ màn hình 2 chiều**.

---

## 🚀 Cách mở và sử dụng nhanh

Mở trực tiếp một trong các tệp sau bằng trình duyệt (Chrome, Edge, Safari, Firefox):

| Điểm vào | Mô tả |
|---|---|
| **[`DSA_Studio.html`](DSA_Studio.html)** | Trang khởi động nhanh ở thư mục gốc (tự chuyển vào Studio tổng hợp) |
| **[`dsa-studio/index.html`](dsa-studio/index.html)** | Ứng dụng tổng hợp đầy đủ (3 Tab chính + Phòng Giảng dạy toàn màn hình + 3 Ngăn kéo + Theme Studio) |
| **[`dsa-studio/guided-lessons.html`](dsa-studio/guided-lessons.html)** | Mở thẳng **Phòng Giảng dạy Chi tiết toàn màn hình (Từ gốc tới ngọn — 9 Bài × 5 Chặng + 20 Bài Thực hành Code C++/JS có Run &amp; Check 100 Testcases + Drawer Gemini góc dưới phải)** |
| [`dsa-studio/complexity-recursion.html`](dsa-studio/complexity-recursion.html) | Mở thẳng **Phân hệ 1:** Độ phức tạp Big-O, Vòng lặp, Đệ quy & Master Theorem |
| [`dsa-studio/list-stack-queue.html`](dsa-studio/list-stack-queue.html) | Mở thẳng **Phân hệ 2:** Linked List, Stack (Infix/Prefix/Postfix, Ngoặc) & Circular Queue |
| [`dsa-studio/sorting.html`](dsa-studio/sorting.html) | Mở thẳng **Phân hệ 3:** 9 Chế độ Sắp xếp (QuickSort Hoare/Lomuto, Shell, Merge, Heap...) & Tìm Pivot |
| [`dsa-studio/searching-hashing.html`](dsa-studio/searching-hashing.html) | Mở thẳng **Phân hệ 4:** Tìm kiếm (Binary, Jump, Interpolation) & Bảng băm (Chaining, Probing, Double Hashing) |
| [`dsa-studio/trees-bst.html`](dsa-studio/trees-bst.html) | Mở thẳng **Phân hệ 5:** Cây Nhị phân, BST, Khôi phục từ Pre+In / In+Post / Post-BST & Ký pháp ngoặc |
| [`dsa-studio/avl-splay.html`](dsa-studio/avl-splay.html) | Mở thẳng **Phân hệ 6:** Cây cân bằng AVL (LL/RR/LR/RL) & Splay Tree (Bottom-Up / Top-Down) |
| [`dsa-studio/btree.html`](dsa-studio/btree.html) | Mở thẳng **Phân hệ 7:** Cây B-Tree bậc $m$ (Insert Split, Delete Borrow/Merge, lọc nút tổng $[a, b]$) |
| [`dsa-studio/heap.html`](dsa-studio/heap.html) | Mở thẳng **Phân hệ 8:** Min/Max-Heap (Floyd BuildHeap $O(n)$ vs Chèn tuần tự, Pop, DelVal, Replace) |
| [`dsa-studio/graph.html`](dsa-studio/graph.html) | Mở thẳng **Phân hệ 9:** Đồ thị (BFS, DFS Đệ quy/Stack, Topo Kahn/DFS, MST Prim/Kruskal, Dijkstra) |
| [`dsa-studio/exam-practice.html`](dsa-studio/exam-practice.html) | Mở thẳng **Tab 2:** Ngân hàng 195 câu Đề Cuối kỳ, Giữa kỳ, Quiz & Lab kèm mô phỏng song song |
| [`dsa-studio/gemini-tutor.html`](dsa-studio/gemini-tutor.html) | Mở thẳng **Tab 3:** Gia sư Gemini AI kèm cửa sổ mô phỏng đồng bộ & Sổ tay bên phải |

---

## ✨ Chi tiết Toàn bộ Chức năng của Hệ thống

### 0. 🎓 Phòng Giảng dạy Chi tiết Toàn màn hình (Từ Gốc tới Ngọn — 9 Bài × 5 Chặng = 45 Chặng)

Khác hoàn toàn với **Sổ tay Lý thuyết** (tóm gọn trọng tâm đi thi), **Phòng Giảng dạy Toàn màn hình** (mở qua nút `🎓 Bài giảng` trên thanh tiêu đề hoặc `🎓 Bài giảng chi tiết (Toàn màn hình)` ngay trong từng Phòng Lab, hoặc mở thẳng [`dsa-studio/guided-lessons.html`](dsa-studio/guided-lessons.html)) giảng dạy hệ thống từ nguyên lý gốc tới ứng dụng:
- **Lộ trình kết nối liên hoàn 9 bài × 5 chặng (45 chặng):** Mỗi chặng đi theo mạch **Vấn đề xuất phát → Khái niệm & Bất biến → Xây dựng thuật toán → Code C++ chú thích từng khối (kèm nút Copy & Hỏi Gemini) → Tự kiểm tra tư duy → Mạch kết nối sang chặng/chương tiếp theo**.
- **Mô phỏng Trực quan Từng bước Đồng bộ bên phải (kèm Khay Queue / Call Stack trực tiếp & Dòng C++ đồng bộ):** Tự động nạp đúng sơ đồ SVG / biểu đồ cột / bảng băm / cây / Heap / đồ thị của chặng đang học, đi kèm **Hộp Giải thích Chi tiết Từng bước (Step Spotlight)**, **Khay Hàng đợi FIFO Queue** (BFS cây BST, BFS đồ thị, Kahn Topo), **Khay Call Stack LIFO** (Đệ quy NLR/LNR/LRN trên BST, Đệ quy `func(301)` quay lui in từng bit, `fibo(5)`, DFS đồ thị), **Dòng Code C++ sáng đồng bộ theo từng bước**, **Cắt tỉa nhánh BST Search**, **ArrayList nhân đôi RAM `ensureCapacity()`**, **Giải phẫu phép xoay AVL/Splay**, **Ánh xạ chỉ số Heap**, hỗ trợ `⏮ Đầu` · `◀ Trước` · `Sau ▶` · `Cuối ⏭` · `▶ Tự chạy`, thanh **so sánh nhanh nhiều trường hợp tương phản**, và nút chuyển thẳng sang **Phòng Lab** hoặc **Luyện đề**.
- **🌳 Cây Tiến độ Học tập (`#progress-tree-drawer`):** Mở từ nút **`🌳 Tiến độ (X%)`** trên thanh tiêu đề hoặc nút **`🌳 X%`** trong Phòng Giảng dạy toàn màn hình — trực quan hóa toàn bộ lộ trình phụ thuộc **9 chuyên đề CO2003** dạng **Cây Kỹ năng SVG có vòng tròn tiến độ**, tự động tổng hợp và lưu cục bộ (`localStorage`) cả **4 luồng học tập**: **45 chặng bài giảng (40%)** · **35 bài thực hành code duy nhất (30% — tự động đồng bộ 2 chiều cả trạng thái `PASS` lẫn bản nháp cho 7 bài trùng giữa Phòng Giảng dạy và Tab 2!)** · **195 câu đề thi/quiz/tự luận (20%)** · **21 mẹo trực quan (10%)**, kèm nút nhảy 1 chạm vào đúng phần cần học tiếp!
- **Drawer Gemini AI đóng/mở ngay góc dưới bên phải:** Không làm mờ hay che màn hình giảng dạy, tự động đọc trực tiếp chặng bài học + đoạn code C++ + bước mô phỏng (hoặc **bài code & kết quả Run Check** / **Mẹo trực quan** khi đang mở chế độ tương ứng) để giải thích sâu từng dòng code, gợi ý sửa lỗi hoặc ra câu đố kiểm tra!
- **💡 Mẹo học & Đọc nhanh Trực quan ngay trong từng Chuyên đề (19 Mẹo × 9 Chương — Kèm Sơ đồ SVG Tương tác):**
  - Mở qua nút **`💡 Mẹo nhanh`** / tab **`💡 Mẹo trực quan (N)`** trên thanh lộ trình hoặc banner gợi ý đặt ngay trong từng chặng bài học!
  - Bao gồm **Phương pháp Đường viền 3 Dấu chấm tương tác** (đọc tức thì **PreOrder / InOrder + đường chiếu trục ngang / PostOrder** trong 5 giây), Bản đồ Hình học Big-O vòng lặp, Quy tắc nối con trỏ Linked List, Bẫy dấu mũ `^` Infix→Postfix, Dấu vân tay 4 thuật toán Sorting sau 1 Pass, Tìm Pivot QuickSort, Quy tắc 3 màu Tombstone `DEL` & 3 kiểu Probing, Chiếc kéo InOrder dựng cây, Quy tắc "1 Trái → Hết Phải" xóa BST, "Số trung vị lên đỉnh" 4 phép xoay AVL, Zig-Zig Splay, Split/Borrow B-Tree, Chia đôi mảng Heap Floyd, DFS 3 màu & Prim vs Dijkstra!
- **💻 Khu vực Thực hành Code & Chấm tự động (`Run & Check`) ngay trong từng Bài giảng (20 bài × 5 testcases = 100 testcases chuẩn HCMUT CO2003):**
  - Mỗi trong 9 chuyên đề đều có tab **`💻 Thực hành Code`** (trên thanh lộ trình & thanh công cụ trên cùng, kèm CTA ở cuối Chặng 5) cho phép sinh viên tự code bằng **C++ (CO2003)** hoặc **JavaScript (ES6)** và bấm **`▶ Run & Check`** (`Ctrl/⌘ + Enter`) để chấm tự động 100% offline (`file://`-safe, không cần server hay trình biên dịch cài ngoài).
  - Tích hợp sẵn cấu trúc `LLNode`, `TreeNode`, `BTreeNode`, `vector`, `stack`, `queue`, `unordered_map`, `unordered_set`, tham chiếu `int&`, `swap()`, `cout <<`, phép chia nguyên C++, **chống treo vòng lặp vô hạn (TLE guard 150,000 bước)**, báo cáo diff `Input / Expected / Actual / Stdout / Error` từng testcase, gợi ý tư duy, lời giải chuẩn (nạp 1 chạm vào Editor), tự lưu bài nháp & huy hiệu `✓` đã đạt trong `localStorage`, và đồng bộ trực tiếp sang **Drawer Gemini góc dưới phải** để nhờ AI gợi ý lỗi!

### 1. Tab 1 — Lý thuyết & 9 Phân hệ Mô phỏng Trực quan Toàn diện CO2003

Mỗi phân hệ đều có **bộ preset trích trực tiếp từ đề thi thật HCMUT**, điều khiển từng bước (`◀` / `▶` / `▶ Tự chạy`), sơ đồ SVG tương thích giao diện sáng/tối và **Khối Giải thích Từng bước Có Thanh Cuộn đặt song song ngay bên phải khung mô phỏng (ghim sticky)**:

1. **⏱ 1. Độ phức tạp & Đệ quy (L.O.1):**
   - Vẽ **Cây gọi Đệ quy SVG** cho 7 hàm kinh điển đề thi (`fibo(5)`, `func(301)` in nhị phân, `fun3(3,7)`, `foo(1024)=2⁵⁵`, `printHailstone`, đếm $2N+1$ so sánh `CK221 Q12`, Tháp Hà Nội).
   - Phân tích 6 mẫu vòng lặp lồng nhau & bẫy `break`/cận phụ, máy tính **Định lý Thợ (Master Theorem)** và biểu đồ so sánh tốc độ tăng Big-O.
2. **🔗 2. Linked List, Stack & Circular Queue (L.O.2):**
   - Đổi **Infix → Postfix** hỗ trợ đúng toán tử lũy thừa `^` liên kết **PHẢI** (`a+b*c-d^e^f → abc*+def^^-`) và đếm chính xác Max Stack (`CK221 Q16`).
   - Đánh giá **Prefix** (`CK201 Q12 = 2`) & **Postfix** (`HK232 Q23 = -14`), kiểm tra ngoặc cân bằng, truy vết **Circular Queue** (`front`, `rear`, `count`) và thao tác **Linked List** (`addHead`, `addTail`, `dedup`, `reverse`).
3. **📊 3. Giải thuật Sắp xếp (L.O.3):**
   - Mô phỏng **9 chế độ**: Selection, Insertion, Bubble (dừng sớm), Shell Sort (tùy chỉnh chuỗi gap), **QuickSort 3 biến thể chuẩn đề HCMUT** (Hoare `a[N/2]`, Hoare `a[low]`, Lomuto `a[high]`), Merge Sort, Heap Sort.
   - Bảng tóm tắt mảng sau từng Pass/Partition và công cụ **Tìm ứng cử viên Pivot** (`CK182 E1`).
4. **🔍 4. Tìm kiếm & Bảng Băm (L.O.3 & L.O.4):**
   - **Bảng Băm:** Hỗ trợ 4 hàm băm (`k mod M`, `(ak+b) mod M`, Multiplication `⌊M(kA mod 1)⌋`, `rot(k,d)`) × 4 chiến lược xử lý đụng độ (**Chaining**, **Linear Probing + Tombstone `DEL`**, **Quadratic / Custom Probing** như `h(k)+2i+1` và `h(k)+i+3i²`, **Double Hashing** 3 kiểu `h₂`).
   - **Tìm kiếm:** Linear, Binary chuẩn (`low ≤ high`), Binary biến thể lỗi (`low < high` — `CK221 Q5`), **Jump Search** (khớp chính xác số phép so sánh chuẩn HCMUT `CK211 Q8`), và **Interpolation Search** (`CK201 Q6`).
5. **🌲 5. Cây Nhị phân & BST (L.O.2/3):**
   - Dựng BST chèn/xóa (thay nút 2 con bằng **Max-Left Predecessor** chuẩn HCMUT hoặc Successor), khôi phục cây từ **Pre+In**, **In+Post**, **Post-BST**, và nhập trực tiếp **ký pháp ngoặc** (hỗ trợ cả `N` và `-`).
   - Hiển thị đầy đủ 4 phép duyệt (`NLR`, `LNR`, `LRN`, `BFS`), chiều cao **1-based** chuẩn HCMUT, tổng lá và tổng khóa từng mức `L0, L1, L2...`.
6. **⚖ 6. Cây cân bằng AVL & Splay Tree:**
   - **AVL:** Gắn nhãn hệ số cân bằng `BF = hL - hR` trên từng nút, phát hiện & chạy từng bước xoay **LL, RR, LR, RL** cả khi chèn lẫn xóa (kể cả xóa gây xoay kép liên hoàn `CK182 C2`), khởi tạo từ cây rỗng, dấu ngoặc hoặc chuỗi PreOrder.
   - **Splay Tree:** Đầy đủ 6 phép xoay (`Zig`, `Zag`, `Zig-Zig`, `Zag-Zag`, `Zig-Zag`, `Zag-Zig`), Search không thấy splay nút cuối, hỗ trợ cả **Bottom-Up Delete** (`CK231 Q27`) lẫn **Top-Down Delete** (`Quiz Splay Q9`).
7. **🗂 7. Cây B-Tree Bậc $m$:**
   - Hỗ trợ bậc $m = 3..6$, mô phỏng từng bước tách nút (**Split**), xóa thay thế Predecessor + mượn (**Borrow**) + hợp nhất (**Merge**), tự động liệt kê các nút có tổng khóa thuộc đoạn $[a, b]$ (`CK201 Q15`), kiểm chứng công thức $m^h - 1$.
8. **🏔 8. Binary Heap & Priority Queue:**
   - Vẽ song song **Cây nhị phân** và **Mảng 0-indexed**, phân biệt rõ **Floyd BuildHeap $O(n)$** (`CK231 Q13`) với **Chèn tuần tự $O(n \log n)$** (`CK201 Q7–9`), hỗ trợ `pop`, `push`, `delval`, `replace`.
9. **🕸 9. Đồ thị (Graph Algorithms):**
   - Nhập linh hoạt **Danh sách cạnh** hoặc **Ma trận kề**, hỗ trợ **8 giải thuật**: BFS, DFS Đệ quy, DFS Stack, Topological Sort (Kahn & DFS), **Prim**, **Kruskal** (có phá hòa tổng 2 đỉnh nhỏ hơn chuẩn `CK211 Q22`), và **Dijkstra** kèm bảng `dist[]` / `in-degree[]` từng bước.

---

### 2. Tab 2 — Ngân hàng 195 Câu hỏi Đề thi, Quiz & Lab + Trực quan Song song

- Bao phủ toàn bộ đề thi, quiz và bài thực hành có trong kho tài liệu (**9 bộ đề**):
  - **Đề Cuối kỳ:** `HK231 (Mã 2317)`, `HK221 (Mã 2211 + Harmony)`, `HK201 (Mã 2010/2011)`, `HK211 (CK-CQ-211 + DSA_FINAL_HK211)`, `HK202 (CQ & DT)`, `HK171 · HK181 · HK182 · HK191 · HK193`.
  - **Đề Giữa kỳ:** `HK232`, `HK211`, `HK212`, `Midterm Review`.
  - **Quiz 10 Chương (50 câu):** Khai thác **11/11 file Quiz ThS. Vương Bá Thịnh**, bộ Quiz & `Quiz AVL Tree` ThS. Trần Ngọc Bảo Duy, bộ tổng hợp `Recursion.pdf` / `StackQueue.pdf` / `Time complexity.pdf` / `Tree.pdf`, kèm bổ sung `Counting/Radix Sort`, `Red-Black Tree`, `Bellman-Ford`, `Floyd-Warshall`.
  - **Thực hành & Tự luận C++:** Đề thi thực hành `HK203`, `Lab Đợt 2 HK202` (`Largest Number` & `Course Schedule`), `Lab Final Test HK211`, `Lab HK241` và các câu tự luận thiết kế `AVL<T>`, `ExpTree::isSymmetric()`, `BST` tọa độ Oxy, `BFS` bàn cờ.
- Hỗ trợ đầy đủ **3 dạng câu hỏi**: **Trắc nghiệm (146 câu)** chấm tự động, **Trả lời ngắn / Điền số (35 câu)** có **`⚡ Chấm nhanh (Offline)`**, **`✨ Chấm bằng Gemini`** (đổi model trực tiếp!) & tự đánh giá, và **Tự luận Code C++ (14/14 câu — 22 hàm con × 5 testcases = 110 testcases Run & Check tự động)** ngay trong thẻ câu hỏi!
  - Hỗ trợ viết **C++ (CO2003)** hoặc **JavaScript**, chuyển đổi các ý con (VD: `Câu 42: height(root)` & `Câu 43: checkBST(...)`, Harmony `StrNode::getRecr` & `reverseRecr`, `addLinkedList`, `getGroupCount` Flood Fill BFS...), bấm **`▶ Run & Check`** (`Ctrl/⌘ + Enter`), nạp nhanh lời giải chuẩn, xem diff `Input / Expected / Actual / Stdout / Error`, tự lưu bài nháp, **tự động chấm ĐÚNG câu hỏi & cập nhật live Cây Tiến độ** khi PASS toàn bộ ý con, và đồng bộ thẳng sang **Gemini AI Drawer**!
- **Mọi câu hỏi đều liên kết trực tiếp với Cửa sổ Trực quan hóa bên phải** để bạn tự bấm kiểm chứng từng phép xoay, bảng băm, mảng sắp xếp hay bước duyệt đồ thị.

---

### 3. Tab 3 & Ba Ngăn kéo Tiện ích Song song (Không làm mờ màn hình chính)

1. **✨ Gia sư Gemini AI (Tab 3 & Drawer nổi):**
   - **Live Sync 2 chiều:** Tự động đọc trạng thái màn hình đang xem (cây AVL, bảng băm, câu đề thi, Sổ tay Lý thuyết hoặc Bảng Tra cứu đang mở) để giải thích đúng ngữ cảnh.
   - **Điều khiển mô phỏng (`[SIM_ACTION]`):** Gemini có thể nạp thẳng 12 chế độ mô phỏng DSA lên cửa sổ bên phải khi giải bài hoặc ra đề kiểm tra.
   - **Gợi ý ôn tập (`[STUDY_LINKS]`):** Gắn 2–3 thẻ nhảy sâu trực tiếp tới Sổ tay, Tab mô phỏng, Tab Đề thi hoặc Bảng tra cứu.
   - **BYOK an toàn + Auto-Fallback đa model + Chế độ Demo offline:** API Key chỉ lưu cục bộ trong `localStorage` của trình duyệt (mặc định `gemini-3.5-flash-lite` với cơ chế tự chuyển model dự phòng khi gặp quá tải `503/429`).
2. **📖 Sổ tay Lý thuyết, Công thức & 32 Dạng bài (`#theory-drawer`):**
   - Mở bên trái ở Tab 1 (tự đồng bộ theo chuyên đề đang xem) và tự chuyển sang bên phải ở Tab 3 kèm nút `✨ Hỏi Gemini` ngay cạnh từng mục lý thuyết & từng dạng bài.
3. **📋 Bảng Tra cứu Nhanh DSA (`#dsa-ref-drawer`):**
   - Mở song song bên phải từ mọi tab (không làm mờ hay chặn thao tác bên trái): **40 thẻ Big-O** có tìm kiếm/lọc & nút `🔬 Mô phỏng` (gồm cả `Counting/Radix Sort`, `Red-Black Tree`, `Bellman-Ford`, `Floyd-Warshall`), **12 khuôn mẫu Code C++ chuẩn thi** có nút `📋 Copy`, và bảng **Công thức & Quy ước chấm thi HCMUT**.
4. **🎨 Appearance & Theme Studio (4 trục):**
   - **5 Phong cách** (`Hiện đại`, `Hoạt hình`, `Minimalism`, `Tranh vẽ`, `Technical`) × **8 Bảng màu** (4 Tối + 4 Sáng) × **6 Font chữ tiếng Việt** × **3 Cỡ chữ (`A- / A / A+`)** + **6 Combo Preset 1 chạm**.

---

## 🔑 Cài đặt Gemini API Key (BYOK — Miễn phí & An toàn)

1. Tạo API Key miễn phí tại **[Google AI Studio — API Keys](https://aistudio.google.com/app/apikey)**.
2. Mở **Tab 3 (`✨ Gia sư Gemini AI`)** (hoặc bấm `🔑 Cài Key` trong Drawer AI nổi), dán key → bấm **`💾 Lưu Key`** → **`🔌 Kiểm tra kết nối`**.
3. API Key và lịch sử hội thoại chỉ lưu cục bộ trong `localStorage` trên trình duyệt của bạn (`hcmut_dsa_sim_*`), không qua server trung gian và không lưu vào mã nguồn.

---

## 📂 Cấu trúc Thư mục Hệ thống

```text
.
├── DSA_Studio.html                     # Launcher khởi động nhanh
├── README.md                           # Tài liệu giới thiệu & hướng dẫn (file này)
├── dsa-studio/                         # Toàn bộ mã nguồn ứng dụng web tĩnh (Zero-Build)
│   ├── index.html                      # Ứng dụng tổng hợp + 12 trang chuyên đề & bài giảng (*.html)
│   ├── css/
│   │   ├── style.css                   # Layout, 3 Tab, 3 Drawer song song, Phòng Giảng dạy, Coding Runner
│   │   └── themes.css                  # Theme Studio (5 Styles × 8 Palettes × 6 Fonts × 3 Sizes)
│   └── js/
│       ├── complexity-linear-engine.js # Layer 1: Đệ quy, Vòng lặp, Master Theorem, Stack/Queue/LL
│       ├── sorting-searching-engine.js # Layer 1: 9 Sort, Pivot Finder, 5 Search, Hash Table
│       ├── tree-engine.js              # Layer 1: Binary Tree, BST, AVL, Splay, B-Tree
│       ├── code-runner-engine.js       # Layer 1: Offline C++ (CO2003) → JS Transpiler & Sandboxed Test Runner
│       ├── heap-graph-engine.js        # Layer 1: Min/Max-Heap, 8 Graph Algorithms
│       ├── visual-renderers.js         # Layer 1: SVG Trees/B-Tree/Heap/Graph/Recursion, Sort/Hash
│       ├── exam-bank.js                # Layer 2: 9 Bộ đề & Bộ câu hỏi Cuối kỳ cốt lõi
│       ├── full-exams-data.js          # Layer 2: Mở rộng HK171–232, GK, 11/11 Quiz & Lab (195 câu)
│       ├── theory-notes-data.js        # Layer 2: Sổ tay 9 chuyên đề & 33 Dạng bài có lời giải
│       ├── dsa-reference-data.js       # Layer 2: 40 thẻ Big-O, 12 C++ Templates & Quy ước HCMUT
│       ├── teaching-curriculum-data.js # Layer 2: Giáo trình Giảng dạy từ gốc tới ngọn (9 Bài × 5 Chặng)
│       ├── coding-exercises-data.js    # Layer 2: 20 Bài Thực hành Code CO2003 (100 Testcases) cho 9 Bài giảng
│       ├── exam-coding-tests-data.js   # Layer 2: 22 Hàm Tự luận Code C++/JS (110 Testcases) cho 14 câu Code Tab 2
│       ├── visual-tips-data.js         # Layer 2: 19 Mẹo Đọc nhanh & Sơ đồ SVG Trực quan (Euler Tour 3 chấm...)
│       ├── gemini-tutor.js             # Layer 3: Gemini BYOK, Fallback, Markdown+LaTeX, Study Links
│       ├── extended-labs-ui.js         # Layer 4: UI Labs 5–9 (BST/AVL/Splay/B-Tree/Heap/Graph) & sideViz
│       ├── teaching-studio-ui.js       # Layer 4: Phòng Giảng dạy + Thực hành Code + Mẹo + Drawer Gemini
│       ├── progress-tree-ui.js         # Layer 4: Cây Tiến độ Học tập SVG (4 luồng: Giảng/Code/Đề/Mẹo)
│       └── app.js                      # Controller, AppBridge, Labs 1–4, Tab 2–3, 4 Drawers, Theme Studio
├── Slide/                              # Slide bài giảng CO2003 (Chung, DSA-Slides-2, ThS. Bảo Duy...)
├── Exam/                               # Đề thi Giữa kỳ & Cuối kỳ HCMUT (Có & Không đáp án)
├── Quiz/                               # Quiz theo chương (ThS. Vương Bá Thịnh & ThS. Trần Ngọc Bảo Duy)
├── Lab/                                # Bài tập thực hành Lab (HK211, HK241) & Đề thi thực hành
└── Book & References/                  # Giáo trình tham khảo CTDL & Giải thuật
```
