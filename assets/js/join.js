// join.html: 送る内容テンプレのコピー、設定済み窓口の出し分け（DESIGN.md 2-5）
(function () {
  "use strict";
  var site = (window.TAM_DATA && window.TAM_DATA.site) || {};

  var copyBtn = document.getElementById("copy-template");
  var textarea = document.getElementById("template-text");
  if (copyBtn && textarea) {
    copyBtn.addEventListener("click", function () {
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      var settled = false;

      // クリップボードAPI・execCommandのどちらも使えない（許可が下りない）環境向けの保険。
      // 一定時間で反応がなければ、選択済みである旨を案内して手動コピーを促す。
      var fallbackTimer = setTimeout(function () {
        if (!settled) { settled = true; markSelected(); }
      }, 1200);

      function finish(fn) {
        if (settled) return;
        settled = true;
        clearTimeout(fallbackTimer);
        fn();
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textarea.value)
          .then(function () { finish(markCopied); })
          .catch(function () { finish(fallbackCopy); });
      } else {
        finish(fallbackCopy);
      }

      function fallbackCopy() {
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        if (ok) { markCopied(); } else { markSelected(); }
      }
    });
  }
  function setStatus(text) {
    var status = document.getElementById("copy-status");
    if (status) {
      status.textContent = text;
      setTimeout(function () { status.textContent = ""; }, 4000);
    }
  }
  function markCopied() { setStatus("コピーしました。"); }
  function markSelected() { setStatus("テキストを選択しました。Ctrl+C（Macは⌘+C）でコピーしてください。"); }

  // 問い合わせ窓口の出し分け（設定済みのものだけ表示）
  var contact = site.contact || {};
  var channels = site.channels || {};

  function setLink(id, url, labelFallback) {
    var elm = document.getElementById(id);
    if (!elm) return;
    var ok = url && /^(https?:\/\/|mailto:)/i.test(url);
    if (ok) {
      elm.href = url;
      elm.removeAttribute("aria-disabled");
      elm.classList.remove("btn-disabled");
    } else {
      elm.href = "#";
      elm.setAttribute("aria-disabled", "true");
      elm.textContent = (labelFallback || elm.textContent) + "（準備中）";
    }
  }

  setLink("link-instagram-dm", channels.instagramDm && channels.instagramDm.url, "Instagram DM");
  setLink("link-contact-form", contact.formUrl, "フォームで問い合わせる");
  setLink("link-contact-mail", contact.mail ? ("mailto:" + contact.mail) : "", "メールで問い合わせる");
  setLink("link-peatix", channels.peatix && channels.peatix.url, "Peatixでイベントを探す");

  var anyContact = !!(channels.instagramDm && channels.instagramDm.url) || !!contact.formUrl || !!contact.mail;
  var emptyNote = document.getElementById("contact-empty-note");
  if (emptyNote) emptyNote.hidden = anyContact;
})();
