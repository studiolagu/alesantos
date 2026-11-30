(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

  /* cores */
  var rs = document.documentElement.style;
  if (S.colors) {
    if (S.colors.bg) rs.setProperty("--bg", S.colors.bg);
    if (S.colors.surface) rs.setProperty("--surface", S.colors.surface);
    if (S.colors.ink) rs.setProperty("--ink", S.colors.ink);
    if (S.colors.muted) rs.setProperty("--muted", S.colors.muted);
    if (S.colors.accent) rs.setProperty("--accent", S.colors.accent);
  }

  /* marca, hero e links */
  $$("[data-brand-logo]").forEach(function (e) {
    var l = S.logoLight || S.logo;
    if (l) {
      e.innerHTML = '<img src="' + l + '" alt="' + esc(S.brandFull) + '">';
      e.classList.add("has-img");
      e.setAttribute("aria-label", S.brandFull);
    } else {
      e.textContent = S.brand;
    }
  });

  if (S.favicon) {
    var fv = document.querySelector('link[rel="icon"]');
    if (fv) { fv.href = S.favicon; fv.type = "image/png"; }
  }

  if (S.heroHeadline && $("#heroHeadline")) {
    $("#heroHeadline").innerHTML = S.heroHeadline;
  }

  $$("[data-brand-full]").forEach(function (e) { e.textContent = S.brandFull; });
  $$("[data-city]").forEach(function (e) { e.textContent = S.city + ", " + S.state; });
  $("#year").textContent = new Date().getFullYear();

  var wa = "https://wa.me/" + S.contact.whatsapp;
  function waLink(msg) { return wa + (msg ? "?text=" + encodeURIComponent(msg) : ""); }

  $("#waFloat").href = waLink("Olá! Vim pelo site e gostaria de pedir um orçamento.");
  $("#fWa").href = waLink("Olá! Vim pelo site e gostaria de pedir um orçamento.");
  $("#fWa").textContent = "WhatsApp " + S.contact.whatsappLabel;
  $("#fIg").href = "https://instagram.com/" + S.contact.instagram;
  $("#fIg").textContent = "@" + S.contact.instagram;
  $("#fLoc").textContent = S.serviceArea;

  var heroEl = $("#heroImg"), mq = window.matchMedia("(max-width:700px)");
  function setHero() {
    var mob = mq.matches;
    var u = (mob && S.heroImageMobile) || S.heroImage;
    if (u) heroEl.style.backgroundImage = 'url("' + u + '")';
    heroEl.style.backgroundPosition = (mob ? S.heroPositionMobile : S.heroPosition) || "center";
  }
  setHero();
  if (mq.addEventListener) mq.addEventListener("change", setHero);

  if (S.aboutImage && $("#aboutImg")) {
    $("#aboutImg").style.backgroundImage = 'url("' + S.aboutImage + '")';
  }

  $("#ld-json").textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Photographer",
    name: S.brandFull,
    description: S.tagline,
    areaServed: S.region,
    address: { "@type": "PostalAddress", addressLocality: S.city, addressRegion: S.state, addressCountry: "BR" },
    telephone: "+" + S.contact.whatsapp,
    sameAs: ["https://instagram.com/" + S.contact.instagram]
  });

  /* menu mobile */
  var burger = $("#burger"), links = $("#navLinks");
  function closeMenu() { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var o = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  });
  $$("a", links).forEach(function (a) { a.addEventListener("click", closeMenu); });

  /* portfólio + filtros na ordem de prioridade */
  var cats = S.categories, catMap = {};
  cats.forEach(function (c) { catMap[c.id] = c.label; });

  var current = "all", visible = [];
  var filters = $("#filters");

  function mkFilter(id, label) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", id === current);
    b.textContent = label;
    b.dataset.id = id;
    b.addEventListener("click", function () {
      current = id;
      renderGrid();
      $$("button", filters).forEach(function (x) {
        x.setAttribute("aria-selected", x.dataset.id === current);
      });
    });
    filters.appendChild(b);
  }

  mkFilter("all", "Todos");
  cats.forEach(function (c) { mkFilter(c.id, c.short || c.label); });

  function renderGrid() {
    visible = S.portfolio.filter(function (p) {
      return current === "all" ? p.featured !== false : p.cat === current;
    });
    var g = $("#grid");
    g.innerHTML = "";
    visible.forEach(function (p, n) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "card";
      b.style.animationDelay = (n * 45) + "ms";
      b.innerHTML =
        '<img src="' + (p.thumb || p.src) + '" alt="' + esc(p.title + " — " + (catMap[p.cat] || "") + " em Lages, SC") + '" loading="lazy" decoding="async">' +
        '<span class="cap"><b>' + esc(p.title) + '</b><span>' + esc(p.subtitle || catMap[p.cat] || "") + '</span></span>';
      b.addEventListener("click", function () { openLb(n); });
      g.appendChild(b);
    });
  }
  renderGrid();

  /* lightbox */
  var lb = $("#lb"), idx = 0, lastFocus;
  function showLb() {
    var p = visible[idx];
    $("#lbImg").src = p.src;
    $("#lbImg").alt = p.title + " — " + (catMap[p.cat] || "");
    $("#lbCap").textContent = p.title + (p.subtitle ? " · " + p.subtitle : "");
  }
  function openLb(i) {
    idx = i;
    lastFocus = document.activeElement;
    showLb();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lbClose").focus();
  }
  function closeLb() {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function step(d) { idx = (idx + d + visible.length) % visible.length; showLb(); }

  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", function () { step(-1); });
  $("#lbNext").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  $("#lbFull").addEventListener("click", function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (lb.requestFullscreen) lb.requestFullscreen();
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  var tx = 0;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    var d = e.changedTouches[0].clientX - tx;
    if (Math.abs(d) > 50) step(d > 0 ? -1 : 1);
  });

  /* formulário completo -> WhatsApp */
  var form = $("#quoteForm"), status = $("#formStatus");
  $("#f-data").min = new Date().toISOString().slice(0, 10);
  $("#f-whats").addEventListener("input", function (e) {
    var d = e.target.value.replace(/\D/g, "").slice(0, 11), o = d;
    if (d.length > 6) o = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length > 10 ? 7 : 6) + "-" + d.slice(d.length > 10 ? 7 : 6);
    else if (d.length > 2) o = "(" + d.slice(0, 2) + ") " + d.slice(2);
    e.target.value = o;
  });

  function setErr(name, msg) {
    var f = form.elements[name].closest(".field");
    f.classList.toggle("invalid", !!msg);
    $('.err[data-for="' + name + '"]', form).textContent = msg || "";
  }

  function validate() {
    var v = function (n) { return form.elements[n].value.trim(); }, ok = true;
    var rules = {
      nome: function () { return v("nome").length < 2 ? "Informe seu nome." : ""; },
      email: function () { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email")) ? "" : "Informe um e-mail válido."; },
      whats: function () { var l = v("whats").replace(/\D/g, "").length; return (l === 10 || l === 11) ? "" : "Informe DDD + número (ex.: 49 90000-0000)."; },
      tipo: function () { return v("tipo") ? "" : "Selecione o tipo de fotografia."; },
      local: function () { return v("local").length < 2 ? "Informe o local do ensaio ou evento." : ""; },
      data: function () { var d = v("data"); return (d && d < form.elements.data.min) ? "Escolha uma data futura." : ""; }
    };
    Object.keys(rules).forEach(function (k) {
      var m = rules[k]();
      setErr(k, m);
      if (m) ok = false;
    });
    return ok;
  }

  $$("input,select", form).forEach(function (el) {
    el.addEventListener("blur", function () { if (el.value || el.required) validate(); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "form-status full";
    if (!validate()) {
      status.textContent = "Confira os campos destacados e tente novamente.";
      status.classList.add("bad");
      var f = $(".invalid input, .invalid select", form);
      if (f) f.focus();
      return;
    }
    var g = function (n) { return form.elements[n].value.trim(); };
    var d = g("data");
    if (d) { var p = d.split("-"); d = p[2] + "/" + p[1] + "/" + p[0]; }
    var msg =
      "Olá! Gostaria de solicitar um orçamento.\n\n" +
      "*Nome:* " + g("nome") + "\n" +
      "*E-mail:* " + g("email") + "\n" +
      "*WhatsApp:* " + g("whats") + "\n" +
      "*Tipo de fotografia:* " + g("tipo") + "\n" +
      "*Data prevista:* " + (d || "A definir") + "\n" +
      "*Local:* " + g("local") +
      (g("msg") ? "\n*Detalhes:* " + g("msg") : "");
    var url = waLink(msg);
    status.innerHTML = 'Tudo certo! Abrimos o WhatsApp com seus dados. Se não abrir, <a href="' + url + '" target="_blank" rel="noopener"><u>clique aqui</u></a>.';
    status.classList.add("ok");
    window.open(url, "_blank", "noopener");
    form.reset();
  });

  /* reveal */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
      });
    }, { threshold: .12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });

    var secs = $$("main section[id]");
    var ao = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) {
          $$(".nav-links a").forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + x.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { ao.observe(s); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
