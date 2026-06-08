// OCR 提取天工平台导航菜单截图文字
const Tesseract = require('tesseract.js');
const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/10043/Desktop/PM-project-practice/天工平台截图/平台端导航栏';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.png'));

(async () => {
  for (const file of files) {
    const filePath = path.join(dir, file);
    console.log(`\n========================================`);
    console.log(`【${file}】`);
    console.log(`========================================`);
    try {
      const { data: { text } } = await Tesseract.recognize(filePath, 'chi_sim+eng', {
        logger: m => process.stderr.write(`  ${file} OCR进度: ${Math.round(m.progress * 100)}%\r`)
      });
      // 输出提取的文本，去除空行
      const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      for (const line of lines) {
        console.log(line);
      }
    } catch (e) {
      console.error(`  OCR失败: ${e.message}`);
    }
  }
  console.log('\n===== OCR完成 =====');
})();
