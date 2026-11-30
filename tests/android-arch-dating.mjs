import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { pkg, adb, until, attach } from './android-preview-harness.mjs';
import { plaza, chapters } from '../content.js';

const files = readdirSync('.').filter(file => file.endsWith('.apk'));
assert.equal(files.length,1);
adb('install',files[0]);
adb('shell','am','start','-W','-n',pkg+'/.WallActivity');
const webview=await attach();
const {evaluate}=webview;
const visible=selector=>evaluate(`Boolean(document.querySelector(${JSON.stringify(selector)})?.getClientRects().length)`);
const select=selector=>`document.querySelector(${JSON.stringify(selector)})`;
const value=(selector,property)=>evaluate(`${select(selector)}?.${property}`);
const click=async selector=>{
  await until('Control not visible: '+selector,()=>visible(selector));
  await evaluate(`${select(selector)}.click()`);
};

try {
  await until('Game could not open',()=>visible('#app'));
  assert.equal(await value('footer > span:last-child','textContent'),process.env.WALL_TAG);
  await evaluate(`(() => {
    const language=document.querySelector('#lang');
    language.value='he';
    language.dispatchEvent(new Event('change',{bubbles:true}));
  })()`);
  await click('#start-campaign');
  for(const lesson of [plaza,...chapters.slice(0,5)]) {
    await click(`#choices [data-choice="${lesson.correct}"]`);
    await click('#next');
  }

  assert.equal(await value('#chapter','textContent'),'6');
  assert.equal(await evaluate('document.documentElement.dir'),'rtl');
  const saved=await evaluate('localStorage.getItem("wall.progress.v1")');
  await evaluate(`document.documentElement.style.fontSize='200%'`);
  await click('#arch-dating > summary');
  const sample='#arch-dating .arch-samples button:first-child';
  await until('The sample options did not load',()=>visible(sample));
  await evaluate(`${select(sample)}.focus()`);
  adb('shell','input','gamepad','keyevent','KEYCODE_BUTTON_A');
  const canvas='#arch-dating canvas';
  await until('The gamepad choice did not reveal the sprite',()=>visible(canvas));
  assert.equal(await evaluate(`${select(sample)}===document.activeElement`),true);
  assert.match(await value('#arch-dating figcaption','textContent'),/22–11/);
  const frame=()=>evaluate(`${select(canvas)}.toDataURL()`);
  const first=await frame();
  const expanded='#arch-dating .arch-phases button:last-child';
  await click(expanded);
  assert.notEqual(await frame(),first);
  assert.match(await value('#arch-dating figcaption','textContent'),/30–60/);
  assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);
  adb('shell','cmd','window','user-rotation','lock','1');
  await until('Landscape viewport unavailable',()=>evaluate('innerWidth>innerHeight'));
  assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth'),false);
  assert.match(await value('#arch-dating figcaption','textContent'),/30–60/);
  assert.equal(await evaluate('localStorage.getItem("wall.progress.v1")'),saved);
  console.log('Published APK reached Hebrew chapter 6. An Android gamepad key chose the seed sample, the arch widened, and rotation preserved the drawing and save.');
} finally {
  webview.close();
  adb('uninstall',pkg);
}
