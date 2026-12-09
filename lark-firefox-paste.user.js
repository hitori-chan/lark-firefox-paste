// ==UserScript==
// @name        Lark: paste images in Firefox
// @namespace   hitori-chan
// @version     1.0
// @license     MIT
// @description Lark's chat skips its paste pipeline on Firefox, dropping pasted images. This does the pipeline's image step.
// @match       https://*.larksuite.com/*
// @match       https://*.feishu.cn/*
// @run-at      document-start
// @grant       none
// ==/UserScript==

// Lark binds its paste pipeline only if !/Firefox\//.test(navigator.userAgent): the
// pipeline re-dispatches the paste with a built clipboardData, which Firefox's
// ClipboardEvent constructor ignores. Here clipboardData is set on the instance.
// @grant none: the page must see the event's own properties.

if (navigator.userAgent.includes('Firefox/')) {
  const toEntry = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, type: file.type, size: file.size, path: reader.result });
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  // Lark's own image-paste test: files alone or with one text flavour, every file an image
  const imageFiles = ({ types, items }) => {
    const shape = types.length === 1 || (types.length === 2 && (types.includes('text/plain') || types.includes('text/html')));
    if (!types.includes('Files') || !shape) return [];
    const files = [...items].filter(i => i.kind === 'file');
    return files.every(i => i.type.startsWith('image/')) ? files.map(i => i.getAsFile()).filter(Boolean) : [];
  };

  addEventListener('paste', async e => {
    const root = e.target.closest?.('.editor-kit-container');
    if (!root || !e.clipboardData || !location.pathname.startsWith('/next/messenger')) return;
    const files = imageFiles(e.clipboardData);
    if (!files.length) return;
    e.preventDefault();
    e.stopImmediatePropagation();

    const data = new DataTransfer();
    data.setData('application/files', JSON.stringify(await Promise.all(files.map(toEntry))));
    data.setData('text/plain', '');
    const paste = new ClipboardEvent('paste', { cancelable: true });
    Object.defineProperty(paste, 'clipboardData', { value: data });
    paste.customParams = { hasHandledPasteEvent: true };
    root.dispatchEvent(paste);
  }, true);
}
