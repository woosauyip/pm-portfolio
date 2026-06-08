const Tesseract = require('tesseract.js');
const fs = require('fs');
const path = require('path');

const BASE = 'C:/Users/10043/Desktop/PM-project-practice/天工V2.0.0服务力重构PRD';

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
  console.log(`\nOCR: ${relative}`);
  try {
    const { data } = await Tesseract.recognize(imagePath, 'chi_sim+eng', {
      logger: m => {
        if (m.status === 'recognizing text') {
          process.stdout.write(`\r  ${Math.round(m.progress * 100)}%`);
        }
      }
    });
    console.log(`\r  100% - ${data.text.length} 字符, 置信度 ${Math.round(data.confidence || 0)}%`);
    return { file: relative, text: data.text, confidence: data.confidence };
  } catch (err) {
    console.log(`\r  ERROR: ${err.message}`);
    return { file: relative, text: '', error: err.message };
  }
}

async function main() {
  const images = getAllImages(BASE);
  console.log(`天工V2.0.0服务力重构PRD: 找到 ${images.length} 张图片\n`);

  const results = [];
  for (const img of images) {
    const r = await ocrImage(img);
    results.push(r);
  }

  const outPath = path.join(__dirname, 'ocr_v200_results.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2), 'utf8');
  console.log(`\nSaved: ${outPath}`);

  // Print texts
  for (const r of results) {
    console.log(`\n========== ${r.file} ==========`);
    console.log(r.text);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
