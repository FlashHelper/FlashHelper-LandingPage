(() => {
  const config = window.FLASHHELPER_PUBLIC_CONFIG || {};
  const email = typeof config.supportEmail === 'string' ? config.supportEmail.trim() : '';
  if (/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    document.querySelectorAll('[data-support-email]').forEach((link) => {
      link.textContent = email;
      const subject = link.dataset.deletionRequest === undefined ? 'FlashHelper — Yêu cầu hỗ trợ' : 'FlashHelper — Yêu cầu xóa tài khoản';
      link.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
      link.hidden = false;
    });
    document.querySelectorAll('[data-contact-pending]').forEach((node) => { node.hidden = true; });
  }
  if (config.siteUrl) {
    try {
      const base = new URL(config.siteUrl);
      if (['http:', 'https:'].includes(base.protocol) && !base.username && !base.password) {
        const canonical = document.createElement('link');
        canonical.rel = 'canonical';
        canonical.href = new URL(`${document.body.dataset.page}/`, base.href.replace(/\/?$/, '/')).href;
        document.head.appendChild(canonical);
      }
    } catch { /* Unconfigured development previews retain relative navigation. */ }
  }
})();
