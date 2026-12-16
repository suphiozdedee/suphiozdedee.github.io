// Runs before the first paint, including the static entry pages. CSP disallows inline scripts.
try {
  if (localStorage.getItem('planicworks-theme') === 'light') {
    document.documentElement.classList.add('planicworks-light');
  }
} catch {
  // Storage may be unavailable in a restricted webview. Keep the default appearance.
}
