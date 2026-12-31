/* 开源洛理 · open-lit — 少量原生 JS：主题切换、复制群号、页头状态 */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORAGE_KEY = 'open-lit-theme';
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var toggle = document.getElementById('themeToggle');

  /* ---------- 主题：跟随系统，可手动切换并记住选择 ---------- */
  function effectiveTheme() {
    var manual = root.getAttribute('data-theme');
    if (manual === 'dark' || manual === 'light') return manual;
    return darkQuery.matches ? 'dark' : 'light';
  }

  function syncThemeMeta() {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    if (!metas.length) return;
    var dark = effectiveTheme() === 'dark';
    for (var i = 0; i < metas.length; i++) {
      if (i === 0) {
        metas[i].removeAttribute('media');
        metas[i].setAttribute('content', dark ? '#0b1228' : '#f5f8fd');
      } else {
        metas[i].remove();
      }
    }
  }

  function syncToggle() {
    if (!toggle) return;
    var dark = effectiveTheme() === 'dark';
    var label = dark ? '切换到浅色模式' : '切换到深色模式';
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        /* 隐私模式等场景下忽略存储失败 */
      }
      syncToggle();
      syncThemeMeta();
    });
  }

  var onSchemeChange = function () {
    syncToggle();
    syncThemeMeta();
  };
  if (typeof darkQuery.addEventListener === 'function') {
    darkQuery.addEventListener('change', onSchemeChange);
  } else if (typeof darkQuery.addListener === 'function') {
    darkQuery.addListener(onSchemeChange);
  }

  syncToggle();
  syncThemeMeta();

  /* ---------- 复制群号 ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.left = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return fallbackCopy(text);
        }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  var copyTriggers = document.querySelectorAll('[data-copy]');
  Array.prototype.forEach.call(copyTriggers, function (el) {
    el.addEventListener('click', function (event) {
      var text = el.getAttribute('data-copy');
      if (!text) return;
      event.preventDefault();

      var label = el.getAttribute('data-copy-label') || '内容';
      copyText(text).then(function (ok) {
        if (ok) {
          showToast(label + ' ' + text + ' 已复制，打开 QQ 搜索加入');
        } else {
          showToast('复制失败，请手动复制' + label + '：' + text);
        }

        var textNode = el.querySelector('[data-copy-text]');
        if (textNode && ok) {
          var original = textNode.getAttribute('data-original') || textNode.textContent;
          textNode.setAttribute('data-original', original);
          textNode.textContent = '已复制';
          el.classList.add('is-copied');
          window.clearTimeout(el._copyTimer);
          el._copyTimer = window.setTimeout(function () {
            textNode.textContent = original;
            el.classList.remove('is-copied');
          }, 2000);
        }
      });
    });
  });

  /* ---------- 页头滚动状态 ---------- */
  var header = document.querySelector('.site-header');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 页脚年份 ---------- */
  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
