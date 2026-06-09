// quicky copy link ah

const ICON_CLASS = 'clf-copy-btn';

const css = `
  .${ICON_CLASS} {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: none;
    border: none;
    padding: 0 8px;
    color: rgb(113, 118, 123);
    transition: color 0.15s;
  }
  .${ICON_CLASS}:hover { color: rgb(30, 175, 11); }
  .${ICON_CLASS} svg { width: 18px; height: 18px; }
  .clf-toast {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    background: rgb(30, 175, 11);
    color: rgb(255, 255, 255);
    font-family: -apple-system, sans-serif;
    font-size: 14px;
    padding: 10px 20px;
    border-radius: 999px;
    z-index: 99999;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s;
  }
  .clf-toast.show { opacity: 1; }
`;

const style = document.createElement('style');
style.textContent = css;
document.head.appendChild(style);

const toast = document.createElement('div');
toast.className = 'clf-toast';
toast.textContent = 'fxtwitter link copied!';
document.body.appendChild(toast);

let toastTimer;
function showToast() {
  clearTimeout(toastTimer);
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// svg
function makeLinkIcon() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');

  const path1 = document.createElementNS(ns, 'path');
  path1.setAttribute('d', 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71');

  const path2 = document.createElementNS(ns, 'path');
  path2.setAttribute('d', 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71');

  svg.appendChild(path1);
  svg.appendChild(path2);
  return svg;
}

function getTweetUrl(articleEl) {
  const timeLink = articleEl.querySelector('a[href*="/status/"] time');
  if (timeLink) return timeLink.closest('a').href;
  return null;
}

function injectButton(articleEl) {
  if (articleEl.querySelector(`.${ICON_CLASS}`)) return;

  const url = getTweetUrl(articleEl);
  if (!url) return;

  const actionBar = articleEl.querySelector('[role="group"]');
  if (!actionBar) return;

  const btn = document.createElement('button');
  btn.className = ICON_CLASS;
  btn.title = 'Copy fxtwitter link';
  btn.setAttribute('aria-label', 'Copy fxtwitter link');
  btn.appendChild(makeLinkIcon());

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    const fxUrl = url
      .replace('twitter.com', 'fxtwitter.com')
      .replace('x.com', 'fxtwitter.com');
    navigator.clipboard.writeText(fxUrl).then(showToast);
  });

  actionBar.appendChild(btn);
}

function scanTweets() {
  document.querySelectorAll('article[data-testid="tweet"]').forEach(injectButton);
}

scanTweets();
const observer = new MutationObserver(scanTweets);
observer.observe(document.body, { childList: true, subtree: true });
