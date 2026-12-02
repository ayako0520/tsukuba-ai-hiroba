// 黒野亜矢子 個人ページ データ（DESIGN.md 5章）。名前空間は広場のデータ（TAM_DATA）と分離。
// JSON互換の記法（将来 fetch('*.json') に戻しやすいよう、先頭のこの代入文だけを消せばよい）。
window.PORTFOLIO_DATA = {
  "profile": {
    "name": "黒野亜矢子",
    "nameKana": "",
    "title": "つくばAI学びの広場 講師",
    "tagline": "【仮】ひとこと",
    "bio": ["【仮】自己紹介文1", "【仮】自己紹介文2"],
    "avatar": "assets/img/ayako.png",
    "placeholder": true
  },
  "entries": [
    {
      "id": "activity-hiroba", "type": "activity", "date": "2025-01", "dateEnd": "present",
      "title": "つくばAI学びの広場 講師・運営", "org": "", "orgLabel": "", "clientPublic": true,
      "role": "運営者・講師",
      "description": "つくば市を拠点に、子どもから大人まで一緒に生成AIを学ぶコミュニティを運営し、fermi cafe などでの対面の勉強会で講師を務めています。あわせて、オンラインの勉強会（紹介制）を毎週開いています。",
      "url": "", "tags": ["広場", "AI"], "publish": true, "showOnHiroba": true
    },
    {
      "id": "activity-ai-start", "type": "activity", "date": "2022-12", "dateEnd": "",
      "title": "生成AI（ChatGPTなど）の活用を独学で開始", "org": "", "orgLabel": "", "clientPublic": true,
      "role": "",
      "description": "ChatGPTをはじめとする生成AIに個人的な興味を持ち、独学で活用を始める。",
      "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },

    {
      "id": "talk-2024-02-scheemd", "type": "talk", "date": "2024-02", "dateEnd": "",
      "title": "Scheem-D Pitch and Conference 2023 ～生成AIと教育～",
      "org": "文部科学省 スキームD", "orgLabel": "", "clientPublic": true,
      "role": "チームとして登壇", "team": "Paper 2 Clip",
      "description": "文部科学省 x Generative AI 2023 アイデアソン〜生成AIと大学教育デジタライゼーション〜の受賞チームとしての登壇。",
      "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "talk-2024-03-juscpa", "type": "talk", "date": "2024-03", "dateEnd": "",
      "title": "未来を切り開く：ChatGPTと生成AIの基本と応用",
      "org": "米国公認会計士ソサイエティ（JUSCPA）", "orgLabel": "", "clientPublic": true,
      "role": "講師",
      "description": "オンラインセミナーでの、生成AI・ChatGPTの基本と応用についての講演。",
      "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "talk-2025-02-fukui", "type": "talk", "date": "2025-02-13", "dateEnd": "",
      "title": "行政書士のための生成AI入門講座 〜今からでも間に合うチャットGPTの活用術〜",
      "org": "福井県行政書士会福井支部", "orgLabel": "", "clientPublic": true,
      "role": "講師",
      "description": "福井県地域交流プラザでの研修会（15:00〜16:15）。行政書士のための生成AI・ChatGPT活用入門。",
      "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "talk-2025-09-iac", "type": "talk", "date": "2025-09", "dateEnd": "",
      "title": "Leveraging Generative AI for Space Education and Public Engagement",
      "org": "IAF Space Education and Outreach Symposium（第76回 国際宇宙会議 IAC 2025、シドニー）",
      "orgLabel": "", "clientPublic": true,
      "role": "発表者（インタラクティブ・プレゼンテーション）",
      "description": "宇宙教育・アウトリーチにおける生成AIの活用について発表。",
      "note": "Paper code: IAC-25,E1,IP,4,x100669（本人提供の公式プログラム情報。非公開）",
      "url": "", "tags": ["宇宙", "AI"], "publish": true, "showOnHiroba": false
    },

    {
      "id": "award-2023-10-yushu", "type": "award", "date": "2023-10", "dateEnd": "",
      "title": "優秀賞", "team": "Paper 2 Clip",
      "org": "文部科学省 x Generative AI 2023 アイデアソン 〜生成AIと大学教育デジタライゼーション〜",
      "orgLabel": "", "clientPublic": true,
      "role": "受賞チームのメンバー",
      "description": "文部科学省 x Generative AI 2023 アイデアソン 〜生成AIと大学教育デジタライゼーション〜（2023年10月14・15日、CIC Tokyo、参加33名）で、チーム「Paper 2 Clip」として受賞。",
      "url": "", "tags": ["AI"], "publish": false, "showOnHiroba": false
    },
    {
      "id": "award-2023-10-audience", "type": "award", "date": "2023-10", "dateEnd": "",
      "title": "オーディエンス賞", "team": "Paper 2 Clip",
      "org": "文部科学省 x Generative AI 2023 アイデアソン 〜生成AIと大学教育デジタライゼーション〜",
      "orgLabel": "", "clientPublic": true,
      "role": "受賞チームのメンバー",
      "description": "文部科学省 x Generative AI 2023 アイデアソン 〜生成AIと大学教育デジタライゼーション〜（2023年10月14・15日、CIC Tokyo、参加33名）で、チーム「Paper 2 Clip」として受賞。",
      "url": "", "tags": ["AI"], "publish": false, "showOnHiroba": false
    },
    {
      "id": "award-2026-03-openclaw", "type": "award", "date": "2026-03", "dateEnd": "",
      "title": "OpenClaw×コマース賞（愛称：サンタClaws賞）", "team": "マスターチーム",
      "org": "OpenClawキャンプ実行委員会", "orgLabel": "", "clientPublic": true,
      "role": "受賞チームのメンバー",
      "description": "OpenClawキャンプ（事務局: 株式会社Nulogic）のハッカソンで、サービス「ロブ活〜はさんでかせぐ」により、チーム「マスターチーム」として受賞。",
      "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": true
    },
    {
      "id": "award-2024-07-startupweekend", "type": "award", "date": "2024-07", "dateEnd": "",
      "title": "1st Place（優勝）", "team": "-1st Drothy Bot-",
      "org": "STARTUP WEEKEND つくば 12TH", "orgLabel": "", "clientPublic": true,
      "role": "受賞チームのメンバー",
      "description": "STARTUP WEEKEND つくば 12TH（茨城県つくば市。筑波技術大学・筑波大学。2024年7月19日〜21日）で、チーム「-1st Drothy Bot-」として優勝。女性向けロボットコンテストの企画を提案し、当日はAIを使ってクラウドファンディングページやアプリのモックを作成した。",
      "url": "https://nposw.org/tsukuba20240719/", "tags": ["AI"], "publish": true, "showOnHiroba": true
    },

    {
      "id": "edu-2024-08-gci", "type": "education", "date": "2024-08-31",
      "title": "グローバル消費インテリジェンス寄附講座 2024 Summer", "org": "東京大学大学院工学系研究科 技術経営戦略学専攻",
      "orgLabel": "", "clientPublic": true, "eduKind": "completed", "degree": "",
      "groupId": "todai-matsuo-iwasawa", "groupLabel": "東京大学 松尾・岩澤研究室 関連講座 修了",
      "description": "", "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "edu-2025-01-llm", "type": "education", "date": "2025-01-25",
      "title": "集中講義2024「大規模言語モデル」", "org": "東京大学 松尾・岩澤研究室",
      "orgLabel": "", "clientPublic": true, "eduKind": "completed", "degree": "",
      "groupId": "todai-matsuo-iwasawa", "groupLabel": "東京大学 松尾・岩澤研究室 関連講座 修了",
      "description": "", "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "edu-2025-04-ai-keiei", "type": "education", "date": "2025-04-07",
      "title": "AI経営講座 AI Business Insights 2025", "org": "東京大学",
      "orgLabel": "", "clientPublic": true, "eduKind": "completed", "degree": "",
      "groupId": "todai-matsuo-iwasawa", "groupLabel": "東京大学 松尾・岩澤研究室 関連講座 修了",
      "description": "", "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "edu-2025-07-dl-basic", "type": "education", "date": "2025-07-31",
      "title": "Deep Learning基礎講座 2025 Spring", "org": "東京大学 松尾・岩澤研究室",
      "orgLabel": "", "clientPublic": true, "eduKind": "completed", "degree": "",
      "groupId": "todai-matsuo-iwasawa", "groupLabel": "東京大学 松尾・岩澤研究室 関連講座 修了",
      "description": "", "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "edu-2025-07-ai-eng", "type": "education", "date": "2025-07-31",
      "title": "AIエンジニアリング実践講座 2025", "org": "東京大学 松尾・岩澤研究室",
      "orgLabel": "", "clientPublic": true, "eduKind": "completed", "degree": "",
      "groupId": "todai-matsuo-iwasawa", "groupLabel": "東京大学 松尾・岩澤研究室 関連講座 修了",
      "description": "", "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "edu-2025-10-ai-semicon", "type": "education", "date": "2025-10-30",
      "title": "AIと半導体講座 2025 Summer", "org": "東京大学 システムデザイン研究センター・松尾・岩澤研究室",
      "orgLabel": "", "clientPublic": true, "eduKind": "completed", "degree": "",
      "groupId": "todai-matsuo-iwasawa", "groupLabel": "東京大学 松尾・岩澤研究室 関連講座 修了",
      "description": "", "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },
    {
      "id": "edu-2026-03-llm-adv", "type": "education", "date": "2026-03-31",
      "title": "集中講義2025「大規模言語モデル応用編」", "org": "東京大学 松尾・岩澤研究室",
      "orgLabel": "", "clientPublic": true, "eduKind": "completed", "degree": "",
      "groupId": "todai-matsuo-iwasawa", "groupLabel": "東京大学 松尾・岩澤研究室 関連講座 修了",
      "description": "", "url": "", "tags": ["AI"], "publish": true, "showOnHiroba": false
    },

    {
      "id": "work-000", "type": "work", "date": "", "title": "【仮】制作物名", "org": "", "orgLabel": "",
      "clientPublic": false, "role": "", "description": "", "url": "", "tags": [],
      "workKind": "site",
      "publish": false, "showOnHiroba": false, "placeholder": true
    }
  ]
};
