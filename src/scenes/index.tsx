import React from 'react';
import {demos, responsiveCode} from '../data/demos';
import {LiveCodeScene} from '../components/LiveCodeScene';
import {ResponsiveScene} from '../components/ResponsiveScene';
import {BeforeAfterScene} from '../components/BeforeAfterScene';

export type SceneProps = {title: string; subtitle?: string};
type SceneComponent = React.FC<SceneProps>;

const STORE = `<nav class="w3-bar w3-black">
  <span class="w3-bar-item">Moonkiln</span>
  <a class="w3-bar-item w3-button w3-right">Cart</a>
</nav>
<header class="w3-container w3-orange w3-center w3-padding-48">
  <h1 class="w3-jumbo">Fired slow.</h1>
  <p class="w3-xlarge">Handmade ceramics</p>
  <button class="w3-button w3-black w3-large w3-round">Shop the kiln</button>
</header>
<div class="w3-row-padding w3-margin-top">
  <div class="w3-col m4"><div class="w3-card"><img src="mug.svg" class="w3-image"><div class="w3-container"><h4>Ember Mug</h4><p>$24</p></div></div></div>
  <div class="w3-col m4"><div class="w3-card"><img src="vase.svg" class="w3-image"><div class="w3-container"><h4>Tide Vase</h4><p>$58</p></div></div></div>
  <div class="w3-col m4"><div class="w3-card"><img src="bowl.svg" class="w3-image"><div class="w3-container"><h4>Dune Bowl</h4><p>$32</p></div></div></div>
</div>`;

const registry: Record<string, SceneComponent> = {};

Object.keys(demos).forEach((id) => {
  registry[id] = (p) => <LiveCodeScene title={p.title} subtitle={p.subtitle} demo={demos[id]} />;
});
Object.keys(responsiveCode).forEach((id) => {
  const r = responsiveCode[id];
  registry[id] = (p) => <ResponsiveScene title={p.title} subtitle={p.subtitle} code={r.code} fontSize={r.fontSize} pageCss={r.pageCss} />;
});
registry.intro = (p) => <BeforeAfterScene title={p.title} subtitle={p.subtitle} html={STORE} linkLine={'<link rel="stylesheet" href="https://www.w3schools.com/w3css/6/w3.css">'} />;

export const sceneRegistry = registry;
