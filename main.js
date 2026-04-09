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
      '<div class="site-header__inner">' +
      '<a class="logo" href="' +
      path("index.html") +
      '"><span>DentalStudio</span></a>' +
      '<nav class="nav-desktop" aria-label="Основное меню">' +
      desktop +
      "</nav>" +
      '<a class="btn btn--primary header-cta" href="' +
      path("contact.html") +
      '">Записаться</a>' +
      '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav-mobile" aria-label="Открыть меню">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>' +
      "</button>" +
      "</div>" +
      '<nav id="nav-mobile" class="nav-mobile" aria-label="Мобильное меню" hidden>' +
      mobile +
      '<a class="btn btn--primary" href="' +
      path("contact.html") +
      '">Записаться</a>' +
      "</nav>" +
      "</header>"
    );
  }

  function renderFooter() {
    return (
      '<footer class="site-footer">' +
      '<div class="site-footer__grid wrap">' +
      '<div>' +
      '<p class="footer-title">DentalStudio</p>' +
      '<p class="footer-text">Современная стоматология в спокойной атмосфере: точная диагностика, бережное лечение и заботливая команда.</p>' +
      "</div>" +
      '<div>' +
      '<p class="footer-heading">Навигация</p>' +
      '<ul class="footer-links">' +
      '<li><a href="' +
      path("services.html") +
      '">Услуги</a></li>' +
      '<li><a href="' +
      path("doctors.html") +
      '">Врачи</a></li>' +
      '<li><a href="' +
      path("pricing.html") +
      '">Цены</a></li>' +
      '<li><a href="' +
      path("contact.html") +
      '">Контакты</a></li>' +
      "</ul>" +
      "</div>" +
      '<div>' +
      '<p class="footer-heading">Связь</p>' +
      '<ul class="footer-contact">' +
      '<li><svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>г. Москва, ул. Примерная, д. 10, эт. 3</span></li>' +
      '<li><svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><a href="tel:+74951234567">+7 (495) 123-45-67</a></li>' +
      '<li><svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><a href="mailto:hello@dentalstudio.ru">hello@dentalstudio.ru</a></li>' +
      "</ul>" +
      "</div>" +
      "</div>" +
      '<div class="site-footer__bottom">' +
      '<div class="site-footer__bottom-inner">' +
      "<p>© " +
      new Date().getFullYear() +
      " DentalStudio. Все права защищены.</p>" +
      "<p>Информация на сайте не является публичной офертой.</p>" +
      "</div>" +
      "</div>" +
      "</footer>"
    );
  }

  var headerEl = document.getElementById("site-header");
  var footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.innerHTML = renderHeader();
  if (footerEl) footerEl.innerHTML = renderFooter();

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

  requestAnimationFrame(function () {
    document.body.classList.add("is-loaded");
  });
})();
