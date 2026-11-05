import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { PDFParse } = require('pdf-parse');

const dir = 'pyq_folder/manually_downlaoded';
const file = 'Bihar-STET-Computer-Science-2019-Official-Paper-2-English_compressed.pdf';

async function main() {
  const buf = fs.readFileSync(path.join(dir, file));
  const parser = new PDFParse(new Uint8Array(buf));
  
  // Check page count and attachments/images
  console.log('Checking PDF structure...');
  const info = await parser.getInfo();
  console.log('PDF Info:', info);
  
  // Try getImage for page 2
  try {
    const img = await parser.getImage({ pageNumber: 2 });
    console.log('Page 2 image found:', !!img, img ? `width: ${img.width}, height: ${img.height}` : '');
  } catch (e) {
    console.log('Error getting image:', e.message);
  }
}

main().catch(console.error);
