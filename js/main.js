(function () {
  "use strict";

  var rawRoot = document.body.getAttribute("data-root");
  var root = rawRoot === null || rawRoot === "" ? "" : rawRoot.replace(/\/?$/, "/");

  function path(rel) {
    return root + rel;
  }

  var navItems = [
    { href: "index.html", key: "home", label: "Главная" },
    { href: "services.html", key: "services", label: "Услуги" },
    { href: "doctors.html", key: "doctors", label: "Врачи" },
    { href: "pricing.html", key: "pricing", label: "Цены" },
    { href: "contact.html", key: "contact", label: "Контакты" },
  ];

  var activeKey = document.body.getAttribute("data-nav") || "home";

  function navClass(key) {
    return key === activeKey ? " is-active" : "";
  }

  var iconSearch =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>';
  var iconPin =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  var iconUser =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  function renderHeader() {
    var desktop = navItems
      .map(function (item) {
        var c = navClass(item.key).trim();
        var cls = c ? ' class="' + c + '"' : "";
        return "<a href=\"" + path(item.href) + "\"" + cls + ">" + item.label + "</a>";
      })
      .join("");

    var mobile = navItems
      .map(function (item) {
        return (
          '<a href="' +
          path(item.href) +
          '" class="nav-mobile-link' +
          navClass(item.key) +
          '">' +
          item.label +
          "</a>"
        );
      })
      .join("");

    return (
      '<header class="site-header">' +
      '<a href="#content" class="skip-link">Перейти к содержимому</a>' +
      '<div class="header-top">' +
      '<div class="wrap header-top__wrap">' +
      '<div class="header-top__locations">' +
      '<a class="header-top__loc" href="' +
      path("contact.html") +
      '">' +
      iconPin +
      " Центр</a>" +
      '<a class="header-top__loc" href="' +
      path("contact.html") +
      '">' +
      iconPin +
      " Сокольники</a>" +
      "</div>" +
      '<button type="button" class="header-top__search" aria-label="Поиск по сайту">' +
      iconSearch +
      "</button>" +
      '<div class="header-top__hours"><span>Пн–Вс</span> 9:00 – 21:00</div>' +
      '<a class="header-top__phone" href="tel:+74951234567">+7 (495) 123-45-67</a>' +
      '<div class="header-top__ctas">' +
      '<a class="btn btn--callback" href="' +
      path("contact.html") +
      '">Обратный звонок</a>' +
      '<a class="btn btn--online" href="' +
      path("contact.html") +
      '">Онлайн запись</a>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="header-main">' +
      '<div class="wrap site-header__inner">' +
      '<a class="logo" href="' +
      path("index.html") +
      '">Dental<span>Studio</span></a>' +
      '<nav class="nav-desktop" aria-label="Основное меню">' +
      desktop +
      "</nav>" +
      '<a class="header-patient" href="' +
      path("contact.html") +
      '">' +
      iconUser +
      " Я пациент</a>" +
      '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav-mobile" aria-label="Открыть меню">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>' +
      "</button>" +
      "</div>" +
      "</div>" +
      '<nav id="nav-mobile" class="nav-mobile" aria-label="Мобильное меню" hidden>' +
      mobile +
      '<a class="btn btn--callback" style="width:100%;margin-top:.5rem;justify-content:center" href="' +
      path("contact.html") +
      '">Обратный звонок</a>' +
      '<a class="btn btn--online" style="width:100%;margin-top:.5rem;justify-content:center" href="' +
      path("contact.html") +
      '">Онлайн запись</a>' +
      "</nav>" +
      "</header>"
    );
  }

  function renderFooter() {
    return (
      '<footer class="site-footer site-footer--pro">' +
      '<div class="footer-pro-top wrap">' +
      '<div class="footer-pro-brand">' +
      '<p class="footer-title footer-title--pro">Dental<span class="footer-title__accent">Studio</span></p>' +
      '<p class="footer-tagline">Клиника полного цикла в Москве: терапия, ортодонтия, имплантация.</p>' +
      '<div class="footer-pro-contact-row">' +
      '<a class="footer-pro-contact-pill" href="tel:+74951234567">' +
      '<span class="footer-pro-contact-pill__icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>' +
      "<span><small>Телефон</small>+7 (495) 123-45-67</span></a>" +
      '<a class="footer-pro-contact-pill" href="mailto:hello@dentalstudio.ru">' +
      '<span class="footer-pro-contact-pill__icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>' +
      "<span><small>E-mail</small>hello@dentalstudio.ru</span></a>" +
      "</div>" +
      "</div>" +
      '<div class="footer-pro-newsletter">' +
      "<p class=\"footer-pro-newsletter__title\">Новостная рассылка</p>" +
      '<form class="footer-pro-newsletter__form" id="footer-newsletter-form" action="#" method="post">' +
      '<label class="visually-hidden" for="footer-email">E-mail</label>' +
      '<input id="footer-email" name="email" type="email" required placeholder="Введите ваш e-mail" autocomplete="email" />' +
      '<button type="submit" class="btn btn--primary">Подписаться</button>' +
      "</form>" +
      '<p class="footer-pro-newsletter__ok" id="footer-newsletter-ok" hidden>Спасибо за подписку!</p>' +
      "</div>" +
      "</div>" +
      '<div class="footer-pro-links wrap">' +
      '<div class="footer-pro-col"><p class="footer-pro-col__h">Услуги</p><ul>' +
      '<li><a href="' +
      path("services/therapy.html") +
      '">Терапия</a></li>' +
      '<li><a href="' +
      path("services/orthodontics.html") +
      '">Ортодонтия</a></li>' +
      '<li><a href="' +
      path("services/implant.html") +
      '">Имплантация</a></li>' +
      "</ul></div>" +
      '<div class="footer-pro-col"><p class="footer-pro-col__h">Клиника</p><ul>' +
      '<li><a href="' +
      path("doctors.html") +
      '">Врачи</a></li>' +
      '<li><a href="' +
      path("pricing.html") +
      '">Цены</a></li>' +
      '<li><a href="' +
      path("contact.html") +
      '">Контакты</a></li>' +
      "</ul></div>" +
      '<div class="footer-pro-col"><p class="footer-pro-col__h">Информация</p><ul>' +
      '<li><a href="' +
      path("index.html") +
      '">Главная</a></li>' +
      '<li><a href="' +
      path("services.html") +
      '">Все услуги</a></li>' +
      "</ul></div>" +
      '<div class="footer-pro-social">' +
      '<a href="#" class="footer-social" aria-label="ВКонтакте">VK</a>' +
      '<a href="#" class="footer-social" aria-label="Telegram">TG</a>' +
      '<a href="#" class="footer-social" aria-label="WhatsApp">WA</a>' +
      "</div>" +
      "</div>" +
      '<div class="footer-pro-addresses wrap">' +
      '<div class="footer-pro-address"><span class="footer-pro-address__icon" aria-hidden="true">' +
      iconPin +
      "</span><div><strong>Центр</strong><br/>ул. Примерная, д. 10</div></div>" +
      '<div class="footer-pro-address"><span class="footer-pro-address__icon" aria-hidden="true">' +
      iconPin +
      "</span><div><strong>Сокольники</strong><br/>ежедневно 9:00 – 21:00</div></div>" +
      "</div>" +
      '<div class="site-footer__bottom">' +
      '<div class="site-footer__bottom-inner wrap footer-pro-legal">' +
      "<p>© " +
      new Date().getFullYear() +
      ' DentalStudio. Информация носит справочный характер и не является публичной офертой.</p>' +
      '<p class="footer-pro-warning">Имеются противопоказания. Проконсультируйтесь со специалистом.</p>' +
      "</div>" +
      "</div>" +
      "</footer>"
    );
  }

  function injectFab() {
    if (document.getElementById("fab-dock")) return;
    var dock = document.createElement("div");
    dock.id = "fab-dock";
    dock.className = "fab-dock";
    dock.setAttribute("aria-label", "Быстрая связь");
    dock.innerHTML =
      '<a class="fab fab--accent" href="' +
      path("contact.html") +
      '" title="Написать клинике" aria-label="Чат с клиникой"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></a>' +
      '<a class="fab fab--telegram" href="https://t.me/" target="_blank" rel="noopener noreferrer" title="Telegram" aria-label="Telegram"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg></a>' +
      '<a class="fab fab--whatsapp" href="https://wa.me/74951234567" target="_blank" rel="noopener noreferrer" title="WhatsApp" aria-label="WhatsApp"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>';
    document.body.appendChild(dock);
  }

  var headerEl = document.getElementById("site-header");
  var footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.innerHTML = renderHeader();
  if (footerEl) footerEl.innerHTML = renderFooter();

  injectFab();

  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("nav-mobile");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      if (open) mobileNav.removeAttribute("hidden");
      else mobileNav.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        mobileNav.classList.remove("is-open");
        mobileNav.setAttribute("hidden", "");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Открыть меню");
      }
    });
  }

  var form = document.getElementById("contact-form");
  if (form) {
    var success = document.getElementById("form-success");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (success) {
        success.classList.add("is-visible");
        success.textContent =
          "Спасибо! Заявка принята — администратор свяжется с вами в рабочее время.";
      }
      form.reset();
    });
  }

  var nw = document.getElementById("footer-newsletter-form");
  var nwOk = document.getElementById("footer-newsletter-ok");
  if (nw && nwOk) {
    nw.addEventListener("submit", function (e) {
      e.preventDefault();
      nwOk.hidden = false;
      nw.reset();
    });
  }

  requestAnimationFrame(function () {
    document.body.classList.add("is-loaded");
  });
})();
