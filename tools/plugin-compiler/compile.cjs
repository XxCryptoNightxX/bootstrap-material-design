const { execFileSync } = require('node:child_process');
const { dirname, resolve } = require('node:path');
const root = resolve(__dirname, '../..');
const cli = resolve(dirname(require.resolve('@babel/cli/package.json')), 'bin/babel.js');
execFileSync(process.execPath, [cli, resolve(root, 'js/modules'), '--out-dir', resolve(root, 'js/dist'),
  '--config-file', resolve(__dirname, 'babel.config.cjs'), '--no-babelrc'], { cwd: root, stdio: 'inherit' });
