const fs = require('fs');
const path = require('path');

function generateIcon(size) {
  // Chrome 标签页形状参数
  const tabY = size * 0.35;
  const tabHeight = size * 0.5;
  const tabLeft = size * 0.1;
  const tabRight = size * 0.9;
  const tabBottom = tabY + tabHeight;
  const tabCorner = size * 0.15; // 左上角斜切
  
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
  return svg;
}

const sizes = [16, 32, 48, 128];
const iconsDir = path.join(__dirname, 'icons');

if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir);
}

sizes.forEach(size => {
  const svg = generateIcon(size);
  fs.writeFileSync(path.join(iconsDir, `icon${size}.svg`), svg.trim());
  console.log(`Generated: icons/icon${size}.svg`);
});

console.log('\n注意：这些是 SVG 格式的图标。');
console.log('为了更好的兼容性，建议使用 generate-icons.html 工具生成 PNG 格式。');