// @ts-nocheck
(() => {
  const MUNA_UZ = document.documentElement.lang === "uz";
  function munaText(ru, uz) {
    return MUNA_UZ ? uz : ru;
  }
  function munaCityTask() {
    const code = new URLSearchParams(window.location.search).get("soato");
    return Object.hasOwn(MUNA_CITY_NAMES, code) ? munaText("\u0413\u043E\u0440\u043E\u0434: ", "Shahar: ") + MUNA_CITY_NAMES[code][MUNA_UZ ? "uz" : "ru"] + " (SOATO " + code + ")" : "";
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
  const MUNA_CITY_NAMES = { "1726": { "uz": "Toshkent", "ru": munaText("\u0422\u0430\u0448\u043A\u0435\u043D\u0442","Toshkent") }, "1703401": { "uz": "Andijon", "ru": "\u0410\u043D\u0434\u0438\u0436\u0430\u043D" }, "1703408": { "uz": "Xonobod", "ru": "\u0425\u0430\u043D\u0430\u0431\u0430\u0434" }, "1706401": { "uz": "Buxoro", "ru": "\u0411\u0443\u0445\u0430\u0440\u0430" }, "1706403": { "uz": "Kogon", "ru": "\u041A\u0430\u0433\u0430\u043D" }, "1708401": { "uz": "Jizzax", "ru": "\u0414\u0436\u0438\u0437\u0430\u043A" }, "1710401": { "uz": "Qarshi", "ru": "\u041A\u0430\u0440\u0448\u0438" }, "1710405": { "uz": "Shahrisabz", "ru": "\u0428\u0430\u0445\u0440\u0438\u0441\u0430\u0431\u0437" }, "1712401": { "uz": "Navoiy", "ru": "\u041D\u0430\u0432\u043E\u0438" }, "1712408": { "uz": "Zarafshon", "ru": "\u0417\u0430\u0440\u0430\u0444\u0448\u0430\u043D" }, "1712412": { "uz": "G'ozg'on", "ru": "\u0413\u0430\u0437\u0433\u0430\u043D" }, "1714401": { "uz": "Namangan", "ru": "\u041D\u0430\u043C\u0430\u043D\u0433\u0430\u043D" }, "1718401": { "uz": "Samarqand", "ru": "\u0421\u0430\u043C\u0430\u0440\u043A\u0430\u043D\u0434" }, "1718406": { "uz": "Kattaqo'rg'on", "ru": "\u041A\u0430\u0442\u0442\u0430\u043A\u0443\u0440\u0433\u0430\u043D" }, "1722401": { "uz": "Termiz", "ru": "\u0422\u0435\u0440\u043C\u0435\u0437" }, "1724401": { "uz": "Guliston", "ru": "\u0413\u0443\u043B\u0438\u0441\u0442\u0430\u043D" }, "1724410": { "uz": "Shirin", "ru": "\u0428\u0438\u0440\u0438\u043D" }, "1724413": { "uz": "Yangiyer", "ru": "\u042F\u043D\u0433\u0438\u0435\u0440" }, "1727401": { "uz": "Nurafshon", "ru": "\u041D\u0443\u0440\u0430\u0444\u0448\u043E\u043D" }, "1727404": { "uz": "Olmaliq", "ru": "\u0410\u043B\u043C\u0430\u043B\u044B\u043A" }, "1727407": { "uz": "Angren", "ru": "\u0410\u043D\u0433\u0440\u0435\u043D" }, "1727413": { "uz": "Bekobod", "ru": "\u0411\u0435\u043A\u0430\u0431\u0430\u0434" }, "1727415": { "uz": "Ohangaron", "ru": "\u0410\u0445\u0430\u043D\u0433\u0430\u0440\u0430\u043D" }, "1727419": { "uz": "Chirchiq", "ru": "\u0427\u0438\u0440\u0447\u0438\u043A" }, "1727424": { "uz": "Yangiyo'l", "ru": "\u042F\u043D\u0433\u0438\u044E\u043B\u044C" }, "1730401": { "uz": "Farg'ona", "ru": "\u0424\u0435\u0440\u0433\u0430\u043D\u0430" }, "1730405": { "uz": "Qo'qon", "ru": "\u041A\u043E\u043A\u0430\u043D\u0434" }, "1730408": { "uz": "Quvasoy", "ru": "\u041A\u0443\u0432\u0430\u0441\u0430\u0439" }, "1730412": { "uz": "Marg'ilon", "ru": "\u041C\u0430\u0440\u0433\u0438\u043B\u0430\u043D" }, "1733401": { "uz": "Urganch", "ru": "\u0423\u0440\u0433\u0435\u043D\u0447" }, "1733406": { "uz": "Xiva", "ru": "\u0425\u0438\u0432\u0430" }, "1735401": { "uz": "Nukus", "ru": "\u041D\u0443\u043A\u0443\u0441" }, "1703211501": { "uz": "Jalaquduq", "ru": "\u0416\u0430\u043B\u0430\u043A\u0443\u0434\u0443\u043A" }, "1703214501": { "uz": "Paytug", "ru": "\u041F\u0430\u0439\u0442\u0443\u0433" }, "1703220501": { "uz": "Qo'rg'ontepa", "ru": "\u041A\u0443\u0440\u0433\u0430\u043D\u0442\u0435\u043F\u0430" }, "1703220505": { "uz": "Qorasuv", "ru": "\u041A\u0430\u0440\u0430\u0441\u0443" }, "1703224501": { "uz": "Asaka", "ru": "\u0410\u0441\u0430\u043A\u0430" }, "1703227501": { "uz": "Marxamat", "ru": "\u041C\u0430\u0440\u0445\u0430\u043C\u0430\u0442" }, "1703230501": { "uz": "Shaxrixon", "ru": "\u0428\u0430\u0445\u0440\u0438\u0445\u0430\u043D" }, "1703232501": { "uz": "Paxtaobod", "ru": "\u041F\u0430\u0445\u0442\u0430\u0430\u0431\u0430\u0434" }, "1703236501": { "uz": "Xo'jaobod", "ru": "\u0425\u043E\u0434\u0436\u0430\u0430\u0431\u0430\u0434" }, "1706204501": { "uz": "Olot", "ru": "\u0410\u043B\u0430\u0442" }, "1706207501": { "uz": "Gala Osiyo", "ru": "\u0413\u0430\u043B\u043B\u0430\u0430\u0441\u0438\u044F" }, "1706212501": { "uz": "Vobkent", "ru": "\u0412\u0430\u0431\u043A\u0435\u043D\u0442" }, "1706215501": { "uz": "G'ijduvon", "ru": "\u0413\u0438\u0436\u0434\u0443\u0432\u0430\u043D" }, "1706230501": { "uz": "Qorako'l", "ru": "\u041A\u0430\u0440\u0430\u043A\u0443\u043B\u044C" }, "1706232501": { "uz": "Qorovulbozor", "ru": "\u041A\u0430\u0440\u0430\u0443\u043B\u0431\u0430\u0437\u0430\u0440" }, "1706242501": { "uz": "Romitan", "ru": "\u0420\u043E\u043C\u0438\u0442\u0430\u043D" }, "1706242505": { "uz": "Gazli", "ru": "\u0413\u0430\u0437\u043B\u0438" }, "1706258501": { "uz": "Shofirkon", "ru": "\u0428\u0430\u0444\u0438\u0440\u043A\u0430\u043D" }, "1708209501": { "uz": "G'allaorol", "ru": "\u0413\u0430\u043B\u043B\u044F\u0430\u0440\u0430\u043B" }, "1708215501": { "uz": "Do'stlik", "ru": "\u0414\u0443\u0441\u0442\u043B\u0438\u043A" }, "1708218503": { "uz": "Dashtobod", "ru": "\u0414\u0430\u0448\u0442\u043E\u0431\u043E\u0434" }, "1708223501": { "uz": "Gagarin", "ru": "\u0413\u0430\u0433\u0430\u0440\u0438\u043D" }, "1708228501": { "uz": "Paxtakor", "ru": "\u041F\u0430\u0445\u0442\u0430\u043A\u043E\u0440" }, "1710207501": { "uz": "G'uzor", "ru": "\u0413\u0443\u0437\u0430\u0440" }, "1710220501": { "uz": "Qamashi", "ru": "\u041A\u0430\u043C\u0430\u0448\u0438" }, "1710224501": { "uz": "Beshkent", "ru": "\u0411\u0435\u0448\u043A\u0435\u043D\u0442" }, "1710229501": { "uz": "Koson", "ru": "\u041A\u0430\u0441\u0430\u043D" }, "1710232501": { "uz": "Kitob", "ru": "\u041A\u0438\u0442\u0430\u0431" }, "1710234501": { "uz": "Muborak", "ru": "\u041C\u0443\u0431\u0430\u0440\u0435\u043A" }, "1710235501": { "uz": "Yangi Nishon", "ru": "\u042F\u043D\u0433\u0438-\u041D\u0438\u0448\u0430\u043D" }, "1710235505": { "uz": "Talimarjon", "ru": "\u0422\u0430\u043B\u0438\u043C\u0430\u0440\u0434\u0436\u0430\u043D" }, "1710242501": { "uz": "Chiroqchi", "ru": "\u0427\u0438\u0440\u0430\u043A\u0447\u0438" }, "1710250501": { "uz": "Yakkabog'", "ru": "\u042F\u043A\u043A\u0430\u0431\u0430\u0433" }, "1712216501": { "uz": "Qiziltepa", "ru": "\u041A\u044B\u0437\u044B\u043B\u0442\u0435\u043F\u0430" }, "1712238501": { "uz": "Nurota", "ru": "\u041D\u0443\u0440\u0430\u0442\u0430" }, "1712248501": { "uz": "Uchquduq", "ru": "\u0423\u0447\u043A\u0443\u0434\u0443\u043A" }, "1712251501": { "uz": "Yangirabod", "ru": "\u042F\u043D\u0433\u0438\u0440\u0430\u0431\u043E\u0434" }, "1714207501": { "uz": "Kosonsoy", "ru": "\u041A\u0430\u0441\u0430\u043D\u0441\u0430\u0439" }, "1714216501": { "uz": "Xaqqulobod", "ru": "\u0425\u0430\u043A\u043A\u0443\u043B\u0430\u0431\u0430\u0434" }, "1714219501": { "uz": "Pop", "ru": "\u041F\u0430\u043F" }, "1714224501": { "uz": "To'raqo'rg'on", "ru": "\u0422\u0443\u0440\u0430\u043A\u0443\u0440\u0433\u0430\u043D" }, "1714234501": { "uz": "Uchqo'rg'on", "ru": "\u0423\u0447\u043A\u0443\u0440\u0433\u0430\u043D" }, "1714236501": { "uz": "Chortoq", "ru": "\u0427\u0430\u0440\u0442\u0430\u043A" }, "1714237501": { "uz": "Chust", "ru": "\u0427\u0443\u0441\u0442" }, "1718206501": { "uz": "Bulung'ur", "ru": "\u0411\u0443\u043B\u0443\u043D\u0433\u0443\u0440" }, "1718209501": { "uz": "Jomboy", "ru": "\u0414\u0436\u0430\u043C\u0431\u0430\u0439" }, "1718212501": { "uz": "Ishtixon", "ru": "\u0418\u0448\u0442\u044B\u0445\u0430\u043D" }, "1718218501": { "uz": "Oqtosh", "ru": "\u0410\u043A\u0442\u0430\u0448" }, "1718224501": { "uz": "Payariq", "ru": "\u041F\u0430\u0439\u0430\u0440\u044B\u043A" }, "1718224502": { "uz": "Chelak", "ru": "\u0427\u0435\u043B\u0435\u043A" }, "1718227501": { "uz": "Juma", "ru": "\u0414\u0436\u0443\u043C\u0430" }, "1718235501": { "uz": "Nurobod", "ru": "\u041D\u0443\u0440\u0430\u0431\u0430\u0434" }, "1718236501": { "uz": "Urgut", "ru": "\u0423\u0440\u0433\u0443\u0442" }, "1722204501": { "uz": "Boysun", "ru": "\u0411\u0430\u0439\u0441\u0443\u043D" }, "1722210501": { "uz": "Denov", "ru": "\u0414\u0435\u043D\u0430\u0443" }, "1722212501": { "uz": "Jarqo'rg'on", "ru": "\u0414\u0436\u0430\u0440\u043A\u0443\u0440\u0433\u0430\u043D" }, "1722214501": { "uz": "Qumqo'rg'on", "ru": "\u041A\u0443\u043C\u043A\u0443\u0440\u0433\u0430\u043D" }, "1722217505": { "uz": "Sharg'un", "ru": "\u0428\u0430\u0440\u0433\u0443\u043D\u044C" }, "1722223501": { "uz": "Sherobod", "ru": "\u0428\u0435\u0440\u0430\u0431\u0430\u0434" }, "1722226501": { "uz": "Sho'rchi", "ru": "\u0428\u0443\u0440\u0447\u0438" }, "1724231501": { "uz": "Sirdaryo", "ru": "\u0421\u044B\u0440\u0434\u0430\u0440\u044C\u044F" }, "1724231503": { "uz": "Baxt", "ru": "\u0411\u0430\u0445\u0442" }, "1727206501": { "uz": "Oqqo'rg'on", "ru": "\u0410\u043A\u043A\u0443\u0440\u0433\u0430\u043D" }, "1727224501": { "uz": "G'azalkent", "ru": "\u0413\u0430\u0437\u0430\u043B\u043A\u0435\u043D\u0442" }, "1727228501": { "uz": "Bo'ka", "ru": "\u0411\u0443\u043A\u0430" }, "1727233501": { "uz": "Do'stobod", "ru": "\u0414\u0443\u0441\u0442\u043E\u0431\u043E\u0434" }, "1727249501": { "uz": "Parkent", "ru": "\u041F\u0430\u0440\u043A\u0435\u043D\u0442" }, "1727250501": { "uz": "Pskent", "ru": "\u041F\u0441\u043A\u0435\u043D\u0442" }, "1727256501": { "uz": "Chinoz", "ru": "\u0427\u0438\u043D\u0430\u0437" }, "1727265501": { "uz": "Keles", "ru": "\u041A\u0435\u043B\u0435\u0441" }, "1727407505": { "uz": "Yangiobod", "ru": "\u042F\u043D\u0433\u0438\u0430\u0431\u0430\u0434" }, "1730203508": { "uz": "Tinchlik", "ru": "\u0422\u0438\u043D\u0447\u043B\u0438\u043A" }, "1730215501": { "uz": "Beshariq", "ru": "\u0411\u0435\u0448\u0430\u0440\u044B\u043A" }, "1730218501": { "uz": "Quva", "ru": "\u041A\u0443\u0432\u0430" }, "1730224501": { "uz": "Rishton", "ru": "\u0420\u0438\u0448\u0442\u0430\u043D" }, "1730230501": { "uz": "Yaypan", "ru": "\u042F\u0439\u043F\u0430\u043D" }, "1733221501": { "uz": "Pitnak", "ru": "\u041F\u0438\u0442\u043D\u0430\u043A" }, "1735204501": { "uz": "Mang'it", "ru": "\u041C\u0430\u043D\u0433\u0438\u0442" }, "1735207501": { "uz": "Beruniy", "ru": "\u0411\u0435\u0440\u0443\u043D\u0438" }, "1735212505": { "uz": "Xalqobod", "ru": "\u0425\u0430\u043B\u043A\u0430\u0431\u0430\u0434" }, "1735215501": { "uz": "Qo'ng'irot", "ru": "\u041A\u0443\u043D\u0433\u0440\u0430\u0434" }, "1735222501": { "uz": "Mo'ynoq", "ru": "\u041C\u0443\u0439\u043D\u0430\u043A" }, "1735228501": { "uz": "Taxiatosh", "ru": "\u0422\u0430\u0445\u0438\u0430\u0442\u0430\u0448" }, "1735233501": { "uz": "To'rtko'l", "ru": "\u0422\u0443\u0440\u0442\u043A\u0443\u043B\u044C" }, "1735236501": { "uz": "Xo'jayli", "ru": "\u0425\u043E\u0434\u0436\u0435\u0439\u043B\u0438" }, "1735240501": { "uz": "Chimboy", "ru": "\u0427\u0438\u043C\u0431\u0430\u0439" }, "1735243501": { "uz": "Shumanay", "ru": "\u0428\u0443\u043C\u0430\u043D\u0430\u0439" }, "1735250501": { "uz": "Bo'ston", "ru": "\u0411\u0443\u0441\u0442\u0430\u043D" } };
  const { useState: navUseState, useEffect: navUseEffect } = React;
  function MunaLeadContactNotice() {
    const [available, setAvailable] = navUseState(null);
    navUseEffect(() => {
      let active = true;
      fetch("/api/contact", { method: "GET", cache: "no-store" }).then((response) => response.ok ? response.json() : {}).then((result) => {
        if (active) setAvailable(result.available === true);
      }).catch(() => {
        if (active) setAvailable(false);
      });
      return () => {
        active = false;
      };
    }, []);
    return /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, lineHeight: 1.5, margin: 0 } }, /* @__PURE__ */ React.createElement("p", { role: "status", style: { margin: "0 0 8px" } }, available === null ? munaText("\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C \u0444\u043E\u0440\u043C\u044B. ", "Shakl tayyorligini tekshiryapmiz. ") : available ? munaText("\u0424\u043E\u0440\u043C\u0430 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0430 \u0434\u043B\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u0432 Telegram \u0438 \u043D\u0430 email. ", "Shakl Telegram va emailga yuborish uchun sozlangan. ") : munaText("\u0424\u043E\u0440\u043C\u0430 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043D\u0430\u043C: ", "Shakl hozir ishlamayapti. Bizga yozing: "), /* @__PURE__ */ React.createElement("a", { href: "mailto:info@munamedia.me" }, "info@munamedia.me"), " \xB7 ", /* @__PURE__ */ React.createElement("a", { href: "https://t.me/munamedia" }, "Telegram"), "."), /* @__PURE__ */ React.createElement("p", { style: { fontSize: 13, margin: 0 } }, munaText(
      "\u041F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u044E\u0442\u0441\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0435 Muna Media \u0432 Telegram \u0438 \u043D\u0430 email. \u041D\u0435 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0439\u0442\u0435 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u0438 \u043F\u043B\u0430\u0442\u0451\u0436\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435. \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u043F\u0440\u0438\u0451\u043C \u043E\u0431\u043E\u0438\u043C\u0438 \u0441\u0435\u0440\u0432\u0438\u0441\u0430\u043C\u0438, \u0430 \u043D\u0435 \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F.",
      "Yuborilganda ma'lumotlar Muna Media jamoasiga Telegram va email orqali uzatiladi. Maxfiy hujjat va to'lov ma'lumotlarini yozmang. Tasdiq \u2014 ikkala xizmat qabul qilganini bildiradi, xabar o'qilganini emas."
    )));
  }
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
  const MUNA_TURNSTILE_SITEKEY = "0x4AAAAAAGCwGHnBTCLE0xHr";
  const munaFormLoadedAt = Date.now();
  const munaTurnstileWidgets = /* @__PURE__ */ new WeakMap();
  function isProdTurnstileHost() {
    var _a;
    const host = typeof window !== "undefined" ? ((_a = window.location) == null ? void 0 : _a.hostname) || "" : "";
    return host === "munamedia.uz" || host === "www.munamedia.uz";
  }
  function mountMunaTurnstileOnDemand() {
    if (typeof document === "undefined" || !isProdTurnstileHost()) return;
    const renderWidgets = () => {
      if (!window.turnstile) return;
      document.querySelectorAll("form").forEach((formEl) => {
        if (munaTurnstileWidgets.has(formEl)) return;
        const submitBtn = formEl.querySelector('button[type="submit"]');
        if (!submitBtn) return;
        const slot = document.createElement("div");
        slot.className = "muna-turnstile-slot";
        slot.style.margin = "8px 0 4px";
        submitBtn.parentNode.insertBefore(slot, submitBtn);
        try {
          const id = window.turnstile.render(slot, {
            sitekey: MUNA_TURNSTILE_SITEKEY,
            action: "contact",
            theme: "light"
          });
          munaTurnstileWidgets.set(formEl, { id, slot });
        } catch (e) {
        }
      });
    };
    if (!document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.defer = true;
      s.addEventListener("load", renderWidgets);
      document.head.appendChild(s);
    }
    renderWidgets();
    const timer = window.setInterval(() => {
      if (window.turnstile) {
        renderWidgets();
        window.clearInterval(timer);
      }
    }, 300);
    window.setTimeout(() => window.clearInterval(timer), 15e3);
  }
  const pendingLeadSubmissions = /* @__PURE__ */ new Map();
  async function submitLeadForm(form, page) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    const city = munaCityTask();
    const focusRaw = Array.isArray(form.focus) ? form.focus.join(", ") : typeof form.focus === "string" ? form.focus : "";
    const focus = focusRaw.trim();
    const focusLine = focus ? `${munaText("\u041F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442", "Ustuvor savol")}: ${focus}` : "";
    const task = form.task || form.budget || "";
    const combinedTask = [city && !task.startsWith(city) ? city : "", focusLine, task].filter(Boolean).join("\n");
    const payload = {
      name: form.name || "",
      company: form.company || "",
      phone: form.phone || "",
      email: form.email || "",
      task: combinedTask.length > 4e3 ? combinedTask.slice(0, 4e3) : combinedTask,
      page: page || (typeof window !== "undefined" ? window.location.pathname : "")
    };
    const body = JSON.stringify(payload);
    let nonce = pendingLeadSubmissions.get(body);
    if (!nonce) {
      if (pendingLeadSubmissions.size >= 32) throw new Error(munaText("\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043D\u0435\u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0445 \u043E\u0442\u043F\u0440\u0430\u0432\u043E\u043A. \u0421\u0432\u044F\u0436\u0438\u0442\u0435\u0441\u044C \u0441 \u043D\u0430\u043C\u0438 \u043F\u043E email.", "Tugallanmagan arizalar ko'p. Email orqali bog'laning."));
      nonce = crypto.randomUUID();
      pendingLeadSubmissions.set(body, nonce);
    }
    const headers = { "Content-Type": "application/json", "Idempotency-Key": nonce };
    let activeWidgetId = null;
    if (typeof document !== "undefined" && isProdTurnstileHost()) {
      headers["X-Form-Dwell-Ms"] = String(Math.max(0, Date.now() - munaFormLoadedAt));
      const formEl = (_a = document.querySelector("form .muna-turnstile-slot")) == null ? void 0 : _a.closest("form");
      const entry = formEl ? munaTurnstileWidgets.get(formEl) : null;
      if (entry) {
        activeWidgetId = entry.id;
        const token = ((_c = (_b = window.turnstile) == null ? void 0 : _b.getResponse) == null ? void 0 : _c.call(_b, entry.id)) || ((_d = document.querySelector('[name="cf-turnstile-response"]')) == null ? void 0 : _d.value) || "";
        if (!token) {
          throw new Error(munaText("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043E\u0442 \u0441\u043F\u0430\u043C\u0430 (Cloudflare Turnstile) \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443.", "Robot emasligingizni tasdiqlang (Cloudflare Turnstile) va qayta yuboring."));
        }
        headers["X-Turnstile-Token"] = token;
      }
    }
    let response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers,
        body
      });
    } catch (e) {
      if (activeWidgetId !== null && typeof window !== "undefined") try {
        (_f = (_e = window.turnstile) == null ? void 0 : _e.reset) == null ? void 0 : _f.call(_e, activeWidgetId);
      } catch (e2) {
      }
      throw new Error(munaText("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0431\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u0435\u0439 \u0438\u043B\u0438 \u0441\u0432\u044F\u0436\u0438\u0442\u0435\u0441\u044C \u0441 \u043D\u0430\u043C\u0438.", "Tasdiq olinmadi. Maydonlarni o'zgartirmay qayta urining yoki biz bilan bog'laning."));
    }
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.ok !== true || result.stored !== true || ((_g = result.delivered) == null ? void 0 : _g.telegram) !== true || ((_h = result.delivered) == null ? void 0 : _h.email) !== true || typeof result.receipt !== "string" || !/^lead\.[0-9a-f-]{36}$/.test(result.receipt)) {
      if (result.code === "CHALLENGE_REQUIRED" || result.code === "BOT_VERIFICATION_FAILED") {
        mountMunaTurnstileOnDemand();
        if (activeWidgetId !== null && typeof window !== "undefined") try {
          (_j = (_i = window.turnstile) == null ? void 0 : _i.reset) == null ? void 0 : _j.call(_i, activeWidgetId);
        } catch (e) {
        }
      }
      const messages = {
        CHALLENGE_REQUIRED: munaText("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435, \u0447\u0442\u043E \u0432\u044B \u043D\u0435 \u0440\u043E\u0431\u043E\u0442 (\u043D\u0438\u0436\u0435 \u043F\u043E\u044F\u0432\u0438\u043B\u0430\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430), \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443 \u0435\u0449\u0451 \u0440\u0430\u0437.", "Robot emasligingizni tasdiqlang (pastda tekshiruv paydo bo'ldi) va qayta yuboring."),
        SPAM_REJECTED: munaText("\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 (\u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0435 \u0438 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0430\u0434\u0440\u0435\u0441\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u044F\u044E\u0442\u0441\u044F).", "Haqiqiy aloqa ma'lumotlarini kiriting (test va vaqtinchalik manzillar qabul qilinmaydi)."),
        BOT_VERIFICATION_FAILED: munaText("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0442 \u0441\u043F\u0430\u043C\u0430 \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0437\u0430\u044F\u0432\u043A\u0443 \u0441\u043D\u043E\u0432\u0430.", "Spamdan himoya tekshiruvi muvaffaqiyatsiz. Qayta tasdiqlab yuboring."),
        DELIVERY_UNKNOWN: munaText("\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430 \u043D\u0435 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E. \u041D\u0435 \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u0439\u0442\u0435 \u043D\u043E\u0432\u0443\u044E \u0437\u0430\u044F\u0432\u043A\u0443; \u0441\u0432\u044F\u0436\u0438\u0442\u0435\u0441\u044C \u0441 \u043D\u0430\u043C\u0438 \u043F\u043E email \u0438\u043B\u0438 \u0432 Telegram.", "Yuborish to'liq tasdiqlanmadi. Yangi ariza yubormang; email yoki Telegram orqali bog'laning."),
        DELIVERY_PARTIAL: munaText("\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u043D\u0435 \u0432 \u043E\u0431\u0430 \u043A\u0430\u043D\u0430\u043B\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0431\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u0435\u0439 \u2014 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0434\u0443\u0431\u043B\u0438\u043A\u0430\u0442.", "Ariza ikkala kanalga ham yuborilmadi. Maydonlarni o'zgartirmay qayta urining \u2014 tasdiqlangan kanalga qayta yuborilmaydi."),
        UNAVAILABLE: munaText("\u0424\u043E\u0440\u043C\u0430 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043D\u0430\u043C \u043F\u043E email \u0438\u043B\u0438 \u0432 Telegram.", "Shakl hozir ishlamayapti. Email yoki Telegram orqali yozing."),
        IDEMPOTENCY_CONFLICT: munaText("\u041A\u043B\u044E\u0447 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u0443\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D. \u0421\u0432\u044F\u0436\u0438\u0442\u0435\u0441\u044C \u0441 \u043D\u0430\u043C\u0438 \u043F\u043E email.", "Yuborish kaliti ishlatilgan. Email orqali bog'laning.")
      };
      throw new Error(messages[result.code] || munaText("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443 \u0432 \u043E\u0431\u0430 \u043A\u0430\u043D\u0430\u043B\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u043E\u043B\u044F \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0431\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u0438\u043B\u0438 \u0441\u0432\u044F\u0436\u0438\u0442\u0435\u0441\u044C \u0441 \u043D\u0430\u043C\u0438.", "Ikkala kanalga yuborish tasdiqlanmadi. Maydonlarni tekshiring, o'zgartirmay qayta urining yoki biz bilan bog'laning."));
    }
    pendingLeadSubmissions.delete(body);
    return result;
  }
  const { useState, useEffect, useRef } = React;
  function Hero({ variant }) {
    return /* @__PURE__ */ React.createElement("section", { id: "hero", style: { paddingTop: 80, paddingBottom: 60, position: "relative", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { className: "blob-shape", style: {
      width: 380,
      height: 380,
      background: "var(--accent)",
      top: -80,
      right: -120,
      opacity: 0.15,
      filter: "blur(80px)"
    } }), /* @__PURE__ */ React.createElement("div", { className: "blob-shape", style: {
      width: 280,
      height: 280,
      background: "var(--accent-2)",
      bottom: -60,
      left: -80,
      opacity: 0.1,
      filter: "blur(90px)"
    } }), /* @__PURE__ */ React.createElement("div", { className: "container", style: { position: "relative", zIndex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14, marginBottom: 28, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", { className: "pill solid" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" \u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0434\u043B\u044F \u0431\u0440\u0435\u043D\u0434\u043E\u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0430"," O'zbekistondagi brendlar uchun reklama"))), /* @__PURE__ */ React.createElement("h1", { className: "display", style: { fontSize: "clamp(44px, 7vw, 96px)", margin: "0 0 28px", maxWidth: 1200, lineHeight: 1.05 } }, munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u043D\u043E\u0435 \u0430\u0433\u0435\u043D\u0442\u0441\u0442\u0432\u043E \u0432 \u0422\u0430\u0448\u043A\u0435\u043D\u0442\u0435 \u0434\u043B\u044F ","O'zbekiston brendlari uchun "), /* @__PURE__ */ React.createElement("span", { className: "serif", style: { fontStyle: "italic", fontFamily: "Instrument Serif" } }, munaText("\u0431\u0440\u0435\u043D\u0434\u043E\u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0430.","Toshkentdagi reklama agentligi."))), /* @__PURE__ */ React.createElement("div", { className: "hero-main-row", style: { display: "flex", alignItems: "flex-start", gap: 40, flexWrap: "wrap", marginBottom: 44 } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth: 720, display: "grid", gap: 12 } }, /* @__PURE__ */ React.createElement("p", { style: { fontSize: 20, lineHeight: 1.5, margin: 0, color: "var(--ink-soft)" } }, munaText("Muna Media \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0431\u0440\u0435\u043D\u0434\u0430\u043C \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0430 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u0440\u0435\u043A\u043B\u0430\u043C\u0443: \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F, digital, SMM, Telegram, \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433 \u0438 \u043C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u044F.","Muna Media O'zbekistondagi brendlar uchun tashqi reklama, internet reklamasi, SMM, Telegram, blogerlar va tadbirlarni rejalashtiradi va boshqaradi.")), /* @__PURE__ */ React.createElement("p", { style: { fontSize: 17, lineHeight: 1.5, margin: 0, color: "var(--ink-soft)", fontWeight: 500 } }, munaText("\u0410\u0433\u0435\u043D\u0442\u0441\u043A\u0430\u044F \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044F 15% Open-Book (\u041E\u041E\u041E \xABMAERO\xBB, \u0431\u0435\u0437 \u041D\u0414\u0421): OOH \u043E\u0442 1 430 000 \u0441\u0443\u043C/\u043C\u0435\u0441, LED \u043E\u0442 6 800 000 \u0441\u0443\u043C/\u043C\u0435\u0441, SMM \u043E\u0442 33 587 000 \u0441\u0443\u043C/\u043C\u0435\u0441, \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043E\u0442 $3 000/\u043C\u0435\u0441; \u0440\u0430\u0441\u0447\u0451\u0442 \u0441\u043C\u0435\u0442\u044B \u0437\u0430 48 \u0447\u0430\u0441\u043E\u0432, \u0437\u0430\u043F\u0443\u0441\u043A \u0437\u0430 5\u201310 \u0440\u0430\u0431\u043E\u0447\u0438\u0445 \u0434\u043D\u0435\u0439.","Agentlik komissiyasi 15% Open-Book («MAERO» MChJ, QQSsiz): tashqi reklama oyiga 1 430 000 so'mdan, LED ekranlar oyiga 6 800 000 so'mdan, SMM oyiga 33 587 000 so'mdan, kontekst oyiga $3 000 dan; smeta 48 soatda, ishga tushirish 5-10 ish kunida."))), /* @__PURE__ */ React.createElement("div", { className: "hero-actions", style: { display: "flex", gap: 14, flexWrap: "wrap", marginTop: 6 } }, /* @__PURE__ */ React.createElement("a", { href: "#cases", className: "btn ghost" }, munaText("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0435\u0439\u0441\u044B","Loyihalarni ko'rish"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")), /* @__PURE__ */ React.createElement("a", { href: "#contact", className: "btn lime" }, munaText("\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442","Loyihani boshlash"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")))), /* @__PURE__ */ React.createElement("div", { style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: 0,
      border: "1.5px solid var(--ink)",
      borderRadius: 24,
      overflow: "hidden",
      background: "var(--cream-card)"
    }, className: "hero-strip" }, [
      ["180+", munaText("\u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u0440\u0435\u0430\u043B\u0438\u0437\u043E\u0432\u0430\u043D\u043E \u0441 2019","2019-yildan bajarilgan loyihalar, arxiv ma'lumoti")],
      ["70+", munaText("\u0442\u043E\u043F-\u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u043E\u0432 \u0432 \u0441\u0435\u0442\u0438","blogerlar tarmog'i, arxiv ma'lumoti")],
      [munaText("\u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D","O'zbekiston"), munaText("\u0444\u043E\u043A\u0443\u0441\u043D\u044B\u0439 \u0440\u044B\u043D\u043E\u043A \u043F\u0440\u0438\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u044F","asosiy xizmat bozori")],
      ["24/7", munaText("\u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u0438 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0434\u043B\u044F \u043A\u0440\u0443\u043F\u043D\u044B\u0445 \u043A\u043E\u043C\u0430\u043D\u0434","aloqa va qo'llab-quvvatlash tartibi kelishiladi")]
    ].map(([n, t], i) => /* @__PURE__ */ React.createElement("div", { key: i, style: {
      padding: "24px 28px",
      borderRight: "1.5px solid var(--ink)",
      borderBottom: "1.5px solid var(--ink)",
      display: "flex",
      flexDirection: "column",
      gap: 4
    }, className: "hero-strip-item" }, /* @__PURE__ */ React.createElement("div", { className: "num-big", style: { fontSize: 48 } }, n), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)" } }, t))))), /* @__PURE__ */ React.createElement("div", { style: {
      position: "absolute",
      top: 100,
      right: 56,
      width: 140,
      height: 140,
      zIndex: 2,
      display: variant === "minimal" ? "none" : "block"
    }, className: "hero-badge" }, /* @__PURE__ */ React.createElement("div", { className: "spin", style: { width: "100%", height: "100%" } }, /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 140 140", width: "140", height: "140" }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("path", { id: "circ", d: "M 70, 70 m -55, 0 a 55,55 0 1,1 110,0 a 55,55 0 1,1 -110,0" })), /* @__PURE__ */ React.createElement("text", { fontFamily: "JetBrains Mono", fontSize: "11", letterSpacing: "3", fill: "var(--ink)", fontWeight: "600" }, /* @__PURE__ */ React.createElement("textPath", { href: "#circ" }, munaText("\u041C\u0423\u041D\u0410 \u041C\u0415\u0414\u0418\u0410 \xB7 \u041F\u0420\u041E\u0417\u0420\u0410\u0427\u041D\u041E\u0421\u0422\u042C \u0418 \u0420\u041E\u0421\u0422 \xB7 ","MUNA MEDIA · OCHIQ HISOBOT · "))))), /* @__PURE__ */ React.createElement("div", { style: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: 56,
      height: 56,
      borderRadius: 999,
      background: "var(--accent)",
      border: "1.5px solid var(--ink)",
      display: "grid",
      placeItems: "center",
      fontSize: 22
    } }, "\u2605")));
  }
  function TopCases() {
    const cases = [
      {
        brand: "Xiaomi",
        glyph: "Mi",
        logoSrc: "assets/cases/xiaomi-logo.png",
        logoWidth: 174,
        tag: munaText("\u0417\u0430\u043F\u0443\u0441\u043A \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430","Mahsulot taqdimoti"),
        title: munaText("\u041F\u0440\u043E\u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 Xiaomi \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435","Xiaomi brendini O'zbekistonda targ'ib qilish"),
        desc: munaText("\u041F\u043E\u043B\u043D\u0430\u044F \u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433\u043E\u0432\u0430\u044F \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430: \u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0441\u043E\u0446\u0441\u0435\u0442\u0435\u0439, \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0435\u043D\u0442, \u043A\u043E\u043B\u043B\u0430\u0431\u043E\u0440\u0430\u0446\u0438\u0438 \u0438 \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F Xiaomi 13T \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435.","Rasmiy vakolatxonani qo'llab-quvvatlash: ijtimoiy tarmoqlar, vizual kontent, hamkorliklar va O'zbekistonda Xiaomi 13T taqdimoti."),
        metrics: [
          [munaText("\u0421\u043E\u0446\u0441\u0435\u0442\u0438","Ijtimoiy tarmoqlar"), "Instagram, Telegram, Facebook"],
          ["13T", munaText("\u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F \u043D\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0435\u0439\u043A\u0438","yangi mahsulot taqdimoti")],
          ["PUBG", munaText("\u0431\u0440\u0435\u043D\u0434\u043E\u0432\u0430\u044F \u043A\u043E\u043B\u043B\u0430\u0431\u043E\u0440\u0430\u0446\u0438\u044F","brend bilan hamkorlik")]
        ],
        bg: "var(--accent)",
        tags: [munaText("\u0418\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B","Blogerlar"), munaText("\u041D\u0430\u0440\u0443\u0436\u043A\u0430 \u0438 \u0440\u0438\u0442\u0435\u0439\u043B","Tashqi reklama va savdo"), munaText("\u041C\u0435\u0434\u0438\u0430\u0437\u0430\u043A\u0443\u043F\u043A\u0430","Reklama joylarini xarid qilish")],
        href: "/xiaomi"
      },
      {
        brand: "UnionPay",
        glyph: "UP",
        logoSrc: "assets/cases/unionpay-logo.png",
        logoWidth: 210,
        tag: munaText("\u041F\u0440\u043E\u043C\u043E / \u0420\u0438\u0442\u0435\u0439\u043B","Promo / savdo"),
        title: munaText("UnionPay \u2014 \u0440\u043E\u0441\u0442 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439 \u0438 \u0443\u0437\u043D\u0430\u0432\u0430\u0435\u043C\u043E\u0441\u0442\u0438","UnionPay: tranzaksiyalar va taniqlilik"),
        desc: munaText("6-\u043C\u0435\u0441\u044F\u0447\u043D\u0430\u044F \u043F\u0440\u043E\u043C\u043E-\u0430\u043A\u0446\u0438\u044F \u0434\u043B\u044F \u0440\u043E\u0441\u0442\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0439 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435 HUMO: \u0441\u0430\u0439\u0442, Telegram-\u0431\u043E\u0442, \u0440\u043E\u0437\u043D\u0438\u0447\u043D\u044B\u0435 \u0442\u043E\u0447\u043A\u0438, \u0442\u0430\u0440\u0433\u0435\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430, \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B \u0438 Telegram-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433.","HUMO tizimidagi tranzaksiyalar uchun olti oylik aksiya: sayt, Telegram bot, savdo nuqtalari, maqsadli reklama va blogerlar."),
        metrics: [
          [munaText("6 \u043C\u0435\u0441","6 oy"), munaText("\u043F\u0440\u043E\u043C\u043E-\u043A\u0430\u043C\u043F\u0430\u043D\u0438\u044F","promo kampaniya")],
          ["38", munaText("Telegram-\u043A\u0430\u043D\u0430\u043B\u043E\u0432","Telegram kanali")],
          ["1.15M", munaText("\u043E\u0445\u0432\u0430\u0442 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0439","nashrlar qamrovi")]
        ],
        bg: "var(--accent-2)",
        tags: [munaText("\u041F\u0440\u043E\u043C\u043E-\u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u044F","Promo aksiya"), munaText("\u0420\u0438\u0442\u0435\u0439\u043B","Chakana savdo"), munaText("\u0423\u0437\u043D\u0430\u0432\u0430\u0435\u043C\u043E\u0441\u0442\u044C","Taniqlilik")],
        href: "/unionpay"
      }
    ];
    return /* @__PURE__ */ React.createElement("section", { id: "cases", style: { paddingTop: 40 } }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "sec-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sec-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pill" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" 01 \u2014 \u041A\u0435\u0439\u0441\u044B"," 01 · Loyihalar")), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--muted)" } }, munaText("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B, \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u043D\u044B\u0435 \u0432 \u0446\u0438\u0444\u0440\u0430\u0445","Arxiv loyihalaridagi natijalar"))), /* @__PURE__ */ React.createElement("h2", { className: "display sec-title", style: { margin: 0 } }, munaText("\u0422\u043E\u043F-2 ","Tanlangan 2 "), /* @__PURE__ */ React.createElement("span", { className: "serif" }, munaText("\u043A\u0435\u0439\u0441\u0430","loyiha")), "."))), /* @__PURE__ */ React.createElement("div", { className: "grid-2 cases-grid" }, cases.map((c, i) => /* @__PURE__ */ React.createElement("article", { key: i, className: "card", style: {
      padding: 0,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column"
    } }, /* @__PURE__ */ React.createElement("div", { className: "case-card-head", style: {
      background: c.bg,
      borderBottom: "1.5px solid var(--ink)",
      padding: "32px 32px 26px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      color: c.bg === "var(--cream-card)" ? "var(--ink)" : "var(--bg)"
    } }, /* @__PURE__ */ React.createElement("div", { className: "case-card-logo", style: { "--case-logo-w": `${c.logoWidth}px` } }, /* @__PURE__ */ React.createElement("img", { src: c.logoSrc, alt: c.brand })), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: c.bg === "var(--cream-card)" ? "var(--ink)" : "var(--bg)" } }, c.tag)), /* @__PURE__ */ React.createElement("div", { className: "case-card-body", style: { padding: "32px", display: "flex", flexDirection: "column", gap: 22, flex: 1 } }, /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: "clamp(24px, 3vw, 36px)", margin: 0, fontWeight: 700 } }, c.title), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: 17, color: "var(--ink-soft)", lineHeight: 1.55 } }, c.desc), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, c.tags.map((t) => /* @__PURE__ */ React.createElement("span", { key: t, className: "tag" }, t))), /* @__PURE__ */ React.createElement("div", { className: "case-metrics", style: {
      marginTop: "auto",
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 0,
      borderTop: "1.5px solid var(--ink)",
      paddingTop: 22
    } }, c.metrics.map(([n, t], j) => /* @__PURE__ */ React.createElement("div", { key: j, style: { paddingRight: 16, borderRight: j < 2 ? "1px dashed var(--ink)" : "none", paddingLeft: j > 0 ? 16 : 0 } }, /* @__PURE__ */ React.createElement("div", { className: "num-big", style: { fontSize: 38, lineHeight: 1 } }, n), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", marginTop: 8, fontSize: 11 } }, t)))), /* @__PURE__ */ React.createElement("a", { href: c.href, className: "btn ghost", style: { justifyContent: "center" } }, munaText("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0435\u0439\u0441","Loyihani ochish"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")))))), /* @__PURE__ */ React.createElement("div", { className: "card", style: { marginTop: 28, padding: 28, background: "var(--bg-2)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 20 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--accent)", fontWeight: 700 } }, munaText("\u0415\u0449\u0451 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","Yana tasdiqlangan loyihalar")), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 26, margin: "6px 0 0" } }, munaText("15 \u043A\u0435\u0439\u0441\u043E\u0432 \u0432 \u043F\u043E\u0440\u0442\u0444\u043E\u043B\u0438\u043E Muna Media","Muna Media portfelida 15 ta loyiha"))), /* @__PURE__ */ React.createElement("a", { href: "/cases", className: "btn lime" }, munaText("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0441\u0435 15 \u043A\u0435\u0439\u0441\u043E\u0432","Barcha 15 ta loyihani ko'rish"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192"))), /* @__PURE__ */ React.createElement("div", { className: "grid-3", style: { gap: 16 } }, [
      { b: "KoronaPay", r: munaText("344 762 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430, 2 486 \u043A\u043B\u0438\u043A\u043E\u0432","344 762 ta ko'rish, 2 486 ta klik"), s: munaText("6 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432, Telegram \u0438 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0430\u044F \u043D\u0430\u0440\u0443\u0436\u043A\u0430","6 ta bloger, Telegram va shahar tashqi reklamasi") },
      { b: "MIRATORG Signature", r: munaText("690 422 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430, 2 103 \u043A\u043B\u0438\u043A\u0430","690 422 ta ko'rish, 2 103 ta klik"), s: munaText("5 \u0444\u0443\u0434-\u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432 \u043A \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044E \u0448\u043E\u0443\u0440\u0443\u043C\u0430 \u0432 \u0422\u0430\u0448\u043A\u0435\u043D\u0442\u0435","Toshkentdagi shourum ochilishi uchun 5 fud-bloger") },
      { b: "SalamPay", r: munaText("27M+ \u043E\u0445\u0432\u0430\u0442, 430K+ \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043E\u043A","27M+ qamrov, 430K+ o'rnatish"), s: munaText("\u0410\u043C\u0431\u0430\u0441\u0441\u0430\u0434\u043E\u0440 \u0425\u0430\u0431\u0438\u0431 \u041D\u0443\u0440\u043C\u0430\u0433\u043E\u043C\u0435\u0434\u043E\u0432 \u0438 YouTube","Elchi Xabib Nurmagomedov va YouTube") },
      { b: munaText("\u042E\u043D\u0438\u0441\u0442\u0440\u0438\u043C","Yunistream"), r: munaText("1 542 450 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u043E\u0432, 14 LED","1 542 450 ta ko'rish, 14 ta LED"), s: munaText("\u0423\u0437\u0431\u0435\u043A\u043E\u044F\u0437\u044B\u0447\u043D\u044B\u0439 YouTube \u0438 \u044D\u043A\u0440\u0430\u043D\u044B \u0432 5 \u0433\u043E\u0440\u043E\u0434\u0430\u0445","O'zbek tilidagi YouTube va 5 shahardagi ekranlar") },
      { b: "Huawei Band 6", r: munaText("234,8% \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F KPI","KPI 234,8% bajarilgan"), s: munaText("\u0411\u043B\u043E\u0433\u0435\u0440\u044B \u0438 performance \u0432 Google, YouTube \u0438 Meta","Blogerlar hamda Google, YouTube va Meta reklamasi") },
      { b: munaText("\u042F\u043D\u0434\u0435\u043A\u0441 \u0415\u0434\u0430","Yandex Eats"), r: munaText("888 239 \u0437\u0430\u043A\u0430\u0437\u043E\u0432, 8 \u044D\u0444\u0438\u0440\u043E\u0432","888 239 ta buyurtma, 8 ta jonli efir"), s: munaText("\u041F\u0440\u043E\u043C\u043E-\u0430\u043A\u0446\u0438\u044F \u0438 \u044E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u0432 \u0421\u041D\u0413","MDH hududidagi promo-aksiya va huquqiy hamrohlik") }
    ].map((extra, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { border: "1.5px solid var(--ink)", borderRadius: 16, padding: 18, background: "var(--bg)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 700, fontSize: 17 } }, extra.b), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--accent)", fontSize: 12, margin: "6px 0" } }, extra.r), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.45 } }, extra.s)))))));
  }
  function Partners() {
    const partners = [
      { name: "Xiaomi", src: "assets/partners/marquee/group.png", width: 184 },
      { name: "UnionPay", src: "assets/partners/marquee/unionpay.png", width: 126 },
      { name: "Yadea", src: "assets/partners/marquee/clip-path-group.png", width: 140 },
      { name: "Honor", src: "assets/partners/marquee/honor.png", width: 148 },
      { name: "flydubai", src: "assets/partners/marquee/flydubai.png", width: 150 },
      { name: "Huawei", src: "assets/partners/marquee/huawei.png", width: 82 },
      { name: "UZBAT", src: "assets/partners/marquee/uzbat.png", width: 126 },
      { name: "UNICEF", src: "assets/partners/marquee/unicef.png", width: 146 }
    ];
    const items = [...partners, ...partners];
    return /* @__PURE__ */ React.createElement("section", { style: { padding: 0 } }, /* @__PURE__ */ React.createElement("div", { className: "container", style: { paddingTop: 24, paddingBottom: 24 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 24, justifyContent: "space-between", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)" } }, munaText("02 \u2014 \u041D\u0430\u043C \u0434\u043E\u0432\u0435\u0440\u044F\u044E\u0442","02 · Hamkorlik tajribasi")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, color: "var(--ink-soft)" } }, munaText("\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u0447\u0430\u0435\u043C \u0441 \u043A\u0440\u0443\u043F\u043D\u044B\u043C\u0438 \u043C\u0435\u0436\u0434\u0443\u043D\u0430\u0440\u043E\u0434\u043D\u044B\u043C\u0438 \u0431\u0440\u0435\u043D\u0434\u0430\u043C\u0438","Xalqaro brendlar bilan ishlash tajribasi")))), /* @__PURE__ */ React.createElement("div", { className: "marquee partner-marquee" }, /* @__PURE__ */ React.createElement("div", { className: "marquee-track" }, items.map((partner, i) => /* @__PURE__ */ React.createElement("div", { key: `${partner.name}-${i}`, className: "logo-chip brand-logo-chip" }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: partner.src,
        alt: partner.name,
        style: { "--logo-w": `${partner.width}px` }
      }
    ))))));
  }
  function WhyMuna() {
    const points = [
      {
        n: "01",
        title: munaText("\u0420\u0430\u0434\u0438\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C","Xarajatlar ochiqligi"),
        proof: munaText("\u041C\u043E\u0434\u0435\u043B\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0433\u043E \u0446\u0435\u043D\u043E\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u044F. \u0412\u0441\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u044B \u0432\u0438\u0434\u044F\u0442 \u0447\u0438\u0441\u0442\u0443\u044E \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0440\u0435\u043A\u043B\u0430\u043C\u043D\u043E\u0433\u043E \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044F \u0438 \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u043E\u0432 \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0447\u0435\u0440\u0435\u0437 \u043B\u0438\u0447\u043D\u044B\u0439 \u043A\u0430\u0431\u0438\u043D\u0435\u0442 Minora AI. \u041D\u0438\u043A\u0430\u043A\u0438\u0445 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043D\u0430\u0446\u0435\u043D\u043E\u043A.","Reklama joylari narxi va agentlik haqini ajratamiz. Tasdiqlovchi hisoblar hamda hisobotni topshirish tartibini oldindan kelishamiz."),
        cta: munaText("\u041B\u0438\u0447\u043D\u044B\u0439 \u043A\u0430\u0431\u0438\u043D\u0435\u0442 Minora AI","Hisobotga kirish"),
        accent: "var(--accent)"
      },
      {
        n: "02",
        title: munaText("\u0413\u0430\u0440\u0430\u043D\u0442\u0438\u0438 \u0434\u043B\u044F \u043A\u0440\u0443\u043F\u043D\u044B\u0445 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432","Yirik loyihalar uchun ish tartibi"),
        proof: munaText("\u0416\u0435\u0441\u0442\u043A\u0438\u0439 \u0440\u0435\u0433\u043B\u0430\u043C\u0435\u043D\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441 \u043E\u0442\u0432\u0435\u0442\u043E\u043C \u043D\u0430 \u043B\u044E\u0431\u043E\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 15 \u043C\u0438\u043D\u0443\u0442 \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 24/7. \u041F\u043E\u0441\u0442\u043E\u043F\u043B\u0430\u0442\u0430 \u0434\u043E 120 \u0434\u043D\u0435\u0439 \u0434\u043B\u044F \u043A\u0440\u0443\u043F\u043D\u044B\u0445 \u043C\u0435\u0436\u0434\u0443\u043D\u0430\u0440\u043E\u0434\u043D\u044B\u0445 \u043A\u043E\u0440\u043F\u043E\u0440\u0430\u0446\u0438\u0439.","Javob berish, navbatchilik va keyinroq to'lash shartlari loyiha kelishuvida belgilanadi."),
        cta: munaText("\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u044B","Hamkorlik shartlari"),
        accent: "var(--accent-2)"
      },
      {
        n: "03",
        title: munaText("\u0417\u0430\u0449\u0438\u0442\u0430 \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u0438","Obro'ni boshqarish"),
        proof: munaText("\u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0435 ORM/SERM-\u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u0438 \u0434\u043B\u044F \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0430 \u0438 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0438 \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0443\u0433\u0440\u043E\u0437 \u0432 \u0438\u043D\u0444\u043E\u043F\u043E\u043B\u0435 \u0434\u043E \u0442\u043E\u0433\u043E, \u043A\u0430\u043A \u043E\u043D\u0438 \u043F\u043E\u0432\u043B\u0438\u044F\u044E\u0442 \u043D\u0430 \u0432\u0430\u0448\u0438 \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u0438 \u0434\u043E\u0432\u0435\u0440\u0438\u0435 \u043A \u0431\u0440\u0435\u043D\u0434\u0443.","Brend haqidagi xabarlarni kuzatamiz, xavflarni baholaymiz va javob berish rejasini tuzamiz."),
        cta: munaText("\u0417\u0430\u0449\u0438\u0442\u0438\u0442\u044C \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u044E","Obro'ni muhokama qilish"),
        accent: "var(--cream-card)"
      }
    ];
    return /* @__PURE__ */ React.createElement("section", { id: "why" }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "sec-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sec-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pill" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" 03 \u2014 \u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u044B \u0440\u0430\u0431\u043E\u0442\u044B"," 03 · Ish tartibi"))), /* @__PURE__ */ React.createElement("h2", { className: "display sec-title", style: { margin: 0, maxWidth: 900 } }, munaText("\u0422\u0440\u0438 \u0432\u0435\u0449\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0432\u0430\u0448\u0443 ","Siz bilan oldindan kelishadigan "), /* @__PURE__ */ React.createElement("span", { className: "hl" }, munaText("\u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C","uch shart")), "."))), /* @__PURE__ */ React.createElement("div", { className: "grid-3" }, points.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "card", style: { padding: 32, display: "flex", flexDirection: "column", gap: 18, minHeight: 360 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--muted)" } }, p.n), /* @__PURE__ */ React.createElement("div", { style: {
      width: 44,
      height: 44,
      borderRadius: 999,
      background: p.accent,
      border: "1.5px solid var(--ink)"
    } })), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 26, margin: "8px 0 0", fontWeight: 700, lineHeight: 1.1 } }, p.title), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, color: "var(--ink-soft)", fontSize: 16, lineHeight: 1.55 } }, p.proof), /* @__PURE__ */ React.createElement("a", { href: "#contact", className: "mono", style: { marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", fontWeight: 600 } }, p.cta, " ", /* @__PURE__ */ React.createElement("span", null, "\u2197")))))));
  }
  function Services() {
    const packs = [
      {
        headline: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u043D\u0430\u044F \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u044F \u0434\u043B\u044F \u0431\u0440\u0435\u043D\u0434\u0430","Brend uchun reklama kampaniyasi"),
        icon: "\u{1F6E1}\uFE0F",
        who: munaText("\u0414\u043B\u044F \u0431\u0440\u0435\u043D\u0434\u043E\u0432, \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0445 \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435","O'zbekistonda ishlaydigan brendlar uchun"),
        includes: [
          munaText("\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438 \u0438 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u0440\u0435\u043A\u043B\u0430\u043C\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u0438","Auditoriyani o'rganish va reklama strategiyasi"),
          munaText("\u042E\u0440\u0438\u0434\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0438 \u0430\u0434\u0430\u043F\u0442\u0430\u0446\u0438\u044F \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u043E\u0432","Shartnomalarni tekshirish va moslashtirish"),
          munaText("\u0417\u0430\u043F\u0443\u0441\u043A \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0441\u043E\u0446\u0441\u0435\u0442\u0435\u0439 \u0438 \u0441\u0435\u0442\u0438 \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u043E\u0432 (10\u201330 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432)","Mahalliy ijtimoiy tarmoqlar va blogerlar rejasini tuzish"),
          munaText("PR \u0438 GR \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0432 \u043C\u0435\u0441\u0442\u043D\u044B\u0445 \u0421\u041C\u0418 \u0438 Telegram-\u043A\u0430\u043D\u0430\u043B\u0430\u0445","Mahalliy OAV va Telegram kanallari bilan aloqa")
        ],
        timeline: munaText("6\u20138 \u043D\u0435\u0434\u0435\u043B\u044C","6–8 hafta"),
        from: munaText("33,6 \u043C\u043B\u043D \u0441\u0443\u043C","33,6 mln so'm"),
        bg: "var(--accent)"
      },
      {
        headline: munaText("\u0423\u0437\u043D\u0430\u0432\u0430\u0435\u043C\u043E\u0441\u0442\u044C \u0437\u0430 30 \u0434\u043D\u0435\u0439","30 kunlik reklama rejasi"),
        icon: "\u26A1",
        who: munaText("\u0414\u043B\u044F \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432 \u0441 \u0433\u043E\u0442\u043E\u0432\u043E\u0439 \u0434\u0438\u0441\u0442\u0440\u0438\u0431\u0443\u0446\u0438\u0435\u0439","Sotuvga tayyor mahsulotlar uchun"),
        includes: [
          munaText("\u041C\u0430\u0441\u0441\u043E\u0432\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A: 40+ \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u043E\u0432 \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E","Blogerlar bilan kampaniya, soni va mavjudligi brifda aniqlanadi"),
          munaText("\u041A\u0440\u0435\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u0440\u043E\u0434\u0430\u043A\u0448\u043D (8-12 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u0432\u0438\u0440\u0443\u0441\u043D\u044B\u0445 \u0432\u0438\u0434\u0435\u043E)","Qisqa videolar tayyorlash, hajmi alohida kelishiladi"),
          munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u043D\u044B\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B: Meta, Yandex, Telegram","Meta, Yandex va Telegram reklamasi"),
          munaText("\u0418\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u044F \u0441 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u043C\u0438 LED-\u044D\u043A\u0440\u0430\u043D\u0430\u043C\u0438 \u0438 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0439 \u0440\u0435\u043A\u043B\u0430\u043C\u043E\u0439","LED ekranlar va tashqi reklama bilan uyg'unlashtirish")
        ],
        timeline: munaText("30 \u0434\u043D\u0435\u0439","30 kun"),
        from: "15% Open-Book",
        bg: "var(--accent-2)"
      },
      {
        headline: munaText("\u0414\u043E\u043C\u0438\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0432 \u043D\u0438\u0448\u0435 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439, \u0444\u0438\u043D\u0442\u0435\u0445\u0430 \u0438 \u0440\u0438\u0442\u0435\u0439\u043B\u0430","Texnologiya, moliyaviy xizmatlar va chakana savdo uchun"),
        icon: "\u{1F4C8}",
        who: munaText("\u041E\u043C\u043D\u0438\u043A\u0430\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u043E\u0441\u0442 \u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C\u044E \u043F\u0440\u0438\u0432\u043B\u0435\u0447\u0435\u043D\u0438\u044F","Kanallarni birlashtirish va mijozni jalb qilish narxini nazorat qilish"),
        includes: [
          munaText("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433 \u0441 \u043E\u043F\u043B\u0430\u0442\u043E\u0439 \u0437\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 / \u0446\u0435\u043B\u0435\u0432\u044B\u0435 \u0437\u0430\u044F\u0432\u043A\u0438","To'lov modeli va maqsadli arizalar shartlarini kelishish"),
          munaText("\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u0435\u0439 \u0438 \u043A\u0440\u0438\u0437\u0438\u0441\u043D\u044B\u0435 \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u0438","Obro'ni boshqarish va muammoli vaziyatlarda aloqa"),
          munaText("\u041E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u044F \u044E\u043D\u0438\u0442-\u044D\u043A\u043E\u043D\u043E\u043C\u0438\u043A\u0438 \u0438 \u0430\u0443\u0434\u0438\u0442 \u0441\u043A\u0432\u043E\u0437\u043D\u043E\u0439 \u0430\u043D\u0430\u043B\u0438\u0442\u0438\u043A\u0438","Mijoz qiymati, jalb qilish xarajati va tahlilni tekshirish"),
          munaText("\u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u0438 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u0430\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430 24/7","Mas'ul jamoa va kelishilgan aloqa tartibi")
        ],
        timeline: munaText("\u043E\u0442 3 \u043C\u0435\u0441\u044F\u0446\u0435\u0432","3 oydan boshlab"),
        from: munaText("60 \u043C\u043B\u043D \u0441\u0443\u043C/\u043C\u0435\u0441","60 mln so'm/oy"),
        bg: "var(--ink)",
        dark: true
      }
    ];
    const serviceCategories = [
      {
        group: munaText("\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430","Tashqi reklama"),
        items: [
          { id: "service-led", href: "/led-screens", title: munaText("LED-\u044D\u043A\u0440\u0430\u043D\u044B","LED ekranlar"), desc: munaText("\u0420\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0430 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0445 LED-\u044D\u043A\u0440\u0430\u043D\u0430\u0445 \u0441 \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u043C \u043B\u043E\u043A\u0430\u0446\u0438\u0439 \u043F\u043E \u0442\u0440\u0430\u0444\u0438\u043A\u0443 \u0438 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438.","Shahar LED ekranlari uchun joy tanlash, rolikni moslashtirish va chiqishlarni tekshirish.") },
          { id: "service-gas", href: "/gas-station-ads", title: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0410\u0417\u0421","AYoQShdagi reklama"), desc: munaText("\u0412\u0438\u0434\u0438\u043C\u044B\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u044B \u043D\u0430 \u0437\u0430\u043F\u0440\u0430\u0432\u043A\u0430\u0445 \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438\u0441\u0442\u043E\u0432 \u0438 \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u044B\u0445 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u043E\u0432.","AYoQShlarda avtomobil haydovchilari uchun reklama joylarini rejalashtirish.") },
          { id: "service-malls", href: "/mall-ads", title: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u044B\u0445 \u0446\u0435\u043D\u0442\u0440\u0430\u0445","Savdo markazlaridagi reklama"), desc: munaText("\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F, \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u0438 \u0438 \u043F\u0440\u043E\u043C\u043E-\u0442\u043E\u0447\u043A\u0438 \u0432 \u043C\u0435\u0441\u0442\u0430\u0445 \u043F\u043E\u043A\u0443\u043F\u043A\u0438.","Xarid joylarida yo'l ko'rsatkichlari, ichki reklama va promo nuqtalar.") },
          { id: "service-buses", href: "/bus-ads", title: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0430\u0432\u0442\u043E\u0431\u0443\u0441\u0430\u0445","Avtobuslardagi reklama"), desc: munaText("\u0411\u0440\u0435\u043D\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 \u0434\u043B\u044F \u0448\u0438\u0440\u043E\u043A\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0433\u043E \u043E\u0445\u0432\u0430\u0442\u0430.","Shahar yo'nalishlarida avtobuslarni brendlash.") },
          { id: "service-bus-stops", href: "/bus-stop-ads", title: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0430\u0432\u0442\u043E\u0431\u0443\u0441\u043D\u044B\u0445 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430\u0445","Avtobus bekatlaridagi reklama"), desc: munaText("\u0421\u0438\u0442\u0438-\u0444\u043E\u0440\u043C\u0430\u0442\u044B \u0438 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043E\u0447\u043D\u044B\u0435 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D\u044B \u0432 \u0442\u043E\u0447\u043A\u0430\u0445 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F.","Kutish joylari va bekatlardagi reklama formatlari.") },
          { id: "service-metro", href: "/metro-ads", title: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0432 \u043C\u0435\u0442\u0440\u043E","Metrodagi reklama"), desc: munaText("\u0420\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F \u043D\u0430 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u0445 \u0438 \u0432 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430\u0445 \u0441 \u0432\u044B\u0441\u043E\u043A\u043E\u0439 \u0447\u0430\u0441\u0442\u043E\u0442\u043E\u0439 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430.","Metro bekatlari va o'tish joylarida reklama rejalashtirish.") },
          { id: "service-airport", href: "/airport-ads", title: munaText("\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0432 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0443","Aeroportdagi reklama"), desc: munaText("\u041F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0444\u043E\u0440\u043C\u0430\u0442\u044B \u0434\u043B\u044F \u0434\u0435\u043B\u043E\u0432\u043E\u0439 \u0438 \u0442\u0443\u0440\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438.","Ish yoki sayohat bilan yo'lga chiqqanlar uchun aeroport reklamasi.") }
        ]
      },
      {
        group: munaText("\u041E\u043D\u043B\u0430\u0439\u043D \u0438 \u043F\u043E\u0438\u0441\u043A","Internet va qidiruv"),
        items: [
          { id: "service-seo", href: "/seo-optimization", title: munaText("SEO-\u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u044F","SEO"), desc: munaText("\u0422\u0435\u0445\u043D\u0438\u0447\u0435\u0441\u043A\u0430\u044F, \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u043D\u0430\u044F \u0438 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u044F \u0434\u043B\u044F \u0440\u043E\u0441\u0442\u0430 \u043F\u043E\u0438\u0441\u043A\u043E\u0432\u043E\u0433\u043E \u0441\u043F\u0440\u043E\u0441\u0430.","Saytning texnik holati, kontenti va mahalliy qidiruv sahifalarini yaxshilash.") },
          { id: "service-context", href: "/context-ads", title: munaText("\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430","Kontekst reklama"), desc: munaText("\u041F\u043E\u0438\u0441\u043A\u043E\u0432\u044B\u0435 \u0438 \u043C\u0435\u0434\u0438\u0439\u043D\u044B\u0435 \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u0438 \u0441 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0439 \u0430\u043D\u0430\u043B\u0438\u0442\u0438\u043A\u043E\u0439 \u0438 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0435\u043C \u0437\u0430\u044F\u0432\u043E\u043A.","Arizalar hisobi va xarajat nazorati bilan qidiruv va media reklamasi.") }
        ]
      },
      {
        group: munaText("\u0421\u043E\u0446\u0441\u0435\u0442\u0438 \u0438 \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441\u0435\u0440\u044B","Ijtimoiy tarmoqlar va blogerlar"),
        items: [
          { id: "service-smm", href: "/smm", title: "SMM", desc: munaText("\u0412\u0435\u0434\u0435\u043D\u0438\u0435 \u0441\u043E\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0445 \u0441\u0435\u0442\u0435\u0439, \u043A\u043E\u043D\u0442\u0435\u043D\u0442-\u043F\u043B\u0430\u043D, \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0438 \u0440\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u0430\u044F \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u044F.","Ijtimoiy tarmoqlarni yuritish, kontent rejasi va vizual uslub.") },
          { id: "service-influence", href: "/influencer-marketing", title: munaText("\u0418\u043D\u0444\u043B\u044E\u0435\u043D\u0441-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433","Blogerlar bilan reklama"), desc: munaText("\u041F\u043E\u0434\u0431\u043E\u0440 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432, \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438, \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u0438 \u0438 \u043E\u0442\u0447\u0435\u0442\u043D\u043E\u0441\u0442\u044C \u043F\u043E \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430\u043C.","Bloger tanlash, auditoriyasini tekshirish va reklama natijalari hisoboti.") },
          { id: "service-telegram", href: "/telegram-marketing", title: munaText("Telegram-\u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433","Telegram marketing"), desc: munaText("\u041F\u043E\u0441\u0435\u0432\u044B, \u0437\u0430\u043A\u0443\u043F\u043A\u0430 \u0432 \u043A\u0430\u043D\u0430\u043B\u0430\u0445, \u0441\u043F\u0435\u0446\u043F\u0440\u043E\u0435\u043A\u0442\u044B \u0438 \u0440\u0430\u0431\u043E\u0442\u0430 \u0441 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430\u043C\u0438.","Telegram kanallarida reklama, maxsus loyihalar va mahalliy guruhlar bilan ishlash.") }
        ]
      },
      {
        group: munaText("\u0421\u043E\u0431\u044B\u0442\u0438\u044F","Tadbirlar"),
        items: [
          { id: "service-events", href: "/event-management", title: munaText("\u0418\u0432\u0435\u043D\u0442-\u043C\u0435\u043D\u0435\u0434\u0436\u043C\u0435\u043D\u0442","Tadbirlarni boshqarish"), desc: munaText("\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u0438, \u043F\u0440\u043E\u043C\u043E-\u043C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u044F, \u0437\u0430\u043F\u0443\u0441\u043A \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430 \u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0440\u044F\u0434\u0447\u0438\u043A\u0430\u043C\u0438.","Taqdimot, promo tadbir va mahsulot taqdimotida pudratchilarni boshqarish.") }
        ]
      }
    ];
    const [activeServiceGroup, setActiveServiceGroup] = useState(0);
    const activeCategory = serviceCategories[activeServiceGroup];
    const serviceCount = activeCategory.items.length;
    const goServiceGroup = (direction) => {
      setActiveServiceGroup((activeServiceGroup + direction + serviceCategories.length) % serviceCategories.length);
    };
    return /* @__PURE__ */ React.createElement("section", { id: "services", style: { background: "var(--bg-2)", borderTop: "1.5px solid var(--ink)", borderBottom: "1.5px solid var(--ink)" } }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "sec-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sec-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pill" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" 04 \u2014 \u0420\u0435\u0448\u0435\u043D\u0438\u044F"," 04 · Yechimlar")), /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--muted)" } }, munaText("\u041F\u0430\u043A\u0435\u0442\u044B \u043F\u043E\u0434 \u0432\u0430\u0448\u0438 \u0437\u0430\u0434\u0430\u0447\u0438","Vazifangizga mos ish rejasi"))), /* @__PURE__ */ React.createElement("h2", { className: "display sec-title", style: { margin: 0, maxWidth: 1e3 } }, munaText("\u041D\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B. ","Brifingizga mos "), /* @__PURE__ */ React.createElement("span", { className: "serif" }, munaText("\u0420\u0435\u0448\u0435\u043D\u0438\u044F","yechimlarni")), munaText(" \u043F\u043E\u0434 \u0432\u0430\u0448 \u0431\u0440\u0438\u0444."," tanlaymiz."))), /* @__PURE__ */ React.createElement("p", { style: { maxWidth: 380, fontSize: 16, color: "var(--ink-soft)", margin: 0 } }, munaText("\u0421\u0444\u043E\u043A\u0443\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043F\u0430\u043A\u0435\u0442\u043D\u044B\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0441 \u0447\u0435\u0442\u043A\u0438\u043C\u0438 \u0441\u0440\u043E\u043A\u0430\u043C\u0438 \u0438 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u043E\u0439 \u0431\u044E\u0434\u0436\u0435\u0442\u0430.","Ish hajmi, muddati va budjet tarkibini oldindan kelishamiz."))), /* @__PURE__ */ React.createElement("div", { className: "services-grid", style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: 24
    } }, packs.map((p, i) => /* @__PURE__ */ React.createElement("article", { key: i, className: "card service-card", style: {
      padding: 32,
      display: "flex",
      flexDirection: "column",
      gap: 18,
      background: p.dark ? "var(--ink)" : "var(--cream-card)",
      color: p.dark ? "var(--bg)" : "var(--ink)",
      minHeight: 480
    } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 } }, /* @__PURE__ */ React.createElement("div", { style: {
      width: 56,
      height: 56,
      borderRadius: 16,
      background: p.bg,
      border: "1.5px solid " + (p.dark ? "var(--bg)" : "var(--ink)"),
      display: "grid",
      placeItems: "center",
      fontSize: 26
    } }, p.icon), /* @__PURE__ */ React.createElement("div", { style: { textAlign: "right" } }, p.from !== munaText("\u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E","alohida hisoblanadi") && /* @__PURE__ */ React.createElement("div", { className: "mono", style: { opacity: 0.7 } }, munaText("\u043E\u0442","boshlang'ich")), /* @__PURE__ */ React.createElement("div", { className: "num-big", style: { fontSize: p.from === munaText("\u0438\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u043E","alohida hisoblanadi") ? 24 : 36 } }, p.from))), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: "28px", margin: "8px 0 0", fontWeight: 700, lineHeight: 1.15 } }, p.headline), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { opacity: 0.75, fontSize: 11 } }, p.who), /* @__PURE__ */ React.createElement("ul", { style: { margin: "12px 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 } }, p.includes.map((it, j) => /* @__PURE__ */ React.createElement("li", { key: j, style: { display: "flex", gap: 10, fontSize: 15, lineHeight: 1.45 } }, /* @__PURE__ */ React.createElement("span", { style: {
      flexShrink: 0,
      width: 18,
      height: 18,
      marginTop: 3,
      borderRadius: 6,
      background: p.dark ? "var(--accent)" : "var(--ink)",
      color: p.dark ? "var(--ink)" : "var(--bg)",
      display: "grid",
      placeItems: "center",
      fontSize: 12,
      fontWeight: 700
    } }, "\u2713"), it))), /* @__PURE__ */ React.createElement("div", { style: {
      marginTop: "auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      borderTop: "1px dashed " + (p.dark ? "var(--bg)" : "var(--ink)"),
      paddingTop: 20
    } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { opacity: 0.7 } }, munaText("\u0421\u0440\u043E\u043A","Muddat")), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 600, fontSize: 18 } }, p.timeline)), /* @__PURE__ */ React.createElement("a", { href: "#contact", className: "btn", style: {
      background: p.dark ? "var(--accent)" : "var(--ink)",
      color: p.dark ? "var(--ink)" : "var(--bg)",
      borderColor: p.dark ? "var(--accent)" : "var(--ink)",
      padding: "14px 22px"
    } }, munaText("\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C","Muhokama qilish"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")))))), /* @__PURE__ */ React.createElement("div", { className: "card", style: { marginTop: 28, padding: 28, background: "var(--bg)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 18 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--accent)", fontWeight: 700 } }, munaText("\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u044B \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438","Ochiq narx yo'nalishlari")), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 26, margin: "6px 0 0" } }, munaText("\u0422\u0430\u0440\u0438\u0444\u044B \u0438 \u043C\u043E\u0434\u0435\u043B\u044C 15% Open-Book","Tariflar va 15% Open-Book modeli"))), /* @__PURE__ */ React.createElement("a", { href: "/services-uzbekistan", className: "btn ghost" }, munaText("\u0412\u0441\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0438 \u0443\u0441\u043B\u0443\u0433\u0438","Barcha shartlar va xizmatlar"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192"))), /* @__PURE__ */ React.createElement("div", { className: "grid-3", style: { gap: 16 } }, [
      { title: munaText("SMM \u043F\u043E\u0434 \u043A\u043B\u044E\u0447","To'liq SMM"), price: munaText("33 587 000 \u2013 87 459 000 \u0441\u0443\u043C/\u043C\u0435\u0441","33 587 000 – 87 459 000 so'm/oy"), note: munaText("Start 33,6 \u043C\u043B\u043D, Growth 61,5 \u043C\u043B\u043D, Enterprise 87,5 \u043C\u043B\u043D. Meta \u0434\u043E $5 000 \u0432\u043A\u043B\u044E\u0447\u0451\u043D (\u0441\u0432\u044B\u0448\u0435 \u2013 15% \u0441 \u043F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u044F), 100% \u043F\u0440\u0435\u0434\u043E\u043F\u043B\u0430\u0442\u0430.","Start 33,6 mln, Growth 61,5 mln, Enterprise 87,5 mln. Meta $5 000 gacha kiritilgan (ortig'idan 15%), 100% oldindan to'lov.") },
      { title: munaText("\u041D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430 (OOH)","Tashqi reklama (OOH)"), price: munaText("\u043E\u0442 1 430 000 \u0434\u043E 22 000 000+ \u0441\u0443\u043C/\u043C\u0435\u0441","1 430 000 so'mdan 22 000 000+ so'm/oygacha"), note: munaText("LED \u043E\u0442 6,8 \u043C\u043B\u043D, \u043C\u0435\u0434\u0438\u0430\u0444\u0430\u0441\u0430\u0434\u044B \u043E\u0442 10,7 \u043C\u043B\u043D, \u0431\u0438\u043B\u0431\u043E\u0440\u0434\u044B \u043E\u0442 8,5 \u043C\u043B\u043D, \u043C\u0435\u0442\u0440\u043E \u043E\u0442 15 \u043C\u043B\u043D, \u0430\u0432\u0442\u043E\u0431\u0443\u0441\u044B \u043E\u0442 1,43 \u043C\u043B\u043D/\u0431\u043E\u0440\u0442, \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u043E\u0442 3,7 \u043C\u043B\u043D, \u0422\u0420\u0426 \u043E\u0442 12 \u043C\u043B\u043D, \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442 \u043E\u0442 22 \u043C\u043B\u043D, Aquabox \u043E\u0442 615 \u0442\u044B\u0441. \u0441\u0443\u043C. \u0410\u041A 15% Open-Book, \u0411\u0435\u0437 \u041D\u0414\u0421.","LED 6,8 mln dan, mediafasadlar 10,7 mln dan, bilbordlar 8,5 mln dan, metro 15 mln dan, avtobuslar 1,43 mln/bortdan, bekatlar 3,7 mln dan, savdo markazlari 12 mln dan, aeroport 22 mln dan, Aquabox 615 ming so'mdan. AK 15% Open-Book, QQSsiz.") },
      { title: munaText("\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430","Kontekst reklama"), price: munaText("15% \u043E\u0442 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 (\u043E\u0442 $3 000/\u043C\u0435\u0441)","Budjetdan 15% ($3 000/oydan boshlab)"), note: munaText("\u041F\u0440\u0438 \u0431\u044E\u0434\u0436\u0435\u0442\u0435 $3 000/\u043C\u0435\u0441 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044F $450/\u043C\u0435\u0441, \u043F\u0440\u0438 $5 000/\u043C\u0435\u0441 \u2013 $750/\u043C\u0435\u0441, \u043F\u0440\u0438 $10 000/\u043C\u0435\u0441 \u2013 $1 500/\u043C\u0435\u0441. \u041A\u0430\u0431\u0438\u043D\u0435\u0442\u044B \u0443 \u043A\u043B\u0438\u0435\u043D\u0442\u0430.","$3 000/oy budjetda komissiya $450/oy, $5 000/oyda – $750/oy, $10 000/oyda – $1 500/oy. Kabinetlar mijozda qoladi.") },
      { title: munaText("SEO, AEO \u0438 GEO","SEO, AEO va GEO"), price: munaText("60 000 000 \u0441\u0443\u043C/\u043C\u0435\u0441 (90 \u0434\u043D\u0435\u0439 \u2013 180 \u043C\u043B\u043D)","60 000 000 so'm/oy (90 kun – 180 mln)"), note: munaText("1 \u0440\u044B\u043D\u043E\u043A (\u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D), 1 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F, \u0434\u043E 2 \u044F\u0437\u044B\u043A\u043E\u0432: 9 \u0441\u0442\u0440\u0430\u043D\u0438\u0446 \u0440\u0435\u0448\u0435\u043D\u0438\u0439, \u0434\u043E 18 \u0447/\u043C\u0435\u0441 CMS, \u0434\u043E 8 \u0447/\u043C\u0435\u0441 CRM-\u0430\u0442\u0440\u0438\u0431\u0443\u0446\u0438\u0438, 30 AI-\u043F\u0440\u043E\u043C\u043F\u0442\u043E\u0432.","1 ta bozor (O'zbekiston), 1 ta toifa, 2 tagacha til: 9 ta yechim sahifasi, oyiga 18 soatgacha CMS, oyiga 8 soatgacha CRM-atributsiya, 30 ta AI-prompt.") },
      { title: munaText("\u0418\u0432\u0435\u043D\u0442-\u043C\u0435\u043D\u0435\u0434\u0436\u043C\u0435\u043D\u0442","Tadbirlarni boshqarish"), price: munaText("\u043E\u0442 $4 000 \u0434\u043E $5 500+ \u0437\u0430 \u0441\u043E\u0431\u044B\u0442\u0438\u0435","Har bir tadbir uchun $4 000 dan $5 500+ gacha"), note: munaText("\u041A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u0438, \u0444\u043E\u0440\u0443\u043C\u044B \u0438 BTL-\u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0438 \u043E\u0442 $4 000 (~48 \u043C\u043B\u043D \u0441\u0443\u043C), \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0438 \u0438 \u0441\u0442\u0435\u043D\u0434\u044B \u043E\u0442 $4 500 (~54 \u043C\u043B\u043D \u0441\u0443\u043C), \u0437\u0430\u043F\u0443\u0441\u043A\u0438 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432 \u043E\u0442 $5 500 (~66 \u043C\u043B\u043D \u0441\u0443\u043C).","Konferensiya, forum va BTL-faollashtirishlar $4 000 dan (~48 mln so'm), ko'rgazma va stendlar $4 500 dan (~54 mln so'm), mahsulot taqdimotlari $5 500 dan (~66 mln so'm).") }
    ].map((item, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { border: "1.5px solid var(--ink)", borderRadius: 16, padding: 18, background: "var(--bg-2)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 700, fontSize: 17 } }, item.title), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--accent)", fontSize: 12, margin: "6px 0" } }, item.price), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.45 } }, item.note))))), /* @__PURE__ */ React.createElement("div", { className: "service-catalog", style: { marginTop: 64 } }, /* @__PURE__ */ React.createElement("div", { className: "card", style: { padding: "clamp(24px, 4vw, 38px)", overflow: "hidden", background: "var(--bg)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap", marginBottom: 26 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "pill solid", style: { marginBottom: 16 } }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" \u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u0443\u0441\u043B\u0443\u0433"," Xizmatlar katalogi")), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: "clamp(30px, 4vw, 54px)", margin: 0 } }, munaText("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435","Yo'nalishni tanlang"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        "aria-label": munaText("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F","Oldingi bo'lim"),
        onClick: () => goServiceGroup(-1),
        style: { width: 48, height: 48, borderRadius: 999, border: "1.5px solid var(--ink)", background: "var(--bg)", fontSize: 22, fontWeight: 800, cursor: "pointer" }
      },
      "\u2190"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        "aria-label": munaText("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F","Keyingi bo'lim"),
        onClick: () => goServiceGroup(1),
        style: { width: 48, height: 48, borderRadius: 999, border: "1.5px solid var(--ink)", background: "var(--accent)", color: "white", fontSize: 22, fontWeight: 800, cursor: "pointer" }
      },
      "\u2192"
    ))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 } }, serviceCategories.map((category, idx) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: category.group,
        onClick: () => setActiveServiceGroup(idx),
        className: "pill",
        style: {
          cursor: "pointer",
          borderColor: "var(--ink)",
          background: idx === activeServiceGroup ? "var(--ink)" : "var(--bg)",
          color: idx === activeServiceGroup ? "var(--bg)" : "var(--ink)",
          transform: idx === activeServiceGroup ? "translateY(-2px)" : "none",
          boxShadow: idx === activeServiceGroup ? "3px 3px 0 0 var(--ink)" : "none",
          transition: "transform .22s ease, box-shadow .22s ease, background .22s ease, color .22s ease"
        }
      },
      /* @__PURE__ */ React.createElement("span", { className: "dot" }),
      " ",
      category.group
    ))), /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        key: activeCategory.group,
        style: {
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(280px, 360px)",
          gap: 18,
          overflowX: "auto",
          padding: "4px 4px 18px",
          scrollSnapType: "x mandatory",
          animation: "serviceSlideIn .42s ease both"
        }
      },
      activeCategory.items.map((service, idx) => /* @__PURE__ */ React.createElement(
        "article",
        {
          id: service.id,
          key: service.id,
          className: "card service-tile",
          style: {
            padding: 28,
            minHeight: 310,
            boxShadow: idx === 0 ? "var(--shadow)" : "none",
            borderRadius: 22,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            scrollSnapAlign: "start",
            scrollMarginTop: 110,
            background: idx === 0 ? "var(--ink)" : "var(--cream-card)",
            color: idx === 0 ? "var(--bg)" : "var(--ink)",
            transform: `translateY(${idx % 2 ? 10 : 0}px)`,
            transition: "transform .24s ease, box-shadow .24s ease, background .24s ease"
          }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: idx === 0 ? "rgba(255,255,255,.68)" : "var(--muted)" } }, String(idx + 1).padStart(2, "0"), " / ", String(serviceCount).padStart(2, "0")), /* @__PURE__ */ React.createElement("span", { style: { width: 12, height: 12, borderRadius: 999, background: "var(--accent)", flexShrink: 0 } })),
        /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 30, lineHeight: 1.02, margin: "10px 0 0", color: idx === 0 ? "var(--bg)" : "var(--ink)" } }, service.title),
        /* @__PURE__ */ React.createElement("p", { style: { margin: 0, color: idx === 0 ? "rgba(255,255,255,.76)" : "var(--ink-soft)", fontSize: 16, lineHeight: 1.55 } }, service.desc),
        /* @__PURE__ */ React.createElement(
          "a",
          {
            href: service.href,
            className: idx === 0 ? "btn lime" : "btn ghost",
            style: {
              justifyContent: "center",
              padding: "14px 18px",
              fontSize: 15,
              marginTop: "auto",
              background: idx === 0 ? "var(--accent)" : "transparent",
              color: idx === 0 ? "white" : "var(--ink)",
              borderColor: idx === 0 ? "var(--accent)" : "var(--ink)"
            }
          },
          munaText("\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435","Batafsil"),
          /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")
        )
      ))
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginTop: 14, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)" } }, activeCategory.group, " \xB7 ", serviceCount, munaText(" \u0443\u0441\u043B\u0443\u0433"," xizmat")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, serviceCategories.map((category, idx) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: category.group,
        "aria-label": category.group,
        onClick: () => setActiveServiceGroup(idx),
        style: {
          width: idx === activeServiceGroup ? 28 : 10,
          height: 10,
          border: "1.5px solid var(--ink)",
          borderRadius: 999,
          background: idx === activeServiceGroup ? "var(--accent)" : "var(--bg)",
          cursor: "pointer",
          transition: "width .24s ease, background .24s ease"
        }
      }
    )))))), /* @__PURE__ */ React.createElement("style", { dangerouslySetInnerHTML: { __html: `
            @keyframes serviceSlideIn {
              from { opacity: 0; transform: translateX(28px); }
              to { opacity: 1; transform: translateX(0); }
            }
            .service-catalog [style*="overflow-x: auto"]::-webkit-scrollbar { height: 8px; }
            .service-catalog [style*="overflow-x: auto"]::-webkit-scrollbar-thumb {
              background: var(--ink);
              border-radius: 999px;
            }
          ` } })), /* @__PURE__ */ React.createElement("div", { className: "card", style: { marginTop: 28, padding: "clamp(24px, 4vw, 34px)", background: "var(--bg)" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 18 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--accent)", fontWeight: 700 } }, munaText("\u0413\u0435\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u043F\u043E \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0443", "O'zbekiston bo'yicha geografiya")), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: "clamp(24px, 3vw, 32px)", margin: "6px 0 0" } }, munaText("\u041F\u043B\u0430\u043D\u044B \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u043F\u043E 12 \u0433\u043E\u0440\u043E\u0434\u0430\u043C", "12 shahar bo'yicha ishga tushirish rejalari"))), /* @__PURE__ */ React.createElement("a", { href: "/shaharlar", className: "btn ghost" }, munaText("\u0412\u0441\u0435 \u0433\u043E\u0440\u043E\u0434\u0430 \u0438 36 \u043F\u043B\u0430\u043D\u043E\u0432", "Barcha shaharlar va 36 ta reja"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192"))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 10 } }, [
      { href: "/shaharlar/toshkent-outdoor-advertising", ru: "\u0422\u0430\u0448\u043A\u0435\u043D\u0442: \u043D\u0430\u0440\u0443\u0436\u043D\u0430\u044F \u0440\u0435\u043A\u043B\u0430\u043C\u0430", uz: "Toshkent: tashqi reklama" },
      { href: "/shaharlar/toshkent-telegram-marketing", ru: "\u0422\u0430\u0448\u043A\u0435\u043D\u0442: Telegram", uz: "Toshkent: Telegram" },
      { href: "/shaharlar/toshkent-influencer-marketing", ru: "\u0422\u0430\u0448\u043A\u0435\u043D\u0442: \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441", uz: "Toshkent: influencer" },
      { href: "/shaharlar/samarqand-outdoor-advertising", ru: "\u0421\u0430\u043C\u0430\u0440\u043A\u0430\u043D\u0434: \u043D\u0430\u0440\u0443\u0436\u043D\u0430\u044F", uz: "Samarqand: tashqi reklama" },
      { href: "/shaharlar/namangan-telegram-marketing", ru: "\u041D\u0430\u043C\u0430\u043D\u0433\u0430\u043D: Telegram", uz: "Namangan: Telegram" },
      { href: "/shaharlar/andijon-influencer-marketing", ru: "\u0410\u043D\u0434\u0438\u0436\u0430\u043D: \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441", uz: "Andijon: influencer" },
      { href: "/shaharlar/buxoro-outdoor-advertising", ru: "\u0411\u0443\u0445\u0430\u0440\u0430: \u043D\u0430\u0440\u0443\u0436\u043D\u0430\u044F", uz: "Buxoro: tashqi reklama" },
      { href: "/shaharlar/fargona-telegram-marketing", ru: "\u0424\u0435\u0440\u0433\u0430\u043D\u0430: Telegram", uz: "Farg'ona: Telegram" },
      { href: "/shaharlar/nukus-outdoor-advertising", ru: "\u041D\u0443\u043A\u0443\u0441: \u043D\u0430\u0440\u0443\u0436\u043D\u0430\u044F", uz: "Nukus: tashqi reklama" },
      { href: "/shaharlar/qarshi-telegram-marketing", ru: "\u041A\u0430\u0440\u0448\u0438: Telegram", uz: "Qarshi: Telegram" },
      { href: "/shaharlar/qoqon-outdoor-advertising", ru: "\u041A\u043E\u043A\u0430\u043D\u0434: \u043D\u0430\u0440\u0443\u0436\u043D\u0430\u044F", uz: "Qo'qon: tashqi reklama" },
      { href: "/shaharlar/margilon-influencer-marketing", ru: "\u041C\u0430\u0440\u0433\u0438\u043B\u0430\u043D: \u0438\u043D\u0444\u043B\u044E\u0435\u043D\u0441", uz: "Marg'ilon: influencer" },
      { href: "/shaharlar/termiz-telegram-marketing", ru: "\u0422\u0435\u0440\u043C\u0435\u0437: Telegram", uz: "Termiz: Telegram" },
      { href: "/shaharlar/jizzax-outdoor-advertising", ru: "\u0414\u0436\u0438\u0437\u0430\u043A: \u043D\u0430\u0440\u0443\u0436\u043D\u0430\u044F", uz: "Jizzax: tashqi reklama" }
    ].map((item) => /* @__PURE__ */ React.createElement(
      "a",
      {
        key: item.href,
        href: item.href,
        className: "btn ghost",
        style: { padding: "10px 16px", fontSize: 14 }
      },
      munaText(item.ru, item.uz),
      /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")
    ))))));
  }
  function Testimonials() {
    const items = [
      {
        quote: munaText("Muna Media \u0432\u0437\u044F\u043B\u0430 \u043D\u0430 \u0441\u0435\u0431\u044F \u0432\u0441\u0435 \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u044B\u0435 \u0440\u0438\u0441\u043A\u0438, \u043D\u0430\u043B\u043E\u0433\u043E\u0432\u0443\u044E \u043E\u0442\u0447\u0435\u0442\u043D\u043E\u0441\u0442\u044C \u0438 \u0432\u0430\u043B\u044E\u0442\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C \u0432 \u0440\u0435\u0433\u0438\u043E\u043D\u0435, \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0438\u0432 \u043D\u0430\u043C \u0430\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u043E \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0439 \u043C\u0435\u0434\u0438\u0430\u0431\u0430\u0438\u043D\u0433 \u0431\u0435\u0437 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u0439.","Muna Media mintaqadagi moliyaviy jarayonlar, soliq hisoboti va valyuta nazoratini boshqardi. Reklama xaridlari va agentlik haqi ochiq ko'rsatildi."),
        name: munaText("\u0410\u043B\u0438\u043D\u0430 \u041A\u0430\u0440\u0438\u043C\u043E\u0432\u0430","Alina Karimova"),
        role: "CMO CIS",
        brand: "NL International",
        glyph: "NL",
        bg: "var(--accent)"
      },
      {
        quote: munaText("\u041D\u0435 \u043F\u0440\u043E\u0441\u0442\u043E \u043F\u043E\u0434\u0440\u044F\u0434\u0447\u0438\u043A, \u0430 \u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043F\u0430\u0440\u0442\u043D\u0435\u0440 \u043F\u043E \u0440\u043E\u0441\u0442\u0443. \u0418\u043D\u0442\u0435\u0433\u0440\u0438\u0440\u043E\u0432\u0430\u043B\u0438 \u0434\u0430\u0448\u0431\u043E\u0440\u0434 Minora AI, \u0441\u043F\u043E\u0440\u0438\u043B\u0438 \u043F\u043E \u043F\u043E\u0432\u043E\u0434\u0443 \u0431\u0438\u0437\u043D\u0435\u0441-\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0435\u0439 \u0438 \u043F\u043E\u043C\u043E\u0433\u043B\u0438 \u0441\u043D\u0438\u0437\u0438\u0442\u044C \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u043F\u0440\u0438\u0432\u043B\u0435\u0447\u0435\u043D\u0438\u044F \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u043D\u0430 35%.","Muna Media jamoasi bilan tahlil paneli va biznes ko'rsatkichlari ustida ishladik. Arxivdagi fikrga ko'ra, mijozni jalb qilish xarajati 35% kamaygan."),
        name: munaText("\u0411\u0435\u043A\u0437\u043E\u0434 \u042E\u0441\u0443\u043F\u043E\u0432","Bekzod Yusupov"),
        role: "Brand Director",
        brand: "UnionPay UZ",
        glyph: "UP",
        bg: "var(--cream-card)"
      }
    ];
    return /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "sec-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sec-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pill" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" 05 \u2014 \u041E\u0442\u0437\u044B\u0432\u044B"," 05 · Mijozlar fikri"))), /* @__PURE__ */ React.createElement("h2", { className: "display sec-title", style: { margin: 0, maxWidth: 920 } }, munaText("\u0427\u0442\u043E \u0433\u043E\u0432\u043E\u0440\u044F\u0442 \u043A\u043B\u0438\u0435\u043D\u0442\u044B, \u043A\u043E\u0433\u0434\u0430 \u043C\u044B \u043D\u0435 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435.","Hamkorlarimizning arxivdagi fikrlari.")))), /* @__PURE__ */ React.createElement("div", { className: "grid-2" }, items.map((t, i) => /* @__PURE__ */ React.createElement("article", { key: i, className: "card", style: {
      padding: 32,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      background: t.dark ? "var(--ink)" : "var(--cream-card)",
      color: t.dark ? "var(--bg)" : "var(--ink)",
      minHeight: 320
    } }, /* @__PURE__ */ React.createElement("div", { style: {
      fontFamily: "Instrument Serif",
      fontStyle: "italic",
      fontSize: 92,
      lineHeight: 0.6,
      height: 38,
      color: t.bg === "var(--cream-card)" || t.bg === "var(--ink)" ? "var(--accent)" : t.bg
    } }, "\u201C"), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: 22, lineHeight: 1.4, letterSpacing: "-0.01em", fontWeight: 500 } }, t.quote), /* @__PURE__ */ React.createElement("div", { style: { marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 600, fontSize: 17 } }, t.name), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { opacity: 0.7, marginTop: 4 } }, t.role)), /* @__PURE__ */ React.createElement("div", { className: "logo-chip", style: {
      fontSize: 18,
      color: t.dark ? "var(--bg)" : "var(--ink)",
      opacity: 1
    } }, /* @__PURE__ */ React.createElement("span", { className: "glyph", style: {
      background: t.bg,
      color: t.bg === "var(--ink)" ? "var(--bg)" : "var(--ink)",
      borderColor: t.dark ? "var(--bg)" : "var(--ink)"
    } }, t.glyph), t.brand)))))));
  }
  function FAQ() {
    const items = [
      {
        q: munaText("\u041A\u0430\u043A \u0432\u044B \u043E\u0431\u0435\u0441\u043F\u0435\u0447\u0438\u0432\u0430\u0435\u0442\u0435 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C \u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433\u043E\u0432\u043E\u0433\u043E \u0431\u044E\u0434\u0436\u0435\u0442\u0430?","Reklama budjeti qanday nazorat qilinadi?"),
        a: munaText("\u0427\u0435\u0440\u0435\u0437 \u043B\u0438\u0447\u043D\u044B\u0439 \u043A\u0430\u0431\u0438\u043D\u0435\u0442 Minora AI \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u043C \u043A \u0440\u0430\u0441\u0445\u043E\u0434\u0430\u043C \u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438.","Xarajatlar tarkibi, tasdiqlovchi hujjatlar va hisobotga kirish tartibini oldindan kelishamiz.")
      },
      {
        q: munaText("\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442\u0435 \u043B\u0438 \u0432\u044B \u043F\u043E \u0431\u0438\u0437\u043D\u0435\u0441-\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044F\u043C?","Natijani biznes ko'rsatkichlari bilan o'lchaysizmi?"),
        a: munaText("\u0414\u0430, \u043C\u044B \u043F\u0440\u0438\u0432\u044F\u0437\u044B\u0432\u0430\u0435\u043C \u043C\u0430\u0440\u043A\u0435\u0442\u0438\u043D\u0433\u043E\u0432\u044B\u0435 \u0437\u0430\u0442\u0440\u0430\u0442\u044B \u043A \u0431\u0438\u0437\u043D\u0435\u0441-\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044F\u043C : \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u043F\u0440\u0438\u0432\u043B\u0435\u0447\u0435\u043D\u0438\u044F \u0438 \u0446\u0435\u043D\u043D\u043E\u0441\u0442\u0438 \u043A\u043B\u0438\u0435\u043D\u0442\u0430.","Ha. Xarajatni arizalar, jalb qilish narxi va mijoz qiymati bilan solishtiramiz.")
      },
      {
        q: munaText("\u0412 \u0447\u0435\u043C \u0432\u0430\u0448\u0430 \u0433\u043B\u0430\u0432\u043D\u0430\u044F \u044D\u043A\u0441\u043F\u0435\u0440\u0442\u0438\u0437\u0430 \u043D\u0430 \u0440\u044B\u043D\u043A\u0435 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0430?","O'zbekiston bozorida nimaga e'tibor berasiz?"),
        a: munaText("\u0421\u0438\u043D\u0442\u0435\u0437 \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u044B\u0445 \u043C\u0435\u0442\u043E\u0434\u043E\u043B\u043E\u0433\u0438\u0439 \u0441 \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u043C \u043F\u043E\u043D\u0438\u043C\u0430\u043D\u0438\u0435\u043C \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u043D\u044B\u0445 \u043A\u043E\u0434\u043E\u0432.","Auditoriya tili, mahalliy xarid odatlari va savdo nuqtalariga yetib borish yo'liga.")
      }
    ];
    const [openSet, setOpenSet] = useState(() => new Set(items.map((_, i) => i)));
    const toggleIdx = (i) => setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
    return /* @__PURE__ */ React.createElement("section", { id: "faq" }, /* @__PURE__ */ React.createElement("div", { className: "container", style: { maxWidth: 1100 } }, /* @__PURE__ */ React.createElement("div", { className: "sec-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sec-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pill" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" 06 \u2014 \u0412\u043E\u043F\u0440\u043E\u0441\u044B"," 06 · Savollar"))), /* @__PURE__ */ React.createElement("h2", { className: "display sec-title", style: { margin: 0 } }, munaText("\u0427\u0430\u0441\u0442\u044B\u0435 \u0432\u043E\u043F\u0440\u043E\u0441\u044B.","Ko'p beriladigan savollar."))), /* @__PURE__ */ React.createElement("p", { style: { maxWidth: 360, color: "var(--ink-soft)", fontSize: 16, margin: 0 } }, munaText("\u041E\u0442\u0432\u0435\u0442\u044B \u043D\u0430 \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u0432\u043E\u0437\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u0438 \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E\u0441\u0442\u0438 \u0432\u0437\u0430\u0438\u043C\u043E\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F.","Ish tartibi va kelishuvlar haqida qisqa javoblar."))), /* @__PURE__ */ React.createElement("div", null, items.map((it, i) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: i,
        className: "faq-item " + (openSet.has(i) ? "open" : ""),
        onClick: () => toggleIdx(i)
      },
      /* @__PURE__ */ React.createElement("div", { className: "faq-q" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 20 } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--muted)", width: 32 } }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("h3", { className: "faq-title", style: { margin: 0 } }, it.q)), /* @__PURE__ */ React.createElement("div", { className: "faq-toggle" }, /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none" }, /* @__PURE__ */ React.createElement("path", { d: "M7 1V13M1 7H13", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })))),
      /* @__PURE__ */ React.createElement("div", { className: "faq-a", style: { paddingLeft: 52, paddingRight: 60 } }, it.a)
    )))));
  }
  function ConfidencePack() {
    const [copied, setCopied] = useState(false);
    const summaryText = [
      munaText("Muna Media (\u041E\u041E\u041E \xABMAERO\xBB, \u0418\u041D\u041D 310905670) \u2014 \u0441\u0432\u043E\u0434\u043A\u0430 \u0434\u043B\u044F \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F","Muna Media («MAERO» MChJ, STIR 310905670) — kelishish uchun qisqa ma'lumot"),
      munaText("\u2022 \u0424\u043E\u0440\u043C\u0430\u0442 \u0440\u0430\u0431\u043E\u0442\u044B: 15% Open-Book \u043E\u0442 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 \u0431\u0435\u0437 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043D\u0430\u0446\u0435\u043D\u043E\u043A (\u043F\u0440\u044F\u043C\u044B\u0435 \u0441\u0447\u0435\u0442\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043E\u043A, \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u044B \u0443 \u043A\u043B\u0438\u0435\u043D\u0442\u0430, \u0411\u0435\u0437 \u041D\u0414\u0421)","• Ish formati: yashirin ustamalarsiz budjetdan 15% Open-Book (maydonlarning to'g'ridan-to'g'ri hisoblari, kabinetlar mijozda, QQSsiz)"),
      munaText("\u2022 \u0414\u043E\u0433\u043E\u0432\u043E\u0440 \u0438 \u042D\u0414\u041E: \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u0434\u043E\u0433\u043E\u0432\u043E\u0440 \u0441 \u041E\u041E\u041E \xABMAERO\xBB, \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B \u0447\u0435\u0440\u0435\u0437 Didox / \u042D\u0414\u041E","• Shartnoma va EDO: «MAERO» MChJ bilan rasmiy shartnoma, yopuvchi hujjatlar Didox / EDO orqali"),
      munaText("\u2022 \u041E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u044B \u0431\u044E\u0434\u0436\u0435\u0442\u043E\u0432: OOH \u043E\u0442 1 430 000 \u0441\u0443\u043C/\u043C\u0435\u0441, LED \u043E\u0442 6 800 000 \u0441\u0443\u043C/\u043C\u0435\u0441, SMM 33,6\u201387,5 \u043C\u043B\u043D \u0441\u0443\u043C/\u043C\u0435\u0441, \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043E\u0442 $3 000/\u043C\u0435\u0441, SEO/AEO/GEO 60 \u043C\u043B\u043D \u0441\u0443\u043C/\u043C\u0435\u0441, \u0438\u0432\u0435\u043D\u0442\u044B \u043E\u0442 $4 000","• Budjet mo'ljallari: OOH oyiga 1 430 000 so'mdan, LED oyiga 6 800 000 so'mdan, SMM oyiga 33,6–87,5 mln so'm, kontekst oyiga $3 000 dan, SEO/AEO/GEO oyiga 60 mln so'm, tadbirlar $4 000 dan"),
      munaText("\u2022 \u0421\u0440\u043E\u043A\u0438: \u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u043C\u0435\u0442\u0430 \u0438 \u043C\u0435\u0434\u0438\u0430\u043F\u043B\u0430\u043D \u0437\u0430 24\u201348 \u0447\u0430\u0441\u043E\u0432, \u0437\u0430\u043F\u0443\u0441\u043A \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u0438 \u0437\u0430 5\u201310 \u0440\u0430\u0431\u043E\u0447\u0438\u0445 \u0434\u043D\u0435\u0439","• Muddatlar: dastlabki smeta va media reja 24–48 soatda, kampaniyani ishga tushirish 5–10 ish kunida"),
      munaText("\u2022 \u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B: info@munamedia.me \xB7 +998 90 138 13 13 \xB7 https://t.me/munamedia","• Aloqa: info@munamedia.me · +998 90 138 13 13 · https://t.me/munamedia")
    ].join("\n");
    function handleCopySummary() {
      const markCopied = () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(summaryText).then(markCopied).catch(() => {
          try {
            const el = document.createElement("textarea");
            el.value = summaryText;
            el.setAttribute("readonly", "");
            el.style.position = "fixed";
            el.style.opacity = "0";
            document.body.appendChild(el);
            el.select();
            document.execCommand("copy");
            document.body.removeChild(el);
            markCopied();
          } catch (e) {
          }
        });
      } else {
        try {
          const el = document.createElement("textarea");
          el.value = summaryText;
          el.setAttribute("readonly", "");
          el.style.position = "fixed";
          el.style.opacity = "0";
          document.body.appendChild(el);
          el.select();
          document.execCommand("copy");
          document.body.removeChild(el);
          markCopied();
        } catch (e) {
        }
      }
    }
    return /* @__PURE__ */ React.createElement("section", { id: "confidence", style: { paddingBottom: 36 } }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "sec-head", style: { marginBottom: 32 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "sec-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pill" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" \u041F\u0435\u0440\u0435\u0434 \u0437\u0430\u044F\u0432\u043A\u043E\u0439"," Ariza yuborishdan oldin"))), /* @__PURE__ */ React.createElement("h2", { className: "display sec-title", style: { margin: 0, maxWidth: 920 } }, munaText("\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u044B \u0431\u0435\u0437 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u0440\u0438\u0441\u043A\u043E\u0432","Yashirin xavflarsiz hamkorlik shartlari"))), /* @__PURE__ */ React.createElement("p", { style: { maxWidth: 380, color: "var(--ink-soft)", fontSize: 16, margin: 0 } }, munaText("\u0422\u0440\u0438 \u043E\u043F\u043E\u0440\u044B, \u0447\u0442\u043E\u0431\u044B \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0431\u044B\u043B\u043E \u0443\u0434\u043E\u0431\u043D\u043E \u0437\u0430\u0449\u0438\u0442\u0438\u0442\u044C \u043F\u0435\u0440\u0435\u0434 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439, \u044E\u0440\u0438\u0441\u0442\u0430\u043C\u0438 \u0438 \u0444\u0438\u043D\u0430\u043D\u0441\u0430\u043C\u0438.","Jamoa, yuristlar va moliya bo'limi oldida qarorni asoslash uchun uchta tayanch."))), /* @__PURE__ */ React.createElement("div", { className: "grid-3", style: { gap: 24 } }, /* @__PURE__ */ React.createElement("article", { className: "card", style: { padding: 28, border: "1.5px solid var(--ink)", borderRadius: 24, display: "flex", flexDirection: "column", gap: 14, background: "var(--cream-card)" } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--accent)", fontWeight: 700 } }, munaText("01 / \u0417\u0430\u0449\u0438\u0442\u0430 \u043F\u043B\u0430\u043D\u0430","01 / Reja himoyasi")), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 24, margin: 0, lineHeight: 1.15 } }, munaText("\u0427\u0442\u043E \u0435\u0441\u043B\u0438 \u043F\u043E\u0439\u0434\u0451\u0442 \u043D\u0435 \u043F\u043E \u043F\u043B\u0430\u043D\u0443","Reja bo'yicha ketmasa nima bo'ladi")), /* @__PURE__ */ React.createElement("ul", { style: { margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10, color: "var(--ink-soft)", fontSize: 15, lineHeight: 1.5 } }, /* @__PURE__ */ React.createElement("li", null, munaText("\u2022 \u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u0434\u043E\u0433\u043E\u0432\u043E\u0440 \u0441 \u041E\u041E\u041E \xABMAERO\xBB \u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u043E\u0431\u043E\u0440\u043E\u0442 \u0447\u0435\u0440\u0435\u0437 Didox / \u042D\u0414\u041E.","• «MAERO» MChJ bilan rasmiy shartnoma va Didox / EDO orqali hujjat aylanishi.")), /* @__PURE__ */ React.createElement("li", null, munaText("\u2022 \u0414\u043E \u0441\u0442\u0430\u0440\u0442\u0430 \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u0435\u043C \u0430\u0434\u0440\u0435\u0441\u043D\u0443\u044E \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0443, KPI \u0438 \u043F\u0440\u0430\u0432\u0430 \u043D\u0430 UGC-\u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B.","• Ishga tushishdan oldin manzilli dastur, KPI va UGC materiallarga huquqlarni belgilaymiz.")), /* @__PURE__ */ React.createElement("li", null, munaText("\u2022 \u0424\u043E\u0442\u043E- \u0438 \u0432\u0438\u0434\u0435\u043E\u043E\u0442\u0447\u0451\u0442\u044B \u043F\u043E \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u044F\u043C, \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0430\u044F \u0437\u0430\u043C\u0435\u043D\u0430 \u0441\u043B\u043E\u0442\u0430 \u0438\u043B\u0438 \u0431\u043B\u043E\u0433\u0435\u0440\u0430 \u043F\u0440\u0438 \u0441\u0440\u044B\u0432\u0435 \u0441\u0440\u043E\u043A\u043E\u0432.","• Joylashtirishlar bo'yicha foto va video hisobotlar, muddat buzilganda slot yoki blogerni zaxira almashtirish.")))), /* @__PURE__ */ React.createElement("article", { className: "card", style: { padding: 28, border: "1.5px solid var(--ink)", borderRadius: 24, display: "flex", flexDirection: "column", gap: 14, background: "var(--cream-card)" } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--accent)", fontWeight: 700 } }, munaText("02 / \u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C","02 / Shaffoflik")), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 24, margin: 0, lineHeight: 1.15 } }, munaText("15% Open-Book \u0431\u0435\u0437 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043D\u0430\u0446\u0435\u043D\u043E\u043A","Yashirin ustamalarsiz 15% Open-Book")), /* @__PURE__ */ React.createElement("ul", { style: { margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10, color: "var(--ink-soft)", fontSize: 15, lineHeight: 1.5 } }, /* @__PURE__ */ React.createElement("li", null, munaText("\u2022 \u041A\u043B\u0438\u0435\u043D\u0442 \u0432\u0438\u0434\u0438\u0442 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u0441\u0447\u0435\u0442\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043E\u043A, OOH-\u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u0432 \u0438 \u0431\u043B\u043E\u0433\u0435\u0440\u043E\u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043E\u0442 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u0438.","• Mijoz maydonlar, OOH operatorlari va blogerlarning haqiqiy hisoblarini komissiyadan alohida ko'radi.")), /* @__PURE__ */ React.createElement("li", null, munaText("\u2022 \u0424\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044F 15% (\u0411\u0435\u0437 \u041D\u0414\u0421), \u0440\u0435\u043A\u043B\u0430\u043C\u043D\u044B\u0435 \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u044B \u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u044B \u0432\u0441\u0435\u0433\u0434\u0430 \u0443 \u043A\u043B\u0438\u0435\u043D\u0442\u0430.","• Qat'iy 15% komissiya (QQSsiz), reklama kabinetlari va kirish huquqlari har doim mijozda qoladi.")), /* @__PURE__ */ React.createElement("li", null, munaText("\u2022 \u041F\u0440\u0438 $3 000/\u043C\u0435\u0441 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044F $450/\u043C\u0435\u0441, \u043F\u0440\u0438 $5 000/\u043C\u0435\u0441 \u2014 $750/\u043C\u0435\u0441, \u043F\u0440\u0438 $10 000/\u043C\u0435\u0441 \u2014 $1 500/\u043C\u0435\u0441.","• Oyiga $3 000 budjetda komissiya $450/oy, $5 000 da — $750/oy, $10 000 da — $1 500/oy.")))), /* @__PURE__ */ React.createElement("article", { className: "card", style: { padding: 28, border: "1.5px solid var(--ink)", borderRadius: 24, display: "flex", flexDirection: "column", gap: 14, background: "var(--cream-card)" } }, /* @__PURE__ */ React.createElement("span", { className: "mono", style: { color: "var(--accent)", fontWeight: 700 } }, munaText("03 / \u0414\u043B\u044F \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u0430","03 / Rahbariyat uchun")), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 24, margin: 0, lineHeight: 1.15 } }, munaText("\u0421\u0432\u043E\u0434\u043A\u0430 \u0434\u043B\u044F \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u0441 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E\u043C","Rahbariyat bilan kelishish uchun qisqa ma'lumot")), /* @__PURE__ */ React.createElement("ul", { style: { margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10, color: "var(--ink-soft)", fontSize: 15, lineHeight: 1.5 } }, /* @__PURE__ */ React.createElement("li", null, munaText("\u2022 \u0413\u043E\u0442\u043E\u0432\u0430\u044F \u0432\u044B\u0436\u0438\u043C\u043A\u0430 \u0434\u043B\u044F CEO \u0438 \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0433\u043E \u0434\u0438\u0440\u0435\u043A\u0442\u043E\u0440\u0430: \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u044B \u0431\u044E\u0434\u0436\u0435\u0442\u043E\u0432, \u0440\u0430\u0441\u0447\u0451\u0442 \u0437\u0430 24\u201348 \u0447\u0430\u0441\u043E\u0432 \u0438 \u0440\u0435\u043A\u0432\u0438\u0437\u0438\u0442\u044B.","• CEO va moliya direktori uchun tayyor ma'lumot: budjet oraliqlari, 24–48 soatda hisob-kitob va rekvizitlar.")), /* @__PURE__ */ React.createElement("li", null, munaText("\u2022 \u042E\u0440\u043B\u0438\u0446\u043E: \u041E\u041E\u041E \xABMAERO\xBB, \u0418\u041D\u041D 310905670, \u042D\u0414\u041E Didox, \u0431\u0435\u0437 \u041D\u0414\u0421.","• Yuridik shaxs: «MAERO» MChJ, STIR 310905670, Didox EDO, QQSsiz."))), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: handleCopySummary,
        className: "btn lime",
        style: { marginTop: "auto", justifyContent: "center", padding: "14px 18px", fontSize: 14 }
      },
      copied ? munaText("\u0421\u0432\u043E\u0434\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u2713","Ma'lumot nusxalandi ✓") : munaText("\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0432\u043E\u0434\u043A\u0443 \u0434\u043B\u044F CEO/\u0444\u0438\u043D\u0434\u0438\u0440\u0430","CEO/moliya direktori uchun nusxalash")
    )))));
  }
  function FinalCTA() {
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", task: munaCityTask() });
    const clarifyOptions = [
      munaText("\u0422\u043E\u0447\u043D\u044B\u0439 \u0431\u044E\u0434\u0436\u0435\u0442","Aniq budjet"),
      munaText("\u0421\u0440\u043E\u043A\u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430","Ishga tushirish muddati"),
      munaText("\u041A\u0435\u0439\u0441\u044B \u0438 \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u0438","Loyihalar va kafolatlar"),
      munaText("\u0421\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0435 \u0441 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E\u043C / \u0442\u0435\u043D\u0434\u0435\u0440\u043E\u043C","Rahbariyat / tender bilan kelishish")
    ];
    const selectedFocus = Array.isArray(form.focus) ? form.focus : [];
    const toggleFocus = (option) => {
      setForm((prev) => {
        const current = Array.isArray(prev.focus) ? prev.focus : [];
        const next = current.includes(option) ? current.filter((item) => item !== option) : [...current, option];
        return { ...prev, focus: next };
      });
    };
    async function handleSubmit(e) {
      e.preventDefault();
      setSubmitting(true);
      setError("");
      try {
        await submitLeadForm(form, window.location.pathname);
        setSubmitted(true);
        setForm({ name: "", company: "", phone: "", email: "", task: "" });
      } catch (err) {
        setError(err instanceof Error ? err.message : munaText("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.","Arizani yuborib bo'lmadi. Keyinroq qayta urinib ko'ring."));
      } finally {
        setSubmitting(false);
      }
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(ConfidencePack, null), /* @__PURE__ */ React.createElement("section", { id: "contact", style: { paddingBottom: 60 } }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "card final-cta-card", style: {
      background: "var(--ink)",
      color: "var(--bg)",
      padding: "clamp(40px, 6vw, 80px)",
      position: "relative",
      overflow: "hidden"
    } }, /* @__PURE__ */ React.createElement("div", { style: {
      position: "absolute",
      top: -100,
      right: -100,
      width: 360,
      height: 360,
      borderRadius: 999,
      background: "var(--accent)",
      opacity: 0.3,
      border: "1.5px solid var(--bg)"
    } }), /* @__PURE__ */ React.createElement("div", { style: {
      position: "absolute",
      bottom: -80,
      left: -80,
      width: 220,
      height: 220,
      borderRadius: 999,
      background: "var(--accent-2)",
      opacity: 0.2,
      border: "1.5px solid var(--bg)"
    } }), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 56 }, className: "cta-grid" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 24 } }, /* @__PURE__ */ React.createElement("div", { className: "sec-eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pill solid", style: { borderColor: "var(--bg)", color: "var(--bg)" } }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), munaText(" 07 \u2014 \u041C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"," 07 · Keyingi qadam"))), /* @__PURE__ */ React.createElement("h2", { className: "display", style: { fontSize: "clamp(36px, 5vw, 72px)", margin: 0, color: "var(--bg)", lineHeight: 1.05 } }, munaText("\u0413\u043E\u0442\u043E\u0432\u044B \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0431\u0438\u0437\u043D\u0435\u0441 \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435?","O'zbekistonda reklamangizni kengaytirmoqchimisiz?")), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: 18, color: "rgba(255,255,255,0.78)", maxWidth: 480 } }, munaText("\u041E\u0431\u0441\u0443\u0434\u0438\u043C \u0440\u0435\u043A\u043B\u0430\u043C\u043D\u0443\u044E \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u044E \u0434\u043B\u044F \u0432\u0430\u0448\u0435\u0433\u043E \u0431\u0440\u0435\u043D\u0434\u0430 \u0432 \u0423\u0437\u0431\u0435\u043A\u0438\u0441\u0442\u0430\u043D\u0435: \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044E, \u0437\u0430\u0434\u0430\u0447\u0443, \u043A\u0430\u043D\u0430\u043B\u044B \u0438 \u0441\u0440\u043E\u043A\u0438.","Brendingiz auditoriyasi, vazifasi, reklama kanallari va muddatini muhokama qilamiz.")), /* @__PURE__ */ React.createElement("a", { href: "#contact", className: "btn lime final-cta-link", style: { alignSelf: "flex-start", marginTop: 8 } }, munaText("\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u0440\u0435\u043A\u043B\u0430\u043C\u043D\u0443\u044E \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u044E","Reklama kampaniyasini muhokama qilish"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")), /* @__PURE__ */ React.createElement("div", { style: {
      marginTop: 24,
      paddingTop: 24,
      borderTop: "1px solid rgba(255,255,255,0.18)",
      display: "flex",
      gap: 32,
      flexWrap: "wrap"
    } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { opacity: 0.6 } }, "Email"), /* @__PURE__ */ React.createElement("a", { href: "mailto:info@munamedia.me", style: { color: "var(--bg)", textDecoration: "none", fontSize: 18, fontWeight: 600 } }, "info@munamedia.me")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { opacity: 0.6 } }, munaText("\u0422\u0435\u043B\u0435\u0444\u043E\u043D","Telefon")), /* @__PURE__ */ React.createElement("a", { href: "tel:+998901381313", style: { color: "var(--bg)", textDecoration: "none", fontSize: 18, fontWeight: 600 } }, "+998 90 138 13 13")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { opacity: 0.6 } }, "Telegram"), /* @__PURE__ */ React.createElement("a", { href: "https://t.me/munamedia", style: { color: "var(--bg)", textDecoration: "none", fontSize: 18, fontWeight: 600 } }, "@munamedia")))), /* @__PURE__ */ React.createElement("div", { className: "contact-form-card", style: {
      background: "var(--bg)",
      color: "var(--ink)",
      border: "1.5px solid var(--bg)",
      borderRadius: 24,
      padding: 32,
      position: "relative"
    } }, !submitted ? /* @__PURE__ */ React.createElement("form", { onSubmit: handleSubmit, style: { display: "flex", flexDirection: "column", gap: 16 } }, /* @__PURE__ */ React.createElement(MunaLeadContactNotice, null), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "home-name", className: "mono", style: { color: "var(--muted)", display: "block", marginBottom: 8 } }, munaText("\u0418\u043C\u044F","Ismingiz")), /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "home-name",
        name: "name",
        autoComplete: "name",
        className: "input",
        placeholder: munaText("\u041A\u0430\u043C\u0438\u043B\u0430 \u0423\u0441\u043C\u0430\u043D\u043E\u0432\u0430","Ismingizni yozing"),
        value: form.name,
        onChange: (e) => setForm({ ...form, name: e.target.value }),
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "home-company", className: "mono", style: { color: "var(--muted)", display: "block", marginBottom: 8 } }, munaText("\u041A\u043E\u043C\u043F\u0430\u043D\u0438\u044F","Kompaniya")), /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "home-company",
        name: "company",
        autoComplete: "organization",
        className: "input",
        placeholder: "Brand Co.",
        value: form.company,
        onChange: (e) => setForm({ ...form, company: e.target.value }),
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }, className: "form-contact-grid" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "home-phone", className: "mono", style: { color: "var(--muted)", display: "block", marginBottom: 8 } }, munaText("\u0422\u0435\u043B\u0435\u0444\u043E\u043D *","Telefon *")), /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "home-phone",
        name: "phone",
        autoComplete: "tel",
        className: "input",
        type: "tel",
        placeholder: "+998 90 123 45 67",
        value: form.phone,
        onChange: (e) => setForm({ ...form, phone: e.target.value }),
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "home-email", className: "mono", style: { color: "var(--muted)", display: "block", marginBottom: 8 } }, "Email *"), /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "home-email",
        name: "email",
        autoComplete: "email",
        className: "input",
        type: "email",
        placeholder: "name@company.com",
        value: form.email,
        onChange: (e) => setForm({ ...form, email: e.target.value }),
        required: true
      }
    ))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "home-task", className: "mono", style: { color: "var(--muted)", display: "block", marginBottom: 8 } }, munaText("\u0417\u0430\u0434\u0430\u0447\u0430 & \u0411\u044E\u0434\u0436\u0435\u0442","Vazifa va budjet")), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        id: "home-task",
        name: "task",
        autoComplete: "off",
        className: "input",
        placeholder: munaText("\u0420\u0430\u0441\u0441\u043A\u0430\u0436\u0438\u0442\u0435 \u043E \u0431\u0440\u0435\u043D\u0434\u0435, \u0430\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u0438, \u0437\u0430\u0434\u0430\u0447\u0435 \u0438 \u0441\u0440\u043E\u043A\u0430\u0445 \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u0438.","Brend, auditoriya, vazifa va kampaniya muddatini yozing."),
        value: form.task,
        onChange: (e) => setForm({ ...form, task: e.target.value }),
        required: true
      }
    )), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", display: "block", marginBottom: 8 } }, munaText("\u0427\u0442\u043E \u0441\u0435\u0439\u0447\u0430\u0441 \u0432\u0430\u0436\u043D\u0435\u0435 \u0432\u0441\u0435\u0433\u043E \u043F\u0440\u043E\u044F\u0441\u043D\u0438\u0442\u044C?","Hozir nimani aniqlashtirish eng muhim?")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, clarifyOptions.map((option) => {
      const active = selectedFocus.includes(option);
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: option,
          type: "button",
          onClick: () => toggleFocus(option),
          "aria-pressed": active,
          style: {
            padding: "8px 13px",
            borderRadius: 999,
            border: "1.5px solid var(--ink)",
            background: active ? "var(--accent)" : "var(--bg)",
            color: active ? "var(--bg)" : "var(--ink)",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: active ? "2px 2px 0 0 var(--ink)" : "none",
            transition: "transform .15s ease, box-shadow .15s ease, background .15s ease",
            textAlign: "left"
          }
        },
        option
      );
    }))), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn", style: { justifyContent: "center", marginTop: 4 }, disabled: submitting }, submitting ? munaText("\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C...","Yuborilmoqda...") : munaText("\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0440\u0430\u0441\u0447\u0435\u0442","Hisob-kitob so'rash"), /* @__PURE__ */ React.createElement("span", { className: "arrow" }, "\u2192")), error && /* @__PURE__ */ React.createElement("div", { style: { color: "#b00020", fontSize: 13, textAlign: "center", fontWeight: 600 } }, error), /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--muted)", textAlign: "center", marginTop: 4, fontSize: 10 } }, munaText("\u041F\u0435\u0440\u0432\u0438\u0447\u043D\u044B\u0439 \u0440\u0430\u0441\u0447\u0435\u0442 \u0432\u044B\u0441\u044B\u043B\u0430\u0435\u043C \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 48 \u0447\u0430\u0441\u043E\u0432","Dastlabki hisob-kitob muddati brifdan keyin kelishiladi"))) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 16, alignItems: "center", textAlign: "center", padding: "12px 0" } }, /* @__PURE__ */ React.createElement("div", { style: {
      width: 68,
      height: 68,
      borderRadius: 999,
      background: "var(--accent)",
      border: "1.5px solid var(--ink)",
      display: "grid",
      placeItems: "center",
      fontSize: 30,
      color: "var(--bg)"
    } }, "\u2713"), /* @__PURE__ */ React.createElement("h3", { className: "display", style: { fontSize: 30, margin: 0 } }, munaText("\u0421\u0432\u044F\u0436\u0435\u043C\u0441\u044F \u0441 \u0432\u0430\u043C\u0438!","Siz bilan bog'lanamiz!")), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, color: "var(--ink-soft)", fontSize: 15, lineHeight: 1.5 } }, munaText("\u041E\u0442\u0432\u0435\u0447\u0430\u0435\u043C \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 15 \u043C\u0438\u043D\u0443\u0442 \u0432 \u0440\u0430\u0431\u043E\u0447\u0435\u0435 \u0432\u0440\u0435\u043C\u044F, \u0430 \u043F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043C\u0435\u0434\u0438\u0430\u043F\u043B\u0430\u043D \u0438 \u0441\u043C\u0435\u0442\u0443 15% Open-Book \u0433\u043E\u0442\u043E\u0432\u0438\u043C \u0437\u0430 24\u201348 \u0447\u0430\u0441\u043E\u0432.","Ish vaqtida 15 daqiqa ichida javob beramiz, dastlabki media reja va 15% Open-Book smetasini esa 24–48 soatda tayyorlaymiz.")), /* @__PURE__ */ React.createElement("div", { style: {
      width: "100%",
      textAlign: "left",
      border: "1.5px solid var(--ink)",
      borderRadius: 18,
      padding: 18,
      background: "var(--bg-2)",
      display: "flex",
      flexDirection: "column",
      gap: 8
    } }, /* @__PURE__ */ React.createElement("div", { className: "mono", style: { color: "var(--accent)", fontWeight: 700, fontSize: 11 } }, munaText("\u041F\u0435\u0440\u0432\u044B\u0439 \u0441\u043E\u0437\u0432\u043E\u043D \xB7 15\u201320 \u043C\u0438\u043D \u0431\u0435\u0437 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u044F","Birinchi qo'ng'iroq · bosimsiz 15–20 daqiqa")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.45 } }, munaText("1. \u0420\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u043C \u0437\u0430\u0434\u0430\u0447\u0443, \u043A\u0430\u043D\u0430\u043B\u044B \u0438 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F \u043F\u043E \u0441\u0440\u043E\u043A\u0430\u043C \u0431\u0435\u0437 \u043D\u0430\u0432\u044F\u0437\u0447\u0438\u0432\u044B\u0445 \u043F\u0440\u043E\u0434\u0430\u0436.","1. Vazifa, kanallar va muddat cheklovlarini ortiqcha sotuv bosimisiz tahlil qilamiz.")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.45 } }, munaText("2. \u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0432\u0438\u043B\u043A\u0443 \u0431\u044E\u0434\u0436\u0435\u0442\u0430, \u043C\u043E\u0434\u0435\u043B\u044C 15% Open-Book \u0438 \u0440\u0435\u043B\u0435\u0432\u0430\u043D\u0442\u043D\u044B\u0435 \u043A\u0435\u0439\u0441\u044B.","2. Budjet oralig'i, 15% Open-Book modeli va mos loyihalarni ko'rsatamiz.")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.45 } }, munaText("3. \u0424\u0438\u043A\u0441\u0438\u0440\u0443\u0435\u043C \u0444\u043E\u0440\u043C\u0430\u0442 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430 \u0441 \u041E\u041E\u041E \xABMAERO\xBB (\u0418\u041D\u041D 310905670, \u042D\u0414\u041E Didox).","3. «MAERO» MChJ (STIR 310905670, Didox EDO) bilan shartnoma shaklini belgilaymiz."))))))))));
  }
  function Footer() {
    return /* @__PURE__ */ React.createElement(MunaFooter, null);
  }
  Object.assign(window, { Hero, TopCases, Partners, WhyMuna, Services, Testimonials, FAQ, ConfidencePack, FinalCTA, Footer });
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
    React.useEffect(() => {
      if (window.location.hash) {
        const handleScroll = () => {
          const id = window.location.hash.substring(1);
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        };
        const timer = setTimeout(handleScroll, 400);
        return () => clearTimeout(timer);
      }
    }, []);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Nav, null), /* @__PURE__ */ React.createElement(Hero, { variant: t.heroLayout }), /* @__PURE__ */ React.createElement(TopCases, null), /* @__PURE__ */ React.createElement(Partners, null), /* @__PURE__ */ React.createElement(WhyMuna, null), /* @__PURE__ */ React.createElement(Services, null), /* @__PURE__ */ React.createElement(Testimonials, null), /* @__PURE__ */ React.createElement(FAQ, null), /* @__PURE__ */ React.createElement(FinalCTA, null), /* @__PURE__ */ React.createElement(Footer, null), /* @__PURE__ */ React.createElement(TweaksPanel, { title: "Tweaks" }, /* @__PURE__ */ React.createElement(TweakSection, { label: munaText("\u041F\u0430\u043B\u0438\u0442\u0440\u0430","Ranglar") }), /* @__PURE__ */ React.createElement(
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
    ), /* @__PURE__ */ React.createElement(TweakSection, { label: "Hero" }), /* @__PURE__ */ React.createElement(
      TweakRadio,
      {
        label: munaText("\u0411\u0435\u0439\u0434\u0436","Belgi"),
        value: t.heroLayout,
        options: [
          { value: "default", label: munaText("\u0421 \u0431\u0435\u0439\u0434\u0436\u0435\u043C","Belgili") },
          { value: "minimal", label: munaText("\u0411\u0435\u0437","Belgisiz") }
        ],
        onChange: (v) => setTweak("heroLayout", v)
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
