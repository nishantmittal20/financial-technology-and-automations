import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const config = JSON.parse(await readFile('wrangler.jsonc', 'utf8'));
assert.equal(config.name, 'nishant-mittal-finance-tech');
assert.equal(config.pages_build_output_dir, './dist');
for (const binding of ['main', 'assets', 'd1_databases', 'kv_namespaces', 'r2_buckets', 'vars']) assert.equal(config[binding], undefined, `Unexpected server configuration: ${binding}`);

const files = await readdir('dist', { recursive: true });
for (const file of ['index.html', 'nm-logo.svg', '_headers', path.join('evidence', 'alphabet-pilot.json')]) assert.ok(files.includes(file), `Missing release asset: ${file}`);
for (const file of files) {
  assert.ok(!/(^|[/\\])(?:\.local|\.env(?:\..*)?|\.git|node_modules)([/\\]|$)/.test(file), `Private material in static output: ${file}`);
  assert.notEqual(path.basename(file), '_worker.js', 'This release has no server execution');
}
const html = await readFile('dist/index.html', 'utf8');
const entry = html.match(/src="([^"]+\.js)"/);
assert.ok(entry, 'Missing application bundle');
assert.ok((await stat(path.join('dist', entry[1].replace(/^\//, '')))).isFile());
assert.equal(await readFile('dist/evidence/alphabet-pilot.json', 'utf8'), await readFile('public/evidence/alphabet-pilot.json', 'utf8'));
const headers = await readFile('dist/_headers', 'utf8');
for (const header of ['X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy']) assert.ok(headers.includes(header));
console.log('Pages release assets, entry bundle, headers and public evidence verified.');
