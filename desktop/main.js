// Okno programu na Windows, macOS i Linux. Pliki strony są podawane z paczki (bez internetu), ale pod jej publicznym adresem.
// Dzięki temu działają ta sama pamięć przeglądarki i te same linki co na stronie.
const { app, BrowserWindow, dialog, ipcMain, Menu, net, session, shell } = require('electron');
const fs = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { cappy = {}, productName } = require('./package.json');

const ROOT = path.join(__dirname, 'app');
const BASE = `https://app.cappysoft.pl/${cappy.adres || productName}/`;
const START = new URL(cappy.start || '', BASE).href;
const TEST = process.argv.includes('--test-dymny');
const ALLOWED = new Set(['fullscreen', 'clipboard-sanitized-write', 'fileSystem', 'persistent-storage', ...(cappy.permissions || [])]);
const own = url => url.startsWith(BASE);
const local = url => own(url) || /^(about:blank|blob:|data:)/.test(url);
const external = url => { if (/^(https?|mailto):/i.test(url)) shell.openExternal(url); };

// Grafika 3D (WebGL) także bez sprawnej karty graficznej: gdy proces grafiki pada przy starcie, program włącza się ponownie w trybie programowym.
const SOFT = '--use-angle=swiftshader';
app.commandLine.appendSwitch('enable-unsafe-swiftshader');
if (TEST && process.platform !== 'darwin') app.commandLine.appendSwitch('use-angle', 'swiftshader'); // macOS ma zawsze Metal
let gpuCrashes = 0;
app.on('child-process-gone', (_e, d) => {
  if (TEST || process.platform === 'darwin' || d.type !== 'GPU' || d.reason === 'clean-exit' || process.uptime() > 20 || process.argv.includes(SOFT) || ++gpuCrashes < 2) return;
  app.relaunch({ execPath: process.env.PORTABLE_EXECUTABLE_FILE || process.env.APPIMAGE || process.execPath, args: [...process.argv.slice(1), SOFT] });
  app.exit(0);
});
if (TEST) app.setPath('userData', path.join(app.getPath('temp'), `cappy-test-${process.pid}`));

async function serve(request) {
  if (!own(request.url)) return net.fetch(request, { bypassCustomProtocolHandlers: true });
  let name = decodeURIComponent(new URL(request.url).pathname).slice(new URL(BASE).pathname.length - 1);
  if (name.endsWith('/')) name += 'index.html';
  const file = path.normalize(path.join(ROOT, name));
  if (!file.startsWith(ROOT + path.sep)) return new Response('403', { status: 403 });
  try { return await net.fetch(pathToFileURL(file).href, { headers: request.headers }); }
  catch { return new Response('404', { status: 404 }); }
}

// Raport PDF: gotowy HTML trafia do ukrytego okna bez skryptów, a wynik do pliku wskazanego przez użytkownika.
async function pdf(html) {
  const plik = path.join(app.getPath('temp'), `cappyplagiat-${randomUUID()}.html`);
  const win = new BrowserWindow({ show: false, webPreferences: { javascript: false, sandbox: true, contextIsolation: true, nodeIntegration: false } });
  try {
    await fs.writeFile(plik, html);
    await win.loadFile(plik);
    return await win.webContents.printToPDF({ pageSize: 'A4', printBackground: true, preferCSSPageSize: true });
  } finally { win.destroy(); await fs.rm(plik, { force: true }); }
}
ipcMain.handle('pdf', async (e, html, nazwa) => {
  if (!own(e.senderFrame?.url || '') || typeof html !== 'string') return false;
  const rodzic = BrowserWindow.fromWebContents(e.sender);
  const { canceled, filePath } = await dialog.showSaveDialog(rodzic, { defaultPath: path.join(app.getPath('documents'), String(nazwa).replace(/[\\/:*?"<>|\x00-\x1f]/g, '_')), filters: [{ name: 'PDF', extensions: ['pdf'] }] });
  if (canceled || !filePath) return false;
  await fs.writeFile(filePath, await pdf(html));
  return true;
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 820, minWidth: 360, minHeight: 480, show: !TEST, title: productName, autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, 'preload.js') },
  });
  // Prace bez zapisanej kopii: pytanie przed zamknięciem (Electron sam go nie pokazuje).
  win.webContents.on('will-prevent-unload', e => {
    const o = dialog.showMessageBoxSync(win, { type: 'warning', buttons: ['Wróć', 'Zamknij'], defaultId: 0, cancelId: 0, title: productName, message: 'Niezapisane prace znikną. Zamknąć?', detail: 'Unsaved works will be lost. The second button closes the app.' });
    if (o === 1) e.preventDefault();
  });
  if (TEST) smokeTest(win);
  win.loadURL(START);
}

// Test dymny (uruchamiany w GitHub Actions na gotowej paczce): strona się wczytuje, coś pokazuje i nie zgłasza błędów.
function smokeTest(win) {
  const errors = [];
  const end = async () => {
    let size = 0;
    try { size = await win.webContents.executeJavaScript('document.body.querySelectorAll("*").length + document.body.innerText.trim().length'); }
    catch (e) { errors.push(String(e)); }
    try {
      if (!await win.webContents.executeJavaScript('document.body.dataset.gotowe === "1" && typeof cappyPdf.zapisz === "function"')) errors.push('program nie jest gotowy');
      if ((await pdf('<h1>Zażółć</h1>')).subarray(0, 4).toString() !== '%PDF') errors.push('raport PDF');
    } catch (e) { errors.push(String(e)); }
    if (size < 100) errors.push(`pusta strona (${size})`);
    console.log(errors.length ? `TEST NIEUDANY\n${errors.join('\n')}` : `TEST OK (${size})`);
    app.exit(errors.length ? 1 : 0);
  };
  win.webContents.on('console-message', e => { if (e.level === 'error' && /Uncaught|Failed to load|SyntaxError|Refused/.test(e.message)) errors.push(e.message); });
  win.webContents.on('did-fail-load', (_e, code, text, url) => errors.push(`${text} ${url}`));
  win.webContents.on('render-process-gone', (_e, d) => { errors.push(`proces strony: ${d.reason}`); end(); });
  win.webContents.once('did-finish-load', () => setTimeout(end, 4000));
  setTimeout(() => { errors.push('przekroczony czas'); end(); }, 60000);
}

app.on('web-contents-created', (_e, contents) => {
  contents.on('will-navigate', e => { if (!local(e.url)) { e.preventDefault(); external(e.url); } });
  contents.setWindowOpenHandler(({ url }) => {
    if (local(url)) return { action: 'allow', overrideBrowserWindowOptions: { autoHideMenuBar: true } };
    external(url);
    return { action: 'deny' };
  });
});

if (!TEST && !app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { const [w] = BrowserWindow.getAllWindows(); if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
app.whenReady().then(() => {
  const s = session.defaultSession;
  s.protocol.handle('https', serve);
  const ok = (permission, url) => ALLOWED.has(permission) && own(url || '');
  s.setPermissionRequestHandler((wc, permission, done) => done(ok(permission, wc?.getURL())));
  s.setPermissionCheckHandler((_wc, permission, origin) => ALLOWED.has(permission) && BASE.startsWith(`${origin.replace(/\/$/, '')}/`));
  if (process.platform !== 'darwin') {
    Menu.setApplicationMenu(Menu.buildFromTemplate([{ label: 'Widok', submenu: [{ role: 'reload', label: 'Odśwież' }, { role: 'zoomIn', label: 'Powiększ' }, { role: 'zoomIn', accelerator: 'CmdOrCtrl+=', visible: false }, { role: 'zoomOut', label: 'Pomniejsz' }, { role: 'resetZoom', label: 'Rozmiar 100%' }, { role: 'togglefullscreen', label: 'Pełny ekran' }, { role: 'quit', label: 'Zakończ' }] }]));
  }
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('window-all-closed', () => { if (TEST || process.platform !== 'darwin') app.quit(); });
