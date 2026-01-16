chrome.runtime.onInstalled.addListener(async () => {
  await chrome.storage.local.set({ renameRules: [] });
  console.log('标签页重命名插件已安装');
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    await applyRenameRules(tabId, tab.url);
  }
});

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab && tab.url) {
      await applyRenameRules(tab.id, tab.url);
    }
  } catch (error) {
    console.error('获取标签页失败:', error);
  }
});

async function applyRenameRules(tabId, url) {
  try {
    if (!url || isRestrictedUrl(url)) {
      return;
    }

    const data = await chrome.storage.local.get('renameRules');
    const rules = data.renameRules || [];

    for (const rule of rules) {
      if (matchUrl(url, rule.pattern)) {
        await applyRename(tabId, rule.newTitle);
        console.log(`应用重命名: ${url} -> ${rule.newTitle}`);
        break;
      }
    }
  } catch (error) {
    console.error('应用重命名规则失败:', error);
  }
}

async function applyRename(tabId, newTitle) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId },
      func: (title) => {
        document.title = title;
        createTitleObserver(title);
      },
      args: [newTitle]
    });
  } catch (error) {
    if (error.message && error.message.includes('Cannot access')) {
      console.warn(`无法访问标签页 ${tabId}: 可能是特殊页面或权限不足`);
    } else {
      console.error(`注入脚本失败 (标签页 ${tabId}):`, error);
    }
  }
}

function createTitleObserver(expectedTitle) {
  if (window.__titleRenameObserver) {
    window.__titleRenameObserver.disconnect();
  }

  const observer = new MutationObserver((mutations) => {
    if (document.title !== expectedTitle) {
      document.title = expectedTitle;
    }
  });

  window.__titleRenameObserver = observer;
  observer.observe(document.querySelector('title'), { 
    childList: true, 
    characterData: true 
  });
}

function matchUrl(url, pattern) {
  if (!url || !pattern) {
    return false;
  }

  if (pattern.startsWith('regex:')) {
    return matchRegex(url, pattern.slice(6));
  }

  return matchWildcard(url, pattern);
}

function matchRegex(url, regexPattern) {
  try {
    const regex = new RegExp(regexPattern);
    return regex.test(url);
  } catch (e) {
    return false;
  }
}

function matchWildcard(url, pattern) {
  try {
    const regex = wildcardToRegex(pattern);
    return regex.test(url);
  } catch (e) {
    return false;
  }
}

function wildcardToRegex(pattern) {
  const matchPatternRegex = /^(\*|http|https|file|ftp):\/\/(\*|(?:\*\.)?[^\/\*]+|)\/(.*)$/i;
  const match = matchPatternRegex.exec(pattern);

  if (!match) {
    return false;
  }

  const [, scheme, host, path] = match;

  let schemeRegex;
  if (scheme === '*') {
    schemeRegex = 'https?';
  } else {
    schemeRegex = escapeRegex(scheme);
  }

  let hostRegex;
  if (host === '*') {
    hostRegex = '[^/]+?';
  } else if (host.startsWith('*.')) {
    const baseHost = host.slice(2);
    hostRegex = '(?:[^/]+?\\.)?' + escapeRegex(baseHost);
  } else {
    hostRegex = escapeRegex(host);
  }

  let pathRegex;
  if (path === '') {
    pathRegex = '/?';
  } else {
    pathRegex = '/' + escapeRegex(path).replace(/\\\*/g, '.*');
  }

  const fullRegex = `^(?:${schemeRegex}://${hostRegex}${pathRegex})$`;
  return new RegExp(fullRegex);
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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