/* ==========================================================================
   DSA Visual Studio — Lightweight Offline C++ / JS Code IDE Overlay
   Zero external dependencies · file:// safe · Native Undo preserved
   Features:
   - Single-pass syntax highlighting (keywords, STL/types, preprocessor,
     strings, chars, numbers, comments, functions, operators, rainbow brackets)
   - Matching bracket pair highlight ({}, (), []) + unmatched error detection
   - Line numbers gutter with active-line & bracket-error indicators
   - Active line highlight bar + Status bar (lang, bracket state, Ln/Col, Tab)
   - Smart Enter (remembers indent, indents after { / ( / [ / :, splits {|})
   - Tab / Shift+Tab (single-line & multi-line indent / unindent)
   - Auto-close pairs ({}, (), [], "", ''), wrap selection, skip-over closing,
     auto-dedent '}', paired Backspace, Ctrl/Cmd+/ toggle line comment
   ========================================================================== */
(function (global) {
  'use strict';

  const INDENT = '  ';
  const OPEN_TO_CLOSE = { '{': '}', '(': ')', '[': ']', '"': '"', "'": "'" };
  const CLOSE_TO_OPEN = { '}': '{', ')': '(', ']': '[' };
  const BR_OPEN = { '{': '}', '(': ')', '[': ']' };
  const BR_CLOSE = { '}': '{', ')': '(', ']': '[' };

  const CPP_KEYWORDS = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
    'continue', 'return', 'struct', 'class', 'public', 'private', 'protected',
    'const', 'constexpr', 'static', 'virtual', 'override', 'template',
    'typename', 'using', 'namespace', 'typedef', 'new', 'delete', 'sizeof',
    'throw', 'try', 'catch', 'true', 'false', 'nullptr', 'NULL', 'this',
    'operator', 'inline', 'extern', 'enum', 'auto', 'and', 'or', 'not',
    'mutable', 'explicit', 'friend', 'noexcept', 'goto', 'union'
  ]);

  const CPP_TYPES = new Set([
    'int', 'long', 'short', 'char', 'bool', 'float', 'double', 'void',
    'size_t', 'ptrdiff_t', 'uint32_t', 'uint64_t', 'int32_t', 'int64_t',
    'unsigned', 'signed', 'string', 'wstring', 'vector', 'map',
    'unordered_map', 'multimap', 'set', 'unordered_set', 'multiset',
    'stack', 'queue', 'deque', 'priority_queue', 'pair', 'tuple', 'list',
    'forward_list', 'array', 'bitset', 'greater', 'less', 'std', 'cout',
    'cin', 'cerr', 'endl', 'min', 'max', 'swap', 'sort', 'stable_sort',
    'reverse', 'push_back', 'pop_back', 'emplace_back', 'push_front',
    'pop_front', 'begin', 'end', 'rbegin', 'rend', 'size', 'empty', 'top',
    'front', 'back', 'push', 'pop', 'insert', 'erase', 'find', 'clear',
    'resize', 'assign', 'length', 'substr', 'stoi', 'stoll', 'to_string',
    'abs', 'fabs', 'sqrt', 'pow', 'floor', 'ceil', 'iota', 'fill', 'accumulate',
    'max_element', 'min_element', 'lower_bound', 'upper_bound', 'make_pair',
    'make_tuple', 'INT_MAX', 'INT_MIN', 'LLONG_MAX', 'LLONG_MIN', 'EOF',
    'Node', 'SNode', 'DNode', 'ListNode', 'TreeNode', 'AVLNode', 'BTreeNode',
    'Edge', 'DSU', 'Graph', 'CircularQueue', 'HashChaining', 'Slot'
  ]);

  const JS_KEYWORDS = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
    'continue', 'return', 'function', 'const', 'let', 'var', 'class',
    'extends', 'new', 'delete', 'typeof', 'instanceof', 'try', 'catch',
    'finally', 'throw', 'true', 'false', 'null', 'undefined', 'this',
    'super', 'async', 'await', 'of', 'in', 'yield', 'export', 'import',
    'static', 'get', 'set', 'void'
  ]);

  const JS_TYPES = new Set([
    'Array', 'Object', 'Map', 'Set', 'WeakMap', 'WeakSet', 'Math', 'Number',
    'String', 'Boolean', 'JSON', 'Date', 'RegExp', 'Error', 'Promise',
    'console', 'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'Infinity',
    'NaN', 'push', 'pop', 'shift', 'unshift', 'slice', 'splice', 'map',
    'filter', 'reduce', 'forEach', 'sort', 'reverse', 'find', 'findIndex',
    'includes', 'indexOf', 'join', 'split', 'length', 'size', 'has', 'add',
    'clear', 'keys', 'values', 'entries', 'floor', 'ceil', 'round', 'abs',
    'min', 'max', 'sqrt', 'pow', 'log', 'log2'
  ]);

  function esc(ch) {
    return String(ch)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function isIdentStart(c) {
    return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_';
  }
  function isIdentChar(c) {
    return isIdentStart(c) || (c >= '0' && c <= '9');
  }
  function isDigit(c) {
    return c >= '0' && c <= '9';
  }
  function isHexDigit(c) {
    return isDigit(c) || (c >= 'a' && c <= 'f') || (c >= 'A' && c <= 'F');
  }

  /**
   * Single-pass tokenizer that simultaneously produces:
   * - tokens: [{ start, end, cls }]
   * - matchMap: Map<index, partnerIndex> for valid {}, (), [] outside strings/comments
   * - unmatched: Set<index> for stray/unclosed {}, (), []
   * - errorLines: Set<lineNumber1Based> containing unmatched brackets
   */
  function analyzeCode(code, lang) {
    const isJs = lang === 'js';
    const kwSet = isJs ? JS_KEYWORDS : CPP_KEYWORDS;
    const tySet = isJs ? JS_TYPES : CPP_TYPES;
    const n = code.length;
    const tokens = [];
    const matchMap = new Map();
    const unmatched = new Set();
    const errorLines = new Set();
    const stack = []; // [{ ch, idx, line }]
    const depthAt = new Map(); // idx -> nesting depth (0..2)

    let i = 0;
    let line = 1;
    let atLineStart = true;

    while (i < n) {
      const ch = code[i];
      const next = i + 1 < n ? code[i + 1] : '';

      if (ch === '\n') {
        line++;
        atLineStart = true;
        i++;
        continue;
      }

      if (ch === ' ' || ch === '\t' || ch === '\r') {
        i++;
        continue;
      }

      // Single-line comment //
      if (ch === '/' && next === '/') {
        const start = i;
        while (i < n && code[i] !== '\n') i++;
        tokens.push({ start, end: i, cls: 'tok-cmt' });
        atLineStart = false;
        continue;
      }

      // Block comment /* ... */
      if (ch === '/' && next === '*') {
        const start = i;
        i += 2;
        while (i < n) {
          if (code[i] === '\n') line++;
          if (code[i] === '*' && code[i + 1] === '/') { i += 2; break; }
          i++;
        }
        tokens.push({ start, end: i, cls: 'tok-cmt' });
        atLineStart = false;
        continue;
      }

      // C++ Preprocessor directive (#include, #define, #pragma...)
      if (!isJs && atLineStart && ch === '#') {
        const start = i;
        i++;
        while (i < n && (code[i] === ' ' || code[i] === '\t')) i++;
        while (i < n && isIdentChar(code[i])) i++;
        const directive = code.slice(start, i);
        tokens.push({ start, end: i, cls: 'tok-pp' });
        if (/#\s*include\b/.test(directive)) {
          while (i < n && (code[i] === ' ' || code[i] === '\t')) i++;
          if (code[i] === '<') {
            const hStart = i;
            i++;
            while (i < n && code[i] !== '>' && code[i] !== '\n') i++;
            if (code[i] === '>') i++;
            tokens.push({ start: hStart, end: i, cls: 'tok-str' });
          }
        }
        atLineStart = false;
        continue;
      }

      atLineStart = false;

      // String literal "..." or template literal `...` (JS)
      if (ch === '"' || (isJs && ch === '`')) {
        const q = ch;
        const start = i;
        i++;
        while (i < n) {
          if (code[i] === '\\' && i + 1 < n) {
            if (code[i + 1] === '\n') line++;
            i += 2;
            continue;
          }
          if (code[i] === '\n') {
            line++;
            if (q !== '`') break; // unclosed quote stops at EOL
          }
          if (code[i] === q) { i++; break; }
          i++;
        }
        tokens.push({ start, end: i, cls: 'tok-str' });
        continue;
      }

      // Char literal (or JS single-quoted string)
      if (ch === "'") {
        const start = i;
        i++;
        while (i < n) {
          if (code[i] === '\\' && i + 1 < n) {
            if (code[i + 1] === '\n') line++;
            i += 2;
            continue;
          }
          if (code[i] === '\n') { line++; break; }
          if (code[i] === "'") { i++; break; }
          i++;
        }
        tokens.push({ start, end: i, cls: 'tok-str' });
        continue;
      }

      // Numbers (hex, binary, decimal, float, exponent, C++ integer suffixes)
      if (isDigit(ch) || (ch === '.' && isDigit(next))) {
        const start = i;
        if (ch === '0' && (next === 'x' || next === 'X')) {
          i += 2;
          while (i < n && (isHexDigit(code[i]) || code[i] === "'")) i++;
        } else if (ch === '0' && (next === 'b' || next === 'B')) {
          i += 2;
          while (i < n && (code[i] === '0' || code[i] === '1' || code[i] === "'")) i++;
        } else {
          while (i < n && (isDigit(code[i]) || code[i] === "'")) i++;
          if (code[i] === '.' && isDigit(code[i + 1] || '')) {
            i++;
            while (i < n && isDigit(code[i])) i++;
          }
          if (code[i] === 'e' || code[i] === 'E') {
            let j = i + 1;
            if (code[j] === '+' || code[j] === '-') j++;
            if (isDigit(code[j] || '')) {
              i = j;
              while (i < n && isDigit(code[i])) i++;
            }
          }
        }
        while (i < n && /[uUlLfF]/.test(code[i])) i++;
        tokens.push({ start, end: i, cls: 'tok-num' });
        continue;
      }

      // Identifiers, keywords, types, function calls
      if (isIdentStart(ch)) {
        const start = i;
        i++;
        while (i < n && isIdentChar(code[i])) i++;
        const word = code.slice(start, i);
        // Peek past optional spaces for '('
        let k = i;
        while (k < n && (code[k] === ' ' || code[k] === '\t')) k++;
        const followedByParen = code[k] === '(';

        let cls = '';
        if (kwSet.has(word)) cls = 'tok-kw';
        else if (tySet.has(word)) cls = 'tok-type';
        else if (followedByParen) cls = 'tok-fn';
        else if (!isJs && word.length >= 2 && word === word.toUpperCase() && /^[A-Z0-9_]+$/.test(word)) {
          cls = 'tok-num'; // Macros/constants like MAXN, INF
        }
        if (cls) tokens.push({ start, end: i, cls });
        continue;
      }

      // Brackets: {}, (), []
      if (BR_OPEN[ch]) {
        const d = stack.length % 3;
        depthAt.set(i, d);
        stack.push({ ch, idx: i, line });
        tokens.push({ start: i, end: i + 1, cls: `tok-br tok-br-${d}`, isBracket: true });
        i++;
        continue;
      }
      if (BR_CLOSE[ch]) {
        const expectedOpen = BR_CLOSE[ch];
        // Pop up to nearest matching opener if mismatch occurs
        let found = -1;
        for (let s = stack.length - 1; s >= 0; s--) {
          if (stack[s].ch === expectedOpen) { found = s; break; }
        }
        if (found >= 0) {
          // Any skipped openers above `found` are unmatched
          while (stack.length - 1 > found) {
            const bad = stack.pop();
            unmatched.add(bad.idx);
            errorLines.add(bad.line);
          }
          const openObj = stack.pop();
          matchMap.set(openObj.idx, i);
          matchMap.set(i, openObj.idx);
          const d = depthAt.get(openObj.idx) || 0;
          depthAt.set(i, d);
          tokens.push({ start: i, end: i + 1, cls: `tok-br tok-br-${d}`, isBracket: true });
        } else {
          unmatched.add(i);
          errorLines.add(line);
          tokens.push({ start: i, end: i + 1, cls: 'tok-br tok-br-err', isBracket: true });
        }
        i++;
        continue;
      }

      // Operators
      if ('+-*/%=!<>&|^~?:'.includes(ch)) {
        const start = i;
        i++;
        while (i < n && '+-*/%=!<>&|^~?:'.includes(code[i]) && i - start < 3) {
          if (code[i] === '/' && (code[i + 1] === '/' || code[i + 1] === '*')) break;
          i++;
        }
        tokens.push({ start, end: i, cls: 'tok-op' });
        continue;
      }

      i++;
    }

    // Remaining unclosed openers
    while (stack.length > 0) {
      const bad = stack.pop();
      unmatched.add(bad.idx);
      errorLines.add(bad.line);
    }

    return { tokens, matchMap, unmatched, errorLines };
  }

  function findActiveBracket(code, caretPos, matchMap, unmatched) {
    // Prefer bracket right before caret (matches VS Code feel), then right after caret
    const candidates = [caretPos - 1, caretPos];
    for (const pos of candidates) {
      if (pos < 0 || pos >= code.length) continue;
      const ch = code[pos];
      if (!BR_OPEN[ch] && !BR_CLOSE[ch]) continue;
      if (matchMap.has(pos)) {
        return {
          ok: true,
          pair: [pos, matchMap.get(pos)],
          label: `${BR_OPEN[ch] ? ch + BR_OPEN[ch] : BR_CLOSE[ch] + ch} khớp`
        };
      }
      if (unmatched.has(pos)) {
        return {
          ok: false,
          errIdx: pos,
          label: BR_OPEN[ch] ? `Thiếu đóng '${BR_OPEN[ch]}'` : `Dư '${ch}'`
        };
      }
    }
    return null;
  }

  function renderHighlightedHTML(code, analysis, activeBr) {
    const activePairSet = new Set();
    let activeErrIdx = -1;
    if (activeBr) {
      if (activeBr.ok) {
        activePairSet.add(activeBr.pair[0]);
        activePairSet.add(activeBr.pair[1]);
      } else {
        activeErrIdx = activeBr.errIdx;
      }
    }

    const parts = [];
    let cursor = 0;
    const { tokens, unmatched } = analysis;

    for (let t = 0; t < tokens.length; t++) {
      const tok = tokens[t];
      if (tok.start > cursor) {
        parts.push(esc(code.slice(cursor, tok.start)));
      }
      const raw = code.slice(tok.start, tok.end);
      let cls = tok.cls;
      if (tok.isBracket) {
        if (tok.start === activeErrIdx) cls += ' tok-br-err tok-br-active-err';
        else if (unmatched.has(tok.start)) cls += ' tok-br-err';
        else if (activePairSet.has(tok.start)) cls += ' tok-br-match';
      }
      parts.push(`<span class="${cls}">${esc(raw)}</span>`);
      cursor = tok.end;
    }

    if (cursor < code.length) {
      parts.push(esc(code.slice(cursor)));
    }
    // Trailing newline keeps <pre> height aligned when textarea ends with '\n'
    if (code.endsWith('\n') || code.length === 0) {
      parts.push('\n');
    }
    return parts.join('');
  }

  function getLineCol(code, pos) {
    let line = 1;
    let lastNl = -1;
    for (let i = 0; i < pos && i < code.length; i++) {
      if (code[i] === '\n') { line++; lastNl = i; }
    }
    return { line, col: pos - lastNl };
  }

  function getLineStart(code, pos) {
    const idx = code.lastIndexOf('\n', pos - 1);
    return idx === -1 ? 0 : idx + 1;
  }

  function getLineEnd(code, pos) {
    const idx = code.indexOf('\n', pos);
    return idx === -1 ? code.length : idx;
  }

  /**
   * Deterministic text replacement (avoids Chromium execCommand('\n') doubling bug)
   * integrated with the per-editor Undo/Redo snapshot stack.
   */
  function applyEdit(ta, start, end, text, newSelStart, newSelEnd) {
    const ctrl = ta.__dsaIDE;
    if (ctrl && typeof ctrl._pushUndo === 'function') {
      ctrl._pushUndo(ta.value, ta.selectionStart, ta.selectionEnd, true);
    }
    ta.focus();
    if (typeof ta.setRangeText === 'function') {
      ta.setRangeText(text, start, end, 'end');
    } else {
      const v = ta.value;
      ta.value = v.slice(0, start) + text + v.slice(end);
    }
    const ss = typeof newSelStart === 'number' ? newSelStart : start + text.length;
    const se = typeof newSelEnd === 'number' ? newSelEnd : ss;
    ta.setSelectionRange(ss, se);
    if (ctrl) {
      ctrl._suppressSnap = true;
      ctrl._pushUndo(ta.value, ss, se, true);
    }
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    if (ctrl) ctrl._suppressSnap = false;
  }

  function handleIdeKeydown(e, ta, ctrl) {
    if (e.isComposing || e.keyCode === 229) return;

    const val = ta.value;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const hasSel = start !== end;
    const mod = e.ctrlKey || e.metaKey;

    // 0. Undo / Redo (consistent across smart Enter, Tab, Shift+Tab, comment, pairs & typing)
    if (mod && !e.altKey) {
      const lk = e.key.toLowerCase();
      if (lk === 'z' && !e.shiftKey) {
        if (ctrl._undo()) { e.preventDefault(); return; }
      } else if ((lk === 'z' && e.shiftKey) || (e.ctrlKey && !e.metaKey && lk === 'y')) {
        if (ctrl._redo()) { e.preventDefault(); return; }
      }
    }

    // 1. Run shortcut: Ctrl/Cmd + Enter
    if (mod && e.key === 'Enter' && typeof ctrl.opts.onRun === 'function') {
      e.preventDefault();
      ctrl.opts.onRun();
      return;
    }

    // 2. Toggle line comment: Ctrl/Cmd + /
    if (mod && !e.shiftKey && !e.altKey && (e.key === '/' || e.code === 'Slash')) {
      e.preventDefault();
      const blockStart = getLineStart(val, start);
      const blockEndPos = hasSel && end > blockStart && val[end - 1] === '\n' ? end - 1 : end;
      const blockEnd = getLineEnd(val, blockEndPos);
      const block = val.slice(blockStart, blockEnd);
      const lines = block.split('\n');
      const nonEmpty = lines.filter(l => l.trim().length > 0);
      const shouldUncomment = nonEmpty.length > 0 && nonEmpty.every(l => /^\s*\/\//.test(l));

      let deltaStart = 0;
      let deltaTotal = 0;
      const nextLines = lines.map((l, idx) => {
        if (shouldUncomment) {
          const m = l.match(/^(\s*)\/\/ ?/);
          if (m) {
            const removed = m[0].length - m[1].length;
            if (idx === 0) deltaStart = -Math.min(removed, Math.max(0, start - blockStart - m[1].length));
            deltaTotal -= removed;
            return m[1] + l.slice(m[0].length);
          }
          return l;
        } else {
          if (l.trim().length === 0 && lines.length > 1) return l;
          const m = l.match(/^(\s*)/);
          const lead = m ? m[1] : '';
          if (idx === 0) deltaStart = 3;
          deltaTotal += 3;
          return lead + '// ' + l.slice(lead.length);
        }
      });

      const replaced = nextLines.join('\n');
      const ns = Math.max(blockStart, start + deltaStart);
      const ne = hasSel ? Math.max(ns, end + deltaTotal) : ns;
      applyEdit(ta, blockStart, blockEnd, replaced, ns, ne);
      ctrl.refresh();
      return;
    }

    // 3. Tab / Shift+Tab (single-line & multi-line indent/unindent)
    if (e.key === 'Tab' && !mod && !e.altKey) {
      e.preventDefault();
      if (!e.shiftKey && !hasSel) {
        applyEdit(ta, start, end, INDENT, start + INDENT.length, start + INDENT.length);
        ctrl.refresh();
        return;
      }
      const blockStart = getLineStart(val, start);
      const blockEndPos = hasSel && end > blockStart && val[end - 1] === '\n' ? end - 1 : end;
      const blockEnd = getLineEnd(val, blockEndPos);
      const lines = val.slice(blockStart, blockEnd).split('\n');

      if (!e.shiftKey) {
        const replaced = lines.map(l => INDENT + l).join('\n');
        applyEdit(ta, blockStart, blockEnd, replaced, start + INDENT.length, end + INDENT.length * lines.length);
      } else {
        let firstRemoved = 0;
        let totalRemoved = 0;
        const nextLines = lines.map((l, idx) => {
          let rem = 0;
          if (l.startsWith(INDENT)) rem = INDENT.length;
          else if (l.startsWith('\t') || l.startsWith(' ')) rem = 1;
          if (idx === 0) firstRemoved = rem;
          totalRemoved += rem;
          return l.slice(rem);
        });
        const ns = Math.max(blockStart, start - firstRemoved);
        const ne = Math.max(ns, end - totalRemoved);
        applyEdit(ta, blockStart, blockEnd, nextLines.join('\n'), ns, ne);
      }
      ctrl.refresh();
      return;
    }

    // 4. Smart Enter (remembers indent + auto-indent after { ( [ : + split {|})
    if (e.key === 'Enter' && !mod && !e.altKey && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      ctrl._suppressEnterUntil = Date.now() + 80;
      const lineStart = getLineStart(val, start);
      const beforeOnLine = val.slice(lineStart, start);
      const afterOnLine = val.slice(end, getLineEnd(val, end));
      const indentMatch = beforeOnLine.match(/^[\t ]*/);
      const curIndent = indentMatch ? indentMatch[0] : '';
      const beforeTrim = beforeOnLine.trimEnd();
      const lastChar = beforeTrim.slice(-1);
      const nextChar = val[end] || '';
      const betweenPair = (lastChar === '{' && nextChar === '}') ||
                          (lastChar === '(' && nextChar === ')') ||
                          (lastChar === '[' && nextChar === ']');

      if (betweenPair) {
        const insert = '\n' + curIndent + INDENT + '\n' + curIndent;
        const caret = start + 1 + curIndent.length + INDENT.length;
        applyEdit(ta, start, end, insert, caret, caret);
        ctrl.refresh();
        return;
      }

      let extra = '';
      if (lastChar === '{' || lastChar === '(' || lastChar === '[') {
        extra = INDENT;
      } else if (lastChar === ':' && /^\s*(case\b|default\b|public\b|private\b|protected\b)/.test(beforeOnLine)) {
        extra = INDENT;
      } else if (beforeTrim.length === 0 && afterOnLine.trimStart().startsWith('}')) {
        extra = '';
      }

      const insert = '\n' + curIndent + extra;
      applyEdit(ta, start, end, insert, start + insert.length, start + insert.length);
      ctrl.refresh();
      return;
    }

    // 5. Auto-dedent '}' when typing closing brace on a blank indented line
    if (e.key === '}' && !hasSel && !mod && !e.altKey) {
      const lineStart = getLineStart(val, start);
      const beforeOnLine = val.slice(lineStart, start);
      if (/^[ ]{2,}$/.test(beforeOnLine)) {
        e.preventDefault();
        // Also skip over an existing '}' if auto-closed right next to cursor
        const nextChar = val[end] || '';
        const newIndent = beforeOnLine.slice(0, -INDENT.length);
        const replaceEnd = nextChar === '}' ? end + 1 : end;
        applyEdit(ta, lineStart, replaceEnd, newIndent + '}', lineStart + newIndent.length + 1, lineStart + newIndent.length + 1);
        ctrl.refresh();
        return;
      }
    }

    // 6. Auto-close pairs & wrap selection ({}, (), [], "", '')
    if (!mod && !e.altKey && Object.prototype.hasOwnProperty.call(OPEN_TO_CLOSE, e.key)) {
      const open = e.key;
      const close = OPEN_TO_CLOSE[open];
      const nextChar = val[end] || '';
      const prevChar = start > 0 ? val[start - 1] : '';

      // Skip-over when typing quote that is already right after cursor
      if (!hasSel && (open === '"' || open === "'") && nextChar === open) {
        e.preventDefault();
        ta.setSelectionRange(start + 1, start + 1);
        ctrl.refresh();
        return;
      }

      if (hasSel) {
        e.preventDefault();
        const selected = val.slice(start, end);
        applyEdit(ta, start, end, open + selected + close, start + 1, end + 1);
        ctrl.refresh();
        return;
      }

      const isQuote = open === '"' || open === "'";
      if (isQuote) {
        // Avoid auto-closing single quote inside words/C++ digit separators like 1'000
        if (open === "'" && isIdentChar(prevChar)) return;
        if (isIdentChar(nextChar) || nextChar === open) return;
        e.preventDefault();
        applyEdit(ta, start, end, open + close, start + 1, start + 1);
        ctrl.refresh();
        return;
      }

      // Opening bracket: auto-close when followed by whitespace, EOL, or closing punctuation
      if (!nextChar || /[\s)\]},;:]/.test(nextChar)) {
        e.preventDefault();
        applyEdit(ta, start, end, open + close, start + 1, start + 1);
        ctrl.refresh();
        return;
      }
    }

    // 7. Skip-over closing bracket if already present at cursor
    if (!hasSel && !mod && !e.altKey && CLOSE_TO_OPEN[e.key]) {
      if (val[start] === e.key) {
        e.preventDefault();
        ta.setSelectionRange(start + 1, start + 1);
        ctrl.refresh();
        return;
      }
    }

    // 8. Paired Backspace between empty {}, (), [], "", ''
    if (e.key === 'Backspace' && !hasSel && !mod && !e.altKey && start > 0) {
      const prevChar = val[start - 1];
      const nextChar = val[start] || '';
      if (OPEN_TO_CLOSE[prevChar] && OPEN_TO_CLOSE[prevChar] === nextChar) {
        e.preventDefault();
        applyEdit(ta, start - 1, start + 1, '', start - 1, start - 1);
        ctrl.refresh();
      }
    }
  }

  function formatLangLabel(lang) {
    return lang === 'js' ? 'JavaScript' : 'C++';
  }

  function attach(ta, opts) {
    if (!ta) return null;
    if (ta.__dsaIDE) {
      if (opts && opts.lang) ta.__dsaIDE.setLanguage(opts.lang);
      if (opts && typeof opts.onRun === 'function') ta.__dsaIDE.opts.onRun = opts.onRun;
      ta.__dsaIDE.refresh();
      return ta.__dsaIDE;
    }

    const config = Object.assign({
      lang: 'cpp',
      resizable: false,
      fillHeight: false,
      compact: false,
      onRun: null,
      showStatusBar: true
    }, opts || {});

    const parent = ta.parentNode;
    if (!parent) return null;

    // Build wrapper shell preserving exact position of `ta`
    const shell = document.createElement('div');
    shell.className = 'dsa-ide-shell' +
      (config.fillHeight ? ' is-fill' : '') +
      (config.resizable ? ' is-resizable' : '') +
      (config.compact ? ' is-compact' : '');

    const main = document.createElement('div');
    main.className = 'dsa-ide-main';

    const gutter = document.createElement('div');
    gutter.className = 'dsa-ide-gutter';
    gutter.setAttribute('aria-hidden', 'true');

    const surface = document.createElement('div');
    surface.className = 'dsa-ide-surface';

    const lineHl = document.createElement('div');
    lineHl.className = 'dsa-ide-line-hl';
    lineHl.setAttribute('aria-hidden', 'true');

    const pre = document.createElement('pre');
    pre.className = 'dsa-ide-highlight';
    pre.setAttribute('aria-hidden', 'true');

    const codeEl = document.createElement('code');
    codeEl.className = 'dsa-ide-code';
    pre.appendChild(codeEl);

    parent.insertBefore(shell, ta);

    // Strip any inline min-height on resizable wrapper onto `.dsa-ide-main` so gutter matches height
    if (ta.style.minHeight) {
      main.style.minHeight = ta.style.minHeight;
      ta.style.minHeight = '';
    }
    ta.setAttribute('spellcheck', 'false');
    ta.setAttribute('autocomplete', 'off');
    ta.setAttribute('autocorrect', 'off');
    ta.setAttribute('autocapitalize', 'off');
    ta.setAttribute('wrap', 'off');
    ta.classList.add('dsa-ide-textarea');
    ta.dataset.dsaIdeReady = '1';

    surface.appendChild(lineHl);
    surface.appendChild(pre);
    surface.appendChild(ta);
    main.appendChild(gutter);
    main.appendChild(surface);
    shell.appendChild(main);

    let statusLang = null;
    let statusBr = null;
    let statusPos = null;
    if (config.showStatusBar) {
      const sb = document.createElement('div');
      sb.className = 'dsa-ide-statusbar';
      sb.innerHTML =
        `<span class="dsa-ide-sb-left">` +
          `<span class="dsa-ide-lang-pill">${formatLangLabel(config.lang)}</span>` +
          `<span class="dsa-ide-br-status"></span>` +
        `</span>` +
        `<span class="dsa-ide-sb-right">` +
          `<span class="dsa-ide-pos">Ln 1, Col 1</span>` +
          `<span class="dsa-ide-indent-lbl">Spaces: 2</span>` +
        `</span>`;
      shell.appendChild(sb);
      statusLang = sb.querySelector('.dsa-ide-lang-pill');
      statusBr = sb.querySelector('.dsa-ide-br-status');
      statusPos = sb.querySelector('.dsa-ide-pos');
    }

    let lastCode = null;
    let lastLang = null;
    let lastAnalysis = null;
    let lastLineCount = -1;
    let lastActiveLine = -1;
    let lastErrKey = '';
    let metrics = { lh: 21, padTop: 12 };

    function measureMetrics() {
      const cs = global.getComputedStyle(ta);
      const lh = parseFloat(cs.lineHeight);
      const pt = parseFloat(cs.paddingTop);
      if (Number.isFinite(lh) && lh > 0) metrics.lh = lh;
      if (Number.isFinite(pt) && pt >= 0) metrics.padTop = pt;
    }

    function syncScroll() {
      pre.scrollTop = ta.scrollTop;
      pre.scrollLeft = ta.scrollLeft;
      gutter.scrollTop = ta.scrollTop;
      if (lastActiveLine >= 1) {
        lineHl.style.top = `${Math.round(metrics.padTop + (lastActiveLine - 1) * metrics.lh - ta.scrollTop)}px`;
        lineHl.style.height = `${metrics.lh}px`;
      }
    }

    function syncGutter(lineCount, activeLine, errorLines) {
      const errKey = errorLines.size ? [...errorLines].sort((a, b) => a - b).join(',') : '';
      if (lineCount === lastLineCount && activeLine === lastActiveLine && errKey === lastErrKey) {
        return;
      }
      lastLineCount = lineCount;
      lastActiveLine = activeLine;
      lastErrKey = errKey;

      const arr = [];
      for (let ln = 1; ln <= lineCount; ln++) {
        const cls =
          (ln === activeLine ? ' is-active' : '') +
          (errorLines.has(ln) ? ' has-br-err' : '');
        arr.push(`<div class="dsa-ide-ln${cls}">${ln}</div>`);
      }
      gutter.innerHTML = arr.join('');
    }

    function refresh() {
      if (!ta.isConnected) return;
      const code = ta.value;
      const lang = config.lang || 'cpp';
      if (code !== lastCode || lang !== lastLang || !lastAnalysis) {
        lastCode = code;
        lastLang = lang;
        lastAnalysis = analyzeCode(code, lang);
      }

      measureMetrics();
      const caret = typeof ta.selectionStart === 'number' ? ta.selectionStart : 0;
      const { line, col } = getLineCol(code, caret);
      const lineCount = code.split('\n').length;
      const activeBr = findActiveBracket(code, caret, lastAnalysis.matchMap, lastAnalysis.unmatched);

      codeEl.innerHTML = renderHighlightedHTML(code, lastAnalysis, activeBr);
      syncGutter(lineCount, line, lastAnalysis.errorLines);
      syncScroll();

      if (statusLang) statusLang.textContent = formatLangLabel(lang);
      if (statusPos) statusPos.textContent = `Ln ${line}, Col ${col}`;
      if (statusBr) {
        if (activeBr) {
          statusBr.textContent = activeBr.ok ? `✓ ${activeBr.label}` : `⚠ ${activeBr.label}`;
          statusBr.className = `dsa-ide-br-status ${activeBr.ok ? 'is-ok' : 'is-err'}`;
        } else if (lastAnalysis.unmatched.size > 0) {
          statusBr.textContent = `⚠ ${lastAnalysis.unmatched.size} dấu ngoặc chưa khớp`;
          statusBr.className = 'dsa-ide-br-status is-err';
        } else {
          statusBr.textContent = '';
          statusBr.className = 'dsa-ide-br-status';
        }
      }
    }

    let undoStack = [{ v: ta.value, ss: ta.selectionStart || 0, se: ta.selectionEnd || 0 }];
    let redoStack = [];
    let lastSnapTs = 0;

    function pushUndo(v, ss, se, force) {
      const top = undoStack[undoStack.length - 1];
      if (top && top.v === v) {
        top.ss = ss;
        top.se = se;
        return;
      }
      const now = Date.now();
      const sameLineCount = top && (v.split('\n').length === top.v.split('\n').length);
      if (!force && top && sameLineCount && now - lastSnapTs < 450 && Math.abs(v.length - top.v.length) <= 2 && undoStack.length > 1) {
        // Coalesce rapid single-character typing on the same line into one undo step
        top.v = v;
        top.ss = ss;
        top.se = se;
        lastSnapTs = now;
        redoStack = [];
        return;
      }
      undoStack.push({ v, ss, se });
      if (undoStack.length > 120) undoStack.shift();
      lastSnapTs = now;
      redoStack = [];
    }

    function applyHistorySnap(snap) {
      ctrl._suppressSnap = true;
      ta.value = snap.v;
      const len = snap.v.length;
      ta.setSelectionRange(Math.min(snap.ss, len), Math.min(snap.se, len));
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      ctrl._suppressSnap = false;
      refresh();
    }

    const ctrl = {
      opts: config,
      shell,
      textarea: ta,
      _suppressSnap: false,
      _suppressEnterUntil: 0,
      _pushUndo: pushUndo,
      _undo() {
        if (undoStack.length <= 1) return false;
        const cur = undoStack.pop();
        redoStack.push(cur);
        applyHistorySnap(undoStack[undoStack.length - 1]);
        return true;
      },
      _redo() {
        if (!redoStack.length) return false;
        const next = redoStack.pop();
        undoStack.push(next);
        applyHistorySnap(next);
        return true;
      },
      refresh() {
        refresh();
        // Sync history root when value was replaced externally (e.g. Reset / Switch problem)
        const top = undoStack[undoStack.length - 1];
        if (!ctrl._suppressSnap && top && ta.value !== top.v) {
          undoStack = [{ v: ta.value, ss: ta.selectionStart || 0, se: ta.selectionEnd || 0 }];
          redoStack = [];
        }
      },
      setLanguage(nextLang) {
        config.lang = nextLang === 'js' ? 'js' : 'cpp';
        refresh();
      }
    };

    ta.__dsaIDE = ctrl;

    ta.addEventListener('keydown', (e) => handleIdeKeydown(e, ta, ctrl));
    ta.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey && Date.now() < ctrl._suppressEnterUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    });
    ta.addEventListener('beforeinput', (e) => {
      if (Date.now() < ctrl._suppressEnterUntil && (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph' || e.data === '\n')) {
        e.preventDefault();
        ctrl._suppressEnterUntil = 0;
      }
    });
    ta.addEventListener('input', () => {
      if (!ctrl._suppressSnap) {
        pushUndo(ta.value, ta.selectionStart || 0, ta.selectionEnd || 0, false);
      }
      refresh();
    });
    ta.addEventListener('scroll', syncScroll, { passive: true });
    ta.addEventListener('keyup', refresh);
    ta.addEventListener('mouseup', refresh);
    ta.addEventListener('focus', () => {
      shell.classList.add('is-focused');
      refresh();
    });
    ta.addEventListener('blur', () => {
      shell.classList.remove('is-focused');
    });

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => {
        measureMetrics();
        syncScroll();
      });
      ro.observe(ta);
      ro.observe(main);
    }

    // Initial paint (and re-measure after layout settles when opening hidden overlay)
    refresh();
    requestAnimationFrame(refresh);
    return ctrl;
  }

  function refreshEl(ta) {
    if (ta && ta.__dsaIDE) ta.__dsaIDE.refresh();
  }

  function setLanguage(ta, lang) {
    if (ta && ta.__dsaIDE) ta.__dsaIDE.setLanguage(lang);
  }

  global.DSACodeIDE = {
    attach,
    refresh: refreshEl,
    setLanguage,
    _analyzeCode: analyzeCode
  };
})(window);
