#!/usr/bin/env node
/*
  Ashwood build: merges every file listed in src/manifest.json into ONE self-contained
  www/index.html (no network, no bundler), checks the result for syntax errors, and
  copies it into the Android project so Android Studio picks it up immediately.

    node tools/build.js           build once
    node tools/build.js --watch   rebuild whenever a file in src/ changes
*/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'www', 'index.html');
const ANDROID = path.join(ROOT, 'android', 'app', 'src', 'main', 'assets', 'public', 'index.html');

const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');

function build() {
  const t0 = Date.now();
  const manifest = JSON.parse(read('manifest.json'));
  const css = manifest.css.map(read).join('\n');

  // Concatenate modules, remembering where each one starts so errors can be traced back.
  const starts = [];
  let js = "{\n'use strict';\n";
  for (const f of manifest.js) {
    starts.push({ file: f, line: js.split('\n').length });
    js += `/* ===== ${f} ===== */\n${read(f).replace(/\r\n/g, '\n')}\n`;
  }
  js += '}\n';

  try {
    new vm.Script(js, { filename: 'ashwood.js' });
  } catch (e) {
    const m = /ashwood\.js:(\d+)/.exec(e.stack || '');
    if (m) {
      const ln = +m[1];
      let at = starts[0];
      for (const s of starts) if (s.line <= ln) at = s;
      console.error(`\n✖ Syntax error in src/${at.file} (around line ${ln - at.line}): ${e.message}\n`);
    } else console.error('\n✖ Syntax error:', e.message, '\n');
    return false;
  }

  const html = read('index.template.html')
    .replace('/*@CSS@*/', () => css)
    .replace('/*@JS@*/', () => js);

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, html);
  if (fs.existsSync(path.dirname(ANDROID))) fs.writeFileSync(ANDROID, html);
  console.log(`✔ built www/index.html  (${manifest.js.length} modules, ${(html.length / 1024).toFixed(1)} KB, ${Date.now() - t0} ms)`);
  return true;
}

const ok = build();
if (process.argv.includes('--watch')) {
  console.log('watching src/ …  (Ctrl+C to stop)');
  let timer = null;
  fs.watch(SRC, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(build, 120);
  });
} else if (!ok) process.exit(1);
