import { readFile, writeFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const collection = JSON.parse(await readFile(new URL('postman/StationeryStore.postman_collection.json', root), 'utf8'));
const selected = new Set([
  'POST /api/auth/register', 'POST /api/auth/login', 'GET /api/auth/me',
  'GET /api/products', 'GET /api/product-variants', 'GET /api/cart', 'GET /api/checkout/options',
]);
function flatten(items) {
  return items.flatMap(item => item.item ? flatten(item.item) : [item]);
}
const requests = flatten(collection.item).filter(item => selected.has(item.name) || /^(400|401|403|404) - /.test(item.name));
if (requests.length !== 15) throw new Error('Collection changed; review smoke request selection.');
collection.item = [{ name: 'Local smoke', item: requests }];
const baseUrl = process.argv[2] || 'http://localhost:10000';
if (!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(baseUrl)) throw new Error('Use a local loopback backend.');
for (const variable of collection.variable) {
  if (variable.key === 'baseUrl') variable.value = baseUrl;
}
await mkdir(new URL('.cache/', root), { recursive: true });
await writeFile(new URL('.cache/stationery-smoke.postman_collection.json', root), JSON.stringify(collection, null, 2) + '\n');
console.log('Created .cache/stationery-smoke.postman_collection.json (15 requests, local only).');
