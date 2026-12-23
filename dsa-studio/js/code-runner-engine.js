/* ==========================================================================
   DSA Visual Studio — Offline C++ (CO2003) & JavaScript Code Runner Engine
   Zero-build, 100% file:// & offline safe educational transpiler + sandboxed
   automated test-case grader with infinite-loop protection & pointer runtime.
   Exposes window.DSACodeRunner.
   ========================================================================== */
(function (global) {
  'use strict';

  /* ==================== 1. RUNTIME DSA DATA STRUCTURES ==================== */

  class LLNode {
    constructor(val = 0, next = null) {
      this.val = val;
      this.next = next;
    }
    get data() { return this.val; }
    set data(v) { this.val = v; }
    getData() { return this.val; }
    setData(v) { this.val = v; }
    getNext() { return this.next; }
    setNext(n) { this.next = n; }
  }

  class TreeNode {
    constructor(val = 0, left = null, right = null) {
      this.val = val;
      this.left = left;
      this.right = right;
      this.height = 1;
    }
    get key() { return this.val; }
    set key(v) { this.val = v; }
    get data() { return this.val; }
    set data(v) { this.val = v; }
    getData() { return this.val; }
    getLeft() { return this.left; }
    getRight() { return this.right; }
  }

  class BTreeNode {
    constructor(keys = [], children = [], leaf = true) {
      this.keys = __vecFrom(keys);
      this.children = __vecFrom(children);
      this.leaf = leaf;
    }
  }

  class StrNode {
    constructor(data = null, lLen = 0, rLen = 0, left = null, right = null) {
      this.data = data;
      this.lLen = lLen;
      this.rLen = rLen;
      this.left = left;
      this.right = right;
    }
  }

  class CppVec extends Array {
    size() { return this.length; }
    empty() { return this.length === 0; }
    push_back(v) { this.push(v); }
    pop_back() { return this.pop(); }
    back() { return this[this.length - 1]; }
    front() { return this[0]; }
    clear() { this.length = 0; }
    resize(n, fill = 0) {
      const cur = this.length;
      if (n < cur) this.length = n;
      else {
        for (let i = cur; i < n; i++) this.push(fill);
      }
    }
  }

  function __vec(n = 0, fill = 0) {
    const v = new CppVec();
    for (let i = 0; i < n; i++) v.push(fill);
    return v;
  }
  function __vecFrom(arr) {
    const v = new CppVec();
    if (Array.isArray(arr)) {
      for (let i = 0; i < arr.length; i++) v.push(arr[i]);
    }
    return v;
  }
  function __vec2d(n, m = 0, fill = 0) {
    const v = new CppVec();
    for (let i = 0; i < n; i++) v.push(__vec(m, fill));
    return v;
  }

  class __Stack {
    constructor() { this._a = []; }
    push(x) { this._a.push(x); }
    pop() { this._a.pop(); }
    top() { return this._a[this._a.length - 1]; }
    empty() { return this._a.length === 0; }
    size() { return this._a.length; }
  }

  class __Queue {
    constructor() { this._a = []; this._h = 0; }
    push(x) { this._a.push(x); }
    pop() {
      if (this._h < this._a.length) this._h++;
      if (this._h > 64 && this._h * 2 >= this._a.length) {
        this._a = this._a.slice(this._h);
        this._h = 0;
      }
    }
    front() { return this._a[this._h]; }
    back() { return this._a[this._a.length - 1]; }
    empty() { return this._h >= this._a.length; }
    size() { return this._a.length - this._h; }
  }

  function __map() {
    const m = new Map();
    const END_SENTINEL = Symbol('end');
    return new Proxy({}, {
      get(_, prop) {
        if (prop === 'count') return (k) => (m.has(String(k)) ? 1 : 0);
        if (prop === 'find') return (k) => (m.has(String(k)) ? { first: k, second: m.get(String(k)) } : END_SENTINEL);
        if (prop === 'end') return () => END_SENTINEL;
        if (prop === 'erase') return (k) => m.delete(String(k));
        if (prop === 'size') return () => m.size;
        if (prop === 'empty') return () => m.size === 0;
        if (prop === 'clear') return () => m.clear();
        if (prop === Symbol.iterator) {
          return function* () {
            for (const [k, v] of m.entries()) yield [isNaN(Number(k)) ? k : Number(k), v];
          };
        }
        const key = String(prop);
        return m.has(key) ? m.get(key) : 0;
      },
      set(_, prop, val) {
        m.set(String(prop), val);
        return true;
      }
    });
  }

  function __set() {
    const s = new Set();
    const END_SENTINEL = Symbol('end');
    return {
      insert(k) { s.add(k); },
      erase(k) { s.delete(k); },
      count(k) { return s.has(k) ? 1 : 0; },
      find(k) { return s.has(k) ? k : END_SENTINEL; },
      end() { return END_SENTINEL; },
      size() { return s.size; },
      empty() { return s.size === 0; },
      clear() { s.clear(); }
    };
  }

  /* ==================== 2. BUILDERS & SERIALIZERS ==================== */

  function buildLinkedList(arr) {
    if (!Array.isArray(arr) || !arr.length) return null;
    const head = new LLNode(arr[0]);
    let cur = head;
    for (let i = 1; i < arr.length; i++) {
      cur.next = new LLNode(arr[i]);
      cur = cur.next;
    }
    return head;
  }

  function serializeLinkedList(head, maxNodes = 200) {
    const out = [];
    const seen = new Set();
    let cur = head;
    while (cur) {
      if (seen.has(cur) || out.length >= maxNodes) {
        throw new Error('Phát hiện chu trình (vòng lặp con trỏ next) trong Linked List!');
      }
      seen.add(cur);
      out.push(cur.val);
      cur = cur.next;
    }
    return out;
  }

  function buildTreeFromBracket(str) {
    const TE = global.DSATreeEngine;
    if (!str || str === 'N' || str === 'null') return null;
    const raw = TE ? TE.parseBracketTree(str) : null;
    function conv(u) {
      if (!u) return null;
      const keyVal = (typeof u.key === 'number')
        ? u.key
        : (!Number.isNaN(Number(u.key)) && String(u.key).trim() !== '' ? Number(u.key) : String(u.key));
      const tn = new TreeNode(keyVal);
      tn.left = conv(u.left);
      tn.right = conv(u.right);
      tn.height = 1 + Math.max(tn.left ? tn.left.height : 0, tn.right ? tn.right.height : 0);
      return tn;
    }
    return conv(raw);
  }

  function serializeTreeNLR(root, maxNodes = 200) {
    const out = [];
    const seen = new Set();
    function dfs(u) {
      if (!u) return;
      if (seen.has(u) || out.length >= maxNodes) {
        throw new Error('Phát hiện chu trình con trỏ trong Cây Nhị phân!');
      }
      seen.add(u);
      out.push(u.val);
      dfs(u.left);
      dfs(u.right);
    }
    dfs(root);
    return out;
  }

  function serializeTreeLNR(root, maxNodes = 200) {
    const out = [];
    const seen = new Set();
    function dfs(u) {
      if (!u) return;
      if (seen.has(u) || out.length >= maxNodes) {
        throw new Error('Phát hiện chu trình con trỏ trong Cây Nhị phân!');
      }
      seen.add(u);
      dfs(u.left);
      out.push(u.val);
      dfs(u.right);
    }
    dfs(root);
    return out;
  }

  function buildBTreeFromSpec(order, insertStr) {
    const TE = global.DSATreeEngine;
    if (!TE) return null;
    const sim = TE.simulateBTree(order, insertStr, '');
    function conv(u) {
      if (!u) return null;
      return new BTreeNode(u.keys, (u.children || []).map(conv), !!u.leaf);
    }
    return conv(sim.root);
  }

  /* ==================== 3. EDUCATIONAL C++ -> JS TRANSPILER ==================== */

  function splitTopLevel(str, sep) {
    const parts = [];
    let cur = '';
    let pDepth = 0, bDepth = 0, cDepth = 0, aDepth = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '(') pDepth++;
      else if (ch === ')') pDepth = Math.max(0, pDepth - 1);
      else if (ch === '[') bDepth++;
      else if (ch === ']') bDepth = Math.max(0, bDepth - 1);
      else if (ch === '{') cDepth++;
      else if (ch === '}') cDepth = Math.max(0, cDepth - 1);
      else if (ch === '<' && sep === ',') aDepth++;
      else if (ch === '>' && sep === ',') aDepth = Math.max(0, aDepth - 1);

      if (pDepth === 0 && bDepth === 0 && cDepth === 0 && (sep !== ',' || aDepth === 0) && str.startsWith(sep, i)) {
        parts.push(cur.trim());
        cur = '';
        i += sep.length - 1;
        continue;
      }
      cur += ch;
    }
    if (cur.trim() !== '') parts.push(cur.trim());
    return parts;
  }

  function findMatchingClose(str, openIdx, openCh, closeCh) {
    let depth = 0;
    for (let i = openIdx; i < str.length; i++) {
      if (str[i] === openCh) depth++;
      else if (str[i] === closeCh) {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  function rewriteSwapCalls(code) {
    let out = '';
    let i = 0;
    while (i < code.length) {
      const m = code.slice(i).match(/^(\bswap\s*\()/);
      if (m && (i === 0 || !/[a-zA-Z0-9_$]/.test(code[i - 1]))) {
        const openIdx = i + m[1].length - 1;
        const closeIdx = findMatchingClose(code, openIdx, '(', ')');
        if (closeIdx !== -1) {
          const inner = code.slice(openIdx + 1, closeIdx);
          const args = splitTopLevel(inner, ',');
          if (args.length === 2) {
            out += `((__sw = (${args[0]})), (${args[0]} = (${args[1]})), (${args[1]} = __sw))`;
            i = closeIdx + 1;
            continue;
          }
        }
      }
      out += code[i++];
    }
    return out;
  }

  function rewriteIntegerDivision(code) {
    // Rewrites binary `/` between primary/postfix/parenthesized expressions to __idiv(L, R)
    // Safe because comments & strings are already stripped/masked!
    const tokens = [];
    const tokRe = /\s+|__STR_\d+__|[a-zA-Z_$][a-zA-Z0-9_$]*|\d+(?:\.\d+)?|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|%=|<<|>>|[+\-*/%<>=!&|^~?:;,.()[\]{}]/g;
    let m;
    while ((m = tokRe.exec(code)) !== null) {
      tokens.push(m[0]);
    }

    function prevNonWs(arr, idx) {
      let k = idx - 1;
      while (k >= 0 && /^\s+$/.test(arr[k])) k--;
      return k;
    }
    function nextNonWs(arr, idx) {
      let k = idx + 1;
      while (k < arr.length && /^\s+$/.test(arr[k])) k++;
      return k;
    }

    // Grab one postfix/primary operand backwards ending at endIdx
    function captureLeftOperand(arr, endIdx) {
      let i = endIdx;
      while (i >= 0) {
        const t = arr[i];
        if (t === ')' || t === ']') {
          const open = t === ')' ? '(' : '[';
          let d = 1;
          i--;
          while (i >= 0 && d > 0) {
            if (arr[i] === t) d++;
            else if (arr[i] === open) d--;
            i--;
          }
          // If preceded by identifier/member call (e.g. foo(...) or arr[...]), keep going back
          const p = prevNonWs(arr, i + 1);
          if (p >= 0 && (/^[a-zA-Z_$]/.test(arr[p]) || arr[p] === '.' || arr[p] === ')' || arr[p] === ']')) {
            i = p;
            continue;
          }
          return i + 1;
        }
        if (/^[a-zA-Z0-9_$]/.test(t) || /^__STR_\d+__$/.test(t)) {
          const p = prevNonWs(arr, i);
          if (p >= 0 && arr[p] === '.') {
            i = prevNonWs(arr, p);
            continue;
          }
          return i;
        }
        break;
      }
      return endIdx;
    }

    // Grab one unary/postfix/primary operand forwards starting at startIdx
    function captureRightOperand(arr, startIdx) {
      let i = startIdx;
      while (i < arr.length && (arr[i] === '-' || arr[i] === '+' || arr[i] === '!' || arr[i] === '~')) {
        i = nextNonWs(arr, i);
      }
      if (i >= arr.length) return startIdx;
      if (arr[i] === '(') {
        let d = 1; i++;
        while (i < arr.length && d > 0) {
          if (arr[i] === '(') d++;
          else if (arr[i] === ')') d--;
          i++;
        }
        i--;
      }
      // Consume postfix chains .prop, (...), [...]
      while (true) {
        const n = nextNonWs(arr, i);
        if (n >= arr.length) break;
        if (arr[n] === '.') {
          i = nextNonWs(arr, n);
          continue;
        }
        if (arr[n] === '(' || arr[n] === '[') {
          const close = arr[n] === '(' ? ')' : ']';
          let d = 1, k = n + 1;
          while (k < arr.length && d > 0) {
            if (arr[k] === arr[n]) d++;
            else if (arr[k] === close) d--;
            k++;
          }
          i = k - 1;
          continue;
        }
        break;
      }
      return i;
    }

    let arr = tokens;
    let i = 0;
    while (i < arr.length) {
      if (arr[i] === '/') {
        const lEnd = prevNonWs(arr, i);
        const rStart = nextNonWs(arr, i);
        if (lEnd >= 0 && rStart < arr.length) {
          const lStart = captureLeftOperand(arr, lEnd);
          const rEnd = captureRightOperand(arr, rStart);
          const lhs = arr.slice(lStart, lEnd + 1).join('').trim();
          const rhs = arr.slice(rStart, rEnd + 1).join('').trim();
          const repl = `__idiv(${lhs}, ${rhs})`;
          arr = [...arr.slice(0, lStart), repl, ...arr.slice(rEnd + 1)];
          i = lStart + 1;
          continue;
        }
      }
      i++;
    }
    return arr.join('');
  }

  function injectLoopGuards(jsCode) {
    // Inject __tick(); into loop & function block bodies
    let out = jsCode
      .replace(/\b(while\s*\([^)]*\)\s*\{)/g, '$1 __tick(); ')
      .replace(/\b(for\s*\([^)]*\)\s*\{)/g, '$1 __tick(); ')
      .replace(/\b(do\s*\{)/g, '$1 __tick(); ')
      .replace(/\b(function\s+[a-zA-Z_$][a-zA-Z0-9_$]*\s*\([^)]*\)\s*\{)/g, '$1 __tick(); ');
    return out;
  }

  function transpileCppToJs(rawCpp) {
    // Step 1: Single-pass comment stripping & string/char literal masking
    const literals = [];
    let masked = '';
    let i = 0;
    while (i < rawCpp.length) {
      const ch = rawCpp[i];
      const nxt = rawCpp[i + 1];
      if (ch === '/' && nxt === '/') {
        while (i < rawCpp.length && rawCpp[i] !== '\n') i++;
        continue;
      }
      if (ch === '/' && nxt === '*') {
        i += 2;
        while (i < rawCpp.length && !(rawCpp[i] === '*' && rawCpp[i + 1] === '/')) i++;
        i += 2;
        continue;
      }
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let lit = quote;
        i++;
        while (i < rawCpp.length) {
          if (rawCpp[i] === '\\' && i + 1 < rawCpp.length) {
            lit += rawCpp[i] + rawCpp[i + 1];
            i += 2;
            continue;
          }
          lit += rawCpp[i];
          if (rawCpp[i] === quote) { i++; break; }
          i++;
        }
        const id = literals.length;
        literals.push(lit);
        masked += `__STR_${id}__`;
        continue;
      }
      masked += ch;
      i++;
    }

    let s = masked;

    // Step 2: Strip preprocessor includes, using namespace, std::, const/unsigned/static
    s = s.replace(/^\s*#\s*include\b[^\n]*/gm, '');
    s = s.replace(/^\s*using\s+namespace\s+std\s*;/gm, '');
    s = s.replace(/\bstd::/g, '');
    s = s.replace(/\b(const|unsigned|signed|inline|static)\s+/g, '');
    s = s.replace(/\bnullptr\b|\bNULL\b/g, 'null');
    s = s.replace(/\bendl\b/g, '"\\n"');

    // Step 3: Pointer arrow -> to .
    s = s.replace(/->/g, '.');

    // Step 4: delete / delete[]
    s = s.replace(/\bdelete\s*\[\s*\]\s*[^;]+;/g, 'void 0;');
    s = s.replace(/\bdelete\s+[^;]+;/g, 'void 0;');

    // Step 5: cout << a << b;
    s = s.replace(/\bcout\s*<<([^;]+);/g, (_, expr) => {
      const parts = splitTopLevel(expr, '<<');
      return `__cout(${parts.join(', ')});`;
    });

    // Step 6: swap(a, b), sort(v.begin(), v.end()), reverse(v.begin(), v.end())
    s = rewriteSwapCalls(s);
    s = s.replace(/\bsort\s*\(\s*([a-zA-Z_$][\w$]*)\.begin\(\)\s*,\s*\1\.end\(\)\s*\)/g, '__sort($1)');
    s = s.replace(/\breverse\s*\(\s*([a-zA-Z_$][\w$]*)\.begin\(\)\s*,\s*\1\.end\(\)\s*\)/g, '__reverse($1)');

    // Step 7: C-style integer casts: (int), (long long), (long), (size_t)
    s = s.replace(/\(\s*(?:long\s+long|long|int|size_t|short)\s*\)/g, ' ');

    // Step 8: .size(), .length(), .empty() unified helper so strings AND vectors work seamlessly
    s = s.replace(/([a-zA-Z_$][\w$.[\]]*)\.size\s*\(\s*\)/g, '__size($1)');
    s = s.replace(/([a-zA-Z_$][\w$.[\]]*)\.length\s*\(\s*\)/g, '__size($1)');
    s = s.replace(/([a-zA-Z_$][\w$.[\]]*)\.empty\s*\(\s*\)/g, '__empty($1)');

    // Step 9: Range-based for loops: for (int x : arr) / for (auto& x : arr)
    s = s.replace(/\bfor\s*\(\s*(?:long\s+long|[a-zA-Z_][\w<>:,*\s]*?)\s*[&*]?\s*([a-zA-Z_$][\w$]*)\s*:\s*([^)]+)\)/g,
      'for (let $1 of $2)');

    // Step 10: STL container declarations
    // 2D vector: vector<vector<int>> name(n, vector<int>(m, val));
    s = s.replace(/\bvector\s*<\s*vector\s*<[^>]+>\s*>\s+([a-zA-Z_$][\w$]*)\s*\(\s*([^,)]+)\s*,\s*vector\s*<[^>]+>\s*\(\s*([^,)]+)(?:\s*,\s*([^)]+))?\s*\)\s*\)\s*;/g,
      (_, name, n, m, fill) => `let ${name} = __vec2d(${n}, ${m}, ${fill || '0'});`);
    s = s.replace(/\bvector\s*<\s*vector\s*<[^>]+>\s*>\s+([a-zA-Z_$][\w$]*)\s*\(\s*([^)]+)\s*\)\s*;/g,
      'let $1 = __vec2d($2, 0, 0);');
    // 1D vector with constructor: vector<int> name(n, val); or vector<int> name(n);
    s = s.replace(/\bvector\s*<[^>]+>\s+([a-zA-Z_$][\w$]*)\s*\(\s*([^,)]+)\s*,\s*([^)]+)\s*\)\s*;/g,
      'let $1 = __vec($2, $3);');
    s = s.replace(/\bvector\s*<[^>]+>\s+([a-zA-Z_$][\w$]*)\s*\(\s*([^)]+)\s*\)\s*;/g,
      'let $1 = __vec($2, 0);');
    // 1D vector with initializer list: vector<int> name = {1, 2};
    s = s.replace(/\bvector\s*<[^>]+>\s+([a-zA-Z_$][\w$]*)\s*=\s*\{([^}]*)\}\s*;/g,
      'let $1 = __vecFrom([$2]);');
    // 1D vector empty: vector<int> a, b;
    s = s.replace(/\bvector\s*<[^>]+>\s+([a-zA-Z_$][\w$]*(?:\s*,\s*[a-zA-Z_$][\w$]*)*)\s*;/g, (_, list) =>
      'let ' + list.split(',').map(v => `${v.trim()} = __vec(0)`).join(', ') + ';');
    // C-style initialized 1D array: int dx[4] = {-1, 1, 0, 0}; or int dx[] = {1, 2};
    s = s.replace(/\b(?:int|long\s+long|long|double|float|char|bool)\s+([a-zA-Z_$][\w$]*)\s*\[\s*\d*\s*\]\s*=\s*\{([^}]*)\}\s*;/g,
      'let $1 = __vecFrom([$2]);');
    // stack, queue, unordered_map, map, unordered_set, set (supports multi-decl: queue<int> qx, qy;)
    s = s.replace(/\bstack\s*<[^>]+>\s+([a-zA-Z_$][\w$]*(?:\s*,\s*[a-zA-Z_$][\w$]*)*)\s*;/g, (_, list) =>
      'let ' + list.split(',').map(v => `${v.trim()} = new __Stack()`).join(', ') + ';');
    s = s.replace(/\bqueue\s*<[^>]+>\s+([a-zA-Z_$][\w$]*(?:\s*,\s*[a-zA-Z_$][\w$]*)*)\s*;/g, (_, list) =>
      'let ' + list.split(',').map(v => `${v.trim()} = new __Queue()`).join(', ') + ';');
    s = s.replace(/\b(?:unordered_map|map)\s*<[^>]+>\s+([a-zA-Z_$][\w$]*)\s*;/g, 'let $1 = __map();');
    s = s.replace(/\b(?:unordered_set|set)\s*<[^>]+>\s+([a-zA-Z_$][\w$]*)\s*;/g, 'let $1 = __set();');

    // Step 11: Function definitions & primitive reference parameter tracking (e.g. int& mn, int& k)
    const TYPE_RE = '(?:void|bool|char|short|int|long\\s+long|long|float|double|size_t|string|auto|LLNode|Node|TreeNode|BSTNode|AVLNode|BTreeNode|StrNode|vector\\s*<\\s*vector\\s*<[^>]+>\\s*>|vector\\s*<[^>]+>)';
    const refFuncMeta = {}; // funcName -> [{ idx, name }]

    const fnDefRe = new RegExp(`(${TYPE_RE}(?:\\s*[*&])*)\\s+([a-zA-Z_$][\\w$]*)\\s*\\(([^)]*)\\)\\s*\\{`, 'g');
    let fnMatch;
    const fnSpans = [];
    while ((fnMatch = fnDefRe.exec(s)) !== null) {
      const fnName = fnMatch[2];
      if (['if', 'for', 'while', 'switch', 'catch', 'return'].includes(fnName)) continue;
      const rawParams = fnMatch[3].trim();
      const params = rawParams ? splitTopLevel(rawParams, ',') : [];
      const cleanNames = [];
      const refParams = [];
      params.forEach((p, idx) => {
        const isPrimRef = /\b(?:int|long\s+long|long|bool|double|float|char|string)\s*&/.test(p);
        // Extract last identifier (ignore default value = ...)
        const noDef = p.split('=')[0].trim();
        const defPart = p.includes('=') ? ' = ' + p.split('=').slice(1).join('=').trim() : '';
        const nmMatch = noDef.match(/([a-zA-Z_$][\w$]*)\s*(?:\[\s*\])?$/);
        const nm = nmMatch ? nmMatch[1] : `p${idx}`;
        cleanNames.push(nm + defPart);
        if (isPrimRef) refParams.push({ idx, name: nm });
      });
      fnSpans.push({
        start: fnMatch.index,
        openBrace: fnMatch.index + fnMatch[0].length - 1,
        fnName,
        headerRepl: `function ${fnName}(${cleanNames.join(', ')}) {`,
        refParams
      });
      if (refParams.length) refFuncMeta[fnName] = refParams;
    }

    // Apply function header replacements from back to front & box refParams inside helper bodies
    for (let k = fnSpans.length - 1; k >= 0; k--) {
      const sp = fnSpans[k];
      const closeBrace = findMatchingClose(s, sp.openBrace, '{', '}');
      if (sp.refParams.length && closeBrace !== -1) {
        let body = s.slice(sp.openBrace + 1, closeBrace);
        for (const rp of sp.refParams) {
          body = body.replace(new RegExp(`\\b${rp.name}\\b`, 'g'), `${rp.name}.$`);
        }
        s = s.slice(0, sp.start) + sp.headerRepl + body + s.slice(closeBrace);
      } else {
        s = s.slice(0, sp.start) + sp.headerRepl + s.slice(sp.openBrace + 1);
      }
    }

    // Rewrite call sites of user helper functions that have primitive reference params (int& x)
    for (const [fnName, rps] of Object.entries(refFuncMeta)) {
      const refIdxSet = new Set(rps.map(r => r.idx));
      let out = '';
      let pos = 0;
      const callRe = new RegExp(`\\b${fnName}\\s*\\(`);
      while (pos < s.length) {
        const sub = s.slice(pos);
        const cm = sub.match(callRe);
        if (!cm) { out += sub; break; }
        const hitIdx = pos + cm.index;
        // Skip function declaration itself: "function fnName("
        const before = s.slice(Math.max(0, hitIdx - 12), hitIdx);
        if (/function\s+$/.test(before)) {
          out += s.slice(pos, hitIdx + cm[0].length);
          pos = hitIdx + cm[0].length;
          continue;
        }
        const openIdx = hitIdx + cm[0].length - 1;
        const closeIdx = findMatchingClose(s, openIdx, '(', ')');
        if (closeIdx === -1) { out += s.slice(pos); break; }
        const args = splitTopLevel(s.slice(openIdx + 1, closeIdx), ',');
        const boxInits = [];
        const callArgs = [];
        const writeBacks = [];
        args.forEach((arg, idx) => {
          if (refIdxSet.has(idx)) {
            const bVar = `__b${idx}`;
            boxInits.push(`let ${bVar} = { $: (${arg}) };`);
            callArgs.push(bVar);
            writeBacks.push(`${arg} = ${bVar}.$;`);
          } else {
            callArgs.push(arg);
          }
        });
        out += s.slice(pos, hitIdx) + `(() => { ${boxInits.join(' ')} const __rv = ${fnName}(${callArgs.join(', ')}); ${writeBacks.join(' ')} return __rv; })()`;
        pos = closeIdx + 1;
      }
      s = out;
    }

    // Step 12: Stack-allocated struct constructor: LLNode dummy(0, null);
    s = s.replace(/\b(LLNode|Node|TreeNode|BSTNode|AVLNode|StrNode)\s+([a-zA-Z_$][\w$]*)\s*\(([^)]*)\)\s*;/g,
      'let $2 = new $1($3);');

    // Step 13: Address-of `&dummy` (e.g. `LLNode* tail = &dummy;` -> `let tail = dummy;`)
    s = s.replace(/([=(,\s])&([a-zA-Z_$][\w$]*)/g, '$1$2');

    // Step 14: Local typed variable declarations (including multi-var `int a = 0, b = n - 1;` and `LLNode *p = null, *c = head;`)
    const LOCAL_TYPE_RE = new RegExp(
      `(^|[;{}\n(])([ \\t]*)(${TYPE_RE})(?:\\s*\\*+)?\\s+([*]?[a-zA-Z_$][\\w$]*(?:\\s*=\\s*[^;,)]+)?(?:\\s*,\\s*[*]?[a-zA-Z_$][\\w$]*(?:\\s*=\\s*[^;,)]+)?)*)`,
      'gm'
    );
    s = s.replace(LOCAL_TYPE_RE, (full, lead, sp, typeName, declList) => {
      if (/\breturn\b/.test(typeName)) return full;
      const isStr = /^string\b/.test(typeName);
      const isBool = /^bool\b/.test(typeName);
      const isPtr = /\*/.test(full) || /^(LLNode|Node|TreeNode|BSTNode|AVLNode|BTreeNode|StrNode)\b/.test(typeName);
      const defVal = isStr ? '""' : (isBool ? 'false' : (isPtr ? 'null' : '0'));
      const items = splitTopLevel(declList, ',').map(item => {
        const cleaned = item.replace(/^\*+\s*/, '').trim();
        if (cleaned.includes('=')) return cleaned;
        return `${cleaned} = ${defVal}`;
      });
      return `${lead}${sp}let ${items.join(', ')}`;
    });

    // Step 15: Brace initializer returns like `return {};` -> `return __vec(0);`
    s = s.replace(/\breturn\s*\{\s*\}\s*;/g, 'return __vec(0);');
    s = s.replace(/\breturn\s*\{([^}]+)\}\s*;/g, 'return __vecFrom([$1]);');

    // Step 16: C++ Integer Division `/` -> `__idiv(a, b)`
    s = rewriteIntegerDivision(s);

    // Step 17: Inject Infinite Loop / Recursion Guards
    s = injectLoopGuards(s);

    // Step 18: Restore string & char literals
    s = s.replace(/__STR_(\d+)__/g, (_, idx) => literals[Number(idx)] || '""');

    // Step 19: C++ char arithmetic like `a[i] - 'a'`, `grid[r][c] - '0'`, or `ch - '0'`
    s = s.replace(/([a-zA-Z_$][\w$.]*(?:\[[^[\]]+\])*)\s*-\s*'([^'\\])'/g, "__charDiff($1, '$2')");

    return s;
  }

  /* ==================== 4. TEST CASE EXECUTION & GRADING ==================== */

  function deepEqual(a, b) {
    if (a === b) return true;
    if (a == null || b == null) return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!deepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    if (typeof a === 'object' && typeof b === 'object') {
      const ka = Object.keys(a), kb = Object.keys(b);
      if (ka.length !== kb.length) return false;
      return ka.every(k => deepEqual(a[k], b[k]));
    }
    return false;
  }

  function formatVal(v) {
    if (v === undefined) return 'undefined';
    if (v === null) return 'NULL';
    if (typeof v === 'string') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(x => formatVal(x)).join(', ') + ']';
    if (typeof v === 'object') return JSON.stringify(v);
    return String(v);
  }

  function runCodeTests(problem, userCode, lang = 'cpp') {
    const t0 = Date.now();
    if (!problem || !Array.isArray(problem.testCases)) {
      return { ok: false, compileError: 'Không tìm thấy cấu hình bài tập.', results: [], passed: 0, total: 0, elapsedMs: 0 };
    }

    let jsBody = '';
    try {
      jsBody = lang === 'cpp' ? transpileCppToJs(userCode) : injectLoopGuards(String(userCode || ''));
    } catch (e) {
      return {
        ok: false,
        compileError: `Lỗi phân tích cú pháp ${lang === 'cpp' ? 'C++' : 'JS'}: ${e.message}`,
        results: [],
        passed: 0,
        total: problem.testCases.length,
        elapsedMs: Date.now() - t0
      };
    }

    // Build compiled wrapper returning the target function
    const fnName = problem.fnName;
    let factory;
    try {
      factory = new Function(
        '__env',
        `with (__env) {\n` +
        `  let __sw;\n` +
        `${jsBody}\n` +
        `  if (typeof ${fnName} !== 'function') throw new Error('Không tìm thấy hàm \`${fnName}\`! Hãy giữ nguyên tên hàm chuẩn theo mẫu đề bài.');\n` +
        `  return ${fnName};\n` +
        `}`
      );
    } catch (e) {
      return {
        ok: false,
        compileError: `Lỗi cú pháp (${lang === 'cpp' ? 'C++' : 'JS'}): ${e.message}`,
        transpiledPreview: jsBody,
        results: [],
        passed: 0,
        total: problem.testCases.length,
        elapsedMs: Date.now() - t0
      };
    }

    const results = [];
    let passed = 0;

    for (let idx = 0; idx < problem.testCases.length; idx++) {
      const tc = problem.testCases[idx];
      let ticks = 0;
      const MAX_TICKS = 150000;
      const stdoutChunks = [];

      const env = {
        LLNode,
        Node: LLNode,
        TreeNode,
        BSTNode: TreeNode,
        AVLNode: TreeNode,
        BTreeNode,
        StrNode,
        __vec,
        __vecFrom,
        __vec2d,
        __Stack,
        __Queue,
        __map,
        __set,
        __charDiff: (x, ch) => (typeof x === 'string' ? x.charCodeAt(0) : Number(x)) - String(ch).charCodeAt(0),
        __size: (x) => (x == null ? 0 : (typeof x.size === 'function' ? x.size() : x.length)),
        __empty: (x) => (x == null ? true : (typeof x.empty === 'function' ? x.empty() : x.length === 0)),
        __idiv: (a, b) => {
          if (b === 0) throw new Error('Lỗi chia cho 0 (Division by zero)!');
          return Math.trunc(a / b);
        },
        __sort: (v) => { if (Array.isArray(v)) v.sort((a, b) => a - b); },
        __reverse: (v) => { if (Array.isArray(v)) v.reverse(); },
        __cout: (...args) => { stdoutChunks.push(args.map(a => String(a)).join('')); },
        __tick: () => {
          if (++ticks > MAX_TICKS) {
            throw new Error('Time Limit Exceeded — Vòng lặp hoặc đệ quy chạy quá 150,000 bước (có thể bị lặp vô hạn)!');
          }
        },
        min: Math.min,
        max: Math.max,
        abs: Math.abs,
        floor: Math.floor,
        ceil: Math.ceil,
        sqrt: Math.sqrt,
        pow: Math.pow,
        INT_MAX: 2147483647,
        INT_MIN: -2147483648,
        to_string: (x) => String(x),
        stoi: (s) => parseInt(s, 10),
        isalnum: (c) => /^[a-zA-Z0-9]$/.test(String(c)),
        isdigit: (c) => /^[0-9]$/.test(String(c)),
        isalpha: (c) => /^[a-zA-Z]$/.test(String(c)),
        console: { log: (...a) => stdoutChunks.push(a.join(' ') + '\n') }
      };

      const helpers = {
        vec: __vecFrom,
        vec2d: (mat) => __vecFrom((mat || []).map(row => __vecFrom(row))),
        buildLinkedList,
        serializeLinkedList,
        buildTreeFromBracket,
        serializeTreeNLR,
        serializeTreeLNR,
        buildBTreeFromSpec
      };

      try {
        const userFn = factory(env);
        const evalRes = problem.evaluateCase(userFn, tc, helpers, () => stdoutChunks.join(''));
        const ok = !!evalRes.pass;
        if (ok) passed++;
        results.push({
          idx: idx + 1,
          label: tc.label || `Testcase ${idx + 1}`,
          input: tc.inputDisplay,
          expected: evalRes.expectedDisplay,
          actual: evalRes.actualDisplay,
          stdout: stdoutChunks.join(''),
          pass: ok,
          error: null
        });
      } catch (err) {
        results.push({
          idx: idx + 1,
          label: tc.label || `Testcase ${idx + 1}`,
          input: tc.inputDisplay,
          expected: tc.expectedDisplay || formatVal(tc.expected),
          actual: '—',
          stdout: stdoutChunks.join(''),
          pass: false,
          error: err.message || String(err)
        });
      }
    }

    return {
      ok: passed === problem.testCases.length,
      compileError: null,
      results,
      passed,
      total: problem.testCases.length,
      elapsedMs: Math.max(1, Date.now() - t0)
    };
  }

  global.DSACodeRunner = {
    transpileCppToJs,
    runCodeTests,
    deepEqual,
    formatVal,
    LLNode,
    TreeNode,
    BTreeNode,
    StrNode
  };
})(window);
