// Path of Trading settings overlay • AGPL-3.0
(async () => {
  'use strict';
  const host = document.createElement('div');
  host.id = 'path-of-trading';
  host.dataset.potLocal = 'overlay';
  const root = host.attachShadow({ mode: 'closed' });
  Lens.settingsRoot = root;
  const styles = new CSSStyleSheet();
  styles.replaceSync(`/* Global but prefixed: st- (shell), pb- (controls), tn- (tree). */
.settings-page {
  position: absolute;
  inset: 0;
  padding: 1rem;
  background: #040608;
  color: #d3d3d3;
  font-size: 13px;
  line-height: 1.2;
  overflow: hidden;
}
.settings-page,
.settings-page * {
  box-sizing: border-box;
  font-family: "Fontin", monospace, sans-serif;
  scrollbar-width: thin;
  scrollbar-color: #555555 #000000;
}
.settings-page ::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.settings-page ::-webkit-scrollbar-track {
  background: #000;
}
.settings-page ::-webkit-scrollbar-thumb {
  background: #555;
  border-radius: 0;
}
.settings-page ::-webkit-scrollbar-thumb:hover {
  background: #777;
}

.settings-shell {
  max-width: 1000px;
  height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  background: #000;
  border: 1px solid #777;
  box-shadow: 6px 6px 24px rgba(0, 0, 0, 0.85);
}
.st-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  background: #050505;
  border-bottom: 1px solid #777;
  flex-shrink: 0;
}
.st-header h2 {
  margin: 0;
  font-size: 15px;
  font-weight: bold;
  color: #e0e0e0;
}
.st-header-right {
  display: flex;
  gap: 6px;
  align-items: center;
}
.st-status {
  font-size: 11px;
  padding: 1px 6px;
  color: #a8e6cf;
  background: #0d1b16;
  border: 1px solid #2e6f56;
}
.st-status.muted {
  color: #888;
  background: none;
  border-color: #555;
}

.st-layout {
  flex: 1;
  min-height: 0;
  display: flex;
}
.st-nav {
  width: 160px;
  flex-shrink: 0;
  background: #050505;
  border-right: 1px solid #777;
}
.st-nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 12px;
  background: transparent;
  border: none;
  border-bottom: 1px solid #181818;
  color: #9a9a9a;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}
.st-nav-item:hover {
  background: #111;
  color: #fff;
}
.st-nav-item.active {
  background: #111;
  color: #fff;
  box-shadow: inset 2px 0 0 #fff;
}
.st-badge {
  font-size: 10px;
  padding: 0 4px;
  color: #bdbdbd;
  border: 1px solid #444;
  background: #000;
}
.st-content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
}

/* Groupbox / cards */
.st-card {
  border: 1px solid #777;
  background: #050505;
}
.st-card-head {
  padding: 4px 8px;
  border-bottom: 1px solid #333;
  font-size: 12px;
  color: #fff;
}
.st-card-body {
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.st-muted {
  color: #888;
  font-size: 11px;
}
.st-error {
  padding: 4px 8px;
  color: #ff8a8a;
  background: #1a0000;
  border: 1px solid #ff3333;
  font-size: 12px;
}
.st-empty {
  padding: 2rem 1rem;
  text-align: center;
  background: #000;
  color: #888;
  font-size: 12px;
}

/* Controls */
.st-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.st-input,
.st-select {
  height: 26px;
  padding: 0 6px;
  min-width: 0;
  background: #000;
  color: #fff;
  border: 1px solid #7f7f7f;
  border-radius: 0;
  font-size: 12px;
  outline: none;
}
.st-input {
  flex: 1;
}
.st-input:hover,
.st-input:focus,
.st-select:hover,
.st-select:focus {
  border-color: #fff;
}
.st-btn {
  height: 26px;
  padding: 0 10px;
  flex-shrink: 0;
  white-space: nowrap;
  background: #000;
  color: #fff;
  border: 1px solid #7f7f7f;
  border-radius: 0;
  font-size: 12px;
  cursor: pointer;
  transition:
    background 0.1s,
    border-color 0.1s;
}
.st-btn:hover:not(:disabled),
.st-btn:focus-visible {
  background: #111;
  border-color: #fff;
  outline: none;
}
.st-btn.primary {
  border-color: #fff;
}
.st-btn.small {
  height: 22px;
  padding: 0 6px;
  font-size: 11px;
}
.st-btn:disabled,
.st-select:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.st-seg {
  display: inline-flex;
}
.st-seg button {
  height: 26px;
  padding: 0 12px;
  margin-left: -1px;
  background: #000;
  color: #9a9a9a;
  border: 1px solid #7f7f7f;
  border-radius: 0;
  font-size: 12px;
  cursor: pointer;
}
.st-seg button:first-child {
  margin-left: 0;
}
.st-seg button:hover {
  color: #fff;
  border-color: #fff;
  position: relative;
}
.st-seg button.active {
  color: #fff;
  background: #111;
  border-color: #fff;
  position: relative;
  z-index: 1;
}

/* Square checkbox (master toggle) */
.pb-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  user-select: none;
}
.pb-check input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}
.pb-box {
  width: 14px;
  height: 14px;
  background: #000;
  border: 1px solid #7f7f7f;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.pb-check:hover .pb-box,
.pb-check input:focus-visible + .pb-box {
  border-color: #fff;
}
.pb-check input:checked + .pb-box {
  border-color: #fff;
}
.pb-check input:checked + .pb-box::after {
  content: "";
  width: 8px;
  height: 8px;
  background: #fff;
  display: block;
}
.pb-check.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Borderless icon buttons */
.pb-icon {
  height: 22px;
  min-width: 22px;
  padding: 0 4px;
  background: transparent;
  border: none;
  color: #888;
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
}
.pb-icon:hover {
  color: #fff;
}
.pb-icon.danger:hover {
  color: #ff5555;
}

/* ---------- Rules view ---------- */
.dim {
  opacity: 0.55;
}

/* Siblings are always spaced */
.tn-list,
.tn-gbody {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.tn-gbody {
  margin: 6px 0 0 10px;
  padding-left: 8px;
  border-left: 1px solid #333;
}

.tn-ghead {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 8px;
  background: #0a0a0a;
  border: 1px solid #777;
  cursor: pointer;
  user-select: none;
  font-size: 14px;
}
.tn-ghead:hover {
  background: #111;
  border-color: #fff;
}
.tn-gname {
  font-weight: bold;
  color: #fff;
}
.tn-gname-input {
  flex: 0 1 280px;
  height: 24px;
  font-size: 14px;
}
.tn-chev {
  width: 14px;
  color: #888;
  font-size: 11px;
  text-align: center;
  flex-shrink: 0;
}
.tn-count {
  margin-left: auto;
  color: #777;
  font-size: 11px;
  white-space: nowrap;
}
.tn-off {
  opacity: 0.45;
}

.tn-rule {
  background: #050505;
  border: 1px solid #555;
}
.tn-rule:hover,
.tn-rule.open {
  border-color: #fff;
}
.tn-rhead {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 2px 8px;
  cursor: pointer;
  user-select: none;
  font-size: 14px;
}
.tn-rname {
  font-weight: bold;
  white-space: nowrap;
}
.tn-rname-input {
  flex: 0 1 260px;
  height: 24px;
  font-size: 14px;
}
.tn-swatch {
  position: relative;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  border: 1px solid #fff;
  cursor: pointer;
}
.tn-swatch input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  padding: 0;
  border: none;
}
.cc-tab {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.cc-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 2px 0 8px;
  border-bottom: 1px solid #333;
  flex-shrink: 0;
}
.cc-head .st-seg {
  margin-left: auto;
}
.cc-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 0 0;
}
.pb-check-text {
  color: #fff;
}

/* ~1/5 of the row, right-aligned */
.add-row {
  display: flex;
  gap: 6px;
  width: 22%;
  min-width: 180px;
  margin-left: auto;
}
.add-btn {
  flex: 1;
  height: 30px;
  background: #000;
  color: #fff;
  font-size: 13px;
  border: 1px dashed #7f7f7f;
  border-radius: 0;
  cursor: pointer;
}
.add-btn:hover,
.add-btn:focus-visible {
  border-style: solid;
  border-color: #fff;
  outline: none;
}

.tn-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  margin-left: auto;
}
.tn-rname,
.tn-gname {
  cursor: text;
}
.tn-rhead:hover .hover-only,
.tn-ghead:hover .hover-only,
.tn-rhead:focus-within .hover-only {
  opacity: 1;
}

.tn-rbody {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid #333;
  background: #000;
}

/* Keyword input + chips */
.kw-input {
  width: 100%;
  height: 28px;
  padding: 0 8px;
  background: #000;
  color: #fff;
  border: 1px dashed #7f7f7f;
  border-radius: 0;
  font-size: 13px;
  outline: none;
}
.kw-input:hover,
.kw-input:focus {
  border-style: solid;
  border-color: #fff;
}
.kw-list,
.tn-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.tn-chips {
  padding: 8px;
  border-top: 1px solid #333;
  background: #000;
}

.pb-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 8px;
  font-size: 13px;
  color: var(--c, #fff);
  background: #000;
  border: 1px solid var(--c, #777);
  border-radius: 0;
  white-space: nowrap;
}
button.pb-chip {
  cursor: pointer;
}
button.pb-chip:hover {
  background: #1a1a1a;
}
.pb-chip.off {
  color: #666;
  border-color: #3a3a3a;
  background: #030303;
  text-decoration: line-through;
}
.pb-chip-x {
  padding: 0;
  background: none;
  border: none;
  color: inherit;
  opacity: 0.6;
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
}
.pb-chip-x:hover {
  opacity: 1;
}
/* Dropdown menus used by the reused drawer components */
.settings-page .dropdown {
  background: #000 !important;
  border: 1px solid #fff !important;
  border-radius: 0 !important;
  padding: 1px 0 !important;
  z-index: 1000 !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.85) !important;
}
.settings-page .dropdown li {
  font-size: 12px !important;
  line-height: 1.15 !important;
  color: #9a9a9a !important;
  background: #000 !important;
  padding: 1px 4px !important;
  cursor: pointer !important;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}
.settings-page .dropdown li.selected {
  color: #fff !important;
}
.settings-page .dropdown li:hover,
.settings-page .dropdown li.highlighted {
  background: #545454 !important;
  color: #fff !important;
}

/* Unified Combobox / Select Trigger (.pob-trigger) */
.pob-trigger {
  font-family: var(--font-styled);
  font-size: var(--font-size-sm);
  line-height: var(--leading-normal);
  height: 26px;
  width: 100%;
  min-width: 0;
  padding: 0 1.25rem 0 6px;
  background: #000000;
  border: 1px solid var(--color-mod-pseudo);
  border-radius: 0px;
  color: var(--colour-value-default, #ffffff);
  outline: none;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.35rem;
  cursor: pointer;
  text-align: left;
  position: relative;
}

.pob-trigger:hover:not(:disabled),
.pob-trigger:focus-visible,
.pob-trigger[aria-expanded="true"] {
  border-color: var(--colour-value-default, #ffffff);
}

.pob-trigger:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Unified Dropdown Menu (.pob-dropdown) */
.pob-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 100%;
  max-height: 260px;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: #000000;
  border: 1px solid var(--colour-value-default, #ffffff);
  border-radius: 0px;
  list-style: none;
  padding: 1px 0;
  margin: 2px 0 0 0;
  z-index: 1000;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.85);
}

.pob-dropdown li,
.pob-dropdown .pob-option {
  font-family: var(--font-styled);
  font-size: var(--font-size-sm);
  line-height: var(--leading-normal);
  padding: 2px 6px;
  min-height: 20px;
  cursor: pointer;
  color: var(--color-tier-neutral);
  background: #000000;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: flex;
  align-items: center;
  gap: 6px;
}

.pob-dropdown li.selected,
.pob-dropdown .pob-option.selected {
  color: var(--colour-value-default, #ffffff);
}

.pob-dropdown li:hover,
.pob-dropdown li.highlighted,
.pob-dropdown .pob-option:hover,
.pob-dropdown .pob-option.highlighted {
  background: #545454;
  color: var(--colour-value-default, #ffffff);
}

:host {
  all: initial;
  color-scheme: dark;
  --pot-font: PoTFont, FontinRegular, Verdana, sans-serif;
}
*,
.settings-page,
.settings-page * {
  font-family: var(--pot-font);
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
#launcher {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 3px;
  position: fixed;
  top: 96px;
  right: 0;
  z-index: 2147483640;
  padding: 7px 5px;
  width: 42px;
  height: 68px;
  background: #050505;
  color: #e0e0e0;
  border: 1px solid #777;
  border-right: none;
  box-shadow: -4px 5px 16px #0009;
  cursor: pointer;
}
.gear {
  font-size: 19px;
  line-height: 20px;
}
.logo {
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  height: 22px;
  width: 28px;
  background: center/contain no-repeat;
  font-size: 12px;
  color: #e0e0e0;
}
#launcher .logo {
  height: 30px;
}
#launcher:hover {
  background: #171717;
  border-color: #fff;
}
dialog.settings-page {
  inset: 0;
  position: fixed;
  margin: auto;
  height: min(840px, calc(100vh - 40px));
  width: min(1120px, calc(100vw - 40px));
  padding: 0;
  border: 0;
  background: #050505;
  box-shadow: 0 8px 24px #000e;
}
dialog::backdrop {
  background: rgba(0, 0, 0, 0.75);
}
.settings-shell {
  max-width: none;
}
.st-header {
  justify-content: flex-start;
  gap: 6px;
  padding: 3px 4px 3px 8px;
}
.st-header .logo {
  width: 22px;
  height: 17px;
  margin-right: 3px;
  font-size: 11px;
}
.st-header h2 {
  font-size: 15px;
  letter-spacing: 0.3px;
  font-weight: 400;
}
#status {
  margin-left: auto;
  color: #a8e6cf;
  font-size: 12px;
}
#status.error {
  color: #ff9797;
}
@media (max-width: 700px) {
  .st-layout {
    flex-direction: column;
  }
  .st-nav {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
  }
  .st-nav-item {
    width: auto;
  }
  .options {
    grid-template-columns: 1fr;
  }
}

.st-header .logo:not(:empty),
#launcher .logo:not(:empty) {
  border: 1px solid #777;
  color: #f2d594;
  background: #14120e;
}
#launcher .logo:not(:empty) {
  font-family: Georgia, serif;
}
.gear {
  font-variant-emoji: text;
}
.st-card-body > .row > label + label {
  margin-left: 7px;
}

:host {
  --color-mod-pseudo: #7f7f7f;
  --color-tier-neutral: #9a9a9a;
  --leading-normal: 1.2;
  --font-styled: var(--pot-font);
  --font-styled-bold: var(--pot-font);
  --font-size-sm: 12px;
  --font-size-xs: 11px;
  --font-size-base: 13px;
}
.settings-page :is(button, input, select, textarea, .st-btn),
dialog.settings-page,
#launcher {
  border-radius: 0 !important;
}
.settings-page :is(input[type='number'], input[type='text']) {
  appearance: textfield;
}
input[type=number] {appearance:textfield}
.settings-page {scrollbar-width:thin;scrollbar-color:#777 #111}
input::-webkit-inner-spin-button,
input::-webkit-outer-spin-button {
  appearance: none;
  margin: 0;
}
#close {
  background: transparent;
  color: #aaa;
  border: 0;
  width: 32px;
  cursor: pointer;
}
#close:hover {
  background: #b01c28;
  color: white;
}
.st-section {
  margin: 4px 5px 18px;
}
.st-section-title {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #fff9;
  border-bottom: 1px solid #ffffff1a;
  padding: 0 0 5px;
}
.st-section .st-card-body {
  padding: 9px 0 0;
}
:is(#look, #prices) .st-select {
  width: auto;
  min-width: 60px;
  max-width: 100%;
  padding: 3px 6px;
}
:is(#look, #prices) select option {
  background: black;
  color: #ddd;
}
:is(#look, #prices) label:not(.pb-check),
.row {
  display: flex;
  align-items: center;
  gap: 7px;
}
.row {
  flex-wrap: wrap;
  margin: 5px 0;
}
#prices label {
  margin-bottom: 10px;
}
.options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 8px 14px;
  margin-bottom: 8px;
}
.file {
  position: relative;
  overflow: hidden;
}
input[type='file'] {
  opacity: 0;
  width: 1px;
  height: 1px;
  position: absolute;
}
#look input[type='color'] {
  height: 24px;
  width: 44px;
  background: black;
  border: 1px solid #777;
  padding: 0;
}
input[type='range'] {
  accent-color: #ccc;
  width: 210px;
  padding: 0;
  cursor: ew-resize;
}
:is(#look, #prices) :is(p, small) {
  font-size: 12px;
  line-height: 1.55;
  color: #aaa;
  margin: 4px 0;
  display: block;
}
#look .st-card-body > .pb-check {
  margin-bottom: 7px;
}
#colors {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
#groups {
  flex: 1;
  min-width: 0;
}
dialog.adjusting::backdrop {
  background: transparent;
}
.settings-page [hidden] {
  display: none !important;
}
#status {
  max-width: 52%;
  text-align: right;
}

:host {
  --color-mod-fractured: #a29162;
  --color-rarity-currency: #aa9e82;
  --font-size-default: 13px;
}
#rateEditor {
  margin: 10px 4px;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
#rateEditor .pb-check {
  margin: 3px 0;
}
#rateEditor input,
#rateEditor select,
#rateEditor button {
  border-radius: 0;
}
#prices .st-card-body {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
#prices .st-card-body label {
  margin: 0;
}
#prices .st-card-body select {
  max-width: 210px;
}
#rateEditor .ex-list {
  overflow: visible;
}
#rateEditor .ex-block {
  min-width: 540px;
}
#rateEditor .cb-dropdown {
  z-index: 10;
}
#profile {
  max-width: 90%;
}

#rateEditor .cb-wrapper:has(.cb-dropdown) {
  z-index: 60;
}
#rateEditor .ex-list {
  overflow-x: auto;
}
#rateEditor .ex-block {
  padding: 6px 4px;
}
#rateEditor .ex-cur span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#rateEditor .ex-life {
  max-width: 145px;
}
#look select#profile {
  max-width: min(100%, 415px);
}

#about {margin:8px;max-width:740px}
.about-links {margin-top:10px;border:1px solid #444}
.about-links a {display:grid;grid-template-columns: minmax(150px,1fr) 2fr auto;align-items:center;gap:10px;padding:12px;color:#eee;background:#080808;text-decoration:none}
.about-links a+a {border-top:1px solid #333}
.about-links small {color:#aaa;overflow-wrap:anywhere;font-size:12px}
.about-links a:hover,.about-links a:focus-visible {background:#171717;color:#fff;box-shadow:inset 2px 0 #fff}
@media(max-width:680px){.about-links a{grid-template-columns:1fr auto}.about-links small{grid-row:2;grid-column:1/-1}}
`);
  root.adoptedStyleSheets = [styles];
  const template = document.createElement('template');
  template.innerHTML = `<button type="button" id="launcher" title="Path of Trading settings" aria-label="Path of Trading settings"><span class="logo">PoT</span><span class="gear">⚙</span></button>
<dialog class="settings-page" aria-label="Path of Trading settings">
 <div class="settings-shell">
  <header class="st-header"><span class="logo">PoT</span><h2>Path of Trading &nbsp; / &nbsp; Settings</h2><span id="status" role="status"></span><button class="st-btn" id="close" aria-label="Close settings">✕</button></header>
  <div class="st-layout">
   <nav class="st-nav">
    <button class="st-nav-item active" data-tab="look">Basic</button>
    <button class="st-nav-item" data-tab="groups">Stat Groups</button>
    <button class="st-nav-item" data-tab="colors">Color Coding</button>
    <button class="st-nav-item" data-tab="prices">Exchange</button>

    <button class="st-nav-item" data-tab="about">About</button>
   </nav>
   <main class="st-content">
    <section id="look">
     <div class="st-section">
      <div class="st-section-title">Trade display</div>
      <div class="st-card-body">
       <div class="options">
        <label class="pb-check"><input type="checkbox" data-key="filters"><span class="pb-box"></span><span class="pb-check-text">Filter colors</span></label>
        <label class="pb-check"><input type="checkbox" data-key="filterIcons"><span class="pb-box"></span><span class="pb-check-text">Filter icons</span></label>
        <label class="pb-check"><input type="checkbox" data-key="sources"><span class="pb-box"></span><span class="pb-check-text">Modifier source icons</span></label>
        <label class="pb-check"><input type="checkbox" data-key="collapseBonded"><span class="pb-box"></span><span class="pb-check-text">Collapse inactive Bonded rune mods</span></label>
        <label class="pb-check"><input type="checkbox" data-key="hideRunes"><span class="pb-box"></span><span class="pb-check-text">Hide all rune mods</span></label>
        <label class="pb-check"><input type="checkbox" data-key="openInApp"><span class="pb-box"></span><span class="pb-check-text">Show “Open in App” on Search</span></label>
        <label class="pb-check"><input type="checkbox" data-key="oneLine"><span class="pb-box"></span><span class="pb-check-text">One-line item names</span></label>
       </div>
      </div>
     </div>
     <div class="st-section"><div class="st-section-title">Background</div>
      <div class="st-card-body">
       <div class="row"><select class="st-select" data-key="background" aria-label="Background"><option value="native">Website default</option><option value="solid">Solid color</option><option value="image">Local image</option></select>
        <input data-bg="solid" type="color" data-key="tint" aria-label="Background color"><label data-bg="image" class="file st-btn">Select image…<input id="wallpaper" type="file" accept="image/png,image/jpeg,image/webp"></label>
        <button class="st-btn" id="clearBg">Remove</button><small data-bg="image" id="bgStatus"></small></div>
       <label data-bg="image">Background dim <input type="range" min="0" max="100" data-key="shade"><output></output></label>
      </div>
     </div>
     <div class="st-section"><div class="st-section-title">Merchant history</div><div class="st-card-body">
      <div class="row"><label>Profile <select id="profile" class="st-select" data-key="profile"><option value="auto">Automatic · signed-in account and current game</option></select></label></div>
      <small>The website’s league stays selected. Choose a previous league from Saved leagues to view its items for this game.</small>
      <div class="row"><button class="st-btn" id="export">Export history</button>
       <label class="file st-btn">Import history<input type="file" id="import" accept=".json,application/json"></label>
       <small id="archiveStatus">Sold items from Merchant History in both games. Import merges profiles and skips duplicates.</small></div>
     </div></div>
    </section>
    <section id="groups" hidden></section>
    <section id="colors" hidden></section>
    <section id="prices" hidden>
     <div class="st-section"><div class="st-section-title">Relative prices</div><div class="st-card-body">
      <label class="pb-check"><input type="checkbox" data-key="convert"><span class="pb-box"></span><span class="pb-check-text">Show converted prices on listings</span></label>
      <label>Path of Exile <select class="st-select" data-key="target"></select></label>
      <label>Path of Exile 2 <select class="st-select" data-key="target2"></select></label>
     </div></div>
     <div class="st-section-title">Exchange rates</div>
     <div id="rateEditor"></div>
    </section>
    <section id="about" hidden>
      <div class="about-links"><a href="https://github.com/Aurecueil/PathOfTradingExtension" target="_blank" rel="noopener noreferrer"><span>Extension on GitHub</span><small>github.com/Aurecueil/PathOfTradingExtension</small><span aria-hidden="true">↗</span></a>
<a href="https://github.com/Aurecueil/PathOfTrading" target="_blank" rel="noopener noreferrer"><span>Desktop app on GitHub</span><small>github.com/Aurecueil/PathOfTrading</small><span aria-hidden="true">↗</span></a>
<a href="https://discord.gg/jZAdpPaFpK" target="_blank" rel="noopener noreferrer"><span>Discord</span><small>discord.gg/jZAdpPaFpK</small><span aria-hidden="true">↗</span></a>
<a href="https://ko-fi.com/aurecueil" target="_blank" rel="noopener noreferrer"><span>Ko-fi</span><small>ko-fi.com/aurecueil</small><span aria-hidden="true">↗</span></a></div>
    </section>
   </main>
  </div>
 </div>
</dialog>
`;
  root.append(template.content);
  document.body.append(host);
  const launcher = root.getElementById('launcher');
  let anchor, panel;
  function placeLauncher() {
    const rect = anchor?.getBoundingClientRect();
    const box = panel?.getBoundingClientRect();
    const inset = box && box.left > 0 ? Math.max(0, innerWidth - box.left) : 0;
    launcher.style.top = (rect?.height ? Math.round(rect.bottom) + 4 : 96) + 'px';
    launcher.style.right = (innerWidth - inset > 60 ? inset : 0) + 'px';
  }
  const sizes = new ResizeObserver(placeLauncher);
  function findAnchor() {
    const button = panel?.querySelector('button[class*="expand-button"],button:has(img[src*="logo"]):has(svg)');
    if (anchor !== button) {
      sizes.disconnect();
      anchor = button;
      if (anchor) sizes.observe(anchor);
      if (panel) sizes.observe(panel);
    }
    placeLauncher();
  }
  const sidebarChanges = new MutationObserver(findAnchor);
  function observeSidebar() {
    const next = document.getElementById('better-trading-container');
    if (panel === next) return;
    panel = next;
    sidebarChanges.disconnect();
    if (panel) sidebarChanges.observe(panel, {childList:true, subtree:true});
    findAnchor();
  }
  new MutationObserver(observeSidebar).observe(document.body,{childList:true});
  observeSidebar();
  window.addEventListener('resize',placeLauncher);
  document.addEventListener('transitionend',e=>{ if (e.target===panel) placeLauncher(); });

  const $ = (id) => root.getElementById(id);
  const el = (tag, txt = '') => {
    const n = document.createElement(tag);
    n.textContent = txt;
    return n;
  };
  const db = browser.storage.local;
  const dialog = root.querySelector('dialog');
  await Lens.ready;
  const data = await db.get(['settings', 'wallpaper']);
  let cfg = Lens.settings(data.settings);
  Lens.setStats = async (enabled) => {
    cfg.stats = enabled;
    await save();
  };
  browser.storage.onChanged.addListener((changes, area) => {
    if (
      area === 'local' &&
      dialog.open &&
      Object.keys(changes).some((k) => /^(potSale|sale)\|/.test(k))
    )
      profiles();
    if (area !== 'local' || !changes.settings?.newValue) return;
    cfg = Lens.settings(changes.settings.newValue);
    if (dialog.open && !dialog.classList.contains('adjusting')) sync();
  });
  const controls = [...root.querySelectorAll('[data-key]')];
  for (const [index, key] of ['target', 'target2'].entries()) {
    const n = controls.find((n) => n.dataset.key === key);
    for (const id of Lens.catalog.targets[index]) {
      const label = Lens.catalog.names[id] || id.split('-').join(' ');
      n.add(new Option(label, id));
    }
  }
  function status(msg, bad = false) {
    $('status').classList.toggle('error', bad);
    $('status').textContent = msg;
  }
  async function save(extra = {}) {
    try {
      await db.set({ settings: cfg, ...extra });
      Object.assign(data, extra);
      status('Saved');
      fileStatus();
    } catch {
      status('Could not save. Check available disk space.', true);
    }
  }
  function sync() {
    for (const n of root.querySelectorAll('[data-bg]')) n.hidden = cfg.background !== n.dataset.bg;
    $('clearBg').hidden = cfg.background !== 'image' || !data.wallpaper;

    for (const n of controls) {
      const k = n.dataset.key;
      if (n.type === 'checkbox') n.checked = cfg[k];
      else n.value = cfg[k];
      if (n.type === 'range') n.nextElementSibling.textContent = cfg[k] + '%';
    }
  }
  sync();
  for (const n of controls)
    n.oninput = () => {
      const k = n.dataset.key;
      cfg[k] =
        n.type === 'checkbox'
          ? n.checked
          : n.type === 'range'
          ? n.valueAsNumber
          : n.value;
      if (k === 'tint') cfg.background = 'solid';
      if (n.type !== 'number') sync();
      if (k === 'shade' && dialog.classList.contains('adjusting')) {
        Lens.shade?.(cfg.shade);
        return;
      }
      save();
    };
  const slider = root.querySelector('[data-key=shade]');
  slider.onpointerdown = (e) => {
    if (e.button !== 0) return;
    dialog.classList.add('adjusting');
    slider.setPointerCapture(e.pointerId);
  };
  function finishDim() {
    if (!dialog.classList.contains('adjusting')) return;
    dialog.classList.remove('adjusting');
    save();
  }
  for (const key of ['pointerup', 'pointercancel', 'lostpointercapture'])
    slider.addEventListener(key, finishDim);
  window.addEventListener('blur', finishDim);
  const switchTab = (key) => {
    status('');
    Lens.editor(key, key === 'prices' ? $('rateEditor') : $(key), status);

    for (const btn of root.querySelectorAll('[data-tab]'))
      btn.classList.toggle('active', btn.dataset.tab === key);
    for (const section of root.querySelectorAll('main>section'))
      section.hidden = section.id !== key;
    root.querySelector('main').scrollTop = 0;
    if (key === 'look') {
      profiles();
    }
  };
  for (const button of root.querySelectorAll('[data-tab]'))
    button.onclick = () => switchTab(button.dataset.tab);
  $('launcher').onclick = async () => {
    Object.assign(data, await db.get(['settings', 'wallpaper']));
    cfg = Lens.settings(data.settings);
    sync();
    fileStatus();
    status('');
    switchTab(root.querySelector('.st-nav-item.active').dataset.tab);
    dialog.showModal();
  };
  $('close').onclick = () => dialog.close();
  root.addEventListener('keydown', (e) => e.stopPropagation());
  dialog.addEventListener('close', () => {
    finishDim();
    Lens.editor(null);
  });
  dialog.onmousedown = (e) => {
    if (e.target === dialog) dialog.close();
  };
  Lens.assets.then(async (assets) => {
    if (assets.logo)
      for (const n of root.querySelectorAll('.logo')) {
        n.textContent = '';
        n.style.backgroundImage = 'url("' + assets.logo + '")';
      }
    if (assets.font) {
      try {
        const face = new FontFace('PoTFont', 'url("' + assets.font + '")');
        document.fonts.add(await face.load());
      } catch {}
    }
  });
  async function profiles() {
    const choices = new Map();
    for (const entry of await Lens.archive()) {
      if (entry.game!==Lens.historyGame) continue;
      const key = JSON.stringify([entry.account, entry.game]);
      choices.set(key, entry.account + ' · ' + entry.game);
    }
    const sel = $('profile');
    sel.length = 1;
    for (const [key, name] of choices) sel.add(new Option(name, key));
    sel.value = choices.has(cfg.profile) ? cfg.profile : 'auto';
  }
  Lens.saveRateOption = (key, value) => {
    cfg[key] = value;
    save();
  };
  $('wallpaper').onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      if (!['image/png', 'image/webp', 'image/jpeg'].includes(file.type))
        throw Error('Use PNG, JPG or WebP.');
      const bitmap = await createImageBitmap(file);
      bitmap.close();
      const wallpaper = await read(file);
      cfg.background = 'image';
      await save({ wallpaper });
      sync();
    } catch (err) {
      status(err.message || 'Unsupported local file', true);
    }
  };
  function fileStatus() {
    $('bgStatus').textContent = data.wallpaper ? 'Image saved' : 'JPG, WebP or PNG';
    $('clearBg').hidden = cfg.background !== 'image' || !data.wallpaper;
  }
  fileStatus();
  function read(file) {
    return new Promise((ok, fail) => {
      const r = new FileReader();
      r.onload = () => ok(r.result);
      r.onerror = () => fail(Error('Unable to read file'));
      r.readAsDataURL(file);
    });
  }
  $('clearBg').onclick = () => {
    cfg.background = 'native';
    sync();
    save({ wallpaper: '' });
  };
  $('export').onclick = async () => {
    const sales = await Lens.archive();
    const link = el('a');
    link.href = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify(
            { format: 'Path of Trading history', version: 4, sales },
            null,
            2
          ),
        ],
        { type: 'application/json' }
      )
    );
    link.download = 'path-of-trading-history.json';
    root.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    status('Exported ' + sales.length + ' sales');
  };
  $('import').onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const sales = Array.isArray(data)
        ? data
        : data.format === 'Path of Trading history' && [1, 2, 3, 4].includes(data.version)
        ? data.sales
        : null;
      if (!Array.isArray(sales)) throw Error();
      // Legacy backups may mix sales with records from the retired search feature.
      const rows = sales.filter(row => !String(row?.key).startsWith('search|') && !row?.path);
      const existing = new Map((await Lens.archive()).map(s=>[s.key,s])),
        fresh = Object.create(null);
      for (const row of rows) {
        const { game, name, seen, stamp, account, league, key } = row;
        if (
          !['PoE 1', 'PoE 2'].includes(game) ||
          typeof name !== 'string' ||
          !Number.isFinite(seen) ||
          typeof key !== 'string'
        )
          throw Error();
        if (
          !/^(potSale|sale)\|/.test(key) ||
          typeof account !== 'string' ||
          typeof league !== 'string' ||
          (stamp != null && typeof stamp !== 'string')
        ) throw Error();
        if (!Lens.completeSale(row)) continue;
        const extra = Lens.saleExtras(row);
        const dest = Lens.saleKey({...row, ...extra});
        const prev = fresh[dest] || existing.get(dest);
        if (!prev || ((!prev.item || (!prev.item_id && extra.item_id)) && extra.item && prev.account===account && prev.game===game && prev.league===league))
          fresh[dest] = { game, name, seen, account, league, stamp: stamp || '', ...extra };
      }
      const count = Object.keys(fresh).length;
      if (count) {
        await db.set(fresh);
        await profiles();
      }
      status('Imported ' + count + ' sales • ' + (rows.length - count) + ' duplicates or incomplete sales skipped');
    } catch {
      status('Could not import. Choose a valid Path of Trading history JSON file.', true);
    }
  };
})();
