import { readFile } from 'node:fs/promises';

const file = process.argv[2];
if (!file) throw new Error('Usage: node checklist.mjs cases.json');
const cases = JSON.parse(await readFile(file, 'utf8'));
const tracks = new Map([
  ['new', 'New interface'],
  ['regression', 'Existing interface'],
  ['touch', 'Touch interface'],
]);
const ids = new Set();
if (!Array.isArray(cases) || !cases.length) throw new Error('Supply a non-empty case array.');
for (const item of cases) {
  if (!item || typeof item.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id) ||
      ids.has(item.id) || !tracks.has(item.track) || !Number.isInteger(item.width) || item.width < 320 ||
      typeof item.action !== 'string' || !item.action.trim() || typeof item.expect !== 'string' || !item.expect.trim()) {
    throw new Error('Each case needs a unique slug, a valid track, a viewport and observable steps.');
  }
  ids.add(item.id);
}
for (const [track, label] of tracks) {
  const selected = cases.filter(item => item.track === track);
  if (!selected.length) continue;
  console.log('## ' + label + '\n');
  for (const item of selected) console.log('- [ ] ' + item.id + ' at ' + item.width +
    'px. ' + item.action + ' Expect: ' + item.expect);
  console.log();
}
