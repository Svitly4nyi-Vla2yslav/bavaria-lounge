import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const app = await readFile(new URL('../assets/app.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../assets/style.css', import.meta.url), 'utf8');

test('Instagram story thumbnails open the first-party full-screen viewer', () => {
  assert.match(app, /item\.addEventListener\('click', \(\) => openInstagramStory\(index, item\)\)/);
  assert.match(app, /dialog\.className = 'instagram-story-viewer'/);
  assert.match(app, /video\.muted = false/);
  assert.match(app, /video\.play\(\)/);
  assert.match(app, /video\.onended = \(\) => showInstagramStory/);
});

test('Story viewer has a full viewport layout and visible media', () => {
  assert.match(css, /\.instagram-story-viewer\{[\s\S]*height:100dvh/);
  assert.match(css, /\.instagram-story-image,\.instagram-story-video[\s\S]*object-fit:contain/);
});
