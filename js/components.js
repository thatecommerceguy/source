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
