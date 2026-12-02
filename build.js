// Compiles the .jsx sources into plain browser scripts.
// Run `node build.js` after editing any .jsx file.
const fs = require('fs');
const path = require('path');
const os = require('os');

const COMPONENTS_DIR = 'components';

const SOURCES = [
  'BubbleMenu.jsx',
  'bubble-menu-app.jsx',
  'ui/card-stack.jsx',
  'card-stack-app.jsx'
].map(source => path.join(COMPONENTS_DIR, source));

const BABEL_CACHE = path.join(os.tmpdir(), 'aurum-babel-standalone.js');

(async () => {
  if (!fs.existsSync(BABEL_CACHE)) {
    const lib = await fetch('https://unpkg.com/@babel/standalone/babel.min.js').then(r => r.text());
    fs.writeFileSync(BABEL_CACHE, lib);
  }
  const Babel = require(BABEL_CACHE);

  for (const source of SOURCES) {
    const code = fs.readFileSync(path.join(__dirname, source), 'utf8');
    const output = Babel.transform(code, {
      presets: [['react', { runtime: 'classic' }], 'env'],
      filename: source
    }).code;
    const target = source.replace(/\.jsx$/, '.js');
    fs.writeFileSync(
      path.join(__dirname, target),
      `// Generated from ${source} by build.js - do not edit directly.\n${output}\n`
    );
    console.log(`${source} -> ${target}`);
  }
})().catch(error => {
  console.error(error);
  process.exit(1);
});
