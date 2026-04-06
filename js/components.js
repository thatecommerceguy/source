/* ===================================================
   AB Enterprises — Web Components
   =================================================== */

/**
 * <nav-menu> — Responsive navigation with mobile drawer
 *
 * Usage:
 *   <nav-menu>
 *     <a href="/" data-active>Home</a>
 *     <a href="/collection.html">Products</a>
 *   </nav-menu>
 */
class NavMenu extends HTMLElement {
  constructor() {
    super();
    this._open = false;
  }

  connectedCallback() {
    this._links = Array.from(this.querySelectorAll("a"));
    this._render();
    this._mq = window.matchMedia("(max-width: 768px)");
    this._mq.addEventListener("change", () => this._onResize());
    this._onResize();
  }

  _render() {
    /* Desktop: just style the links inline */
    const nav = document.createElement("nav");
    nav.className = "nav-menu__desktop";
    this._links.forEach((a) => {
      const clone = a.cloneNode(true);
      clone.className = "nav-menu__link" + (a.hasAttribute("data-active") ? " nav-menu__link--active" : "");
      nav.appendChild(clone);
    });

    /* Hamburger button */
    const toggle = document.createElement("button");
    toggle.className = "nav-menu__toggle";
    toggle.setAttribute("aria-label", "Open menu");
    toggle.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <line x1="3" y1="6" x2="21" y2="6"/>
        <line x1="3" y1="12" x2="21" y2="12"/>
        <line x1="3" y1="18" x2="21" y2="18"/>
      </svg>`;
    toggle.addEventListener("click", () => this._toggle());

    /* Mobile drawer */
    const drawer = document.createElement("div");
    drawer.className = "nav-menu__drawer";

    const drawerHeader = document.createElement("div");
    drawerHeader.className = "nav-menu__drawer-header";
    const close = document.createElement("button");
    close.className = "nav-menu__close";
    close.setAttribute("aria-label", "Close menu");
    close.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>`;
    close.addEventListener("click", () => this._toggle());
    drawerHeader.appendChild(close);
    drawer.appendChild(drawerHeader);

    const mobileNav = document.createElement("nav");
    mobileNav.className = "nav-menu__mobile-nav";
    this._links.forEach((a) => {
      const clone = a.cloneNode(true);
      clone.className = "nav-menu__mobile-link" + (a.hasAttribute("data-active") ? " nav-menu__mobile-link--active" : "");
      clone.addEventListener("click", () => this._toggle());
      mobileNav.appendChild(clone);
    });
    drawer.appendChild(mobileNav);

    /* CTA in drawer */
    const ctaLink = document.querySelector(".header__cta");
    if (ctaLink) {
      const mobileCta = ctaLink.cloneNode(true);
      mobileCta.className = "nav-menu__mobile-cta";
      mobileCta.addEventListener("click", () => this._toggle());
      drawer.appendChild(mobileCta);
    }

    /* Overlay */
    const overlay = document.createElement("div");
    overlay.className = "nav-menu__overlay";
    overlay.addEventListener("click", () => this._toggle());

    this._nav = nav;
    this._toggle_btn = toggle;
    this._drawer = drawer;
    this._overlay = overlay;

    /* Inject styles once */
    if (!document.getElementById("nav-menu-styles")) {
      const style = document.createElement("style");
      style.id = "nav-menu-styles";
      style.textContent = `
        nav-menu {
          display: flex;
          align-items: center;
        }

        .nav-menu__desktop {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-menu__link {
          font-size: .88rem;
          font-weight: 500;
          color: var(--color-text-light);
          transition: color .2s;
          text-decoration: none;
          position: relative;
        }

        .nav-menu__link:hover,
        .nav-menu__link--active {
          color: var(--color-primary);
        }

        .nav-menu__link--active::after {
          content: "";
          position: absolute;
          bottom: -24px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--color-primary);
          border-radius: 1px;
        }

        .nav-menu__toggle {
          display: none;
          color: var(--color-text);
          padding: 8px;
          cursor: pointer;
          background: none;
          border: none;
        }

        .nav-menu__overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,.4);
          z-index: 998;
          opacity: 0;
          transition: opacity .25s;
        }

        .nav-menu__overlay--open {
          display: block;
          opacity: 1;
        }

        .nav-menu__drawer {
          position: fixed;
          top: 0;
          right: 0;
          width: 280px;
          height: 100%;
          background: #fff;
          z-index: 999;
          transform: translateX(100%);
          transition: transform .3s cubic-bezier(.4,0,.2,1);
          box-shadow: -4px 0 20px rgba(0,0,0,.1);
        }

        .nav-menu__drawer--open {
          transform: translateX(0);
        }

        .nav-menu__drawer-header {
          display: flex;
          justify-content: flex-end;
          padding: 16px 20px;
          border-bottom: 1px solid var(--color-border);
        }

        .nav-menu__close {
          color: var(--color-text);
          padding: 6px;
          cursor: pointer;
          background: none;
          border: none;
        }

        .nav-menu__mobile-nav {
          display: flex;
          flex-direction: column;
          padding: 12px 0;
        }

        .nav-menu__mobile-link {
          display: block;
          padding: 14px 24px;
          font-size: .95rem;
          font-weight: 500;
          color: var(--color-text);
          text-decoration: none;
          transition: background .15s;
        }

        .nav-menu__mobile-link:hover {
          background: var(--color-bg-alt);
        }

        .nav-menu__mobile-link--active {
          color: var(--color-primary);
          font-weight: 600;
          border-left: 3px solid var(--color-primary);
        }

        .nav-menu__mobile-cta {
          display: block;
          margin: 16px 20px;
          padding: 12px 20px;
          font-size: .88rem;
          font-weight: 600;
          text-align: center;
          background: var(--color-accent, #8FAB4C);
          color: #fff;
          border-radius: 6px;
          text-decoration: none;
          transition: background .15s;
        }

        .nav-menu__mobile-cta:hover {
          background: var(--color-accent-hover, #7D9740);
        }

        @media (max-width: 768px) {
          .nav-menu__desktop { display: none; }
          .nav-menu__toggle { display: block; }
        }
      `;
      document.head.appendChild(style);
    }

    /* Clear and append */
    this.innerHTML = "";
    this.appendChild(nav);
    this.appendChild(toggle);
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);
  }

  _toggle() {
    this._open = !this._open;
    this._drawer.classList.toggle("nav-menu__drawer--open", this._open);
    this._overlay.classList.toggle("nav-menu__overlay--open", this._open);
    document.body.style.overflow = this._open ? "hidden" : "";
  }

  _onResize() {
    if (!this._mq.matches && this._open) {
      this._toggle();
    }
  }

  disconnectedCallback() {
    this._overlay?.remove();
    this._drawer?.remove();
  }
}

customElements.define("nav-menu", NavMenu);


/**
 * <product-tabs> — Simple tabbed content
 *
 * Usage:
 *   <product-tabs>
 *     <button data-tab="specs" class="tabs__tab tabs__tab--active">Specifications</button>
 *     <button data-tab="features" class="tabs__tab">Features</button>
 *     <div data-panel="specs" class="tabs__panel tabs__panel--active">...</div>
 *     <div data-panel="features" class="tabs__panel">...</div>
 *   </product-tabs>
 */
class ProductTabs extends HTMLElement {
  connectedCallback() {
    this.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => this._activate(btn.dataset.tab));
    });
  }

  _activate(id) {
    this.querySelectorAll("[data-tab]").forEach((b) =>
      b.classList.toggle("tabs__tab--active", b.dataset.tab === id)
    );
    this.querySelectorAll("[data-panel]").forEach((p) =>
      p.classList.toggle("tabs__panel--active", p.dataset.panel === id)
    );
  }
}

customElements.define("product-tabs", ProductTabs);


/**
 * <review-carousel> — Auto-scrolling testimonial carousel with dots + arrows
 */
class ReviewCarousel extends HTMLElement {
  connectedCallback() {
    this._track = this.querySelector(".reviews__track");
    this._cards = Array.from(this._track.children);
    this._dotsWrap = this.querySelector(".reviews__dots");
    this._idx = 0;

    /* how many cards visible at once */
    this._getVisible = () => window.innerWidth >= 769 ? 2 : 1;

    /* build dots */
    this._buildDots();

    /* arrows */
    this.querySelector('[data-dir="prev"]').addEventListener("click", () => this._go(this._idx - 1));
    this.querySelector('[data-dir="next"]').addEventListener("click", () => this._go(this._idx + 1));

    /* auto-play */
    this._play();
    this.addEventListener("pointerenter", () => clearInterval(this._timer));
    this.addEventListener("pointerleave", () => this._play());

    /* rebuild dots on resize */
    window.addEventListener("resize", () => {
      this._buildDots();
      this._go(0);
    });
  }

  _buildDots() {
    const pages = this._cards.length - this._getVisible() + 1;
    this._dotsWrap.innerHTML = "";
    for (let i = 0; i < pages; i++) {
      const dot = document.createElement("button");
      dot.className = "reviews__dot" + (i === this._idx ? " reviews__dot--active" : "");
      dot.setAttribute("aria-label", "Go to review " + (i + 1));
      dot.addEventListener("click", () => this._go(i));
      this._dotsWrap.appendChild(dot);
    }
  }

  _go(i) {
    const max = this._cards.length - this._getVisible();
    this._idx = i < 0 ? max : i > max ? 0 : i;
    const card = this._cards[this._idx];
    this._track.scrollTo({ left: card.offsetLeft - this._track.offsetLeft, behavior: "smooth" });
    this._dotsWrap.querySelectorAll(".reviews__dot").forEach((d, j) =>
      d.classList.toggle("reviews__dot--active", j === this._idx)
    );
  }

  _play() {
    this._timer = setInterval(() => this._go(this._idx + 1), 5000);
  }
}

customElements.define("review-carousel", ReviewCarousel);


/**
 * Scroll-direction header: show on scroll up, hide on scroll down.
 */
(function () {
  const header = document.querySelector(".header");
  if (!header) return;

  let last = 0;
  const threshold = 60;

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y > last && y > threshold) {
      header.classList.add("header--hidden");
    } else {
      header.classList.remove("header--hidden");
    }
    last = y;
  }, { passive: true });
})();


/**
 * <quote-modal> — Modal dialog with a quote request form
 *
 * Usage:
 *   <quote-modal product="2,6-Difluorobenzamide" cas="18509-18-7">
 *     <button class="btn btn--primary">Request Quote</button>
 *   </quote-modal>
 */
class QuoteModal extends HTMLElement {
  connectedCallback() {
    const trigger = this.querySelector("[data-trigger]") || this.querySelector("button, a");
    if (trigger) {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        this._open();
      });
    }
  }

  _open() {
    if (this._overlay) return;

    const product = this.getAttribute("product") || "";
    const cas = this.getAttribute("cas") || "";

    const overlay = document.createElement("div");
    overlay.className = "quote-modal__overlay";

    const dialog = document.createElement("div");
    dialog.className = "quote-modal__dialog";
    dialog.innerHTML = `
      <div class="quote-modal__header">
        <h2 class="quote-modal__title">Request a Quote</h2>
        <button class="quote-modal__close" aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      <p class="quote-modal__product">${product}${cas ? " (CAS " + cas + ")" : ""}</p>
      <form class="quote-modal__form" action="mailto:info@abenterprisesindia.com" method="post" enctype="text/plain">
        <input type="hidden" name="product" value="${product} — CAS ${cas}">
        <div class="quote-modal__row">
          <div class="quote-modal__field">
            <label class="quote-modal__label" for="qm-name">Full Name *</label>
            <input class="quote-modal__input" type="text" id="qm-name" name="name" required>
          </div>
          <div class="quote-modal__field">
            <label class="quote-modal__label" for="qm-email">Email *</label>
            <input class="quote-modal__input" type="email" id="qm-email" name="email" required>
          </div>
        </div>
        <div class="quote-modal__row">
          <div class="quote-modal__field">
            <label class="quote-modal__label" for="qm-company">Company</label>
            <input class="quote-modal__input" type="text" id="qm-company" name="company">
          </div>
          <div class="quote-modal__field">
            <label class="quote-modal__label" for="qm-phone">Phone</label>
            <input class="quote-modal__input" type="tel" id="qm-phone" name="phone">
          </div>
        </div>
        <div class="quote-modal__row">
          <div class="quote-modal__field">
            <label class="quote-modal__label" for="qm-qty">Quantity Required</label>
            <input class="quote-modal__input" type="text" id="qm-qty" name="quantity" placeholder="e.g. 50 kg">
          </div>
          <div class="quote-modal__field">
            <label class="quote-modal__label" for="qm-grade">Grade / Purity</label>
            <input class="quote-modal__input" type="text" id="qm-grade" name="grade" placeholder="e.g. ≥98% HPLC">
          </div>
        </div>
        <div class="quote-modal__field quote-modal__field--full">
          <label class="quote-modal__label" for="qm-msg">Additional Details</label>
          <textarea class="quote-modal__textarea" id="qm-msg" name="message" rows="3" placeholder="Packaging preference, delivery timeline, etc."></textarea>
        </div>
        <button type="submit" class="btn btn--primary quote-modal__submit">Submit Quote Request</button>
      </form>
    `;

    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    this._overlay = overlay;

    requestAnimationFrame(() => {
      overlay.classList.add("quote-modal__overlay--open");
      dialog.classList.add("quote-modal__dialog--open");
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) this._close();
    });
    dialog.querySelector(".quote-modal__close").addEventListener("click", () => this._close());
    document.addEventListener("keydown", this._esc = (e) => {
      if (e.key === "Escape") this._close();
    });
  }

  _close() {
    if (!this._overlay) return;
    this._overlay.classList.remove("quote-modal__overlay--open");
    this._overlay.querySelector(".quote-modal__dialog").classList.remove("quote-modal__dialog--open");
    setTimeout(() => {
      this._overlay.remove();
      this._overlay = null;
      document.body.style.overflow = "";
    }, 250);
    document.removeEventListener("keydown", this._esc);
  }
}

customElements.define("quote-modal", QuoteModal);

/* Inject quote-modal styles */
(function () {
  if (document.getElementById("quote-modal-styles")) return;
  const s = document.createElement("style");
  s.id = "quote-modal-styles";
  s.textContent = `
    quote-modal { display: inline-block; }

    .quote-modal__overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, .45);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      opacity: 0;
      transition: opacity .25s ease;
    }
    .quote-modal__overlay--open { opacity: 1; }

    .quote-modal__dialog {
      background: #fff;
      border-radius: 12px;
      width: 100%;
      max-width: 560px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 32px;
      box-shadow: 0 20px 60px rgba(0,0,0,.15);
      transform: translateY(16px) scale(.97);
      transition: transform .25s cubic-bezier(.4,0,.2,1);
    }
    .quote-modal__dialog--open {
      transform: translateY(0) scale(1);
    }

    .quote-modal__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;
    }

    .quote-modal__title {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--color-primary, #1A2E14);
    }

    .quote-modal__close {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      color: var(--color-text-light, #6B7280);
      transition: color .15s;
    }
    .quote-modal__close:hover { color: var(--color-text, #1A1A1A); }

    .quote-modal__product {
      font-size: .85rem;
      color: var(--color-accent, #8FAB4C);
      font-weight: 500;
      margin-bottom: 24px;
    }

    .quote-modal__form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .quote-modal__row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    .quote-modal__field {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .quote-modal__field--full { width: 100%; }

    .quote-modal__label {
      font-size: .78rem;
      font-weight: 600;
      color: var(--color-text, #1A1A1A);
    }

    .quote-modal__input,
    .quote-modal__textarea {
      padding: 9px 12px;
      border: 1px solid var(--color-border, #E2E4E8);
      border-radius: 6px;
      font-size: .88rem;
      font-family: inherit;
      outline: none;
      transition: border-color .15s;
      background: #fff;
    }
    .quote-modal__input:focus,
    .quote-modal__textarea:focus {
      border-color: var(--color-primary-mid, #3A5F2E);
    }

    .quote-modal__textarea {
      resize: vertical;
      min-height: 72px;
    }

    .quote-modal__submit {
      align-self: flex-start;
      margin-top: 4px;
    }

    @media (max-width: 520px) {
      .quote-modal__dialog { padding: 24px 20px; }
      .quote-modal__row { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(s);
})();
