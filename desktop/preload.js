// Jedyna funkcja systemowa dostępna dla strony: zapis raportu do PDF.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('cappyPdf', { zapisz: (html, nazwa) => ipcRenderer.invoke('pdf', html, nazwa) });
