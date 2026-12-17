/* =====================================================================
   SITE SETTINGS — edit these once and every page updates
   (the header, the footer and the contact blocks are built from them)
   ===================================================================== */
const SITE = {
  name: "Förnamn Efternamn",
  role: "Level Designer",
  email: "fornamn.efternamn@example.com",
  phone: "+46 70 123 45 67",          // international format, so the tap-to-call link works abroad
  linkedin: "https://www.linkedin.com/in/your-profile/",
  headerImage: "images/header.png",   // wide image, about 4:1 (e.g. 2126 × 534 px)

  // Small print in the footer. Update the dates every year.
  internshipNote: [
    "I am part of The Game Assembly’s internship program. As per the agreement between the Game Industry and The Game Assembly, neither student nor company may be in contact with one another regarding internships before April 23rd.",
    "Any internship offers can be made on May 6th, at the earliest.",
  ],

  // Menu buttons in the header and footer
  menu: [
    { label: "Portfolio", href: "index.html" },
    { label: "About me", href: "about.html" },
  ],
};


/* =====================================================================
   SHARED PAGE PARTS
   Each page has placeholders like <div data-include="header"></div>.
   The functions below replace them with real HTML.
   ===================================================================== */
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const currentPage = location.pathname.split("/").pop() || "index.html";

const menuButtons = (extraClass = "") =>
  SITE.menu
    .map((item) => {
      const current = item.href === currentPage ? ' aria-current="page"' : "";
      return `<a class="button ${extraClass}" href="${item.href}"${current}>${escapeHtml(item.label)}</a>`;
    })
    .join("");

const contactLines = () => `
  <p class="contact-lines">
    <a href="mailto:${SITE.email}">${escapeHtml(SITE.email)}</a><br>
    <a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${escapeHtml(SITE.phone)}</a>
  </p>`;

const PARTS = {
  // Top banner on every page
  header: () => `
    <header class="site-header">
      <a class="skip-link" href="#main">Skip to main content</a>
      <div class="site-header__media">
        <img src="${SITE.headerImage}" alt="" width="1063" height="267">
      </div>
      <div class="site-header__inner container">
        <div class="site-header__brand">
          <p class="site-header__name">${escapeHtml(SITE.name)}</p>
          <p class="site-header__role">${escapeHtml(SITE.role)}</p>
          <nav class="site-header__nav" aria-label="Main menu">${menuButtons()}</nav>
        </div>
      </div>
    </header>`,

  // Black bar at the bottom of every page
  footer: () => `
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <div>
          <p class="site-footer__name">${escapeHtml(SITE.name)}</p>
          ${contactLines()}
        </div>
        <div class="site-footer__note">
          ${SITE.internshipNote.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
        </div>
        <nav class="site-footer__nav" aria-label="Footer menu">${menuButtons("button--small")}</nav>
      </div>
    </footer>`,

  // "CONTACT" block on the About page
  "about-contact": () => `
    <div class="about-contact">
      <p class="contact-name">Contact</p>
      ${contactLines()}
      <a class="about-contact__linkedin" href="${SITE.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn profile">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="20" fill="#0a66c2"/>
          <path fill="#fff" d="M12.6 16.4h3.5v11.2h-3.5zM14.4 10.8a2 2 0 1 1 0 4.1 2 2 0 0 1 0-4.1zM18.3 16.4h3.4v1.5c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.2 2.3 4.2 5.4v6.1h-3.5v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.5h-3.5z"/>
        </svg>
      </a>
    </div>`,

  // Name, email and menu at the bottom of group project pages
  "contact-card": () => `
    <div class="contact-card">
      <p class="contact-name">${escapeHtml(SITE.name)}</p>
      ${contactLines()}
      <div class="contact-card__buttons">${menuButtons()}</div>
    </div>`,
};

document.querySelectorAll("[data-include]").forEach((placeholder) => {
  const build = PARTS[placeholder.dataset.include];
  if (build) placeholder.outerHTML = build();
});


/* =====================================================================
   SLIDESHOW (showreel on the home page)
   The thumbnails ARE the list of images: add or remove a thumbnail
   button in index.html and the big image follows automatically.
   ===================================================================== */
document.querySelectorAll("[data-slideshow]").forEach((slideshow) => {
  const image = slideshow.querySelector(".slideshow__image");
  const strip = slideshow.querySelector(".slideshow__thumbs");
  const thumbs = [...slideshow.querySelectorAll(".slideshow__thumb")];
  const prev = slideshow.querySelector(".slideshow__arrow--prev");
  const next = slideshow.querySelector(".slideshow__arrow--next");
  if (!image || !thumbs.length) return;
  let current = 0;

  const show = (index) => {
    current = Math.max(0, Math.min(index, thumbs.length - 1));
    const thumbImage = thumbs[current].querySelector("img");
    image.src = thumbImage.src;
    image.alt = thumbImage.alt;
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle("is-active", i === current);
      thumb.setAttribute("aria-current", i === current ? "true" : "false");
    });

    // Keep the active thumbnail visible when the strip scrolls sideways
    if (strip) {
      const t = thumbs[current].getBoundingClientRect();
      const s = strip.getBoundingClientRect();
      if (t.left < s.left) strip.scrollLeft -= s.left - t.left;
      else if (t.right > s.right) strip.scrollLeft += t.right - s.right;
    }

    // Hide an arrow at the ends, without dropping keyboard focus
    if (prev && next) {
      if (current === 0 && document.activeElement === prev) next.focus();
      if (current === thumbs.length - 1 && document.activeElement === next) prev.focus();
    }
    if (prev) prev.hidden = current === 0;
    if (next) next.hidden = current === thumbs.length - 1;
  };

  thumbs.forEach((thumb, i) => thumb.addEventListener("click", () => show(i)));
  prev?.addEventListener("click", () => show(current - 1));
  next?.addEventListener("click", () => show(current + 1));
  slideshow.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  show(0);
});
