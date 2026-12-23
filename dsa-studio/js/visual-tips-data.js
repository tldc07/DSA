/* ==========================================================================
   DSA Visual Studio — 19 Visual Tips & Quick-Read Cheat Diagrams (All 9 Modules)
   Custom high-contrast theme-aware SVGs (using opaque --svg-node-* tokens!)
   including interactive 3-Dot Euler Tour for PreOrder / InOrder / PostOrder!
   Zero-build, 100% file:// safe IIFE exposing window.DSAVisualTips.
   ========================================================================== */
(function (global) {
  'use strict';

  /* -------------------- INTERACTIVE SVG BUILDER: EULER TOUR 3-DOT BST -------------------- */
  function buildEulerTourSVG(mode) {
    // mode: 'all' | 'nlr' | 'lnr' | 'lrn'
    const m = mode || 'all';
    const showPre = m === 'all' || m === 'nlr';
    const showIn = m === 'all' || m === 'lnr';
    const showPost = m === 'all' || m === 'lrn';

    // 7-node BST: 50(30(20,40), 70(60,80))
    const nodes = [
      { k: '50', x: 250, y: 46 },
      { k: '30', x: 140, y: 112 },
      { k: '70', x: 360, y: 112 },
      { k: '20', x: 82, y: 178 },
      { k: '40', x: 198, y: 178 },
      { k: '60', x: 302, y: 178 },
      { k: '80', x: 418, y: 178 }
    ];
    const edges = [
      [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]
    ];
    const r = 18;

    // Smooth Euler-Tour outline wrapping counter-clockwise around the tree
    const tourPath =
      'M 224 22 C 190 42, 146 66, 114 96 C 78 130, 50 154, 52 182 ' +
      'C 54 206, 98 208, 110 182 C 122 156, 132 138, 140 138 ' +
      'C 148 138, 158 156, 170 182 C 182 208, 224 208, 228 182 ' +
      'C 232 154, 198 122, 172 96 C 194 78, 226 74, 250 74 ' +
      'C 274 74, 306 78, 328 96 C 302 122, 268 154, 272 182 ' +
      'C 276 208, 318 208, 330 182 C 342 156, 352 138, 360 138 ' +
      'C 368 138, 378 156, 390 182 C 402 208, 446 206, 448 182 ' +
      'C 450 154, 422 130, 386 96 C 354 66, 310 42, 276 22';

    // Vertical projection lines for InOrder (LNR) — "Chiếu thẳng xuống trục ngang!"
    const projSvg = showIn ? `
      <line x1="56" y1="226" x2="444" y2="226" stroke="var(--svg-stroke-emerald)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.8"/>
      ${nodes.map(n => `
        <line x1="${n.x}" y1="${n.y + r + 5}" x2="${n.x}" y2="224" stroke="var(--svg-stroke-emerald)" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.65"/>
        <circle cx="${n.x}" cy="226" r="3" fill="var(--svg-stroke-emerald)"/>
        <text x="${n.x}" y="242" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">${n.k}</text>
      `).join('')}
      <text x="250" y="257" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">↓ Chiếu thẳng xuống trục ngang = InOrder (LNR) tăng dần! ↓</text>
    ` : '';

    const H = showIn ? 266 : 222;
    const edgeSvg = edges.map(([a, b]) =>
      `<line x1="${nodes[a].x}" y1="${nodes[a].y}" x2="${nodes[b].x}" y2="${nodes[b].y}" stroke="var(--svg-edge)" stroke-width="2"/>`
    ).join('');

    const nodeSvg = nodes.map(n => {
      const preDot = showPre ? `<circle cx="${n.x - r - 5}" cy="${n.y}" r="5.2" fill="#38bdf8" stroke="#082f49" stroke-width="1.2"/>` : '';
      const inDot = showIn ? `<circle cx="${n.x}" cy="${n.y + r + 5}" r="5.2" fill="#34d399" stroke="#052e16" stroke-width="1.2"/>` : '';
      const postDot = showPost ? `<circle cx="${n.x + r + 5}" cy="${n.y}" r="5.2" fill="#fbbf24" stroke="#451a03" stroke-width="1.2"/>` : '';
      return `
        <g>
          <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">${n.k}</text>
          ${preDot}${inDot}${postDot}
        </g>`;
    }).join('');

    const seqText = m === 'nlr'
      ? '🔵 PreOrder (Chấm TRÁI): 50 → 30 → 20 → 40 → 70 → 60 → 80'
      : (m === 'lnr'
        ? '🟢 InOrder (Chấm DƯỚI): 20 → 30 → 40 → 50 → 60 → 70 → 80'
        : (m === 'lrn'
          ? '🟠 PostOrder (Chấm PHẢI): 20 → 40 → 30 → 60 → 80 → 70 → 50'
          : 'Đi viền từ gốc ngược chiều kim đồng hồ: 🔵 Trái=NLR · 🟢 Dưới=LNR · 🟠 Phải=LRN'));

    return `
      <svg viewBox="0 0 500 ${H}" width="500" height="${H}" role="img" aria-label="Mẹo đọc nhanh PreOrder InOrder PostOrder bằng 3 dấu chấm">
        <defs>
          <marker id="tip-et-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-stroke-violet)"/>
          </marker>
        </defs>
        <path d="${tourPath}" fill="none" stroke="var(--svg-stroke-violet)" stroke-width="2" stroke-dasharray="5 4" opacity="0.88" marker-end="url(#tip-et-arr)"/>
        <text x="196" y="18" text-anchor="end" fill="var(--svg-label-cyan)" font-size="10" font-weight="800" font-family="var(--font-mono)">▶ Bắt đầu đi viền</text>
        ${projSvg}
        ${edgeSvg}
        ${nodeSvg}
      </svg>
      <div class="teach-tip-seq-bar mono">${seqText}</div>`;
  }

  /* ==================== ALL 19 VISUAL TIPS MAPPED TO 9 MODULES ==================== */
  const TIPS = [
    /* ======================== 1. COMPLEXITY & RECURSION ======================== */
    {
      id: 'tip-cx-loops',
      moduleId: 'complexity',
      stageIds: ['cx-1', 'cx-2'],
      badge: '⚡ Nhìn hình đoán Big-O',
      title: 'Bản đồ Hình học của 4 mẫu vòng lặp lồng nhau hay ra thi nhất',
      summary: 'Thay vì giải tổng đại số dài dòng, hãy hình dung **diện tích vùng quét** của vòng lặp trong theo vòng ngoài!',
      steps: [
        '**Hình vuông (`i=0..n, j=0..n`):** $n$ hàng × $n$ cột ⇒ **$O(n^2)$**.',
        '**Tam giác (`j <= i`):** Nửa hình vuông ($1 + 2 + \\dots + n$) ⇒ vẫn **$O(n^2)$** (nhưng nhớ hệ số $\\frac{n(n+1)}{2}$ khi đề hỏi số bước chính xác!).',
        '**Cấp số nhân co lại (`i /= 2`, `j < i`):** $n + \\frac{n}{2} + \\frac{n}{4} + \\dots < 2n$ ⇒ bẫy kinh điển, chỉ là **$O(n)$** (KHÔNG phải $O(n \\log n)$!).',
        '**Chữ nhật mảnh (`i *= 2`, `j < n`):** Cao $\\log_2 n$ hàng, mỗi hàng rộng đủ $n$ ⇒ **$O(n \\log n)$**.'
      ],
      example: 'Đề hay bẫy nhất: vòng ngoài chia đôi (`i /= 2`) nhưng vòng trong phụ thuộc `i` (`j < i`) → chỉ là **$O(n)$**, còn vòng trong cố định `j < n` mới là **$O(n \\log n)$**!',
      svg: `
        <svg viewBox="0 0 500 170" width="500" height="170" role="img" aria-label="4 mẫu hình học Big-O vòng lặp">
          <!-- 1. Square O(n^2) -->
          <rect x="14" y="24" width="104" height="92" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-rose)" stroke-width="1.8"/>
          <rect x="34" y="42" width="64" height="54" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.4"/>
          <text x="66" y="73" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">n × n</text>
          <text x="66" y="136" text-anchor="middle" fill="var(--svg-label-rose)" font-size="11" font-weight="800" font-family="var(--font-mono)">O(n²)</text>
          <text x="66" y="152" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">i:0..n, j:0..n</text>

          <!-- 2. Triangle O(n^2) -->
          <rect x="136" y="24" width="104" height="92" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <polygon points="156,96 220,96 156,42" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.4"/>
          <text x="178" y="88" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">n²/2</text>
          <text x="188" y="136" text-anchor="middle" fill="var(--svg-label-amber)" font-size="11" font-weight="800" font-family="var(--font-mono)">O(n²)</text>
          <text x="188" y="152" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">j &lt;= i (Tam giác)</text>

          <!-- 3. Halving O(n) -->
          <rect x="258" y="24" width="104" height="92" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/>
          <rect x="272" y="40" width="76" height="12" rx="2" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.2"/>
          <rect x="272" y="56" width="38" height="12" rx="2" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.2"/>
          <rect x="272" y="72" width="19" height="12" rx="2" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.2"/>
          <rect x="272" y="88" width="10" height="12" rx="2" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.2"/>
          <text x="330" y="80" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">&lt; 2n</text>
          <text x="310" y="136" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">O(n) ★ BẪY!</text>
          <text x="310" y="152" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">i/=2, j &lt; i</text>

          <!-- 4. Log*N -->
          <rect x="380" y="24" width="106" height="92" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <rect x="394" y="40" width="78" height="11" rx="2" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-cyan)" stroke-width="1.1"/>
          <rect x="394" y="56" width="78" height="11" rx="2" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-cyan)" stroke-width="1.1"/>
          <rect x="394" y="72" width="78" height="11" rx="2" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-cyan)" stroke-width="1.1"/>
          <rect x="394" y="88" width="78" height="11" rx="2" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-cyan)" stroke-width="1.1"/>
          <text x="433" y="136" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">O(n log n)</text>
          <text x="433" y="152" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">i*=2, j &lt; n</text>
        </svg>`
    },
    {
      id: 'tip-cx-stack-order',
      moduleId: 'complexity',
      stageIds: ['cx-3', 'cx-4'],
      badge: '🥞 Mẹo Truy vết Đệ quy',
      title: 'Quy tắc "Mũi tên Đi xuống vs Đi lên" — Đọc kết quả lệnh `cout` không bao giờ nhầm',
      summary: 'Khi đề thi cho 1 hàm đệ quy hỏi in ra dãy gì, chỉ cần nhìn xem lệnh `cout` nằm **TRÊN** hay **DƯỚI** dòng gọi đệ quy!',
      steps: [
        '**`cout` nằm TRÊN lời gọi đệ quy:** Chạy ngay trên **đường đi XUỐNG** → in **XUÔI** từ tham số ban đầu về Base Case.',
        '**`cout` nằm DƯỚI lời gọi đệ quy:** Bị "cất trong ngăn xếp" chờ Base Case xong mới chạy trên **đường đi LÊN** → in **NGƯỢC** từ Base Case trở ra gốc!',
        '**Mẹo không gian RAM:** Đếm **độ sâu nhánh sâu nhất** (chiều cao Stack), KHÔNG đếm tổng số nút cây gọi (`fibo(n)` có $O(2^n)$ lời gọi nhưng RAM chỉ $O(n)$!).'
      ],
      example: '`func(6)`: nếu `cout << n%2;` đặt **sau** `func(n/2)` → đi xuống cất `0, 1, 1`, quay lên in ngược thành **`110`** (chính xác nhị phân của 6!).',
      svg: `
        <svg viewBox="0 0 500 178" width="500" height="178" role="img" aria-label="Đi xuống in xuôi vs Quay lên in ngược">
          <defs>
            <marker id="tip-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-cyan)"/></marker>
            <marker id="tip-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
          </defs>
          <!-- Stack frames -->
          <rect x="175" y="14" width="150" height="30" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <text x="250" y="33" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">func(6)  [dư 0]</text>
          <rect x="175" y="56" width="150" height="30" rx="6" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.8"/>
          <text x="250" y="75" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">func(3)  [dư 1]</text>
          <rect x="175" y="98" width="150" height="30" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <text x="250" y="117" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">func(1)  [dư 1]</text>
          <rect x="190" y="140" width="120" height="26" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <text x="250" y="157" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">func(0) → RETURN</text>

          <!-- Down arrow (Pre-order) -->
          <line x1="142" y1="22" x2="142" y2="148" stroke="var(--svg-stroke-cyan)" stroke-width="2.5" marker-end="url(#tip-dn)"/>
          <text x="72" y="54" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">cout TRÊN</text>
          <text x="72" y="70" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10" font-family="var(--font-mono)">In lúc ĐI XUỐNG</text>
          <text x="72" y="90" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="12" font-weight="800" font-family="var(--font-mono)">→ 0 1 1</text>

          <!-- Up arrow (Post-order) -->
          <line x1="358" y1="150" x2="358" y2="24" stroke="var(--svg-stroke-emerald)" stroke-width="2.5" marker-end="url(#tip-up)"/>
          <text x="430" y="54" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">cout DƯỚI</text>
          <text x="430" y="70" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10" font-family="var(--font-mono)">In lúc QUAY LÊN</text>
          <text x="430" y="90" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="12" font-weight="800" font-family="var(--font-mono)">→ 1 1 0 ✓</text>
        </svg>`
    },

    /* ======================== 2. LINEAR STRUCTURES ======================== */
    {
      id: 'tip-lin-pointer',
      moduleId: 'linear',
      stageIds: ['lin-1', 'lin-2'],
      badge: '✂️ Bất biến Con trỏ',
      title: 'Quy tắc vàng Chèn Linked List: "Nối nút MỚI trước, bẻ dây CŨ sau!"',
      summary: '90% lỗi mất đuôi danh sách (hoặc vòng lặp vô hạn) khi code Linked List đến từ việc gán `prev->next = newNode` quá sớm!',
      steps: [
        '**Bước ① (An toàn):** Gán con trỏ của **nút mới `p`** bám vào phần đuôi trước: **`p->next = prev->next;`**. Lúc này cả `prev` lẫn `p` cùng giữ phần đuôi — không thể mất!',
        '**Bước ② (Bẻ dây):** Bây giờ mới bẻ liên kết cũ: **`prev->next = p;`**. Hoàn tất chèn trong **$O(1)$**!',
        '**Mẹo Doubly Linked List:** Cũng y hệt — gán 2 tay của nút mới `p` (`p->next`, `p->prev`) **TRƯỚC**, rồi mới cập nhật 2 nút hàng xóm!'
      ],
      example: 'Nếu viết ngược `prev->next = p; p->next = prev->next;` ⇒ `p->next` tự trỏ vào **chính nó `p`** (tạo vòng lặp vô hạn làm treo chương trình!).',
      svg: `
        <svg viewBox="0 0 500 170" width="500" height="170" role="img" aria-label="Quy tắc nối mới trước cắt cũ Linked List">
          <defs>
            <marker id="tip-p1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
            <marker id="tip-p2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-amber)"/></marker>
            <marker id="tip-px" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-rose)"/></marker>
          </defs>
          <!-- Nodes -->
          <rect x="40" y="34" width="90" height="36" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="85" y="56" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">prev (10)</text>
          <rect x="355" y="34" width="105" height="36" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="407" y="56" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">next (30)</text>
          <rect x="198" y="108" width="96" height="36" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.4"/>
          <text x="246" y="130" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">p (20)</text>

          <!-- Old broken link -->
          <line x1="130" y1="52" x2="350" y2="52" stroke="var(--svg-stroke-rose)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#tip-px)"/>
          <text x="244" y="44" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">✗ Cắt sau ở Bước ②</text>

          <!-- Step 1: p->next = prev->next -->
          <path d="M 294 124 Q 350 120 385 74" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.5" marker-end="url(#tip-p1)"/>
          <text x="396" y="114" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">① p-&gt;next = prev-&gt;next</text>

          <!-- Step 2: prev->next = p -->
          <path d="M 96 70 Q 112 122 192 126" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.5" marker-end="url(#tip-p2)"/>
          <text x="98" y="136" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">② prev-&gt;next = p</text>
        </svg>`
    },
    {
      id: 'tip-lin-postfix',
      moduleId: 'linear',
      stageIds: ['lin-3', 'lin-4'],
      badge: '⚡ Bẫy thi CK221',
      title: 'Mẹo đổi Infix → Postfix bằng "Đóng ngoặc theo tháp ưu tiên" & Bẫy mũ `^`',
      summary: 'Khi làm trắc nghiệm cần đáp án trong 10 giây, dùng kỹ thuật **đóng ngoặc rồi đá toán tử ra sau dấu `)`** nhanh gấp 3 lần lập bảng Stack!',
      steps: [
        '**Bậc 1 (Cao nhất — Liên kết PHẢI):** Lũy thừa `^` gom từ **PHẢI sang TRÁI**! VD: `d ^ e ^ f` = `d ^ (e ^ f)` (KHÔNG phải `(d ^ e) ^ f`!).',
        '**Bậc 2 → Bậc 3 (Liên kết TRÁI):** `* /` rồi `+ -` gom từ **TRÁI sang PHẢI**.',
        '**Chuyển nhanh:** Đẩy mỗi dấu phép toán ra ngay **sau ngoặc đóng `)`** của cặp nó rồi xóa hết ngoặc → ra thẳng Postfix (đẩy ra **trước `(`** → ra thẳng Prefix)!'
      ],
      example: '`a + b * c - d ^ e ^ f` → `((a + (b * c)) - (d ^ (e ^ f)))` → đá toán tử ra sau `)` ⇒ **`a b c * + d e f ^ ^ -`**!',
      svg: `
        <svg viewBox="0 0 500 162" width="500" height="162" role="img" aria-label="Tháp ưu tiên và bẫy dấu mũ liên kết phải">
          <!-- Pyramid / Ladder Left -->
          <rect x="16" y="18" width="180" height="34" rx="7" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/>
          <text x="106" y="39" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">1. ^  (PHẢI → TRÁI ★)</text>
          <rect x="16" y="62" width="180" height="34" rx="7" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <text x="106" y="83" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">2. * / % (Trái → Phải)</text>
          <rect x="16" y="106" width="180" height="34" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="106" y="127" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">3. + -   (Trái → Phải)</text>

          <!-- Right Example Box -->
          <rect x="216" y="18" width="268" height="122" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <text x="350" y="40" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">d ^ e ^ f  ⇒  d ^ (e ^ f)</text>
          <text x="350" y="65" text-anchor="middle" fill="var(--svg-label-amber)" font-size="11" font-weight="700" font-family="var(--font-mono)">Đẩy ^ ra sau ')' từng lớp:</text>
          <text x="350" y="88" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">(d  (e f ^)  ^)</text>
          <rect x="250" y="102" width="200" height="26" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.5"/>
          <text x="350" y="119" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">✓ Postfix: d e f ^ ^</text>
        </svg>`
    },

    /* ======================== 3. SORTING ======================== */
    {
      id: 'tip-srt-signature',
      moduleId: 'sorting',
      stageIds: ['srt-1', 'srt-2', 'srt-3'],
      badge: '🔎 Nhận diện sau 1 Pass',
      title: 'Dấu vân tay của 4 thuật toán Sắp xếp kinh điển chỉ sau Pass 1',
      summary: 'Đề thi HCMUT rất hay cho mảng trước & sau 1–2 lượt rồi hỏi *"Đây là thuật toán nào?"*. Nhìn đúng 1 dấu hiệu đặc trưng là khoanh ngay!',
      steps: [
        '**Selection Sort:** Phần tử **NHỎ NHẤT toàn mảng** bị bốc về đầu (`a[0]`), các phần tử khác giữ nguyên trật tự (chỉ 1 lần swap!).',
        '**Bubble Sort:** Phần tử **LỚN NHẤT toàn mảng** trôi hẳn về cuối (`a[n-1]`) nhờ đổi chỗ liên tiếp các cặp kề.',
        '**Insertion Sort:** Đoạn đầu `a[0..k]` đã xếp tăng dần, còn **toàn bộ phần đuôi `a[k+1..n-1]` giữ nguyên y hệt mảng gốc!**',
        '**Shell Sort (`gap = k`):** Các nhóm cách nhau `k` ô (`a[0], a[k], a[2k]...`) đã tự tăng dần riêng lẻ!'
      ],
      example: 'Mảng gốc `[29, 10, 14, 37, 13]` sau Pass 1: `[10, 29, 14, 37, 13]` → phần đuôi `14, 37, 13` y nguyên nên là **Insertion / Selection** (chú ý ở Pass 2: Insertion thành `[10, 14, 29, 37, 13]`, còn Selection chốt `13` lên vị trí 1!).',
      svg: `
        <svg viewBox="0 0 500 182" width="500" height="182" role="img" aria-label="Dấu vân tay 4 thuật toán Sorting">
          <text x="16" y="20" fill="var(--svg-label-muted)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">Gốc: [ 29, 10, 14, 37, 13 ] — Dấu hiệu nhận diện nhanh:</text>

          <!-- Selection -->
          <text x="16" y="52" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">Selection (P2):</text>
          <rect x="132" y="34" width="38" height="26" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="151" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">10</text>
          <rect x="176" y="34" width="38" height="26" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="195" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">13</text>
          <rect x="220" y="34" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="239" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">14</text>
          <rect x="264" y="34" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="283" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">37</text>
          <rect x="308" y="34" width="38" height="26" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/><text x="327" y="51" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">29</text>
          <text x="356" y="51" fill="var(--svg-label-emerald)" font-size="10" font-weight="700" font-family="var(--font-mono)">← Min toàn mảng lên đầu</text>

          <!-- Insertion -->
          <text x="16" y="92" fill="var(--svg-label-amber)" font-size="11" font-weight="800" font-family="var(--font-mono)">Insertion (P2):</text>
          <rect x="132" y="74" width="38" height="26" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/><text x="151" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">10</text>
          <rect x="176" y="74" width="38" height="26" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/><text x="195" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">14</text>
          <rect x="220" y="74" width="38" height="26" rx="5" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/><text x="239" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">29</text>
          <rect x="264" y="74" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="283" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">37</text>
          <rect x="308" y="74" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="327" y="91" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">13</text>
          <text x="356" y="91" fill="var(--svg-label-amber)" font-size="10" font-weight="700" font-family="var(--font-mono)">← Đuôi 37,13 y nguyên!</text>

          <!-- Bubble -->
          <text x="16" y="132" fill="var(--svg-label-rose)" font-size="11" font-weight="800" font-family="var(--font-mono)">Bubble (P1):</text>
          <rect x="132" y="114" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="151" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">10</text>
          <rect x="176" y="114" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="195" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">14</text>
          <rect x="220" y="114" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="239" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">29</text>
          <rect x="264" y="114" width="38" height="26" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.4"/><text x="283" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">13</text>
          <rect x="308" y="114" width="38" height="26" rx="5" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/><text x="327" y="131" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">37</text>
          <text x="356" y="131" fill="var(--svg-label-rose)" font-size="10" font-weight="700" font-family="var(--font-mono)">← Max nổi bọt về cuối</text>

          <text x="16" y="166" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">★ Ổn định (Stable): Insertion, Bubble, Merge  |  Không ổn định: Selection, Shell, Quick, Heap</text>
        </svg>`
    },
    {
      id: 'tip-srt-pivot',
      moduleId: 'sorting',
      stageIds: ['srt-4', 'srt-5'],
      badge: '🎯 Mẹo Đề thi CK182 E1',
      title: 'Tìm phần tử có thể là Pivot của QuickSort chỉ trong 5 giây',
      summary: 'Cho 1 mảng đã qua 1 bước phân hoạch QuickSort, phần tử `a[i]` có thể là Pivot khi và chỉ khi **mọi số bên trái $\\le a[i]$ VÀ mọi số bên phải $\\ge a[i]$**!',
      steps: [
        '**Quét Trái → Phải:** Tìm các phần tử là **Max mới (lớn hơn hoặc bằng tất cả số đứng trước nó)**.',
        '**Quét Phải → Trái:** Tìm các phần tử là **Min mới (nhỏ hơn hoặc bằng tất cả số đứng sau nó)**.',
        '**Giao hai tập:** Phần tử nào **đạt cả 2 điều kiện** chính là ứng cử viên Pivot hợp lệ!'
      ],
      example: 'Trong `[3, 1, 5, 4, 7, 9, 8]`, số **`7`** có `maxTrái = 5 ≤ 7` VÀ `minPhải = 8 ≥ 7` ⇒ **`7` là Pivot duy nhất!** (`5` bị loại vì bên phải có `4 < 5`!).',
      svg: `
        <svg viewBox="0 0 500 142" width="500" height="142" role="img" aria-label="Tìm ứng cử viên Pivot QuickSort">
          <rect x="26" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="52" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">3</text>
          <rect x="86" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="112" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">1</text>
          <rect x="146" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="172" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">5</text>
          <rect x="206" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="232" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">4</text>
          <rect x="266" y="38" width="56" height="42" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.6"/><text x="294" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="14" font-weight="800" font-family="var(--font-mono)">7 ✓</text>
          <rect x="330" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="356" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">9</text>
          <rect x="390" y="42" width="52" height="34" rx="6" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5"/><text x="416" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">8</text>

          <line x1="26" y1="24" x2="258" y2="24" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <text x="142" y="17" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Tất cả ≤ 7 (maxTrái = 5)</text>
          <line x1="330" y1="24" x2="442" y2="24" stroke="var(--svg-stroke-amber)" stroke-width="2"/>
          <text x="386" y="17" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Tất cả ≥ 7 (minPhải = 8)</text>
          <text x="250" y="112" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">Pivot hợp lệ ⇔ max(trái) ≤ a[i] ≤ min(phải)</text>
          <text x="250" y="130" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10" font-family="var(--font-mono)">(Chú ý: 5 không phải Pivot vì có 4 &lt; 5 nằm bên phải!)</text>
        </svg>`
    },

    /* ======================== 4. SEARCHING & HASHING ======================== */
    {
      id: 'tip-hsh-tombstone',
      moduleId: 'hashing',
      stageIds: ['hsh-3', 'hsh-4'],
      badge: '🪦 Bẫy Xóa Bảng Băm',
      title: 'Quy tắc "3 trạng thái ô nhớ" (EMPTY / OCCUPIED / DEL) trong Open Addressing',
      summary: 'Mẹo nhớ cực ngắn: **Tìm kiếm nhảy QUA bia mộ `DEL`**, chỉ dừng ở `EMPTY`; còn **Chèn mới tái dùng `DEL` đầu tiên** (sau khi chắc khóa chưa tồn tại)!',
      steps: [
        '**Xóa khóa `k`:** Đánh dấu ô đó thành **`DEL` (Tombstone)**, TUYỆT ĐỐI không gán `EMPTY` (nếu gán `EMPTY` sẽ làm đứt chuỗi dò của các khóa từng đụng độ phía sau!).',
        '**Tìm kiếm (`search`):** Gặp `DEL` → **đi tiếp!** Chỉ kết luận *"Không thấy"* khi gặp ô **`EMPTY`** thật sự.',
        '**Chèn mới (`insert`):** Ghi nhớ ô `DEL` đầu tiên, nhưng vẫn dò tới `EMPTY` để tránh chèn trùng khóa đã có ở sau!'
      ],
      example: 'Chèn `10, 21, 32` vào bảng `M = 11` (cùng dư 10 → khe `10, 0, 1`). Khi xóa `21` ở khe `0` → ghi `DEL`. Tìm `32`: khe `10` (10) → nhảy qua khe `0` (`DEL`) → thấy `32` ở khe `1`!',
      svg: `
        <svg viewBox="0 0 500 150" width="500" height="150" role="img" aria-label="Quy tắc bia mộ Tombstone DEL trong bảng băm">
          <defs>
            <marker id="tip-hs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
          </defs>
          <!-- Slots -->
          <rect x="28" y="64" width="84" height="44" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/>
          <text x="70" y="81" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">[10] OCC</text>
          <text x="70" y="99" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">10</text>

          <rect x="134" y="64" width="84" height="44" rx="7" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="2.2"/>
          <text x="176" y="81" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">[0] 🪦 DEL</text>
          <text x="176" y="99" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">(đã xóa 21)</text>

          <rect x="240" y="64" width="84" height="44" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.4"/>
          <text x="282" y="81" text-anchor="middle" fill="var(--svg-node-visited-text)" font-size="9.5" font-weight="700" font-family="var(--font-mono)">[1] FOUND ✓</text>
          <text x="282" y="99" text-anchor="middle" fill="var(--svg-node-text)" font-size="13" font-weight="800" font-family="var(--font-mono)">32</text>

          <rect x="346" y="64" width="120" height="44" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="406" y="81" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">[2] EMPTY</text>
          <text x="406" y="99" text-anchor="middle" fill="var(--svg-label-rose)" font-size="11" font-weight="800" font-family="var(--font-mono)">🛑 Dừng Search</text>

          <!-- Hop arc -->
          <path d="M 70 60 Q 176 14 278 58" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#tip-hs)"/>
          <text x="176" y="24" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">Tìm 32: nhảy XUYÊN QUA [0] DEL → thấy ở [1]!</text>
          <text x="250" y="134" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">Chèn mới: Tái dùng ô [0] DEL (nhưng vẫn kiểm tra trùng tới [2] EMPTY!)</text>
        </svg>`
    },
    {
      id: 'tip-hsh-clustering',
      moduleId: 'hashing',
      stageIds: ['hsh-4', 'hsh-5'],
      badge: '⚡ 1 Nhìn Phân biệt 3 Kiểu Dò',
      title: 'Phân biệt Primary Clustering (GCCC) vs Secondary Clustering (GCTC) vs Double Hashing',
      summary: 'Mẹo nhớ bản chất chỉ trong 1 câu: **Bước nhảy có phụ thuộc vào khóa `k` hay không?**',
      steps: [
        '**Linear Probing (`+1, +2, +3`):** Bước nhảy cố định `+1` → các ô đã chiếm dính liền thành tảng băng (**Primary Clustering**).',
        '**Quadratic Probing (`+i²`):** Bước nhảy giãn ra → hết GCCC, nhưng 2 khóa khác nhau có **cùng `h(k)`** vẫn nhảy **y hệt một đường** (**Secondary Clustering**).',
        '**Double Hashing (`+ i·h₂(k)`):** Bước nhảy phụ thuộc vào **chính khóa `k`** → cùng `h₁(k)` vẫn rẽ 2 sải chân khác nhau (**triệt tiêu cả GCCC & GCTC**! Nhớ: $h_2(k) \\neq 0$ và $\\gcd(h_2(k), M) = 1$).'
      ],
      example: 'Đề CK211 Q10 (`M=19, h₂=1+k%17`): `19` và `38` cùng có `h₁=0`, nhưng `h₂(19)=3` (nhảy `0→3`) còn `h₂(38)=5` (nhảy `0→5`) — không hề bám đuôi nhau!',
      svg: `
        <svg viewBox="0 0 500 156" width="500" height="156" role="img" aria-label="So sánh bước nhảy Linear Quadratic Double Hashing">
          <!-- Row 1 Linear -->
          <text x="14" y="34" fill="var(--svg-label-rose)" font-size="11" font-weight="800" font-family="var(--font-mono)">Linear (+i):</text>
          <rect x="135" y="18" width="32" height="24" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="151" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">2</text>
          <rect x="171" y="18" width="32" height="24" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="187" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">3</text>
          <rect x="207" y="18" width="32" height="24" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="223" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">4</text>
          <rect x="243" y="18" width="32" height="24" rx="4" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="259" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">5</text>
          <text x="290" y="34" fill="var(--svg-label-rose)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">← Dính cục (GCCC + GCTC)</text>

          <!-- Row 2 Quadratic -->
          <text x="14" y="84" fill="var(--svg-label-amber)" font-size="11" font-weight="800" font-family="var(--font-mono)">Quad (+i²):</text>
          <rect x="135" y="68" width="32" height="24" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="151" y="84" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">2</text>
          <rect x="171" y="68" width="32" height="24" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="187" y="84" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">+1</text>
          <rect x="223" y="68" width="32" height="24" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="239" y="84" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">+4</text>
          <rect x="285" y="68" width="32" height="24" rx="4" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/><text x="301" y="84" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">+9</text>
          <text x="328" y="84" fill="var(--svg-label-amber)" font-size="10.5" font-weight="700" font-family="var(--font-mono)">← Giãn ra (còn GCTC)</text>

          <!-- Row 3 Double -->
          <text x="14" y="134" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">Double:</text>
          <rect x="135" y="118" width="32" height="24" rx="4" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="151" y="134" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">h₁</text>
          <path d="M 167 125 Q 196 105 224 125" fill="none" stroke="var(--svg-stroke-cyan)" stroke-width="2"/>
          <rect x="224" y="118" width="46" height="24" rx="4" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="247" y="134" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">+h₂(k₁)</text>
          <path d="M 167 136 Q 238 156 294 136" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <rect x="294" y="118" width="46" height="24" rx="4" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="317" y="134" text-anchor="middle" fill="var(--svg-node-text)" font-size="10" font-weight="800" font-family="var(--font-mono)">+h₂(k₂)</text>
          <text x="350" y="134" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">← Tách nhánh ✓</text>
        </svg>`
    },

    /* ======================== 5. BINARY TREE & BST (STAR MODULE!) ======================== */
    {
      id: 'tip-bst-euler-tour',
      moduleId: 'bst',
      stageIds: ['bst-1', 'bst-2'],
      badge: '⭐ Đọc nhanh trong 5 giây!',
      title: 'Phương pháp "Đường viền 3 Dấu chấm" — Đọc tức thì PreOrder, InOrder & PostOrder',
      summary: 'Không cần chạy đệ quy trong đầu! Chỉ cần vẽ **1 đường viền bao quanh cây** bắt đầu từ gốc đi ngược chiều kim đồng hồ và chấm **3 vị trí Trái – Dưới – Phải** quanh mỗi nút:',
      steps: [
        '🔵 **PreOrder (N-L-R) = Chấm bên TRÁI:** Đi viền gặp **chấm xanh dương bên trái** nút nào thì đọc ngay nút đó!',
        '🟢 **InOrder (L-N-R) = Chấm phía DƯỚI (hoặc chiếu thẳng xuống trục ngang!):** Đọc khi đường viền lướt qua **đáy nút** — hoặc nhanh hơn nữa: **thả rơi tất cả các nút thẳng đứng xuống mặt đất**, đọc từ trái sang phải là ra ngay InOrder!',
        '🟠 **PostOrder (L-R-N) = Chấm bên PHẢI:** Đọc khi đường viền đi lên lướt qua **mép phải** của mỗi nút!'
      ],
      example: 'Bấm 4 nút tương tác ngay trên hình bên trái (`🔵 PreOrder`, `🟢 InOrder + Đường chiếu`, `🟠 PostOrder`, `✨ Cả 3`) để tự tập nhìn và đối chiếu tức thì!',
      interactiveModes: [
        { id: 'all', label: '✨ Cả 3 chấm' },
        { id: 'nlr', label: '🔵 PreOrder (Trái)' },
        { id: 'lnr', label: '🟢 InOrder (Dưới + Chiếu)' },
        { id: 'lrn', label: '🟠 PostOrder (Phải)' }
      ],
      renderInteractiveSVG: buildEulerTourSVG
    },
    {
      id: 'tip-bst-reconstruct',
      moduleId: 'bst',
      stageIds: ['bst-3'],
      badge: '🧩 Chiếc kéo InOrder',
      title: 'Mẹo dựng lại cây từ Pre+In / In+Post trong 15 giây: "Đầu/Cuối chỉ Gốc, InOrder chẻ đôi"',
      summary: 'Luôn nhớ vai trò phân công cố định của 2 dãy để không bao giờ nhầm lúc dựng cây trên giấy thi:',
      steps: [
        '**Tìm GỐC:** Nếu có **PreOrder**, gốc là phần tử **ĐẦU TIÊN**. Nếu có **PostOrder**, gốc là phần tử **CUỐI CÙNG**.',
        '**Dùng InOrder làm chiếc kéo:** Khoanh tròn gốc đó trên dãy **InOrder** → toàn bộ nhóm bên trái là **cây con TRÁI**, bên phải là **cây con PHẢI**.',
        '**Đặc quyền BST (chỉ cho 1 dãy):** Sắp xếp tăng dần dãy đề bài để **tự tạo ra InOrder** rồi cắt y hệt như trên!'
      ],
      example: 'Cho `Pre = [A, B, C, D, E]` và `In = [B, C, A, D, E]`: Gốc là **`A`** (đầu Pre) → cắt `In` tại `A` được Trái `[B, C]` (gốc con trái là `B`), Phải `[D, E]` (gốc con phải là `D`)!',
      svg: `
        <svg viewBox="0 0 500 156" width="500" height="156" role="img" aria-label="Mẹo chiếc kéo InOrder khôi phục cây">
          <defs>
            <marker id="tip-rc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-amber)"/></marker>
          </defs>
          <!-- PreOrder bar -->
          <text x="16" y="34" fill="var(--svg-label-cyan)" font-size="11" font-weight="800" font-family="var(--font-mono)">PreOrder:</text>
          <rect x="96" y="16" width="36" height="28" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.4"/><text x="114" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">A</text>
          <rect x="138" y="16" width="76" height="28" rx="6" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.5"/><text x="176" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">B  C</text>
          <rect x="220" y="16" width="76" height="28" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.5"/><text x="258" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">D  E</text>
          <text x="310" y="34" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">← ĐẦU Pre là GỐC!</text>

          <!-- InOrder bar -->
          <text x="16" y="106" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">InOrder:</text>
          <rect x="96" y="88" width="76" height="28" rx="6" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.8"/><text x="134" y="106" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">B  C</text>
          <rect x="180" y="88" width="36" height="28" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.4"/><text x="198" y="106" text-anchor="middle" fill="var(--svg-node-text)" font-size="12.5" font-weight="800" font-family="var(--font-mono)">A</text>
          <rect x="224" y="88" width="76" height="28" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/><text x="262" y="106" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">D  E</text>

          <!-- Arrow from A in Pre to A in In -->
          <path d="M 114 46 Q 114 66 190 86" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.2" marker-end="url(#tip-rc)"/>
          <text x="134" y="138" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">✂ Nhánh TRÁI (2 nút)</text>
          <text x="262" y="138" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">✂ Nhánh PHẢI (2 nút)</text>

          <!-- Resulting mini tree -->
          <line x1="416" y1="74" x2="380" y2="114" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="416" y1="74" x2="452" y2="114" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="416" cy="74" r="16" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="416" y="78" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">A</text>
          <rect x="358" y="106" width="44" height="24" rx="5" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.6"/><text x="380" y="122" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">B,C</text>
          <rect x="430" y="106" width="44" height="24" rx="5" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="452" y="122" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">D,E</text>
        </svg>`
    },
    {
      id: 'tip-bst-delete-pred',
      moduleId: 'bst',
      stageIds: ['bst-5'],
      badge: '✂️ Chuẩn HCMUT CO2003',
      title: 'Mẹo Xóa nút 2 con trên BST/AVL: Quy tắc chữ L ngược "1 Trái → Hết Phải"',
      summary: 'Môn CO2003 (HCMUT) quy ước ưu tiên dùng **In-Order Predecessor (lớn nhất cây con trái)** khi xóa nút đủ 2 con:',
      steps: [
        '**Bước ①:** Từ nút cần xóa (VD `50`), bước **đúng 1 nhịp sang TRÁI** (`30`).',
        '**Bước ②:** Rẽ ngoặt đi **THẲNG HẾT SANG PHẢI** cho đến khi không còn con phải (`40 → 45`).',
        '**Bước ③:** Chép `45` thay lên `50`, rồi xóa nút `45` cũ (chắc chắn chỉ có 0 hoặc 1 con trái nên xóa cực dễ!).'
      ],
      example: 'Đường đi hình **chữ L gãy** (`50 → 30 → 40 → 45`) giúp tìm ngay `45` trong 2 giây — không bao giờ nhầm sang nút nhỏ nhất cây con phải (trừ khi đề ghi rõ *Successor*)!',
      svg: `
        <svg viewBox="0 0 500 176" width="500" height="176" role="img" aria-label="Quy tắc 1 Trái Hết Phải xóa nút 2 con BST">
          <defs>
            <marker id="tip-dl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-amber)"/></marker>
            <marker id="tip-du" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
          </defs>
          <line x1="230" y1="36" x2="140" y2="86" stroke="var(--svg-stroke-amber)" stroke-width="2.6"/>
          <line x1="230" y1="36" x2="320" y2="86" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="140" y1="86" x2="88" y2="142" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="140" y1="86" x2="195" y2="142" stroke="var(--svg-stroke-amber)" stroke-width="2.6"/>
          <line x1="195" y1="142" x2="255" y2="142" stroke="var(--svg-stroke-amber)" stroke-width="2.6" stroke-dasharray="4 3"/>

          <!-- Nodes -->
          <circle cx="230" cy="36" r="19" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2.6"/><text x="230" y="40" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">50 ✗</text>
          <circle cx="140" cy="86" r="17" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="140" y="90" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">30</text>
          <circle cx="320" cy="86" r="17" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="320" y="90" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">70</text>
          <circle cx="88" cy="142" r="16" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="88" y="146" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">20</text>
          <circle cx="195" cy="142" r="16" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="195" y="146" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">40</text>
          <circle cx="266" cy="142" r="18" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.6"/><text x="266" y="146" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">45 ★</text>

          <!-- Promotion arc -->
          <path d="M 276 122 Q 290 66 254 42" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" stroke-dasharray="4 3" marker-end="url(#tip-du)"/>
          <text x="148" y="54" text-anchor="end" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">① 1 bước TRÁI</text>
          <text x="134" y="119" text-anchor="end" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">② Hết PHẢI →</text>
          <text x="404" y="52" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">③ Bốc 45 thay lên 50!</text>
          <text x="404" y="68" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">(45 là Max-Left Predecessor)</text>
        </svg>`
    },

    /* ======================== 6. AVL & SPLAY ======================== */
    {
      id: 'tip-avl-4shapes',
      moduleId: 'avl-splay',
      stageIds: ['avl-1', 'avl-2', 'avl-3', 'avl-4'],
      badge: '🧭 Nhớ 4 phép xoay trong 3 giây',
      title: 'Mẹo "Số Trung Vị Lên Đỉnh" — Xoay LL, RR, LR, RL không bao giờ vẽ sai kết quả!',
      summary: 'Đừng cố thuộc lòng 8 dòng con trỏ khi làm bài trắc nghiệm! Cả 4 phép xoay AVL đều tuân theo **ĐÚNG 1 QUY LUẬT HÌNH HỌC DUY NHẤT**:',
      steps: [
        '**Xác định bộ 3 nút gây lệch:** Nút mất cân bằng `z` (`|BF|=2`), con `y` phía nặng hơn, và cháu `x` phía nặng hơn.',
        '**Phân loại theo hình dáng:** Thẳng nghiêng **`/` (LL)** hoặc **`\\` (RR)** → xoay **ĐƠN** (1 lần). Gấp khúc **`<` (LR)** hoặc **`>` (RL)** → xoay **KÉP** (2 lần).',
        '**Siêu mẹo ghi ngay đáp án:** Xếp 3 giá trị `(x, y, z)` theo thứ tự tăng dần **`a < b < c`** → sau khi xoay, **SỐ Ở GIỮA `b` LUÔN LÊN LÀM GỐC**, `a` làm con trái, `c` làm con phải, và 4 cây con `T1, T2, T3, T4` gắn theo đúng thứ tự từ trái sang phải!'
      ],
      example: 'Chèn `30, 10, 20` (gấp khúc `<` LR): 3 số là `10 < 20 < 30` → sau xoay kép LR, số giữa **`20` lên đỉnh**, `10` bên trái, `30` bên phải! Xong trong 2 giây!',
      svg: `
        <svg viewBox="0 0 500 176" width="500" height="176" role="img" aria-label="4 hình dáng phép xoay AVL và kết quả số trung vị lên đỉnh">
          <!-- LL -->
          <rect x="8" y="10" width="84" height="106" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.5"/>
          <line x1="68" y1="30" x2="48" y2="58" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="48" y1="58" x2="28" y2="86" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="68" cy="30" r="11" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="68" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">c</text>
          <circle cx="48" cy="58" r="11" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="48" y="62" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">b</text>
          <circle cx="28" cy="86" r="11" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/><text x="28" y="90" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">a</text>
          <text x="50" y="110" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10" font-weight="800" font-family="var(--font-mono)">LL (1× Phải)</text>

          <!-- RR -->
          <rect x="100" y="10" width="84" height="106" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.5"/>
          <line x1="122" y1="30" x2="142" y2="58" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="142" y1="58" x2="162" y2="86" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="122" cy="30" r="11" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="122" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">a</text>
          <circle cx="142" cy="58" r="11" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="142" y="62" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">b</text>
          <circle cx="162" cy="86" r="11" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/><text x="162" y="90" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">c</text>
          <text x="142" y="110" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10" font-weight="800" font-family="var(--font-mono)">RR (1× Trái)</text>

          <!-- LR -->
          <rect x="192" y="10" width="84" height="106" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/>
          <line x1="252" y1="30" x2="218" y2="58" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="218" y1="58" x2="246" y2="86" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="252" cy="30" r="11" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="252" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">c</text>
          <circle cx="218" cy="58" r="11" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/><text x="218" y="62" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">a</text>
          <circle cx="246" cy="86" r="11" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="246" y="90" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">b</text>
          <text x="234" y="110" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">LR (2× Kép)</text>

          <!-- RL -->
          <rect x="284" y="10" width="84" height="106" rx="7" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.6"/>
          <line x1="308" y1="30" x2="342" y2="58" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="342" y1="58" x2="314" y2="86" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="308" cy="30" r="11" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="1.6"/><text x="308" y="34" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">a</text>
          <circle cx="342" cy="58" r="11" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/><text x="342" y="62" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">c</text>
          <circle cx="314" cy="86" r="11" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="314" y="90" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">b</text>
          <text x="326" y="110" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">RL (2× Kép)</text>

          <!-- Unified Result -->
          <text x="383" y="66" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="16" font-weight="900">⇒</text>
          <rect x="398" y="10" width="94" height="106" rx="7" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/>
          <line x1="445" y1="40" x2="418" y2="82" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="445" y1="40" x2="472" y2="82" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="445" cy="40" r="13" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="445" y="44" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">b</text>
          <circle cx="418" cy="82" r="12" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/><text x="418" y="86" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">a</text>
          <circle cx="472" cy="82" r="12" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.6"/><text x="472" y="86" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">c</text>
          <text x="445" y="110" text-anchor="middle" fill="var(--svg-node-visited-text)" font-size="9.5" font-weight="800" font-family="var(--font-mono)">Cả 4 đều ra vầy!</text>

          <text x="250" y="142" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Mẹo siêu nhanh: a &lt; b &lt; c ⇒ Trung vị b LÊN ĐỈNH, gắn lại 4 nhánh con T1..T4 từ trái sang phải!</text>
          <text x="250" y="160" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-family="var(--font-mono)">Nhớ: INSERT xoay tối đa 1 lần (đơn hoặc kép); DELETE có thể xoay liên hoàn lên tới GỐC!</text>
        </svg>`
    },
    {
      id: 'tip-avl-splay',
      moduleId: 'avl-splay',
      stageIds: ['avl-5'],
      badge: '🌀 Bẫy Splay Tree',
      title: 'Phân biệt Zig-Zig (Xoay Ông trước!) vs Zig-Zag (Xoay Cha trước!) trên Splay Tree',
      summary: 'Điểm làm sinh viên mất điểm nhiều nhất khi vẽ Splay Tree: **Zig-Zig KHÔNG PHẢI xoay `x` lên 2 lần liên tiếp**, mà phải **xoay Ông–Cha (`g-p`) TRƯỚC rồi mới xoay `p-x`**!',
      steps: [
        '**Thẳng hàng (`Zig-Zig` / `Zag-Zag`):** Xoay tại **ÔNG `g` TRƯỚC** (kéo Cha `p` lên vị trí Ông), rồi mới xoay tại **CHA `p`** (kéo `x` lên đỉnh)!',
        '**Gấp khúc (`Zig-Zag` / `Zag-Zig`):** Giống hệt xoay kép AVL — xoay tại **CHA `p` trước** rồi xoay tại **ÔNG `g`** (kéo `x` thẳng lên giữa `p` và `g`)!',
        '**Nếu chỉ cách gốc 1 bước (`Zig` / `Zag`):** Xoay đơn đúng 1 lần đưa `x` lên làm gốc!'
      ],
      example: 'Đường thẳng `g(30) → p(20) → x(10)` sau **Zig-Zig** thành `x(10) → p(20) → g(30)` (ngược chiều hoàn toàn — khác với xoay `x` lên 2 lần bị lòi nhánh sai cấu trúc!).',
      svg: `
        <svg viewBox="0 0 500 144" width="500" height="144" role="img" aria-label="Zig-Zig xoay ông cha trước trên Splay Tree">
          <!-- Before -->
          <line x1="90" y1="28" x2="62" y2="66" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="62" y1="66" x2="34" y2="104" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="90" cy="28" r="14" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="90" y="32" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">g</text>
          <circle cx="62" cy="66" r="14" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.8"/><text x="62" y="70" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">p</text>
          <circle cx="34" cy="104" r="14" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="34" y="108" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">x</text>

          <text x="148" y="62" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">① Xoay g</text>
          <text x="148" y="78" text-anchor="middle" fill="var(--svg-label-amber)" font-size="14">→</text>

          <!-- Middle -->
          <line x1="234" y1="42" x2="202" y2="88" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="234" y1="42" x2="266" y2="88" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="234" cy="42" r="14" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="2"/><text x="234" y="46" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">p</text>
          <circle cx="202" cy="88" r="14" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="202" y="92" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">x</text>
          <circle cx="266" cy="88" r="14" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="266" y="92" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">g</text>

          <text x="322" y="62" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">② Xoay p</text>
          <text x="322" y="78" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="14">→</text>

          <!-- After -->
          <line x1="386" y1="28" x2="414" y2="66" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="414" y1="66" x2="442" y2="104" stroke="var(--svg-edge)" stroke-width="2"/>
          <circle cx="386" cy="28" r="14" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.4"/><text x="386" y="32" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">x</text>
          <circle cx="414" cy="66" r="14" fill="var(--svg-node-queued)" stroke="var(--svg-stroke-violet)" stroke-width="1.8"/><text x="414" y="70" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">p</text>
          <circle cx="442" cy="104" r="14" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="442" y="108" text-anchor="middle" fill="var(--svg-node-text)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">g</text>

          <text x="250" y="134" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Zig-Zig: Xoay ÔNG g trước → rồi mới xoay CHA p để x lên đỉnh!</text>
        </svg>`
    },

    /* ======================== 7. B-TREE ======================== */
    {
      id: 'tip-bt-rules',
      moduleId: 'btree',
      stageIds: ['bt-1', 'bt-2', 'bt-3'],
      badge: '📏 1 Công thức Nhớ Tất cả',
      title: 'Bản đồ Sức chứa B-Tree Bậc $m$ & Quy tắc "Chạm $m$ thì Nổ (Split)"',
      summary: 'Sinh viên rất hay nhầm giữa **số con** và **số khóa** của B-Tree bậc $m$. Chỉ cần nhớ đúng 1 quy tắc: **`m` là số CON tối đa, số KHÓA luôn ít hơn số con 1 đơn vị (`k = c - 1`)**!',
      steps: [
        '**Mức tối đa (Overflow):** Tối đa **`m - 1` khóa** (`m` con). Khi chèn vào lá làm nút chạm **`m` khóa → NỔ (SPLIT)**, đẩy **khóa giữa (median)** lên Cha!',
        '**Mức tối thiểu (Underflow — trừ nút Gốc):** Tối thiểu **`⌈m/2⌉ - 1` khóa** (`⌈m/2⌉` con). VD `m = 5` ⇒ mỗi nút thường luôn chứa **`2..4` khóa**!',
        '**Mọi lá nằm CÙNG 1 TẦNG** và cây chỉ tăng chiều cao khi **chính nút GỐC bị tách** (mọc từ dưới lên trên!).'
      ],
      example: 'B-Tree bậc `m = 5`: `maxKeys = 4`, `minKeys = ⌈5/2⌉ - 1 = 2`. Chèn đến khóa thứ 5 vào 1 nút (`[1, 3, 7, 9, 23]`) → **nổ đẩy `7` lên Cha**, tách thành `[1, 3]` và `[9, 23]`!',
      svg: `
        <svg viewBox="0 0 500 164" width="500" height="164" role="img" aria-label="Cơ chế tách nút Split trên B-Tree bậc 5">
          <defs>
            <marker id="tip-sp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
          </defs>
          <!-- Overflow node -->
          <text x="114" y="24" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Tràn m = 5 khóa → SPLIT!</text>
          <rect x="24" y="34" width="180" height="32" rx="6" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/>
          <rect x="96" y="34" width="36" height="32" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/>
          <text x="42" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">1</text>
          <text x="78" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">3</text>
          <text x="114" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="12.5" font-weight="900" font-family="var(--font-mono)">7</text>
          <text x="150" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">9</text>
          <text x="186" y="54" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">23</text>
          <text x="114" y="84" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">↑ Median (7) đẩy lên Cha</text>

          <text x="242" y="60" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="18" font-weight="900">⇒</text>

          <!-- After split -->
          <line x1="378" y1="54" x2="322" y2="96" stroke="var(--svg-edge)" stroke-width="2"/>
          <line x1="378" y1="54" x2="434" y2="96" stroke="var(--svg-edge)" stroke-width="2"/>
          <rect x="356" y="24" width="44" height="30" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/>
          <text x="378" y="43" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">7</text>
          <rect x="282" y="94" width="80" height="30" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <text x="322" y="113" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">1 | 3</text>
          <rect x="394" y="94" width="80" height="30" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <text x="434" y="113" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">9 | 23</text>

          <text x="250" y="150" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Công thức vàng: minKeys = ⌈m/2⌉ − 1  ·  maxKeys = m − 1  ·  maxKeys(H tầng) = mᴴ − 1</text>
        </svg>`
    },
    {
      id: 'tip-bt-borrow',
      moduleId: 'btree',
      stageIds: ['bt-4', 'bt-5'],
      badge: '🔄 Mẹo Xóa B-Tree',
      title: 'Quy tắc "Xoay qua Cầu Cha" khi Mượn (Borrow) & Hợp nhất (Merge)',
      summary: 'Khi xóa làm 1 nút thiếu khóa (`< minKeys`), khóa mượn **KHÔNG BAO GIỜ nhảy ngang trực tiếp từ anh em sang**, mà bắt buộc đi vòng qua **khóa phân cách trên Cha**!',
      steps: [
        '**Ưu tiên 1 — Mượn (Borrow):** Anh em liền kề có **dư khóa (`> minKeys`)**? → Kéo khóa phân cách từ **Cha xuống nút thiếu**, rồi đẩy khóa sát biên của **Anh em lên thế chỗ trên Cha**!',
        '**Ưu tiên 2 — Hợp nhất (Merge):** Cả 2 anh em liền kề đều **vừa đủ `minKeys`**? → Kéo khóa phân cách từ **Cha xuống giữa** rồi gộp 2 nút con thành 1 nút duy nhất!',
        '**Nếu nút xóa không phải lá:** Thay bằng **Max-Left Predecessor** ở lá trước, rồi xử lý thiếu khóa tại lá đó!'
      ],
      example: 'Nút trái thiếu khóa, Cha giữ `[20]`, anh em phải giữ `[25, 30, 35]` → kéo **`20` xuống trái**, đẩy **`25` lên Cha** (bảo toàn 100% thứ tự `trái < 25 < phải`!).',
      svg: `
        <svg viewBox="0 0 500 156" width="500" height="156" role="img" aria-label="Mượn khóa xoay qua cầu Cha trong B-Tree">
          <defs>
            <marker id="tip-bw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
            <marker id="tip-bw2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-amber)"/></marker>
          </defs>
          <!-- Parent -->
          <rect x="208" y="18" width="84" height="32" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/>
          <text x="250" y="38" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Cha: [20]</text>

          <!-- Left underflow -->
          <rect x="44" y="96" width="124" height="34" rx="6" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/>
          <text x="106" y="117" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">Thiếu: [10 | ?]</text>

          <!-- Right rich sibling -->
          <rect x="316" y="96" width="146" height="34" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/>
          <text x="389" y="117" text-anchor="middle" fill="var(--svg-node-text)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">Dư: [25 | 30 | 35]</text>

          <!-- Curved rotation arrows -->
          <path d="M 204 38 Q 134 42 124 92" fill="none" stroke="var(--svg-stroke-amber)" stroke-width="2.4" marker-end="url(#tip-bw2)"/>
          <text x="122" y="64" text-anchor="end" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">① Kéo 20 xuống</text>

          <path d="M 352 94 Q 344 46 296 38" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#tip-bw)"/>
          <text x="360" y="64" text-anchor="start" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">② Đẩy 25 lên Cha</text>

          <text x="250" y="148" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Kết quả: Trái [10, 20]  &lt;  Cha [25]  &lt;  Phải [30, 35] ✓</text>
        </svg>`
    },

    /* ======================== 8. BINARY HEAP ======================== */
    {
      id: 'tip-hp-floyd',
      moduleId: 'heap',
      stageIds: ['hp-1', 'hp-3'],
      badge: '⚡ Bẫy Thi CK231 Q13',
      title: 'Mẹo chia đôi Mảng Heap: Nửa sau là LÁ 100% — Floyd BuildHeap chỉ chạy từ `⌊n/2⌋ - 1` về `0`!',
      summary: 'Khi làm bài dựng Max-Heap từ mảng bất kỳ (Floyd $O(n)$), tuyệt đối không chạy từ cuối mảng hay từ đầu mảng — hãy **cắt đôi mảng ngay tại `⌊n/2⌋`**!',
      steps: [
        '**Nửa sau `[⌊n/2⌋ .. n-1]`:** 100% là **nút LÁ** (không có con nào!) → tự thỏa Heap, **BỎ QUA LUÔN!**',
        '**Nửa đầu `[⌊n/2⌋ - 1` → `0]`:** Duyệt **NGƯỢC từ phải sang trái**, gọi `reHeapDown(i)` cho từng nút nội!',
        '**Khác biệt cực lớn với Chèn tuần tự (`CK201 Q7–9`):** Floyd đi từ dưới lên ($O(n)$) và Chèn từng số từ đầu ($O(n \\log n)$) thường cho ra **HAI MẢNG HEAP KHÁC NHAU** — đọc kỹ đề xem hỏi cách nào!'
      ],
      example: 'Mảng `n = 7` phần tử (`[0..6]`): các lá là `[3, 4, 5, 6]`. Chỉ cần gọi `reHeapDown` đúng **3 lần**: `i = 2 → i = 1 → i = 0`!',
      svg: `
        <svg viewBox="0 0 500 148" width="500" height="148" role="img" aria-label="Chia đôi mảng Heap nửa đầu nút nội nửa sau nút lá">
          <defs>
            <marker id="tip-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-amber)"/></marker>
          </defs>
          <!-- Internal nodes 0..2 -->
          <rect x="26" y="48" width="56" height="38" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="54" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[0]</text><text x="54" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Nội</text>
          <rect x="90" y="48" width="56" height="38" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="118" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[1]</text><text x="118" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Nội</text>
          <rect x="154" y="48" width="56" height="38" rx="6" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.4"/><text x="182" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[2] ★</text><text x="182" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Start</text>

          <!-- Divider -->
          <line x1="220" y1="34" x2="220" y2="100" stroke="var(--svg-stroke-rose)" stroke-width="2" stroke-dasharray="4 3"/>

          <!-- Leaf nodes 3..6 -->
          <rect x="230" y="48" width="56" height="38" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="258" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[3]</text><text x="258" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Lá</text>
          <rect x="294" y="48" width="56" height="38" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="322" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[4]</text><text x="322" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Lá</text>
          <rect x="358" y="48" width="56" height="38" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="386" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[5]</text><text x="386" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Lá</text>
          <rect x="422" y="48" width="56" height="38" rx="6" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="1.6"/><text x="450" y="63" text-anchor="middle" fill="var(--svg-node-text)" font-size="9.5" font-family="var(--font-mono)">[6]</text><text x="450" y="79" text-anchor="middle" fill="var(--svg-node-text)" font-size="12" font-weight="800" font-family="var(--font-mono)">Lá</text>

          <!-- Reverse arrow -->
          <line x1="184" y1="24" x2="54" y2="24" stroke="var(--svg-stroke-amber)" stroke-width="2.4" marker-end="url(#tip-fl)"/>
          <text x="118" y="16" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">◀ Floyd chạy ngược: 2 → 1 → 0</text>
          <text x="354" y="24" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">Bỏ qua 100% nút LÁ ([⌊n/2⌋..n-1])</text>

          <text x="250" y="126" text-anchor="middle" fill="var(--svg-label-cyan)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">0-indexed: Cha = ⌊(i−1)/2⌋ · Con trái = 2i + 1 · Con phải = 2i + 2</text>
        </svg>`
    },
    {
      id: 'tip-hp-updown',
      moduleId: 'heap',
      stageIds: ['hp-2', 'hp-4', 'hp-5'],
      badge: '⬆️⬇️ Không bao giờ nhầm',
      title: 'Phân biệt nhanh ReHeapUp (khi Push) vs ReHeapDown (khi Pop)',
      summary: 'Mọi thao tác sửa Heap đều tuân thủ triết lý **"Giữ hình dáng Complete Tree trước, sửa giá trị sau!"**',
      steps: [
        '**`push(x)` → ReHeapUp (Nổi bọt lên):** Luôn nhét `x` vào **cuối mảng**, rồi so với **1 cha duy nhất** → lớn hơn cha thì đổi chỗ leo lên!',
        '**`pop()` → ReHeapDown (Chìm xuống):** Không để trống gốc! Bốc **phần tử cuối mảng lấp lên đỉnh `[0]`**, giảm `size--`, rồi luôn chọn đổi với **con LỚN HƠN** (Max-Heap) để kéo xuống!',
        '**Xóa ở vị trí bất kỳ `i`:** Bốc phần tử cuối lấp vào `a[i]` → so với cha: nếu lớn hơn cha thì `ReHeapUp(i)`, ngược lại `ReHeapDown(i)`!'
      ],
      example: 'Bẫy hay gặp ở `ReHeapDown`: nếu cả 2 con đều lớn hơn cha (VD cha = `10`, trái = `50`, phải = `80`), BẮT BUỘC đổi với **`80` (con lớn nhất)** chứ không đổi với `50`!',
      svg: `
        <svg viewBox="0 0 500 144" width="500" height="144" role="img" aria-label="So sánh ReHeapUp và ReHeapDown">
          <defs>
            <marker id="tip-hu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
            <marker id="tip-hd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-rose)"/></marker>
          </defs>
          <!-- Left: Push / ReHeapUp -->
          <rect x="14" y="12" width="224" height="120" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="126" y="32" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">⬆️ PUSH → ReHeapUp</text>
          <circle cx="96" cy="58" r="14" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-cyan)" stroke-width="1.8"/><text x="96" y="62" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">66</text>
          <circle cx="154" cy="100" r="15" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2.2"/><text x="154" y="104" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">90</text>
          <path d="M 140 90 L 112 69" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#tip-hu)"/>
          <text x="126" y="124" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">Đặt cuối → So 1 Cha → Leo lên!</text>

          <!-- Right: Pop / ReHeapDown -->
          <rect x="262" y="12" width="224" height="120" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-rose)" stroke-width="1.8"/>
          <text x="374" y="32" text-anchor="middle" fill="var(--svg-label-rose)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">⬇️ POP → ReHeapDown</text>
          <circle cx="374" cy="56" r="14" fill="var(--svg-node-danger)" stroke="var(--svg-stroke-rose)" stroke-width="2"/><text x="374" y="60" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">10</text>
          <circle cx="326" cy="98" r="14" fill="var(--svg-node-bg)" stroke="var(--svg-edge)" stroke-width="1.6"/><text x="326" y="102" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">50</text>
          <circle cx="422" cy="98" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="422" y="102" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">80 ★</text>
          <path d="M 386 67 L 408 86" stroke="var(--svg-stroke-rose)" stroke-width="2.4" marker-end="url(#tip-hd)"/>
          <text x="374" y="124" text-anchor="middle" fill="var(--svg-label-muted)" font-size="9.5" font-family="var(--font-mono)">Bốc cuối lên đỉnh → Đổi con MAX!</text>
        </svg>`
    },

    /* ======================== 9. GRAPH ======================== */
    {
      id: 'tip-gr-cycle3color',
      moduleId: 'graph',
      stageIds: ['gr-1', 'gr-2', 'gr-3'],
      badge: '🎨 Mẹo DFS 3 Màu',
      title: 'Phát hiện Chu trình Đồ thị Có hướng — Chỉ gặp đỉnh màu VÀNG (đang trên Stack) mới là Chu trình!',
      summary: 'Trên đồ thị **có hướng**, thấy một đỉnh đã thăm (`visited == true`) **CHƯA CHẮC có chu trình**! Dùng bảng **3 màu (`0 – 1 – 2`)** là chuẩn 100%:',
      steps: [
        '⚪ **Màu 0 (Chưa thăm):** Chưa từng bước tới.',
        '🟡 **Màu 1 (Đang thăm — Nằm trên Call Stack):** Tổ tiên trực tiếp của nút hiện tại → gặp cung chĩa vào **Màu 1 (Back-edge)** ⇒ **CHẮC CHẮN CÓ CHU TRÌNH!**',
        '🟢 **Màu 2 (Đã xong — Đã POP khỏi Stack):** Nhánh đó đã đóng rồi → gặp cung chĩa vào **Màu 2 (Cross/Forward-edge)** ⇒ **KHÔNG phải chu trình!**'
      ],
      example: 'Đồ thị `A → B → C` và `A → C`: khi từ `A` đi sang `C`, `C` đã có màu **2 (Xanh)** do nhánh `A→B→C` chạy xong trước đó → **KHÔNG có chu trình**!',
      svg: `
        <svg viewBox="0 0 500 156" width="500" height="156" role="img" aria-label="DFS 3 màu phát hiện chu trình đồ thị có hướng">
          <defs>
            <marker id="tip-gr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-rose)"/></marker>
            <marker id="tip-gg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-stroke-emerald)"/></marker>
            <marker id="tip-ge" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="var(--svg-edge)"/></marker>
          </defs>
          <!-- Left: Cycle (Back-edge to Yellow 1) -->
          <rect x="12" y="10" width="226" height="136" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-rose)" stroke-width="1.8"/>
          <text x="125" y="29" text-anchor="middle" fill="var(--svg-label-rose)" font-size="11" font-weight="800" font-family="var(--font-mono)">⚠️ Trỏ về VÀNG (1) = CHU TRÌNH!</text>
          <line x1="68" y1="62" x2="112" y2="62" stroke="var(--svg-edge)" stroke-width="2" marker-end="url(#tip-ge)"/>
          <line x1="142" y1="62" x2="184" y2="62" stroke="var(--svg-edge)" stroke-width="2" marker-end="url(#tip-ge)"/>
          <path d="M 198 78 Q 125 128 56 78" fill="none" stroke="var(--svg-stroke-rose)" stroke-width="2.4" stroke-dasharray="4 3" marker-end="url(#tip-gr)"/>
          <circle cx="52" cy="62" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="52" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">A(1)</text>
          <circle cx="127" cy="62" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="127" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">B(1)</text>
          <circle cx="200" cy="62" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="200" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">C(1)</text>
          <text x="125" y="132" text-anchor="middle" fill="var(--svg-label-rose)" font-size="10" font-weight="800" font-family="var(--font-mono)">C → A (A vẫn đang trên Stack!)</text>

          <!-- Right: DAG (Cross-edge to Green 2) -->
          <rect x="262" y="10" width="226" height="136" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="375" y="29" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11" font-weight="800" font-family="var(--font-mono)">✓ Trỏ về XANH (2) = KHÔNG Chu trình</text>
          <line x1="318" y1="62" x2="362" y2="62" stroke="var(--svg-edge)" stroke-width="2" marker-end="url(#tip-ge)"/>
          <line x1="392" y1="62" x2="434" y2="62" stroke="var(--svg-edge)" stroke-width="2" marker-end="url(#tip-ge)"/>
          <path d="M 308 78 Q 375 124 442 78" fill="none" stroke="var(--svg-stroke-emerald)" stroke-width="2.4" marker-end="url(#tip-gg)"/>
          <circle cx="302" cy="62" r="15" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2.2"/><text x="302" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">A(1)</text>
          <circle cx="377" cy="62" r="15" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="377" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">B(2)</text>
          <circle cx="450" cy="62" r="15" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="450" y="66" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">C(2)</text>
          <text x="375" y="132" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">A → C (C đã thoát khỏi Stack → DAG)</text>
        </svg>`
    },
    {
      id: 'tip-gr-mst-dijkstra',
      moduleId: 'graph',
      stageIds: ['gr-4', 'gr-5'],
      badge: '🧭 Phân biệt 10 giây',
      title: 'Kruskal vs Prim vs Dijkstra — Khác nhau đúng 1 dòng công thức!',
      summary: 'Rất nhiều bạn làm nhầm Prim với Dijkstra trên cùng 1 đồ thị trọng số. Chỉ cần nhớ **Prim so 1 cạnh**, còn **Dijkstra cộng dồn cả đoạn đường từ nguồn**!',
      steps: [
        '**Kruskal (MST theo Cạnh):** Sắp xếp tất cả cạnh tăng dần + dùng **DSU** né chu trình → dừng ở `|V| - 1` cạnh. *(Bằng trọng số ở HCMUT: ưu tiên tổng 2 đỉnh nhỏ hơn!)*',
        '**Prim (MST theo Đỉnh):** Lan từ 1 đỉnh, chọn cạnh đơn nhẹ nhất **`w(u, v)`** nối từ tập đã chọn ra ngoài.',
        '**Dijkstra (Đường ngắn nhất từ 1 nguồn):** Lan từ 1 đỉnh, thư giãn bằng **TỔNG `dist[u] + w(u, v) < dist[v]`** (cấm cạnh trọng số âm!).'
      ],
      example: 'Từ `A` đi `C` qua `B` (`A—B: 2`, `B—C: 3`, `A—C: 4`): **Prim** chọn cạnh `B—C (3 < 4)`, còn **Dijkstra** giữ đường `A—C (4 < 2 + 3 = 5)`!',
      svg: `
        <svg viewBox="0 0 500 154" width="500" height="154" role="img" aria-label="Phân biệt Prim và Dijkstra trên cùng tam giác A B C">
          <!-- Prim box -->
          <rect x="14" y="10" width="224" height="134" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-emerald)" stroke-width="1.8"/>
          <text x="126" y="30" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">🌱 PRIM (So 1 cạnh đơn w)</text>
          <line x1="72" y1="60" x2="180" y2="60" stroke="var(--svg-stroke-emerald)" stroke-width="2.8"/>
          <line x1="180" y1="60" x2="126" y2="112" stroke="var(--svg-stroke-emerald)" stroke-width="2.8"/>
          <line x1="72" y1="60" x2="126" y2="112" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <circle cx="72" cy="60" r="14" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="72" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">A</text>
          <circle cx="180" cy="60" r="14" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="180" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">B</text>
          <circle cx="126" cy="112" r="14" fill="var(--svg-node-visited)" stroke="var(--svg-stroke-emerald)" stroke-width="2"/><text x="126" y="116" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">C</text>
          <text x="126" y="53" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">2</text>
          <text x="166" y="96" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">3 ✓</text>
          <text x="86" y="96" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10.5" font-family="var(--font-mono)">4</text>
          <text x="126" y="138" text-anchor="middle" fill="var(--svg-label-emerald)" font-size="10" font-weight="800" font-family="var(--font-mono)">Chọn B-C (3 &lt; 4) ⇒ MST = 5</text>

          <!-- Dijkstra box -->
          <rect x="262" y="10" width="224" height="134" rx="8" fill="var(--svg-node-bg)" stroke="var(--svg-stroke-amber)" stroke-width="1.8"/>
          <text x="374" y="30" text-anchor="middle" fill="var(--svg-label-amber)" font-size="11.5" font-weight="800" font-family="var(--font-mono)">🧭 DIJKSTRA (Cộng dồn từ A)</text>
          <line x1="320" y1="60" x2="428" y2="60" stroke="var(--svg-stroke-amber)" stroke-width="2.8"/>
          <line x1="428" y1="60" x2="374" y2="112" stroke="var(--svg-edge)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <line x1="320" y1="60" x2="374" y2="112" stroke="var(--svg-stroke-amber)" stroke-width="2.8"/>
          <circle cx="320" cy="60" r="14" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="320" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">A</text>
          <circle cx="428" cy="60" r="14" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="428" y="64" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">B</text>
          <circle cx="374" cy="112" r="14" fill="var(--svg-node-active)" stroke="var(--svg-stroke-amber)" stroke-width="2"/><text x="374" y="116" text-anchor="middle" fill="var(--svg-node-text)" font-size="11" font-weight="800" font-family="var(--font-mono)">C</text>
          <text x="374" y="53" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">2</text>
          <text x="414" y="96" text-anchor="middle" fill="var(--svg-label-muted)" font-size="10.5" font-family="var(--font-mono)">3</text>
          <text x="334" y="96" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10.5" font-weight="800" font-family="var(--font-mono)">4 ✓</text>
          <text x="374" y="138" text-anchor="middle" fill="var(--svg-label-amber)" font-size="10" font-weight="800" font-family="var(--font-mono)">Giữ A-C (4 &lt; 2+3=5) ⇒ d[C]=4</text>
        </svg>`
    }
  ];

  function getByModule(modId) {
    return TIPS.filter(t => t.moduleId === modId);
  }
  function getForStage(modId, stageId) {
    return TIPS.filter(t => t.moduleId === modId && Array.isArray(t.stageIds) && t.stageIds.includes(stageId));
  }
  function getById(id) {
    return TIPS.find(t => t.id === id) || null;
  }

  global.DSAVisualTips = {
    TIPS,
    getByModule,
    getForStage,
    getById
  };
})(window);
