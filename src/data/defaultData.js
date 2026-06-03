export const defaultEquipmentData = {
  "Microphones (マイクロフォン)": [
    "Neumann: U87Ai (1), U47fet (1), KM184 (2)",
    "AKG: C414EB (1), C414U-BLS (2), C452EB (1), D12 (1)",
    "Soundelux: U99 (1) ※U67系",
    "Stam Audio: SA-47 MK3 (1) ※U47 clone",
    "Austrian Audio: OC16 (1)",
    "Audio-Technica: AE2500 (1)",
    "Sennheiser: MD421-II (1), e906 (1)",
    "Shure: SM7B (1), SM57 (2), Beta57 (1), Beta58 (1), 545SD (1)"
  ],
  "Mic Preamps / Channel Strips": [
    "Baku Pro Audio: BCA73+ (Dual) (1) ※Neve1073 clone, BCA75 (500) (1) ※American",
    "Focusrite: ISA110LE (2)",
    "Amek: 9098EQ (2), 9098DMA (1)",
    "SSL: BIG SIX (4ch) (1)",
    "Chandler Limited: TG2-500 (1)",
    "IGS Audio: Pure Tube Channnel (1)",
    "Cranbourne Audio: Camden500 (2)",
    "OZ Design: Tube Microphone Amplifier -Platform- (1)"
  ],
  "Equalizers": [
    "Dangerous: BAX EQ (1)",
    "Chandler Limited: TG12345 MKIV (500) (1)",
    "LANG: PEQ-2 (1)",
    "Heritage Audio: Motorcity Equalizer (2)"
  ],
  "Compressors / Dynamics": [
    "Shinya's Studio: Vari-Nu (1) ※Varimu",
    "Empirical Labs: PUMP (500) (2) ※VCA",
    "Amek: 9098CL (1) ※VCA",
    "Warm Audio: WA76 mod. (1) ※FET",
    "OZ Design: Dual FET Compressor -CaplawBall- (1) ※FET",
    "Empress Effects: ECM519 (500) (1) ※FET",
    "Avalon Design: Vt747sp (1) ※OPT",
    "dbx: 520 (1) ※De-esser",
    "Elysia: Nvelope (1) ※Envelope Shaper",
    "Drawmer: DS201 (1) ※Gate"
  ],
  "Effects": [
    "Sony: MU-R201 (1) ※Reverb",
    "Meris: CXM1978 (1) ※Reverb",
    "Roland: SDD-320 Dimension D (1) ※Chorus"
  ],
  "DI / Reamp": [
    "Pueblo Audio: Songbird (1), OLLA DIT-1 (1) ※Tube",
    "Avalon Design: U5 (1)",
    "Countryman: TYPE85 (1)",
    "Radial: J48 (1), Reamp JCR (1)",
    "BOSS: DI-1 (1)",
    "Original: Motown Passive DI (1)"
  ],
  "Guitar & Bass Amps": [
    "Guitar Amp: Fender Bassman '68 (1), Matchless DC-30 (1), VOX AC-30TBX (1・メンテ中), Hiwatt Little P Rig (CP103 type) (1)",
    "Bass Amp: Ampeg V4-B (70s) (1), Ampeg B-15R (1), Sunn Concert Bass (70s) (1), Phil Jones Bass M-500 (1)"
  ],
  "Headphones": [
    "Verum Audio: Verum1 (1)",
    "Sony: MDR-CD900ST (1), MDR-7506 (1)",
    "Victor: HA-MX100V (2)",
    "Yamaha: HPH-MT8 (1)",
    "AKG: K240 Studio (1)"
  ],
  "DAW & Audio Interface": [
    "I/O: Avid HD i/o, Avid HD Omni (with HDX Card)",
    "DAW: Pro Tools Ultimate"
  ],
  "Plugins (ソフトウェア・プラグイン)": [
    "Pitch & Time Edit: Antares Auto-Tune Pro, Celemony Melodyne 5 Studio, Synchro Arts VocALign",
    "Bundle / DSP: Waves Horizon, UAD-2 (各種定番プラグイン完備), Plugin Alliance",
    "Noise Reduction: iZotope RX Advanced",
    "Others: FabFilter (Pro-Q3等), Soundtoys, Softube, Oeksound Soothe2, etc."
  ],
  "Monitoring & Others": [
    "Monitor Controller: SSL BIG SIX",
    "Monitors: Tannoy SGM10B (10インチ), Victor Wood Cone (3.5インチ), Logicool Z120BW, Auratone 5C Active (Mono)",
    "Others: Apogee BIG BEN, OZ design (Phantom Power, Cue Box, Talkback System)"
  ]
};

export const PRESET_TAGS = [
  "ボーカルミックス", "ロック", "バラード", "ポップ", "EDM", "アニソン系",
  "ボカロ系", "R&B", "ジャズ", "クラシック", "ヒップホップ", "その他"
];

export const defaultPricingData = {
  basePrice: 6600,
  packs: [
    { name: "4時間パック", price: 24200, desc: "シンガー・ナレーション・歌録りなど短時間収録向け" },
    { name: "6時間パック", price: 36300, desc: "バンド録音や複数曲の歌録りに最適" },
    { name: "8時間パック", price: 46200, desc: "本格的な1日収録・集中作業におすすめ" },
    { name: "ロックアウト(最大11時間)", price: 55800, desc: "機材セッティングから仕上げまでを1日で行う長時間利用向け" }
  ]
};

export const defaultBookings = [
  { id: 1, name: "山田太郎", date: "2026-06-15", time: "10:00 - 14:00", type: "ボーカル録音", status: "pending", plan: "4時間パック" },
  { id: 2, name: "Studio Band", date: "2026-06-18", time: "11:00 - 19:00", type: "バンド録音", status: "confirmed", plan: "8時間パック" },
  { id: 3, name: "佐藤花子", date: "2026-06-20", time: "13:00 - 19:00", type: "ナレーション", status: "completed", plan: "6時間パック" }
];

export const defaultPortfolioData = [
  {
    id: 1,
    title: "〇〇様 - 「歌ってみた」カバー",
    roles: ["Vocal Rec", "Pitch Edit", "Mix", "Mastering"],
    embedCode: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Dummy
  },
  {
    id: 2,
    title: "バンド△△様 - オリジナル楽曲",
    roles: ["Band Rec", "Mix", "Mastering"],
    embedCode: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Dummy
  }
];

export const defaultEngineersData = [
  {
    id: 1,
    name: "しえん",
    roles: ["mix"],
    description: "大手クリエイター様の作品から「初めての歌ってみた」まで、これまで800件以上の制作をお手伝いしてきました。\n\n■ 主な実績（敬称略）\nアマル / ぷりっつ / こーく-不透明- / 深淵組 / re;BON 様 ほか\n\n■ 大切にしていること\n技術で飾り立てること以上に、その歌が持つ「熱量」や「魅力」がまっすぐ届くことを一番に考えています。送っていただいた音源の良さを引き出し、クリアで解像度の高い音に仕上げます。\n\n■ ご依頼について\n・納期：基本7日以内（お急ぎの方もご相談ください）\n・初めての方へ：何をどう伝えればいいか分からなくても大丈夫です。イメージを伺いながら、一緒に「いい音」を探していければ嬉しいです。\n\nあなたにしか歌えない一曲を、最高の形にするお手伝いをさせてください。",
    imageUrl: "/images/sien.png",
    twitterUrl: "https://x.com/sien_mc09",
    tags: ["ボーカルミックス", "ボカロ系"],
    deliveryTime: "通常7日以内",
    email: "sien@example.com",
    autoCancelCount: 0,
    isAvailableForRouting: true,
    pricing: {
      standard: { name: "スタンダードプラン", price: 10000, enabled: true },
      oneChorus: { name: "ワンコーラスプラン", price: 6000, enabled: true },
      shortVideo: { name: "ショート動画用プラン", price: 4000, enabled: true },
      options: [
        { name: "ボーカルガイド作成", price: 2000, enabled: true }
      ]
    },
    portfolio: [
      { id: 1, title: "[歌ってみた]Campus mode!!/初星学園 ❴ぽぷ・にゃーちふぃんど/月見ひとか/純粋なの/re;BON❵", url: "https://www.youtube.com/watch?v=olpsRfUFdjw", notes: "MIX・マスタリングを担当いたしました。", role: "MIXのみ" },
      { id: 2, title: "【二度あることは三度ある】ダーリンゲームオーバーラブ（Cover）/とうにこ【四度目はない】", url: "https://www.youtube.com/watch?v=jaD7Q3c6Zrk", notes: "ボーカルMIXを担当しました。", role: "MIXのみ" },
      { id: 3, title: "【歌ってみた】天才 / SMITH(すみす)", url: "https://www.youtube.com/watch?v=E6bS-n2nx0g", notes: "", role: "MIXのみ" },
      { id: 4, title: "【子ﾗｲｵﾝ♀が】けっかおーらい/ヴィジランテOP【描いて歌ってみた】VTuber Cover", url: "https://www.youtube.com/watch?v=Le84jUtbRwo", notes: "", role: "MIXのみ" },
      { id: 5, title: "CH4NGE（Cover）/とうにこ", url: "https://www.youtube.com/watch?v=O48vUZACOWI", notes: "", role: "MIXのみ" }
    ]
  },
  {
    id: 6,
    name: "山内智博",
    roles: ["rec", "mix"],
    description: "あなたの音を、別の誰かの音にしない。\n声のクセも、息遣いも、演奏のわずかな揺れも——\nその人にしかない魅力を丁寧に引き出し、人の心に届く形へ整えます。\n\n音楽スタジオでの長年の現場経験と、音楽学校での教育経験を活かし、プロ・アマ、年齢・ジャンルを問わず幅広いアーティストの制作に携わっています。\n特に「自分らしさを残したい」「AIでは出せないニュアンスを大切にしたい」という方に寄り添ったREC＆MIXを得意としています。\n\n■ 活動拠点\n都内2スタジオを中心に、フリーランスとして柔軟に対応。\n\n■ 主な提携先\n・BASE SHIMOKITA\n・山小屋スタジオ\n・大塚マザーハウススタジオ\n\n■ その他\n・音研究サークル「音◯（おとまる）」主宰\n・noteで毎月制作や音に関する思いを更新中\n・Instagram（@tom_yamauchi）では瞬発的な音楽話や機材・制作Tipsを投稿",
    imageUrl: "",
    twitterUrl: "https://x.com/yamauchi_tom",
    tags: ["ロック", "バラード", "その他"],
    deliveryTime: "通常7日以内",
    email: "yamauchi@example.com",
    autoCancelCount: 0,
    isAvailableForRouting: true,
    isAvailableForRec: true,
    pricing: {
      standard: { name: "スタンダードプラン", price: 10000, enabled: true },
      oneChorus: { name: "ワンコーラスプラン", price: 6000, enabled: true },
      shortVideo: { name: "ショート動画用プラン", price: 4000, enabled: true },
      options: [
        { name: "ボーカルガイド作成", price: 2000, enabled: true }
      ]
    },
    portfolio: [
      { id: 1, title: "オリジナルバンドレコーディング", url: "https://www.youtube.com/watch?v=dummy1", notes: "バンド全体のRECおよびMIX・マスタリングを担当。", role: "REC & MIX" },
      { id: 2, title: "アコースティック弾き語り収録", url: "https://www.youtube.com/watch?v=dummy2", notes: "ボーカルとアコースティックギターの一発録り。", role: "RECのみ" }
    ]
  },
  {
    id: 4,
    name: "しんしゃん",
    roles: ["rec"],
    description: "山小屋スタジオの小屋長。ライトプランの専任エンジニアとして、あなたのレコーディングをフルサポートします！",
    imageUrl: "",
    twitterUrl: "",
    tags: ["ボーカルミックス", "ポップ", "その他"],
    deliveryTime: "要相談",
    email: "shinshan@example.com",
    autoCancelCount: 0,
    isAvailableForRouting: false,
    portfolio: []
  },
  {
    id: 2,
    name: "エンジニア A",
    roles: ["rec", "mix"],
    description: "ボーカルからバンドまで、録音から仕上げまでを一貫して担当可能です。幅広いジャンルに対応し、丁寧なディレクションでアーティストの魅力を引き出します。",
    imageUrl: "",
    twitterUrl: "",
    tags: ["ロック", "ポップ", "EDM", "ジャズ", "ヒップホップ"],
    deliveryTime: "要相談（通常2〜3週間）",
    email: "engineer_a@example.com",
    autoCancelCount: 0,
    isAvailableForRouting: true,
    pricing: {
      standard: { name: "スタンダードプラン", price: 8000, enabled: true },
      oneChorus: { name: "ワンコーラスプラン", price: 5000, enabled: true },
      shortVideo: { name: "ショート動画用プラン", price: 3000, enabled: true },
      options: [
        { name: "ボーカルガイド作成", price: 2000, enabled: false }
      ]
    },
    portfolio: []
  },
  {
    id: 3,
    name: "エンジニア B",
    roles: ["rec"],
    description: "最高の音で「録る」ことに特化したエンジニア。ボーカリストの息遣いから楽器の微細なニュアンスまで、妥協なく正確に収録します。",
    imageUrl: "",
    twitterUrl: "",
    tags: ["クラシック", "ジャズ", "その他"],
    deliveryTime: "REC当日データお渡し",
    email: "engineer_b@example.com",
    autoCancelCount: 0,
    isAvailableForRouting: true,
    portfolio: []
  },
  {
    id: 5,
    name: "エンジニア C",
    roles: ["mix"],
    description: "録音された素材を磨き上げ、市販CDレベルのクオリティに仕上げるミックス専門エンジニア。複雑なピッチ補正やノイズ除去も得意としています。",
    imageUrl: "",
    twitterUrl: "",
    tags: ["ボーカルミックス", "EDM", "R&B"],
    deliveryTime: "要相談（通常2週間）",
    email: "engineer_c@example.com",
    autoCancelCount: 0,
    isAvailableForRouting: true,
    pricing: {
      standard: { name: "スタンダードプラン", price: 12000, enabled: true },
      oneChorus: { name: "ワンコーラスプラン", price: 7000, enabled: true },
      shortVideo: { name: "ショート動画用プラン", price: 5000, enabled: true },
      options: [
        { name: "ボーカルガイド作成", price: 2500, enabled: true }
      ]
    },
    portfolio: []
  }
];

export const defaultLightPlanSlots = [
  { date: '2026-06-15', time: '13:00 - 16:00' },
  { date: '2026-06-22', time: '14:00 - 17:00' },
  { date: '2026-06-29', time: '10:00 - 13:00' }
];

export const defaultRoutingQueue = [1, 2, 3, 5, 6]; // IDs of available partner engineers

export const defaultRoutingJobs = [
  // Example dummy job to test the simulator
  // { id: 101, bookingName: "テストユーザー様", currentAssigneeId: 1, status: "routing", pendingSince: new Date().toISOString(), history: [] }
];
