// W3.CSS 6 additions used in the film. Class names come from the W3Schools W3.CSS 6 docs
// (flexbox helpers, gap helpers, w3-grid, w3-dark-mode, w3-rtl, w3-success/info/warning/note, --w3-* variables).
// The visual rules are a faithful approximation, not the official stylesheet.
export const W3_V6 = `
:root{--w3-font-family:Verdana,sans-serif;--w3-heading-font-family:"Segoe UI",Arial,sans-serif;--w3-page-bg:#fff;--w3-text-color:#000;
--w3-surface:#fff;--w3-surface-alt:#f1f1f1;--w3-border-color:#ccc;--w3-border-light:#ddd;--w3-hover-bg:#ccc;--w3-hover-text:#000;
--w3-note-bg:#fff599;--w3-note-text:#000;--w3-info-bg:#0a6fc2;--w3-info-text:#fff;--w3-warning-bg:#ffb305;--w3-warning-text:#000;--w3-success-bg:#008a00;--w3-success-text:#fff}
html,body{font-family:var(--w3-font-family);background-color:var(--w3-page-bg);color:var(--w3-text-color)}
h1,h2,h3,h4,h5,h6{font-family:var(--w3-heading-font-family)}
.w3-flex{display:flex}.w3-flex-column{display:flex;flex-direction:column}.w3-flex-wrap{display:flex;flex-wrap:wrap}
.w3-flex-start{display:flex;justify-content:flex-start}.w3-flex-center{display:flex;justify-content:center}.w3-flex-end{display:flex;justify-content:flex-end}
.w3-flex-between{display:flex;justify-content:space-between}.w3-flex-around{display:flex;justify-content:space-around}.w3-flex-evenly{display:flex;justify-content:space-evenly}
.w3-flex-align-start{display:flex;align-items:flex-start}.w3-flex-align-center{display:flex;align-items:center}.w3-flex-align-end{display:flex;align-items:flex-end}.w3-flex-align-stretch{display:flex;align-items:stretch}
.w3-flex-spacer{margin-inline-start:auto}.w3-flex-1{flex:1}.w3-flex-auto{flex:auto}.w3-flex-none{flex:none}.w3-flex-shrink-0{flex-shrink:0}
.w3-gap-small{gap:8px}.w3-gap{gap:16px}.w3-gap-large{gap:24px}
.w3-grid{display:grid}
.w3-rtl{direction:rtl}
.w3-note,.w3-info,.w3-warning,.w3-success{padding:1px 16px;margin:16px 0}
.w3-note{background:var(--w3-note-bg);color:var(--w3-note-text)}.w3-info{background:var(--w3-info-bg);color:var(--w3-info-text)}
.w3-warning{background:var(--w3-warning-bg);color:var(--w3-warning-text)}.w3-success{background:var(--w3-success-bg);color:var(--w3-success-text)}
.w3-table-all{border:1px solid var(--w3-border-color)}.w3-table-all tr{border-bottom:1px solid var(--w3-border-color)}
.w3-table-all tr:nth-child(even){background-color:var(--w3-surface-alt)}
.w3-dark-mode{color-scheme:dark;--w3-page-bg:#121212;--w3-text-color:#f1f1f1;--w3-surface:#1e1e1e;--w3-surface-alt:#2b2b2b;--w3-border-color:#555;--w3-border-light:#444;--w3-hover-bg:#4a4a4a;--w3-hover-text:#fff;background-color:var(--w3-page-bg);color:var(--w3-text-color)}
`;
