// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { decorate } from '../../src/webview/decorate';

const ctx = {
  baseHref: 'https://file+.vscode-resource.vscode-cdn.net/notes/feat/',
  rootHref: 'https://file+.vscode-resource.vscode-cdn.net/notes/',
};

function image(src: string): HTMLImageElement {
  const root = document.createElement('div');
  root.innerHTML = `<p><img alt="x" src="${src}"></p>`;
  decorate(root, ctx);
  return root.querySelector('img')!;
}

describe('decorate images', () => {
  it('resolves a relative path against the document folder', () => {
    expect(image('screenshots/list.jpg').src).toBe(`${ctx.baseHref}screenshots/list.jpg`);
  });

  it('resolves a /path against the workspace root', () => {
    expect(image('/media/logo.png').src).toBe(`${ctx.rootHref}media/logo.png`);
  });

  it('leaves remote and data images as written', () => {
    expect(image('https://example.com/a.png').getAttribute('src')).toBe('https://example.com/a.png');
    expect(image('data:image/png;base64,AA==').getAttribute('src')).toBe('data:image/png;base64,AA==');
  });

  // The reader scrolls inside its own element, and in a VS Code webview Chrome can
  // leave a lazy image unrequested even after it scrolls into view.
  it('loads images eagerly', () => {
    expect(image('screenshots/list.jpg').loading).not.toBe('lazy');
  });
});

describe('decorate tables', () => {
  function table(html: string): HTMLTableElement {
    const root = document.createElement('div');
    root.innerHTML = html;
    decorate(root, ctx);
    return root.querySelector('table')!;
  }

  it('lays out a table of screenshots to share the width', () => {
    const t = table('<table><tr><th>Form</th><th>Done</th></tr><tr><td><img alt="a" src="a.jpg"></td><td><img alt="b" src="b.jpg"></td></tr></table>');
    expect(t.classList.contains('ml-table-media')).toBe(true);
  });

  it('leaves a table with an image beside text as it is', () => {
    const t = table('<table><tr><td><img alt="ok" src="ok.png"> Ready</td><td>Text</td></tr></table>');
    expect(t.classList.contains('ml-table-media')).toBe(false);
  });
});
