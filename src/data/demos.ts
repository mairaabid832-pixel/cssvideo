import type {Demo} from '../components/LiveCodeScene';

// Recurring project: Moonkiln, a small ceramics shop. Every lesson is a piece of its storefront.
// The typed code is also what the browser renders (W3.CSS 4 stylesheet + the W3.CSS 6 helpers).
// `states` script hover, clicks and JavaScript results; pageCss only annotates the preview.

const hov = (code: string, tag: string) => code.replace(tag, tag.replace(/^(<\w+)/, '$1 data-hover'));
const lines = (...l: string[]) => l.join('\n');

const BTN = lines(
  '<button class="w3-button w3-teal">Shop</button>',
  '<button class="w3-button w3-black w3-round">',
  '  Cart</button>',
  '<button class="w3-button w3-orange w3-large">',
  '  Buy now</button>',
  '<button class="w3-button w3-block w3-teal',
  '  w3-hover-black">Checkout</button>',
);

const DROP = lines(
  '<div class="w3-dropdown-hover">',
  '  <button class="w3-button w3-teal">Shop</button>',
  '  <div class="w3-dropdown-content w3-bar-block',
  '              w3-card-4">',
  '    <a href="#" class="w3-bar-item w3-button">',
  '      Mugs</a>',
  '    <a href="#" class="w3-bar-item w3-button">',
  '      Vases</a>',
  '  </div>',
  '</div>',
);

const TABS = (active: 0 | 1) =>
  lines(
    '<div class="w3-bar w3-light-grey">',
    `  <button class="w3-bar-item w3-button${active === 0 ? ' w3-teal' : ''}">Details</button>`,
    `  <button class="w3-bar-item w3-button${active === 1 ? ' w3-teal' : ''}">Shipping</button>`,
    '</div>',
    active === 0 ? '<div class="w3-container"><p>Stoneware, 300 ml.</p></div>' : '<div class="w3-container"><p>Ships in 3 days.</p></div>',
  );

const ACC = (open: boolean) =>
  lines(
    '<button class="w3-button w3-block w3-left-align w3-light-grey">Shipping?</button>',
    `<div class="w3-container ${open ? 'w3-show' : 'w3-hide'}"><p>We ship worldwide in 3 days.</p></div>`,
    '<button class="w3-button w3-block w3-left-align w3-light-grey">Returns?</button>',
  );

const MODAL = (open: boolean) =>
  lines(
    '<button class="w3-button w3-teal">Quick view</button>',
    `<div class="w3-modal"${open ? ' style="display:block"' : ''}>`,
    '  <div class="w3-modal-content w3-animate-top w3-card-4 w3-container w3-padding-16" style="max-width:300px">',
    '    <h3>Ember Mug</h3><p>Stoneware, $24</p>',
    '  </div>',
    '</div>',
  );

const PROG = (n: number) =>
  lines('<div class="w3-light-grey w3-round">', `  <div class="w3-container w3-teal w3-round w3-center" style="width:${n}%">${n}%</div>`, '</div>');

const PAGES = (n: number) =>
  lines(
    '<div class="w3-bar">',
    '  <a class="w3-button">«</a>',
    ...[1, 2, 3].map((i) => `  <a class="w3-button${i === n ? ' w3-teal' : ''}">${i}</a>`),
    '  <a class="w3-button">»</a>',
    '</div>',
  );

const SLIDE = (img: string) =>
  lines(
    '<div class="w3-display-container">',
    `  <img src="${img}" class="w3-image">`,
    '  <button class="w3-button w3-display-left w3-black">❮</button>',
    '  <button class="w3-button w3-display-right w3-black">❯</button>',
    '</div>',
  );

const ALERT = lines(
  '<div class="w3-panel w3-teal w3-display-container">',
  '  <span onclick="closeAlert()"',
  '        class="w3-button w3-display-topright">×</span>',
  '  <h4>Added to cart</h4>',
  '  <p>Ember Mug, $24</p>',
  '</div>',
);

const CART_CODE = lines(
  '<div class="w3-tooltip">',
  '  <button class="w3-button w3-teal">Glaze</button>',
  '  <span class="w3-text w3-tag w3-black">',
  '    Food safe</span>',
  '</div>',
);

const FILTER = (list: string[], value: string) =>
  lines(`<input class="w3-input w3-border" value="${value}">`, '<ul class="w3-ul">', ...list.map((l) => `  <li>${l}</li>`), '</ul>');

const DARK = (on: boolean) =>
  lines(`<body${on ? ' class="w3-dark-mode"' : ''}>`, '  <h3>Moonkiln</h3>', '  <p>Night-shift browsing.</p>', '  <button class="w3-button w3-teal">Shop</button>', '  <div class="w3-card w3-padding">Card</div>', '</body>');

const RTL = (on: boolean) =>
  lines(
    `<body${on ? ' class="w3-rtl"' : ''}>`,
    '  <div class="w3-flex-align-center w3-teal">',
    '    <a class="w3-button">Home</a>',
    '    <a class="w3-button">Shop</a>',
    '    <a class="w3-button w3-flex-spacer">Cart</a>',
    '  </div>',
    '  <p class="w3-padding">Text flows with the direction.</p>',
    '</body>',
  );

const INC_BEFORE = '<div class="w3-opacity w3-padding">Loading header…</div>';
const INC_AFTER = '<div class="w3-bar w3-black"><span class="w3-bar-item">Moonkiln</span><a class="w3-bar-item w3-button w3-right">Cart</a></div><p class="w3-padding">Page content…</p>';

const ANIM = lines(
  '<div class="w3-container w3-teal',
  '            w3-animate-top">Slide from top</div>',
  '<div class="w3-container w3-orange',
  '            w3-animate-left">Slide from left</div>',
  '<div class="w3-container w3-black',
  '            w3-animate-zoom">Zoom in</div>',
  '<div class="w3-container w3-pale-red',
  '            w3-animate-opacity">Fade in</div>',
);

export const demos: Record<string, Demo> = {
  containers: {
    fileName: 'containers.html',
    code: lines('<div class="w3-container w3-teal">', '  <h3>Moonkiln</h3>', '</div>', '<div class="w3-container">', '  <p>Handmade ceramics, fired slow.</p>', '</div>'),
    highlightLines: [1, 4],
  },
  panels: {
    fileName: 'panels.html',
    code: lines('<div class="w3-panel w3-pale-yellow', '            w3-leftbar w3-border-yellow">', '  <p>Free shipping over $50</p>', '</div>', '<div class="w3-panel w3-card">', '  <p>New glaze: Tide</p>', '</div>'),
    highlightLines: [1, 2],
  },
  borders: {
    fileName: 'borders.html',
    code: lines('<p class="w3-border w3-padding">Boxed</p>', '<p class="w3-border-top w3-padding">Top</p>', '<p class="w3-bottombar w3-border-teal">', '  Bottom bar</p>', '<p class="w3-border w3-border-teal', '  w3-round w3-padding">Rounded</p>'),
    pageCss: '.page p{margin:10px 0}',
  },
  cards: {
    fileName: 'cards.html',
    code: lines('<div class="w3-card-4" style="width:240px">', '  <img src="mug.svg" class="w3-image">', '  <div class="w3-container">', '    <h4>Ember Mug</h4>', '    <p>$24</p>', '  </div>', '</div>'),
    highlightLines: [1],
  },
  padding: {
    fileName: 'padding.html',
    code: lines('<p class="w3-light-grey w3-padding">', '  16px all around</p>', '<p class="w3-light-grey w3-padding-large">', '  Large padding</p>', '<p class="w3-light-grey w3-padding-64">', '  64px top and bottom</p>'),
    highlightLines: [1, 3, 5],
  },
  margins: {
    fileName: 'margins.html',
    code: lines('<div class="w3-light-grey w3-margin">', '  Margin all around</div>', '<div class="w3-light-grey w3-margin-top">', '  Margin top</div>', '<div class="w3-light-grey w3-section">', '  Section: top and bottom</div>'),
    highlightLines: [1, 3, 5],
  },
  buttons: {
    fileName: 'buttons.html',
    code: BTN,
    fontSize: 24,
    highlightLines: [6, 7],
    states: [
      {at: 0.64, html: BTN},
      {at: 0.78, html: hov(BTN, '<button class="w3-button w3-block')},
      {at: 0.92, html: BTN},
    ],
  },
  flexbox: {
    fileName: 'flexbox.html',
    code: lines('<div class="w3-flex w3-gap">', '  <div class="w3-container w3-teal">Item 1</div>', '  <div class="w3-container w3-orange">Item 2</div>', '  <div class="w3-container w3-black">Item 3</div>', '</div>', '', '<div class="w3-flex-column w3-gap">', '  <div class="w3-container w3-teal">A</div>', '  <div class="w3-container w3-orange">B</div>', '</div>'),
    fontSize: 22,
    highlightLines: [1, 7],
    pageCss: '.page .w3-gap{margin-bottom:14px}',
  },
  flexhelpers: {
    fileName: 'flex-helpers.html',
    code: lines('<div class="w3-flex-between w3-teal">', '  <span>Home</span>', '  <span>Shop</span>', '  <span>Cart</span>', '</div>', '<div class="w3-flex-align-center w3-gap">', '  <img src="mug.svg" style="width:90px">', '  <b>Ember Mug</b>', '  <span class="w3-flex-spacer">$24</span>', '</div>'),
    fontSize: 22,
    highlightLines: [1, 6, 9],
    pageCss: '.page .w3-flex-between{padding:12px 16px;margin-bottom:16px}',
  },
  grid: {
    fileName: 'grid.html',
    code: lines('<div class="w3-grid w3-gap"', '  style="grid-template-columns:', '         repeat(3, 1fr)">', '  <img src="mug.svg" class="w3-image">', '  <img src="vase.svg" class="w3-image">', '  <img src="bowl.svg" class="w3-image">', '  <img src="bowl.svg" class="w3-image">', '  <img src="mug.svg" class="w3-image">', '  <img src="vase.svg" class="w3-image">', '</div>'),
    fontSize: 22,
    highlightLines: [1, 2, 3],
  },
  gridhelpers: {
    fileName: 'gap.html',
    code: lines('<div class="w3-grid w3-gap-small"', '  style="grid-template-columns:repeat(4,1fr)">', '  <b class="w3-teal">1</b><b class="w3-teal">2</b>', '  <b class="w3-teal">3</b><b class="w3-teal">4</b>', '</div>', '<div class="w3-grid w3-gap-large w3-margin-top"', '  style="grid-template-columns:repeat(4,1fr)">', '  <b class="w3-orange">1</b><b class="w3-orange">2</b>', '  <b class="w3-orange">3</b><b class="w3-orange">4</b>', '</div>'),
    fontSize: 21,
    highlightLines: [1, 6],
    pageCss: '.page b{padding:14px;text-align:center;color:#fff}',
  },
  rows: {
    fileName: 'rows.html',
    code: lines('<div class="w3-row-padding">', '  <div class="w3-third w3-teal">One</div>', '  <div class="w3-third w3-orange">Two</div>', '  <div class="w3-third w3-black">Three</div>', '</div>', '<div class="w3-row w3-margin-top">', '  <div class="w3-half w3-light-grey">Half</div>', '  <div class="w3-half w3-pale-red">Half</div>', '</div>'),
    fontSize: 23,
    pageCss: '.page .w3-third,.page .w3-half{padding:18px;text-align:center}.page .w3-third{color:#fff}',
  },
  cells: {
    fileName: 'cells.html',
    code: lines('<div class="w3-cell-row">', '  <div class="w3-cell w3-cell-middle w3-teal"', '       style="width:35%;height:140px">', '    Menu</div>', '  <div class="w3-cell w3-cell-middle w3-orange">', '    Content</div>', '</div>'),
    fontSize: 23,
    pageCss: '.page .w3-cell{text-align:center;color:#fff;font-size:20px}',
  },
  pages: {
    fileName: 'content.html',
    code: lines('<div class="w3-content w3-border">', '  <header class="w3-container w3-teal">', '    <h3>Moonkiln</h3>', '  </header>', '  <p class="w3-padding">', '    Content stays centered and readable.', '  </p>', '</div>'),
    fontSize: 22,
  },
  positioning: {
    fileName: 'positioning.html',
    code: lines('<div class="w3-display-container">', '  <img src="kiln.svg" class="w3-image">', '  <div class="w3-display-topleft w3-padding">', '    Moonkiln</div>', '  <div class="w3-display-middle w3-xlarge">', '    Fired slow</div>', '  <div class="w3-display-bottomright w3-padding">', '    Since 2019</div>', '</div>'),
    fontSize: 22,
    highlightLines: [3, 5, 7],
    pageCss: '.page .w3-display-container{color:#fff}',
  },
  colors: {
    fileName: 'colors.html',
    code: lines('<div class="w3-container w3-teal">teal</div>', '<div class="w3-container w3-orange">orange</div>', '<div class="w3-container w3-pale-green">', '  pale-green</div>', '<p class="w3-text-red">w3-text-red</p>', '<p class="w3-border w3-border-blue">', '  w3-border-blue</p>'),
    highlightLines: [1, 2, 5],
  },
  defaults: {
    fileName: 'defaults.html',
    code: lines('<h2>Heading two</h2>', '<p>A paragraph with a <a href="#">link</a>.</p>', '<table>', '  <tr><td>Mug</td><td>$24</td></tr>', '</table>', '<img src="mug.svg" width="200">'),
    pageCss: '.page td{padding:6px 14px}',
  },
  text: {
    fileName: 'text.html',
    code: lines('<p class="w3-xxlarge">Big text</p>', '<p class="w3-center w3-large">Centered</p>', '<p class="w3-opacity">Softened text</p>', '<p class="w3-small">Small text</p>', '<p class="w3-text-teal w3-wide">TEAL, WIDE</p>'),
  },
  fonts: {
    fileName: 'fonts.html',
    code: lines('<p class="w3-serif w3-xlarge">Serif</p>', '<p class="w3-sans-serif w3-xlarge">Sans</p>', '<p class="w3-monospace w3-xlarge">Mono</p>', '<p class="w3-cursive w3-xlarge">Cursive</p>', '<p class="w3-wide w3-xlarge">WIDE</p>'),
  },
  darkmode: {
    fileName: 'dark.html',
    code: DARK(true),
    fontSize: 25,
    highlightLines: [1],
    states: [
      {at: 0.64, html: DARK(false)},
      {at: 0.8, html: DARK(true)},
    ],
  },
  variables: {
    fileName: 'variables.html',
    code: lines('<style>', '  :root {', '    --w3-font-family: Georgia, serif;', '    --w3-surface-alt: #ffe7d6;', '    --w3-border-color: #ff7a3d;', '  }', '</style>', '<table class="w3-table-all">', '  <tr><th>Item</th><th>Price</th></tr>', '  <tr><td>Mug</td><td>$24</td></tr>', '  <tr><td>Vase</td><td>$58</td></tr>', '</table>'),
    fontSize: 22,
    highlightLines: [3, 4, 5],
  },
  rtl: {
    fileName: 'rtl.html',
    code: RTL(true),
    fontSize: 23,
    highlightLines: [1],
    states: [
      {at: 0.64, html: RTL(false)},
      {at: 0.8, html: RTL(true)},
    ],
  },
  notes: {
    fileName: 'notes.html',
    code: lines('<div class="w3-note">', '  <p>Tip: our mugs are dishwasher safe.</p>', '</div>', '<p>Wash gently if the rim is gold.</p>'),
    fontSize: 25,
  },
  quotes: {
    fileName: 'quotes.html',
    code: lines('<div class="w3-panel w3-leftbar w3-light-grey">', '  <p class="w3-xlarge w3-serif">', '    <i>"Clay remembers every touch."</i></p>', '  <p>Moonkiln potter</p>', '</div>'),
    fontSize: 22,
  },
  alerts: {
    fileName: 'alerts.html',
    code: ALERT,
    fontSize: 23,
    highlightLines: [2, 3],
    states: [
      {at: 0.64, html: ALERT},
      {at: 0.78, html: hov(ALERT, '<span onclick="closeAlert()"')},
      {at: 0.9, html: '<p class="w3-opacity w3-padding">Alert closed.</p>'},
    ],
  },
  tables: {
    fileName: 'tables.html',
    code: lines('<table class="w3-table-all w3-hoverable">', '  <tr class="w3-teal">', '    <th>Piece</th><th>Size</th><th>Price</th>', '  </tr>', '  <tr><td>Mug</td><td>300 ml</td><td>$24</td></tr>', '  <tr><td>Vase</td><td>25 cm</td><td>$58</td></tr>', '  <tr><td>Bowl</td><td>18 cm</td><td>$32</td></tr>', '</table>'),
    fontSize: 21,
    highlightLines: [1],
    states: [
      {at: 0.64, html: lines('<table class="w3-table-all w3-hoverable">', '  <tr class="w3-teal"><th>Piece</th><th>Size</th><th>Price</th></tr>', '  <tr><td>Mug</td><td>300 ml</td><td>$24</td></tr>', '  <tr><td>Vase</td><td>25 cm</td><td>$58</td></tr>', '  <tr><td>Bowl</td><td>18 cm</td><td>$32</td></tr>', '</table>')},
      {at: 0.8, html: lines('<table class="w3-table-all w3-hoverable">', '  <tr class="w3-teal"><th>Piece</th><th>Size</th><th>Price</th></tr>', '  <tr><td>Mug</td><td>300 ml</td><td>$24</td></tr>', '  <tr data-hover><td>Vase</td><td>25 cm</td><td>$58</td></tr>', '  <tr><td>Bowl</td><td>18 cm</td><td>$32</td></tr>', '</table>')},
    ],
  },
  lists: {
    fileName: 'lists.html',
    code: lines('<ul class="w3-ul w3-border w3-hoverable">', '  <li>Mugs</li>', '  <li>Vases</li>', '  <li>Bowls</li>', '  <li>Gift cards</li>', '</ul>'),
    fontSize: 25,
  },
  bars: {
    fileName: 'bars.html',
    code: lines('<div class="w3-bar w3-black">', '  <a href="#" class="w3-bar-item w3-button">', '    Moonkiln</a>', '  <a href="#" class="w3-bar-item w3-button">', '    Shop</a>', '  <a href="#" class="w3-bar-item w3-button', '    w3-right w3-teal">Cart</a>', '</div>'),
  },
  dropdowns: {
    fileName: 'dropdown.html',
    code: DROP,
    fontSize: 22,
    highlightLines: [1, 3],
    pageCss: '.page{min-height:300px}',
    states: [
      {at: 0.64, html: DROP},
      {at: 0.76, html: hov(DROP, '<div class="w3-dropdown-hover"')},
      {at: 0.92, html: DROP},
    ],
  },
  accordions: {
    fileName: 'accordion.html',
    code: lines('<button onclick="toggle(\'faq1\')"', '  class="w3-button w3-block w3-left-align', '  w3-light-grey">Shipping?</button>', '<div id="faq1" class="w3-container w3-hide">', '  <p>We ship worldwide in 3 days.</p>', '</div>'),
    fontSize: 23,
    highlightLines: [4],
    states: [
      {at: 0.64, html: ACC(false)},
      {at: 0.78, html: ACC(true)},
    ],
  },
  navigation: {
    fileName: 'nav.html',
    code: lines('<nav class="w3-bar-block w3-light-grey">', '  <a href="#" class="w3-bar-item w3-button">', '    Mugs</a>', '  <a href="#" class="w3-bar-item w3-button', '    w3-teal">Vases</a>', '  <a href="#" class="w3-bar-item w3-button">', '    Bowls</a>', '</nav>'),
  },
  codereuse: {
    fileName: 'include.html',
    code: lines('<div w3-include-html="header.html"></div>', '', '<script>', '  w3.includeHTML();', '</script>'),
    fontSize: 25,
    highlightLines: [1, 4],
    states: [
      {at: 0.64, html: INC_BEFORE},
      {at: 0.78, html: INC_AFTER},
    ],
  },
  sidebar: {
    fileName: 'sidebar.html',
    code: lines('<nav class="w3-sidebar w3-bar-block w3-black"', '     style="width:160px">', '  <a href="#" class="w3-bar-item w3-button">', '    Shop</a>', '  <a href="#" class="w3-bar-item w3-button">', '    About</a>', '</nav>', '<div style="margin-left:160px">', '  <h3 class="w3-padding">Moonkiln</h3>', '</div>'),
    fontSize: 22,
    highlightLines: [1, 8],
  },
  tabs: {
    fileName: 'tabs.html',
    code: lines('<div class="w3-bar w3-light-grey">', '  <button class="w3-bar-item w3-button"', '    onclick="openTab(\'Details\')">', '    Details</button>', '  <button class="w3-bar-item w3-button"', '    onclick="openTab(\'Shipping\')">', '    Shipping</button>', '</div>', '<div id="Details" class="w3-container">', '  <p>Stoneware, 300 ml.</p>', '</div>'),
    fontSize: 22,
    states: [
      {at: 0.64, html: TABS(0)},
      {at: 0.8, html: TABS(1)},
    ],
  },
  images: {
    fileName: 'images.html',
    code: lines('<img src="mug.svg" class="w3-image"', '     style="width:50%">', '<img src="vase.svg" class="w3-round"', '     style="width:40%">', '<img src="bowl.svg" class="w3-circle"', '     style="width:120px;height:120px;', '            object-fit:cover">'),
    fontSize: 23,
    highlightLines: [1, 3, 5],
  },
  display: {
    fileName: 'display.html',
    code: lines('<div class="w3-display-container">', '  <img src="vase.svg" class="w3-image">', '  <div class="w3-display-bottommiddle', '              w3-display-hover w3-black">', '    Quick view</div>', '</div>'),
    fontSize: 24,
    highlightLines: [3, 4],
    states: [
      {at: 0.64, html: '<div class="w3-display-container"><img src="vase.svg" class="w3-image"><div class="w3-display-bottommiddle w3-display-hover w3-black">Quick view</div></div>'},
      {at: 0.8, html: '<div class="w3-display-container" data-hover><img src="vase.svg" class="w3-image"><div class="w3-display-bottommiddle w3-display-hover w3-black">Quick view</div></div>'},
    ],
  },
  inputs: {
    fileName: 'inputs.html',
    code: lines('<input class="w3-input w3-border"', '       placeholder="Email">', '<p><input class="w3-check" type="checkbox"', '          checked> Gift wrap</p>', '<p><input class="w3-radio" type="radio"', '          checked> Standard</p>', '<select class="w3-select w3-border">', '  <option>Mug</option>', '</select>'),
    fontSize: 23,
  },
  round: {
    fileName: 'round.html',
    code: lines('<p class="w3-teal w3-padding w3-round-small">', '  round-small</p>', '<p class="w3-teal w3-padding w3-round">round</p>', '<p class="w3-teal w3-padding w3-round-xlarge">', '  round-xlarge</p>', '<p class="w3-teal w3-padding w3-round-xxlarge">', '  round-xxlarge</p>'),
    fontSize: 22,
  },
  badges: {
    fileName: 'badges.html',
    code: lines('<button class="w3-button w3-teal">', '  Cart <span class="w3-badge w3-red">3</span>', '</button>', '<span class="w3-badge w3-orange">12</span>', '<span class="w3-badge w3-black w3-xlarge">9</span>'),
    fontSize: 24,
    pageCss: '.page .w3-badge{margin:0 8px}',
  },
  tags: {
    fileName: 'tags.html',
    code: lines('<span class="w3-tag w3-teal">Mugs</span>', '<span class="w3-tag w3-orange w3-round">New</span>', '<span class="w3-tag w3-black w3-round-xlarge">', '  Sale</span>'),
    fontSize: 24,
    pageCss: '.page .w3-tag{margin-right:10px;font-size:20px}',
  },
  animations: {
    fileName: 'animate.html',
    code: ANIM,
    fontSize: 22,
    states: [
      {at: 0.62, html: ANIM},
      {at: 0.8, html: ANIM},
    ],
  },
  effects: {
    fileName: 'effects.html',
    code: lines('<img src="mug.svg" class="w3-opacity"', '     style="width:30%">', '<img src="mug.svg" class="w3-grayscale"', '     style="width:30%">', '<img src="mug.svg" class="w3-sepia"', '     style="width:30%">', '<img src="mug.svg" class="w3-hover-shadow"', '     style="width:30%">'),
    fontSize: 22,
    pageCss: '.page img{margin:6px}',
  },
  pagination: {
    fileName: 'pagination.html',
    code: PAGES(1),
    fontSize: 25,
    highlightLines: [3],
    states: [
      {at: 0.64, html: PAGES(1)},
      {at: 0.78, html: PAGES(2)},
      {at: 0.9, html: PAGES(3)},
    ],
  },
  progress: {
    fileName: 'progress.html',
    code: lines('<div class="w3-light-grey w3-round">', '  <div class="w3-container w3-teal', '              w3-round w3-center"', '       style="width:25%">25%</div>', '</div>'),
    fontSize: 24,
    highlightLines: [2],
    states: [
      {at: 0.64, html: PROG(25)},
      {at: 0.76, html: PROG(60)},
      {at: 0.88, html: PROG(90)},
    ],
  },
  slideshow: {
    fileName: 'slides.html',
    code: lines('<div class="w3-display-container">', '  <img src="mug.svg" class="w3-image">', '  <button class="w3-button w3-black', '    w3-display-left">❮</button>', '  <button class="w3-button w3-black', '    w3-display-right">❯</button>', '</div>'),
    fontSize: 23,
    highlightLines: [2],
    states: [
      {at: 0.64, html: SLIDE('mug.svg')},
      {at: 0.76, html: SLIDE('vase.svg')},
      {at: 0.88, html: SLIDE('bowl.svg')},
    ],
  },
  modal: {
    fileName: 'modal.html',
    code: lines('<button onclick="openModal()"', '  class="w3-button w3-teal">Quick view</button>', '<div id="m" class="w3-modal">', '  <div class="w3-modal-content w3-animate-top', '       w3-card-4 w3-container">', '    <h3>Ember Mug</h3>', '    <p>Stoneware, $24</p>', '  </div>', '</div>'),
    fontSize: 22,
    highlightLines: [3, 4],
    states: [
      {at: 0.64, html: MODAL(false)},
      {at: 0.76, html: MODAL(true)},
      {at: 0.92, html: MODAL(false)},
    ],
  },
  tooltips: {
    fileName: 'tooltip.html',
    code: CART_CODE,
    fontSize: 25,
    highlightLines: [1, 3],
    states: [
      {at: 0.64, html: CART_CODE},
      {at: 0.78, html: hov(CART_CODE, '<div class="w3-tooltip"')},
    ],
  },
  code: {
    fileName: 'code.html',
    code: lines('<div class="w3-code">', '  &lt;button class="w3-button"&gt;', '  Shop&lt;/button&gt;', '</div>', '<p>Use <span class="w3-codespan">w3-card</span>', '  for shadows.</p>'),
    fontSize: 23,
  },
  filters: {
    fileName: 'filter.html',
    code: lines('<input class="w3-input w3-border"', '  oninput="w3.filterHTML(\'#list\',', '    \'li\', this.value)">', '<ul id="list" class="w3-ul">', '  <li>Ember Mug</li>', '  <li>Tide Vase</li>', '  <li>Dune Bowl</li>', '</ul>'),
    fontSize: 23,
    highlightLines: [2, 3],
    states: [
      {at: 0.64, html: FILTER(['Ember Mug', 'Tide Vase', 'Dune Bowl'], '')},
      {at: 0.78, html: FILTER(['Ember Mug'], 'mug')},
    ],
  },
  material: {
    fileName: 'material.html',
    code: lines('<div class="w3-bar w3-teal w3-card-4">', '  <span class="w3-bar-item">Moonkiln</span>', '</div>', '<div class="w3-row-padding w3-margin-top">', '  <div class="w3-half">', '    <div class="w3-card w3-orange w3-padding">', '      Mugs</div>', '  </div>', '  <div class="w3-half">', '    <div class="w3-card w3-black w3-padding">', '      Vases</div>', '  </div>', '</div>'),
    fontSize: 21,
  },
};

// Scenes shown with the desktop -> tablet -> phone stage (the code is the page).
export const responsiveCode: Record<string, {code: string; fontSize?: number; pageCss?: string}> = {
  responsive: {
    code: lines('<div class="w3-row-padding">', '  <div class="w3-col s12 m6 l4">', '    <img src="mug.svg" class="w3-image">', '  </div>', '  <div class="w3-col s12 m6 l4">', '    <img src="vase.svg" class="w3-image">', '  </div>', '  <div class="w3-col s12 m12 l4">', '    <img src="bowl.svg" class="w3-image">', '  </div>', '</div>'),
    fontSize: 22,
  },
  columns12: {
    code: lines('<div class="w3-row">', '  <div class="w3-col m3 w3-teal">3</div>', '  <div class="w3-col m9 w3-orange">9</div>', '</div>', '<div class="w3-row">', '  <div class="w3-col m4 w3-black">4</div>', '  <div class="w3-col m4 w3-teal">4</div>', '  <div class="w3-col m4 w3-orange">4</div>', '</div>'),
    fontSize: 22,
    pageCss: '.page .w3-col{padding:22px;color:#fff;text-align:center;font-size:20px}',
  },
  mobile: {
    code: lines('<nav class="w3-bar w3-black">', '  <a class="w3-bar-item w3-button w3-mobile">', '    Shop</a>', '  <a class="w3-bar-item w3-button w3-mobile">', '    About</a>', '  <a class="w3-bar-item w3-button w3-mobile">', '    Cart</a>', '</nav>'),
    fontSize: 22,
  },
  pages: {
    code: lines('<div class="w3-content w3-border">', '  <header class="w3-container w3-teal">', '    <h3>Moonkiln</h3>', '  </header>', '  <p class="w3-padding">', '    Content stays centered and readable.', '  </p>', '</div>'),
    fontSize: 22,
    pageCss: '.page .w3-content{margin-top:14px}',
  },
  visibility: {
    code: lines('<p class="w3-hide-small w3-teal w3-padding">', '  Hidden on phones</p>', '<p class="w3-hide-medium w3-orange w3-padding">', '  Hidden on tablets</p>', '<p class="w3-hide-large w3-black w3-padding">', '  Hidden on desktops</p>', '<p class="w3-show w3-border w3-padding">', '  Always shown</p>'),
    fontSize: 22,
    pageCss: '.page p{margin:8px 0}',
  },
  case: {
    code: lines('<nav class="w3-bar w3-black">', '  <span class="w3-bar-item">Moonkiln</span>', '  <a class="w3-bar-item w3-button w3-right">', '    Cart</a>', '</nav>', '<header class="w3-container w3-orange', '        w3-center w3-padding-48">', '  <h1 class="w3-jumbo">Fired slow.</h1>', '</header>', '<div class="w3-row-padding w3-margin-top">', '  <div class="w3-col m4">', '    <img src="mug.svg" class="w3-image"></div>', '  <div class="w3-col m4">', '    <img src="vase.svg" class="w3-image"></div>', '  <div class="w3-col m4">', '    <img src="bowl.svg" class="w3-image"></div>', '</div>', '<footer class="w3-container w3-black', '        w3-margin-top"><p>© Moonkiln</p></footer>'),
    fontSize: 19,
  },
};
