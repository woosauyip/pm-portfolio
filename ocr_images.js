const Tesseract = require('tesseract.js');
const fs = require('fs');
const path = require('path');

const BASE = 'C:/Users/10043/Desktop/PM-project-practice/天工考培认证模块';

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
  console.log(`📷 ${relative}`);
  console.log(`========================================`);
  try {
    const { data } = await Tesseract.recognize(imagePath, 'chi_sim+eng', {
      logger: m => {
        if (m.status === 'recognizing text') {
          process.stdout.write(`\r  进度: ${Math.round(m.progress * 100)}%`);
        }
      }
    });
    console.log(`\r  完成: 100%`);
    console.log(data.text);
    return { file: relative, text: data.text, confidence: data.confidence };
  } catch (err) {
    console.log(`\r  错误: ${err.message}`);
    return { file: relative, text: '', error: err.message };
  }
}

async function main() {
  const images = getAllImages(BASE);
  console.log(`找到 ${images.length} 张图片\n`);

  const results = [];
  for (const img of images) {
    const r = await ocrImage(img);
    results.push(r);
  }

  // Write summary
  const outPath = path.join(BASE, '..', 'ocr_results.json');
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2), 'utf8');
  console.log(`\n\n✅ 结果已保存到: ${outPath}`);

  // Print summary
  console.log('\n========== 汇总 ==========');
  for (const r of results) {
    const len = r.text ? r.text.length : 0;
    const conf = r.confidence ? Math.round(r.confidence) : 0;
    console.log(`  ${r.file}: ${len} 字符, 置信度 ${conf}%`);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
