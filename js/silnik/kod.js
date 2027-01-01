/* CappyPlagiat – kod: podział na tokeny, nazwy zadeklarowane w projekcie, metody, komentarze. To nie jest pełne drzewo składni (AST). © 2027 CappySoft.pl, licencja MIT */
CP.modul(function (G, CP) {
  'use strict';
  const K = CP.kod = {}, S = s => new Set(s.split(' '));
  const WSP = 'if else for while do switch case default break continue return try catch finally throw throws new in is as null true false this base super class struct enum interface extends implements void int long short byte char float double bool boolean string decimal object var let const async await yield static public private protected internal final abstract override virtual sealed readonly get set', POMIN = S('public private protected internal static final readonly sealed async open override virtual abstract export default inline pub mut unsigned signed volatile transient synchronized suspend lateinit');
  const C = { l: ['//'], b: [['/*', '*/']], s: `"'` };
  const J = {
    cs: { ...C, kw: WSP + ' foreach using namespace out ref params typeof sizeof lock checked unchecked unsafe record when where partial nameof goto uint ulong ushort sbyte dynamic', imp: /^[ \t]*(global )?using\s+(static\s+)?[\w.= <>]+;|^[ \t]*namespace\s+[\w.]+\s*;?|^[ \t]*#(region|endregion|nullable|pragma)\b.*/gm, v: true },
    java: { ...C, kw: WSP + ' import package instanceof native assert strictfp record permits', imp: /^[ \t]*(import|package)\s+[\w.* ]+;/gm, tri: ['"""'] },
    kt: { ...C, kw: WSP + ' fun val when object companion data sealed inner by constructor init typealias reified operator infix out vararg', imp: /^[ \t]*(import|package)\s+[\w.*` ]+$/gm, tri: ['"""'], f: S('fun') },
    scala: { ...C, kw: WSP + ' def val trait object match with lazy implicit given type', imp: /^[ \t]*(import|package)\s+.+$/gm, tri: ['"""'], f: S('def') },
    groovy: { ...C, kw: WSP + ' def', imp: /^[ \t]*(import|package)\s+.+$/gm, tri: ['"""', "'''"] },
    js: { ...C, s: '"\'`', kw: WSP + ' function typeof instanceof delete undefined of from type number any unknown never keyof declare namespace debugger with', imp: /^[ \t]*import\s[^;\n]*?from\s*['"][^'"\n]*['"];?|^[ \t]*import\s*['"][^'"\n]*['"];?|^[ \t]*import\s*\{[^}]*\}\s*from\s*['"][^'"\n]*['"];?|^.*\brequire\(['"][^'"\n]*['"]\)[^\n]*$|^\s*['"]use \w+['"];?/gm },
    c: { ...C, kw: WSP + ' namespace using template typename operator friend inline typedef union extern auto register sizeof goto delete nullptr constexpr unsigned signed cout cin endl std printf scanf', imp: /^[ \t]*#\s*(include|pragma|ifndef|endif)\b.*$|^[ \t]*using\s+namespace\s+\w+\s*;/gm },
    rs: { l: ['//'], b: C.b, s: '"', kw: WSP + ' fn let mut match impl trait struct mod use pub where loop self Self ref move dyn unsafe type i32 i64 u32 u64 usize f32 f64 str', imp: /^[ \t]*(use|mod)\s+[^;{]+(\{[^}]*\})?;/gm, f: S('fn') },
    go: { ...C, s: '"\'`', kw: WSP + ' func package import type map chan go defer select range fallthrough nil struct int32 int64 float64 error', imp: /^[ \t]*package\s+\w+|^[ \t]*import\s+(\([^)]*\)|"[^"]*")/gm, f: S('func') },
    zig: { l: ['//'], b: [], s: `"'`, kw: WSP + ' fn pub const comptime defer errdefer orelse usingnamespace', f: S('fn') },
    swift: { ...C, kw: WSP + ' func let guard protocol extension where nil self Self inout mutating weak lazy some', imp: /^[ \t]*import\s+\w+/gm, tri: ['"""'], f: S('func') },
    dart: { ...C, kw: WSP + ' dynamic late required mixin with factory typedef library part num List Map', imp: /^[ \t]*(import|export|part)\s+['"][^;]*;/gm, tri: ['"""', "'''"] },
    php: { l: ['//', '#'], b: C.b, s: `"'`, kw: WSP + ' function echo foreach as isset unset array use namespace require include require_once include_once endif endforeach endwhile fn global print elseif', ci: true, imp: /^[ \t]*(use|namespace)\s+[\w\\ ,{}]+;/gm, f: S('function') },
    objc: { l: ['//', '%'], b: C.b, s: `"'`, kw: WSP + ' self nil id end function elseif otherwise global' },
    gd: { l: ['#'], b: [], s: `"'`, kw: 'if elif else for while match break continue pass return class extends func var const signal enum static in and or not null true false self await int float String bool', tri: ['"""'], f: S('func'), w: true },
    py: { l: ['#'], b: [], s: `"'`, kw: 'if elif else for while break continue pass return class def lambda try except finally raise with as import from in is and or not None True False global nonlocal yield async await del assert self match case print input range len int float str list dict set bool', imp: /^[ \t]*(from\s+[\w.]+\s+import\s+(\([^)]*\)|[^\n]+)|import\s+[^\n]+)$/gm, tri: ['"""', "'''"], f: S('def'), w: true },
    rb: { l: ['#'], b: [['=begin', '=end']], s: `"'`, kw: 'if elsif else unless case when while until for in do end def class module return break next begin rescue ensure raise yield self nil true false and or not puts print gets', imp: /^[ \t]*require(_relative)?\b.*$/gm },
    lua: { l: ['--'], b: [['--[[', ']]']], s: `"'`, kw: 'if then else elseif end for while do repeat until function local return break nil true false and or not in' },
    pl: { l: ['#'], b: [], s: `"'`, kw: 'if elsif else unless for foreach while until do sub my our local return last next use print die', imp: /^[ \t]*use\s+.*$/gm, f: S('sub') },
    sh: { l: ['#'], b: [], s: `"'`, kw: 'if then elif else fi for while until do done case esac in function return break continue echo read exit local export' },
    ps: { l: ['#'], b: [['<#', '#>']], s: `"'`, ci: true, kw: 'if elseif else for foreach while do until switch function param return break continue try catch finally throw in', f: S('function') },
    bat: { l: ['::', 'rem '], b: [], s: '"', ci: true, kw: 'if else for do in goto call set echo exit pause not exist equ neq lss leq gtr geq' },
    vb: { l: ["'"], b: [], s: '"', ci: true, kw: 'if then else elseif end for each next while wend do loop until select case sub function class module dim as new return exit try catch finally throw public private protected friend shared byval byref integer string double boolean decimal single long object not and or andalso orelse is nothing true false me with handles property get set imports', imp: /^[ \t]*Imports\s+.*$/gim },
    fs: { l: ['//'], b: [['(*', '*)']], s: '"', kw: 'let rec in if then else elif match with fun function type module open mutable for while do to return yield try finally raise new true false null and or not of', imp: /^[ \t]*open\s+.*$/gm },
    sql: { l: ['--'], b: C.b, s: `'"`, ci: true, kw: 'select from where insert into values update set delete create table alter drop primary key foreign references not null default unique index view join inner left right outer full on group by having order asc desc limit top distinct union all as and or in like between is exists case when then else end count sum avg min max int integer varchar char text date datetime decimal float boolean auto_increment identity constraint check procedure function trigger begin declare return returns if while database use grant' },
    r: { l: ['#'], b: [], s: `"'`, kw: 'if else for while repeat function return break next in TRUE FALSE NULL NA', imp: /^[ \t]*(library|require)\(.*$/gm }, jl: { l: ['#'], b: [['#=', '=#']], s: '"', kw: 'if elseif else for while function end return break continue begin let do try catch finally struct mutable module in true false nothing', imp: /^[ \t]*(using|import)\s+.*$/gm },
    ex: { l: ['#'], b: [], s: `"'`, kw: 'def defp defmodule do end if else case cond fn when with for in and or not true false nil unless raise', tri: ['"""'] }, hs: { l: ['--'], b: [['{-', '-}']], s: '"', kw: 'let in where if then else case of do data type class instance module import deriving newtype', imp: /^import\s+.*$/gm },
    pas: { l: ['//'], b: [['{', '}'], ['(*', '*)']], s: "'", ci: true, kw: 'program unit uses interface implementation begin end if then else for to downto do while repeat until case of var const type record array function procedure class integer real string boolean char true false nil not and or div mod write writeln read readln', imp: /^[ \t]*(program|unit|uses)\b[^;]*;/gim }, cob: { l: ['*>'], b: [], s: `"'`, ci: true, kw: 'identification program-id data working-storage section procedure division perform until varying move to add subtract multiply divide giving compute if else end-if display accept stop run pic value from by' }
  };
  const esc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  for (const j of Object.values(J)) {
    j.KW = S(j.ci ? j.kw.toLowerCase() : j.kw); const C1 = [...j.b.map(([a, b]) => `${esc(a)}[\\s\\S]*?(?:${esc(b)}|$)`), ...j.l.map(x => (x === 'rem ' ? '\\brem\\s' : x === '%' ? '(?<![%\\w)\\d\\s])%(?![=sdifu\\d])|^[ \\t]*%' : esc(x)) + '[^\\n]*')], Sx = [...(j.v ? ['\\$?@\\$?"(?:[^"]|"")*"'] : []), ...(j.tri || []).map(t => `${t}[\\s\\S]*?(?:${t}|$)`), ...[...j.s].map(q => q === '`' ? '`(?:\\\\[\\s\\S]|[^`\\\\])*`' : `${q}(?:\\\\.|[^${q}\\\\\\n])*(?:${q}|(?=\\n)|$)`)];
    j.R = new RegExp(`(?<k>${C1.join('|')})|(?<s>${Sx.join('|')})|(?<n>\\b(?:0[xXbB][\\da-fA-F_]+|\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)\\w*)|(?<i>[\\p{L}_$][\\p{L}\\p{N}_$]*)|(?<o>=>|->|\\+\\+|--|&&|\\|\\||[+\\-*/%=!<>]=|<<|>>|::|\\?\\?|[^\\s\\p{L}\\p{N}])`, 'gum');
  }
  const TYPY = S('int long short byte char float double bool boolean string String decimal object var let const val auto uint ulong num dynamic number any i32 i64 u32 u64 usize f32 f64 Int Long Double Float Boolean Integer integer real single');
  const pusto = s => s.replace(/[^\n]/g, ' ');
  /* Jeden fragment kodu → tokeny { t: rodzaj, w: napis, a, b } i zebrane komentarze oraz napisy */
  const leks = (txt, j, od, o) => {
    const L = J[j]; if (L.imp) txt = txt.replace(L.imp, pusto); const W = []; let m; L.R.lastIndex = 0;
    while ((m = L.R.exec(txt))) {
      const g = m.groups, a = m.index + od, w = m[0]; if (!w) { L.R.lastIndex++; continue; }
      if (g.k !== undefined) { o.kom.push({ w, a, b: a + w.length }); continue; }
      if (g.s !== undefined) { if (L.w && /^("""|''')/.test(w) && (!W.length || W.at(-1).w === ':' || txt.slice(txt.lastIndexOf('\n', m.index) + 1, m.index).trim() === '')) { o.kom.push({ w, a, b: a + w.length }); continue; } W.push({ t: 's', w, a, b: a + w.length }); o.nap.push({ w: w.replace(/^[$@]*["'`]+|["'`]+$/g, ''), a, b: a + w.length }); } else if (g.n !== undefined) W.push({ t: 'n', w, a, b: a + w.length }); else if (g.i !== undefined) { const q = L.ci ? w.toLowerCase() : w; W.push({ t: L.KW.has(q) && !(j === 'php' && txt[m.index - 1] === '$') ? 'k' : 'i', w: q, a, b: a + w.length }); } else W.push({ t: 'o', w, a, b: a + w.length });
    }
    /* nazwy zadeklarowane w tym pliku: zmienne, parametry, metody, klasy */
    const D = o.dekl; for (let i = 0; i < W.length; i++) {
      const x = W[i]; if (x.t !== 'i') continue; const p = W[i - 1], n = W[i + 1], pw = p ? p.w : '', nw = n ? n.w : '';
      if (pw === '.' || pw === '->' || pw === '::') continue;
      if (j === 'php' && txt[x.a - od - 1] === '$' || j === 'ps' && pw === '$') D.add(x.w); else if (p && p.t === 'k' && (TYPY.has(pw) || /^(class|struct|enum|interface|record|trait|object|module|def|defp|function|func|fun|fn|sub|procedure|for|dim|local|my|our|signal|type|data|mut|each|foreach|as|static|void|program|typename|table|into|lambda|set)$/.test(pw))) D.add(x.w); else if (p && (p.t === 'i' || pw === '>' || pw === ']' || pw === '?' || pw === '*' && /^[;,=)]$/.test(nw)) && /^[;,=)({[:]$|^in$/.test(nw) && (p.t === 'i' || /^(>|\]|\?|\*)$/.test(pw)) && j !== 'sql') D.add(x.w); else if (nw === '=' || nw === ':=' || nw === ':' && (pw === '(' || pw === ',')) D.add(x.w); else if (nw === '=>') D.add(x.w); else if (/^(py|gd|js|rb|lua|hs|jl|r)$/.test(j) && (pw === '(' || pw === ',') && (nw === ',' || nw === ')' || nw === '=')) { let q = i, g = 0; while (q-- > 0 && i - q < 60) { if (W[q].w === ')') g++; else if (W[q].w === '(') { if (!g) break; g--; } } const z = W[q - 2], y = W[q - 1]; if (z && /^(def|function|func)$/.test(z.w) || y && y.w === 'function') D.add(x.w); else if (j === 'js') { let e = i, h = 0; while (e < W.length && e - i < 60) { if (W[e].w === '(') h++; else if (W[e].w === ')') { if (!h) break; h--; } e++; } if (W[e + 1] && W[e + 1].w === '=>') D.add(x.w); } } else if (/^(py|gd|js)$/.test(j) && (pw === ',' && nw === 'in' || pw === ',' && nw === '=')) D.add(x.w);
    }
    for (let i = 0; i < W.length; i++) if (j === 'sql' && W[i].t === 'i') D.add(W[i].w);
    metody(W, j, o, txt, od); return W;
  };
  const STER = S('if for while switch catch foreach using lock return new sizeof typeof fixed do else when with synchronized function match guard elseif base this super self');
  const metody = (W, j, o, txt, od) => {
    const L = J[j]; if (/^(rb|lua|pl|sh|bat|vb|fs|sql|r|jl|ex|hs|pas|cob|objc)$/.test(j)) return;
    for (let i = 0; i < W.length - 3; i++) {
      const x = W[i]; if (x.t === 'o' || x.t === 's' || x.t === 'n' || STER.has(x.w)) continue; const p = W[i - 1]; if (L.f && !(p && (L.f.has(p.w) || j === 'go' && p.w === ')')) || p && (p.w === '.' || p.w === 'new')) continue;
      let q = i + 1, strz = false; if (j === 'js' && W[q].w === '=' ) { q++; if (W[q] && W[q].w === 'async') q++; if (W[q] && W[q].w === 'function') q++; else strz = true; } else if (W[q].w === '<') { let g = 0, zam = false; while (q < W.length && q - i < 30 && !/^[;(){}]$/.test(W[q].w)) { if (W[q].w === '<') g++; else if (W[q].w === '>' && !--g) { q++; zam = true; break; } q++; } if (!zam) continue; }
      if (!W[q] || W[q].w !== '(') continue; let g = 0, e = q; for (; e < W.length && e - q < 400; e++) { if (W[e].w === '(') g++; else if (W[e].w === ')' && !--g) break; } if (g) continue; let c = e + 1;
      if (L.w) { while (c < W.length && W[c].w !== ':' && c - e < 15) c++; if (!W[c] || W[c].w !== ':') continue; const kol = a => { const l = txt.lastIndexOf('\n', a - od - 1) + 1; return txt.slice(l, a - od).trim() === '' ? a - od - l : -1; }, ws = kol(p.a); let k = c + 1; while (k < W.length) { const z = kol(W[k].a); if (z >= 0 && z <= Math.max(ws, 0) && !/^[)\]}]$/.test(W[k].w)) break; k++; } o.met.push({ n: x.w, a: x.a, od: W[c].b, b: W[k - 1].b }); continue; }
      while (c < W.length && c - e < 16 && !/^[{;}=]$/.test(W[c].w) && !(W[c].w === '=>' && !strz)) c++; if (strz && !(W[e + 1] && W[e + 1].w === '=>')) continue; if (!W[c] || W[c].w !== '{') continue; g = 0; let k = c; for (; k < W.length; k++) { if (W[k].w === '{') g++; else if (W[k].w === '}' && !--g) break; } if (k >= W.length) k = W.length - 1; o.met.push({ n: x.w, a: x.a, od: W[c].b, b: W[k].b });
    }
  };
  /* ---------- HTML, XML i CSS ---------- */
  const html = (t, czesci) => {
    const W = [], R = /<!--([\s\S]*?)(?:-->|$)|<(script|style)\b([^>]*)>([\s\S]*?)(?:<\/\2\s*>|$)|<(\/?)([\w:-]+)((?:"[^"]*"|'[^']*'|[^>"']){0,4000})>|[\p{L}\p{N}]+/giu; let m;
    while ((m = R.exec(t))) { const a = m.index, b = a + m[0].length; if (m[1] !== undefined) czesci.kom.push({ w: m[0], a, b }); else if (m[2]) { const p = a + m[0].indexOf('>') + 1; W.push({ t: 'k', w: '<' + m[2].toLowerCase(), a, b: p }); if (m[4].trim()) czesci.inne.push({ j: m[2].toLowerCase() === 'style' ? 'css' : 'js', t: m[4], od: p }); } else if (m[6]) { if (m[5]) continue; W.push({ t: 'k', w: '<' + m[6].toLowerCase(), a, b: a + 1 + m[6].length }); atrybuty(m[7], a + 1 + m[6].length, W); } else W.push({ t: 'k', w: CP.tekst.slowo(m[0]), a, b }); } return W;
  };
  const atrybuty = (s, od, W, xm) => { const R = /([\w:@.#*()[\]-]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+))?/g; let m; while ((m = R.exec(s))) { if (/^xmlns|^(mc|d):|^tools:/.test(m[1])) continue; const a = od + m.index; W.push({ t: 'k', w: '@' + (xm ? m[1] : m[1].toLowerCase()), a, b: a + m[1].length }); if (m[2]) W.push({ t: 's', w: m[2].slice(0, 200), a: a + m[0].length - m[2].length, b: a + m[0].length }); } };
  const xml = (t, o) => { const W = [], R = /<!--([\s\S]*?)(?:-->|$)|<[?!][^>]*>|<(\/?)([\w:.-]+)((?:"[^"]*"|'[^']*'|[^>"']){0,4000})>|([^<\s][^<]*)/g; let m; while ((m = R.exec(t))) { const a = m.index, b = a + m[0].length; if (m[1] !== undefined) o.kom.push({ w: m[0], a, b }); else if (m[3]) { if (m[2]) { W.push({ t: 'o', w: '</', a, b }); continue; } W.push({ t: 'k', w: '<' + m[3], a, b: a + 1 + m[3].length }); atrybuty(m[4], a + 1 + m[3].length, W, true); } else if (m[5]) W.push({ t: 's', w: m[5].trim(), a, b }); } return W; };
  const css = (t, od, o) => { const W = [], R = /\/\*([\s\S]*?)(?:\*\/|$)|^[ \t]*\/\/[^\n]*|"[^"\n]*"|'[^'\n]*'|[.#][\w-]+|@[\w-]+|-?\d*\.?\d+[a-z%]*|#[\da-f]{3,8}\b|[-\w]+|[{}:;,>+~()]/gim; let m; while ((m = R.exec(t))) { const a = od + m.index, b = a + m[0].length, w = m[0]; if (/^\s*\/[*/]/.test(w)) o.kom.push({ w, a, b }); else if (/^["']/.test(w)) W.push({ t: 's', w, a, b }); else if (/^[.#]/.test(w)) { W.push({ t: 'i', w, a, b }); o.dekl.add(w); } else if (/^-?\.?\d/.test(w)) W.push({ t: 'n', w, a, b }); else if (w !== ';' && w !== ',') W.push({ t: 'k', w: w.toLowerCase(), a, b }); } return W; };
  const php = (t, o) => { const R = /<\?(?:php|=)?([\s\S]*?)(?:\?>|$)/gi; let m, W = [], h = ''; const cz = { ...o, inne: [] }; h = t.replace(R, pusto); for (const x of html(h, cz)) W.push({ g: 'html', ...x }); for (const q of cz.inne) o.inne.push(q); while ((m = R.exec(t))) for (const x of leks(m[1], 'php', m.index + m[0].indexOf(m[1], 2), o)) W.push({ g: 'php', ...x }); return W; };

  /* Plik z kodem → { S: { grupa: tokeny }, kom, nap, met, dekl } */
  K.analizuj = (t, j) => {
    const o = { kom: [], nap: [], met: [], dekl: new Set(), inne: [] }, Sg = {}, d = (g, W) => { if (W.length) Sg[g] = (Sg[g] || []).concat(W); };
    if (j === 'html') d('html', html(t, o)); else if (j === 'xml') d('xml', xml(t, o)); else if (j === 'css') d('css', css(t, 0, o)); else if (j === 'php') { const W = php(t, o); d('html', W.filter(x => x.g === 'html')); d('php', W.filter(x => x.g === 'php')); } else if (J[j]) d(j, leks(t, j, 0, o)); else d('konfig', [...t.matchAll(/[\p{L}\p{N}_.-]+/gu)].map(m => ({ t: 'k', w: m[0], a: m.index, b: m.index + m[0].length })));
    for (const q of o.inne) d(q.j, q.j === 'css' ? css(q.t, q.od, o) : leks(q.t, 'js', q.od, o)); return { S: Sg, kom: o.kom, nap: o.nap, met: o.met, dekl: o.dekl };
  };
  /* Zapis tokenu: nazwy z projektu, liczby i napisy tracą treść, modyfikatory i średniki znikają. Długie listy danych są skracane. */
  K.normalizuj = (W, D) => {
    const o = []; let lit = 0; for (const x of W) {
      if (x.w === ';' || x.t === 'k' && POMIN.has(x.w)) continue; const q = x.t === 'i' ? D.has(x.w) ? 'I' : x.w : x.t === 'n' ? 'N' : x.t === 's' ? 'S' : TYPY.has(x.w) ? 'TYP' : x.w;
      if (q === 'N' || q === 'S') lit++; else if (!/^[,\-()[\]{}]$/.test(q)) lit = 0; if (lit > 6) continue; o.push({ n: q, r: x.w, a: x.a, b: x.b });
    } return o;
  };
  K.kw = (j, w) => J[j] ? J[j].KW.has(w) || TYPY.has(w) : false;
});
