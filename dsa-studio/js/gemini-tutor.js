/* ==========================================================================
   Gemini AI Tutor Client & Live DSA Simulator Bridge
   Supports direct browser calls to Gemini REST API + structured [SIM_ACTION]
   commands that dynamically control the side-by-side DSA visualizer!
   Zero-dependency offline Markdown + LaTeX renderer (file:// safe).
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'hcmut_dsa_sim_gemini_key';
  const STORAGE_MODEL = 'hcmut_dsa_sim_gemini_model';
  const STORAGE_MODELS_CACHE = 'hcmut_dsa_sim_gemini_models_list';
  const STORAGE_CHAT_PREFIX = 'hcmut_dsa_sim_chat_';
  const MAX_SAVED_MSGS = 80;
  const DEFAULT_MODELS = [
    'gemini-3.5-flash-lite',
    'gemini-3.6-flash',
    'gemini-3.8-flash',
    'gemini-3-flash-preview',
    'gemini-3-pro-preview',
    'gemini-3.1-pro-preview',
    'gemini-2.5-pro',
    'gemini-2.5-flash',
    'gemini-2.5-flash-lite',
    'gemini-2.0-flash',
    'gemini-2.0-flash-lite',
    'gemini-1.5-pro',
    'gemini-1.5-flash'
  ];

  const SYSTEM_INSTRUCTION = `Bạn là Gia sư Cấu trúc Dữ liệu & Giải thuật toàn diện (CO2003 – ĐH Bách Khoa TP.HCM, ngôn ngữ C++, chuẩn đề thi Cuối kỳ & Giữa kỳ HCMUT).
Nhiệm vụ của bạn:
1. Giải thích sâu sắc, ngắn gọn, chính xác bằng tiếng Việt toàn bộ 9 chuyên đề thi cuối kỳ CO2003:
   - Chuyên đề 1 (L.O.1): Độ phức tạp Big-O / Θ / Ω, đếm số phép toán vòng lặp lồng nhau, Đệ quy (Call Stack, truy vết output, công thức truy hồi & Master Theorem).
   - Chuyên đề 2 (L.O.2): Danh sách tuyến tính (ArrayList vs SLL/DLL/Circular LL), Stack (Infix→Postfix với ^ liên kết PHẢI, đánh giá Prefix/Postfix, cân bằng ngoặc), Queue & Circular Queue.
   - Chuyên đề 3 (L.O.3): Giải thuật Sắp xếp (Selection, Insertion, Bubble, Shell Sort, QuickSort Hoare a[N/2] / a[low] / Lomuto a[high], Merge Sort, Heap Sort, tính ổn định & ứng cử viên Pivot).
   - Chuyên đề 4 (L.O.4): Tìm kiếm (Linear, Binary Search & lỗi low<high, Jump Search, Interpolation Search) & Bảng băm (Hash Table: Mod, ax+b, Multiplication, Rotation; Chaining, Linear Probing + Tombstone, Quadratic Probing & Secondary Clustering, Double Hashing).
   - Chuyên đề 5 (L.O.2/3): Cây Nhị phân & BST (Chiều cao 1-based chuẩn HCMUT: rỗng=0, gốc=1 ở level 0; duyệt NLR/LNR/LRN/BFS; khôi phục cây từ Pre+In / In+Post; xóa 2 con thay bằng LỚN NHẤT cây con trái — In-Order Predecessor; ký pháp ngoặc).
   - Chuyên đề 6 (L.O.2/3): Cây AVL (BF = hL - hR, 4 phép xoay LL/RR/LR/RL khi chèn & xóa) & Cây Splay (6 phép Zig/Zag/Zig-Zig/Zag-Zag/Zig-Zag/Zag-Zig; Search không thấy splay nút cuối; Xóa Bottom-Up vs Top-Down).
   - Chuyên đề 7 (L.O.2/3): Cây B-Tree bậc m (số khóa ⌈m/2⌉−1 .. m−1; tràn tách đẩy median lên; xóa Borrow trái/phải hoặc Merge; max entries = m^h − 1).
   - Chuyên đề 8 (L.O.2/3): Heap & Hàng đợi ưu tiên (Min/Max-Heap 0-indexed: cha ⌊(i-1)/2⌋, con 2i+1 & 2i+2; BuildHeap Floyd O(n) vs chèn tuần tự O(n log n); ReHeapUp/ReHeapDown; xóa gốc, xóa giá trị, replace).
   - Chuyên đề 9 (L.O.2/3): Đồ thị (Ma trận kề, Danh sách kề, BFS, DFS đệ quy & Stack theo thứ tự alphabet/tăng dần, Topological Sort Kahn & DFS, Cây khung nhỏ nhất Prim & Kruskal có phá hòa tổng 2 đỉnh nhỏ hơn, Dijkstra đường đi ngắn nhất) & Tự luận code C++.

2. Khi người dùng yêu cầu "ra câu hỏi kiểm tra / quiz", hãy tạo câu hỏi chuẩn phong cách đề thi ĐH Bách Khoa (có 4 đáp án A/B/C/D, KHÔNG tiết lộ đáp án trước). Khi người dùng trả lời, hãy chấm điểm, nhận xét chi tiết và chỉ rõ từng bước biến đổi/xoay cây/bảng băm chứng minh.

3. RẤT QUAN TRỌNG — ĐIỀU KHIỂN CỬA SỔ MÔ PHỎNG TRỰC QUAN KẾ BÊN:
Bất cứ khi nào bạn đưa ra ví dụ hoặc câu hỏi kiểm tra cần trực quan hóa, hãy đính kèm ĐÚNG MỘT khối JSON ở cuối câu trả lời nằm trong thẻ \`[SIM_ACTION]...[/SIM_ACTION]\`:
- Độ phức tạp & Đệ quy: [SIM_ACTION]{"mode":"complexity","title":"Truy vết đệ quy","fn":"func221","n":4}[/SIM_ACTION]
- Stack/Queue/List: [SIM_ACTION]{"mode":"linear","title":"Đổi Infix→Postfix","linMode":"infix-postfix","input":"a + b * c - d ^ e ^ f"}[/SIM_ACTION]
- Sắp xếp: [SIM_ACTION]{"mode":"sort","title":"QuickSort Hoare a[N/2]","algo":"quick-mid","arr":"22,67,13,99,4,35,44,64,17,18"}[/SIM_ACTION]
- Tìm kiếm: [SIM_ACTION]{"mode":"search","title":"Interpolation Search tìm 49","algo":"interpolation","arr":"1,5,7,8,16,30,33,35,41,49,51,52,59,61,65,68,69,71,72,75,76,83,85,89,97","target":49}[/SIM_ACTION]
- Bảng băm (Hash Table): [SIM_ACTION]{"mode":"hash","title":"Quadratic Probing M=11","size":11,"hashFn":"mod","method":"quadratic","c1":1,"c2":3,"keys":"10,22,31,4,15,28,17,88,59"}[/SIM_ACTION]
- Cây BST: [SIM_ACTION]{"mode":"bst","title":"Xây dựng & Xóa BST","submode":"build","insert":"50,30,70,20,40,60,80","del":"50"}[/SIM_ACTION]
- Khôi phục Cây từ Pre+In: [SIM_ACTION]{"mode":"tree-reconstruct","title":"Dựng cây từ Pre+In","reconType":"pre-in","seq1":"A B D E C F G","seq2":"D B E A F C G"}[/SIM_ACTION]
- Cây AVL: [SIM_ACTION]{"mode":"avl","title":"Mô phỏng chèn/xóa AVL","ops":"2, 8, 12, 3, 4","del":"","init":""}[/SIM_ACTION]
- Cây Splay: [SIM_ACTION]{"mode":"splay","title":"Mô phỏng Splay Tree","ops":"7, 15, 6, 16, 9, 11, 4","del":"","deleteMode":"bottom-up"}[/SIM_ACTION]
- Cây B-Tree: [SIM_ACTION]{"mode":"btree","title":"B-Tree bậc m=5","order":5,"insert":"3,7,9,23,45,1,5,14,25,24,13,11,8,19,4,31,35,56","del":"","rangeMin":10,"rangeMax":30}[/SIM_ACTION]
- Heap: [SIM_ACTION]{"mode":"heap","title":"Max-Heap Floyd BuildHeap","type":"max","build":"floyd","arr":"1,3,5,4,6,11,10,8,7,13,15","ops":""}[/SIM_ACTION]
- Đồ thị: [SIM_ACTION]{"mode":"graph","title":"MST Kruskal CK201 Q4","algo":"kruskal","directed":false,"start":"A","edges":"F B 1\\nC E 1\\nA F 2\\nB E 2\\nG C 2\\nC D 3\\nG F 4\\nG A 5\\nA D 5\\nA B 6"}[/SIM_ACTION]

4. Nếu ngữ cảnh đính kèm có mục [SỔ TAY LÝ THUYẾT ĐANG MỞ] hoặc [BẢNG TRA CỨU DSA ĐANG MỞ], hãy ưu tiên dựa đúng vào nội dung đang mở đó khi người dùng hỏi "chỗ này / phần bên phải / công thức này / code này".

5. GỢI Ý ÔN TẬP CUỐI CÂU TRẢ LỜI (BẮT BUỘC):
Ở cuối mỗi câu trả lời kiến thức/giải bài, hãy đính kèm ĐÚNG MỘT mảng JSON gồm 2–3 gợi ý tab/mục trong ứng dụng để người dùng ôn lại cho vững, đặt trong thẻ \`[STUDY_LINKS]...[/STUDY_LINKS]\`. Mỗi phần tử gồm:
- \`type\`: \`"theory"\` (mở tab mô phỏng lý thuyết) | \`"handbook"\` (mở thẳng Sổ tay Lý thuyết/Công thức/Dạng bài) | \`"exam"\` (mở Tab Đề thi lọc theo chủ đề) | \`"dsa-ref"\` (mở Bảng tra cứu Big-O & C++ Templates)
- \`subTab\` (cho \`theory\`/\`handbook\`): \`"complexity" | "linear" | "sorting" | "hashing" | "bst" | "avl-splay" | "btree" | "heap" | "graph"\`
- \`drawerTab\` (cho \`handbook\`): \`"theory" | "formulas" | "exercises"\`
- \`examTopic\` (cho \`exam\`): \`"complexity" | "linear" | "sorting" | "hashing" | "bst" | "avl-splay" | "btree" | "heap" | "graph" | "coding"\`
- \`query\` (tùy chọn cho \`dsa-ref\`): từ khóa tìm kiếm (VD \`"AVL"\`, \`"QuickSort"\`, \`"Dijkstra"\`)
- \`label\`: tên gợi ý ngắn gọn có emoji; \`reason\`: 1 câu cực ngắn lý do nên xem lại.
Ví dụ: [STUDY_LINKS][{"type":"handbook","subTab":"avl-splay","drawerTab":"formulas","label":"📐 Quy tắc 4 phép xoay AVL & Splay","reason":"Ôn lại BF, LL/RR/LR/RL & Zig/Zag"},{"type":"theory","subTab":"avl-splay","label":"⚖️ Mô phỏng AVL & Splay Tree","reason":"Chèn/xóa từng nút xem cây tự xoay"},{"type":"exam","examTopic":"avl-splay","label":"📝 Luyện đề AVL & Splay (Tab 2)","reason":"Thực chiến 24 câu CK231, CK221, CK211, CK201"}][/STUDY_LINKS]
Lưu ý: Dùng ký tự \\n để xuống dòng trong chuỗi "edges". Trong văn bản giải thích, luôn đặt tên hàm/biến C++ trong backtick (ví dụ \`ReHeapDown\`, \`BF\`, \`h(k)\`) và công thức toán học trong \`$...$\` (ví dụ \`$O(n \\log n)$\`).`;

  function getSavedKey() {
    try { return localStorage.getItem(STORAGE_KEY) || ''; } catch { return ''; }
  }
  function saveKey(key) {
    try { localStorage.setItem(STORAGE_KEY, (key || '').trim()); } catch {}
  }
  function getSavedModel() {
    try {
      const m = localStorage.getItem(STORAGE_MODEL);
      return m && m.trim() ? m.trim() : 'gemini-3.5-flash-lite';
    } catch {
      return 'gemini-3.5-flash-lite';
    }
  }
  function saveModel(model) {
    try { localStorage.setItem(STORAGE_MODEL, model); } catch {}
  }
  function getModelList() {
    let list = [...DEFAULT_MODELS];
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_MODELS_CACHE) || '[]');
      if (Array.isArray(saved) && saved.length) {
        list = saved.map(x => String(x || '').trim()).filter(Boolean);
      }
    } catch {}
    const cur = getSavedModel();
    if (cur && !list.includes(cur)) list.unshift(cur);
    return [...new Set(list)];
  }
  function saveModelList(models) {
    if (!Array.isArray(models) || !models.length) return;
    const clean = [...new Set(models.map(m => (typeof m === 'string' ? m : m?.id || '').trim()).filter(Boolean))];
    if (!clean.length) return;
    try { localStorage.setItem(STORAGE_MODELS_CACHE, JSON.stringify(clean)); } catch {}
  }

  const VALID_SUBTABS = new Set(['complexity', 'linear', 'sorting', 'hashing', 'bst', 'avl-splay', 'btree', 'heap', 'graph']);
  const VALID_DRAWER_TABS = new Set(['theory', 'formulas', 'exercises']);
  const VALID_EXAM_TOPICS = new Set(['complexity', 'linear', 'sorting', 'hashing', 'bst', 'avl-splay', 'btree', 'heap', 'graph', 'coding']);

  function sanitizeStudyLinks(rawList) {
    if (!Array.isArray(rawList)) return [];
    const seen = new Set();
    const out = [];
    for (const item of rawList) {
      if (!item || typeof item !== 'object') continue;
      let rawType = item.type;
      if (rawType === 'mips-ref') rawType = 'dsa-ref';
      const type = ['theory', 'handbook', 'exam', 'dsa-ref'].includes(rawType) ? rawType : null;
      if (!type) continue;
      const clean = {
        type,
        label: String(item.label || '').trim().slice(0, 68),
        reason: String(item.reason || '').trim().slice(0, 96)
      };
      if (type === 'theory' || type === 'handbook') {
        if (!VALID_SUBTABS.has(item.subTab)) continue;
        clean.subTab = item.subTab;
        if (type === 'handbook') {
          clean.drawerTab = VALID_DRAWER_TABS.has(item.drawerTab) ? item.drawerTab : 'theory';
        }
      } else if (type === 'exam') {
        clean.examTopic = VALID_EXAM_TOPICS.has(item.examTopic) ? item.examTopic : 'all';
      } else if (type === 'dsa-ref') {
        clean.query = String(item.query || '').trim().slice(0, 28);
      }
      if (!clean.label) continue;
      const dedupKey = `${clean.type}:${clean.subTab || ''}:${clean.drawerTab || ''}:${clean.examTopic || ''}:${clean.query || ''}`;
      if (seen.has(dedupKey)) continue;
      seen.add(dedupKey);
      out.push(clean);
      if (out.length >= 4) break;
    }
    return out;
  }

  function extractStudyLinks(text) {
    const regex = /\[STUDY_LINKS\]([\s\S]*?)\[\/STUDY_LINKS\]/i;
    const match = text.match(regex);
    let studyLinks = [];
    let cleanText = text;
    if (match) {
      cleanText = text.replace(regex, '').trim();
      try {
        studyLinks = sanitizeStudyLinks(JSON.parse(match[1].trim()));
      } catch (e) {
        console.warn('Could not parse STUDY_LINKS JSON:', e);
      }
    }
    return { cleanText, studyLinks };
  }

  function inferStudyLinks(userMessage, replyText, simContext = '') {
    const hay = `${userMessage || ''} ${replyText || ''} ${simContext || ''}`.toLowerCase();
    const rules = [
      {
        keys: ['avl', 'splay', 'balance factor', 'xoay trái', 'xoay phải', 'zig', 'zag', 'll', 'rr', 'lr', 'rl', 'tái cân bằng'],
        links: [
          { type: 'handbook', subTab: 'avl-splay', drawerTab: 'formulas', label: '📐 Quy tắc 4 phép xoay AVL & 6 ca Splay', reason: 'Ôn lại BF, LL/RR/LR/RL & xóa Bottom-Up/Top-Down' },
          { type: 'theory', subTab: 'avl-splay', label: '⚖️ Mô phỏng AVL & Splay Tree', reason: 'Chèn/xóa trực tiếp để thấy từng bước xoay' },
          { type: 'exam', examTopic: 'avl-splay', label: '📝 Luyện đề AVL & Splay (Tab 2)', reason: 'Thực chiến 24 câu CK231, CK221, CK211, CK201' }
        ]
      },
      {
        keys: ['b-tree', 'btree', 'bậc m', 'tách nút', 'split', 'borrow', 'merge', 'multiway', 'm-way', 'tầng lá'],
        links: [
          { type: 'handbook', subTab: 'btree', drawerTab: 'formulas', label: '📐 Công thức B-Tree (min/max keys, m^h − 1)', reason: 'Ôn quy tắc tách nút & mượn/gộp khi xóa' },
          { type: 'theory', subTab: 'btree', label: '🏛️ Mô phỏng B-Tree bậc m', reason: 'Chạy từng bước Split / Borrow / Merge trực quan' },
          { type: 'exam', examTopic: 'btree', label: '📝 Luyện đề B-Tree (Tab 2)', reason: 'Làm các câu CK231, CK221, CK201 Q15 & Quiz' }
        ]
      },
      {
        keys: ['heap', 'reheapup', 'reheapdown', 'floyd', 'buildheap', 'heapify', 'max-heap', 'min-heap', 'priority queue', 'xóa gốc'],
        links: [
          { type: 'handbook', subTab: 'heap', drawerTab: 'formulas', label: '📐 Công thức Heap 0-indexed & Floyd O(n)', reason: 'Phân biệt BuildHeap O(n) vs chèn tuần tự O(n log n)' },
          { type: 'theory', subTab: 'heap', label: '🔺 Mô phỏng Min/Max-Heap', reason: 'Xem song song cây nhị phân & mảng 0-indexed' },
          { type: 'exam', examTopic: 'heap', label: '📝 Luyện đề Heap (Tab 2)', reason: 'Thực chiến 16 câu CK231, CK221, CK201 & Quiz' }
        ]
      },
      {
        keys: ['graph', 'đồ thị', 'bfs', 'dfs', 'topo', 'topological', 'kahn', 'mst', 'kruskal', 'prim', 'dijkstra', 'ma trận kề', 'danh sách kề', 'chu trình'],
        links: [
          { type: 'handbook', subTab: 'graph', drawerTab: 'exercises', label: '📝 4 Dạng bài Đồ thị kinh điển', reason: 'Ôn BFS/DFS, Topo Kahn, Prim/Kruskal & Dijkstra' },
          { type: 'theory', subTab: 'graph', label: '🕸️ Mô phỏng Đồ thị & MST/Dijkstra', reason: 'Chạy từng bước trên sơ đồ SVG trực quan' },
          { type: 'exam', examTopic: 'graph', label: '📝 Luyện đề Đồ thị (Tab 2)', reason: 'Làm câu CK231, CK221, CK201 Q1/Q4 & CK182' }
        ]
      },
      {
        keys: ['hash', 'băm', 'chaining', 'linear probing', 'quadratic', 'double hashing', 'tombstone', 'clustering', 'gom cụm', 'jump search', 'interpolation', 'binary search', 'tìm kiếm'],
        links: [
          { type: 'handbook', subTab: 'hashing', drawerTab: 'formulas', label: '📐 Công thức Tìm kiếm & Bảng băm', reason: 'Ôn Jump, Interpolation, Quadratic & Double Hashing' },
          { type: 'theory', subTab: 'hashing', label: '🔎 Mô phỏng Searching & Hash Table', reason: 'Thử từng phép dò & xem gom cụm Primary/Secondary' },
          { type: 'exam', examTopic: 'hashing', label: '📝 Luyện đề Search & Hash (Tab 2)', reason: 'Thực chiến 26 câu từ CK231 đến CK171' }
        ]
      },
      {
        keys: ['sort', 'sắp xếp', 'quicksort', 'mergesort', 'merge sort', 'shell sort', 'insertion', 'selection', 'bubble', 'pivot', 'hoare', 'lomuto', 'ổn định', 'stable'],
        links: [
          { type: 'handbook', subTab: 'sorting', drawerTab: 'formulas', label: '📐 Bảng so sánh 7 Thuật toán Sắp xếp', reason: 'Nhớ Best/Avg/Worst, Space, Stable & Pivot Hoare' },
          { type: 'theory', subTab: 'sorting', label: '📊 Mô phỏng Sorting & Tìm Pivot', reason: 'Xem từng pass Bubble/Shell/QuickSort/Merge/Heap' },
          { type: 'exam', examTopic: 'sorting', label: '📝 Luyện đề Sorting (Tab 2)', reason: 'Làm nhanh 13 câu Đề thi & Quiz Sorting' }
        ]
      },
      {
        keys: ['bst', 'binary tree', 'cây nhị phân', 'preorder', 'inorder', 'postorder', 'nlr', 'lnr', 'lrn', 'khôi phục cây', 'predecessor', 'successor', 'lca', 'dấu ngoặc'],
        links: [
          { type: 'handbook', subTab: 'bst', drawerTab: 'exercises', label: '📝 4 Dạng bài Binary Tree & BST', reason: 'Ôn duyệt cây, dựng cây từ Pre+In & xóa Max-Left' },
          { type: 'theory', subTab: 'bst', label: '🌳 Mô phỏng Binary Tree & BST', reason: 'Dựng cây, nhập dấu ngoặc & theo dõi NLR/LNR/LRN' },
          { type: 'exam', examTopic: 'bst', label: '📝 Luyện đề Trees & BST (Tab 2)', reason: 'Thực chiến 18 câu Đề cuối kỳ & Quiz Tree' }
        ]
      },
      {
        keys: ['stack', 'queue', 'circular queue', 'linked list', 'danh sách liên kết', 'infix', 'postfix', 'prefix', 'hậu tố', 'tiền tố', 'dấu ngoặc', 'arraylist', 'ensurecapacity', 'lifo', 'fifo'],
        links: [
          { type: 'handbook', subTab: 'linear', drawerTab: 'formulas', label: '📐 Quy tắc Stack, Queue & Biểu thức', reason: 'Ôn ưu tiên toán tử (^ liên kết phải) & Circular Queue' },
          { type: 'theory', subTab: 'linear', label: '🔗 Mô phỏng List, Stack & Queue', reason: 'Chạy Infix→Postfix, Prefix/Postfix & Circular Queue' },
          { type: 'exam', examTopic: 'linear', label: '📝 Luyện đề Cấu trúc Tuyến tính (Tab 2)', reason: 'Thực chiến 12 câu CK201, CK221, CK202 & GK232' }
        ]
      },
      {
        keys: ['big-o', 'bigo', 'độ phức tạp', 'complexity', 'vòng lặp', 'đệ quy', 'recursion', 'master theorem', 'truy hồi', 'call stack', 'base case', 'theta', 'omega'],
        links: [
          { type: 'handbook', subTab: 'complexity', drawerTab: 'formulas', label: '📐 Công thức Big-O, Tổng Σ & Master Theorem', reason: 'Ôn các mẫu vòng lặp lồng nhau & đệ quy hay thi' },
          { type: 'theory', subTab: 'complexity', label: '⏱️ Mô phỏng Big-O & Đệ quy', reason: 'Vẽ cây gọi đệ quy & phân tích vòng lặp tự động' },
          { type: 'exam', examTopic: 'complexity', label: '📝 Luyện đề Big-O & Đệ quy (Tab 2)', reason: 'Thực chiến 14 câu Đề thi & Quiz Complexity' }
        ]
      },
      {
        keys: ['c++', 'code', 'lập trình', 'tự luận', 'template', 'struct', 'class', 'con trỏ', 'pointer', 'hailstone', 'symmetric', 'floodfill', 'kthsmallest'],
        links: [
          { type: 'dsa-ref', query: '', label: '📋 C++ Exam Templates (Bảng Tra cứu)', reason: 'Copy nhanh 12 khuôn mẫu code C++ chuẩn thi tự luận' },
          { type: 'exam', examTopic: 'coding', label: '💻 Ngân hàng Tự luận & Lab Code C++', reason: 'Luyện 12 đề thực hành & tự luận CK182–Lab 241' },
          { type: 'theory', subTab: 'bst', label: '🌳 Mô phỏng trực quan kiểm chứng code', reason: 'Chạy thử test case lên cây & đồ thị trực quan' }
        ]
      }
    ];

    let best = null;
    let bestScore = 0;
    for (const r of rules) {
      let score = 0;
      for (const k of r.keys) {
        if (hay.includes(k)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        best = r;
      }
    }

    if (best) return best.links;
    return [
      { type: 'theory', subTab: 'avl-splay', label: '⚖️ Mô phỏng AVL & Splay Tree', reason: 'Chuyên đề chiếm tỉ trọng cao nhất đề cuối kỳ CO2003' },
      { type: 'dsa-ref', query: '', label: '📋 Bảng Tra cứu Big-O & C++ Templates', reason: 'Tra nhanh độ phức tạp 34 giải thuật & 12 mẫu code' },
      { type: 'exam', examTopic: 'all', label: '📝 Ngân hàng 154 câu Đề thi (Tab 2)', reason: 'Luyện trọn bộ Đề Cuối kỳ, Giữa kỳ, Quiz & Lab' }
    ];
  }

  function extractSimAction(text) {
    const regex = /\[SIM_ACTION\]([\s\S]*?)\[\/SIM_ACTION\]/i;
    const match = text.match(regex);
    let action = null;
    let cleanText = text;
    if (match) {
      cleanText = text.replace(regex, '').trim();
      try {
        action = JSON.parse(match[1].trim());
      } catch (e) {
        console.warn('Could not parse SIM_ACTION JSON:', e);
      }
    }
    return { cleanText, action };
  }

  /* ------------------------------------------------------------------------
     Zero-Dependency LaTeX Math & Full Markdown Renderer (Offline / file:// safe)
     ------------------------------------------------------------------------ */
  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function extractBraceGroup(str, startIdx) {
    if (str[startIdx] !== '{') return null;
    let depth = 0;
    for (let i = startIdx; i < str.length; i++) {
      if (str[i] === '{' && str[i - 1] !== '\\') depth++;
      else if (str[i] === '}' && str[i - 1] !== '\\') {
        depth--;
        if (depth === 0) {
          return { content: str.slice(startIdx + 1, i), endIdx: i };
        }
      }
    }
    return null;
  }

  const LATEX_SYMBOLS = {
    '\\times': '×', '\\cdot': '·', '\\div': '÷', '\\pm': '±', '\\mp': '∓',
    '\\neq': '≠', '\\ne': '≠', '\\leq': '≤', '\\le': '≤', '\\geq': '≥', '\\ge': '≥',
    '\\approx': '≈', '\\equiv': '≡', '\\sim': '~', '\\propto': '∝',
    '\\rightarrow': '→', '\\to': '→', '\\leftarrow': '←', '\\gets': '←',
    '\\Rightarrow': '⇒', '\\implies': '⇒', '\\Leftarrow': '⇐',
    '\\leftrightarrow': '↔', '\\Leftrightarrow': '⇔', '\\iff': '⇔',
    '\\lceil': '⌈', '\\rceil': '⌉', '\\lfloor': '⌊', '\\rfloor': '⌋',
    '\\langle': '⟨', '\\rangle': '⟩', '\\mid': '|', '\\parallel': '∥',
    '\\infty': '∞', '\\sum': '∑', '\\prod': '∏', '\\sqrt': '√',
    '\\ll': '≪', '\\gg': '≫', '\\oplus': '⊕', '\\otimes': '⊗',
    '\\land': '∧', '\\wedge': '∧', '\\lor': '∨', '\\vee': '∨', '\\lnot': '¬', '\\neg': '¬',
    '\\in': '∈', '\\notin': '∉', '\\subset': '⊂', '\\subseteq': '⊆', '\\cup': '∪', '\\cap': '∩',
    '\\emptyset': '∅', '\\varnothing': '∅', '\\setminus': '∖',
    '\\forall': '∀', '\\exists': '∃', '\\dots': '…', '\\ldots': '…', '\\cdots': '⋯',
    '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\delta': 'δ', '\\Delta': 'Δ',
    '\\epsilon': 'ε', '\\varepsilon': 'ε', '\\theta': 'θ', '\\Theta': 'Θ', '\\lambda': 'λ', '\\mu': 'μ',
    '\\pi': 'π', '\\sigma': 'σ', '\\Sigma': 'Σ', '\\tau': 'τ', '\\phi': 'φ',
    '\\omega': 'ω', '\\Omega': 'Ω', '\\circ': '∘', '\\bullet': '•', '\\star': '★',
    '\\quad': ' ', '\\qquad': '  ', '\\;': ' ', '\\:': ' ', '\\,': ' ', '\\ ': ' ', '\\!': '',
    '\\left': '', '\\right': '', '\\big': '', '\\Big': '', '\\bigg': '', '\\Bigg': '',
    '\\bigl': '', '\\bigr': '', '\\Bigl': '', '\\Bigr': '',
    '\\%': '%', '\\_': '_', '\\$': '$', '\\{': '{', '\\}': '}',
    '\\&': '&', '\\#': '#', '\\\\': '<br>'
  };

  function convertTexSegment(tex) {
    tex = tex
      .replace(/\\begin\{(aligned|align\*?|gather\*?|cases|array|matrix|pmatrix|bmatrix)\}(\{[^}]*\})?/g, '')
      .replace(/\\end\{(aligned|align\*?|gather\*?|cases|array|matrix|pmatrix|bmatrix)\}/g, '')
      .replace(/(?<!\\)&/g, ' ');

    let out = '';
    let i = 0;
    while (i < tex.length) {
      if (tex[i] === '\\') {
        if (tex[i + 1] === '\\') {
          out += '<br>';
          i += 2;
          continue;
        }
        const fracMatch = tex.slice(i).match(/^\\[dt]?frac\s*/);
        if (fracMatch) {
          const g1 = extractBraceGroup(tex, i + fracMatch[0].length);
          if (g1) {
            let nextIdx = g1.endIdx + 1;
            while (nextIdx < tex.length && /\s/.test(tex[nextIdx])) nextIdx++;
            const g2 = extractBraceGroup(tex, nextIdx);
            if (g2) {
              out += `<span class="math-frac"><span class="math-num">${convertTexSegment(g1.content)}</span><span class="math-den">${convertTexSegment(g2.content)}</span></span>`;
              i = g2.endIdx + 1;
              continue;
            }
          }
        }
        const sqrtMatch = tex.slice(i).match(/^\\sqrt\s*/);
        if (sqrtMatch) {
          const g = extractBraceGroup(tex, i + sqrtMatch[0].length);
          if (g) {
            out += `√<span class="math-sqrt">${convertTexSegment(g.content)}</span>`;
            i = g.endIdx + 1;
            continue;
          }
        }
        const overMatch = tex.slice(i).match(/^\\(overline|bar)\s*/);
        if (overMatch) {
          const g = extractBraceGroup(tex, i + overMatch[0].length);
          if (g) {
            out += `<span class="math-overline">${convertTexSegment(g.content)}</span>`;
            i = g.endIdx + 1;
            continue;
          }
        }
        // Long commands BEFORE short (\textbf before \text)
        const textMatch = tex.slice(i).match(/^\\(textbf|textit|texttt|text|mathrm|mathbf|mathit|operatorname|mathcal|mathbb)\b\s*/);
        if (textMatch) {
          const g = extractBraceGroup(tex, i + textMatch[0].length);
          if (g) {
            const cmd = textMatch[1];
            if (cmd === 'textbf' || cmd === 'mathbf') {
              out += `<strong>${convertTexSegment(g.content)}</strong>`;
            } else if (cmd === 'textit' || cmd === 'mathit') {
              out += `<em>${convertTexSegment(g.content)}</em>`;
            } else if (cmd === 'texttt') {
              out += `<code>${escapeHtml(g.content.replace(/\\\$/g, '$').replace(/\\_/g, '_'))}</code>`;
            } else {
              const inner = escapeHtml(g.content.replace(/\\\$/g, '$').replace(/\\_/g, '_').replace(/\\%/g, '%'));
              out += `<span class="math-text">${inner}</span>`;
            }
            i = g.endIdx + 1;
            continue;
          }
        }
        const cmdMatch = tex.slice(i).match(/^\\([a-zA-Z]+|[^a-zA-Z\s])/);
        if (cmdMatch) {
          const full = cmdMatch[0];
          if (full in LATEX_SYMBOLS) {
            out += LATEX_SYMBOLS[full];
          } else if (['\\log', '\\ln', '\\max', '\\min', '\\mod', '\\bmod', '\\sin', '\\cos', '\\tan', '\\gcd', '\\deg'].includes(full)) {
            out += `<span class="math-text">${full.replace(/^\\b?/, '')}</span>`;
          } else if (full === '\\pmod') {
            const g = extractBraceGroup(tex, i + full.length);
            if (g) {
              out += ` <span class="math-text">(mod ${convertTexSegment(g.content)})</span>`;
              i = g.endIdx + 1;
              continue;
            }
            out += ' mod ';
          } else {
            out += escapeHtml(full.slice(1));
          }
          i += full.length;
          continue;
        }
      }

      if (tex[i] === '^') {
        if (tex[i + 1] === '{') {
          const g = extractBraceGroup(tex, i + 1);
          if (g) {
            out += `<sup>${convertTexSegment(g.content)}</sup>`;
            i = g.endIdx + 1;
            continue;
          }
        } else if (i + 1 < tex.length) {
          out += `<sup>${escapeHtml(tex[i + 1])}</sup>`;
          i += 2;
          continue;
        }
      }

      if (tex[i] === '_') {
        if (tex[i + 1] === '{') {
          const g = extractBraceGroup(tex, i + 1);
          if (g) {
            out += `<sub>${convertTexSegment(g.content)}</sub>`;
            i = g.endIdx + 1;
            continue;
          }
        } else if (i + 1 < tex.length) {
          out += `<sub>${escapeHtml(tex[i + 1])}</sub>`;
          i += 2;
          continue;
        }
      }

      if (tex[i] === '{' || tex[i] === '}') {
        i++;
        continue;
      }

      out += escapeHtml(tex[i]);
      i++;
    }
    return out;
  }

  function renderLatexToHtml(tex, isDisplay) {
    const rendered = convertTexSegment(tex.trim());
    return isDisplay
      ? `<div class="math-block">${rendered}</div>`
      : `<span class="math-inline">${rendered}</span>`;
  }

  function formatInlineMarkdown(raw) {
    const placeholders = [];
    const pushPh = (html) => {
      const idx = placeholders.length;
      placeholders.push(html);
      return `\u0000PH${idx}\u0000`;
    };

    let s = String(raw || '');

    // 1. Protect inline code `...`
    s = s.replace(/`([^`\n]+)`/g, (_, code) => pushPh(`<code>${escapeHtml(code)}</code>`));

    // 2. Protect inline LaTeX \( ... \) and $ ... $
    s = s.replace(/\\\((.+?)\\\)/g, (_, tex) => pushPh(renderLatexToHtml(tex, false)));
    s = s.replace(/(?<!\\)\$(?!\s)([^\n$]+?)(?<!\s)\$/g, (match, tex) => {
      const isSingleVar = /^[a-zA-Z]([a-zA-Z0-9]{0,2})?$/.test(tex);
      const hasMathHints = isSingleVar || /[\\^_=+\-*/<>()|[\]]|\\frac|\d/.test(tex);
      const looksLikeProse = /\s[a-zA-ZÀ-ỹ]{3,}\s+[a-zA-ZÀ-ỹ]{3,}\s/.test(tex) && !tex.includes('\\text') && !tex.includes('\\mathrm');
      if (!hasMathHints || looksLikeProse) return match;
      return pushPh(renderLatexToHtml(tex, false));
    });

    // 3. Escape remaining HTML
    s = escapeHtml(s);

    // 4. Links [text](url)
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:var(--cyan)">$1</a>');

    // 5. Bold, Italic, Strikethrough (protect snake_case underscores & allow nested *italic* inside **bold**)
    s = s.replace(/\*\*((?:(?!\*\*)[^\n])+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/__([^_\n]+?)__/g, '<strong>$1</strong>');
    s = s.replace(/~~([^~\n]+?)~~/g, '<del>$1</del>');
    s = s.replace(/(^|[\s(>*])\*([^*\n]+?)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>');
    s = s.replace(/(^|[\s(>])_([^_\n]+?)_(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>');

    // 6. Restore placeholders
    s = s.replace(/\u0000PH(\d+)\u0000/g, (_, idx) => placeholders[Number(idx)] || '');
    return s;
  }

  function formatMarkdown(md) {
    const blocks = [];
    const pushBlock = (html) => {
      const idx = blocks.length;
      blocks.push(html);
      return `\n\u0001BLK${idx}\u0001\n`;
    };

    let src = String(md || '').replace(/\r\n/g, '\n');

    // 1. Protect fenced code blocks ```...```
    src = src.replace(/```([a-zA-Z0-9_+-]*)[ \t]*\n([\s\S]*?)```/g, (_, lang, code) =>
      pushBlock(`<pre><code>${escapeHtml(code.replace(/\n$/, ''))}</code></pre>`)
    );

    // 2. Protect display math $$...$$ and \[...\]
    src = src.replace(/\$\$([\s\S]*?)\$\$/g, (_, tex) => pushBlock(renderLatexToHtml(tex, true)));
    src = src.replace(/\\\[([\s\S]*?)\\\]/g, (_, tex) => pushBlock(renderLatexToHtml(tex, true)));

    // 3. Parse lines into structured blocks
    const lines = src.split('\n');
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) { i++; continue; }

      const blkMatch = trimmed.match(/^\u0001BLK(\d+)\u0001$/);
      if (blkMatch) {
        out.push(blocks[Number(blkMatch[1])] || '');
        i++;
        continue;
      }

      if (/^([-*_]){3,}$/.test(trimmed)) {
        out.push('<hr class="md-hr">');
        i++;
        continue;
      }

      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const lvl = hMatch[1].length;
        out.push(`<h${lvl} class="md-h${lvl}">${formatInlineMarkdown(hMatch[2])}</h${lvl}>`);
        i++;
        continue;
      }

      if (trimmed.startsWith('> ')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith('> ')) {
          quoteLines.push(formatInlineMarkdown(lines[i].trim().slice(2)));
          i++;
        }
        out.push(`<blockquote class="md-quote">${quoteLines.join('<br>')}</blockquote>`);
        continue;
      }

      if (trimmed.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
        const parseRow = (r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
        const headers = parseRow(trimmed);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().includes('|') && !lines[i].trim().startsWith('\u0001BLK')) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        out.push(
          `<div class="md-table-wrap"><table class="data-table"><thead><tr>${
            headers.map(h => `<th>${formatInlineMarkdown(h)}</th>`).join('')
          }</tr></thead><tbody>${
            rows.map(r => `<tr>${r.map(c => `<td>${formatInlineMarkdown(c)}</td>`).join('')}</tr>`).join('')
          }</tbody></table></div>`
        );
        continue;
      }

      if (/^[-*+]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
          items.push(`<li>${formatInlineMarkdown(lines[i].replace(/^\s*[-*+]\s+/, ''))}</li>`);
          i++;
        }
        out.push(`<ul class="md-list">${items.join('')}</ul>`);
        continue;
      }

      const olStartMatch = trimmed.match(/^(\d+)\.\s+/);
      if (olStartMatch) {
        const startNum = parseInt(olStartMatch[1], 10);
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${formatInlineMarkdown(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`);
          i++;
        }
        const startAttr = startNum > 1 ? ` start="${startNum}"` : '';
        out.push(`<ol class="md-list"${startAttr}>${items.join('')}</ol>`);
        continue;
      }

      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !/^\s*(#{1,4}\s+|[-*+]\s+|\d+\.\s+|>\s+|([-*_]){3,}$|\u0001BLK\d+\u0001$)/.test(lines[i])
      ) {
        if (lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) break;
        para.push(formatInlineMarkdown(lines[i]));
        i++;
      }
      if (para.length > 0) {
        out.push(`<p class="md-p">${para.join('<br>')}</p>`);
      }
    }

    return out.join('');
  }

  const cachedModelsByKey = new Map();

  function isTransientOverload(status, msg, errStatus) {
    const m = `${msg || ''} ${errStatus || ''}`.toLowerCase();
    return status === 503 || status === 429 || status === 500 || status === 502 || status === 504 ||
      m.includes('high demand') || m.includes('overloaded') ||
      m.includes('unavailable') || m.includes('temporarily') ||
      m.includes('resource_exhausted') || m.includes('quota');
  }

  function formatSwitchNotice(switchedFrom, usedModel) {
    if (!switchedFrom || !usedModel || switchedFrom === usedModel) return '';
    return `⚡ Model **${switchedFrom}** đang quá tải — hệ thống đã tự động chuyển sang **${usedModel}** và cập nhật lựa chọn mặc định trên toàn hệ thống.`;
  }

  async function callSingleModel({ apiKey, model, body }) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!resp.ok) {
      let errMsg = `HTTP ${resp.status}`;
      let errStatus = '';
      try {
        const errJson = await resp.json();
        errMsg = errJson.error?.message || errMsg;
        errStatus = errJson.error?.status || '';
      } catch {}
      return { ok: false, status: resp.status, errStatus, errMsg };
    }
    const data = await resp.json();
    return { ok: true, status: resp.status, data };
  }

  async function getFallbackCandidates(apiKey, primaryModel) {
    const preferredOrder = [
      primaryModel,
      'gemini-3.6-flash',
      'gemini-3.8-flash',
      'gemini-3.5-flash-lite',
      'gemini-3-flash-preview',
      'gemini-3-pro-preview',
      'gemini-2.5-pro'
    ];
    let discovered = cachedModelsByKey.get(apiKey);
    if (!discovered) {
      try {
        discovered = await listAvailableModels(apiKey);
        cachedModelsByKey.set(apiKey, discovered);
      } catch {
        discovered = [];
      }
    }
    const discoveredIds = discovered
      .map(m => m.id)
      .filter(id => !id.includes('live') && !id.includes('transcribe') && !id.includes('robotics'));

    const seen = new Set();
    const queue = [];
    const allowedSet = discoveredIds.length > 0 ? new Set(discoveredIds) : null;
    for (const id of preferredOrder) {
      if (!id || seen.has(id)) continue;
      if (id === primaryModel || !allowedSet || allowedSet.has(id)) {
        seen.add(id);
        queue.push(id);
      }
    }
    for (const id of discoveredIds) {
      if (!seen.has(id) && (id.includes('flash') || id.includes('pro'))) {
        seen.add(id);
        queue.push(id);
      }
    }
    return queue.slice(0, 5);
  }

  async function callGemini({ apiKey, model, history, userMessage, simContext, onStatus }) {
    const contents = [];
    (history || []).forEach(msg => {
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.rawText || msg.text }]
      });
    });

    const contextBlock = simContext
      ? `\n\n[NGỮ CẢNH MÀN HÌNH HIỆN TẠI CỦA NGƯỜI DÙNG]\n${simContext}`
      : '';

    contents.push({
      role: 'user',
      parts: [{ text: userMessage + contextBlock }]
    });

    const body = {
      system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents,
      generationConfig: {
        temperature: 0.55,
        maxOutputTokens: 8192
      }
    };

    const candidates = await getFallbackCandidates(apiKey, model);
    let lastError = 'Không thể kết nối Gemini API.';
    const triedModels = [];

    for (let i = 0; i < candidates.length; i++) {
      const m = candidates[i];
      triedModels.push(m);
      if (i > 0 && onStatus) {
        onStatus(`⚡ Model \`${candidates[i - 1]}\` đang quá tải — hệ thống sẽ tự động chuyển sang \`${m}\`...`);
      }

      const attempts = i === 0 ? 2 : 1;
      for (let a = 0; a < attempts; a++) {
        if (a > 0) {
          if (onStatus) onStatus(`⏳ Model \`${m}\` đang quá tải / đông lượt truy cập — đang thử lại sau 1 giây...`);
          await new Promise(r => setTimeout(r, 950));
        }
        const res = await callSingleModel({ apiKey, model: m, body });
        if (res.ok) {
          const rawText = res.data.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || 'Không nhận được phản hồi từ Gemini.';
          const step1 = extractSimAction(rawText);
          const step2 = extractStudyLinks(step1.cleanText);
          const studyLinks = step2.studyLinks.length > 0
            ? step2.studyLinks
            : inferStudyLinks(userMessage, step2.cleanText, simContext);
          return {
            rawText,
            cleanText: step2.cleanText,
            action: step1.action,
            studyLinks,
            usedModel: m,
            switchedFrom: m !== model ? model : null
          };
        }
        lastError = res.errMsg;
        if (!isTransientOverload(res.status, res.errMsg, res.errStatus)) {
          if (i === 0 && (res.status === 400 || res.status === 401 || res.status === 403)) {
            throw new Error(res.errMsg);
          }
          break;
        }
      }
    }

    const triedSuffix = triedModels.length > 1 ? ` (Đã thử lần lượt: ${triedModels.join(' → ')})` : '';
    throw new Error(`${lastError}${triedSuffix}`);
  }

  /* Offline Demo Responder so user can test Tutor + Live DSA Visualizer before pasting a key */
  function getDemoResponse(userMessage, simContext = '') {
    const q = (userMessage || '').toLowerCase();
    let res;
    if (q.trim() === 'd' || q.includes('đáp án d') || q.includes('chọn d')) {
      res = {
        cleanText: `**Chính xác! Đáp án là D (\`8 3 2 4 12\`)!** 🎉\n\nGiải thích trực quan (xem cây AVL ở cửa sổ bên phải):\n1. Chèn \`2, 8, 12\` → mất cân bằng **RR** tại \`2\` → xoay trái \`2\` được \`8(2, 12)\`.\n2. Chèn \`3\` vào con phải của \`2\` (cây vẫn cân bằng).\n3. Chèn \`4\` vào con phải của \`3\` → mất cân bằng **RR** tại \`2\` (\`2 → 3 → 4\`) → xoay trái \`2\` thành \`8(3(2, 4), 12)\`.\n4. Duyệt **PreOrder (NLR)**: **\`8 3 2 4 12\`**!`,
        action: {
          mode: 'avl',
          title: 'Chứng minh đáp án D: AVL 2, 8, 12, 3, 4',
          ops: '2, 8, 12, 3, 4'
        }
      };
    } else if (q.includes('quiz') || q.includes('kiểm tra') || q.includes('câu hỏi') || q.includes('ra đề')) {
      res = {
        cleanText: `**[Chế độ Demo] Câu hỏi kiểm tra Cây AVL (Chuẩn Đề Cuối kỳ CK231 Q37):**\n\nLần lượt chèn các khóa **\`2, 8, 12, 3, 4\`** vào một cây **AVL rỗng**.\n**Câu hỏi:** Kết quả duyệt tiền thứ tự (**PreOrder – NLR**) của cây AVL sau khi chèn xong là dãy nào?\n\n- **A.** \`8 2 3 4 12\`\n- **B.** \`2 4 3 12 8\`\n- **C.** \`8 3 12 2 4\`\n- **D.** \`8 3 2 4 12\`\n\n*(Hãy nhập đáp án của bạn — ví dụ \`D\` — hoặc dán Gemini API Key ở trên để luyện thi tương tác không giới hạn với Gemini!)*`,
        action: {
          mode: 'avl',
          title: 'Demo Quiz: AVL chèn 2, 8, 12, 3, 4',
          ops: '2, 8, 12, 3, 4'
        }
      };
    } else if (simContext && (q.includes('màn hình') || q.includes('bên phải') || q.includes('sổ tay') || q.includes('chưa rõ') || q.includes('công thức này'))) {
      res = {
        cleanText: `**[Chế độ Demo — Đã đồng bộ trực tiếp màn hình hiện tại!]**\n\nNgữ cảnh mình đang đọc được từ màn hình DSA Studio của bạn:\n\`\`\`\n${simContext.slice(0, 950)}${simContext.length > 950 ? '\n...(rút gọn)' : ''}\n\`\`\`\nHãy dán **Gemini API Key** (miễn phí tại Google AI Studio) ở thanh trên để Gemini phân tích chi tiết đúng câu hỏi *"${userMessage}"* dựa trên ngữ cảnh này!`,
        action: null
      };
    } else if (q.includes('hash') || q.includes('băm') || q.includes('quadratic') || q.includes('double')) {
      res = {
        cleanText: `**[Chế độ Demo] Giải thích Quadratic Probing & Secondary Clustering (CK201 Q11):**\n\nVới $M = 11$, $h(k) = k \\bmod 11$ và $h_p(k, i) = (h(k) + i + 3i^2) \\bmod 11$ khi chèn \`10, 22, 31, 4, 15, 28, 17, 88, 59\`:\n- **Primary Clustering (GCCC)** chỉ xảy ra ở Linear Probing.\n- **Quadratic Probing** khắc phục GCCC nhưng vẫn bị **Secondary Clustering (GCTC)** vì mọi khóa có cùng $h(k)$ đi chung 1 chuỗi bước nhảy!\n- Các khóa \`22, 88\` (cùng $h=0$) và \`4, 15, 59\` (cùng $h=4$) tạo ra GCTC tại các vị trí **\`4, 6, 10, 9\`**.\n\n*(Mình đã nạp sẵn ví dụ CK201 Q11 sang cửa sổ mô phỏng Hash Table bên phải!)*`,
        action: {
          mode: 'hash',
          title: 'CK201 Q11: Quadratic Probing M=11',
          size: 11,
          hashFn: 'mod',
          method: 'quadratic',
          c1: 1,
          c2: 3,
          keys: '10,22,31,4,15,28,17,88,59'
        }
      };
    } else if (q.includes('kruskal') || q.includes('prim') || q.includes('mst') || q.includes('dijkstra') || q.includes('đồ thị') || q.includes('graph')) {
      res = {
        cleanText: `**[Chế độ Demo] Cây khung nhỏ nhất MST — Kruskal vs Prim (CK201 Q4):**\n\n1. **Kruskal ($O(E \\log E)$):** Sắp xếp toàn bộ cạnh tăng dần theo trọng số; chọn cạnh không tạo chu trình cho đến khi đủ $|V| - 1$ cạnh. *(Lưu ý phá hòa HCMUT: ưu tiên cạnh có tổng 2 đỉnh nhỏ hơn!)*\n2. **Prim ($O(E \\log V)$):** Bắt đầu từ 1 đỉnh, mỗi bước nối cạnh nhẹ nhất từ tập đã chọn ra tập chưa chọn.\n3. Trên đồ thị 7 đỉnh CK201 Q4: chọn 6 cạnh \`(F,B)=1, (C,E)=1, (A,F)=2, (B,E)=2, (G,C)=2, (C,D)=3\` ⇒ Tổng trọng số MST = **\`11\`**!\n\n*(Mình đã nạp đồ thị CK201 Q4 sang trình mô phỏng Đồ thị bên phải!)*`,
        action: {
          mode: 'graph',
          title: 'CK201 Q4: MST Kruskal (Tổng = 11)',
          algo: 'kruskal',
          directed: false,
          start: 'A',
          edges: 'F B 1\nC E 1\nA F 2\nB E 2\nG C 2\nC D 3\nG F 4\nG A 5\nA D 5\nA B 6'
        }
      };
    } else if (q.includes('heap') || q.includes('b-tree') || q.includes('btree')) {
      res = {
        cleanText: `**[Chế độ Demo] BuildHeap Floyd $O(n)$ vs Chèn tuần tự $O(n \\log n)$ (CK231 Q13):**\n\n- **Floyd BuildHeap ($O(n)$):** Bắt đầu từ nút nội cuối cùng \`i = ⌊n/2⌋ − 1\` chạy ngược về \`0\`, gọi \`ReHeapDown(i)\`. Nhanh hơn vì đa số nút nằm gần tầng lá.\n- **Ví dụ CK231 Q13** mảng \`[1, 3, 5, 4, 6, 11, 10, 8, 7, 13, 15]\` ($n=11 \\implies i=4$):\n  1. Bước 1 (\`i=4\`, \`6\`): đổi với con lớn nhất \`15\`.\n  2. Bước 2 (\`i=3\`, \`4\`): đổi với con lớn nhất \`8\`.\n\n*(Mình đã nạp Max-Heap Floyd sang trình mô phỏng bên phải để bạn bấm xem từng bước!)*`,
        action: {
          mode: 'heap',
          title: 'CK231 Q13: BuildHeap Floyd O(n)',
          type: 'max',
          build: 'floyd',
          arr: '1,3,5,4,6,11,10,8,7,13,15',
          ops: ''
        }
      };
    } else {
      res = {
        cleanText: `**[Chế độ Demo]** Bạn đang ở chế độ trải nghiệm nhanh chưa cần API Key! Bạn có thể:\n- Dán **Gemini API Key** (miễn phí tại Google AI Studio) vào ô cấu hình phía trên để hỏi mọi bài tập CO2003, chấm code C++ và luyện đề tương tác.\n- Hoặc thử bấm nút **"🎯 Ra câu hỏi kiểm tra AVL"** / hỏi về **"Quadratic Probing"**, **"MST Kruskal"**, **"BuildHeap Floyd"** để xem Gia sư AI tự động điều khiển cửa sổ mô phỏng DSA bên phải!`,
        action: {
          mode: 'avl',
          title: 'Ví dụ Cây AVL: Chèn 2, 1, 4, 5, 9, 3, 6, 7 (CK201 Q13)',
          ops: '2, 1, 4, 5, 9, 3, 6, 7'
        }
      };
    }
    res.studyLinks = inferStudyLinks(userMessage, res.cleanText, simContext);
    return res;
  }

  async function listAvailableModels(apiKey) {
    const allRaw = [];
    let pageToken = '';
    for (let page = 0; page < 5; page++) {
      const q = new URLSearchParams({ key: apiKey, pageSize: '100' });
      if (pageToken) q.set('pageToken', pageToken);
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models?${q.toString()}`;
      const resp = await fetch(endpoint);
      if (!resp.ok) {
        let errMsg = `HTTP ${resp.status}`;
        try { const j = await resp.json(); errMsg = j.error?.message || errMsg; } catch {}
        throw new Error(errMsg);
      }
      const data = await resp.json();
      if (Array.isArray(data.models)) allRaw.push(...data.models);
      if (!data.nextPageToken) break;
      pageToken = data.nextPageToken;
    }

    const EXCLUDE_RE = /(embedding|tts|image|imagen|veo|aqa|robotics|audio|realtime|live|transcribe)/i;
    const seen = new Set();
    const models = allRaw
      .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map(m => ({
        id: (m.name || '').replace(/^models\//, '').trim(),
        displayName: m.displayName || m.name
      }))
      .filter(m => m.id && m.id.includes('gemini') && !EXCLUDE_RE.test(m.id) && !seen.has(m.id) && seen.add(m.id))
      .sort((a, b) => {
        const ver = (id) => {
          const mt = id.match(/gemini-(\d+(?:\.\d+)?)/i);
          return mt ? parseFloat(mt[1]) : 0;
        };
        const dv = ver(b.id) - ver(a.id);
        if (dv !== 0) return dv;
        return a.id.localeCompare(b.id);
      });

    if (models.length) saveModelList(models);
    return models;
  }

  function loadChatHistory(channel) {
    try {
      const raw = localStorage.getItem(STORAGE_CHAT_PREFIX + channel);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  function saveChatHistory(channel, messages) {
    try {
      const trimmed = Array.isArray(messages) ? messages.slice(-MAX_SAVED_MSGS) : [];
      localStorage.setItem(STORAGE_CHAT_PREFIX + channel, JSON.stringify(trimmed));
    } catch {}
  }
  function clearChatHistory(channel) {
    try { localStorage.removeItem(STORAGE_CHAT_PREFIX + channel); } catch {}
  }

  /* ==================== SHORT-ANSWER AUTO-GRADER (OFFLINE + GEMINI) ==================== */
  function _normShort(s) {
    return String(s ?? '')
      .trim()
      .toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/→|->/g, '->')
      .replace(/\s+/g, ' ');
  }

  function _extractNums(s) {
    const m = _normShort(s).match(/-?\d+(?:\.\d+)?/g);
    return m ? m.map(Number) : [];
  }

  function gradeShortAnswerLocally(userInput, refAnswer) {
    const rawUser = String(userInput ?? '').trim();
    const rawRef = String(refAnswer ?? '').trim();
    if (!rawUser) {
      return {
        verdict: 'empty',
        mode: 'offline',
        score: '0/10',
        feedback: 'Hãy nhập đáp án của bạn vào ô trên trước khi chấm!'
      };
    }

    const uNorm = _normShort(rawUser);
    const uCompact = uNorm.replace(/[\s,;:|]+/g, '');
    const rNorm = _normShort(rawRef);
    const rCompact = rNorm.replace(/[\s,;:|]+/g, '');

    // Strip parenthetical explanation from reference answer: e.g. "411 (các nút lá: ...)" -> "411"
    const coreRef = _normShort(rawRef.replace(/\([^)]*\)/g, ' ')).replace(/^[:\s-]+|[:\s-]+$/g, '');
    const coreCompact = coreRef.replace(/[\s,;:|]+/g, '');

    // 1. Exact full or core match (handles Postfix "abc*+def^^-", exact sequences, pure numbers)
    if (uNorm === rNorm || uCompact === rCompact || (coreRef && (uNorm === coreRef || uCompact === coreCompact))) {
      return {
        verdict: 'correct',
        mode: 'offline',
        score: '10/10',
        feedback: `Chính xác! Đáp án \`${rawUser}\` khớp với đáp án chuẩn.`
      };
    }

    // 2. Big-O equivalence: e.g. "O(log n)" vs "O(log_k(n)) hoặc O(log n)"
    if (/\bo\s*\(/i.test(rawRef)) {
      const alts = rNorm.split(/\bhoặc\b|\bor\b|\|/i).map(x => x.replace(/[\s()_]/g, ''));
      const uBio = uNorm.replace(/[\s()_]/g, '');
      if (alts.some(a => a && uBio === a) || (/log/.test(uBio) && /log/.test(rNorm) && uBio.startsWith('o'))) {
        return {
          verdict: 'correct',
          mode: 'offline',
          score: '10/10',
          feedback: `Chính xác! Độ phức tạp \`${rawUser}\` tương đương với đáp án chuẩn.`
        };
      }
    }

    // 3. Multi-part answers separated by `|`
    if (rawRef.includes('|')) {
      const parts = rawRef.split('|').map(p => _normShort(p.replace(/\([^)]*\)/g, '')));
      const uNums = _extractNums(uNorm);
      let hitParts = 0;
      for (const p of parts) {
        const pAfterColon = p.includes(':') ? p.split(':').slice(1).join(':').trim() : p;
        const pNums = _extractNums(pAfterColon);
        const pComp = pAfterColon.replace(/[\s,;:=[\]]+/g, '');
        if ((pComp && uCompact.includes(pComp)) || (pNums.length > 0 && pNums.every(n => uNums.includes(n)))) {
          hitParts++;
        }
      }
      if (hitParts === parts.length) {
        return {
          verdict: 'correct',
          mode: 'offline',
          score: '10/10',
          feedback: `Chính xác! Bạn đã nêu đúng đủ ${parts.length}/${parts.length} ý của đáp án.`
        };
      }
      if (hitParts > 0) {
        return {
          verdict: 'partial',
          mode: 'offline',
          score: `${Math.round((hitParts / parts.length) * 10)}/10`,
          feedback: `Đúng một phần (${hitParts}/${parts.length} ý). Hãy bổ sung ý còn thiếu hoặc bấm **✨ Chấm bằng Gemini** để nhận xét chi tiết hơn!`
        };
      }
    } else {
      // 4. Single-part leading numeric / sequence match (e.g. "3 nút (...)" -> "3", "57,55,13,59" -> "57 55 13 59")
      const refLeadMatch = coreRef.match(/^(-?\d+(?:\.\d+)?)\s*(?:nút|node|khe|bước|phần tử)?$/);
      if (refLeadMatch) {
        const uNumMatch = uNorm.match(/^(-?\d+(?:\.\d+)?)\s*(?:nút|node|khe|bước|phần tử)?$/);
        if (uNumMatch && Number(uNumMatch[1]) === Number(refLeadMatch[1])) {
          return {
            verdict: 'correct',
            mode: 'offline',
            score: '10/10',
            feedback: `Chính xác! Giá trị **${uNumMatch[1]}** khớp với đáp án chuẩn.`
          };
        }
      }

      // List of numbers (e.g. "1, 7, 25" or "57,55,13,59" or "- - - 12 23 ...")
      const rSeq = coreRef.match(/^[-0-9\s,]+$/) ? _extractNums(coreRef) : [];
      const uSeq = uNorm.match(/^[-0-9\s,]+$/) ? _extractNums(uNorm) : [];
      if (rSeq.length >= 2 && uSeq.length === rSeq.length) {
        const same = rSeq.every((v, i) => v === uSeq[i]);
        if (same) {
          return {
            verdict: 'correct',
            mode: 'offline',
            score: '10/10',
            feedback: `Chính xác! Dãy số \`${uSeq.join(', ')}\` khớp hoàn toàn đáp án chuẩn.`
          };
        }
        const matched = rSeq.filter((v, i) => v === uSeq[i]).length;
        if (matched >= Math.ceil(rSeq.length / 2)) {
          return {
            verdict: 'partial',
            mode: 'offline',
            score: `${Math.round((matched / rSeq.length) * 10)}/10`,
            feedback: `Gần đúng! Khớp ${matched}/${rSeq.length} vị trí so với đáp án chuẩn. Bạn có thể xem giải thích hoặc bấm **✨ Chấm bằng Gemini** để chỉ ra chỗ lệch.`
          };
        }
      }
    }

    return {
      verdict: 'wrong',
      mode: 'offline',
      score: '0/10',
      feedback: `Chưa khớp đáp án chuẩn (bạn nhập: \`${rawUser}\`). Hãy mở **Đáp án & Lời giải chi tiết**, hoặc bấm **✨ Chấm bằng Gemini** để AI chấm linh hoạt và giải thích chỗ sai!`
    };
  }

  function parseGradeReply(rawText) {
    const text = String(rawText || '');
    const m = text.match(/\[GRADE_JSON\]([\s\S]*?)\[\/GRADE_JSON\]/i);
    if (m) {
      try {
        const obj = JSON.parse(m[1].trim());
        const v = String(obj.verdict || '').toLowerCase();
        const verdict = v === 'correct' ? 'correct' : (v === 'partial' ? 'partial' : 'wrong');
        return {
          verdict,
          score: String(obj.score || (verdict === 'correct' ? '10/10' : (verdict === 'partial' ? '5/10' : '0/10'))),
          feedback: String(obj.feedback || text.replace(m[0], '').trim() || '')
        };
      } catch (_) {}
    }
    const low = text.toLowerCase();
    let verdict = 'partial';
    if (/\b(đúng hoàn toàn|chính xác|correct)\b/.test(low) && !/\b(chưa đúng|không đúng|sai)\b/.test(low)) verdict = 'correct';
    else if (/\b(chưa đúng|không đúng|sai)\b/.test(low) && !/\b(một phần|gần đúng)\b/.test(low)) verdict = 'wrong';
    return {
      verdict,
      score: verdict === 'correct' ? '10/10' : (verdict === 'wrong' ? '0/10' : '5/10'),
      feedback: text.replace(/\[STUDY_LINKS\][\s\S]*?\[\/STUDY_LINKS\]/gi, '').replace(/\[SIM_ACTION\][\s\S]*?\[\/SIM_ACTION\]/gi, '').trim()
    };
  }

  async function gradeShortAnswerWithGemini({ apiKey, model, question, userAnswer, onStatus }) {
    const cleanAns = String(userAnswer ?? '').trim();
    if (!cleanAns) {
      return {
        verdict: 'empty',
        mode: 'offline',
        score: '0/10',
        feedback: 'Hãy nhập đáp án của bạn trước khi nhờ Gemini chấm!'
      };
    }

    if (!apiKey) {
      const local = gradeShortAnswerLocally(cleanAns, question?.shortAnswer || '');
      return {
        ...local,
        mode: 'demo',
        model: 'offline-demo',
        feedback: local.feedback + '\n*(Đang ở chế độ Demo không cần API Key — đã tự chấm offline. Dán Gemini API Key ở nút ✨ Gemini góc phải để AI chấm linh hoạt cả câu nhiều ý & giải thích lỗi sai riêng cho bạn!)*'
      };
    }

    const prompt =
      `Hãy chấm điểm câu trả lời ngắn/điền số CO2003 của sinh viên một cách chính xác, công bằng và ngắn gọn (tối đa 3 câu nhận xét).\n` +
      `- Đề bài: ${question.title} — ${question.prompt}\n` +
      `- Đáp án chuẩn: ${question.shortAnswer || '(xem giải thích)'}\n` +
      `- Giải thích chuẩn: ${question.explanation || ''}\n` +
      `- Bài làm của sinh viên: "${cleanAns}"\n\n` +
      `QUY TẮC:\n` +
      `- Chấp nhận các cách viết tương đương (dư khoảng trắng, dấu phẩy, có/không giải thích phụ, viết tắt Big-O chuẩn).\n` +
      `- Với câu nhiều ý, nếu sinh viên đúng 1 phần thì verdict="partial".\n` +
      `- KHÔNG xuất [SIM_ACTION] hay [STUDY_LINKS].\n` +
      `- CHỈ trả về ĐÚNG MỘT khối JSON sau:\n` +
      `[GRADE_JSON]{"verdict":"correct"|"partial"|"wrong","score":"X/10","feedback":"Nhận xét ngắn gọn tiếng Việt giải thích đúng/sai ở đâu"}[/GRADE_JSON]`;

    const res = await callGemini({
      apiKey,
      model,
      history: [],
      userMessage: prompt,
      simContext: '',
      onStatus
    });
    const parsed = parseGradeReply(res.rawText || res.cleanText);
    return {
      ...parsed,
      mode: 'gemini',
      model: res.usedModel || model,
      switchedFrom: res.switchedFrom || null
    };
  }

  global.GeminiTutor = {
    getSavedKey,
    saveKey,
    getSavedModel,
    saveModel,
    getModelList,
    saveModelList,
    DEFAULT_MODELS,
    loadChatHistory,
    saveChatHistory,
    clearChatHistory,
    listAvailableModels,
    formatMarkdown,
    formatSwitchNotice,
    inferStudyLinks,
    callGemini,
    getDemoResponse,
    gradeShortAnswerLocally,
    parseGradeReply,
    gradeShortAnswerWithGemini
  };
})(window);
