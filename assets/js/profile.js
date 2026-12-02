// 黒野亜矢子 個人ページの描画（DESIGN.md 5章）。PORTFOLIO_DATA だけを読む（5-7）。
(function () {
  "use strict";
  var PF = window.PORTFOLIO_DATA;
  if (!PF) return;
  var draft = (window.TAM_DATA && window.TAM_DATA.site && window.TAM_DATA.site.draft) === true;
  var entries = PF.entries || [];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function formatYm(ym, ymEnd) {
    function one(v) {
      if (!v || v === "present") return v;
      var p = v.split("-");
      if (p.length === 1) return p[0] + "年";
      if (p.length === 2) return p[0] + "年" + parseInt(p[1], 10) + "月";
      return p[0] + "年" + parseInt(p[1], 10) + "月" + parseInt(p[2], 10) + "日";
    }
    var start = one(ym);
    if (!ymEnd) return start;
    if (ymEnd === "present") return start + "〜（継続中）";
    return start + "〜" + one(ymEnd);
  }

  function hideSection(id) {
    var sec = document.getElementById(id);
    if (sec) sec.hidden = true;
    document.querySelectorAll('a[href="#' + id + '"]').forEach(function (a) {
      var li = a.closest("li");
      if (li) li.hidden = true;
    });
  }

  function entryCard(entry) {
    var card = el("article", "card");
    if (entry.placeholder) {
      card.classList.add("placeholder-card");
      card.appendChild(el("span", "draft-ribbon", "【仮】ダミー"));
    }
    var meta = el("p", "small-note", formatYm(entry.date, entry.dateEnd));
    card.appendChild(meta);
    card.appendChild(el("h3", null, entry.title));

    var orgText = "";
    if (entry.clientPublic && entry.org) orgText = entry.org;
    else if (entry.orgLabel) orgText = entry.orgLabel;
    if (orgText) card.appendChild(el("p", "small-note", orgText));

    if (entry.team) card.appendChild(el("p", "small-note", "チーム「" + entry.team + "」として"));
    if (entry.role) card.appendChild(el("p", "small-note", entry.role));
    if (entry.description) card.appendChild(el("p", null, entry.description));
    if (entry.url && /^https?:\/\//i.test(entry.url)) {
      var a = document.createElement("a");
      a.href = entry.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "関連リンク（外部サイトが開きます）";
      card.appendChild(a);
    }
    return card;
  }

  function renderSimpleSection(sectionId, listId, type) {
    var list = document.getElementById(listId);
    if (!list) return;
    var real = entries.filter(function (e) { return e.type === type && e.publish === true; })
      .sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
    if (real.length) {
      real.forEach(function (e) { list.appendChild(entryCard(e)); });
      return;
    }
    if (draft) {
      var placeholders = entries.filter(function (e) { return e.type === type && e.placeholder === true; });
      if (placeholders.length) {
        placeholders.forEach(function (e) { list.appendChild(entryCard(e)); });
        return;
      }
    }
    hideSection(sectionId);
  }

  renderSimpleSection("activity", "pf-activity-list", "activity");
  renderSimpleSection("talks", "pf-talk-list", "talk");
  renderSimpleSection("awards", "pf-award-list", "award");
  renderSimpleSection("works", "pf-work-list", "work");

  // ---- 学び（学習歴。groupId でまとめ表示。D25） ----
  var eduList = document.getElementById("pf-education-list");
  if (eduList) {
    var eduReal = entries.filter(function (e) { return e.type === "education" && e.publish === true; });
    if (!eduReal.length) {
      hideSection("education");
    } else {
      var groups = {};
      var singles = [];
      eduReal.forEach(function (e) {
        if (e.groupId) {
          groups[e.groupId] = groups[e.groupId] || [];
          groups[e.groupId].push(e);
        } else {
          singles.push(e);
        }
      });
      Object.keys(groups).forEach(function (gid) {
        var items = groups[gid].sort(function (a, b) { return (a.date || "").localeCompare(b.date || ""); });
        var dates = items.map(function (i) { return i.date; }).sort();
        var minY = dates[0].slice(0, 7), maxY = dates[dates.length - 1].slice(0, 7);
        var card = el("article", "card");
        card.appendChild(el("h3", null, items[0].groupLabel || gid));
        card.appendChild(el("p", "small-note", formatYm(minY) + "〜" + formatYm(maxY) + "、計" + items.length + "講座"));
        var details = document.createElement("details");
        var summary = document.createElement("summary");
        summary.textContent = "内訳を見る";
        details.appendChild(summary);
        var ul = document.createElement("ul");
        items.slice().reverse().forEach(function (i) {
          var li = document.createElement("li");
          li.textContent = formatYm(i.date) + "　" + i.title + (i.org ? "（" + i.org + "）" : "");
          ul.appendChild(li);
        });
        details.appendChild(ul);
        card.appendChild(details);
        eduList.appendChild(card);
      });
      singles.sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); })
        .forEach(function (e) { eduList.appendChild(entryCard(e)); });
    }
  }

  // ---- プロフィール冒頭のタグライン・自己紹介 ----
  var taglineEl = document.getElementById("pf-tagline");
  if (taglineEl && PF.profile && PF.profile.tagline) {
    taglineEl.textContent = PF.profile.tagline;
    if (PF.profile.placeholder) {
      var ribbon = el("span", "draft-ribbon", "【仮】");
      taglineEl.parentNode.insertBefore(ribbon, taglineEl);
    }
  }
  var bioEl = document.getElementById("pf-bio");
  if (bioEl && PF.profile && PF.profile.bio) {
    PF.profile.bio.forEach(function (p) { bioEl.appendChild(el("p", null, p)); });
  }

  // ---- ページ内ナビの掃除（中身の無い見出しを外す） ----
  // renderSimpleSection / eduセクション側で hideSection 済み。

  // ---- 連絡先（依頼の案内） ----
  var contactRoot = document.getElementById("pf-contact");
  if (contactRoot) {
    var site = (window.TAM_DATA && window.TAM_DATA.site) || {};
    var contact = site.contact || {};
    var any = false;
    var list = document.createElement("ul");
    list.className = "stack";
    if (contact.mail) {
      any = true;
      var li1 = document.createElement("li");
      var a1 = document.createElement("a");
      a1.href = "mailto:" + contact.mail;
      a1.textContent = "メールで連絡する";
      li1.appendChild(a1);
      list.appendChild(li1);
    }
    if (contact.formUrl && /^https?:\/\//i.test(contact.formUrl)) {
      any = true;
      var li2 = document.createElement("li");
      var a2 = document.createElement("a");
      a2.href = contact.formUrl;
      a2.target = "_blank";
      a2.rel = "noopener noreferrer";
      a2.textContent = "フォームで連絡する（外部サイトが開きます）";
      li2.appendChild(a2);
      list.appendChild(li2);
    }
    if (any) {
      contactRoot.appendChild(list);
    } else if (draft) {
      contactRoot.appendChild(el("p", "small-note", "【仮】連絡先を設定してください。"));
    }
  }

  // ---- Person JSON-LD（動的追加分） ----
  var ldScript = document.getElementById("person-jsonld");
  if (ldScript) {
    try {
      var data = JSON.parse(ldScript.textContent);
      var awards = entries.filter(function (e) { return e.type === "award" && e.publish === true; });
      if (awards.length) {
        data.award = awards.map(function (a) {
          return a.title + "（チーム「" + a.team + "」として。" + formatYm(a.date) + "）";
        });
      }
      var alumni = entries.filter(function (e) {
        return e.type === "education" && e.publish === true && e.clientPublic &&
          (e.eduKind === "degree" || e.eduKind === "completed");
      });
      if (alumni.length) {
        var seen = {};
        data.alumniOf = alumni.filter(function (e) {
          if (seen[e.org]) return false;
          seen[e.org] = true;
          return true;
        }).map(function (e) { return { "@type": "EducationalOrganization", "name": e.org }; });
      }
      ldScript.textContent = JSON.stringify(data);
    } catch (err) { /* JSON-LD更新に失敗しても画面表示は継続 */ }
  }
})();
