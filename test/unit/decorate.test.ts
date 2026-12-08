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
