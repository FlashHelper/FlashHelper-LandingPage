(() => {
  const release = window.FLASHHELPER_RELEASE || {};
  // Email hỗ trợ lấy từ biến SUPPORT_EMAIL lúc deploy (public-config.js).
  const email = String((window.FLASHHELPER_PUBLIC_CONFIG || {}).supportEmail || "").trim();
  if (email) {
    document.querySelectorAll("[data-feedback-email]").forEach((link) => {
      link.href = `mailto:${email}?subject=${encodeURIComponent("FlashHelper - Góp ý")}`;
      link.hidden = false;
    });
  }
  document.querySelectorAll("[data-release]").forEach((link) => {
    const url = String(release[link.dataset.release] || "").trim();
    if (!url.startsWith("https://")) return;
    link.href = url;
    link.hidden = false;
    if (link.dataset.release === "apkUrl") {
      document.querySelectorAll(".release-pending").forEach((n) => { n.hidden = true; });
      link.querySelector(".release-version").textContent = release.version ? `(v${release.version})` : "";
    }
  });
})();
