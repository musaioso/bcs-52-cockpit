'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(ROOT, 'assets', 'styles.css'), 'utf8');

function rootVariables() {
  const block = css.match(/:root\s*\{([\s\S]*?)\}/);
  assert.ok(block, ':root variables exist');
  const vars = {};
  for (const match of block[1].matchAll(/(--[a-z-]+)\s*:\s*([^;]+);/g)) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

test('bundled Noto Serif Bengali is declared for Bengali script and exists locally', () => {
  const fontFile = path.join(ROOT, 'assets', 'fonts', 'NotoSerifBengali-Variable.ttf');
  assert.equal(fs.existsSync(fontFile), true, 'NotoSerifBengali-Variable.ttf is bundled');
  const faces = Array.from(css.matchAll(/@font-face\s*\{([\s\S]*?)\}/g)).map((m) => m[1]);
  const serifFace = faces.find((face) => /font-family\s*:\s*["']Noto Serif Bengali["']/.test(face));
  assert.ok(serifFace, 'Noto Serif Bengali @font-face is declared');
  assert.match(serifFace, /fonts\/NotoSerifBengali-Variable\.ttf/);
  assert.match(serifFace, /font-weight\s*:\s*100\s+900/, 'variable weight range is declared');
  assert.match(serifFace, /unicode-range\s*:[^;]*U\+0980-09FF/i, 'face covers the Bengali Unicode block');
  const sansFace = faces.find((face) => /font-family\s*:\s*["']Noto Sans Bengali["']/.test(face));
  assert.equal(sansFace, undefined, 'Noto Sans Bengali is no longer registered as a site font');
});

test('English fonts are bundled locally and declared before the Bangla fallback', () => {
  const faces = Array.from(css.matchAll(/@font-face\s*\{([\s\S]*?)\}/g)).map((m) => m[1]);
  for (const [family, file, licence] of [
    ['Inter', 'Inter-Variable-latin.woff2', 'Inter-OFL.txt'],
    ['Source Serif 4', 'SourceSerif4-Variable-latin.woff2', 'SourceSerif4-OFL.txt']
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, 'assets', 'fonts', file)), true, `${file} is bundled`);
    assert.equal(fs.existsSync(path.join(ROOT, 'assets', 'fonts', licence)), true, `${licence} is bundled`);
    const face = faces.find((entry) => new RegExp(`font-family\\s*:\\s*["']${family}["']`).test(entry));
    assert.ok(face, `${family} @font-face is declared`);
    assert.ok(face.includes(`fonts/${file}`), `${family} loads the local file`);
    assert.match(face, /font-display\s*:\s*swap/);
    assert.match(face, /unicode-range\s*:[^;]*U\+0000-00FF/i, `${family} is a Latin face`);
  }
  const allCssAndHtml = css;
  assert.equal(/fonts\.(googleapis|gstatic)\.com/i.test(allCssAndHtml), false, 'no CDN font references');
});

test('English stacks lead with Inter and Source Serif 4, Bangla stacks lead with Noto Serif Bengali', () => {
  const vars = rootVariables();
  for (const name of ['--sans', '--serif', '--bangla', '--bangla-title']) {
    assert.ok(vars[name], `${name} is defined`);
    assert.equal(/Noto Sans Bengali/i.test(vars[name]), false, `${name} does not reference Noto Sans Bengali`);
  }
  assert.match(vars['--sans'], /^["']?Inter["']?(\s*,|$)/, `--sans starts with Inter: ${vars['--sans']}`);
  assert.match(vars['--sans'], /Noto Serif Bengali/, '--sans keeps a Bangla fallback');
  assert.match(vars['--serif'], /^["']?Source Serif 4["']?(\s*,|$)/, `--serif starts with Source Serif 4: ${vars['--serif']}`);
  assert.match(vars['--serif'], /Noto Serif Bengali/, '--serif keeps a Bangla fallback');
  for (const name of ['--bangla', '--bangla-title']) {
    assert.match(vars[name], /^["']?Noto Serif Bengali["']?(\s*,|$)/, `${name} starts with Noto Serif Bengali: ${vars[name]}`);
  }
});

test('no CSS font stack falls back to Noto Sans Bengali or puts Nirmala before Noto Serif for Bangla', () => {
  const declarations = Array.from(css.matchAll(/font-family\s*:\s*([^;]+);/g)).map((m) => m[1].trim());
  assert.ok(declarations.length > 0);
  for (const stack of declarations) {
    assert.equal(/Noto Sans Bengali/i.test(stack), false, `stack still references Noto Sans Bengali: ${stack}`);
    if (/^var\(/i.test(stack)) continue;
    if (/Nirmala|Bangla/i.test(stack)) {
      const serifAt = stack.indexOf('Noto Serif Bengali');
      const nirmalaAt = stack.indexOf('Nirmala');
      assert.ok(serifAt >= 0 && (nirmalaAt < 0 || serifAt < nirmalaAt), `Bangla fallback order: ${stack}`);
    }
  }
  const bodyRule = css.match(/(?:^|\n)body\s*\{([\s\S]*?)\}/);
  assert.ok(bodyRule, 'body rule exists');
  assert.match(css, /--sans:\s*["']?Inter["']?/, 'body/UI sans stack starts with Inter');
});
