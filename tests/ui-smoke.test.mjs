import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!doctype html><html><body></body></html>', {url:'https://example.invalid/'});
for (const key of ['window','document','HTMLElement','SVGElement','Node','Event','MutationObserver','getComputedStyle']) Object.defineProperty(globalThis,key,{value: key==='window'?dom.window:dom.window[key],configurable:true,writable:true});
class TestResizeObserver { observe(){} unobserve(){} disconnect(){} }
globalThis.ResizeObserver = dom.window.ResizeObserver = TestResizeObserver;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let outbound=0;
globalThis.fetch = async ()=>{outbound++;throw new Error('Network disabled in local smoke test')};
const React = (await import('react')).default;
const {render,screen,fireEvent,cleanup}=await import('@testing-library/react');
const App=(await import('../bnm_security_ai.jsx')).default;
test('Bilingual dashboard and all eight tabs render; offline risk, readiness and training work',()=>{
 const v=render(React.createElement(App));
 assert.ok(screen.getByText(/TRAINING DEMO/));
 assert.equal(v.container.firstElementChild.getAttribute('dir'),'ltr');
 fireEvent.click(screen.getByRole('button',{name:'العربية'}));
 assert.equal(v.container.firstElementChild.getAttribute('dir'),'rtl');
 assert.ok(screen.getByText(/عرض تدريبي فقط/));
 fireEvent.click(screen.getByRole('button',{name:'English'}));
 assert.equal(v.container.firstElementChild.getAttribute('dir'),'ltr');
 for(const label of ['Agentic Hub & Mesh','Risk Assessment Engine','Facility Readiness','Crisis Simulator (TTX)','Preparedness Training','Executive Reports','Open Agentic Spec','Executive Dashboard']){
   fireEvent.click(screen.getByRole('button',{name:label,exact:true}));
   assert.ok(v.container.querySelector('main h2'),label+' rendered');
 }
 fireEvent.click(screen.getByRole('button',{name:'Risk Assessment Engine',exact:true}));
 fireEvent.click(screen.getByRole('button',{name:'Run Multi-Agent Assessment'}));
 assert.equal(outbound,0,'offline assessment makes no network requests');
 fireEvent.click(screen.getByRole('button',{name:'Facility Readiness',exact:true}));
 const b=v.container.querySelector('main input[type=checkbox]');
 assert.ok(b);
 const before=b.checked;fireEvent.click(b);assert.notEqual(b.checked,before);
 fireEvent.click(screen.getByRole('button',{name:'Crisis Simulator (TTX)',exact:true}));
 fireEvent.click(screen.getByRole('button',{name:'Launch Simulation'}));
 assert.ok(screen.getByText(/fictional facility reports an IT service disruption/i));
 assert.equal(outbound,0);
 cleanup();
});

test('All module identities remain distinct and accessible in both languages',()=>{
 const v=render(React.createElement(App));
 const root=v.container.querySelector('.bnm-shell');
 const buttons=[...root.querySelectorAll('.bnm-nav-item')];
 assert.equal(buttons.length,8);
 assert.equal(new Set(buttons.map(b=>b.dataset.module)).size,8);
 assert.equal(new Set(buttons.map(b=>b.querySelector('svg').getAttribute('class'))).size,8);
 for(const b of buttons){
  fireEvent.click(b);
  assert.equal(root.dataset.section,b.dataset.module);
  assert.equal(root.querySelectorAll('[aria-current="page"]').length,1);
  assert.equal(b.getAttribute('aria-current'),'page');
  assert.ok(root.querySelector('.bnm-hero h2').textContent);
  assert.ok(root.querySelector('.bnm-hero-icon svg'));
 }
 fireEvent.click(screen.getByRole('button',{name:'العربية'}));
 assert.equal(root.dir,'rtl');
 assert.equal(root.dataset.section,'spec');
 assert.ok(root.querySelector('.bnm-hero-kicker').textContent.includes('مرجع البروتوكول'));
 assert.equal(outbound,0);
 cleanup();
});
