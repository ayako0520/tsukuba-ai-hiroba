// つくばAI学びの広場 サイト全体設定（DESIGN.md 8-3）
// file:// でも動くよう、通常の <script> で読み込みグローバルに代入する（fetchは使わない）。
window.TAM_DATA = window.TAM_DATA || {};
window.TAM_DATA.site = {
  siteName: "つくばAI学びの広場",
  siteUrl: "https://tsukuba-ai-hiroba.example", // 【仮】実ドメイン決定後に置換（HTML内のURLも一括置換）
  draft: true, // 公開時に false（下書きバナーと noindex が消える）
  schedule: "概ね金曜19時〜（ときどき土日）",
  fee: "参加費：原則無料。別途fermi cafe利用料が必要です。詳細は各イベントをご確認ください。",
  venue: {
    name: "fermi cafe",
    address: "茨城県つくば市二の宮1丁目9-5",
    postalCode: "", // 要確認（9章 #10）。空＝出さない
    building: ""    // 要確認。空＝出さない
  },
  channels: {
    peatix:      { label: "Peatixでイベントを探す", url: "" }, // 【要設定】Peatixの主催者ページ（9章 #4）
    instagramDm: { label: "Instagram DM", url: "" }            // 【要設定】使う場合のみ
  },
  contact: { mail: "", formUrl: "", instagram: "", x: "", other: [] }, // 空のものは表示しない（9章 #3）
  labels: {
    organizer: "主催" // 暫定（案2。Peatixの表記どおり）。fermi cafeの承諾後「企画・主催」に切り替え（案1。2-4⑦・D23）
    // organizer: "企画・主催"  // ← 承諾後はこちらに差し替える
  },
  pages: {
    profile: { enabled: true },
    online: { enabled: true }
  }
};
