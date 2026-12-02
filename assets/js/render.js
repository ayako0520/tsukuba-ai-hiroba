// つくばAI学びの広場 データ描画（DESIGN.md 8-4）
// events.js / works.js / series.js / portfolio.js を読み、各ページのデータ領域だけを描画する。
(function () {
  "use strict";
  var TAM = window.TAM_DATA || {};
  var events = TAM.events || [];
  var works = TAM.works || [];
  var resources = TAM.resources || [];
  var seriesList = TAM.series || [];
  var site = TAM.site || {};
  var safeUrl = (window.TAM_LAYOUT && window.TAM_LAYOUT.safeUrl) || function (u) { return u || ""; };
  var page = document.body.getAttribute("data-page") || "";
  var WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

  var CHAKO = {
    1: { file: "chako-wave.png", label: "手を振っている" },
    2: { file: "chako-think.png", label: "考えている" },
    3: { file: "chako-blank.png", label: "きょとんとしている" },
    4: { file: "chako-point.png", label: "指し棒を持っている" },
    5: { file: "chako-ok.png", label: "OK!のポーズをしている" },
    6: { file: "chako-surprise.png", label: "驚いている" }
  };

  // ---------- 日付ユーティリティ ----------
  function parseDate(str) {
    if (!str) return null;
    var parts = str.split("-").map(Number);
    return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  }
  function todayStart() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }
  function displayDateFor(ev) {
    if (ev.displayDate) return ev.displayDate;
    var d = parseDate(ev.date);
    if (!d) return "";
    if (ev.datePrecision === "day") {
      return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日（" + WEEKDAYS[d.getDay()] + "）";
    }
    return d.getFullYear() + "年" + (d.getMonth() + 1) + "月";
  }
  function isoDateTime(ev) {
    if (!ev.date) return "";
    if (ev.time) {
      var start = ev.time.split("-")[0];
      return ev.date + "T" + start + ":00+09:00";
    }
    return ev.date;
  }

  // ---------- 小さな部品 ----------
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function buildChako(pose, sizeVar, messages, opts) {
    opts = opts || {};
    var info = CHAKO[pose] || CHAKO[1];
    var wrap = el("div", "chako-bubble-wrap");
    var sticker = el("div", "chako-sticker");
    var img = document.createElement("img");
    img.className = "chako-img chako-rotate-" + ((pose % 3) + 1);
    img.src = "assets/chako/" + info.file;
    img.style.width = "var(" + sizeVar + ")";
    img.style.height = "auto";
    img.alt = opts.alt || "";
    sticker.appendChild(img);
    wrap.appendChild(sticker);
    if (messages && messages.length) {
      messages.forEach(function (msg) {
        var bubble = el("div", "chako-bubble");
        var label = el("span", "chako-label", "チャコちゃん：");
        bubble.appendChild(label);
        bubble.appendChild(document.createTextNode(msg));
        wrap.appendChild(bubble);
      });
    }
    return wrap;
  }

  var ICON_PIN = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2C8 2 5 5 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-4-3-7-7-7z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9" r="2.4" fill="currentColor"/></svg>';
  var ICON_MONITOR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function modeTag(ev) {
    if (!ev.mode) return null;
    var span = el("span");
    if (ev.mode === "対面") {
      span.className = "tag-mode tag-onsite";
      span.innerHTML = ICON_PIN + "<span>対面</span>";
    } else if (ev.mode === "オンライン") {
      span.className = "tag-mode tag-online";
      span.innerHTML = ICON_MONITOR + "<span>オンライン（紹介制）</span>";
    } else {
      return null;
    }
    return span;
  }

  function statusBadge(ev) {
    var map = {
      planned: ["badge-planned", "予定"],
      done: ["badge-done", "実施済み"],
      tbc: ["badge-tbc", "詳細を確認中"]
    };
    var v = map[ev.status];
    if (!v) return null;
    return el("span", "badge " + v[0], v[1]);
  }

  function applyState(ev) {
    if (!ev.apply || ev.apply.method === "none" || !ev.apply.url) return "none";
    if (ev.apply.deadline) {
      var d = parseDate(ev.apply.deadline);
      d.setHours(23, 59, 59, 999);
      if (new Date() > d) return "closed";
    }
    return "open";
  }

  function detailRow(label, value) {
    if (!value) return null;
    var row = el("p", "small-note");
    var strong = el("span", null, label + "：");
    strong.style.fontWeight = "700";
    row.appendChild(strong);
    row.appendChild(document.createTextNode(value));
    return row;
  }

  // ---------- イベントカード ----------
  function buildEventCard(ev, opts) {
    opts = opts || {};
    var card = el("article", "card event-card");
    card.id = "event-" + ev.id;

    if (ev.status === "tbc") {
      // 許可リスト方式：date・title 以外を描画しない（3-5）
      var badgeRow = el("div", "badge-row");
      badgeRow.appendChild(statusBadge(ev));
      card.appendChild(badgeRow);
      card.appendChild(el("p", "small-note", displayDateFor(ev)));
      card.appendChild(el("h3", null, ev.title));
      card.appendChild(el("p", null, "この回の詳細は、確認でき次第お知らせします。"));
      return card;
    }

    var badgeRow2 = el("div", "badge-row");
    var dt = el("time", "small-note");
    dt.setAttribute("datetime", ev.date || "");
    dt.textContent = displayDateFor(ev) + (ev.time ? "　" + ev.time : "");
    card.appendChild(dt);

    var sBadge = statusBadge(ev);
    if (sBadge) badgeRow2.appendChild(sBadge);
    var mTag = modeTag(ev);
    if (mTag) badgeRow2.appendChild(mTag);
    var aState = applyState(ev);
    if (ev.status === "planned" && aState === "open") {
      badgeRow2.appendChild(el("span", "badge badge-open", "受付中"));
    }
    card.appendChild(badgeRow2);

    card.appendChild(el("h3", null, ev.title));

    if (ev.status === "planned" && !ev.time) {
      card.appendChild(el("p", "small-note", "開始時刻は、決まり次第お知らせします。"));
    }

    var orgLine = [];
    if (ev.organizer) orgLine.push((site.labels && site.labels.organizer || "主催") + "：" + ev.organizer);
    if (ev.instructor && ev.mode !== "オンライン") orgLine.push("講師：" + ev.instructor);
    if (orgLine.length) card.appendChild(el("p", "small-note", orgLine.join(" ／ ")));

    [
      detailRow("対象", ev.audience),
      detailRow("内容", ev.summary),
      detailRow("使用AI", (ev.ais && ev.ais.length) ? ev.ais.join("・") : ""),
      detailRow("場所", ev.mode === "対面" ? ev.venue : ""),
      detailRow("持ち物", ev.bring),
      detailRow("定員", ev.capacity ? ev.capacity + "名" : ""),
      detailRow("参加費", ev.fee),
      detailRow("申込締切", ev.apply && ev.apply.deadline ? displayDateFor({ date: ev.apply.deadline, datePrecision: "day" }) : "")
    ].forEach(function (row) { if (row) card.appendChild(row); });

    // ボタン
    if (ev.apply && ev.apply.method !== "none") {
      var btnRow = el("div", "btn-row");
      if (aState === "open") {
        var applyUrl = safeUrl(ev.apply.url);
        if (applyUrl) {
          var a1 = document.createElement("a");
          a1.href = applyUrl;
          a1.className = "btn btn-primary";
          a1.target = "_blank";
          a1.rel = "noopener noreferrer";
          a1.textContent = (ev.apply.label || "申し込む") + "（外部サイトが開きます）";
          btnRow.appendChild(a1);
        }
      } else if (aState === "closed") {
        btnRow.appendChild(el("span", "badge badge-closed", "受付は終了しました"));
      }
      var announceUrl = ev.announce && safeUrl(ev.announce.url);
      if (announceUrl) {
        var a2 = document.createElement("a");
        a2.href = announceUrl;
        a2.className = "btn btn-secondary";
        a2.target = "_blank";
        a2.rel = "noopener noreferrer";
        a2.textContent = (ev.announce.label || "告知ページ") + "（外部サイトが開きます）";
        btnRow.appendChild(a2);
      }
      if (btnRow.childNodes.length) card.appendChild(btnRow);
      else if (ev.status === "planned" && !ev.apply.url && !(ev.announce && ev.announce.url)) {
        card.appendChild(el("p", "small-note", "申込方法は、決まり次第お知らせします。"));
      }
    }

    if (ev.infoAsOf) {
      var d = parseDate(ev.infoAsOf);
      var asOfText = "掲載内容は" + d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日時点です。最新の情報は告知ページをご確認ください。";
      card.appendChild(el("p", "caption", asOfText));
    }

    if (ev.status === "done" && ev.report && ev.report.text) {
      var reportBox = el("div", "stack");
      reportBox.id = "report-" + ev.id;
      reportBox.style.marginTop = "1em";
      var pTag = el("p", null, ev.report.text);
      reportBox.appendChild(pTag);
      if (ev.report.points && ev.report.points.length) {
        var ptUl = document.createElement("ul");
        ev.report.points.forEach(function (pt) { ptUl.appendChild(el("li", null, pt)); });
        reportBox.appendChild(ptUl);
      }
      card.appendChild(reportBox);
    }

    if (ev.showParticipants && ev.participants != null) {
      card.appendChild(el("p", "small-note", "参加：" + ev.participants + "名"));
    }

    if (opts.chako) {
      card.appendChild(buildChako(5, "--chako-size-s", ["これ、やってみたい！"]));
    }

    return card;
  }

  // ---------- 次回のイベント（index） ----------
  var nextRoot = document.getElementById("next-events");
  if (nextRoot) {
    var today = todayStart();
    var upcoming = events.filter(function (ev) {
      return ev.published && ev.status === "planned" && ev.mode !== "オンライン" && ev.date && parseDate(ev.date) >= today;
    }).sort(function (a, b) { return parseDate(a.date) - parseDate(b.date); }).slice(0, 2);

    nextRoot.innerHTML = "";
    if (!upcoming.length) {
      var empty = el("div", "stack");
      empty.appendChild(el("p", null, "次回の日程は調整中です。決まり次第、このページでお知らせします。"));
      var link = document.createElement("a");
      link.href = "events.html";
      link.className = "btn btn-secondary";
      link.textContent = "イベント一覧を見る";
      empty.appendChild(link);
      nextRoot.appendChild(empty);
    } else {
      var grid = el("div", "grid grid--2");
      upcoming.forEach(function (ev, i) {
        grid.appendChild(buildEventCard(ev, { chako: i === 0 }));
      });
      nextRoot.appendChild(grid);
    }
  }

  // ---------- 今後のイベント（events.html） ----------
  var upcomingRoot = document.getElementById("upcoming-events");
  if (upcomingRoot) {
    var today2 = todayStart();
    var up = events.filter(function (ev) {
      return ev.published && ev.status === "planned" && ev.mode !== "オンライン" && ev.date && parseDate(ev.date) >= today2;
    }).sort(function (a, b) { return parseDate(a.date) - parseDate(b.date); });
    upcomingRoot.innerHTML = "";
    if (!up.length) {
      upcomingRoot.appendChild(el("p", null, "現在、公開中の予定はありません。決まり次第お知らせします。"));
    } else {
      var g2 = el("div", "grid grid--2up");
      up.forEach(function (ev) { g2.appendChild(buildEventCard(ev)); });
      upcomingRoot.appendChild(g2);
    }
    injectEventJsonLd(up);
  }

  // ---------- 活動報告（events.html / online.htmlから参照） ----------
  var REPORT_INITIAL = 8;
  function reportEntries(modeFilter) {
    return events.filter(function (ev) {
      if (!ev.published || ev.status !== "done" || !(ev.report && ev.report.text)) return false;
      if (modeFilter === "onsite") return ev.mode === "対面";
      if (modeFilter === "online") return ev.mode === "オンライン";
      return true;
    }).sort(function (a, b) { return parseDate(b.date) - parseDate(a.date); });
  }

  var reportsRoot = document.getElementById("reports-list");
  if (reportsRoot) {
    var chipsRoot = document.getElementById("mode-filter");
    var currentMode = "all";
    var params = new URLSearchParams(location.search);
    if (params.get("mode") === "onsite") currentMode = "onsite";
    if (params.get("mode") === "online") currentMode = "online";
    var shownCount = REPORT_INITIAL;

    function renderReports() {
      reportsRoot.innerHTML = "";
      var list = reportEntries(currentMode === "all" ? null : currentMode);
      if (!list.length) {
        reportsRoot.appendChild(el("p", null, "この条件の活動報告は、まだありません。"));
        return;
      }
      var visible = list.slice(0, shownCount);
      var lastYear = null;
      visible.forEach(function (ev) {
        var y = parseDate(ev.date).getFullYear();
        if (y !== lastYear) {
          reportsRoot.appendChild(el("h3", null, y + "年"));
          lastYear = y;
        }
        reportsRoot.appendChild(buildEventCard(ev));
      });
      if (list.length > shownCount) {
        var more = el("button", "btn btn-secondary");
        more.type = "button";
        more.textContent = "もっと見る（残り" + (list.length - shownCount) + "件）";
        more.addEventListener("click", function () {
          shownCount += list.length;
          renderReports();
        });
        reportsRoot.appendChild(more);
      }
      injectArticleJsonLd(visible);
    }

    if (chipsRoot) {
      var chipButtons = chipsRoot.querySelectorAll("[data-mode]");
      chipButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-mode") === currentMode ? "true" : "false");
        btn.addEventListener("click", function () {
          currentMode = btn.getAttribute("data-mode");
          shownCount = REPORT_INITIAL;
          chipButtons.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
          var qs = currentMode === "all" ? "" : ("?mode=" + currentMode);
          history.replaceState(null, "", location.pathname + qs + "#reports");
          renderReports();
        });
      });
    }
    renderReports();
  }

  // ---------- online.html: 直近の活動報告（最大3件） ----------
  var onlineReportsRoot = document.getElementById("online-reports");
  if (onlineReportsRoot) {
    var onlineList = reportEntries("online").slice(0, 3);
    onlineReportsRoot.innerHTML = "";
    if (!onlineList.length) {
      var sec = onlineReportsRoot.closest("section");
      if (sec) sec.hidden = true;
    } else {
      var og = el("div", "grid grid--3");
      onlineList.forEach(function (ev) { og.appendChild(buildEventCard(ev)); });
      onlineReportsRoot.appendChild(og);
    }
  }

  // ---------- online.html: 勉強会のあらまし ----------
  var seriesRoot = document.getElementById("series-summary");
  if (seriesRoot) {
    var s = seriesList.filter(function (x) { return x.id === "online-weekly"; })[0];
    if (!s || !s.published) {
      var sSec = seriesRoot.closest("section");
      if (sSec) sSec.hidden = true;
    } else {
      var dl = el("dl", "summary-list");
      function addRow(term, value) {
        if (!value) return;
        var dt = el("dt", null, term);
        var dd = el("dd", null, value);
        dl.appendChild(dt);
        dl.appendChild(dd);
      }
      if (s.name && s.name.indexOf("【仮】") === -1) addRow("名称", s.name);
      if (s.day && s.time) addRow("開催", s.schedule + " " + s.day + " " + s.time);
      addRow("参加", "対面でお会いした方、または参加者のご紹介");
      seriesRoot.appendChild(dl);
      if (s.description) {
        seriesRoot.appendChild(el("p", "caption", s.description));
      }
    }
  }

  // ---------- works.html / index: これまでにできたもの ----------
  function buildWorkCard(w) {
    var card = el("article", "card");
    if (w.kind === "idea") card.classList.add("card--idea");
    var badgeRow = el("div", "badge-row");
    if (w.kind === "idea") badgeRow.appendChild(el("span", "badge badge-idea", "構想中"));
    if (badgeRow.childNodes.length) card.appendChild(badgeRow);
    card.appendChild(el("h3", null, w.title));
    card.appendChild(el("p", null, w.summary));
    if (w.tags && w.tags.length) {
      card.appendChild(el("p", "caption", w.tags.join(" / ")));
    }
    return card;
  }

  var homeWorksRoot = document.getElementById("home-works");
  if (homeWorksRoot) {
    var done3 = works.filter(function (w) { return w.published && w.kind === "done"; }).slice(0, 3);
    homeWorksRoot.innerHTML = "";
    var g3 = el("div", "grid grid--3");
    done3.forEach(function (w) { g3.appendChild(buildWorkCard(w)); });
    homeWorksRoot.appendChild(g3);
  }

  var worksDoneRoot = document.getElementById("works-done");
  if (worksDoneRoot) {
    var doneAll = works.filter(function (w) { return w.published && w.kind === "done"; });
    worksDoneRoot.innerHTML = "";
    var g4 = el("div", "grid grid--3");
    doneAll.forEach(function (w) { g4.appendChild(buildWorkCard(w)); });
    worksDoneRoot.appendChild(g4);
  }

  var worksIdeaRoot = document.getElementById("works-idea");
  if (worksIdeaRoot) {
    var ideaAll = works.filter(function (w) { return w.published && w.kind === "idea"; });
    worksIdeaRoot.innerHTML = "";
    var g5 = el("div", "grid grid--3");
    ideaAll.forEach(function (w) { g5.appendChild(buildWorkCard(w)); });
    worksIdeaRoot.appendChild(g5);
  }

  var resourcesRoot = document.getElementById("works-resources");
  if (resourcesRoot) {
    var resAll = resources.filter(function (r) { return r.published; });
    resourcesRoot.innerHTML = "";
    if (!resAll.length) {
      var rSec = resourcesRoot.closest("section");
      if (rSec) rSec.hidden = true;
    } else {
      resAll.forEach(function (r) {
        var card = el("div", "card");
        card.appendChild(el("h3", null, r.title));
        (r.body || []).forEach(function (p) { card.appendChild(el("p", null, p)); });
        if (r.items && r.items.length) {
          var ul = document.createElement("ul");
          r.items.forEach(function (it) {
            var li = document.createElement("li");
            var code = document.createElement("code");
            code.textContent = it;
            li.appendChild(code);
            ul.appendChild(li);
          });
          card.appendChild(ul);
        }
        resourcesRoot.appendChild(card);
      });
    }
  }

  // ---------- about.html: 講師紹介の抜粋（5-4） ----------
  window.getHirobaInstructorEntries = function () {
    var PORTFOLIO = window.PORTFOLIO_DATA;
    if (!PORTFOLIO || !PORTFOLIO.entries) return [];
    var allow = { activity: 1, talk: 1, award: 1, work: 1 };
    return PORTFOLIO.entries.filter(function (e2) {
      return e2.publish === true && e2.showOnHiroba === true && allow[e2.type] &&
        e2.tags && (e2.tags.indexOf("広場") !== -1 || e2.tags.indexOf("AI") !== -1);
    }).sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); }).slice(0, 4);
  };

  function formatYmSimple(ym) {
    if (!ym) return "";
    var p = ym.split("-");
    if (p.length === 1) return p[0] + "年";
    return p[0] + "年" + parseInt(p[1], 10) + "月";
  }

  var instructorRoot = document.getElementById("instructor-excerpt");
  if (instructorRoot) {
    var entries = window.getHirobaInstructorEntries();
    if (entries.length) {
      var ul2 = document.createElement("ul");
      ul2.className = "stack";
      entries.forEach(function (e2) {
        var li = document.createElement("li");
        var line = formatYmSimple(e2.date) + "｜" + e2.title + (e2.clientPublic && e2.org ? "｜" + e2.org : "");
        li.textContent = line;
        ul2.appendChild(li);
      });
      instructorRoot.appendChild(ul2);
    }
  }

  // ---------- JSON-LD ----------
  function appendJsonLd(obj) {
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(obj);
    document.head.appendChild(script);
  }

  function injectEventJsonLd(list) {
    list.forEach(function (ev) {
      if (ev.mode !== "対面" || ev.datePrecision !== "day") return;
      var data = {
        "@context": "https://schema.org",
        "@type": "Event",
        "name": ev.title,
        "startDate": isoDateTime(ev),
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "location": {
          "@type": "Place",
          "name": ev.venue || (site.venue && site.venue.name) || "",
          "address": {
            "@type": "PostalAddress",
            "addressRegion": "茨城県",
            "addressLocality": "つくば市",
            "streetAddress": (site.venue && site.venue.address) ? site.venue.address.replace(/^茨城県つくば市/, "") : "",
            "addressCountry": "JP"
          }
        },
        "description": ev.summary || ""
      };
      if (ev.organizer) data.organizer = { "@type": "Organization", "name": ev.organizer };
      if (ev.instructor) data.performer = { "@type": "Person", "name": ev.instructor.replace(/[（(].*?[）)]/, "").trim(), "affiliation": site.siteName || "つくばAI学びの広場" };
      if (ev.capacity) data.maximumAttendeeCapacity = ev.capacity;
      if (ev.announce && ev.announce.url) data.url = ev.announce.url;
      appendJsonLd(data);
    });
  }

  function injectArticleJsonLd(list) {
    list.forEach(function (ev) {
      if (ev.status !== "done" || !(ev.report && ev.report.text)) return;
      appendJsonLd({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": ev.title + "｜活動報告",
        "datePublished": ev.report.date || ev.date,
        "description": ev.report.text,
        "author": { "@type": "Organization", "name": site.siteName || "つくばAI学びの広場" },
        "publisher": { "@type": "Organization", "name": site.siteName || "つくばAI学びの広場" },
        "mainEntityOfPage": "events.html#report-" + ev.id
      });
    });
  }

  window.TAM_RENDER = { buildChako: buildChako, buildEventCard: buildEventCard };
})();
