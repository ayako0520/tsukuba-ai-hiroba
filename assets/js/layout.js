// つくばAI学びの広場 共通ヘッダー/フッター/下書きバナー（DESIGN.md 8-1, 8-2）
// file:// でも動くよう、通常の<script defer>で読み込む。ES Modules不使用。
(function () {
  "use strict";

  function safeUrl(url) {
    if (!url) return "";
    if (/^https?:\/\//i.test(url)) return url;
    if (/^mailto:/i.test(url)) return url;
    if (/^[a-zA-Z0-9_\-./#?=&]+$/.test(url)) return url; // 相対パス
    return "";
  }

  var TAM = window.TAM_DATA || {};
  var site = TAM.site || {};
  var page = document.body.getAttribute("data-page") || "";

  // ---- 下書きバナー・noindex ----
  if (site.draft) {
    var banner = document.createElement("div");
    banner.className = "draft-banner";
    banner.setAttribute("role", "status");
    banner.textContent = "下書き（公開前）プレビューです。このページはまだ検索エンジンに登録されません。";
    document.body.insertBefore(banner, document.body.firstChild);

    var meta = document.createElement("meta");
    meta.setAttribute("name", "robots");
    meta.setAttribute("content", "noindex,nofollow");
    document.head.appendChild(meta);
  }

  // ---- ナビ項目 ----
  var navItems = [
    { key: "index", href: "index.html", label: "ホーム" },
    { key: "events", href: "events.html", label: "イベント" },
    { key: "works", href: "works.html", label: "できたもの" },
    { key: "about", href: "about.html", label: "私たちについて" }
  ];
  var profileEnabled = !site.pages || !site.pages.profile || site.pages.profile.enabled !== false;
  if (profileEnabled) {
    navItems.push({ key: "profile", href: "profile.html", label: "プロフィール" });
  }
  var onlineEnabled = !site.pages || !site.pages.online || site.pages.online.enabled !== false;

  // ---- ヘッダー ----
  var headerRoot = document.getElementById("site-header");
  if (headerRoot) {
    var header = document.createElement("div");
    header.className = "container";

    var logo = document.createElement("a");
    logo.href = "index.html";
    logo.className = "site-logo";
    var logoImg = document.createElement("img");
    logoImg.src = "favicon.svg";
    logoImg.alt = "";
    logoImg.className = "logo-mark";
    logo.appendChild(logoImg);
    var logoText = document.createElement("span");
    logoText.textContent = site.siteName || "つくばAI学びの広場";
    logo.appendChild(logoText);
    header.appendChild(logo);

    var toggle = document.createElement("button");
    toggle.className = "nav-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "site-nav");
    toggle.setAttribute("aria-label", "メニューを開く");
    toggle.innerHTML = '<span class="bar"></span><span class="bar"></span><span class="bar"></span>';
    header.appendChild(toggle);

    var nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.id = "site-nav";
    nav.setAttribute("aria-label", "グローバルナビゲーション");
    var ul = document.createElement("ul");
    navItems.forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      if (item.key === page) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      ul.appendChild(li);
    });
    var ctaLi = document.createElement("li");
    var ctaA = document.createElement("a");
    ctaA.href = "join.html";
    ctaA.className = "btn btn-primary";
    ctaA.textContent = "参加する";
    if (page === "join") ctaA.setAttribute("aria-current", "page");
    ctaLi.appendChild(ctaA);
    ul.appendChild(ctaLi);
    nav.appendChild(ul);
    header.appendChild(nav);

    headerRoot.appendChild(header);

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "メニューを開く");
        toggle.focus();
      }
    });
  }

  // ---- フッター ----
  var footerRoot = document.getElementById("site-footer");
  if (footerRoot) {
    var wrap = document.createElement("div");
    wrap.className = "container footer-grid";

    var col1 = document.createElement("div");
    var h = document.createElement("p");
    h.style.fontWeight = "700";
    h.textContent = site.siteName || "つくばAI学びの広場";
    col1.appendChild(h);
    var note = document.createElement("p");
    note.className = "footer-note";
    note.textContent = "会場・活動拠点：" + ((site.venue && site.venue.name) || "fermi cafe") + "（現在の主な会場）。主催・参加費・申込条件は、各イベントの案内ページ（Peatixなど）でご確認ください。";
    col1.appendChild(note);
    wrap.appendChild(col1);

    var col2 = document.createElement("nav");
    col2.className = "footer-nav";
    col2.setAttribute("aria-label", "フッターナビゲーション");
    var fUl = document.createElement("ul");
    var footerLinks = navItems.slice();
    if (onlineEnabled) {
      footerLinks.splice(2, 0, { key: "online", href: "online.html", label: "オンライン勉強会のご紹介" });
    }
    footerLinks.push({ key: "join", href: "join.html", label: "参加・お問い合わせ" });
    footerLinks.forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;
      li.appendChild(a);
      fUl.appendChild(li);
    });
    col2.appendChild(fUl);
    wrap.appendChild(col2);

    var col3 = document.createElement("div");
    var contact = site.contact || {};
    var snsList = [];
    if (contact.instagram) snsList.push({ label: "Instagram", url: contact.instagram });
    if (contact.x) snsList.push({ label: "X", url: contact.x });
    (contact.other || []).forEach(function (o) { if (o && o.url) snsList.push(o); });
    if (snsList.length) {
      var snsNav = document.createElement("nav");
      snsNav.className = "footer-sns";
      snsNav.setAttribute("aria-label", "SNS");
      var sUl = document.createElement("ul");
      snsList.forEach(function (s) {
        var url = safeUrl(s.url);
        if (!url) return;
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = (s.label || "SNS") + "（外部サイトが開きます）";
        li.appendChild(a);
        sUl.appendChild(li);
      });
      snsNav.appendChild(sUl);
      col3.appendChild(snsNav);
    }
    wrap.appendChild(col3);

    footerRoot.appendChild(wrap);

    var bottom = document.createElement("div");
    bottom.className = "container footer-bottom";
    bottom.textContent = "© " + (site.siteName || "つくばAI学びの広場");
    footerRoot.appendChild(bottom);
  }

  window.TAM_LAYOUT = { safeUrl: safeUrl, navItems: navItems, onlineEnabled: onlineEnabled, profileEnabled: profileEnabled };
})();
