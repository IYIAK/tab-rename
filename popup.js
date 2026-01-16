document.addEventListener('DOMContentLoaded', async () => {
  const currentUrl = document.getElementById('current-url');
  const currentTitle = document.getElementById('current-title');
  const newTitle = document.getElementById('new-title');
  const matchMode = document.getElementById('match-mode');
  const patternField = document.getElementById('pattern-field');
  const matchPattern = document.getElementById('match-pattern');
  const saveBtn = document.getElementById('save-btn');
  const applyBtn = document.getElementById('apply-btn');
  const clearAllBtn = document.getElementById('clear-all-btn');
  const rulesList = document.getElementById('rules-list');

  let currentTab = null;
  let editingRuleId = null;

  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tabs && tabs.length > 0) {
      currentTab = tabs[0];
      currentUrl.value = currentTab.url;
      currentTitle.value = currentTab.title;
      
      matchPattern.value = currentTab.url;
    }
  } catch (error) {
    console.error('获取当前标签页失败:', error);
  }

  matchMode.addEventListener('change', () => {
    const mode = matchMode.value;
    if (mode === 'wildcard' || mode === 'regex') {
      patternField.style.display = 'block';
      if (mode === 'wildcard' && currentTab) {
        matchPattern.value = `*://${new URL(currentTab.url).hostname}/*`;
      } else if (mode === 'regex' && currentTab) {
        matchPattern.value = `regex:^https?://${new URL(currentTab.url).hostname}/.*`;
      }
    } else {
      patternField.style.display = 'none';
    }
  });

  saveBtn.addEventListener('click', async () => {
    const title = newTitle.value.trim();
    if (!title) {
      alert('请输入新标题');
      return;
    }

    if (!currentTab) {
      alert('无法获取当前标签页');
      return;
    }

    const mode = matchMode.value;
    let pattern = currentTab.url;
    let type = 'exact';

    if (mode === 'wildcard') {
      pattern = matchPattern.value.trim();
      type = 'wildcard';
    } else if (mode === 'regex') {
      pattern = matchPattern.value.trim();
      type = 'regex';
    }

    const rules = await getRules();
    
    if (editingRuleId) {
      const index = rules.findIndex(r => r.id === editingRuleId);
      if (index !== -1) {
        rules[index] = {
          ...rules[index],
          pattern,
          newTitle: title,
          type
        };
      }
      editingRuleId = null;
      saveBtn.textContent = '保存重命名';
    } else {
      const newRule = {
        id: generateId(),
        pattern,
        newTitle: title,
        type,
        createdAt: Date.now()
      };
      rules.push(newRule);
    }

    await saveRules(rules);
    await loadRules();
    newTitle.value = '';
    matchMode.value = 'exact';
    patternField.style.display = 'none';
    
    alert('规则保存成功！');
  });

  applyBtn.addEventListener('click', async () => {
    const title = newTitle.value.trim();
    if (!title) {
      alert('请输入新标题');
      return;
    }

    if (!currentTab) {
      alert('无法获取当前标签页');
      return;
    }

    if (!currentTab.url || isRestrictedUrl(currentTab.url)) {
      alert('无法重命名此页面。\n\n插件无法重命名以下类型的页面：\n- 浏览器内部页面（chrome://, edge://）\n- 扩展页面（chrome-extension://）\n- 文件系统页面（file://）\n\n请尝试在普通网页上使用此功能。');
      return;
    }

    try {
      await chrome.scripting.executeScript({
        target: { tabId: currentTab.id },
        func: (newTitle) => {
          document.title = newTitle;
        },
        args: [title]
      });
      currentTitle.value = title;
      alert('标签页标题已更新！');
    } catch (error) {
      console.error('应用重命名失败:', error);
      if (error.message && error.message.includes('Cannot access')) {
        alert('无法访问此页面。\n\n可能的原因：\n1. 页面是特殊页面（chrome://, edge:// 等）\n2. 插件权限不足\n\n请尝试：\n1. 在普通网页上使用\n2. 重新加载插件\n3. 检查插件权限设置');
      } else {
        alert(`应用重命名失败：${error.message || '未知错误'}\n\n请尝试刷新页面或重新加载插件。`);
      }
    }
  });

  clearAllBtn.addEventListener('click', async () => {
    if (confirm('确定要清空所有重命名规则吗？')) {
      await chrome.storage.local.set({ renameRules: [] });
      await loadRules();
    }
  });

  async function loadRules() {
    const rules = await getRules();
    
    if (rules.length === 0) {
      rulesList.innerHTML = '<p class="no-rules">暂无重命名规则</p>';
      return;
    }

    rulesList.innerHTML = rules.map(rule => `
      <div class="rule-item" data-id="${rule.id}">
        <div class="rule-pattern">${getPatternLabel(rule)}</div>
        <div class="rule-title">${escapeHtml(rule.newTitle)}</div>
        <div class="rule-actions">
          <button class="rule-btn edit-btn" data-id="${rule.id}">编辑</button>
          <button class="rule-btn delete-btn" data-id="${rule.id}">删除</button>
        </div>
      </div>
    `).join('');

    rulesList.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const ruleId = e.target.dataset.id;
        editRule(ruleId);
      });
    });

    rulesList.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const ruleId = e.target.dataset.id;
        deleteRule(ruleId);
      });
    });
  }

  async function editRule(ruleId) {
    const rules = await getRules();
    const rule = rules.find(r => r.id === ruleId);
    
    if (rule) {
      newTitle.value = rule.newTitle;
      matchMode.value = rule.type;
      
      if (rule.type === 'wildcard' || rule.type === 'regex') {
        patternField.style.display = 'block';
        matchPattern.value = rule.pattern;
      } else {
        patternField.style.display = 'none';
      }
      
      editingRuleId = ruleId;
      saveBtn.textContent = '更新规则';
    }
  }

  async function deleteRule(ruleId) {
    if (confirm('确定要删除此规则吗？')) {
      const rules = await getRules();
      const filteredRules = rules.filter(r => r.id !== ruleId);
      await saveRules(filteredRules);
      await loadRules();
    }
  }

  async function getRules() {
    const data = await chrome.storage.local.get('renameRules');
    return data.renameRules || [];
  }

  async function saveRules(rules) {
    await chrome.storage.local.set({ renameRules: rules });
  }

  function generateId() {
    return 'rule-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }

  function isRestrictedUrl(url) {
    try {
      const parsed = new URL(url);
      const restrictedSchemes = ['chrome', 'edge', 'opera', 'brave', 'vivaldi', 'chrome-extension', 'moz-extension', 'file', 'about'];
      return restrictedSchemes.includes(parsed.protocol.replace(':', ''));
    } catch (e) {
      return false;
    }
  }

  function getPatternLabel(rule) {
    if (rule.type === 'exact') {
      return `精确匹配: ${rule.pattern}`;
    } else if (rule.type === 'wildcard') {
      return `通配符: ${rule.pattern}`;
    } else if (rule.type === 'regex') {
      return `正则: ${rule.pattern}`;
    }
    return rule.pattern;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  await loadRules();
});