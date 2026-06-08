const Tesseract = require('tesseract.js');
const fs = require('fs');
const path = require('path');

const BASE = 'C:/Users/10043/Desktop/PM-project-practice/天工考培认证模块/v1.4-v1.5';

function getAllImages(dir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      results.push(...getAllImages(full));
    } else if (/\.(png|jpg|jpeg)$/i.test(ent.name)) {
      results.push(full);
    }
  }
  return results;
}

async function ocrImage(imagePath) {
  const relative = path.relative(BASE, imagePath);
  console.log(`\n========================================`);
  console.log(`OCR: ${relative}`);
  console.log(`========================================`);
  try {
    const { data } = await Tesseract.recognize(imagePath, 'chi_sim+eng', {
      logger: m => {
        if (m.status === 'recognizing text') {
          process.stdout.write(`\r  ${Math.round(m.progress * 100)}%`);
        }
      }
    });
    console.log(`\r  100% - ${data.text.length} 字符`);
    return { file: relative, text: data.text, confidence: data.confidence };
  } catch (err) {
    console.log(`\r  ERROR: ${err.message}`);
    return { file: relative, text: '', error: err.message };
  }
}

async function main() {
  const images = getAllImages(BASE);
  console.log(`v1.4-v1.5: 找到 ${images.length} 张图片\n`);

  const results = [];
  for (const img of images) {
    const r = await ocrImage(img);
    results.push(r);
  }

  const outPath = path.join(BASE, '..', 'ocr_results_v145.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2), 'utf8');
  console.log(`\nSaved: ${outPath}`);

  // Print text
  for (const r of results) {
    console.log(`\n========== ${r.file} ==========`);
    console.log(r.text);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
