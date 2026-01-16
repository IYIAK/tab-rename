# 图标更新说明

## 🎨 新图标设计

图标已更新为更美观的设计：

- **蓝色圆角矩形背景** - 与插件主题一致
- **白色标签页形状** - 浏览器标签页样式，左侧有突出部分
- **浅蓝色文本编辑框** - 带有光标符号
- **橙色铅笔图标** - 45度旋转，表示编辑功能

## 📁 当前状态

### 已完成
✅ 新 SVG 图标已生成（4个尺寸）
✅ 新设计包含标签页、编辑框、铅笔元素

### 需要手动操作
⚠️ 需要将 SVG 转换为 PNG 格式（Chrome 对 SVG 图标支持可能有问题）

## 🔧 如何获取 PNG 图标

### 方法 1：使用浏览器工具（推荐）

1. 在浏览器中打开 `generate-icons.html`
2. 点击"生成图标"按钮
3. 预览图标效果
4. **右键点击每个图标**，选择"图片另存为"
5. 保存到 `icons/` 目录，命名为：
   - `icon16.png`
   - `icon32.png`
   - `icon48.png`
   - `icon128.png`

或者点击"下载所有图标"按钮，一键下载所有图标。

### 方法 2：使用在线工具

1. 访问在线 SVG 转 PNG 工具：
   - https://cloudconvert.com/svg-to-png
   - https://www.aconvert.com/image/svg-to-png/
2. 上传 `icons/` 目录下的 SVG 文件
3. 选择对应的尺寸
4. 下载转换后的 PNG 文件
5. 保存到 `icons/` 目录

### 方法 3：使用命令行（需要 Node.js >= 18.17）

```bash
# 升级 Node.js 到 18.17+ 后运行
npm install sharp
node generate-icons-png.js
```

## 📝 更新 manifest.json

获取 PNG 图标后，需要更新 `manifest.json`：

```json
{
  "icons": {
    "16": "icons/icon16.png",
    "32": "icons/icon32.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  }
}
```

## 🔄 重新加载插件

更新图标后：

1. 访问 `chrome://extensions/`
2. 找到"标签页重命名"插件
3. 点击 🔄 刷新按钮
4. 图标应该正常显示了

## 🎯 预期效果

- **16×16** - 浏览器工具栏小图标
- **32×32** - 扩展列表图标
- **48×48** - 扩展管理页面图标
- **128×128** - Chrome 网上应用店图标

## ❓ 常见问题

### Q: 为什么不能直接使用 SVG 图标？

A: Chrome 扩展对 SVG 图标的支持有限，某些版本可能无法正确显示。PNG 格式兼容性更好。

### Q: 图标生成失败怎么办？

A: 使用方法 1（浏览器工具）是最简单可靠的方式，不需要任何依赖。

### Q: 更新图标后还是不显示？

A: 请确保：
1. manifest.json 中的路径是 `.png` 而不是 `.svg`
2. 图标文件确实存在于 `icons/` 目录
3. 已重新加载插件

### Q: 可以自定义图标颜色吗？

A: 可以！修改 `generate-icons.js` 中的颜色值：
- 背景色: `#1a73e8`
- 标签页白色: `#ffffff`
- 编辑框浅蓝: `#e8f0fe`
- 铅笔橙色: `#ff6d00`

然后重新生成图标。

## 📚 相关文件

- `generate-icons.js` - SVG 图标生成脚本
- `generate-icons-png.js` - PNG 图标生成脚本（需要 Node.js 18.17+）
- `generate-icons-py.py` - Python 版本生成脚本（需要 Pillow）
- `generate-icons.html` - 浏览器工具（最简单）

---

**建议优先使用方法 1（浏览器工具）获取 PNG 图标！** 🎨