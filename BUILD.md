# 打包说明

## 📦 打包方法

### 方法一：使用 Chrome 浏览器打包（推荐）

1. 打开 Chrome 浏览器，访问 `chrome://extensions/`
2. 打开右上角的"开发者模式"
3. 找到"标签页重命名"插件
4. 点击"打包扩展程序"按钮
5. 在弹出的对话框中：
   - 扩展根目录：选择本项目的文件夹
   - 密钥文件：留空（会自动生成）
6. 点击"打包扩展程序"
7. 打包完成后会生成：
   - `tag-rename.crx` - 插件安装文件
   - `tag-rename.pem` - 私钥文件（**重要：请妥善保存**）

### 方法二：手动压缩（用于分享）

1. 只复制以下文件到新文件夹：
   ```
   tag-rename/
   ├── manifest.json
   ├── popup.html
   ├── popup.js
   ├── popup.css
   ├── background.js
   ├── utils/
   │   └── urlMatcher.js
   └── icons/
       ├── icon16.png
       ├── icon32.png
       ├── icon48.png
       └── icon128.png
   ```
2. 压缩这个文件夹为 `.zip` 文件
3. 可以分享给其他用户

## 📋 文件清单

### ✅ 必需文件（保留）
- `manifest.json` - 插件配置
- `popup.html` - 弹出界面
- `popup.js` - 界面逻辑
- `popup.css` - 界面样式
- `background.js` - 后台服务
- `utils/urlMatcher.js` - URL 匹配工具
- `icons/icon16.png` - 16×16 图标
- `icons/icon32.png` - 32×32 图标
- `icons/icon48.png` - 48×48 图标
- `icons/icon128.png` - 128×128 图标

### ❌ 可删除文件（开发工具）
- `generate-icons.js` - 图标生成脚本
- `generate-icons-png.js` - PNG 生成脚本
- `generate-icons.html` - 浏览器图标工具
- `generate-icons-py.py` - Python 图标工具
- `test-permissions.html` - 权限测试工具
- `icons-preview.html` - 图标预览工具
- `node_modules/` - npm 依赖
- `package.json` - npm 配置
- `package-lock.json` - npm 锁文件
- `icons/*.svg` - SVG 图标（已有 PNG）
- `FIX_PERMISSIONS.md` - 权限修复文档
- `QUICK_FIX.md` - 快速修复文档
- `UPDATE.md` - 更新文档
- `ICONS.md` - 图标文档
- `icons-preview.html` - 图标预览

### 📄 文档文件（可选）
- `README.md` - 使用说明（建议保留）
- `QUICKSTART.md` - 快速入门
- `.gitignore` - Git 忽略配置

## 🔐 关于私钥

**重要**：`.pem` 私钥文件是插件身份的唯一标识！

### 为什么需要私钥？
- Chrome 使用私钥来识别插件
- 更新插件时需要使用相同的私钥
- 丢失私钥无法更新插件

### 如何管理私钥？
1. **打包后**：妥善保存 `tag-rename.pem` 文件
2. **后续更新**：
   - 访问 `chrome://extensions/`
   - 点击"打包扩展程序"
   - 扩展根目录：选择项目文件夹
   - **密钥文件**：选择之前保存的 `.pem` 文件
3. **发布时**：不要将 `.pem` 文件分享给他人

## 📤 发布到 Chrome 网上应用店

1. 准备材料：
   - 128×128 图标（已完成）
   - 440×280 推广图
   - 1280×800 屏幕截图
   - 插件描述（已有）
   - 隐私政策页面

2. 访问 [Chrome Web Store 开发者控制台](https://chrome.google.com/webstore/devconsole)

3. 上传 `.zip` 文件（使用方法二压缩的文件）

4. 填写插件信息和材料

5. 提交审核（通常需要 1-3 天）

## 🎯 打包检查清单

- [ ] 图标文件正确（PNG 格式）
- [ ] manifest.json 版本号已更新
- [ ] 所有必需文件都已包含
- [ ] 在 Chrome 中测试通过
- [ ] 权限配置正确
- [ ] 没有调试代码
- [ ] 私钥文件已保存（如果使用方法一）

---

**现在可以使用方法一在 Chrome 中打包插件了！**