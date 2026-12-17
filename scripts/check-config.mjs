import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const script = new URL('configure-site.mjs', import.meta.url);
const configFile = new URL('../public-config.js', import.meta.url);
const previous = await readFile(configFile, 'utf8').catch((error) => {
  if (error.code !== 'ENOENT') throw error;
  return null;
});
const run = (env, args = ['--production']) => spawnSync(process.execPath, [fileURLToPath(script), ...args], { env: { ...process.env, NODE_ENV: '', PUBLIC_SITE_URL: '', SUPPORT_EMAIL: '', ...env }, encoding: 'utf8' });
try {
  assert.notEqual(run({}).status, 0, 'Production must reject missing settings');
  assert.notEqual(run({ PUBLIC_SITE_URL: 'http://deployment.invalid', SUPPORT_EMAIL: 'support@deployment.invalid' }).status, 0, 'Production must require HTTPS');
  assert.notEqual(run({ PUBLIC_SITE_URL: 'https://deployment.invalid', SUPPORT_EMAIL: 'bad address' }).status, 0, 'Invalid email must fail');
  assert.equal(run({ PUBLIC_SITE_URL: 'https://deployment.invalid/project/', SUPPORT_EMAIL: 'support@deployment.invalid' }).status, 0);
  const generated = await readFile(configFile, 'utf8');
  assert(generated.includes('https://deployment.invalid/project/') && generated.includes('support@deployment.invalid'));
} finally {
  if (previous !== null) await writeFile(configFile, previous);
  else assert.equal(run({}, []).status, 0, 'Initialize an unconfigured development preview');
}
console.log('Validated production configuration guards and preserved the existing configuration.');
