// Regenerates static/og.png and static/apple-touch-icon.png: node scripts/og.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#f4f1e9"/>
  <rect x="0" y="0" width="1200" height="4" fill="#14161a"/>
  <text x="80" y="96" font-family="Consolas,monospace" font-size="21" letter-spacing="3" fill="#8c2f2a">FILE 01 - PROFILE</text>
  <text x="74" y="250" font-family="Georgia,serif" font-size="130" fill="#14161a">Rodrick</text>
  <text x="74" y="376" font-family="Georgia,serif" font-size="130" font-style="italic" fill="#8c2f2a">Vyizigiro</text>
  <line x1="80" y1="436" x2="1120" y2="436" stroke="#cfc9ba" stroke-width="1"/>
  <text x="80" y="492" font-family="Georgia,serif" font-size="38" font-style="italic" fill="#5d5b55">Curious about security. Serious about the craft.</text>
  <text x="80" y="556" font-family="Consolas,monospace" font-size="20" letter-spacing="3" fill="#5d5b55">VANCOUVER, BC   .   COMPTIA SECURITY+</text>
  <rect x="946" y="516" width="174" height="46" fill="none" stroke="#8c2f2a"/>
  <text x="966" y="546" font-family="Consolas,monospace" font-size="19" letter-spacing="2" fill="#8c2f2a">OPEN TO WORK</text>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('static/og.png');
await sharp(readFileSync('static/favicon.svg')).resize(180, 180).png().toFile('static/apple-touch-icon.png');
console.log('done');
