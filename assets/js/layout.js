(function () {
  const cfg = window.KHRBA41_DATA || {};
  const assets = cfg.assets || {};
  const brandName = cfg.brandName || "منصة كهرباء 41";
  const developerName = cfg.developerName || "الجيلي (سايكو)";
  const waNumber = String(cfg.whatsappNumber || "249963174000").replace(/[^\d]/g, "");
  const saikoAvatar = assets.saikoAvatar || "assets/saiko-avatar.png";
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent("السلام عليكم سايكو، عندي استفسار في منصة كهرباء 41")}`;

  const navLinks = [
    { href: "index.html", label: "الرئيسية" },
    { href: "courses.html", label: "المقررات" },
    { href: "news.html", label: "الأخبار" },
    { href: "committee.html", label: "اللجنة" },
    { href: "students.html", label: "الطلاب" },
    { href: "complaints.html", label: "الشكاوى" },
    { href: "admin.html", label: "الأدمن" }
  ];

  function injectNavbar() {
    if (!document.body.hasAttribute("data-nav")) return;
    if (document.getElementById("khrba41Navbar")) return;

    const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const nav = document.createElement("header");
    nav.id = "khrba41Navbar";
    nav.className = "khrba-nav";

    const linksHtml = navLinks
      .map((item) => {
        const active = item.href.toLowerCase() === current ? " active" : "";
        return `<a href="${item.href}" class="khrba-nav-link${active}">${item.label}</a>`;
      })
      .join("");

    nav.innerHTML = `
      <div class="khrba-nav-inner">
        <a href="index.html" class="khrba-brand">${brandName}</a>
        <nav class="khrba-nav-links" aria-label="التنقل الرئيسي">${linksHtml}</nav>
      </div>
    `;
    document.body.prepend(nav);
  }

  function injectFooter() {
    if (document.getElementById("khrba41Footer")) return;
    const footer = document.createElement("footer");
    footer.id = "khrba41Footer";
    footer.className = "khrba-footer";
    footer.innerHTML = `
      <p>تم التطوير والتصميم بواسطة: ${developerName} — الدعم الفني لكهرباء 41 ⚡</p>
      <a href="${waUrl}" target="_blank" rel="noopener">تواصل للدعم الفني (واتساب)</a>
    `;
    document.body.append(footer);
  }

  function injectSaikoWidget() {
    if (document.getElementById("saikoFab")) return;
    if (sessionStorage.getItem("saiko_dismissed") === "1") return;

    const card = document.createElement("div");
    card.id = "saikoCard";
    card.className = "saiko-card";
    card.innerHTML = `
      <div class="saiko-card-title">سايكو - الدعم الفني ⚡</div>
      <p class="saiko-card-text">عندك مشكلة في المنصة أو اقتراح؟ تواصل معي مباشرة!</p>
      <a class="saiko-wa-btn" href="${waUrl}" target="_blank" rel="noopener">تواصل عبر واتساب 💬</a>
    `;

    const fab = document.createElement("div");
    fab.id = "saikoFab";
    fab.className = "saiko-fab";
    fab.innerHTML = `
      <button type="button" class="saiko-close" id="saikoClose" aria-label="إخفاء">×</button>
      <button type="button" class="saiko-btn" id="saikoToggle" aria-label="الدعم الفني">
        <img src="${saikoAvatar}" alt="سايكو" onerror="this.style.display='none'" />
      </button>
    `;

    document.body.append(card, fab);

    document.getElementById("saikoToggle").addEventListener("click", () => {
      card.classList.toggle("open");
    });

    document.getElementById("saikoClose").addEventListener("click", () => {
      sessionStorage.setItem("saiko_dismissed", "1");
      fab.remove();
      card.remove();
    });
  }

  function applyPageAssets() {
    const logoUrl = assets.logo || "assets/logo.png";
    document.querySelectorAll('img[data-asset="logo"]').forEach((img) => {
      img.src = logoUrl;
    });
  }

  function init() {
    injectNavbar();
    injectFooter();
    injectSaikoWidget();
    applyPageAssets();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
