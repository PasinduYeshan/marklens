# Changelog

## 0.2.7

- A table of screenshots fits the reader: its columns share the width and the images shrink to fit, instead of the table scrolling sideways.

## 0.2.6

- Images show in a document from a folder outside the open workspace when VS Code restores the preview after a restart or reload, and after you follow a link into another folder.
- A pinned preview stays pinned after a restart.

## 0.2.5

- Images further down a document load when you scroll to them. Some never appeared before, most often in a document outside the open folder.

## 0.2.4

- The editor title of a Markdown file has a MarkLens button, in place of the generic preview icon. Click it to preview to the side; `⌥`/`Alt`+click it to open the reader. The book icon now shows only when you're editing a document you opened in the reader.
- A shorter Marketplace page with a demo.

## 0.2.3

- First release on the VS Code Marketplace, as **MarkLens Reader** with the ID `yeshandev.marklens-reader`. The Marketplace needs both to be unique, and another extension already uses "MarkLens" and `marklens`. Commands, settings and the reader itself are still called MarkLens.
- If you installed a VSIX of 0.2.2 or earlier, uninstall it (`yeshandev.marklens` or `marklens.marklens`) before installing from the Marketplace.

## 0.2.2

- Display name is now **MarkLens Reader**. Not published to the Marketplace.

## 0.2.1

- The extension ID is now `yeshandev.marklens`.
- `⌘⇧V` / `Ctrl+Shift+V` in a MarkLens Reader opens the plain text editor in the same tab, at the line you were reading, and switches back, like VS Code's own preview. `⌘E` still opens the Markdown Editor.

## 0.2.0

First public release.

- **Reader and side preview.** Open Markdown files in the MarkLens Reader without a source editor, or preview beside the editor. The side preview follows the active editor; pin it to keep a document.
- **Navigation.** Links to other Markdown files open in MarkLens with Back/Forward and scroll restore; anchors, relative paths, folder READMEs and `file#L42` source links work. ⌘/Ctrl+click opens a link in a new pinned preview.
- **Mermaid diagrams.** Each diagram has its own zoom and pan, a full-panel view, fit and 1:1, SVG/PNG export and copy as image. Colours follow the reader theme.
- **Table of contents.** Collapsible, resizable, follows the section you're reading, becomes a drawer in narrow panels.
- **Find** with highlighted matches and per-section counts.
- **Edit ⇄ Read** in the same tab with ⌘E / Ctrl+E, using VS Code's Markdown Editor or the text editor (`marklens.edit.editor`).
- **Themes**: Auto (follows VS Code), Light, Paper and Dark; text size and line width in the *Aa* pop-over.
- GitHub Flavored Markdown, KaTeX math, footnotes, task lists, GitHub alerts and Obsidian-style callouts, front matter, syntax highlighting with copy buttons, live updates (including unsaved edits) and optional scroll sync.
