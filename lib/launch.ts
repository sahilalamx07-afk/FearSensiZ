/** Tries the game's app first on Android, then falls back to the Play Store. */
export function launchGame(pkg: string, storeUrl: string): void {
  const isAndroid = /Android/i.test(navigator.userAgent || '');
  if (!pkg || !isAndroid) {
    window.open(storeUrl, '_blank', 'noopener');
    return;
  }
  let left = false;
  const onHide = () => {
    left = true;
  };
  document.addEventListener('visibilitychange', onHide, { once: true });
  try {
    window.location.href = 'intent://#Intent;package=' + pkg + ';end';
  } catch {
    /* browser refused the intent — the timeout below opens the store */
  }
  setTimeout(() => {
    document.removeEventListener('visibilitychange', onHide);
    if (!left && !document.hidden) window.location.href = storeUrl;
  }, 1300);
}
