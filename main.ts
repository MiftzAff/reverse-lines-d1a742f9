import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
const text = readFileSync('/input/' + file, 'utf8');
let output = [...text].reverse().join('').split('\n').reverse().join('\n');
if (text && !text.endsWith('\n')) output += '\n';
writeFileSync('/output/' + file.slice(0, -2) + 'out', output);
