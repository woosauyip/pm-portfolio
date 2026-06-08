// PDF 文本提取 — pdfjs-dist (Mozilla PDF.js), 正确处理中文
const fs = require('fs');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.mjs');

const pdfPath = process.argv[2];
if (!pdfPath) {
  console.error('用法: node extract-pdf.cjs <PDF文件路径>');
  process.exit(1);
}

(async () => {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjsLib.getDocument({ data, useWorkerFetch: false }).promise;

  console.log('=== 页数:', doc.numPages, '===\n');

  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const text = content.items.map(item => item.str).join(' ');
    console.log(`--- 第 ${i} 页 ---`);
    console.log(text);
    console.log();
  }
})();
