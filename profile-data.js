/*
  プロフィール（profile.html）の中身はすべてこのファイルにあります。
  実績を増やすときは、該当する配列に { ... } を1件足すだけで表示されます。
  画面の並び順は配列の順番どおりです（新しいものを上に書くと上に出ます）。

  - stats   : 冒頭の数字      { value, unit, label }
  - now     : いまやっていること { label, title, text, image?, link? }
  - career  : 経歴            { when, title, text }
  - talks   : 主な登壇・セミナー { date, tag, title, note?, links: [{ label, href }] }
  - slides  : LT・発表資料     { date, topic, tag, title, href }   topic は dev / game / media / life のどれか
  - works   : 開発実績         { date, title, text, tech, image?, href? }
  - art     : アート           { title, text, image }
  - skills  : できること       "文字列"
  - media   : メディア掲載     "文字列"
  - links   : 外部リンク       { label, href }
*/
window.profileData = {
  name: "GAI",
  role: "ゲーム制作 / AI講師・AI活用支援 / 細密画 / 小説",
  lead:
    "株式会社GAIBAKO代表。ゲームを作り、AIの使い方を教え、細密画を描き、小説を書いています。思いついたものは、ゲームでも道具でも動画でも、まず形にしてみるのが基本の姿勢です。",
  avatar: "assets/profile/gai-logo.webp",
  heroImage: "assets/profile/gaibako-studio.webp",
  message: {
    title: "ムダを楽しむ生き方",
    text: "いちばん大事にしている考え方です。AIは便利な道具だけれど、万能な神様ではない。振り回されて必死になるのではなく、寄り添って自分の活動に取り込める人を増やしたいと思っています。",
  },

  links: [
    { label: "X", href: "https://x.com/kamibukuro18" },
    { label: "GitHub", href: "https://github.com/kamibukuro18" },
    { label: "GAIBAKO", href: "https://gaibako.com/" },
    { label: "AI羅深盤", href: "https://ai-rashinban.com/" },
    { label: "Docswell", href: "https://www.docswell.com/user/kamibukuro18" },
    { label: "Facebook", href: "https://www.facebook.com/kamibukuro18" },
  ],

  stats: [
    { value: "10万", unit: "DL", label: "Crabhouse 公開2日のダウンロード数（App Store 1位）" },
    { value: "100", unit: "人超", label: "SHIFT AI セミナーの毎回の参加者" },
    { value: "235", unit: "名", label: "MotionElements ウェビナーの参加者" },
    { value: "25", unit: "本以上", label: "AI・開発の登壇とLT" },
    { value: "100万", unit: "PV超", label: "小説『ポケットモンスター闇』の累計" },
  ],

  now: [
    {
      label: "GAME",
      title: "GAIBAKOでゲーム制作",
      text: "スマホ・PC向けのゲームを、企画から開発まで自社で一貫して作っています。最近はブラウザーで遊べる小さなゲームやツールも増やしています。",
      image: "assets/profile/game-dev.webp",
      link: { label: "作品棚を見る", href: "index.html#works" },
    },
    {
      label: "AI",
      title: "AI講師・AI活用支援",
      text: "SHIFT AI でセミナー講師を務め、経営者向けのAI検証コミュニティ「AI羅深盤」を主宰。中小企業のAI導入の相談や顧問もしています。",
      image: "assets/profile/ai-work.webp",
      link: { label: "AIの実績を見る", href: "#ai" },
    },
    {
      label: "ART",
      title: "細密画・トライバル",
      text: "ペンで描き込む細密画とトライバルの作品を制作。お店に絵を飾ってもらう「50 STORES PROJECT」も進めています。",
      image: "assets/profile/art-tribal.webp",
      link: { label: "50 STORES PROJECT", href: "50-stores/" },
    },
    {
      label: "NOVEL",
      title: "小説『ポケットモンスター闇』",
      text: "連載中の小説です。累計100万PVを超え、いまも更新を追ってくれる読者がいます。",
    },
  ],

  career: [
    { when: "大学", title: "機械情報工学を学ぶ", text: "数学・情報・工業の教員免許を取得。小さいころからアニメとゲームに親しんできました。" },
    { when: "SE", title: "日立製作所でシステムエンジニア", text: "金融系や交通系のシステムに関わり、プロジェクトマネジメントを学びました。" },
    { when: "GAME", title: "ゲーム制作の道へ", text: "『龍が如くOnline』や本田翼さん監修のゲームなど、大型タイトルの制作に携わりました。" },
    { when: "2020", title: "株式会社GAIBAKOを設立", text: "ゲーム開発、イラスト制作、Web開発を手がける会社を設立。フォートナイト向けのゲームも開発しています。" },
    { when: "2021", title: "Crabhouseが話題に", text: "カニのおうちを眺めるだけのスマホゲームが、2日で10万DL、App Storeランキング1位に。テレビやニュースサイトでも紹介されました。" },
    { when: "2023", title: "AIに本格的に取り組む", text: "AI動画生成サービス「ハチドリ」を立ち上げ、SHIFT AI の講師やウェビナー登壇を始めました。" },
    { when: "NOW", title: "AI活用支援と、ものづくりを両方", text: "AI羅深盤を主宰し、中小企業のAI活用を支援。並行してゲーム・アプリ・3Dモデル・動画・サイトを作り、このサイトに記録しています。" },
  ],

  talks: [
    {
      date: "2025.06.12", tag: "CLAUDE", title: "あなたを支える 最強のAIパートナー作成", note: "Claude Projects のワークショップ",
      links: [{ label: "資料", href: "https://www.docswell.com/s/kamibukuro18/537D7D-2025-09-30-125740" }],
    },
    {
      date: "2024.11.06", tag: "WEB DEV", title: "プログラミング不要！Cursorで簡単にWebアプリを作成しよう", note: "満足度 4.3 / 5",
      links: [
        { label: "概要", href: "https://gaidao.notion.site/Cursor-Web-2024-11-6-13684c836a54800ab454d0c9de952ea6" },
        { label: "資料", href: "https://www.docswell.com/s/kamibukuro18/KN926R-2025-10-08-125053" },
      ],
    },
    {
      date: "2024.10.22", tag: "VIDEO", title: "よく見る動画が自分でも作れる！SNS動画作成の秘訣", note: "満足度 4.6 / 5",
      links: [{ label: "概要", href: "https://gaidao.notion.site/SNS-2024-10-22-12884c836a5480f3b729fe2c1790d620" }],
    },
    {
      date: "", tag: "BUSINESS", title: "人材不足時代のBPOソリューション",
      links: [{ label: "概要", href: "https://gaidao.notion.site/BPO-12084c836a5480fc9642e7fb35d75479" }],
    },
    {
      date: "2024.08", tag: "VIDEO", title: "AI × AfterEffects: 次世代動画制作セミナー", note: "参加者 235名 / MotionElements",
      links: [
        { label: "告知", href: "https://www.motionelements.com/webinars/ja/2024-08-gai" },
        { label: "概要", href: "https://gaidao.notion.site/AI-AfterEffects-07b8314a32a147808b845da9bdb3d1ad" },
      ],
    },
    {
      date: "2024.08.05", tag: "GUIDE", title: "【必修】経産省 生成AI利活用ガイドブックをちゃんと学ぶ", note: "参加者 150名",
      links: [{ label: "概要", href: "https://gaidao.notion.site/AI-2024-8-5-e8ae9d3451804eddb1330cc1be5ea954" }],
    },
    {
      date: "", tag: "GAME DEV", title: "ゲーム開発にAIを活用する方法", note: "満足度 85%",
      links: [
        { label: "概要", href: "https://gaidao.notion.site/AI-6911916441484bc8957c38aa72ecba1f" },
        { label: "資料", href: "https://www.docswell.com/s/kamibukuro18/K44W18-2025-10-08-122822" },
      ],
    },
    {
      date: "2024.06.20", tag: "BASICS", title: "AIを知ろう", note: "転ばぬ先の杖コミュニティ セミナー",
      links: [
        { label: "概要", href: "https://gaidao.notion.site/AI-a864312744da40678f8b4503a6ba6c66" },
        { label: "資料", href: "https://www.docswell.com/s/kamibukuro18/ZQXQPW-20240620" },
      ],
    },
    {
      date: "", tag: "ART", title: "AIとアートの共存",
      links: [
        { label: "概要", href: "https://gaidao.notion.site/AI-0895e5c50fa44530ae6fb2b76e57f429" },
        { label: "資料", href: "https://www.docswell.com/s/kamibukuro18/KJQYPJ-2025-10-08-122352" },
      ],
    },
    {
      date: "", tag: "BUSINESS", title: "【AI×副業の最前線】ライティング・画像生成・動画生成でのマネタイズ戦略",
      links: [{ label: "概要", href: "https://gaidao.notion.site/AI-02966faca7824defb8d05816ede04f97" }],
    },
    {
      date: "", tag: "LT", title: "生成AI勉強会LT",
      links: [{ label: "概要", href: "https://gaidao.notion.site/AI-LT-6eff5df9f12045d18613287fe6aaaf53" }],
    },
    {
      date: "2024.02.27", tag: "VIDEO", title: "これが本当に“使いやすい”動画生成AIツール", note: "6割の工数でクリエイティブ制作を実現するツールとは？",
      links: [
        { label: "概要", href: "https://gaidao.notion.site/AI-6-2024-2-27-8a1075abfa5b45b39da19050f6dea520" },
        { label: "資料", href: "https://www.docswell.com/s/kamibukuro18/Z8WD3E-20240227lt" },
      ],
    },
  ],

  slides: [
    { date: "2025.09.09", topic: "dev", tag: "CODEX", title: "誰も使ってないCodexをせっかくだから使いまくってみた", href: "https://www.docswell.com/s/kamibukuro18/544WNG-2025-10-01-092424" },
    { date: "2025.07.29", topic: "dev", tag: "GEMINI CLI", title: "Gemini CLI × Obsidianで知識管理を革新する", href: "https://www.docswell.com/s/kamibukuro18/5VMEWP-2025-10-08-130020" },
    { date: "", topic: "dev", tag: "CURSOR", title: "Cursorでwebアプリを開発する方法", href: "https://www.docswell.com/s/kamibukuro18/KN926R-2025-10-08-125053" },
    { date: "", topic: "dev", tag: "ENGINEER", title: "AIを活用する新時代エンジニアの生き方", href: "https://www.docswell.com/s/kamibukuro18/5EY7D6-2025-10-08-124231" },
    { date: "2025.09.14", topic: "game", tag: "UNITY", title: "結局UnityはGitHub Copilotで超速コーディングするのが一番良い", href: "https://www.docswell.com/s/kamibukuro18/ZPGQ48-2025-09-15-134222" },
    { date: "", topic: "game", tag: "UNITY MCP", title: "UnityMCPはゲーム制作を変えるのか", href: "https://www.docswell.com/s/kamibukuro18/56EDPV-2025-10-08-125400" },
    { date: "", topic: "game", tag: "GAME DEV", title: "AI×ゲーム開発活用", href: "https://www.docswell.com/s/kamibukuro18/K44W18-2025-10-08-122822" },
    { date: "2025.08.28", topic: "media", tag: "IMAGE", title: "LT: いまさらMidjourney", href: "https://www.docswell.com/s/kamibukuro18/Z9MDPM-2025-10-08-130601" },
    { date: "", topic: "media", tag: "IMAGE", title: "nanobanana活用事例", href: "https://www.docswell.com/s/kamibukuro18/ZPG391-2025-09-27-112750" },
    { date: "", topic: "media", tag: "VIDEO", title: "AI動画作成の現状", href: "https://www.docswell.com/s/kamibukuro18/5YV64N-2025-10-08-124556" },
    { date: "", topic: "media", tag: "VIDEO", title: "Adobe Premiereの新機能がやばい話", href: "https://www.docswell.com/s/kamibukuro18/574D82-2025-10-08-121958" },
    { date: "2024.02.27", topic: "media", tag: "VIDEO", title: "LT: これが本当に使いやすい動画生成AIツール", href: "https://www.docswell.com/s/kamibukuro18/Z8WD3E-20240227lt" },
    { date: "", topic: "media", tag: "ART", title: "AIとアートの共存", href: "https://www.docswell.com/s/kamibukuro18/KJQYPJ-2025-10-08-122352" },
    { date: "2025.06.12", topic: "life", tag: "CLAUDE", title: "あなたを支える 最強のAIパートナー作成", href: "https://www.docswell.com/s/kamibukuro18/537D7D-2025-09-30-125740" },
    { date: "", topic: "life", tag: "AI PARTNER", title: "AIを使って毎日使うパートナーを作って生活と仕事を改善する", href: "https://www.docswell.com/s/kamibukuro18/Z8WDWQ-2025-09-30-125554" },
    { date: "2025.09.10", topic: "life", tag: "THINKING", title: "AIを使ってたら決断が鈍る", href: "https://www.docswell.com/s/kamibukuro18/5LV6Y3-2025-10-08-130752" },
    { date: "2025.08.29", topic: "life", tag: "LIFE", title: "AIを使ってダイエットしました。", href: "https://www.docswell.com/s/kamibukuro18/KM6RQE-2025-10-01-110442" },
    { date: "2025.08.13", topic: "life", tag: "BASICS", title: "AI用語解説", href: "https://www.docswell.com/s/kamibukuro18/KG247Q-2025-10-08-130352" },
    { date: "2024.06.20", topic: "life", tag: "BASICS", title: "AIを知ろう。セミナー資料", href: "https://www.docswell.com/s/kamibukuro18/ZQXQPW-20240620" },
  ],

  works: [
    { date: "2026.12", title: "X Bookmark Search", text: "Xのブックマークを保存し、キーワードとAIの意味検索で探せる個人用Webアプリ。", tech: "Python / OpenAI", image: "assets/opt/720/projects/x-bookmark-search-demo.webp", href: "entry.html?type=projects&slug=x-bookmark-search" },
    { date: "2026.10", title: "STAR FINCH", text: "全4面の縦スクロール弾幕STG。ブラウザーで遊べて、224の自動テストを用意。", tech: "Godot 4 / Web", image: "assets/opt/720/games/star-finch-real.webp", href: "entry.html?type=games&slug=star-finch" },
    { date: "2026.10", title: "IKEBUKURO RUN", text: "池袋のネオン街を走る3Dランゲーム。PCとスマートフォンの両方で遊べる。", tech: "Three.js / Blender", image: "assets/opt/720/games/ikebukuro-run-thumb-1280x720-20261022.webp", href: "entry.html?type=games&slug=neon-ikebukuro-run" },
    { date: "2026.10", title: "SHISHA SPIN", text: "55種類のフレーバーから今日の3種をスロットで選ぶ、ログイン不要のWebアプリ。", tech: "Web / Mobile", image: "assets/opt/720/games/shisha-spin-result-20261030.webp", href: "entry.html?type=games&slug=shisha-spin" },
    { date: "2026.10", title: "RESIDUAL SIGNAL", text: "AI制作の観察・組み替え・解放を、Canvasとタイポグラフィで体験する実験作品。", tech: "AI / Canvas", image: "assets/opt/720/projects/residual-signal-lab.webp", href: "entry.html?type=projects&slug=residual-signal-lab" },
    { date: "2026.10", title: "月白庵", text: "架空の高級旅館を題材にした、予約デモまでつながる商用サイト相当のコンセプト。", tech: "HTML / CSS / JS", image: "assets/opt/720/projects/tsukishiro-an.webp", href: "entry.html?type=projects&slug=tsukishiro-an" },
    { date: "2026", title: "ヨルノニワ", text: "夜間植物園のブランドサイト。花時計や入園券をちぎる体験をWebで表現。", tech: "HTML / CSS / JS", image: "assets/opt/720/projects/yoru-no-niwa-hero-2026-10-20.webp", href: "entry.html?type=projects&slug=yoru-no-niwa" },
    { date: "2026.10", title: "3Dモデル 103点", text: "日常の道具から建物まで、制作・保存済みの3Dモデルを検索できるカタログ。", tech: "Blender / GLB", image: "assets/opt/720/3d/lantern-court/lantern-court-01.webp", href: "models.html" },
    { date: "2026.09", title: "Crabhouse Opus", text: "Claude Opus と一緒に作った、ブラウザーで遊べる Web版 Crabhouse。", tech: "Claude / Web", image: "assets/opt/720/games/crabhouse-opus-official.webp", href: "entry.html?type=aiGames&slug=crabhouse-opus" },
    { date: "2026.04", title: "FlowSwitch", text: "URL・アプリ・ファイル・コマンドを作業モード単位でまとめて起動するデスクトップアプリ。", tech: "Tauri / Gumroad", image: "assets/opt/720/projects/flowswitch-gumroad.webp", href: "entry.html?type=projects&slug=flow-switch" },
    { date: "2026.04", title: "Steam Image Exporter", text: "1枚のキーアートから Steam ストア用の画像セットをまとめて書き出すデスクトップアプリ。", tech: "TypeScript / Gumroad", image: "assets/opt/720/projects/steam-image-exporter-gumroad.webp", href: "entry.html?type=projects&slug=steam-image-exporter" },
    { date: "2026", title: "リセマラ∞デスゲーマー", text: "漫画のコマに動きをつけるコミックモーション動画。案件として制作。", tech: "動画制作", image: "https://i.ytimg.com/vi/SNnzzYHkYT8/hqdefault.jpg", href: "entry.html?type=projects&slug=risemara-death-gamer-comic-motion" },
    { date: "2021.02", title: "Crabhouse", text: "2日で10万DL、App Storeランキング1位。テレビやニュースサイトでも紹介されたスマホゲーム。", tech: "iOS / Android", image: "assets/opt/720/games/crabhouse-thumbnail.webp", href: "entry.html?type=games&slug=crabhouse" },
    { date: "GAIBAKO", title: "GAIBAKOのゲーム", text: "ふっかつのじゅもん、ゴリラアツメ、SOINSU、私の肝臓ちゃん、ポテトを食べたいだけなんだよ、ファラオボーリング、ONLY MUSCLE、Ferret Dance、fLEAP、GRASP ALL、unGret など。", tech: "Mobile / PC", href: "https://gaibako.com/" },
    { date: "GAIBAKO", title: "フォートナイト向けゲーム", text: "GAIBAKOとして、フォートナイト向けのゲーム開発も手がけています。", tech: "Fortnite" },
  ],

  art: [
    { title: "細密画 / 台湾", text: "台湾の街並みを、ペンで描き込んだ細密画です。", image: "assets/profile/art-taiwan.webp" },
  ],

  skills: [
    "ゲーム開発（Unity / Godot / Three.js）",
    "AI活用セミナー・コンサル",
    "Claude Code / Codex / Cursor での開発",
    "Webアプリ・デスクトップアプリ（Tauri）",
    "サイト制作",
    "動画制作・AI動画",
    "3Dモデル制作（Blender）",
    "細密画・イラスト",
  ],

  media: ["ABEMA TV", "テレビ朝日", "日テレ news zero", "Yahoo!ニュース", "GIGAZINE", "ねとらぼ", "AUTOMATON", "bizSPA!フレッシュ", "SHIFT AI"],
};
