const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { readdirSync, readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const babel = require('@babel/core');
require('./compile.cjs');
const root = resolve(__dirname, '../..');
const files = readdirSync(resolve(root, 'js/modules')).filter(file => file.endsWith('.js'));
assert.ok(files.length > 0, 'compile real plugin sources');
for (const file of files) {
  const output = resolve(root, 'js/dist', file);
  assert.ok(readFileSync(output, 'utf8').trim(), file + ' output must not be empty');
  execFileSync(process.execPath, ['--check', output]);
}
const fixture = babel.transformSync('const answer = () => ({ value: 42 }); result = answer()?.value ?? 0;', {
  configFile: resolve(__dirname, 'babel.config.cjs'), babelrc: false,
}).code;
const sandbox = { result: null };
vm.runInNewContext(fixture, sandbox);
assert.equal(sandbox.result, 42);
console.log(`${files.length} actual plugins compiled and syntax checked; modern-syntax fixture executes correctly.`);
