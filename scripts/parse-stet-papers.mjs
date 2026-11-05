import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { PDFParse } = require('pdf-parse');

const dir = 'pyq_folder/manually_downlaoded';

async function parseFormat2(filePath) {
  const base = path.basename(filePath);
  const buf = fs.readFileSync(filePath);
  const parser = new PDFParse(new Uint8Array(buf));
  const res = await parser.getText();
  const rawText = typeof res === 'string' ? res : res.text;

  const blocks = rawText.split(/(?=Q\.\d+\s+)/i).filter(b => b.trim().startsWith('Q.'));
  let validCount = 0;
  for (const block of blocks) {
    const qMatch = block.match(/^Q\.(\d+)\s+([\s\S]*?)(?=Ans\s+A\.)/i);
    if (!qMatch) continue;
    const optA = block.match(/Ans\s+A\.\s*([\s\S]*?)(?=B\.)/i)?.[1]?.trim();
    const optB = block.match(/B\.\s*([\s\S]*?)(?=C\.)/i)?.[1]?.trim();
    const optC = block.match(/C\.\s*([\s\S]*?)(?=D\.)/i)?.[1]?.trim();
    const optD = block.match(/D\.\s*([\s\S]*?)(?=Question\s+Type)/i)?.[1]?.trim();
    if (optA && optB && optC && optD) validCount++;
  }
  console.log(`✔ ${base}: ${validCount} / ${blocks.length} questions parsed.`);
  return validCount;
}

async function main() {
  const files = [
    'Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-03-Nov-2025-Shift-1-Eng.pdf',
    'Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-03-Nov-2025-Shift-2-Eng.pdf',
    'Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-04-Nov-2025-Shift-2-Eng.pdf',
    'Bihar-STET-Class-11-12-Computer-Science-Official-Paper-II-Held-On_-07-Nov-2025-Shift-1-Eng.pdf',
  ];

  let total = 0;
  for (const f of files) {
    total += await parseFormat2(path.join(dir, f));
  }
  console.log(`\n🎉 Total from these 4 papers: ${total} questions!`);
}

main().catch(console.error);
