/* CappyPlagiat – odczyt plików: ZIP z limitami, DOCX, ODT, PPTX, ODP, XLSX, ODS, RTF, PDF, IPYNB i zwykły tekst. Nic nie jest uruchamiane. © 2027 CappySoft.pl, licencja MIT */
CP.modul(function (G, CP) {
  'use strict';
  const F = CP.formaty = {}, Blad = CP.Blad, MB = 1048576;
  const LIM = F.LIMITY = { plik: 200 * MB, razem: 500 * MB, wpisow: 30000, jeden: 80 * MB, tekst: 3 * MB, krotnosc: 300, obraz: 12 * MB };

  /* ---------- ZIP ---------- */
  const CP852 = { 0xa5: 'ą', 0x86: 'ć', 0xa9: 'ę', 0x88: 'ł', 0xe4: 'ń', 0xa2: 'ó', 0x98: 'ś', 0xab: 'ź', 0xbe: 'ż', 0xa4: 'Ą', 0x8f: 'Ć', 0xa8: 'Ę', 0x9d: 'Ł', 0xe3: 'Ń', 0xe0: 'Ó', 0x97: 'Ś', 0x8d: 'Ź', 0xbd: 'Ż' };
  const nazwa = (b, utf) => { try { return new TextDecoder('utf-8', { fatal: !utf }).decode(b); } catch { return [...b].map(c => c < 128 ? String.fromCharCode(c) : CP852[c] || '_').join(''); } };
  /* ścieżka bez wychodzenia poza archiwum */
  F.sciezka = s => { const w = []; for (const c of s.replace(/\\/g, '/').split('/')) { if (!c || c === '.' || /^[a-z]:$/i.test(c)) continue; if (c === '..') return null; w.push(c.replace(/[\u0000-\u001f]/g, '')); } return w.join('/') || null; };
  F.spisZip = b => {
    const dv = new DataView(b.buffer, b.byteOffset, b.byteLength); let e = -1;
    for (let i = b.length - 22; i >= Math.max(0, b.length - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Blad('zip-uszkodzony');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const W = [];
    if (n === 0xffff || p === 0xffffffff) throw new Blad('zip64');
    if (n > LIM.wpisow) throw new Blad('zip-wpisy');
    for (let k = 0; k < n; k++) {
      if (p + 46 > b.length || dv.getUint32(p, true) !== 0x02014b50) throw new Blad('zip-uszkodzony');
      const fl = dv.getUint16(p + 8, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), sur = nazwa(b.subarray(p + 46, p + 46 + nl), fl & 2048);
      const w = { met: dv.getUint16(p + 10, true), spak: dv.getUint32(p + 20, true), roz: dv.getUint32(p + 24, true), od: dv.getUint32(p + 42, true), haslo: !!(fl & 1), s: F.sciezka(sur) };
      if (w.s === null) { if (/\.\./.test(sur)) W.pominiete = (W.pominiete || 0) + 1; } else if (!/[\\/]$/.test(sur)) W.push(w);
      p += 46 + nl + xl + cl;
    }
    return W;
  };
  /* Rozpakowanie liczy bajty w locie, więc fałszywy rozmiar w nagłówku nie pomoże bombie. */
  F.rozpakuj = async (b, w, licz = { suma: 0 }) => {
    if (w.haslo) throw new Blad('zip-haslo');
    const dv = new DataView(b.buffer, b.byteOffset, b.byteLength); if (w.od + 30 > b.length || dv.getUint32(w.od, true) !== 0x04034b50) throw new Blad('zip-uszkodzony');
    const p = w.od + 30 + dv.getUint16(w.od + 26, true) + dv.getUint16(w.od + 28, true), d = b.subarray(p, p + w.spak);
    if (w.met === 0) { licz.suma += d.length; if (licz.suma > LIM.razem) throw new Blad('zip-bomba'); return d; }
    if (w.met !== 8) throw new Blad('zip-metoda');
    const cz = new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), K = []; let n = 0;
    try {
      for (; ;) { const { done, value } = await cz.read(); if (done) break; n += value.length; licz.suma += value.length; if (n > LIM.jeden || licz.suma > LIM.razem || n > 20 * MB && n > w.spak * LIM.krotnosc) { cz.cancel().catch(() => { }); throw new Blad('zip-bomba'); } K.push(value); }
    } catch (e) { throw e instanceof Blad ? e : new Blad('zip-uszkodzony'); }
    const o = new Uint8Array(n); let q = 0; for (const x of K) { o.set(x, q); q += x.length; } return o;
  };
  const TAB = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c; } return t; })();
  const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = TAB[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
  /* pliki: [{ s, b }] → Blob */
  F.zrobZip = async pliki => {
    const C = [], S = []; let od = 0;
    for (const { s, b: d0 } of pliki) {
      const n = new TextEncoder().encode(s), b = typeof d0 === 'string' ? new TextEncoder().encode(d0) : d0, sp = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()), met = sp.length < b.length ? 8 : 0, d = met ? sp : b, c = crc(b);
      const pole = (h, p) => { h.setUint16(p, 20, true); h.setUint16(p + 2, 2048, true); h.setUint16(p + 4, met, true); h.setUint16(p + 6, 0, true); h.setUint16(p + 8, 0x5c21, true); h.setUint32(p + 10, c, true); h.setUint32(p + 14, d.length, true); h.setUint32(p + 18, b.length, true); h.setUint16(p + 22, n.length, true); };
      const h = new DataView(new ArrayBuffer(30)), q = new DataView(new ArrayBuffer(46)); h.setUint32(0, 0x04034b50, true); pole(h, 4); q.setUint32(0, 0x02014b50, true); q.setUint16(4, 20, true); pole(q, 6); q.setUint32(42, od, true);
      C.push(h.buffer, n, d); S.push(q.buffer, n); od += 30 + n.length + d.length;
    }
    const roz = S.reduce((s, x) => s + (x.byteLength), 0), e = new DataView(new ArrayBuffer(22)); if (pliki.length > 65000 || od > 0xfffffff0) throw new Blad('za-duzo'); e.setUint32(0, 0x06054b50, true); e.setUint16(8, pliki.length, true); e.setUint16(10, pliki.length, true); e.setUint32(12, roz, true); e.setUint32(16, od, true);
    return new Blob([...C, ...S, e.buffer], { type: 'application/zip' });
  };

  /* ---------- tekst ---------- */
  F.naTekst = b => {
    if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder('utf-16le').decode(b); if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder('utf-16be').decode(b);
    let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { t = new TextDecoder('windows-1250').decode(b); } return t.replace(/\r\n?/g, '\n');
  };
  const ENC = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', oacute: 'ó', Oacute: 'Ó', ndash: '–', mdash: '—', bdquo: '„', rdquo: '”', ldquo: '“', hellip: '…', copy: '©' };
  const enc = F.encje = s => s.includes('&') ? s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (c, k) => { if (k[0] !== '#') return ENC[k] ?? c; const n = k[1] === 'x' || k[1] === 'X' ? parseInt(k.slice(2), 16) : +k.slice(1); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : c; }) : s;
  /* przejście po XML: cb(rodzaj, nazwa, atrybuty) dla '<', '>' i cb('t', tekst) */
  const xml = (s, cb) => { const R = /<!--[\s\S]*?-->|<!\[CDATA\[([\s\S]*?)\]\]>|<[?!][^>]*>|<(\/?)([\w:.-]+)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g; let m; while ((m = R.exec(s))) { if (m[3]) { if (m[2]) cb('>', m[3]); else { const z = m[4].endsWith('/'); cb('<', m[3], m[4]); if (z) cb('>', m[3]); } } else if (m[1] !== undefined) cb('t', m[1]); else if (m[5]) cb('t', enc(m[5])); } };
  const atr = (a, n) => { const m = new RegExp('(?:^|\\s)' + n + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')').exec(a || ''); return m ? enc(m[1] ?? m[2]) : ''; };
  const pole = (s, n) => { const m = new RegExp('<' + n + '(?:\\s[^>]*)?>([^<]*)</' + n + '>').exec(s || ''); return m ? enc(m[1]).trim() : ''; };
  const bud = () => { const o = { t: '', m: [], d(s) { o.t += s; }, nl() { if (o.t && !o.t.endsWith('\n')) o.t += '\n'; }, zn(n) { o.nl(); o.m.push([o.t.length, n]); } }; return o; };
  const pomijane = (nazwy, cb) => { const P = new Set(nazwy); let g = 0; return (k, n, a) => { if (k !== 't' && P.has(n)) { g += k === '<' ? 1 : -1; return; } if (!g) cb(k, n, a); }; };

  const docx = async z => {
    const o = bud(); let str = 1, w = false, stare = false; o.m.push([0, 1]);
    const cb = pomijane(['mc:Fallback', 'w:del', 'w:instrText', 'w:rPr', 'w:pPr', 'w:sectPr'], (k, n, a) => {
      if (k === 't') { if (w) o.d(n); } else if (n === 'w:t') w = k === '<'; else if (k === '<') { if (n === 'w:tab') o.d('\t'); else if (n === 'w:br' || n === 'w:cr') { if (/type="page"/.test(a || '')) o.zn(++str); else o.d('\n'); } else if (n === 'w:lastRenderedPageBreak') { stare = true; const p = o.t.length; if (!o.m.length || o.m.at(-1)[0] !== p) o.m.push([p, ++str]); } } else if (n === 'w:p') o.d('\n'); else if (n === 'w:tc') { o.t = o.t.replace(/\n$/, '') + '\t'; } else if (n === 'w:tr') o.nl();
    });
    xml(await z.t('word/document.xml', true), cb); const p = await z.t('word/footnotes.xml'); if (p) { o.nl(); xml(p, cb); }
    void stare; return { t: o.t, m: str > 1 ? o.m : [], typ: 'str' };
  };
  const odf = async z => {
    const mt = await z.t('mimetype') || '', o = bud(), ark = /spreadsheet/.test(mt), pre = /presentation/.test(mt); let n1 = 0, w = 0;
    xml(await z.t('content.xml', true), pomijane(['office:annotation', 'text:tracked-changes', 'presentation:notes', 'office:automatic-styles', 'office:font-face-decls'], (k, n, a) => {
      if (k === 't') { if (w) o.d(n); } else if (n === 'text:p' || n === 'text:h') { if (k === '<') w++; else { w--; o.d(ark ? '\t' : '\n'); } } else if (k === '<') { if (n === 'text:s') o.d(' '.repeat(Math.min(+atr(a, 'text:c') || 1, 50))); else if (n === 'text:tab') o.d('\t'); else if (n === 'text:line-break') o.d('\n'); else if (n === 'draw:page') o.zn(++n1); else if (n === 'table:table' && ark) o.zn(atr(a, 'table:name') || ++n1); else if (n === 'text:soft-page-break' && !pre && !ark) { if (!n1) { o.m.push([0, 1]); n1 = 1; } o.m.push([o.t.length, ++n1]); } } else if (n === 'table:table-row' && ark) o.nl();
    }));
    return { t: o.t, m: o.m, typ: pre ? 'slajd' : ark ? 'arkusz' : 'str' };
  };
  const pptx = async z => {
    const o = bud(), N = z.nazwy().map(s => /^ppt\/slides\/slide(\d+)\.xml$/.exec(s)).filter(Boolean).sort((a, b) => a[1] - b[1]); let i = 0, w = false;
    for (const m of N) { o.zn(++i); xml(await z.t(m[0]), (k, n) => { if (k === 't') { if (w) o.d(n); } else if (n === 'a:t') w = k === '<'; else if (n === 'a:br' && k === '<') o.d('\n'); else if (n === 'a:p' && k === '>') o.nl(); }); }
    return { t: o.t, m: o.m, typ: 'slajd' };
  };
  const xlsx = async z => {
    const S = []; let c = null, w = false, g = 0; xml(await z.t('xl/sharedStrings.xml') || '', (k, n) => { if (k === 't') { if (w && c !== null) c += n; } else if (n === 'rPh') g += k === '<' ? 1 : -1; else if (n === 'si') { if (k === '<') c = ''; else { S.push(c); c = null; } } else if (n === 't') w = k === '<' && !g; });
    const naz = []; xml(await z.t('xl/workbook.xml') || '', (k, n, a) => { if (k === '<' && n === 'sheet') naz.push(atr(a, 'name')); });
    const o = bud(), N = z.nazwy().map(s => /^xl\/worksheets\/sheet(\d+)\.xml$/.exec(s)).filter(Boolean).sort((a, b) => a[1] - b[1]); let i = 0;
    for (const m of N) { o.zn(naz[i] || i + 1); i++; let typ = '', pl = '', v = '', f = ''; xml(await z.t(m[0]), (k, n, a) => { if (k === 't') { if (pl === 'v' || pl === 't') v += n; else if (pl === 'f') f += n; } else if (k === '<') { if (n === 'c') { typ = atr(a, 't'); v = f = ''; } else if (n === 'v' || n === 'f' || n === 't') pl = n; } else { if (n === pl) pl = ''; if (n === 'c') { const x = f ? '=' + f : typ === 's' ? S[+v] ?? '' : v; if (x !== '') o.d(x + '\t'); } else if (n === 'row') o.nl(); } }); }
    return { t: o.t, m: o.m, typ: 'arkusz' };
  };
  const rtf = s => {
    let o = '', i = 0, uc = 1, po = 0; const st = []; let pom = false; const POM = /^(fonttbl|colortbl|stylesheet|info|pict|header|footer|headerl|headerr|footerl|footerr|object|themedata|datastore|listtable|listoverridetable|generator|fldinst|rsidtbl|xmlnstbl|latentstyles)$/, d = new TextDecoder('windows-1250');
    while (i < s.length) {
      const c = s[i]; if (c === '{') { st.push([pom, uc]); i++; } else if (c === '}') { [pom, uc] = st.pop() || [false, 1]; i++; } else if (c === '\\') {
        const m = /^\\(?:([a-z]+)(-?\d+)? ?|'([0-9a-f]{2})|([^a-z]))/i.exec(s.slice(i, i + 40)); if (!m) { i++; continue; } i += m[0].length;
        if (m[3]) { if (po) po--; else if (!pom) o += d.decode(Uint8Array.of(parseInt(m[3], 16))); } else if (m[4]) { if (m[4] === '*') pom = true; else if (!pom) o += m[4] === '~' ? ' ' : m[4] === '\n' ? '\n' : '{}\\'.includes(m[4]) ? m[4] : ''; } else { const k = m[1]; if (POM.test(k)) pom = true; else if (k === 'uc') uc = +m[2]; else if (pom) continue; else if (k === 'par' || k === 'line' || k === 'row' || k === 'sect' || k === 'page') o += '\n'; else if (k === 'tab' || k === 'cell') o += '\t'; else if (k === 'u') { o += String.fromCharCode((+m[2] + 65536) % 65536); po = uc; } else { const z = { emdash: '—', endash: '–', lquote: '‘', rquote: '’', ldblquote: '“', rdblquote: '”', bullet: '•' }[k]; if (z) o += z; } }
      } else { i++; if (c === '\n' || c === '\r') continue; if (po) po--; else if (!pom) o += c; }
    } return o;
  };
  const pdf = async b => { let D; try { D = CP.pdf.otworz(b); } catch (e) { throw new Blad(/szyfrowan/.test(e.message) ? 'pdf-haslo' : 'uszkodzony'); } const o = bud(); for (let i = 0; i < D.strony.length; i++) { o.zn(i + 1); o.d(await CP.pdf.tekstStrony(D, i)); } return { t: o.t, m: o.m, typ: 'str', stron: D.strony.length, meta: { autor: D.dane.au || '' } }; };
  const ipynb = s => { const j = JSON.parse(s), K = j.cells || (j.worksheets || []).flatMap(w => w.cells || []), zr = c => [].concat(c.source ?? c.input ?? '').join(''); return K.map(c => c.cell_type === 'code' ? zr(c).replace(/^[%!].*$/gm, '') : zr(c).replace(/^/gm, '# ')).join('\n\n'); };

  const paczka = b => { const W = F.spisZip(b), M = new Map(W.map(w => [w.s, w])), licz = { suma: 0 }; return { nazwy: () => [...M.keys()], t: async (n, musi) => { const w = M.get(n); if (!w) { if (musi) throw new Blad('uszkodzony'); return ''; } return new TextDecoder().decode(await F.rozpakuj(b, w, licz)); } }; };
  const DOK = { docx, docm: docx, dotx: docx, odt: odf, odp: odf, ods: odf, pptx, xlsx, xlsm: xlsx };
  F.dokument = async (b, r) => {
    if (r === 'pdf') return pdf(b); if (r === 'rtf') return { t: rtf(new TextDecoder('windows-1252').decode(b)), m: [] };
    const z = paczka(b), w = await DOK[r](z), c = /^(odt|odp|ods)$/.test(r) ? await z.t('meta.xml') : await z.t('docProps/core.xml');
    w.meta = { autor: pole(c, 'dc:creator') || pole(c, 'meta:initial-creator'), zmienil: pole(c, 'cp:lastModifiedBy'), utworzono: pole(c, 'dcterms:created') || pole(c, 'meta:creation-date') }; return w;
  };
  F.czyDokument = r => r === 'pdf' || r === 'rtf' || r in DOK; F.ipynb = ipynb; F.xml = xml; F.atr = atr;

  /* ---------- podobieństwo obrazów: skrót różnic jasności 9×8 ---------- */
  F.skrotObrazu = async b => { if (typeof OffscreenCanvas !== 'function' || typeof createImageBitmap !== 'function' || b.length > LIM.obraz) return null; try { const im = await createImageBitmap(new Blob([b])); if (im.width < 48 || im.height < 48) { im.close(); return null; } const x = new OffscreenCanvas(9, 8).getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, 9, 8); x.drawImage(im, 0, 0, 9, 8); im.close(); const d = x.getImageData(0, 0, 9, 8).data, J = i => d[i * 4] * 3 + d[i * 4 + 1] * 6 + d[i * 4 + 2]; let h = ''; for (let y = 0; y < 8; y++) { let v = 0; for (let q = 0; q < 8; q++) v = v * 2 + (J(y * 9 + q) > J(y * 9 + q + 1) + 8 ? 1 : 0); h += v.toString(16).padStart(2, '0'); } return /^(00|ff)+$/.test(h) ? null : h; } catch { return null; } };
  F.roznica = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) { let v = parseInt(a[i], 16) ^ parseInt(b[i], 16); while (v) { n += v & 1; v >>= 1; } } return n; };
});
