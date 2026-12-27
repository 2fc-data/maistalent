import fs from 'node:fs';
const r = JSON.parse(fs.readFileSync('/tmp/opencode/detect.json', 'utf8'));
r.forEach((f, i) => {
  console.log(`[${i + 1}] ${f.antipattern} (${f.severity}) — ${f.snippet}`);
  console.log(`    selector: ${f.selector}`);
  console.log('');
});
console.log('total:', r.length);
