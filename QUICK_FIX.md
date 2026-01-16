# 🚀 快速修复指南

## 权限问题已修复！

### ✅ 修复内容
- 添加 `host_permissions` 到 manifest.json
- 改进错误处理和提示信息
- 添加特殊页面检测功能

---

### 📝 操作步骤（2 分钟）

#### 步骤 1：重新加载插件
```
1. 访问 chrome://extensions/
2. 找到"标签页重命名"插件
3. 点击 🔄 刷新按钮
```

#### 步骤 2：测试修复
```
1. 访问任意普通网站（如 https://github.com）
2. 点击插件图标
3. 输入新标题（如："GitHub 代码托管"）
4. 点击"立即应用"
5. ✅ 标题应该立即更新！
```

---

### ⚠️ 注意事项

**以下页面无法重命名（这是正常的）**：
- chrome:// 开头的页面
- edge:// 开头的页面  
- chrome-extension:// 开头的页面
- file:// 开头的页面

**请在这些页面测试**：
- 普通网站（https://example.com）
- GitHub（https://github.com）
- 百度（https://www.baidu.com）

---

### 🔍 验证修复

如果成功，你会看到：
- ✅ 标题立即更新为新名称
- ✅ 弹出提示："标签页标题已更新！"

如果仍然失败，请查看：
1. `FIX_PERMISSIONS.md` - 详细修复说明
2. `UPDATE.md` - 更新摘要
3. `test-permissions.html` - 权限测试工具

---

### 📚 相关文档

- [FIX_PERMISSIONS.md](FIX_PERMISSIONS.md) - 详细修复说明
- [QUICKSTART.md](QUICKSTART.md) - 快速入门指南
- [README.md](README.md) - 完整使用手册

---

**问题已解决！现在可以正常使用插件了。** 🎉