import type { Dict } from './pt';

const ja: Dict = {
  meta: {
    title: 'ダニエル・タンボン · 自動化 & AI',
    description:
      'ブラジル・サルヴァドールの開発者。自動化とAIが専門です。n8n、Python、AIで手作業のプロセスを自動化フローに変えます。',
  },

  ui: {
    skip: '本文へスキップ',
    nav: {
      home: 'ホーム',
      available: '受付中',
      menu: 'メニュー',
      sections: 'セクション',
      path: '道 · 道のり',
      themeToLight: 'ライトテーマに切り替え',
      themeToDark: 'ダークテーマに切り替え',
      language: '言語',
    },
    preloader: '灯籠に火をともしています',
    hero: {
      aria: '自己紹介',
      flow: 'フロー',
      state: { idle: '待機中', running: '実行中', done: '完了' },
      ctaProjects: 'プロジェクトを見る',
      ctaTalk: '話してみる',
      cue: 'スクロールして入る',
    },
    gateAbout: { jp: '門', caption: '鳥居 → 道場', aside: '門 · 入口' },
    about: {
      aside: '人 · 人物',
      photoAlt: 'ダニエル・タンボンの写真',
      whyKicker: 'なぜ日本なのか',
      whyTitle: ['なぜ', '道?'],
      practice: '実践では',
    },
    cut: {
      label: '斬',
      tag: '斬 · zan / 断ち切る',
      pains: ['スプレッドシート。', 'コピペ。', '忘れられた締め切り。'],
      title: ['手作業を断ち切る。', '残るのはフロー。'],
      lead: 'スプレッドシート、コピペ、忘れられた締め切りはムダです。一太刀で断ち切れば、残るのは自ら動くプロセスだけ。',
      hint: 'スクロールして斬る',
    },
    impact: { aside: '灯 · 灯籠', title: ['ひとつの灯籠に、', 'ひとつの成果。'] },
    method: { aside: '型 · 四つの型' },
    journey: {
      aside: '路 · 道のり',
      title: ['一歩一歩が、', '次の灯をともした。'],
      now: '現在',
      schoolKicker: '稽古',
      schoolTitle: '学歴',
    },
    gateDojo: { jp: '道場', caption: '道場', aside: '巻物 · 巻物' },
    projects: {
      title: ['', '巻物。'],
      lead: '道場には稽古の記録が残されています。ここにあるのは、実際の企業で毎日動いている自動化と、一行ずつ書き上げたシステムです。',
      count: '自動化 {a} 件 · コード {c} 件 · 横にスクロール →',
      automations: { title: '自動化', note: '本番で動く実際のフロー。現場から手作業を取り除いています。' },
      code: { title: 'コード', note: 'ゼロから作ったプロダクトとシステム。' },
      kindAuto: '自動化',
      kindCode: 'コード',
      live: 'サイトを見る',
      endLead: '新しい巻物を制作中。',
      all: 'GitHubですべて見る',
      shotAlt: '{p} のトップページ',
    },
    stack: { aside: '道具 · 道具' },
    contact: {
      aside: '月 · 水に映る月',
      title: ['あなたの業務に、', 'フローを。'],
      lead: '自動化、AI、お仕事のご相談など、お気軽にどうぞ。次にフローへ変わる手作業は、あなたのものかもしれません。',
      whatsapp: 'WhatsAppで連絡',
      write: 'メールを書く',
      copy: 'メールをコピー',
      copied: 'コピーしました',
      made: 'サルヴァドールにて Astro で制作',
      top: 'トップへ戻る',
    },
    mail: {
      title: ['メッセージを', '送る。'],
      lead: '1営業日以内に返信します。',
      name: 'お名前',
      email: 'メールアドレス',
      subject: '件名',
      subjects: ['お仕事のご相談', '自動化プロジェクト', 'ごあいさつ'],
      message: 'メッセージ',
      placeholder: '自動化したいプロセスを簡単に教えてください…',
      send: '送信する',
      sending: '送信中…',
      ok: '送信しました。ありがとうございます。すぐに返信します。',
      error: '送信できませんでした。もう一度お試しいただくか、WhatsAppをご利用ください。',
      close: '閉じる',
      required: 'お名前、メールアドレス、メッセージを入力してください。',
    },
    whatsappText: 'こんにちは、ダニエルさん。ポートフォリオを拝見しました。',
  },

  sections: {
    sobre: '紹介',
    corte: '斬',
    impacto: '成果',
    metodo: '方法',
    trajetoria: '経歴',
    projetos: 'プロジェクト',
    stack: '技術',
    contato: '連絡',
  },

  profile: {
    role: '自動化 & AI',
    current: 'Growth Ops @ Caffeine Army',
    tagline:
      'n8n、Python、AIで、手作業のプロセスを自動化フローに変えます。既製のツールで足りなければ、連携を自分で書きます。',
    manifesto: 'スプレッドシートとコピペ、そして誰かが締め切りを覚えていることに頼っている業務。そこが私の出番です。',
    bio: [
      'ブラジル・サルヴァドールの開発者で、自動化と人工知能を専門としています。現在は Caffeine Army の B2C Growth チームで Growth Operations のインターンとして働き、10件以上の自動化を届けてきました。',
      'UCSAL でソフトウェア工学を学び、プログラミングとイノベーションの学生団体 LAMIT に所属しています。Infinity School のフルスタック課程では、500人以上の受講生の中で首席でした。',
    ],
    facts: [
      { k: '拠点', v: 'ブラジル・サルヴァドール' },
      { k: '現在', v: 'Growth Ops · Caffeine Army' },
      { k: '学業', v: 'ソフトウェア工学 · UCSAL' },
      { k: '専門', v: 'n8n · Python · AI' },
    ],
  },

  why: {
    intro:
      '日本文化が好きなのは確かですが、理由はもっと具体的です。私の仕事を導く考え方は、日本で生まれました。道（どう）とは道のり。このサイトは私の道です。',
    items: [
      {
        title: '人の手を感じる自動化',
        text: '1896年、豊田佐吉は糸が切れると自ら止まる織機を作りました。トヨタはそれを原則に変えました。機械が働き、異常があれば止まって人を呼ぶ。',
        practice: 'Bahn フローがそれです。1日1,000件以上の注文を読み、異常を見つけて Slack でチームに知らせます。',
      },
      {
        title: '継続的な改善',
        text: '現場で働く人から、毎日少しずつ良くしていく。プロセスを見て、ムダ（無駄）を見つけ、断ち切る。',
        practice: '私の自動化はいつもここから始まります。コピペはムダです。',
      },
      {
        title: '学びの道',
        text: '道場で弟子は三つの段階を経ます。守は型を守り、破は型を破って応用し、離は自らの道をつくる。',
        practice: 'SERPRO と Infinity が守。Daten と Motoca が破。Caffeine Army で、離へ向かっています。',
      },
    ],
  },

  stages: { shu: '型を守る', ha: '型を破る', ri: '道をつくる' },

  metrics: [
    { prefix: 'R$ ', suffix: '千+', label: 'のコスト削減', source: 'AIブログ · Caffeine Army' },
    { prefix: '', suffix: '+', label: '件の注文を毎日処理', source: 'Bahn フロー · Caffeine Army' },
    { prefix: '最大 ', suffix: '', label: '件の入札をAIが読解', source: '手作業では1日20〜40件 · Daten' },
    { prefix: '', suffix: '+', label: '件の自動化を納品', source: 'Caffeine Army · 2026' },
    { prefix: 'Top ', suffix: '', label: '500人以上の受講生の中で', source: 'フルスタック課程 · Infinity School' },
  ],

  kata: [
    {
      reading: 'muda · ムダ',
      title: '見える化',
      text: '自動化の前に、まず理解します。実際に作業する人と話し、プロセスをありのままに描き、ムダを見つけます。スプレッドシート、コピペ、忘れられた締め切り。',
      node: { name: '現在のプロセス', lines: ['入力: sheet.xlsx', 'ボトルネック: コピペ', 'リスク: 締め切り忘れ'] },
    },
    {
      reading: 'jidoka · 人の手を感じる自動化',
      title: '自動化',
      text: 'n8n、Python、AIで手作業をフローに変えます。Daten では、入札書類の読解が手作業の1日20〜40件から、AIによる200〜500件になりました。',
      node: { name: 'AI · 入札書類の読解', lines: ['モデル: OpenAI', '入力: tender.pdf', '出力: 構造化データ'] },
      compare: { before: '手作業', beforeValue: '20〜40 / 日', after: 'AI', afterValue: '200〜500' },
    },
    {
      reading: 'tsuna · つなぐ',
      title: '連携',
      text: '既製のツールで足りなければ、連携を自分で書きます。REST API、Webhook、FastAPI で Shopify、HubSpot、Slack、Trello、WhatsApp をつなぎます。',
      node: { name: 'Webhook → API', lines: ['POST /orders', 'auth: token', 'retry: 3x'] },
    },
    {
      reading: 'kaizen · 改善',
      title: '監視',
      text: '良いフローは、道を外れたときに知らせてくれます。Slack と WhatsApp へのアラート、自動で作られるスプレッドシート、そして業務を止めないためのエラー処理。アラートの一つひとつが改善になります。',
      node: { name: 'アラート · Slack', lines: ['条件: 注文エラー', '作成: スプレッドシート', '通知: 担当チーム'] },
    },
  ],

  experience: {
    caffeine: {
      role: 'Growth Operations インターン',
      period: '2026年8月 — 現在',
      points: [
        'AIブログ: AIを組み込んで会社のブログを自動化し、R$ 8千以上のコストを削減。',
        'Bahn: 1日1,000件以上の注文を読み、異常を検出し、スプレッドシートを作成して Slack に通知するフロー。',
        'クリエイティブ: 広告クリエイティブを低コストで大量に制作するシステム。現在は動画制作にも対応中。',
        'API と Webhook で Shopify、HubSpot、Slack をつなぐ n8n フロー。',
      ],
    },
    motoca: {
      role: 'ジュニア開発者 · バックエンド',
      period: '2026年6月 — 7月',
      points: [
        'Ituran の API 連携を一元化し、ユーザー照会とバイクのロック解除を行う FastAPI ミドルウェア。',
        'CPF（ブラジルの納税者番号）を検証し、未登録の場合は Motoca の見込み客データを照会するエンドポイント。',
        '連携がフローを止めないための通信エラー処理。',
      ],
    },
    daten: {
      role: 'AIアナリスト',
      period: '2025年9月 — 2026年1月',
      points: [
        'AIが入札書類のPDFを読み、データを Excel に抽出する自動化。手作業の1日20〜40件に対し、200〜500件を処理。',
        'Trello（タスクの自動作成）と WhatsApp（結果と締め切りの通知）との連携。',
        '注意が必要な入札があるとアラートを出す、締め切り計算ルール。',
      ],
    },
    serpro: {
      role: 'テクノロジー・インターン',
      period: '2025年3月 — 9月',
      points: [
        '連邦公務員が使うシステム「Ocorrências」の要件分析と Figma によるプロトタイプ作成。',
        'ソフトウェア開発、技術文書、テスト、顧客対応。',
      ],
    },
  },

  education: {
    ucsal: { title: 'ソフトウェア工学', place: 'UCSAL', period: '2025 — 2028', note: '学士課程 在学中' },
    infinity: { title: 'フルスタック課程', place: 'Infinity School', period: '修了', note: '500人以上の中で首席' },
    lamit: { title: 'LAMIT', place: '学生団体', period: 'メンバー', note: 'プログラミングとイノベーション' },
    ufba: { title: 'コンピュータ工学', place: 'UFBA', period: '4学期', note: 'UCSAL へ転学' },
  },

  projects: {
    licitacoes: {
      title: 'AI入札書類リーダー',
      org: 'Daten Tecnologia · 2025',
      summary: 'AIが入札書類のPDFを読み、必要な情報を Excel に抽出し、Trello にタスクを作り、締め切りを WhatsApp で知らせます。',
      metric: { value: '200〜500', label: '件の入札を処理' },
      flow: ['PDF', 'AI', 'Excel', 'Trello', 'WhatsApp'],
    },
    bahn: {
      title: 'Bahn · 注文モニター',
      org: 'Caffeine Army · 2026',
      summary: 'その日のすべての注文を読み、異常を見つけ、スプレッドシートを作り、担当チームに Slack で知らせます。',
      metric: { value: '1,000+', label: '件の注文 / 日' },
      flow: ['注文', '検証', 'シート', 'Slack'],
    },
    'blog-ia': {
      title: 'AIブログ',
      org: 'Caffeine Army · 2026',
      summary: 'コンテンツ制作にAIを組み込んだ、会社ブログの自動化。',
      metric: { value: 'R$ 8千+', label: 'のコスト削減' },
      flow: ['原稿', 'AI', 'ブログ'],
    },
    criativos: {
      title: 'クリエイティブの量産',
      org: 'Caffeine Army · 2026',
      summary: '広告クリエイティブを低コストで大量に制作し、動画制作にも対応しつつあるシステム。',
      metric: { value: '量産', label: '低コストで' },
      flow: ['入力', 'AI', '素材', '動画'],
    },
    ituran: {
      title: 'Ituran ミドルウェア',
      org: 'Motoca · 2026',
      summary: 'CPF でユーザーを照会し、未登録なら見込み客データにフォールバックして、バイクのロックを解除する FastAPI ミドルウェア。',
      metric: { value: 'FastAPI', label: '堅牢な連携' },
      flow: ['CPF', 'FastAPI', 'Ituran API', '解除'],
    },
    labvivo: {
      title: 'LabVivo',
      org: 'ハッカソン · 2026',
      summary: '学校でのスマホの賢い使い方。教師が授業の流れを組み立て、スマホを休ませる時間と実験室にする時間をリアルタイムで切り替えます。AIチューター付き。',
    },
    'controle-gastos': {
      title: '家計管理',
      org: '技術課題 · 2026',
      summary: '家計のフルスタックシステム。人、収入、支出、個人別と全体の合計を管理し、REST API は独立しています。',
    },
    'email-marketing': {
      title: 'メールマーケティング自動化',
      org: '個人プロジェクト · 2025',
      summary: 'リスト、差し込みフィールド、予約配信、一斉送信、レポートを備えたキャンペーン管理。',
    },
    lucynara: {
      title: 'Lucynara Tambon 法律事務所',
      org: 'フリーランス · 2025',
      summary: '法律事務所のコーポレートサイト。レスポンシブ対応で、お問い合わせフォーム付き。',
    },
  },

  stack: {
    groups: { auto: '自動化 & AI', backend: 'バックエンド', frontend: 'フロントエンド', data: 'データ', tools: 'ツール' },
    marks: {
      auto: 'jidō · ひとりでに',
      backend: 'ura · 見えないところ',
      frontend: 'omote · 見えるところ',
      data: 'kura · 蔵',
      tools: 'dōgu · 道具',
    },
    names: { prompt: 'プロンプト設計', apis: 'REST API' },
  },
};

export default ja;
