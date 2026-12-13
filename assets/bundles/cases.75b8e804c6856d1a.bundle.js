// @ts-nocheck
(() => {
  const MUNA_UZ = document.documentElement.lang === "uz";
  function munaText(ru, uz) {
    return MUNA_UZ ? uz : ru;
  }
  function munaLocaleHref(href) {
    if (typeof href !== "string") return href;
    if (href.startsWith("assets/")) return "/" + href;
    if (!MUNA_UZ && href.startsWith("/") && !href.startsWith("//") && !/^\/(assets|api|cms|ru)(\/|$)/.test(href)) {
      return "/ru" + (href === "/" ? "/" : href);
    }
    return href;
  }
  const munaCreateElement = React.createElement;
  React.createElement = function(type, props, ...children) {
    if (props && typeof type === "string") {
      props = { ...props };
      if (props.href && !props["data-locale-switch"]) props.href = munaLocaleHref(props.href);
      if (typeof props.src === "string" && props.src.startsWith("assets/")) props.src = "/" + props.src;
    }
    return munaCreateElement.call(React, type, props, ...children);
  };
  function MunaLanguageLink() {
    const path = window.location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
    const target = MUNA_UZ ? "/ru" + (path === "/" ? "/" : path) : path.replace(/^\/ru(?=\/|$)/, "") || "/";
    return /* @__PURE__ */ React.createElement("a", { className: "nav-link", href: target, hrefLang: MUNA_UZ ? "ru" : "uz", lang: MUNA_UZ ? "ru" : "uz", "data-locale-switch": "true" }, MUNA_UZ ? "\u0420\u0443\u0441\u0441\u043A\u0438\u0439" : "O'zbekcha");
  }
  const { useState: navUseState, useEffect: navUseEffect } = React;
  function Nav() { if (window.__MUNA_STATIC_SHELL__) return null;
    const [isOpen, setIsOpen] = navUseState(false);
    navUseEffect(() => {
      if (isOpen) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
      return () => {
        document.body.style.overflow = "";
      };
    }, [isOpen]);
    const links = [
      { label: munaText("\u0413\u043B\u0430\u0432\u043D\u0430\u044F","Bosh sahifa"), href: "/" },
      {
        label: munaText("\u0423\u0441\u043B\u0443\u0433\u0438","Xizmatlar"),
        href: "/services-uzbekistan",
        match: [
          "/services-uzbekistan",
          "/influence",
          "/led-screens",
          "/gas-station-ads",
          "/mall-ads",
          "/bus-ads",
          "/bus-stop-ads",
          "/metro-ads",
          "/airport-ads",
          "/seo-optimization",
          "/context-ads",
          "/smm",
          "/influencer-marketing",
          "/telegram-marketing",
          "/event-management"
        ],
        children: [
          { label: munaText("\u0412\u0441\u0435 \u0443\u0441\u043B\u0443\u0433\u0438","Barcha xizmatlar"), href: "/services-uzbekistan" },
          { type: "group", label: munaText("\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430","Tashqi reklama") },
          { label: munaText("LED-\u044D\u043A\u0440\u0430\u043D\u044B","LED ekranlar"), href: "/led-screens" },
          { label: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0410\u0417\u0421","AYoQShdagi reklama"), href: "/gas-station-ads" },
          { label: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u044B\u0445 \u0446\u0435\u043D\u0442\u0440\u0430\u0445","Savdo markazlaridagi reklama"), href: "/mall-ads" },
          { label: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0430\u0432\u0442\u043E\u0431\u0443\u0441\u0430\u0445","Avtobuslardagi reklama"), href: "/bus-ads" },
          { label: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430\u0445","Bekatlardagi reklama"), href: "/bus-stop-ads" },
          { label: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0432 \u043C\u0435\u0442\u0440\u043E","Metrodagi reklama"), href: "/metro-ads" },
          { label: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0432 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0443","Aeroportdagi reklama"), href: "/airport-ads" },
          { type: "group", label: munaText("\u041E\u043D\u043B\u0430\u0439\u043D \u0438 \u043F\u043E\u0438\u0441\u043A","Internet va qidiruv") },
          { label: munaText("SEO-\u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u044F","SEO"), href: "/seo-optimization" },
          { label: munaText("\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430","Kontekst reklama"), href: "/context-ads" },
          { type: "group", label: munaText("\u0421\u043E\u0446\u0441\u0435\u0442\u0438 \u0438 \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B","Ijtimoiy tarmoqlar va blogerlar") },
          { label: "SMM", href: "/smm" },
          { label: munaText("\u0418\u043D\u0444\u043B\u044E\u0435\u043D\u0441-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433","Blogerlar bilan reklama"), href: "/influencer-marketing" },
          { label: munaText("Telegram-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433","Telegram marketing"), href: "/telegram-marketing" },
          { type: "group", label: munaText("\u0421\u043E\u0431\u044B\u0442\u0438\u044F","Tadbirlar") },
          { label: munaText("\u0418\u0432\u0435\u043D\u0442-\u043C\u0435\u043D\u0435\u0434\u0436\u043C\u0435\u043D\u0442","Tadbirlarni boshqarish"), href: "/event-management" }
        ]
      },
      {
        label: munaText("\u041A\u0435\u0439\u0441\u044B","Loyihalar"),
        href: "/cases",
        match: ["/cases", "/xiaomi", "/unionpay", "/koronapay"],
        children: [
          { label: munaText("\u0412\u0441\u0435 \u043A\u0435\u0439\u0441\u044B","Barcha loyihalar"), href: "/cases" },
          { label: munaText("\u041A\u0435\u0439\u0441 Xiaomi","Xiaomi loyihasi"), href: "/xiaomi" },
          { label: munaText("\u041A\u0435\u0439\u0441 UnionPay","UnionPay loyihasi"), href: "/unionpay" },
          { label: munaText("\u041A\u0435\u0439\u0441 KoronaPay","KoronaPay loyihasi"), href: "/koronapay" }
        ]
      },
      { label: munaText("\u0411\u043B\u043E\u0433","Blog"), href: "/blog", match: ["blog"] },
      { label: munaText("\u041E \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438","Biz haqimizda"), href: "/about" },
      { label: munaText("\u0413\u043E\u0440\u043E\u0434\u0430", "Shaharlar"), href: "/shaharlar" }
    ];
    const getActiveLink = () => {
      const path = window.location.pathname;
      const page = path.split("/").pop() || "/";
      if (page === "" || page === "/") return "/";
      return page;
    };
    const activePage = getActiveLink();
    const isActive = (link) => activePage === link.href || (link.match || []).includes(activePage);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("style", { dangerouslySetInnerHTML: { __html: `
        /* Reset & Modern overrides for Nav */
        .nav {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: var(--bg);
          border-bottom: 1.5px solid var(--ink);
          width: 100%;
          transition: background-color 0.3s ease, border-color 0.3s ease;
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 32px;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }
        .nav-links {
          display: flex;
          gap: 16px;
          align-items: center;
        }
        .nav-item {
          position: relative;
          display: inline-flex;
          align-items: center;
        }
        .nav-link {
          color: var(--ink);
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          padding: 8px 16px;
          border-radius: 999px;
          border: 1.5px solid transparent;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .nav-link:hover {
          background: var(--bg-2);
          border-color: var(--ink);
          transform: translate(-2px, -2px);
          box-shadow: 2px 2px 0 0 var(--ink);
        }
        .nav-link.active {
          color: var(--bg);
          background: var(--ink);
          border-color: var(--ink);
        }
        .nav-link.active:hover {
          background: var(--ink);
          color: var(--bg);
          transform: none;
          box-shadow: none;
        }
        .nav-caret {
          font-size: 11px;
          line-height: 1;
          transform: translateY(1px);
        }
        .nav-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          left: 0;
          min-width: 300px;
          max-height: min(72vh, 680px);
          overflow-y: auto;
          padding: 8px;
          border: 1.5px solid var(--ink);
          border-radius: 14px;
          background: var(--bg);
          box-shadow: 4px 4px 0 0 var(--ink);
          opacity: 0;
          visibility: hidden;
          transform: translateY(-6px);
          transition: opacity .18s ease, transform .18s ease, visibility .18s ease;
        }
        .nav-item:hover .nav-dropdown,
        .nav-item:focus-within .nav-dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        .nav-dropdown-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 12px 14px;
          border-radius: 10px;
          color: var(--ink);
          text-decoration: none;
          font-size: 14px;
          font-weight: 650;
          white-space: nowrap;
          transition: background .18s ease;
        }
        .nav-dropdown-link:hover,
        .nav-dropdown-link.active {
          background: var(--bg-2);
        }
        .nav-dropdown-group {
          padding: 12px 14px 6px;
          color: var(--muted);
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: .06em;
          text-transform: uppercase;
          font-weight: 700;
        }

        /* Animated burger button */
        .burger-btn {
          display: none;
          background: var(--bg);
          border: 1.5px solid var(--ink);
          border-radius: 999px;
          cursor: pointer;
          padding: 0;
          z-index: 1100;
          flex-direction: column;
          gap: 5px;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }
        .burger-btn:hover {
          transform: translate(-2px, -2px);
          box-shadow: 3px 3px 0 0 var(--ink);
        }
        .burger-line {
          width: 18px;
          height: 2px;
          background: var(--ink);
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: center;
        }
        .burger-btn.open .burger-line:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }
        .burger-btn.open .burger-line:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }
        .burger-btn.open .burger-line:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        /* Mobile Drawer Overlay - Hidden on Desktop */
        .mobile-drawer {
          display: none;
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none !important;
          }
          .burger-btn {
            display: flex;
          }
          .nav-inner {
            padding: 12px 24px;
          }
          .mobile-drawer {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--bg);
            z-index: 1050;
            display: flex;
            flex-direction: column;
            padding: 100px 24px 32px 24px;
            transform: translateY(-100%);
            transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.4s ease;
            overflow-y: auto;
            box-sizing: border-box;
            visibility: hidden;
            pointer-events: none;
          }
          .mobile-drawer.open {
            transform: translateY(0);
            visibility: visible;
            pointer-events: auto;
          }
          .mobile-drawer-links {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: auto;
          }
          .mobile-drawer-link {
            font-family: 'Bricolage Grotesque', sans-serif;
            font-size: 24px;
            font-weight: 700;
            color: var(--ink);
            text-decoration: none;
            padding: 16px 20px;
            border: 1.5px solid var(--ink);
            border-radius: 16px;
            background: var(--bg);
            box-shadow: 4px 4px 0 0 var(--ink);
            display: flex;
            align-items: center;
            justify-content: space-between;
            transition: all 0.2s ease;
            box-sizing: border-box;
          }
          .mobile-drawer-link:hover {
            transform: translate(-2px, -2px);
            box-shadow: 6px 6px 0 0 var(--ink);
            background: var(--bg-2);
          }
          .mobile-drawer-link.active {
            background: var(--accent);
            color: var(--bg);
          }
          .mobile-drawer-link.child {
            margin-left: 18px;
            width: calc(100% - 18px);
            font-size: 18px;
            font-weight: 650;
            padding: 13px 16px;
            border-radius: 12px;
            box-shadow: 3px 3px 0 0 var(--ink);
            background: var(--bg-2);
          }
          .mobile-drawer-link.child.active {
            background: var(--accent);
            color: var(--bg);
          }
          .mobile-drawer-link .chevron {
            font-size: 18px;
            transition: transform 0.2s ease;
          }
          .mobile-drawer-link:hover .chevron {
            transform: translateX(4px);
          }
          .mobile-drawer-footer {
            margin-top: 32px;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }
          .mobile-drawer-cta {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            text-align: center;
          }
        }
      ` } }), /* @__PURE__ */ React.createElement("nav", { className: "nav" }, /* @__PURE__ */ React.createElement("div", { className: "nav-inner" }, /* @__PURE__ */ React.createElement("a", { href: "/", className: "logo", onClick: () => setIsOpen(false), "aria-label": "MUNA MEDIA" }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: "/assets/logo/muna-media-navbar-logo.jpg",
        alt: "MUNA MEDIA",
        style: { width: 156, maxWidth: "42vw", height: "auto", display: "block", flexShrink: 0 }
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "nav-links" }, links.map((link, idx) => /* @__PURE__ */ React.createElement("div", { className: "nav-item", key: idx }, /* @__PURE__ */ React.createElement(
      "a",
      {
        href: link.href,
        className: `nav-link ${isActive(link) ? "active" : ""}`
      },
      link.label,
      link.children && /* @__PURE__ */ React.createElement("span", { className: "nav-caret" }, "\u25BE")
    ), link.children && /* @__PURE__ */ React.createElement("div", { className: "nav-dropdown" }, link.children.map((child, childIdx) => child.type === "group" ? /* @__PURE__ */ React.createElement("div", { key: childIdx, className: "nav-dropdown-group" }, child.label) : /* @__PURE__ */ React.createElement(
      "a",
      {
        key: childIdx,
        href: child.href,
        className: `nav-dropdown-link ${activePage === child.href ? "active" : ""}`
      },
      child.label,
      /* @__PURE__ */ React.createElement("span", null, "\u2192")
    )))))), /* @__PURE__ */ React.createElement(MunaLanguageLink, null), /* @__PURE__ */ React.createElement(
      "a",
      {
        href: "/#contact",
        className: "btn lime nav-links",
        style: { padding: "10px 20px", fontSize: "14px", margin: 0 }
      },
      munaText("\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442","Loyihani boshlash"),
      /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: `burger-btn ${isOpen ? "open" : ""}`,
        onClick: () => setIsOpen(!isOpen),
        "aria-label": isOpen ? munaText("\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E", "Menyuni yopish") : munaText("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E", "Menyuni ochish"),
        "data-open-label": munaText("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E", "Menyuni ochish"),
        "data-close-label": munaText("\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E", "Menyuni yopish"),
        "aria-expanded": isOpen,
        "aria-controls": "muna-mobile-drawer"
      },
      /* @__PURE__ */ React.createElement("span", { className: "burger-line" }),
      /* @__PURE__ */ React.createElement("span", { className: "burger-line" }),
      /* @__PURE__ */ React.createElement("span", { className: "burger-line" })
    )), /* @__PURE__ */ React.createElement("div", { id: "muna-mobile-drawer", className: `mobile-drawer ${isOpen ? "open" : ""}`, "aria-hidden": !isOpen, role: "dialog", "aria-label": munaText("\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E", "Asosiy menyu") }, /* @__PURE__ */ React.createElement("div", { className: "mobile-drawer-links" }, links.map((link, idx) => /* @__PURE__ */ React.createElement(React.Fragment, { key: idx }, /* @__PURE__ */ React.createElement(
      "a",
      {
        href: link.href,
        className: `mobile-drawer-link ${isActive(link) ? "active" : ""}`,
        onClick: () => setIsOpen(false)
      },
      /* @__PURE__ */ React.createElement("span", null, link.label),
      /* @__PURE__ */ React.createElement("span", { className: "chevron" }, "\u2192")
    ), link.children && link.children.map((child, childIdx) => child.type === "group" ? /* @__PURE__ */ React.createElement("div", { key: `${idx}-${childIdx}`, className: "mobile-drawer-link child", style: { boxShadow: "none", borderStyle: "dashed", color: "var(--muted)", pointerEvents: "none" } }, /* @__PURE__ */ React.createElement("span", null, child.label)) : /* @__PURE__ */ React.createElement(
      "a",
      {
        key: `${idx}-${childIdx}`,
        href: child.href,
        className: `mobile-drawer-link child ${activePage === child.href ? "active" : ""}`,
        onClick: () => setIsOpen(false)
      },
      /* @__PURE__ */ React.createElement("span", null, child.label),
      /* @__PURE__ */ React.createElement("span", { className: "chevron" }, "\u2192")
    ))))), /* @__PURE__ */ React.createElement("div", { className: "mobile-drawer-footer" }, /* @__PURE__ */ React.createElement(MunaLanguageLink, null), /* @__PURE__ */ React.createElement(
      "a",
      {
        href: "/#contact",
        className: "btn lime mobile-drawer-cta",
        style: { padding: "18px 24px", fontSize: "16px" },
        onClick: () => setIsOpen(false)
      },
      munaText("\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442","Loyihani boshlash"),
      /* @__PURE__ */ React.createElement("span", { className: "arrow", style: { marginLeft: "8px" } }, "\u2192")
    )))));
  }
  Object.assign(window, { Nav });
  function MunaFooter() { if (window.__MUNA_STATIC_SHELL__) return null;
    const serviceGroups = [
      {
        title: munaText("\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430","Tashqi reklama"),
        links: [
          [munaText("LED-\u044D\u043A\u0440\u0430\u043D\u044B","LED ekranlar"), "/led-screens"],
          [munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0410\u0417\u0421","AYoQShdagi reklama"), "/gas-station-ads"],
          [munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0432 \u0422\u0426","Savdo markazidagi reklama"), "/mall-ads"],
          [munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0430\u0432\u0442\u043E\u0431\u0443\u0441\u0430\u0445","Avtobuslardagi reklama"), "/bus-ads"],
          [munaText("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438","Bekatlar"), "/bus-stop-ads"],
          [munaText("\u041C\u0435\u0442\u0440\u043E","Metro"), "/metro-ads"],
          [munaText("\u0410\u044D\u0440\u043E\u043F\u043E\u0440\u0442","Aeroport"), "/airport-ads"]
        ]
      },
      {
        title: "Digital",
        links: [
          [munaText("SEO-\u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u044F","SEO"), "/seo-optimization"],
          [munaText("\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430","Kontekst reklama"), "/context-ads"],
          ["SMM", "/smm"],
          [munaText("\u0418\u043D\u0444\u043B\u044E\u0435\u043D\u0441-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433","Blogerlar bilan reklama"), "/influencer-marketing"],
          [munaText("Telegram-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433","Telegram marketing"), "/telegram-marketing"],
          [munaText("\u0418\u0432\u0435\u043D\u0442-\u043C\u0435\u043D\u0435\u0434\u0436\u043C\u0435\u043D\u0442","Tadbirlarni boshqarish"), "/event-management"]
        ]
      }
    ];
    const footerLinks = {
      pages: [
        [munaText("\u0413\u043B\u0430\u0432\u043D\u0430\u044F","Bosh sahifa"), "/"],
        [munaText("\u0412\u0441\u0435 \u0443\u0441\u043B\u0443\u0433\u0438","Barcha xizmatlar"), "/services-uzbekistan"],
        [munaText("\u041A\u0435\u0439\u0441\u044B","Loyihalar"), "/cases"],
        [munaText("\u041E \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438","Biz haqimizda"), "/about"],
        [munaText("\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B","Bog'lanish"), "/#contact"]
      ],
      cases: [
        ["Xiaomi", "/xiaomi"],
        ["UnionPay", "/unionpay"],
        ["KoronaPay", "/koronapay"]
      ]
    };
    const linkStyle = {
      color: "rgba(255,255,255,.82)",
      textDecoration: "none",
      fontSize: 14,
      lineHeight: 1.35,
      transition: "color .18s ease, transform .18s ease"
    };
    const Column = ({ title, links }) => /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10, minWidth: 150 } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "rgba(255,255,255,.46)", marginBottom: 4 } }, title), links.map(([label, href]) => /* @__PURE__ */ React.createElement("a", { key: href + label, href, style: linkStyle }, label)));
    return /* @__PURE__ */ React.createElement("footer", { style: { background: "var(--ink)", color: "white", borderTop: "1.5px solid var(--ink)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { className: "container", style: { paddingTop: 56, paddingBottom: 34 } }, /* @__PURE__ */ React.createElement("div", { style: {
      display: "grid",
      gridTemplateColumns: "minmax(260px, 1.05fr) minmax(0, 1.65fr)",
      gap: 42,
      alignItems: "start"
    } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { href: "/", className: "logo", "aria-label": "Muna Media", style: { display: "inline-flex", color: "white", textDecoration: "none" } }, /* @__PURE__ */ React.createElement("img", { src: "/assets/logo/muna-media-navbar-logo.png", alt: "Muna Media", width: "208", height: "80", style: { display: "block", width: 208, maxWidth: "100%", height: "auto", borderRadius: "10% / 26%" } })), /* @__PURE__ */ React.createElement("p", { style: { margin: "18px 0 0", maxWidth: 470, color: "rgba(255,255,255,.72)", fontSize: 16, lineHeight: 1.65 } }, munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u043D\u043E\u0435 \u0430\u0433\u0435\u043D\u0442\u0441\u0442\u0432\u043E \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u0446\u0438\u043A\u043B\u0430 \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435: \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044F, \u043D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430, digital, \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B, \u0438\u0432\u0435\u043D\u0442\u044B \u0438 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u043E\u0442\u0447\u0435\u0442\u043D\u043E\u0441\u0442\u044C.","O'zbekistonda reklama xizmatlari: strategiya, tashqi reklama, internet reklamasi, blogerlar, tadbirlar va xarajatlar hisoboti.")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 } }, /* @__PURE__ */ React.createElement("a", { href: "/#contact", className: "btn", style: { background: "var(--accent)", borderColor: "white", color: "white" } }, munaText("\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442","Loyihani muhokama qilish"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")), /* @__PURE__ */ React.createElement("a", { href: "/cases", className: "btn", style: { background: "transparent", borderColor: "white", color: "white" } }, munaText("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0435\u0439\u0441\u044B","Loyihalarni ko'rish"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")))), /* @__PURE__ */ React.createElement("div", { style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(140px, 1fr))",
      gap: 26
    } }, /* @__PURE__ */ React.createElement(Column, { title: munaText("\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B","Sahifalar"), links: footerLinks.pages }), serviceGroups.map((group) => /* @__PURE__ */ React.createElement(Column, { key: group.title, title: group.title, links: group.links })), /* @__PURE__ */ React.createElement(Column, { title: munaText("\u041A\u0435\u0439\u0441\u044B","Loyihalar"), links: footerLinks.cases }))), /* @__PURE__ */ React.createElement("div", { style: {
      marginTop: 44,
      paddingTop: 26,
      borderTop: "1px solid rgba(255,255,255,.22)",
      display: "grid",
      gridTemplateColumns: "1fr auto",
      gap: 22,
      alignItems: "center"
    } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("a", { href: "mailto:info@munamedia.me", style: { ...linkStyle, fontWeight: 700 } }, "info@munamedia.me"), /* @__PURE__ */ React.createElement("a", { href: "tel:+998901381313", style: linkStyle }, "+998 90 138 13 13"), /* @__PURE__ */ React.createElement("a", { href: "https://t.me/munamedia", style: linkStyle }, "Telegram"), /* @__PURE__ */ React.createElement("a", { href: "https://instagram.com/munamedia", style: linkStyle }, "Instagram")), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "rgba(255,255,255,.46)", textAlign: "right" } }, munaText("\xA9 2019-2026 Muna Media \xB7 \u0422\u0430\u0448\u043A\u0435\u043D\u0442, \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D","© 2019-2026 Muna Media · Toshkent, O'zbekiston")))), /* @__PURE__ */ React.createElement("style", { dangerouslySetInnerHTML: { __html: `
        footer a:hover {
          color: white !important;
          transform: translateX(2px);
        }
        @media (max-width: 980px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
          }
          footer .container > div:first-child > div:nth-child(2) {
            grid-template-columns: repeat(2, minmax(150px, 1fr)) !important;
          }
          footer .container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
          footer .container > div:nth-child(2) .mono {
            text-align: left !important;
          }
        }
        @media (max-width: 560px) {
          footer .container {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
          footer .container > div:first-child > div:nth-child(2) {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          footer .btn {
            width: 100%;
            justify-content: center;
          }
        }
      ` } }));
  }
  Object.assign(window, { MunaFooter });
  const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;
  function useTweaks(defaults) {
    const [values, setValues] = React.useState(defaults);
    const setTweak = React.useCallback((keyOrEdits, val) => {
      const edits = typeof keyOrEdits === "object" && keyOrEdits !== null ? keyOrEdits : { [keyOrEdits]: val };
      setValues((prev) => ({ ...prev, ...edits }));
      window.parent.postMessage({ type: "__edit_mode_set_keys", edits }, "*");
      window.dispatchEvent(new CustomEvent("tweakchange", { detail: edits }));
    }, []);
    return [values, setTweak];
  }
  function TweaksPanel({ title = "Tweaks", children }) {
    const [open, setOpen] = React.useState(false);
    const dragRef = React.useRef(null);
    const offsetRef = React.useRef({ x: 16, y: 16 });
    const PAD = 16;
    const clampToViewport = React.useCallback(() => {
      const panel = dragRef.current;
      if (!panel) return;
      const w = panel.offsetWidth, h = panel.offsetHeight;
      const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
      const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
      offsetRef.current = {
        x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
        y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
      };
      panel.style.right = offsetRef.current.x + "px";
      panel.style.bottom = offsetRef.current.y + "px";
    }, []);
    React.useEffect(() => {
      if (!open) return;
      clampToViewport();
      if (typeof ResizeObserver === "undefined") {
        window.addEventListener("resize", clampToViewport);
        return () => window.removeEventListener("resize", clampToViewport);
      }
      const ro = new ResizeObserver(clampToViewport);
      ro.observe(document.documentElement);
      return () => ro.disconnect();
    }, [open, clampToViewport]);
    React.useEffect(() => {
      const onMsg = (e) => {
        var _a;
        const t = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.type;
        if (t === "__activate_edit_mode") setOpen(true);
        else if (t === "__deactivate_edit_mode") setOpen(false);
      };
      window.addEventListener("message", onMsg);
      window.parent.postMessage({ type: "__edit_mode_available" }, "*");
      return () => window.removeEventListener("message", onMsg);
    }, []);
    const dismiss = () => {
      setOpen(false);
      window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*");
    };
    const onDragStart = (e) => {
      const panel = dragRef.current;
      if (!panel) return;
      const r = panel.getBoundingClientRect();
      const sx = e.clientX, sy = e.clientY;
      const startRight = window.innerWidth - r.right;
      const startBottom = window.innerHeight - r.bottom;
      const move = (ev) => {
        offsetRef.current = {
          x: startRight - (ev.clientX - sx),
          y: startBottom - (ev.clientY - sy)
        };
        clampToViewport();
      };
      const up = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    };
    if (!open) return null;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("style", null, __TWEAKS_STYLE), /* @__PURE__ */ React.createElement(
      "div",
      {
        ref: dragRef,
        className: "twk-panel",
        "data-omelette-chrome": "",
        style: { right: offsetRef.current.x, bottom: offsetRef.current.y }
      },
      /* @__PURE__ */ React.createElement("div", { className: "twk-hd", onMouseDown: onDragStart }, /* @__PURE__ */ React.createElement("b", null, title), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "twk-x",
          "aria-label": "Close tweaks",
          onMouseDown: (e) => e.stopPropagation(),
          onClick: dismiss
        },
        "\u2715"
      )),
      /* @__PURE__ */ React.createElement("div", { className: "twk-body" }, children)
    ));
  }
  function TweakSection({ label, children }) {
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "twk-sect" }, label), children);
  }
  function TweakRow({ label, value, children, inline = false }) {
    return /* @__PURE__ */ React.createElement("div", { className: inline ? "twk-row twk-row-h" : "twk-row" }, /* @__PURE__ */ React.createElement("div", { className: "twk-lbl" }, /* @__PURE__ */ React.createElement("span", null, label), value != null && /* @__PURE__ */ React.createElement("span", { className: "twk-val" }, value)), children);
  }
  function TweakSlider({ label, value, min = 0, max = 100, step = 1, unit = "", onChange }) {
    return /* @__PURE__ */ React.createElement(TweakRow, { label, value: `${value}${unit}` }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "range",
        className: "twk-slider",
        min,
        max,
        step,
        value,
        onChange: (e) => onChange(Number(e.target.value))
      }
    ));
  }
  function TweakToggle({ label, value, onChange }) {
    return /* @__PURE__ */ React.createElement("div", { className: "twk-row twk-row-h" }, /* @__PURE__ */ React.createElement("div", { className: "twk-lbl" }, /* @__PURE__ */ React.createElement("span", null, label)), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "twk-toggle",
        "data-on": value ? "1" : "0",
        role: "switch",
        "aria-checked": !!value,
        onClick: () => onChange(!value)
      },
      /* @__PURE__ */ React.createElement("i", null)
    ));
  }
  function TweakRadio({ label, value, options, onChange }) {
    var _a;
    const trackRef = React.useRef(null);
    const [dragging, setDragging] = React.useState(false);
    const valueRef = React.useRef(value);
    valueRef.current = value;
    const labelLen = (o) => String(typeof o === "object" ? o.label : o).length;
    const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
    const fitsAsSegments = maxLen <= ((_a = { 2: 16, 3: 10 }[options.length]) != null ? _a : 0);
    if (!fitsAsSegments) {
      const resolve = (s) => {
        const m = options.find((o) => String(typeof o === "object" ? o.value : o) === s);
        return m === void 0 ? s : typeof m === "object" ? m.value : m;
      };
      return /* @__PURE__ */ React.createElement(
        TweakSelect,
        {
          label,
          value,
          options,
          onChange: (s) => onChange(resolve(s))
        }
      );
    }
    const opts = options.map((o) => typeof o === "object" ? o : { value: o, label: o });
    const idx = Math.max(0, opts.findIndex((o) => o.value === value));
    const n = opts.length;
    const segAt = (clientX) => {
      const r = trackRef.current.getBoundingClientRect();
      const inner = r.width - 4;
      const i = Math.floor((clientX - r.left - 2) / inner * n);
      return opts[Math.max(0, Math.min(n - 1, i))].value;
    };
    const onPointerDown = (e) => {
      setDragging(true);
      const v0 = segAt(e.clientX);
      if (v0 !== valueRef.current) onChange(v0);
      const move = (ev) => {
        if (!trackRef.current) return;
        const v = segAt(ev.clientX);
        if (v !== valueRef.current) onChange(v);
      };
      const up = () => {
        setDragging(false);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
    return /* @__PURE__ */ React.createElement(TweakRow, { label }, /* @__PURE__ */ React.createElement(
      "div",
      {
        ref: trackRef,
        role: "radiogroup",
        onPointerDown,
        className: dragging ? "twk-seg dragging" : "twk-seg"
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "twk-seg-thumb",
          style: {
            left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
            width: `calc((100% - 4px) / ${n})`
          }
        }
      ),
      opts.map((o) => /* @__PURE__ */ React.createElement("button", { key: o.value, type: "button", role: "radio", "aria-checked": o.value === value }, o.label))
    ));
  }
  function TweakSelect({ label, value, options, onChange }) {
    return /* @__PURE__ */ React.createElement(TweakRow, { label }, /* @__PURE__ */ React.createElement("select", { className: "twk-field", value, onChange: (e) => onChange(e.target.value) }, options.map((o) => {
      const v = typeof o === "object" ? o.value : o;
      const l = typeof o === "object" ? o.label : o;
      return /* @__PURE__ */ React.createElement("option", { key: v, value: v }, l);
    })));
  }
  function TweakText({ label, value, placeholder, onChange }) {
    return /* @__PURE__ */ React.createElement(TweakRow, { label }, /* @__PURE__ */ React.createElement(
      "input",
      {
        className: "twk-field",
        type: "text",
        value,
        placeholder,
        onChange: (e) => onChange(e.target.value)
      }
    ));
  }
  function TweakNumber({ label, value, min, max, step = 1, unit = "", onChange }) {
    const clamp = (n) => {
      if (min != null && n < min) return min;
      if (max != null && n > max) return max;
      return n;
    };
    const startRef = React.useRef({ x: 0, val: 0 });
    const onScrubStart = (e) => {
      e.preventDefault();
      startRef.current = { x: e.clientX, val: value };
      const decimals = (String(step).split(".")[1] || "").length;
      const move = (ev) => {
        const dx = ev.clientX - startRef.current.x;
        const raw = startRef.current.val + dx * step;
        const snapped = Math.round(raw / step) * step;
        onChange(clamp(Number(snapped.toFixed(decimals))));
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    };
    return /* @__PURE__ */ React.createElement("div", { className: "twk-num" }, /* @__PURE__ */ React.createElement("span", { className: "twk-num-lbl", onPointerDown: onScrubStart }, label), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "number",
        value,
        min,
        max,
        step,
        onChange: (e) => onChange(clamp(Number(e.target.value)))
      }
    ), unit && /* @__PURE__ */ React.createElement("span", { className: "twk-num-unit" }, unit));
  }
  function __twkIsLight(hex) {
    const h = String(hex).replace("#", "");
    const x = h.length === 3 ? h.replace(/./g, (c) => c + c) : h.padEnd(6, "0");
    const n = parseInt(x.slice(0, 6), 16);
    if (Number.isNaN(n)) return true;
    const r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    return r * 299 + g * 587 + b * 114 > 148e3;
  }
  const __TwkCheck = ({ light }) => /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 14 14", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement(
    "path",
    {
      d: "M3 7.2 5.8 10 11 4.2",
      fill: "none",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      stroke: light ? "rgba(0,0,0,.78)" : "#fff"
    }
  ));
  function TweakColor({ label, value, options, onChange }) {
    if (!options || !options.length) {
      return /* @__PURE__ */ React.createElement("div", { className: "twk-row twk-row-h" }, /* @__PURE__ */ React.createElement("div", { className: "twk-lbl" }, /* @__PURE__ */ React.createElement("span", null, label)), /* @__PURE__ */ React.createElement(
        "input",
        {
          type: "color",
          className: "twk-swatch",
          value,
          onChange: (e) => onChange(e.target.value)
        }
      ));
    }
    const key = (o) => String(JSON.stringify(o)).toLowerCase();
    const cur = key(value);
    return /* @__PURE__ */ React.createElement(TweakRow, { label }, /* @__PURE__ */ React.createElement("div", { className: "twk-chips", role: "radiogroup" }, options.map((o, i) => {
      const colors = Array.isArray(o) ? o : [o];
      const [hero, ...rest] = colors;
      const sup = rest.slice(0, 4);
      const on = key(o) === cur;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: i,
          type: "button",
          className: "twk-chip",
          role: "radio",
          "aria-checked": on,
          "data-on": on ? "1" : "0",
          "aria-label": colors.join(", "),
          title: colors.join(" \xB7 "),
          style: { background: hero },
          onClick: () => onChange(o)
        },
        sup.length > 0 && /* @__PURE__ */ React.createElement("span", null, sup.map((c, j) => /* @__PURE__ */ React.createElement("i", { key: j, style: { background: c } }))),
        on && /* @__PURE__ */ React.createElement(__TwkCheck, { light: __twkIsLight(hero) })
      );
    })));
  }
  function TweakButton({ label, onClick, secondary = false }) {
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: secondary ? "twk-btn secondary" : "twk-btn",
        onClick
      },
      label
    );
  }
  Object.assign(window, {
    useTweaks,
    TweaksPanel,
    TweakSection,
    TweakRow,
    TweakSlider,
    TweakToggle,
    TweakRadio,
    TweakSelect,
    TweakText,
    TweakNumber,
    TweakColor,
    TweakButton
  });
  function CasesHero() {
    return /* @__PURE__ */ React.createElement("section", { id: "cases-hero", style: { paddingTop: 100, paddingBottom: 60, overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { className: "blob-shape", style: {
      width: 400,
      height: 400,
      background: "var(--accent)",
      top: -100,
      right: -100,
      opacity: 0.12,
      filter: "blur(80px)"
    } }), /* @__PURE__ */ React.createElement("div", { className: "container", style: { position: "relative", zIndex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14, marginBottom: 28, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", { className: "pill solid" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), " Case Hub"), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--muted)" } }, munaText("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u0440\u0430\u0431\u043E\u0442","Natijalar va bajarilgan ishlar"))), /* @__PURE__ */ React.createElement("h1", { className: "display", style: { fontSize: "clamp(44px, 7.5vw, 96px)", margin: "0 0 28px", maxWidth: 1150, lineHeight: 1.05 } }, munaText("\u041A\u0435\u0439\u0441\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u0440\u0430\u0431\u043E\u0442 | ","Loyihalar va bajarilgan ishlar | "), /* @__PURE__ */ React.createElement("span", { className: "serif", style: { fontFamily: "Instrument Serif", fontStyle: "italic" } }, "Muna Media")), /* @__PURE__ */ React.createElement("p", { style: { fontSize: 22, lineHeight: 1.5, maxWidth: 840, margin: 0, color: "var(--ink-soft)" } }, munaText("\u041F\u043E\u0434\u0431\u043E\u0440\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 Muna Media \u0434\u043B\u044F \u043C\u0435\u0436\u0434\u0443\u043D\u0430\u0440\u043E\u0434\u043D\u044B\u0445 \u0438 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0440\u0435\u043D\u0434\u043E\u0432: \u0437\u0430\u043F\u0443\u0441\u043A \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432, \u043F\u0440\u043E\u043C\u043E, \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B, \u043D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433 \u0441 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u043E\u0439 \u043A \u0431\u0438\u0437\u043D\u0435\u0441-\u043C\u0435\u0442\u0440\u0438\u043A\u0430\u043C.","Muna Media xalqaro va mahalliy brendlar uchun bajargan loyihalar: mahsulot taqdimoti, promo aksiyalar, blogerlar, tashqi reklama va natijasi biznes ko'rsatkichlari bilan o'lchanadigan marketing."))));
  }
  function CasesGrid() {
    const cases = [
      {
        brand: "Xiaomi",
        logo: "/assets/cases/logos/xiaomi.svg",
        glyph: "Mi",
        tag: munaText("\u0417\u0430\u043F\u0443\u0441\u043A \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430","Mahsulot taqdimoti"),
        title: munaText("\u041A\u0435\u0439\u0441 Xiaomi","Xiaomi loyihasi"),
        desc: munaText("\u041F\u043E\u043B\u043D\u0430\u044F \u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433\u043E\u0432\u0430\u044F \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430: \u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0441\u043E\u0446\u0441\u0435\u0442\u0435\u0439, \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0435\u043D\u0442, \u043A\u043E\u043B\u043B\u0430\u0431\u043E\u0440\u0430\u0446\u0438\u0438 \u0438 \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F Xiaomi 13T \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435.","Rasmiy vakolatxonani qo'llab-quvvatlash: ijtimoiy tarmoqlar, vizual kontent, hamkorliklar va O'zbekistonda Xiaomi 13T taqdimoti."),
        constraint: munaText("\u041B\u043E\u043A\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0431\u0440\u0435\u043D\u0434\u0430 \u0438 \u0432\u044B\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u043D\u0438\u0435 \u0440\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0430 \u043A \u0437\u0430\u043F\u0443\u0441\u043A\u0443 \u043B\u0438\u043D\u0435\u0439\u043A\u0438 13T.","Global brendni mahalliylashtirish va 13T turkumi taqdimotiga muntazam kontentni yo'lga qo'yish."),
        metrics: [[munaText("\u0421\u043E\u0446\u0441\u0435\u0442\u0438","Ijtimoiy tarmoqlar"), munaText("\u0441\u043E\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0435\u0442\u0438","ijtimoiy tarmoqlar")], ["13T", munaText("\u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F \u043B\u0438\u043D\u0435\u0439\u043A\u0438","mahsulot turkumi taqdimoti")], ["PUBG", munaText("\u043A\u043E\u043B\u043B\u0430\u0431\u043E\u0440\u0430\u0446\u0438\u044F","hamkorlik")]],
        href: "/xiaomi",
        tags: [munaText("\u0418\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B","Blogerlar"), munaText("\u041D\u0430\u0440\u0443\u0436\u043A\u0430","Tashqi reklama"), munaText("\u0420\u0438\u0442\u0435\u0439\u043B","Chakana savdo")]
      },
      {
        brand: "UnionPay",
        logo: "/assets/cases/logos/unionpay.svg",
        glyph: "UP",
        tag: munaText("\u041F\u0440\u043E\u043C\u043E / \u0420\u0438\u0442\u0435\u0439\u043B","Promo / savdo"),
        title: munaText("\u041A\u0435\u0439\u0441 UnionPay","UnionPay loyihasi"),
        desc: munaText("6-\u043C\u0435\u0441\u044F\u0447\u043D\u0430\u044F \u043F\u0440\u043E\u043C\u043E-\u0430\u043A\u0446\u0438\u044F \u0434\u043B\u044F \u0440\u043E\u0441\u0442\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435 HUMO: \u0441\u0430\u0439\u0442, Telegram-\u0431\u043E\u0442, \u0440\u043E\u0437\u043D\u0438\u0447\u043D\u044B\u0435 \u0442\u043E\u0447\u043A\u0438, \u0442\u0430\u0440\u0433\u0435\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430, \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B \u0438 Telegram-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433.","HUMO tizimidagi tranzaksiyalar uchun olti oylik aksiya: sayt, Telegram bot, savdo nuqtalari, maqsadli reklama va blogerlar."),
        constraint: munaText("\u041C\u043D\u043E\u0433\u043E\u044D\u0442\u0430\u043F\u043D\u0430\u044F \u043C\u0435\u0445\u0430\u043D\u0438\u043A\u0430 \u043E\u043F\u043B\u0430\u0442\u044B \u0447\u0435\u0440\u0435\u0437 HUMO \u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E\u0441\u0442\u044C \u043E\u0431\u044A\u044F\u0441\u043D\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0430\u043A\u0446\u0438\u0438 \u043E\u043D\u043B\u0430\u0439\u043D \u0438 \u0432 \u0440\u0438\u0442\u0435\u0439\u043B\u0435.","HUMO orqali ko'p bosqichli to'lov mexanikasi va aksiya qoidalarini onlayn hamda chakana savdoda tushuntirish zarurati."),
        metrics: [[munaText("6 \u043C\u0435\u0441","6 oy"), munaText("\u043F\u0440\u043E\u043C\u043E-\u043A\u0430\u043C\u043F\u0430\u043D\u0438\u044F","promo kampaniya")], ["38", munaText("Telegram-\u043A\u0430\u043D\u0430\u043B\u043E\u0432","Telegram kanali")], ["1.15M", munaText("\u043E\u0445\u0432\u0430\u0442 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0439","nashrlar qamrovi")]],
        href: "/unionpay",
        tags: [munaText("\u041F\u0440\u043E\u043C\u043E","Promo"), munaText("\u0420\u0438\u0442\u0435\u0439\u043B","Chakana savdo"), munaText("\u0423\u0437\u043D\u0430\u0432\u0430\u0435\u043C\u043E\u0441\u0442\u044C","Taniqlilik")]
      },
      {
        brand: "KoronaPay",
        logo: "/assets/cases/logos/koronapay.png",
        glyph: "KP",
        tag: munaText("\u0424\u0438\u043D\u0442\u0435\u0445 / \u041A\u0435\u0439\u0441","Fintex / Loyiha"),
        title: munaText("\u041A\u0435\u0439\u0441 \u0417\u043E\u043B\u043E\u0442\u0430\u044F \u041A\u043E\u0440\u043E\u043D\u0430","Zolotaya Korona loyihasi"),
        desc: munaText("\u0422\u0440\u0435\u0445\u043C\u0435\u0441\u044F\u0447\u043D\u0430\u044F \u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433\u043E\u0432\u0430\u044F \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u044F \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0443 \u0434\u043B\u044F \u0440\u043E\u0441\u0442\u0430 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u043E\u0432 \u0447\u0435\u0440\u0435\u0437 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043F\u0440\u0435\u043E\u0434\u043E\u043B\u0435\u043D\u0438\u044F \u0434\u0435\u0444\u0438\u0446\u0438\u0442\u0430 \u0434\u043E\u0432\u0435\u0440\u0438\u044F.","Ilova orqali pul o'tkazmalarini ko'paytirish va ishonchni oshirish uchun O'zbekiston bo'ylab o'tkazilgan uch oylik marketing kampaniyasi."),
        constraint: munaText("\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u0431\u0430\u0440\u044C\u0435\u0440 \u0434\u043E\u0432\u0435\u0440\u0438\u044F \u043A \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u043C \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u0430\u043C \u0438 \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0430 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438 \u043A \u043E\u0444\u043B\u0430\u0439\u043D\u0443 \u0438 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u043C SuperApps.","Pul o'tkazmalariga ishonch to'sig'i va auditoriyaning oflayn hamda mahalliy SuperApps ilovalariga odati."),
        metrics: [["344 762", munaText("\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430","ko'rish")], ["4 918", munaText("\u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439","kontent bilan aloqa")], ["2 486", munaText("\u043A\u043B\u0438\u043A\u043E\u0432","bosish")]],
        href: "/koronapay",
        tags: [munaText("\u0424\u0438\u043D\u0442\u0435\u0445","Fintex"), munaText("\u0418\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B","Blogerlar"), munaText("\u041D\u0430\u0440\u0443\u0436\u043A\u0430","Tashqi reklama")]
      },
      {
        brand: "MIRATORG",
        logo: "/assets/cases/logos/miratorg.svg",
        glyph: "MT",
        tag: munaText("\u0420\u0438\u0442\u0435\u0439\u043B / \u0428\u043E\u0443\u0440\u0443\u043C","Riteyl / Shourum"),
        title: munaText("\u041A\u0435\u0439\u0441 MIRATORG Signature","MIRATORG Signature loyihasi"),
        desc: munaText("\u0417\u0430\u043F\u0443\u0441\u043A \u0444\u043B\u0430\u0433\u043C\u0430\u043D\u0441\u043A\u043E\u0433\u043E \u0448\u043E\u0443\u0440\u0443\u043C\u0430 \u0432 \u0422\u0430\u0448\u043A\u0435\u043D\u0442\u0435 \u0441 5 \u0444\u0443\u0434- \u0438 \u043B\u0430\u0439\u0444\u0441\u0442\u0430\u0439\u043B-\u0431\u043B\u043E\u0433\u0435\u0440\u0430\u043C\u0438 \u043D\u0430 \u0440\u0443\u0441\u0441\u043A\u043E\u043C \u0438 \u0443\u0437\u0431\u0435\u043A\u0441\u043A\u043E\u043C \u044F\u0437\u044B\u043A\u0430\u0445 \u0441 \u043D\u0430\u0442\u0438\u0432\u043D\u044B\u043C\u0438 \u0432\u0438\u0434\u0435\u043E\u0440\u0435\u0446\u0435\u043F\u0442\u0430\u043C\u0438.","Toshkentdagi flagman shourum ochilishi uchun o'zbek va rus tillaridagi 5 ta fud va layfstayl blogerlar bilan nativ videoretseptlar."),
        constraint: munaText("\u0412\u044B\u0432\u043E\u0434 \u043D\u043E\u0432\u043E\u0433\u043E \u0444\u043B\u0430\u0433\u043C\u0430\u043D\u0441\u043A\u043E\u0433\u043E \u0448\u043E\u0443\u0440\u0443\u043C\u0430 \u043D\u0430 \u0434\u0432\u0443\u044F\u0437\u044B\u0447\u043D\u0443\u044E \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044E \u0422\u0430\u0448\u043A\u0435\u043D\u0442\u0430 \u0431\u0435\u0437 \u0433\u043E\u0442\u043E\u0432\u043E\u0439 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u0438\u0432\u044B\u0447\u043A\u0438.","Yangi flagman shourumni Toshkentdagi ikki tilli auditoriyaga tayyor mahalliy odatsiz olib chiqish."),
        metrics: [["690 422", munaText("\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u043E\u0432 \u0443 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432","blogerlardagi ko'rishlar")], ["10 524", munaText("\u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439","kontent bilan aloqa")], ["2 103", munaText("\u043A\u043B\u0438\u043A\u043E\u0432 \u043F\u043E \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044F\u043C","integratsiyalardan kliklar")]],
        href: "/#contact",
        tags: [munaText("\u0424\u0443\u0434-\u0431\u043B\u043E\u0433\u0435\u0440\u044B","Fud-blogerlar"), "UGC", munaText("\u0420\u0438\u0442\u0435\u0439\u043B","Chakana savdo")]
      },
      {
        brand: "SalamPay",
        logo: "/assets/cases/logos/salampay.webp",
        glyph: "SP",
        tag: munaText("\u0424\u0438\u043D\u0442\u0435\u0445 / \u0410\u043C\u0431\u0430\u0441\u0441\u0430\u0434\u043E\u0440","Fintex / Elchi"),
        title: munaText("\u041A\u0435\u0439\u0441 SalamPay","SalamPay loyihasi"),
        desc: munaText("\u0412\u044B\u0432\u043E\u0434 \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u0445 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u043E\u0432: \u0430\u043C\u0431\u0430\u0441\u0441\u0430\u0434\u043E\u0440\u0441\u0442\u0432\u043E \u0425\u0430\u0431\u0438\u0431\u0430 \u041D\u0443\u0440\u043C\u0430\u0433\u043E\u043C\u0435\u0434\u043E\u0432\u0430 \u0438 Eagles MMA, YouTube-\u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u0438, \u0442\u0430\u0440\u0433\u0435\u0442 \u0438 Telegram.","Pul o'tkazmalari mobil ilovasini bozorga chiqarish: Xabib Nurmagomedov va Eagles MMA elchiligi, YouTube integratsiyalari, target va Telegram."),
        constraint: munaText("\u0417\u0430\u043F\u0443\u0441\u043A \u043D\u043E\u0432\u043E\u0433\u043E \u0444\u0438\u043D\u0442\u0435\u0445-\u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u043F\u0440\u0438 \u0432\u044B\u0441\u043E\u043A\u043E\u043C \u043F\u043E\u0440\u043E\u0433\u0435 \u0434\u043E\u0432\u0435\u0440\u0438\u044F \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438 \u043A \u0441\u0435\u0440\u0432\u0438\u0441\u0430\u043C \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u043E\u0432.","Auditoriyaning pul o'tkazmalari xizmatlariga yuqori ishonch talabi sharoitida yangi fintex ilovasini ishga tushirish."),
        metrics: [["27M+", munaText("\u043E\u0431\u0449\u0438\u0439 \u043E\u0445\u0432\u0430\u0442","umumiy qamrov")], ["430K+", munaText("\u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0439","yuklab olishlar")], ["YouTube", munaText("\u0441\u043F\u043E\u043D\u0441\u043E\u0440\u0441\u043A\u0438\u0435 \u0432\u044B\u0445\u043E\u0434\u044B","homiy chiqishlari")]],
        href: "/#contact",
        tags: [munaText("\u0410\u043C\u0431\u0430\u0441\u0441\u0430\u0434\u043E\u0440\u044B","Elchilar"), munaText("\u0424\u0438\u043D\u0442\u0435\u0445","Fintex"), munaText("\u041C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435","Mobil ilova")]
      },
      {
        brand: "Unistream",
        logo: "/assets/cases/logos/unistream.png",
        glyph: "US",
        tag: munaText("\u0424\u0438\u043D\u0442\u0435\u0445 / 5 \u0433\u043E\u0440\u043E\u0434\u043E\u0432","Fintex / 5 shahar"),
        title: munaText("\u041A\u0435\u0439\u0441 \u042E\u043D\u0438\u0441\u0442\u0440\u0438\u043C","Yunistream loyihasi"),
        desc: munaText("\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0443\u0437\u0431\u0435\u043A\u043E\u044F\u0437\u044B\u0447\u043D\u044B\u0445 YouTube-\u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u0439 \u0441 \u0443\u043B\u0438\u0447\u043D\u044B\u043C\u0438 LED-\u044D\u043A\u0440\u0430\u043D\u0430\u043C\u0438 \u0438 \u0432\u043E\u043A\u0437\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0431\u0430\u043D\u043D\u0435\u0440\u0430\u043C\u0438 \u0432 5 \u0433\u043E\u0440\u043E\u0434\u0430\u0445 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0430.","O'zbekistondagi 5 ta shaharda o'zbek tilidagi YouTube integratsiyalarini ko'cha LED ekranlari va vokzal bannerlari bilan sinxronlashtirish."),
        constraint: munaText("\u041E\u0445\u0432\u0430\u0442 \u043F\u044F\u0442\u0438 \u0433\u043E\u0440\u043E\u0434\u043E\u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0430 \u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0443\u0437\u0431\u0435\u043A\u043E\u044F\u0437\u044B\u0447\u043D\u043E\u0433\u043E YouTube \u0441 \u0440\u0435\u0433\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u043D\u0430\u0440\u0443\u0436\u043A\u043E\u0439.","O'zbekistonning beshta shahrini qamrab olish va o'zbek tilidagi YouTube'ni hududiy tashqi reklama bilan sinxronlashtirish."),
        metrics: [["1 542 450", munaText("\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u043E\u0432 \u0443 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432","blogerlardagi ko'rishlar")], ["14", munaText("LED-\u044D\u043A\u0440\u0430\u043D\u043E\u0432 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0435","mamlakat bo'ylab LED ekranlar")], ["8", munaText("\u0431\u0430\u043D\u043D\u0435\u0440\u043E\u0432 \u043D\u0430 \u0432\u043E\u043A\u0437\u0430\u043B\u0430\u0445","vokzal bannerlari")]],
        href: "/#contact",
        tags: ["YouTube", munaText("\u041D\u0430\u0440\u0443\u0436\u043A\u0430","Tashqi reklama"), munaText("\u0424\u0438\u043D\u0442\u0435\u0445","Fintex")]
      },
      {
        brand: "Huawei",
        logo: "/assets/cases/logos/huawei.svg",
        glyph: "HW",
        tag: munaText("\u0413\u0430\u0434\u0436\u0435\u0442\u044B / Performance","Gadjetlar / Performance"),
        title: munaText("\u041A\u0435\u0439\u0441 Huawei Band 6","Huawei Band 6 loyihasi"),
        desc: munaText("\u0417\u0430\u043F\u0443\u0441\u043A \u0444\u0438\u0442\u043D\u0435\u0441-\u0442\u0440\u0435\u043A\u0435\u0440\u0430 \u0447\u0435\u0440\u0435\u0437 \u043B\u0438\u0434\u0435\u0440\u043E\u0432 \u043C\u043D\u0435\u043D\u0438\u0439 \u0438 \u043C\u0443\u043B\u044C\u0442\u0438\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 performance-\u0431\u0430\u0438\u043D\u0433 \u0432 Google Search, GDN, YouTube \u0438 Meta.","Fitnes-trekerni fikr yetakchilari hamda Google Search, GDN, YouTube va Meta orqali ko'p kanalli reklama bilan ishga tushirish."),
        constraint: munaText("\u041E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0432\u044B\u0432\u043E\u0434 \u043D\u043E\u0441\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0447\u0435\u0440\u0435\u0437 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432 \u0438 \u043C\u0443\u043B\u044C\u0442\u0438\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 performance \u043F\u043E\u0434 \u0435\u0434\u0438\u043D\u044B\u0439 KPI.","Taqiladigan qurilmani blogerlar va ko'p kanalli performance orqali yagona KPI ostida bir vaqtda olib chiqish."),
        metrics: [["459 344", munaText("\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u043E\u0432 \u0443 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432","blogerlardagi ko'rishlar")], ["3 485", munaText("\u043A\u043B\u0438\u043A\u043E\u0432 \u043E\u0442 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432","blogerlardan kliklar")], ["234,8%", munaText("\u0441\u0440\u0435\u0434\u043D\u0435\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 KPI","o'rtacha KPI bajarilishi")]],
        href: "/#contact",
        tags: [munaText("\u0418\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B","Blogerlar"), "Google Ads", munaText("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0430","Elektronika")]
      },
      {
        brand: "Kabrita",
        logo: "/assets/cases/logos/kabrita.webp",
        glyph: "KB",
        tag: "FMCG / Telegram",
        title: munaText("\u041A\u0435\u0439\u0441 Kabrita","Kabrita loyihasi"),
        desc: munaText("\u0422\u043E\u0447\u0435\u0447\u043D\u044B\u0435 \u043F\u043E\u0441\u0435\u0432\u044B \u0432 20 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 Telegram-\u043A\u0430\u043D\u0430\u043B\u0430\u0445 \u0434\u043B\u044F \u043C\u0430\u043C \u0438 \u0441\u0435\u043C\u0435\u0439 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0430 \u0441 \u043E\u0442\u0431\u043E\u0440\u043E\u043C \u043F\u043E \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0443 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438.","O'zbekistondagi onalar va oilalar uchun 20 ta tekshirilgan Telegram kanallarida auditoriya sifati bo'yicha aniq joylashtirishlar."),
        constraint: munaText("\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u0435\u043C\u0435\u0439\u043D\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F \u0438 \u0440\u0438\u0441\u043A \u043D\u0435\u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438 \u0431\u0435\u0437 \u0440\u0443\u0447\u043D\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043A\u0430\u043D\u0430\u043B\u043E\u0432.","Nozik oilaviy toifa va kanallarni qo'lda tekshirmasdan sifatsiz auditoriya xavfi."),
        metrics: [["20", munaText("\u0442\u0435\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043A\u0430\u043D\u0430\u043B\u043E\u0432","mavzuli kanallar")], ["235K+", munaText("\u0441\u043E\u0432\u043E\u043A\u0443\u043F\u043D\u0430\u044F \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F","umumiy auditoriya")], ["100%", munaText("\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043A\u0430\u043D\u0430\u043B\u043E\u0432","kanallar tekshiruvi")]],
        href: "/#contact",
        tags: ["Telegram", munaText("\u041F\u043E\u0441\u0435\u0432\u044B","Telegram joylashtirish"), "FMCG"]
      },
      {
        brand: "Uzbekistan Airways",
        logo: "/assets/cases/logos/uzairways.webp",
        glyph: "HY",
        tag: munaText("\u0410\u0432\u0438\u0430 / \u0421\u0440\u043E\u0447\u043D\u044B\u0439 PR","Aviatsiya / Tezkor PR"),
        title: munaText("\u041A\u0435\u0439\u0441 Uzbekistan Airways","Uzbekistan Airways loyihasi"),
        desc: munaText("\u041E\u043F\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0435 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043D\u043E\u0432\u043E\u0441\u0442\u0438 \u043E \u0441\u0434\u0435\u043B\u043A\u0435 \u0441 SITA Mission Watch \u0432 3 \u043A\u0440\u0443\u043F\u043D\u0435\u0439\u0448\u0438\u0445 \u0434\u0435\u043B\u043E\u0432\u044B\u0445 \u0438 \u043D\u043E\u0432\u043E\u0441\u0442\u043D\u044B\u0445 Telegram-\u043A\u0430\u043D\u0430\u043B\u0430\u0445.","SITA Mission Watch bilan kelishuv haqidagi strategik yangilikni 3 ta yirik biznes va yangiliklar Telegram kanallarida tezkor joylashtirish."),
        constraint: munaText("\u0421\u0436\u0430\u0442\u043E\u0435 24-\u0447\u0430\u0441\u043E\u0432\u043E\u0435 \u043E\u043A\u043D\u043E \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u043A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0439 \u043D\u043E\u0432\u043E\u0441\u0442\u0438 \u0438 \u0441\u0442\u0440\u043E\u0433\u0438\u0435 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u043A \u0442\u043E\u0447\u043D\u043E\u0441\u0442\u0438 \u0444\u043E\u0440\u043C\u0443\u043B\u0438\u0440\u043E\u0432\u043E\u043A.","Korporativ yangilikni e'lon qilish uchun 24 soatlik qisqa oyna va matn aniqligiga qat'iy talablar."),
        metrics: [["3", munaText("\u043A\u0440\u0443\u043F\u043D\u044B\u0445 \u043A\u0430\u043D\u0430\u043B\u0430","yirik kanallar")], ["180K+", munaText("\u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F \u043E\u0445\u0432\u0430\u0447\u0435\u043D\u0430","qamralgan auditoriya")], [munaText("24\u0447","24s"), munaText("\u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A","tezkor ishga tushirish")]],
        href: "/#contact",
        tags: ["Telegram", munaText("\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 PR","Korporativ PR"), munaText("\u0410\u0432\u0438\u0430\u0446\u0438\u044F","Aviatsiya")]
      },
      {
        brand: "Open Card",
        logo: "/assets/cases/logos/open-card.webp",
        glyph: "OC",
        tag: munaText("\u0424\u0438\u043D\u0442\u0435\u0445 / UGC + \u041F\u043E\u0438\u0441\u043A","Fintex / UGC + Qidiruv"),
        title: munaText("\u041A\u0435\u0439\u0441 Open Card","Open Card loyihasi"),
        desc: munaText("\u0421\u0435\u0440\u0438\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0432\u0438\u0434\u0435\u043E-Reels \u043D\u0430 \u0440\u0443\u0441\u0441\u043A\u043E\u043C \u0438 \u0443\u0437\u0431\u0435\u043A\u0441\u043A\u043E\u043C \u044F\u0437\u044B\u043A\u0430\u0445 \u0438 \u043F\u043E\u0438\u0441\u043A\u043E\u0432\u044B\u0439 \u0442\u0440\u0430\u0444\u0438\u043A Google Ads \u043F\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u043C \u0441\u0435\u0440\u0432\u0438\u0441\u043E\u0432 \u0440\u0430\u0441\u0441\u0440\u043E\u0447\u043A\u0438.","O'zbek va rus tillarida qisqa Reels videolari hamda muddatli to'lov xizmatlari bo'yicha Google Ads qidiruv trafigi."),
        constraint: munaText("\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u043A\u043E\u043D\u043A\u0443\u0440\u0435\u043D\u0446\u0438\u044F \u0432 \u0441\u0435\u0433\u043C\u0435\u043D\u0442\u0435 \u0440\u0430\u0441\u0441\u0440\u043E\u0447\u043A\u0438 \u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E\u0441\u0442\u044C \u0434\u0432\u0443\u044F\u0437\u044B\u0447\u043D\u043E\u0439 \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u0438 \u0432 Reels \u0438 \u043F\u043E\u0438\u0441\u043A\u0435.","Muddatli to'lov segmentida yuqori raqobat va Reels hamda qidiruvda ikki tilli muloqot zarurati."),
        metrics: [["UZ + RU", munaText("\u0434\u0432\u0443\u044F\u0437\u044B\u0447\u043D\u044B\u0435 Reels","ikki tilli Reels")], ["Google Ads", munaText("\u043F\u043E\u0438\u0441\u043A\u043E\u0432\u044B\u0439 \u0441\u043F\u0440\u043E\u0441","qidiruv talabi")], ["BNPL", munaText("\u0441\u0435\u0433\u043C\u0435\u043D\u0442 \u0440\u0430\u0441\u0441\u0440\u043E\u0447\u043A\u0438","muddatli to'lov bozori")]],
        href: "/#contact",
        tags: ["UGC", "Reels", munaText("\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430","Kontekst reklama")]
      },
      {
        brand: "NL International",
        logo: "/assets/cases/logos/nl-international.webp",
        glyph: "NL",
        tag: munaText("\u0420\u0438\u0442\u0435\u0439\u043B / \u041B\u043E\u043A\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F","Riteyl / Lokalizatsiya"),
        title: munaText("\u041A\u0435\u0439\u0441 NL International","NL International loyihasi"),
        desc: munaText("\u041E\u0442 \u0430\u0443\u0434\u0438\u0442\u0430 \u043F\u0440\u0438\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u044F \u0434\u043E \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0433\u043E \u0432\u0435\u0434\u0435\u043D\u0438\u044F Instagram \u0438 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0435\u0442\u043A\u0438 \u0431\u0440\u0435\u043D\u0434\u0430 \u043D\u0430 \u0443\u0437\u0431\u0435\u043A\u0441\u043A\u043E\u043C \u044F\u0437\u044B\u043A\u0435 \u043D\u0430 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0435 \u0431\u043E\u043B\u0435\u0435 \u0434\u0432\u0443\u0445 \u043B\u0435\u0442.","Bozordagi holat auditidan boshlab 2 yildan ortiq davomida o'zbek tilida Instagram va brendning vizual tizimini muntazam yuritish."),
        constraint: munaText("\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0439 \u0443\u0437\u0431\u0435\u043A\u043E\u044F\u0437\u044B\u0447\u043D\u043E\u0439 \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u043D\u043E\u0439 \u0438 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0431\u0430\u0437\u044B \u043D\u0430 \u0441\u0442\u0430\u0440\u0442\u0435 \u0434\u043E\u043B\u0433\u043E\u0441\u0440\u043E\u0447\u043D\u043E\u0433\u043E \u0432\u0435\u0434\u0435\u043D\u0438\u044F.","Uzoq muddatli yuritish boshlanishida o'zbek tilidagi tizimli kontent va vizual bazaning yo'qligi."),
        metrics: [["UZ + RU", munaText("\u043B\u043E\u043A\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0430","kontent lokalizatsiyasi")], [munaText("2+ \u0433\u043E\u0434\u0430","2+ yil"), munaText("\u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u0431\u0440\u0435\u043D\u0434\u0430","brendni qo'llab-quvvatlash")], ["SMM", munaText("\u0440\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0435\u043D\u0442","muntazam kontent")]],
        href: "/#contact",
        tags: ["SMM", munaText("\u041B\u043E\u043A\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F","Lokalizatsiya"), munaText("\u0420\u0438\u0442\u0435\u0439\u043B","Chakana savdo")]
      },
      {
        brand: "Yandex Eats",
        logo: "/assets/cases/logos/yandex-eats.svg",
        glyph: "YE",
        tag: munaText("\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 / \u041F\u0440\u043E\u043C\u043E \u0421\u041D\u0413","Yetkazib berish / MDH promo"),
        title: munaText("\u041A\u0435\u0439\u0441 \u042F\u043D\u0434\u0435\u043A\u0441 \u0415\u0434\u0430","Yandex Eats loyihasi"),
        desc: munaText("\u042E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u043C\u043E-\u0430\u043A\u0446\u0438\u0438 \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435 \u0438 \u041A\u0430\u0437\u0430\u0445\u0441\u0442\u0430\u043D\u0435, \u0437\u0430\u043A\u0443\u043F\u043A\u0430 \u043F\u0440\u0438\u0437\u043E\u0432 \u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 8 \u043F\u0440\u044F\u043C\u044B\u0445 \u044D\u0444\u0438\u0440\u043E\u0432 \u0441 \u0440\u043E\u0437\u044B\u0433\u0440\u044B\u0448\u0430\u043C\u0438.","O'zbekiston va Qozog'istonda promo-aksiyani huquqiy hamrohlik qilish, sovg'alar xaridi va 8 ta yutuqli jonli efir o'tkazish."),
        constraint: munaText("\u042E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u043C\u043F\u043B\u0430\u0435\u043D\u0441 \u043F\u0440\u043E\u043C\u043E-\u0430\u043A\u0446\u0438\u0438 \u0441\u0440\u0430\u0437\u0443 \u0432 \u0434\u0432\u0443\u0445 \u0441\u0442\u0440\u0430\u043D\u0430\u0445 \u0421\u041D\u0413 \u0438 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0435 \u043F\u0440\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0440\u043E\u0437\u044B\u0433\u0440\u044B\u0448\u0435\u0439 \u0432 \u044D\u0444\u0438\u0440\u0435.","MDHning ikki davlatida promo-aksiyaning huquqiy muvofiqligi va jonli efirda o'yinlarni shaffof o'tkazish."),
        metrics: [["888 239", munaText("\u0437\u0430\u043A\u0430\u0437\u043E\u0432 \u0437\u0430 \u0430\u043A\u0446\u0438\u044E","aksiya buyurtmalari")], ["8", munaText("\u043F\u0440\u044F\u043C\u044B\u0445 \u044D\u0444\u0438\u0440\u043E\u0432","jonli efirlar")], ["79", munaText("\u043F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u0435\u0439","g'oliblar")]],
        href: "/#contact",
        tags: [munaText("\u041F\u0440\u043E\u043C\u043E","Promo"), munaText("\u041F\u0440\u044F\u043C\u044B\u0435 \u044D\u0444\u0438\u0440\u044B","Jonli efirlar"), munaText("\u042E\u0440\u0438\u0434\u0438\u043A\u0430 \u0421\u041D\u0413","MDH huquqiy rasmiylashtiruvi")]
      },
      {
        brand: "Yadea",
        logo: "/assets/cases/logos/yadea.svg",
        glyph: "YD",
        tag: munaText("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 / OOH","Elektrotransport / OOH"),
        title: munaText("\u041A\u0435\u0439\u0441 Yadea","Yadea loyihasi"),
        desc: munaText("\u041D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0430 \u0442\u0440\u0430\u0444\u0438\u043A\u043E\u0432\u044B\u0445 \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0430\u0445 \u0432 \u0421\u0430\u043C\u0430\u0440\u043A\u0430\u043D\u0434\u0435 \u0438 \u041A\u043E\u043A\u0430\u043D\u0434\u0435 \u043F\u043E\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435 \u043D\u043E\u0432\u044B\u0445 \u0448\u043E\u0443\u0440\u0443\u043C\u043E\u0432 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430.","Samarqand va Qo'qonda yangi elektrotransport shourumlari ochilishi oldidan serqatnov chorrahalarda tashqi reklama joylashtiruvi."),
        constraint: munaText("\u0420\u0435\u0433\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u0433\u0435\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u043C\u0438 \u0422\u0430\u0448\u043A\u0435\u043D\u0442\u0430 \u0438 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0430 \u043C\u043E\u043D\u0442\u0430\u0436\u0430 \u043A \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044E \u0448\u043E\u0443\u0440\u0443\u043C\u043E\u0432.","Toshkentdan tashqaridagi hududlar va montajni shourumlar ochilishiga qat'iy bog'lash."),
        metrics: [[munaText("2 \u0433\u043E\u0440\u043E\u0434\u0430","2 ta shahar"), munaText("\u0421\u0430\u043C\u0430\u0440\u043A\u0430\u043D\u0434 \u0438 \u041A\u043E\u043A\u0430\u043D\u0434","Samarqand va Qo'qon")], ["OOH", munaText("\u0442\u0440\u0430\u0444\u0438\u043A\u043E\u0432\u044B\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0438","serqatnov chorrahalar")], [munaText("\u0417\u0430\u043F\u0443\u0441\u043A","Ishga tushirish"), munaText("\u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0439","ochilishlarni qo'llab-quvvatlash")]],
        href: "/#contact",
        tags: [munaText("\u041D\u0430\u0440\u0443\u0436\u043A\u0430","Tashqi reklama"), munaText("\u0420\u0435\u0433\u0438\u043E\u043D\u044B","Hududlar"), munaText("\u0410\u0432\u0442\u043E \u0438 \u043C\u043E\u0442\u043E","Avto va moto")]
      },
      {
        brand: "UniSat (UNICEF)",
        logo: "/assets/cases/logos/unicef.png",
        glyph: "UN",
        tag: munaText("\u0412\u0438\u0434\u0435\u043E\u043F\u0440\u043E\u0434\u0430\u043A\u0448\u043D / STEM","Video ishlab chiqarish / STEM"),
        title: munaText("\u041A\u0435\u0439\u0441 UniSat (UNICEF)","UniSat (UNICEF) loyihasi"),
        desc: munaText("\u041F\u043E\u043B\u043D\u044B\u0439 \u0446\u0438\u043A\u043B \u0432\u0438\u0434\u0435\u043E\u043F\u0440\u043E\u0434\u0430\u043A\u0448\u043D\u0430 \u0434\u043B\u044F \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 STEM-\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B: \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0439, \u0441\u044A\u0451\u043C\u043A\u0430 \u043D\u0430 \u043A\u0438\u043D\u043E\u043A\u0430\u043C\u0435\u0440\u044B, \u0446\u0432\u0435\u0442\u043E\u043A\u043E\u0440\u0440\u0435\u043A\u0446\u0438\u044F \u0438 \u0437\u0432\u0443\u043A.","Ta'limiy STEM dasturi uchun to'liq video ishlab chiqarish: ssenariy, kinokameralarda tasvirga olish, rang sozlash va ovoz."),
        constraint: munaText("\u0421\u043E\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043E\u0432 \u043C\u0435\u0436\u0434\u0443\u043D\u0430\u0440\u043E\u0434\u043D\u043E\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B \u0438 \u043F\u043E\u043B\u043D\u044B\u0439 \u0446\u0438\u043A\u043B \u043A\u0438\u043D\u043E\u043F\u0440\u043E\u0434\u0430\u043A\u0448\u043D\u0430 \u0432 \u0435\u0434\u0438\u043D\u043E\u043C \u0441\u0440\u043E\u043A\u0435.","Xalqaro ta'lim dasturi standartlariga rioya qilish va yagona muddatda to'liq kino ishlab chiqarish sikli."),
        metrics: [[munaText("\u041F\u043E\u043B\u043D\u044B\u0439 \u0446\u0438\u043A\u043B","To'liq sikl"), munaText("\u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0439 \u0438 \u043C\u043E\u043D\u0442\u0430\u0436","ssenariy va montaj")], [munaText("\u041A\u0438\u043D\u043E\u0441\u044A\u0451\u043C\u043A\u0430","Kino tasvirga olish"), munaText("\u043F\u0440\u043E\u0434\u0430\u043A\u0448\u043D \u043F\u043E\u0434 \u043A\u043B\u044E\u0447","to'liq ishlab chiqarish")], ["UNICEF", munaText("\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 UniSat","UniSat dasturi")]],
        href: "/#contact",
        tags: [munaText("\u0412\u0438\u0434\u0435\u043E\u043F\u0440\u043E\u0434\u0430\u043A\u0448\u043D","Video ishlab chiqarish"), munaText("\u041E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435","Ta'lim"), munaText("\u041F\u043E\u0434 \u043A\u043B\u044E\u0447","To'liq bajarish")]
      },
      {
        brand: "J\u014Dja",
        logo: "/assets/cases/logos/joja.svg",
        glyph: "JJ",
        tag: munaText("HoReCa / BTL-\u0434\u0435\u0433\u0443\u0441\u0442\u0430\u0446\u0438\u044F","HoReCa / BTL-degustatsiya"),
        title: munaText("\u041A\u0435\u0439\u0441 J\u014Dja","Jōja loyihasi"),
        desc: munaText("\u0412\u044B\u0432\u043E\u0434 \u043D\u043E\u0432\u043E\u0433\u043E \u0431\u0440\u0435\u043D\u0434\u0430 \u043D\u0430 \u0441\u0435\u043C\u0435\u0439\u043D\u0443\u044E \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044E \u0422\u0430\u0448\u043A\u0435\u043D\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u0436\u0438\u0432\u0443\u044E \u0433\u043E\u0440\u044F\u0447\u0443\u044E \u0434\u0435\u0433\u0443\u0441\u0442\u0430\u0446\u0438\u044E \u0438 \u0444\u0438\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u0441\u0442\u0435\u043D\u0434 \u043D\u0430 \u0444\u0435\u0441\u0442\u0438\u0432\u0430\u043B\u0435 \u0435\u0434\u044B.","Toshkentdagi oilaviy auditoriya uchun taomlar festivalida maxsus stend va issiq degustatsiya orqali yangi brendni tanishtirish."),
        constraint: munaText("\u0412\u044B\u0432\u043E\u0434 \u043D\u0435\u0437\u043D\u0430\u043A\u043E\u043C\u043E\u0433\u043E HoReCa-\u0431\u0440\u0435\u043D\u0434\u0430 \u0432 \u043F\u043B\u043E\u0442\u043D\u043E\u0439 \u043A\u043E\u043D\u043A\u0443\u0440\u0435\u043D\u0442\u043D\u043E\u0439 \u0441\u0440\u0435\u0434\u0435 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0433\u043E \u0444\u0435\u0441\u0442\u0438\u0432\u0430\u043B\u044F \u0435\u0434\u044B.","Shahar taomlar festivalining raqobatli muhitida yangi HoReCa brendini auditoriyaga tanishtirish."),
        metrics: [["BTL", munaText("\u0441\u0442\u0435\u043D\u0434 \u043D\u0430 \u0444\u0435\u0441\u0442\u0438\u0432\u0430\u043B\u0435","festivaldagi stend")], [munaText("\u0414\u0435\u0433\u0443\u0441\u0442\u0430\u0446\u0438\u044F","Degustatsiya"), munaText("\u0433\u043E\u0440\u044F\u0447\u0430\u044F \u043F\u043E\u0434\u0430\u0447\u0430","issiq taqdimot")], [munaText("\u0422\u0430\u0448\u043A\u0435\u043D\u0442","Toshkent"), munaText("\u0441\u0435\u043C\u0435\u0439\u043D\u0430\u044F \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F","oilaviy auditoriya")]],
        href: "/#contact",
        tags: ["BTL", munaText("\u0418\u0432\u0435\u043D\u0442\u044B","Tadbirlar"), "HoReCa"]
      }
    ];
    return /* @__PURE__ */ React.createElement("section", { id: "case-list", style: { background: "var(--bg-2)", borderTop: "1.5px solid var(--ink)", borderBottom: "1.5px solid var(--ink)" } }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "sec-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sec-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pill" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" 01 \u2014 \u041A\u0435\u0439\u0441\u044B"," 01 · Loyihalar"))), /* @__PURE__ */ React.createElement("h2", { className: "display sec-title", style: { margin: 0 } }, munaText("\u0425\u0430\u0431 \u043A\u0435\u0439\u0441\u043E\u0432","Loyihalar bo'limi"))), /* @__PURE__ */ React.createElement("p", { style: { maxWidth: 460, color: "var(--ink-soft)", margin: 0 } }, munaText("\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0440\u0430\u0437\u0431\u043E\u0440\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0434\u043B\u044F Xiaomi, UnionPay \u0438 KoronaPay, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0435\u0449\u0451 12 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u0434\u043B\u044F \u0431\u0440\u0435\u043D\u0434\u043E\u0432 \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435 \u0438 \u0421\u041D\u0413.","Xiaomi, UnionPay va KoronaPay bo'yicha batafsil sharhlar, shuningdek O'zbekiston va MDHdagi brendlar uchun yana 12 ta tasdiqlangan loyiha mavjud."))), /* @__PURE__ */ React.createElement("div", { className: "grid-3", style: { gap: 28 } }, cases.map((item, idx) => /* @__PURE__ */ React.createElement("article", { key: idx, className: "card", style: { padding: 32, display: "flex", flexDirection: "column", gap: 18, minHeight: 440 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", gap: 16, alignItems: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#ffffff", border: "1.5px solid var(--ink)", borderRadius: 12, padding: "8px 14px", height: 48, minWidth: 88, maxWidth: 176 } }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: item.logo,
        alt: `${item.brand} logo`,
        loading: "eager",
        decoding: "sync",
        style: { height: 28, width: "auto", maxWidth: 144, objectFit: "contain", display: "block" }
      }
    )), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--muted)", textAlign: "right" } }, item.tag)), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 28, margin: 0 } }, item.title), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, color: "var(--ink-soft)", fontSize: 16, lineHeight: 1.6 } }, item.desc), /* @__PURE__ */ React.createElement("div", { style: { background: "var(--bg-2)", border: "1.5px solid var(--ink)", borderRadius: 12, padding: "10px 12px" } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: 10, color: "var(--muted)", marginBottom: 4 } }, munaText("\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C / \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0435 \u043D\u0430 \u0441\u0442\u0430\u0440\u0442\u0435","Boshlanishdagi qiyinchilik / cheklov")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, lineHeight: 1.45, color: "var(--ink)" } }, item.constraint)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, item.tags.map((tag) => /* @__PURE__ */ React.createElement("span", { key: tag, className: "tag" }, tag))), /* @__PURE__ */ React.createElement("div", { className: "cases-list-metrics", style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 0, borderTop: "1.5px solid var(--ink)", paddingTop: 18, marginTop: "auto" } }, item.metrics.map(([n, label], i) => /* @__PURE__ */ React.createElement("div", { key: i, style: { paddingRight: 10, paddingLeft: i > 0 ? 10 : 0, borderRight: i < 2 ? "1px dashed var(--ink)" : "none" } }, /* @__PURE__ */ React.createElement("div", { className: "num-big", style: { fontSize: 24, color: "var(--accent)", lineHeight: 1.1 } }, n), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { fontSize: 10, color: "var(--muted)", marginTop: 8 } }, label)))), /* @__PURE__ */ React.createElement(
      "a",
      {
        href: item.href,
        className: item.href === "/#contact" ? "btn ghost" : "btn lime",
        style: { justifyContent: "center" }
      },
      item.href === "/#contact" ? munaText("\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u043F\u043E\u0445\u043E\u0436\u0438\u0439 \u043A\u0435\u0439\u0441","Shunga o'xshash loyihani muhokama qilish") : munaText("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0435\u0439\u0441","Loyihani ochish"),
      /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")
    ))))));
  }
  function CasesCTA() {
    return /* @__PURE__ */ React.createElement("section", { id: "cases-cta", style: { paddingBottom: 60 } }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: "clamp(40px, 6vw, 72px)", background: "var(--ink)", color: "var(--bg)", textAlign: "center" } }, /* @__PURE__ */ React.createElement("h2", { className: "display", style: { fontSize: "clamp(36px, 5vw, 64px)", margin: "0 0 20px", color: "var(--bg)" } }, munaText("\u0425\u043E\u0442\u0438\u0442\u0435 \u0442\u0430\u043A\u043E\u0439 \u0436\u0435 \u0440\u0430\u0437\u0431\u043E\u0440 \u0434\u043B\u044F \u0432\u0430\u0448\u0435\u0433\u043E \u0431\u0440\u0435\u043D\u0434\u0430?","Brendingiz uchun ham shunday tahlil kerakmi?")), /* @__PURE__ */ React.createElement("p", { style: { margin: "0 auto 28px", maxWidth: 720, color: "rgba(255,255,255,.78)", fontSize: 18 } }, munaText("\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0437\u0430\u044F\u0432\u043A\u0443, \u0438 \u043C\u044B \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u043C \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0439 \u0432\u044B\u0445\u043E\u0434\u0430 \u043D\u0430 \u0440\u044B\u043D\u043E\u043A \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0430 \u0441 \u043F\u0440\u043E\u0433\u043D\u043E\u0437\u043E\u043C \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u043F\u0440\u0438\u0432\u043B\u0435\u0447\u0435\u043D\u0438\u044F, \u0446\u0435\u043D\u043D\u043E\u0441\u0442\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0438 \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0440\u0438\u0441\u043A\u043E\u0432.","Ariza qoldiring. O'zbekiston bozoriga chiqish rejasini mijozni jalb qilish xarajati, mijoz qiymati va obro'ga xavflar prognozi bilan tayyorlaymiz.")), /* @__PURE__ */ React.createElement("a", { href: "/#contact", className: "btn lime", style: { background: "var(--accent)", color: "var(--bg)" } }, munaText("\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442","Loyihani boshlash"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")))));
  }
  function Footer() {
    return /* @__PURE__ */ React.createElement(MunaFooter, null);
  }
  Object.assign(window, { CasesHero, CasesGrid, CasesCTA, Footer });
  const TWEAK_DEFAULTS = (
    /*EDITMODE-BEGIN*/
    {
      "palette": "blue",
      "heroLayout": "default",
      "borderStyle": "hard"
    }
  );
  const PALETTES = {
    blue: { accent: "#295AE9", accent2: "#000000", label: "Blue + Black" },
    electric: { accent: "#295AE9", accent2: "#295AE9", label: "Electric Blue" },
    classic: { accent: "#000000", accent2: "#295AE9", label: "Black + Blue" }
  };
  function App() {
    const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
    React.useEffect(() => {
      const p = PALETTES[t.palette] || PALETTES.blue;
      document.documentElement.style.setProperty("--accent", p.accent);
      document.documentElement.style.setProperty("--accent-2", p.accent2);
      if (t.borderStyle === "soft") {
        document.documentElement.style.setProperty("--shadow", "0 14px 32px -10px rgba(14,14,12,0.22)");
      } else {
        document.documentElement.style.setProperty("--shadow", "6px 6px 0 0 var(--ink)");
      }
    }, [t.palette, t.borderStyle]);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Nav, null), /* @__PURE__ */ React.createElement(CasesHero, null), /* @__PURE__ */ React.createElement(CasesGrid, null), /* @__PURE__ */ React.createElement(CasesCTA, null), /* @__PURE__ */ React.createElement(Footer, null), /* @__PURE__ */ React.createElement(TweaksPanel, { title: "Tweaks" }, /* @__PURE__ */ React.createElement(TweakSection, { label: munaText("\u041F\u0430\u043B\u0438\u0442\u0440\u0430","Ranglar") }), /* @__PURE__ */ React.createElement(
      TweakRadio,
      {
        label: munaText("\u0421\u0445\u0435\u043C\u0430","Rang sxemasi"),
        value: t.palette,
        options: [
          { value: "blue", label: "Blue" },
          { value: "electric", label: "Electric" },
          { value: "classic", label: "Black/Blue" }
        ],
        onChange: (v) => setTweak("palette", v)
      }
    ), /* @__PURE__ */ React.createElement(TweakSection, { label: munaText("\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0438","Kartochkalar") }), /* @__PURE__ */ React.createElement(
      TweakRadio,
      {
        label: munaText("\u0422\u0435\u043D\u0438","Soyalar"),
        value: t.borderStyle,
        options: [
          { value: "hard", label: munaText("\u0411\u0440\u0443\u0442\u0430\u043B\u044C\u043D\u044B\u0435","Aniq") },
          { value: "soft", label: munaText("\u041C\u044F\u0433\u043A\u0438\u0435","Yumshoq") }
        ],
        onChange: (v) => setTweak("borderStyle", v)
      }
    )));
  }
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(/* @__PURE__ */ React.createElement(App, null));
})();
