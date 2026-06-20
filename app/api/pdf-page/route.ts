import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const page = parseInt(req.nextUrl.searchParams.get('page') || '1')
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>body{margin:0;background:#fff;display:flex;justify-content:center;align-items:flex-start;}</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
</head>
<body>
<canvas id="cv"></canvas>
<script>
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
async function render() {
  const pdf = await pdfjsLib.getDocument('https://blobs.vusercontent.net/blob/Inspiraciones_03-2026-gAW1OzJiX26Fd9KStPsjkEfoQ1rjvf.pdf').promise;
  const pg = await pdf.getPage(${page});
  const vp = pg.getViewport({ scale: 2.0 });
  const cv = document.getElementById('cv');
  cv.width = vp.width;
  cv.height = vp.height;
  await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
  document.title = 'ready';
}
render().catch(e => { document.title = 'error:' + e.message });
</script>
</body>
</html>`
  return new NextResponse(html, { headers: { 'Content-Type': 'text/html' } })
}
