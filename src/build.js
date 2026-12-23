// Turns src/app.js into public/app.js, in a form old TV browsers understand. The version number comes from package.json. Run: npm i typescript && node src/build.js
const ts = require(process.env.TS || 'typescript'), fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const out = ts.transpileModule(read('app.js').replace('/* ES */', () => read('es.js')).replace('__VERSION__', require('../package.json').version.replace(/\.0$/, '')), { compilerOptions: { target: ts.ScriptTarget.ES5, module: ts.ModuleKind.None, downlevelIteration: true, ignoreDeprecations: '6.0' } }).outputText;
fs.writeFileSync(path.join(__dirname, '../public/app.js'), '// Built from src/app.js. Edit that file, then run src/build.js.\n' + read('polyfills.js') + out);
