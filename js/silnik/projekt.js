/* CappyPlagiat – rozpoznawanie plików i projektów: języki, technologie, zależności, pliki wygenerowane. © 2027 CappySoft.pl, licencja MIT */
CP.modul(function (G, CP) {
  'use strict';
  const P = CP.projekt = {}, F = CP.formaty, { rozsz, ost, Blad } = CP;
  const J = {}; for (const [j, r] of Object.entries({ cs: 'cs csx', vb: 'vb bas', fs: 'fs fsx', java: 'java', kt: 'kt kts', scala: 'scala sc', groovy: 'groovy gradle', js: 'js mjs cjs jsx ts tsx mts', html: 'html htm xhtml vue svelte cshtml razor jsp', css: 'css scss sass less', c: 'c h cpp cxx cc hpp hh ino', rs: 'rs', go: 'go', zig: 'zig', py: 'py pyw ipynb', php: 'php phtml', rb: 'rb', lua: 'lua', pl: 'pl pm', sh: 'sh bash', ps: 'ps1 psm1', bat: 'bat cmd', dart: 'dart', swift: 'swift', objc: 'm mm', sql: 'sql ddl pls', r: 'r', jl: 'jl', ex: 'ex exs', hs: 'hs', pas: 'pas dpr lpr pp', cob: 'cob cbl cpy', gd: 'gd', xml: 'xaml axaml xml fxml ui qml storyboard xib' })) for (const x of r.split(' ')) J[x] = j;
  P.JEZYKI = { cs: 'C#', vb: 'Visual Basic', fs: 'F#', java: 'Java', kt: 'Kotlin', scala: 'Scala', groovy: 'Groovy', js: 'JavaScript / TypeScript', html: 'HTML', css: 'CSS', c: 'C / C++', rs: 'Rust', go: 'Go', zig: 'Zig', py: 'Python', php: 'PHP', rb: 'Ruby', lua: 'Lua', pl: 'Perl', sh: 'Bash', ps: 'PowerShell', bat: 'Batch', dart: 'Dart', swift: 'Swift', objc: 'Objective-C / MATLAB', sql: 'SQL', r: 'R', jl: 'Julia', ex: 'Elixir', hs: 'Haskell', pas: 'Pascal', cob: 'COBOL', gd: 'GDScript', xml: 'XAML / XML', konfig: 'JSON / YAML' };
  const TEKST = /^(txt|md|markdown|csv|tsv|tex|log|rst|asc)$/, KONF = /^(json|ya?ml|toml|ini|properties|csproj|vbproj|fsproj|sln|slnx|config|gradle|pro|cmake|lock|env|editorconfig|resx|plist|iml|godot|tscn|tres|unity|prefab|meta|asset|uproject|uplugin|manifest|webmanifest|props|targets|vcxproj|pbxproj|cfg)$/, OBR = /^(png|jpe?g|gif|webp|bmp)$/, ZAS = /^(svg|ico|icns|ttf|otf|woff2?|mp3|wav|ogg|flac|mp4|webm|avi|mov|fbx|obj|blend|glb|gltf|stl|uasset|umap|psd|ai|xcf|db|sqlite3?|mdb|accdb|aseprite)$/, STARE = /^(doc|ppt|xls|pages|key|numbers|wpd|wps)$/, ARCH = /^(rar|7z|tar|gz|tgz|bz2|xz)$/;
  const KAT = /(^|\/)(node_modules|bin|obj|build|dist|out|target|\.git|\.svn|\.vs|\.idea|\.gradle|\.vscode|\.kotlin|__pycache__|\.?venv|site-packages|vendor|Pods|\.dart_tool|DerivedDataCache|DerivedData|Intermediate|Saved|Binaries|\.next|\.nuxt|\.godot|\.import|__MACOSX|\.mvn|wwwroot\/lib|\.pytest_cache|\.ipynb_checkpoints|bower_components|xcuserdata)\//i, UNITY = /(^|\/)(Library|Temp|Logs|UserSettings|Packages|TextMesh Pro)\//;
  const GEN = /(\.min\.(js|css)|\.designer\.(cs|vb)|\.g(\.i)?\.cs|\.map|\.generated\.\w+|\.freezed\.dart|\.g\.dart|\.d\.ts)$|(^|\/)(assemblyinfo\.(cs|vb)|globalusings\.g\.cs|r\.java|buildconfig\.java|gradlew(\.bat)?|mvnw(\.cmd)?|package-lock\.json|yarn\.lock|pnpm-lock\.yaml|composer\.lock|pubspec\.lock|podfile\.lock|exampleunittest\.(kt|java)|exampleinstrumentedtest\.(kt|java)|backup_rules\.xml|data_extraction_rules\.xml|ic_launcher[\w.]*|generated_plugin_registrant\.\w+|generatedpluginregistrant\.\w+|jquery[\w.-]*\.js|bootstrap[\w.-]*\.(js|css)|popper[\w.-]*\.js|vue[\d.-]*(global)?\.js|react(-dom)?\.(development|production)[\w.]*\.js|three(\.module)?\.js|phaser\.js|p5\.js|fontawesome[\w.-]*|all\.css|normalize\.css|resources\.designer\.cs|settings\.designer\.cs|manage\.py|asgi\.py|wsgi\.py|thumbs\.db|\.ds_store|licen[cs]e(\.\w+)?|\.gitignore|\.gitattributes|reportwebvitals\.js|setuptests\.js)$/i;
  P.jezyk = s => J[rozsz(s)] || ''; P.pominietyKatalog = s => KAT.test('/' + s);

  /* Rodzaj pliku: tekst | dok | kod | konfig | obraz | zasob | gen | inny */
  P.rodzaj = s => { const r = rozsz(s); if (GEN.test('/' + s)) return 'gen'; if (F.czyDokument(r)) return 'dok'; if (J[r] && r !== 'gradle' && !/\.gradle\.kts$/.test(s)) return 'kod'; if (KONF.test(r) || /\.gradle\.kts$/.test(s) || /^(dockerfile|makefile|cmakelists\.txt|requirements\.txt|gemfile|procfile)$/i.test(ost(s))) return 'konfig'; if (TEKST.test(r) || !r && /^(readme|notatki)$/i.test(ost(s))) return 'tekst'; if (OBR.test(r)) return 'obraz'; if (ZAS.test(r)) return 'zasob'; return 'inny'; };

  /* Wspólny folder nadrzędny nic nie wnosi („Projekt-master/…”). */
  P.bezKorzenia = S => { while (S.length) { const i = S[0].s.indexOf('/'); if (i < 0) break; const k = S[0].s.slice(0, i + 1); if (!S.every(x => x.s.startsWith(k))) break; S.forEach(x => { x.s = x.s.slice(i + 1); }); } return S; };

  /* wejscie: [{ s, b: () => Promise<Uint8Array>, r: rozmiar }] → treść pracy */
  P.wczytaj = async (wejscie, post = () => { }) => {
    const uw = [], W = [], licz = { suma: 0 }; let glab = 0;
    const dodaj = async (L) => { for (const x of L) { if (rozsz(x.s) === 'zip' && glab < 2) { glab++; try { const b = await x.b(); if (b.length > F.LIMITY.plik) throw new Blad('za-duzy'); const Z = F.spisZip(b); if (Z.pominiete) uw.push({ k: 'sciezki', s: x.s, n: Z.pominiete }); await dodaj(Z.map(w => ({ s: x.s.replace(/\.zip$/i, '') + '/' + w.s, r: w.roz, b: () => F.rozpakuj(b, w, licz) }))); } catch (e) { if (wejscie.length === 1 && L === wejscie) throw e; uw.push({ k: e.kod || 'uszkodzony', s: x.s }); } glab--; } else W.push(x); } };
    await dodaj(wejscie); P.bezKorzenia(W);
    const unity = W.some(x => /(^|\/)ProjectSettings\/ProjectVersion\.txt$/.test(x.s)); let K = W.filter(x => !KAT.test('/' + x.s) && !(unity && UNITY.test('/' + x.s))); const pominiete = W.length - K.length; if (!K.length) K = W;
    const pliki = []; let i = 0;
    for (const x of K) {
      post(i++ / K.length); const r = rozsz(x.s), rodz = P.rodzaj(x.s), p = { s: x.s, r: x.r || 0, k: rodz };
      if (rodz === 'inny' || rodz === 'gen') { if (STARE.test(r)) uw.push({ k: 'stary-format', s: x.s }); else if (ARCH.test(r)) uw.push({ k: 'archiwum', s: x.s }); if (pliki.length < 20000) pliki.push(p); continue; }
      let b; try { b = await x.b(); } catch (e) { if (e.kod === 'zip-bomba') throw e; uw.push({ k: e.kod || 'uszkodzony', s: x.s }); continue; }
      p.r = b.length; p.h = await CP.skrotBajtow(b);
      try {
        if (rodz === 'dok') { const d = await F.dokument(b, r); p.k = 'tekst'; p.t = d.t; if (d.m && d.m.length) { p.m = d.m; p.typ = d.typ; } if (d.meta && (d.meta.autor || d.meta.zmienil || d.meta.utworzono)) p.meta = d.meta; if (d.t.replace(/\s/g, '').length < 20) uw.push({ k: r === 'pdf' ? 'skan' : 'pusty', s: x.s }); }
        else if (rodz === 'obraz') { const h = await F.skrotObrazu(b); if (h) p.o = h; }
        else if (rodz === 'kod' || rodz === 'tekst' || rodz === 'konfig') { if (b.length > F.LIMITY.tekst) { if (rodz !== 'konfig') uw.push({ k: 'dlugi', s: x.s }); } else if (b.subarray(0, 4000).includes(0) && !(b[0] >= 0xfe)) { p.k = 'zasob'; } else { p.t = F.naTekst(b); if (r === 'ipynb') p.t = F.ipynb(p.t); if (rodz === 'kod') p.j = J[r]; } }
      } catch (e) { uw.push({ k: e.kod || 'uszkodzony', s: x.s }); }
      if (p.t) { const d = P.dziwne(p.t); if (p.k === 'tekst' && d >= 3) uw.push({ k: 'znaki', s: x.s, n: d }); }
      pliki.push(p);
    }
    pliki.sort((a, b) => a.s < b.s ? -1 : 1); const o = { pliki, uw, pominiete }; o.opis = P.opis(pliki); return o;
  };
  /* Słowa z literami z dwóch alfabetów albo z niewidocznymi znakami */
  P.dziwne = t => { let n = 0; for (const m of t.matchAll(/[\p{L}\u200b-\u200f\u2060\ufeff]{3,}/gu)) { const s = m[0]; if (/[a-z]/i.test(s) && /[\u0370-\u052f]/.test(s) || /\p{L}[\u200b\u2060\ufeff]\p{L}/u.test(s)) n++; } return n; };

  const T = (r, n) => [r, n];
  const SCIEZKI = [T(/(^|\/)AndroidManifest\.xml$/, 'Android'), T(/\.uproject$/, 'Unreal Engine'), T(/ProjectSettings\/ProjectVersion\.txt$/, 'Unity'), T(/(^|\/)project\.godot$/, 'Godot'), T(/(^|\/)pubspec\.yaml$/, 'Flutter'), T(/\.axaml$/, 'Avalonia UI'), T(/\.fxml$/, 'JavaFX'), T(/(^|\/)tauri\.conf\.json$/, 'Tauri'), T(/(^|\/)artisan$/, 'Laravel'), T(/\.razor$/, 'Blazor'), T(/\.xcodeproj\//, 'Xcode'), T(/(^|\/)platformio\.ini$|\.ino$/, 'Arduino'), T(/\.ipynb$/, 'Jupyter')];
  const TRESC = [T(/<UseWPF>\s*true|schemas\.microsoft\.com\/winfx\/2006\/xaml\/presentation/i, 'WPF'), T(/<UseWindowsForms>\s*true|System\.Windows\.Forms/i, 'Windows Forms'), T(/<UseMaui>\s*true|schemas\.microsoft\.com\/dotnet\/2021\/maui/i, '.NET MAUI'), T(/Microsoft\.WindowsAppSDK|Microsoft\.UI\.Xaml/, 'WinUI 3'), T(/Uno\.Sdk|Uno\.WinUI/, 'Uno Platform'), T(/@Composable\b/, 'Jetpack Compose'), T(/\bimport javax\.swing\b/, 'Swing'), T(/\bimport org\.eclipse\.swt\b/, 'SWT'), T(/#include\s*<Q(Application|MainWindow|Widget)|\bfind_package\(Qt|^\s*QT\s*\+=/m, 'Qt'), T(/#include\s*<wx\//, 'wxWidgets'), T(/#include\s*<gtk\//, 'GTK'), T(/#include\s*<afxwin/, 'MFC'), T(/#include\s*<windows\.h>/i, 'Win32 API'), T(/\bfrom django\b|\bimport django\b/, 'Django'), T(/\bfrom flask\b/, 'Flask'), T(/\bimport tkinter|from tkinter/, 'Tkinter'), T(/\bimport pygame\b/, 'Pygame')];
  const PAKIETY = { electron: 'Electron', nw: 'NW.js', react: 'React', 'react-native': 'React Native', vue: 'Vue', '@angular/core': 'Angular', express: 'Express', next: 'Next.js', svelte: 'Svelte' };
  P.opis = pliki => {
    const Tn = new Set(), jez = {}, zal = new Set(), idy = new Set(); let slow = 0, wier = 0;
    for (const p of pliki) {
      for (const [r, n] of SCIEZKI) if (r.test(p.s)) Tn.add(n); if (!p.t) continue; const n = ost(p.s).toLowerCase(), t = p.t;
      for (const [r, x] of TRESC) if (!Tn.has(x) && r.test(t)) Tn.add(x);
      if (p.k === 'kod') { const w = t.split('\n').filter(l => l.trim()).length; jez[p.j] = (jez[p.j] || 0) + w; wier += w; } if (p.k === 'tekst') slow += (t.match(/[\p{L}\p{N}]+/gu) || []).length;
      if (n === 'package.json') try { const j = JSON.parse(t); for (const k of Object.keys({ ...j.dependencies, ...j.devDependencies })) { zal.add(k); if (PAKIETY[k]) Tn.add(PAKIETY[k]); } } catch { /* niepoprawny JSON */ }
      else if (/\.(cs|vb|fs)proj$/.test(n)) { for (const m of t.matchAll(/<PackageReference\s+Include="([^"]+)"/g)) zal.add(m[1]); }
      else if (/\.gradle(\.kts)?$/.test(n)) { for (const m of t.matchAll(/(?:implementation|api|kapt|ksp|compile)\s*\(?\s*["']([^"':]+:[^"':]+)/g)) zal.add(m[1]); for (const m of t.matchAll(/(?:implementation|api)\s*\(\s*libs\.([\w.]+)/g)) zal.add(m[1]); const a = /applicationId\s*=?\s*["']([^"']+)/.exec(t); if (a && !/^com\.example\./.test(a[1])) idy.add(a[1]); }
      else if (n === 'requirements.txt') { for (const l of t.split('\n')) { const m = /^\s*([\w.-]+)/.exec(l); if (m) zal.add(m[1].toLowerCase()); } } else if (n === 'pom.xml') { for (const m of t.matchAll(/<dependency>[\s\S]*?<artifactId>([^<]+)/g)) zal.add(m[1]); } else if (n === 'pubspec.yaml') { const m = /^dependencies:\n((?:[ \t].*\n|\n)*)/m.exec(t + '\n'); if (m) for (const q of m[1].matchAll(/^ {2}(\w+):/gm)) zal.add(q[1]); } else if (n === 'cargo.toml') { const m = /\[dependencies\]\n([^[]*)/.exec(t); if (m) for (const q of m[1].matchAll(/^([\w-]+)\s*=/gm)) zal.add(q[1]); } else if (n === 'composer.json') try { Object.keys(JSON.parse(t).require || {}).forEach(k => zal.add(k)); } catch { /* niepoprawny JSON */ }
      if (/\.sln$/.test(n)) for (const m of t.matchAll(/^Project\("[^"]+"\)[^{]*"[^"]*",\s*"\{([0-9A-F-]{36})\}"/gim)) idy.add(m[1].toUpperCase()); for (const m of /proj$|assemblyinfo/.test(n) ? t.matchAll(/<(?:ProjectGuid|UserSecretsId)>\{?([0-9A-Fa-f-]{36})/g) : []) idy.add(m[1].toUpperCase()); if (n === 'projectsettings.asset') { const m = /productGUID:\s*(\w{32})/.exec(t); if (m) idy.add(m[1]); }
    }
    return { typ: wier && slow > 150 && slow > wier * 3 ? 'mieszana' : wier ? 'kod' : slow ? 'tekst' : 'inna', tech: [...Tn].slice(0, 6), jez: Object.entries(jez).sort((a, b) => b[1] - a[1]).map(x => x[0]), slow, wier, plikow: pliki.length, zal: [...zal], idy: [...idy] };
  };

  /* Czy archiwum to jedna praca, czy paczka z wieloma pracami? Zwraca listę grup [{ nazwa, sciezki }]. */
  P.podziel = S => {
    const K = S.filter(s => !P.pominietyKatalog(s) && !/(^|\/)(\.DS_Store|Thumbs\.db|desktop\.ini)$/i.test(s)); let kor = ''; for (; ;) { const i = K.length ? K[0].indexOf('/', kor.length) : -1; if (i < 0) break; const k = K[0].slice(0, i + 1); if (!K.every(s => s.startsWith(k))) break; kor = k; }
    const gr = new Map(); let luz = 0; for (const s of K) { const q = s.slice(kor.length), i = q.indexOf('/'), n = i < 0 ? q.replace(/\.[^.]+$/, '') : q.slice(0, i); if (i < 0) luz++; if (!gr.has(n)) gr.set(n, { nazwa: n, sciezki: [] }); gr.get(n).sciezki.push(s); }
    const G0 = [...gr.values()], znak = s => /(^|\/)(package\.json|[^/]+\.(sln|slnx|csproj|uproject)|pom\.xml|settings\.gradle(\.kts)?|build\.gradle(\.kts)?|project\.godot|pubspec\.yaml|cargo\.toml|index\.html|index\.php|manage\.py|main\.\w+|makefile|cmakelists\.txt|composer\.json|app\.xaml|readme\.md)$/i.test(s), wKorzeniu = K.some(s => !s.slice(kor.length).includes('/') && znak(s)), typowe = G0.filter(g => /^(src|app|assets|images?|img|css|js|styles?|scripts?|lib|public|static|docs?|res|java|views?|models?|controllers?|templates|components|pages|test|tests|data|fonts|includes|properties|resources)$/i.test(g.nazwa)).length;
    const wiele = G0.length >= 2 && !wKorzeniu && !typowe && (luz === 0 || luz === K.length && K.every(s => F.czyDokument(rozsz(s)) || /^(txt|md|zip)$/.test(rozsz(s)))); return { wiele, grupy: G0 };
  };
});
