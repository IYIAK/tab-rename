const fs = require('fs');
const path = require('path');

async function generateIcon(size) {
  // Chrome 标签页形状参数
  const tabY = size * 0.35;
  const tabHeight = size * 0.5;
  const tabLeft = size * 0.1;
  const tabRight = size * 0.9;
  const tabBottom = tabY + tabHeight;
  const tabCorner = size * 0.15;
  
  const svg = `
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <!-- Chrome 标签页形状 -->
  <path d="M ${tabLeft} ${tabBottom} 
           L ${tabLeft} ${tabY + tabCorner} 
           Q ${tabLeft} ${tabY} ${tabLeft + tabCorner} ${tabY} 
           L ${tabRight} ${tabY} 
           L ${tabRight} ${tabBottom} 
           Z" 
        fill="#5f6368" stroke="#5f6368" stroke-width="${size / 40}"/>
  
  <!-- 输入框背景 -->
  <rect x="${size * 0.2}" y="${size * 0.52}" width="${size * 0.6}" height="${size * 0.2}" 
        fill="#ffffff" stroke="#5f6368" stroke-width="${size / 40}" rx="${size / 30}"/>
  
  <!-- 光标 - 大写字母I形状 -->
  <g stroke="#1a73e8" stroke-width="${size / 40}" stroke-linecap="round">
    <!-- 顶部横线 -->
    <line x1="${size * 0.26}" y1="${size * 0.56}" x2="${size * 0.32}" y2="${size * 0.56}"/>
    <!-- 中间竖线 -->
    <line x1="${size * 0.29}" y1="${size * 0.56}" x2="${size * 0.29}" y2="${size * 0.68}"/>
    <!-- 底部横线 -->
    <line x1="${size * 0.26}" y1="${size * 0.68}" x2="${size * 0.32}" y2="${size * 0.68}"/>
  </g>
</svg>`;

  const sharp = require('sharp');
  const png = await sharp(Buffer.from(svg))
    .png()
    .toBuffer();
  
  return png;
}

async function main() {
  console.log('开始生成 PNG 图标...\n');
  
  const sizes = [16, 32, 48, 128];
  const iconsDir = path.join(__dirname, 'icons');

  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir);
  }

  for (const size of sizes) {
    try {
      const png = await generateIcon(size);
      const filename = path.join(iconsDir, `icon${size}.png`);
      fs.writeFileSync(filename, png);
      console.log(`✓ 已生成: icon${size}.png (${size}×${size})`);
    } catch (error) {
      console.log(`✗ 生成失败 icon${size}.png: ${error.message}`);
    }
  }

  console.log('\n所有 PNG 图标生成完成！');
  console.log('\n现在请更新 manifest.json 中的图标引用：');
  console.log('将所有 .svg 改为 .png');
}

main().catch(error => {
  console.error('错误:', error.message);
  console.log('\n如果缺少依赖，请运行:');
  console.log('  npm install sharp');
  console.log('\n或者使用浏览器工具 generate-icons.html 生成 PNG 图标');
});