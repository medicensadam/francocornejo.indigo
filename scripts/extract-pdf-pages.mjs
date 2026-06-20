import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { createCanvas } from 'canvas';

const OUTPUT_DIR = '/vercel/share/v0-project/public/catalog';
mkdirSync(OUTPUT_DIR, { recursive: true });

// dynamic import pdfjs legacy node build
const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs');

const data = new Uint8Array(readFileSync('/tmp/catalogo.pdf'));
const loadingTask = pdfjsLib.getDocument({ data });
const pdf = await loadingTask.promise;
const totalPages = pdf.numPages;
console.log('Total pages:', totalPages);

for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
  try {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 2.0 });
    const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height));
    const ctx = canvas.getContext('2d');
    await page.render({ canvasContext: ctx, viewport }).promise;
    const buffer = canvas.toBuffer('image/jpeg', { quality: 0.85 });
    const outPath = join(OUTPUT_DIR, `page-${String(pageNum).padStart(3, '0')}.jpg`);
    writeFileSync(outPath, buffer);
    console.log('Saved:', outPath);
  } catch(e) {
    console.error('Error page', pageNum, e.message);
  }
}
console.log('Done!');
