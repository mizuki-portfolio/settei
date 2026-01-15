'use strict';

{
  const themeRadios = document.querySelectorAll('input[name="theme"]');
  const body = document.body;

  const savedTheme = localStorage.getItem('theme') || 'light';
  body.classList.add(savedTheme);
  document.querySelector(`input[name="theme"][value="${savedTheme}"]`).checked = true;

  themeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      body.classList.remove('light', 'dark');
      body.classList.add(radio.value);

      localStorage.setItem('theme', radio.value);
    });
  });

  const fontSizes = document.querySelectorAll('.font-select');

  const savedFontSize = localStorage.getItem('font') || 'small';
  body.classList.add(savedFontSize);
  fontSizes.forEach((select) => {
    select.value = savedFontSize;
  });

  fontSizes.forEach((select) => {
    select.addEventListener('change', () => {
      body.classList.remove('small', 'medium', 'large');
      body.classList.add(select.value);

      localStorage.setItem('font', select.value);
    })
  });

  const lineHeightSelect = document.querySelectorAll('.line-height-select');

  const savedLineHeight = localStorage.getItem('line') || 'narrow';
  body.classList.add(savedLineHeight);
  lineHeightSelect.forEach((select) => {
    select.value = savedLineHeight;
  });


  lineHeightSelect.forEach((select) => {
    select.addEventListener('change', () => {
      body.classList.remove('narrow', 'normal', 'wide');
      body.classList.add(select.value);

      localStorage.setItem('line', select.value);
    });
  });

  // 通知設定
  const notificationToggle = document.querySelector('.notification-toggle');
  const savedNotification = localStorage.getItem('notification') !== 'false';
  notificationToggle.checked = savedNotification;
  notificationToggle.addEventListener('change', () => {
    localStorage.setItem('notification', notificationToggle.checked);
  });

  // 通知デモ
  const notificationToast = document.querySelector('.notification-toast');
  const demoNotificationBtn = document.querySelector('.demo-notification-btn');
  
  function showNotification(message, type = 'success') {
    notificationToast.textContent = message;
    notificationToast.className = 'notification-toast show';
    if (type === 'error') {
      notificationToast.style.background = '#F44336';
    } else {
      notificationToast.style.background = '#4CAF50';
    }
    setTimeout(() => {
      notificationToast.classList.remove('show');
      notificationToast.classList.add('hide');
      setTimeout(() => {
        notificationToast.classList.remove('hide');
      }, 300);
    }, 2000);
  }

  // 自動保存設定
  const autosaveToggle = document.querySelector('.autosave-toggle');
  const autosaveStatus = document.querySelector('.autosave-status');
  const savedAutosave = localStorage.getItem('autosave') !== 'false';
  autosaveToggle.checked = savedAutosave;
  
  let autosaveInterval;
  
  // getText関数が定義される前に使用されるため、後で設定
  let getText = null;
  
  function startAutosave() {
    if (autosaveInterval) clearInterval(autosaveInterval);
    if (autosaveToggle.checked && getText) {
      autosaveInterval = setInterval(() => {
        autosaveStatus.textContent = getText('saving') || '保存中...';
        autosaveStatus.className = 'autosave-status saving';
        setTimeout(() => {
          autosaveStatus.textContent = getText('saved') || '保存しました';
          autosaveStatus.className = 'autosave-status saved';
          setTimeout(() => {
            autosaveStatus.textContent = '';
            autosaveStatus.className = 'autosave-status';
          }, 1000);
        }, 500);
      }, 5000);
    }
  }
  
  autosaveToggle.addEventListener('change', () => {
    localStorage.setItem('autosave', autosaveToggle.checked);
    if (autosaveToggle.checked) {
      startAutosave();
    } else {
      clearInterval(autosaveInterval);
      autosaveStatus.textContent = '';
    }
  });

  // アニメーション設定
  const animationRadios = document.querySelectorAll('input[name="animation"]');
  const savedAnimation = localStorage.getItem('animation') || 'enabled';
  document.querySelector(`input[name="animation"][value="${savedAnimation}"]`).checked = true;
  if (savedAnimation === 'disabled') {
    body.classList.add('no-animation');
  }

  animationRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (radio.value === 'disabled') {
        body.classList.add('no-animation');
      } else {
        body.classList.remove('no-animation');
      }
      localStorage.setItem('animation', radio.value);
    });
  });

  // 言語設定
  const languageSelect = document.querySelector('.language-select');
  const savedLanguage = localStorage.getItem('language') || 'ja';
  languageSelect.value = savedLanguage;
  
  const translations = {
    ja: {
      'settings-title': '設定',
      'notification': '通知',
      'enable-notification': '通知を有効にする',
      'test-notification': '通知をテスト',
      'autosave': '自動保存',
      'enable-autosave': '自動保存を有効にする',
      'animation': 'アニメーション',
      'enabled': '有効',
      'disabled': '無効',
      'language': '言語',
      'volume': '音声',
      'test-sound': '音をテスト',
      'reset': 'リセット',
      'saving': '保存中...',
      'saved': '保存しました',
      'font-family': 'フォント',
      'accent-color': 'アクセントカラー',
      'accent-preview': 'プレビュー',
      'compact-mode': 'コンパクトモード',
      'enable-compact': 'コンパクト表示にする',
      'tooltips': 'ツールチップ',
      'enable-tooltips': 'ツールチップを表示する',
      'test-tooltip': 'ツールチップをテスト',
      'keyboard-shortcuts': 'キーボードショートカット',
      'enable-shortcuts': 'ショートカットを有効にする',
      'shortcut-hint': 'Ctrl+R: リセット'
    },
    en: {
      'settings-title': 'Settings',
      'notification': 'Notification',
      'enable-notification': 'Enable notifications',
      'test-notification': 'Test notification',
      'autosave': 'Auto Save',
      'enable-autosave': 'Enable auto save',
      'animation': 'Animation',
      'enabled': 'Enabled',
      'disabled': 'Disabled',
      'language': 'Language',
      'volume': 'Volume',
      'test-sound': 'Test sound',
      'reset': 'Reset',
      'saving': 'Saving...',
      'saved': 'Saved',
      'font-family': 'Font',
      'accent-color': 'Accent Color',
      'accent-preview': 'Preview',
      'compact-mode': 'Compact Mode',
      'enable-compact': 'Enable compact display',
      'tooltips': 'Tooltips',
      'enable-tooltips': 'Show tooltips',
      'test-tooltip': 'Test tooltip',
      'keyboard-shortcuts': 'Keyboard Shortcuts',
      'enable-shortcuts': 'Enable shortcuts',
      'shortcut-hint': 'Ctrl+R: Reset'
    },
    zh: {
      'settings-title': '设置',
      'notification': '通知',
      'enable-notification': '启用通知',
      'test-notification': '测试通知',
      'autosave': '自动保存',
      'enable-autosave': '启用自动保存',
      'animation': '动画',
      'enabled': '启用',
      'disabled': '禁用',
      'language': '语言',
      'volume': '音量',
      'test-sound': '测试声音',
      'reset': '重置',
      'saving': '保存中...',
      'saved': '已保存',
      'font-family': '字体',
      'accent-color': '强调色',
      'accent-preview': '预览',
      'compact-mode': '紧凑模式',
      'enable-compact': '启用紧凑显示',
      'tooltips': '工具提示',
      'enable-tooltips': '显示工具提示',
      'test-tooltip': '测试工具提示',
      'keyboard-shortcuts': '键盘快捷键',
      'enable-shortcuts': '启用快捷键',
      'shortcut-hint': 'Ctrl+R: 重置'
    }
  };
  
  getText = function(key) {
    const lang = languageSelect.value;
    return translations[lang]?.[key] || translations.ja[key];
  };
  
  function updateLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = getText(key);
      if (text) {
        if (key === 'settings-title') {
          el.textContent = text;
        } else if (el.tagName === 'SPAN') {
          el.textContent = text;
        } else if (el.tagName === 'BUTTON') {
          el.textContent = text;
        } else if (el.tagName === 'H2') {
          el.textContent = text;
        } else if (el.tagName === 'DIV') {
          el.textContent = text;
        }
      }
    });
    document.documentElement.lang = languageSelect.value;
  }
  
  updateLanguage();
  
  // 自動保存を再起動（getText関数が利用可能になった後）
  startAutosave();
  
  languageSelect.addEventListener('change', () => {
    localStorage.setItem('language', languageSelect.value);
    updateLanguage();
  });
  
  // 通知デモボタンのイベントリスナー（言語設定の後に設定）
  demoNotificationBtn.addEventListener('click', () => {
    if (!notificationToggle.checked) {
      const messages = {
        ja: '通知が無効になっています',
        en: 'Notifications are disabled',
        zh: '通知已禁用'
      };
      showNotification(messages[languageSelect.value] || messages.ja, 'error');
      return;
    }
    const messages = {
      ja: 'これは通知のデモです！',
      en: 'This is a notification demo!',
      zh: '这是一个通知演示！'
    };
    showNotification(messages[languageSelect.value] || messages.ja, 'success');
  });

  // 音量設定
  const volumeSlider = document.querySelector('.volume-slider');
  const volumeValue = document.querySelector('.volume-value');
  const volumeBar = document.querySelector('.volume-bar');
  const demoSoundBtn = document.querySelector('.demo-sound-btn');
  const savedVolume = localStorage.getItem('volume') || '50';
  volumeSlider.value = savedVolume;
  volumeValue.textContent = savedVolume + '%';
  volumeBar.style.width = savedVolume + '%';
  
  volumeSlider.addEventListener('input', () => {
    const volume = volumeSlider.value;
    volumeValue.textContent = volume + '%';
    volumeBar.style.width = volume + '%';
    localStorage.setItem('volume', volume);
  });
  
  // 音声デモ（視覚的フィードバック）
  demoSoundBtn.addEventListener('click', () => {
    const volume = parseInt(volumeSlider.value);
    if (volume === 0) {
      const messages = {
        ja: '音量が0です',
        en: 'Volume is 0',
        zh: '音量为0'
      };
      showNotification(messages[languageSelect.value] || messages.ja, 'error');
      return;
    }
    // 視覚的なフィードバック
    volumeBar.style.animation = 'pulse 0.3s ease';
    setTimeout(() => {
      volumeBar.style.animation = '';
    }, 300);
    const messages = {
      ja: '音量: ' + volume + '%',
      en: 'Volume: ' + volume + '%',
      zh: '音量: ' + volume + '%'
    };
    showNotification(messages[languageSelect.value] || messages.ja, 'success');
  });
  
  // パルスアニメーションを追加
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `;
  document.head.appendChild(style);

  // フォントファミリー設定
  const fontFamilySelect = document.querySelector('.font-family-select');
  const savedFontFamily = localStorage.getItem('fontFamily') || 'sans-serif';
  fontFamilySelect.value = savedFontFamily;
  body.classList.add('font-' + savedFontFamily);
  fontFamilySelect.addEventListener('change', () => {
    body.classList.remove('font-sans-serif', 'font-serif', 'font-monospace', 'font-cursive');
    body.classList.add('font-' + fontFamilySelect.value);
    localStorage.setItem('fontFamily', fontFamilySelect.value);
  });

  // アクセントカラー設定
  const accentColorPicker = document.querySelector('.accent-color-picker');
  const accentColorPreview = document.querySelector('.accent-color-preview');
  const savedAccentColor = localStorage.getItem('accentColor') || '#2196F3';
  accentColorPicker.value = savedAccentColor;
  accentColorPreview.style.background = savedAccentColor;
  document.documentElement.style.setProperty('--accent-color', savedAccentColor);
  
  function applyAccentColor(color) {
    accentColorPreview.style.background = color;
    document.documentElement.style.setProperty('--accent-color', color);
    document.querySelectorAll('button.reset').forEach(btn => {
      btn.style.borderColor = color;
    });
  }
  
  applyAccentColor(savedAccentColor);
  
  accentColorPicker.addEventListener('input', () => {
    const color = accentColorPicker.value;
    applyAccentColor(color);
    localStorage.setItem('accentColor', color);
  });

  // コンパクトモード設定
  const compactModeToggle = document.querySelector('.compact-mode-toggle');
  const savedCompactMode = localStorage.getItem('compactMode') === 'true';
  compactModeToggle.checked = savedCompactMode;
  if (savedCompactMode) {
    body.classList.add('compact-mode');
  }
  compactModeToggle.addEventListener('change', () => {
    if (compactModeToggle.checked) {
      body.classList.add('compact-mode');
    } else {
      body.classList.remove('compact-mode');
    }
    localStorage.setItem('compactMode', compactModeToggle.checked);
  });

  // ツールチップ設定
  const tooltipsToggle = document.querySelector('.tooltips-toggle');
  const savedTooltips = localStorage.getItem('tooltips') !== 'false';
  tooltipsToggle.checked = savedTooltips;
  if (!savedTooltips) {
    body.classList.add('no-tooltips');
  }
  tooltipsToggle.addEventListener('change', () => {
    if (tooltipsToggle.checked) {
      body.classList.remove('no-tooltips');
    } else {
      body.classList.add('no-tooltips');
    }
    localStorage.setItem('tooltips', tooltipsToggle.checked);
  });

  // ツールチップ機能
  let tooltipElement = null;
  function createTooltip(text) {
    if (tooltipElement) {
      tooltipElement.remove();
    }
    tooltipElement = document.createElement('div');
    tooltipElement.className = 'tooltip';
    tooltipElement.textContent = text;
    document.body.appendChild(tooltipElement);
    return tooltipElement;
  }

  function showTooltip(event, text) {
    if (!tooltipsToggle.checked) return;
    const tooltip = createTooltip(text);
    const rect = event.target.getBoundingClientRect();
    const scrollX = window.pageXOffset || document.documentElement.scrollLeft;
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    
    // ツールチップの位置を計算（中央揃え）
    let left = rect.left + scrollX + (rect.width / 2);
    let top = rect.top + scrollY - tooltip.offsetHeight - 8;
    
    // 画面外に出ないように調整
    if (top < scrollY) {
      top = rect.bottom + scrollY + 8;
    }
    if (left < scrollX) {
      left = scrollX + 10;
    }
    if (left + tooltip.offsetWidth > scrollX + window.innerWidth) {
      left = scrollX + window.innerWidth - tooltip.offsetWidth - 10;
    }
    
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    setTimeout(() => tooltip.classList.add('show'), 10);
  }

  function hideTooltip() {
    if (tooltipElement) {
      tooltipElement.classList.remove('show');
      setTimeout(() => {
        if (tooltipElement) {
          tooltipElement.remove();
          tooltipElement = null;
        }
      }, 200);
    }
  }

  // ツールチップデモボタン
  const demoTooltipBtn = document.querySelector('.demo-tooltip-btn');
  const tooltipText = demoTooltipBtn.getAttribute('data-tooltip');
  demoTooltipBtn.addEventListener('mouseenter', (e) => showTooltip(e, tooltipText));
  demoTooltipBtn.addEventListener('mouseleave', hideTooltip);

  // すべてのボタンにツールチップを追加（data-tooltip属性がある場合）
  document.querySelectorAll('[data-tooltip]').forEach(element => {
    const text = element.getAttribute('data-tooltip');
    element.addEventListener('mouseenter', (e) => showTooltip(e, text));
    element.addEventListener('mouseleave', hideTooltip);
  });

  // キーボードショートカット設定
  const shortcutsToggle = document.querySelector('.shortcuts-toggle');
  const savedShortcuts = localStorage.getItem('shortcuts') !== 'false';
  shortcutsToggle.checked = savedShortcuts;
  
  if (savedShortcuts) {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        document.querySelector('.reset').click();
      }
    });
  }
  
  shortcutsToggle.addEventListener('change', () => {
    localStorage.setItem('shortcuts', shortcutsToggle.checked);
    if (shortcutsToggle.checked) {
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
          e.preventDefault();
          document.querySelector('.reset').click();
        }
      });
    }
  });

  const reset = document.querySelector('.reset');

  reset.addEventListener('click', () => {
    const confirmMessages = {
      ja: 'リセットしますか？',
      en: 'Do you want to reset?',
      zh: '您要重置吗？'
    };
    if(!confirm(confirmMessages[languageSelect.value] || confirmMessages.ja)){
      return;
    }
    body.classList.remove(
      'light', 'dark',
      'small', 'medium', 'large',
      'narrow', 'normal', 'wide',
      'no-animation',
      'font-sans-serif', 'font-serif', 'font-monospace', 'font-cursive',
      'compact-mode', 'no-tooltips'
    );
    body.classList.add('light', 'small', 'narrow', 'font-sans-serif');
    localStorage.setItem('theme', 'light');
    localStorage.setItem('font', 'small');
    localStorage.setItem('line', 'narrow');
    localStorage.setItem('notification', 'true');
    localStorage.setItem('autosave', 'true');
    localStorage.setItem('animation', 'enabled');
    localStorage.setItem('language', 'ja');
    localStorage.setItem('volume', '50');
    localStorage.setItem('fontFamily', 'sans-serif');
    localStorage.setItem('accentColor', '#2196F3');
    localStorage.setItem('compactMode', 'false');
    localStorage.setItem('tooltips', 'true');
    localStorage.setItem('shortcuts', 'true');
    document.querySelector('input[name="theme"][value="light"]').checked = true;
    document.querySelector('input[name="animation"][value="enabled"]').checked = true;

    fontSizes.forEach((select) => {
      select.value = 'small';
    });

    lineHeightSelect.forEach((select) => {
      select.value = 'narrow';
    });

    notificationToggle.checked = true;
    autosaveToggle.checked = true;
    languageSelect.value = 'ja';
    volumeSlider.value = '50';
    volumeValue.textContent = '50%';
    volumeBar.style.width = '50%';
    fontFamilySelect.value = 'sans-serif';
    accentColorPicker.value = '#2196F3';
    applyAccentColor('#2196F3');
    compactModeToggle.checked = false;
    tooltipsToggle.checked = true;
    shortcutsToggle.checked = true;
    updateLanguage();
    startAutosave();
  });
}