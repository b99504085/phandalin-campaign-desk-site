const STORAGE_KEY = "phandalin-campaign-v1";
const UI_STORAGE_KEY = "phandalin-ui-preferences-v1";
const SAVE_SLOT_PREFIX = "phandalin-save-slot-v1-";
const SAVE_SLOT_COUNT = 6;
const CHAPTER_START_KEY = "phandalin-chapter-start-v1";
const API_KEY_STORAGE = {
  gemini: "phandalin-gemini-api-key",
  openai: "phandalin-openai-api-key"
};

const SCENE_BACKGROUND_RULES = [
  { asset: "assets/scenes/wave-echo-cave.jpg", terms: ["wave-echo", "wave echo", "迴音洞", "回音洞", "法術鍛爐"] },
  { asset: "assets/scenes/cragmaw-castle.jpg", terms: ["cragmaw-castle", "cragmaw castle", "克拉格堡"] },
  { asset: "assets/scenes/cragmaw-hideout.jpg", terms: ["cragmaw-hideout", "cragmaw hideout", "克拉格岩洞"] },
  { asset: "assets/scenes/redbrand-hideout.jpg", terms: ["redbrand-hideout", "redbrand hideout", "紅標藏身處", "莊園地下室"] },
  { asset: "assets/scenes/tresendar-manor.jpg", terms: ["tresendar", "崔森達莊園", "莊園廢墟"] },
  { asset: "assets/scenes/conyberry-ruins.jpg", terms: ["conyberry", "康尼貝利", "阿嘉莎"] },
  { asset: "assets/scenes/alderleaf-farm.jpg", terms: ["alderleaf", "榿木葉農場", "奎琳"] },
  { asset: "assets/scenes/shrine-of-luck.jpg", terms: ["shrine-of-luck", "shrine of luck", "幸運神殿", "蓋瑞爾"] },
  { asset: "assets/scenes/townmasters-hall.jpg", terms: ["townmaster", "townmaster's hall", "鎮長大廳", "哈賓"] },
  { asset: "assets/scenes/sleeping-giant.jpg", terms: ["sleeping-giant", "sleeping giant", "沉睡巨人"] },
  { asset: "assets/scenes/stonehill-inn.jpg", terms: ["stonehill", "石山旅館", "托本"] },
  { asset: "assets/scenes/miners-exchange.jpg", terms: ["miners-exchange", "miner's exchange", "礦工交易所", "哈莉亞"] },
  { asset: "assets/scenes/lionshield-coster.jpg", terms: ["lionshield", "lionshield coster", "獅盾商行", "琳妮"] },
  { asset: "assets/scenes/barthen-provisions.jpg", terms: ["barthen", "barthen's provisions", "巴爾騰交易站", "巴爾騰"] },
  { asset: "assets/scenes/phandalin-town.jpg", terms: ["phandalin", "凡戴林鎮", "凡戴林全景", "鎮上街道"] }
];

function resolveSceneBackground(scene = {}) {
  const haystack = [scene.id, scene.title, scene.subtitle]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  const rule = SCENE_BACKGROUND_RULES.find(({ terms }) =>
    terms.some((term) => haystack.includes(term.toLowerCase()))
  );
  return rule?.asset || scene.background || "assets/scenes/phandalin-town.jpg";
}

const baseState = {
  version: 1,
  campaignMode: "continuing",
  mode: "local",
  provider: "gemini",
  model: "gemini-3.5-flash",
  activeSpeaker: "party",
  chapter: {
    number: 2,
    label: "第二章",
    title: "凡戴林的陰影"
  },
  scene: {
    id: "barthen",
    title: "巴爾騰交易站",
    subtitle: "凡戴林鎮・午後",
    mood: "warm",
    background: "assets/scenes/barthen-provisions.jpg"
  },
  currency: { gp: 60, sp: 110, cp: 600 },
  characters: [
    {
      id: "vadania",
      name: "Vadania",
      zhName: "瓦達尼亞",
      player: "Gordon",
      profileImage: "assets/vadania-profile.png",
      gender: "男性",
      ancestry: "木精靈",
      className: "遊俠",
      level: 2,
      ac: 15,
      hp: 21,
      maxHp: 21,
      speed: 35,
      initiative: 3,
      proficiency: 2,
      hitDice: "2d10",
      accent: "#7ea67a",
      accentSoft: "rgba(73, 119, 76, .22)",
      abilities: { STR: 12, DEX: 17, CON: 13, INT: 10, WIS: 15, CHA: 8 },
      saves: { STR: 3, DEX: 5, CON: 1, INT: 0, WIS: 2, CHA: -1 },
      skills: {
        "動物馴養": 4, "運動": 3, "自然": 2, "察覺": 4, "隱匿": 5, "生存": 4
      },
      spellSlots: { current: 2, max: 2 },
      spells: ["獵人印記", "治療傷勢"],
      attacks: ["長弓 +7，1d8+3 穿刺，射程 150/600 呎", "短劍 +5，1d6+3 穿刺，觸及 5 呎"],
      features: ["狙擊戰鬥風格", "精靈血統", "出神", "野性面具"],
      equipment: {
        armor: { id: "studded-leather", name: "鑲釘皮甲", slot: "armor", acBase: 12, dexCap: null, notes: "目前 AC 15（12 + 敏捷 3）" },
        mainHand: { id: "shortsword", name: "短劍", slot: "mainHand", attackBonus: 5, damage: "1d6+3 穿刺", range: "觸及 5 呎" },
        offHand: null,
        ranged: { id: "longbow", name: "長弓", slot: "ranged", attackBonus: 7, damage: "1d8+3 穿刺", range: "150/600 呎" },
        focus: null,
        accessory: null
      },
      conditions: []
    },
    {
      id: "serene",
      name: "Serene",
      zhName: "瑟琳",
      player: "Serene",
      profileImage: "assets/serene-profile.png",
      gender: "女性",
      ancestry: "高等精靈",
      className: "法師",
      level: 2,
      ac: 12,
      hp: 12,
      maxHp: 12,
      speed: 35,
      initiative: 2,
      proficiency: 2,
      hitDice: "2d6",
      accent: "#8ea7d7",
      accentSoft: "rgba(70, 92, 150, .25)",
      abilities: { STR: 10, DEX: 14, CON: 12, INT: 15, WIS: 13, CHA: 8 },
      saves: { STR: 0, DEX: 2, CON: 1, INT: 4, WIS: 3, CHA: -1 },
      skills: {
        "奧秘（專精）": 6, "歷史": 4, "調查": 4, "自然": 4, "生存": 3
      },
      spellSlots: { current: 3, max: 3 },
      spells: ["護盾術", "魔法飛彈", "催眠術", "魔法伎倆"],
      attacks: ["冰霜射線 +4，1d8 寒冷，射程 60 呎", "電擊之觸 +4，1d8 閃電，觸及 5 呎"],
      features: ["學者：奧秘專精", "奧術恢復", "黑暗視覺", "敏銳感官：生存", "精靈血統", "出神", "高等精靈血統"],
      equipment: {
        armor: null,
        mainHand: null,
        offHand: null,
        ranged: null,
        focus: null,
        accessory: null
      },
      conditions: []
    }
  ],
  quests: [
    {
      id: "redbrands",
      type: "main",
      status: "active",
      title: "討伐紅標流氓",
      description: "紅標流氓盤據凡戴林，老巢位於崔森達莊園地下。",
      next: "調查莊園入口，或先在鎮上蒐集情報。",
      progress: 18
    },
    {
      id: "gundren",
      type: "main",
      status: "active",
      title: "尋找矮人岡德倫",
      description: "岡德倫與迴音洞地圖被送往克拉格堡。",
      next: "找出克拉格堡的位置。",
      progress: 22
    },
    {
      id: "lionshield",
      type: "side",
      status: "active",
      title: "歸還獅盾商行物資",
      description: "將藍色獅子標誌木箱交還琳妮・灰風。",
      next: "前往斜對面的獅盾商行。",
      progress: 70
    },
    {
      id: "sildar",
      type: "side",
      status: "active",
      title: "希爾達的承諾",
      description: "前往鎮長大廳處理 50 gp 護衛報酬，打聽伊亞諾。",
      next: "與希爾達前往鎮長大廳。",
      progress: 55
    },
    {
      id: "agatha",
      type: "side",
      status: "active",
      title: "女妖之謎",
      description: "持銀梳前往康尼貝利廢墟，向阿嘉莎詢問法術書。",
      next: "準備旅程補給後出發。",
      progress: 8
    },
    {
      id: "cragmaw",
      type: "main",
      status: "completed",
      title: "掃蕩克拉格岩洞",
      description: "擊敗克拉格並救出希爾達，全隊升至 2 級。",
      next: "",
      progress: 100
    },
    {
      id: "delivery",
      type: "main",
      status: "completed",
      title: "運送岡德倫的物資",
      description: "牛車已交付巴爾騰，每人取得 10 gp 尾款。",
      next: "",
      progress: 100
    }
  ],
  inventory: [
    { id: "lionshield-crates", name: "獅盾商行失竊木箱", qty: 1, notes: "藍色獅子標誌，待歸還", icon: "箱" },
    { id: "arrows", name: "長弓箭矢（Vadania）", qty: 20, notes: "戰後可回收約一半", icon: "矢" },
    { id: "potions", name: "治療藥水", qty: 2, notes: "恢復 2d4+2 HP", icon: "藥" },
    { id: "rations", name: "口糧", qty: 10, notes: "每人每日 1 份", icon: "糧" },
    { id: "frog", name: "玉石青蛙雕像", qty: 1, notes: "估值 40 gp", icon: "玉" },
    { id: "comb", name: "銀梳子", qty: 1, notes: "蓋瑞爾修女託付", icon: "梳" },
    { id: "explorer-kit", name: "探險家套件", qty: 1, notes: "Vadania", icon: "包" },
    { id: "scholar-kit", name: "學者套件", qty: 1, notes: "Serene", icon: "書" },
    { id: "phandalin-map", name: "凡戴林鎮地圖", qty: 1, notes: "標示商店、旅館、重要 NPC 與危險區域；點擊可查看。", icon: "圖", asset: "assets/phandalin-town-map.png", itemType: "map" }
  ],
  companions: ["sildar"],
  npcs: {
    barthen: {
      name: "艾爾瑪・巴爾騰",
      title: "巴爾騰交易站店主",
      portrait: "assets/barthen-portrait.png",
      disposition: "友善而憂心",
      description: "年長、務實的商人，對岡德倫的失蹤十分擔心，也畏懼鎮上的紅標流氓。"
    },
    sildar: {
      name: "希爾達・冬風",
      title: "領主聯盟戰士",
      portrait: "",
      disposition: "堅定、疲憊",
      description: "岡德倫的護衛。希望重建凡戴林秩序，並尋找失蹤同僚伊亞諾・阿爾布雷克。"
    }
  },
  history: [
    {
      type: "narrator",
      speaker: "艾爾瑪・巴爾騰",
      title: "巴爾騰交易站店主",
      portrait: "assets/barthen-portrait.png",
      text: "巴爾騰把最後幾枚金幣推過木櫃檯，粗糙的指節在桌面上輕敲兩下。\n\n「二十枚金幣，兩位都辛苦了。岡德倫總說你們值得信任……但他現在還沒回來，這讓我很不安。」\n\n他朝窗外斜對面的商行抬了抬下巴，又看向整裝待發的希爾達。\n\n「那些藍獅子木箱屬於獅盾商行。你們可以先去還貨；或者，跟冬風先生去鎮長大廳。只是小心些，紅標那些人不喜歡外地英雄。」",
      rolls: []
    }
  ],
  ledger: [],
  ledgerVersion: 2,
  inventoryLedger: [],
  inventoryLedgerVersion: 1,
  stateAudit: [],
  shopOfferSelections: {},
  pendingTrade: null,
  pendingChanges: null,
  pendingCheck: null,
  shopOffers: [],
  choices: [
    "把木箱送去獅盾商行，拜訪琳妮・灰風。",
    "跟希爾達前往鎮長大廳，領取護衛費並打聽伊亞諾。",
    "先向巴爾騰追問紅標流氓與崔森達莊園的情報。"
  ],
  chronicle: [
    { title: "抵達凡戴林", text: "在石山旅館完成長休，遭遇紅標流氓挑釁。" },
    { title: "救出希爾達", text: "掃蕩克拉格岩洞，得知岡德倫被送往克拉格堡。" },
    { title: "三豬徑伏擊", text: "擊敗哥布林伏兵，循跡找到克拉格岩洞。" },
    { title: "接受委託", text: "在無冬城接下岡德倫的運貨工作。" }
  ]
};

const clone = (value) => JSON.parse(JSON.stringify(value));
const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");
const formatStoryText = (value = "") => String(value)
  .trim()
  .split(/\n\s*\n+/)
  .filter(Boolean)
  .map((paragraph) =>
    `<span class="story-paragraph">${escapeHtml(paragraph).replaceAll("\n", "<br>")}</span>`
  )
  .join("");
const el = (id) => document.getElementById(id);

const UI_TEXT = {
  zh: {
    startScreen: "開始畫面",
    campaignTitle: "凡戴林的失落礦坑",
    campaignDesk: "凡戴林戰役桌面",
    newAdventure: "新的冒險",
    continueJourney: "繼續旅程",
    adjustValues: "手動調整數值",
    audio: "環境音樂",
    dice: "擲骰器",
    saveLoad: "存檔與讀檔",
    settings: "設定",
    party: "隊伍",
    adventure: "冒險",
    journal: "日誌",
    partyStatus: "隊伍狀態",
    companions: "同行者",
    partyResources: "隊伍資源",
    gold: "金幣",
    details: "明細",
    actingCharacter: "行動角色",
    wholeParty: "全隊",
    actionPlaceholder: "自由描述你們想做什麼，或直接對 NPC 說話…",
    confirmChangesPlaceholder: "請先確認或取消上方的數值變動…",
    takeAction: "採取行動",
    backpackNotes: "背包與筆記",
    quests: "任務",
    sharedInventory: "共用物品",
    chronicle: "紀事",
    noCompanions: "目前沒有同行者。",
    mixedLevels: "不同等級",
    spellSlots: "法術",
    initiative: "先攻",
    perception: "察覺",
    mainQuests: "主線任務",
    sideQuests: "支線與線索",
    completed: "已完成",
    noQuests: "目前沒有任務。",
    goldCoin: "金幣 GP",
    silverCoin: "銀幣 SP",
    copperCoin: "銅幣 CP",
    sharedItemList: "共用物品清單",
    itemKinds: "種物品",
    view: "查看",
    edit: "編輯",
    remove: "移除",
    empty: "空",
    notEquipped: "目前未裝備",
    armor: "護甲",
    mainHand: "主手",
    offHand: "副手",
    ranged: "遠程武器",
    focus: "施法法器",
    accessory: "飾品／其他",
    hpDefense: "生命值 / 防禦",
    hp: "生命值",
    level: "等級",
    attack: "攻擊",
    spells: "法術",
    proficientSkills: "熟練技能",
    traitsStats: "特性與數值",
    equipmentSlots: "裝備欄",
    speed: "速度",
    hitDice: "生命骰",
    damage: "傷害",
    range: "射程",
    hit: "命中",
    equipped: "已裝備",
    ruleHelp: "規則說明",
    knownNpc: "KNOWN NPC",
    servings: "份",
    currencyConverter: "貨幣換算",
    currencyNote: "錢包會自動換算：10 CP = 1 SP，10 SP = 1 GP。",
    addItemManual: "手動新增物品",
    addItemManualNote: "自動同步漏掉時，可在這裡補登；所有手動異動都會留下紀錄。",
    itemName: "物品名稱",
    quantity: "數量",
    iconText: "圖示文字",
    optionalNotes: "備註（選填）",
    addSharedItem: "新增到共用物品",
    inventoryLedger: "物品異動明細",
    transactionLedger: "完整交易明細",
    entriesCount: "共 {count} 筆",
    noInventoryLedger: "尚無物品異動紀錄。",
    noTransactionLedger: "尚無交易紀錄。",
    manualBalanceCorrection: "手動校正餘額",
    manualBalanceCorrectionNote: "只在舊版漏記或確認帳目錯誤時使用；校正也會完整留下紀錄。",
    addBack: "加回",
    subtract: "扣除",
    amount: "金額",
    correctionReason: "校正原因，例如：補回誤扣的 40 gp",
    applyCorrection: "記錄並套用校正",
    balance: "餘額",
    reverseBadTransaction: "撤銷錯誤交易",
    timeUnknown: "時間未記錄",
    openingList: "起始清單",
    notCompleted: "未成交",
    reversed: "已撤銷",
    saveEmpty: "空白存檔",
    noSaveYet: "尚未儲存進度",
    unnamedChapter: "未命名章節",
    unknownScene: "未知場景",
    saveSlot: "存檔格 {slot}",
    deleteSaveSlot: "刪除第 {slot} 格存檔",
    saveHint: "選擇一個格子儲存目前進度；已有存檔時會先詢問是否覆蓋。",
    loadHint: "選擇一個已有進度的格子讀取存檔。",
    dmThinking: "地下城主思考中",
    pendingCheckPlaceholder: "請先完成上方的判定…",
    freeRollContext: "自由擲骰，不會自動改變劇情進度。",
    freeRollResult: "選擇骰子、顆數、加值與模式。催眠術可用 5 顆 d8 相加。",
    pendingRollResult: "擲出 d20 後，確認結果交給地下城主",
    diceRolling: "命運之骰滾動中…",
    diceRollingSum: "{count} 顆骰子相加中…",
    close: "關閉",
    mainNav: "主要功能",
    adjustIcon: "調",
    audioIcon: "音",
    diceIcon: "骰",
    saveIcon: "存",
    settingsIcon: "設",
    openPartyPanel: "打開隊伍面板",
    backToAdventure: "回到冒險",
    openJournalPanel: "打開背包與筆記",
    closeSidePanel: "關閉側邊面板",
    collapsePartyPanel: "收合隊伍側欄",
    expandJournalPanel: "展開背包與筆記側欄",
    storyFontSize: "冒險文字大小",
    decreaseStoryFont: "縮小冒險文字",
    increaseStoryFont: "放大冒險文字",
    createNewParty: "建立新手冒險隊伍",
    newAdventureIntro: "先決定兩位角色的名稱、代稱、種族與職業。系統會自動準備適合新手的一級能力、裝備與法術，接著從無冬城的岡德倫委託開始。",
    characterOne: "角色一",
    characterTwo: "角色二",
    characterName: "角色名稱",
    pronoun: "代稱",
    ancestry: "種族",
    className: "職業",
    backToTitle: "返回開始畫面",
    beginChapterOne: "開始第一章",
    manualStateControl: "手動調整遊戲數值",
    manualStateIntro: "用於修正 AI 漏掉的變化。每次套用都會保留調整紀錄。",
    fateDice: "命運之骰",
    freeRoll: "自由擲骰",
    diceCount: "顆數",
    diceModifier: "加值",
    diceMode: "模式",
    diceNormal: "一般",
    diceAdvantage: "優勢",
    diceDisadvantage: "劣勢",
    diceSum: "多顆相加",
    rollDice: "擲骰",
    playDiceAnimation: "播放擲骰動畫",
    showResultNow: "立即顯示結果",
    chooseADie: "選擇一顆骰子",
    acceptRoll: "採用結果並繼續冒險",
    campaignArchive: "戰役存檔",
    saveMode: "存檔",
    loadMode: "讀檔",
    saveOperation: "存檔操作",
    externalBackup: "外部備份",
    backupJson: "下載或匯入 JSON 檔案",
    exportBackup: "匯出備份",
    importBackup: "匯入備份",
    campaignSettings: "戰役設定",
    dmMode: "地下城主模式",
    aiService: "AI 服務",
    localStory: "本機預設劇情",
    model: "模型",
    checkingConnection: "正在檢查 AI 連線...",
    enterGeminiKey: "輸入 Gemini API Key",
    enterOpenAiKey: "輸入以 sk- 開頭的 OpenAI API Key",
    rememberBrowser: "儲存在此瀏覽器，下次自動連線",
    connectGemini: "連接 Gemini",
    connectOpenAi: "連接 OpenAI",
    clearConnection: "清除此連線",
    saveManagement: "存檔管理",
    openSaveManager: "開啟存檔／讀檔",
    returnToTitle: "回到開始畫面",
    resetChapter: "重設本章",
    apiKeyNote: "未勾選時，API Key 只保留到本頁關閉。勾選後會以純文字儲存在這台電腦的瀏覽器中，但不會包含在戰役存檔裡。只建議在自己的電腦使用。",
    languageChanged: "介面語言已切換為中文"
  },
  en: {
    startScreen: "Start screen",
    campaignTitle: "Lost Mine of Phandelver",
    campaignDesk: "Phandalin Campaign Desk",
    newAdventure: "New Adventure",
    continueJourney: "Continue Journey",
    adjustValues: "Adjust Values",
    audio: "Ambient Audio",
    dice: "Dice Roller",
    saveLoad: "Save / Load",
    settings: "Settings",
    party: "Party",
    adventure: "Adventure",
    journal: "Journal",
    partyStatus: "Party Status",
    companions: "Companions",
    partyResources: "Party Resources",
    gold: "Gold",
    details: "Ledger",
    actingCharacter: "Acting Character",
    wholeParty: "Whole Party",
    actionPlaceholder: "Describe what you want to do, or speak directly to an NPC…",
    confirmChangesPlaceholder: "Please confirm or cancel the pending changes above…",
    takeAction: "Take Action",
    backpackNotes: "Backpack & Notes",
    quests: "Quests",
    sharedInventory: "Shared Items",
    chronicle: "Chronicle",
    noCompanions: "There are no companions at present.",
    mixedLevels: "Mixed Levels",
    spellSlots: "Spells",
    initiative: "Initiative",
    perception: "Perception",
    mainQuests: "Main Quests",
    sideQuests: "Side Quests & Clues",
    completed: "Completed",
    noQuests: "There are no quests at present.",
    goldCoin: "Gold GP",
    silverCoin: "Silver SP",
    copperCoin: "Copper CP",
    sharedItemList: "Shared Item List",
    itemKinds: "item types",
    view: "View",
    edit: "Edit",
    remove: "Remove",
    empty: "Empty",
    notEquipped: "Not currently equipped",
    armor: "Armor",
    mainHand: "Main Hand",
    offHand: "Off Hand",
    ranged: "Ranged Weapon",
    focus: "Arcane Focus",
    accessory: "Accessory / Other",
    hpDefense: "Hit Points / Defense",
    hp: "Hit Points",
    level: "Level",
    attack: "Attacks",
    spells: "Spells",
    proficientSkills: "Proficient Skills",
    traitsStats: "Traits & Stats",
    equipmentSlots: "Equipment Slots",
    speed: "Speed",
    hitDice: "Hit Dice",
    damage: "Damage",
    range: "Range",
    hit: "Hit",
    equipped: "Equipped",
    ruleHelp: "Rules Help",
    knownNpc: "KNOWN NPC",
    servings: "days",
    currencyConverter: "Currency Converter",
    currencyNote: "The purse converts automatically: 10 CP = 1 SP, 10 SP = 1 GP.",
    addItemManual: "Manually Add Item",
    addItemManualNote: "If automatic syncing misses something, add it here. Manual changes are recorded.",
    itemName: "Item name",
    quantity: "Quantity",
    iconText: "Icon text",
    optionalNotes: "Notes (optional)",
    addSharedItem: "Add to Shared Items",
    inventoryLedger: "Item Change Log",
    transactionLedger: "Full Transaction Ledger",
    entriesCount: "{count} entries",
    noInventoryLedger: "No item changes recorded yet.",
    noTransactionLedger: "No transaction records yet.",
    manualBalanceCorrection: "Manual Balance Correction",
    manualBalanceCorrectionNote: "Use this only for old missed entries or confirmed account errors. Corrections are recorded.",
    addBack: "Add Back",
    subtract: "Subtract",
    amount: "Amount",
    correctionReason: "Correction reason, e.g. restore an incorrect 40 gp deduction",
    applyCorrection: "Record and Apply Correction",
    balance: "Balance",
    reverseBadTransaction: "Reverse Bad Transaction",
    timeUnknown: "Time not recorded",
    openingList: "Opening list",
    notCompleted: "Not completed",
    reversed: "Reversed",
    saveEmpty: "Empty Save",
    noSaveYet: "No progress saved yet",
    unnamedChapter: "Unnamed Chapter",
    unknownScene: "Unknown Scene",
    saveSlot: "Save Slot {slot}",
    deleteSaveSlot: "Delete save slot {slot}",
    saveHint: "Choose a slot to save current progress. Existing saves ask before overwrite.",
    loadHint: "Choose an existing slot to load progress.",
    dmThinking: "DM is thinking",
    pendingCheckPlaceholder: "Please complete the check above first…",
    freeRollContext: "Free rolling; this will not automatically change story progress.",
    freeRollResult: "Choose dice, count, modifier, and mode. Hypnotic Pattern can use 5d8 summed.",
    pendingRollResult: "Roll d20, then confirm the result for the Dungeon Master.",
    diceRolling: "The die of fate is rolling…",
    diceRollingSum: "Rolling and summing {count} dice…",
    close: "Close",
    mainNav: "Main navigation",
    adjustIcon: "Adj",
    audioIcon: "Aud",
    diceIcon: "Die",
    saveIcon: "Save",
    settingsIcon: "Set",
    openPartyPanel: "Open party panel",
    backToAdventure: "Back to adventure",
    openJournalPanel: "Open backpack and notes",
    closeSidePanel: "Close side panel",
    collapsePartyPanel: "Collapse party sidebar",
    expandJournalPanel: "Expand backpack and notes sidebar",
    storyFontSize: "Adventure text size",
    decreaseStoryFont: "Decrease adventure text size",
    increaseStoryFont: "Increase adventure text size",
    createNewParty: "Create a New Adventuring Party",
    newAdventureIntro: "Choose names, pronouns, ancestries, and classes for two characters. The system prepares beginner-friendly level 1 abilities, equipment, and spells, then begins with Gundren's job in Neverwinter.",
    characterOne: "Character One",
    characterTwo: "Character Two",
    characterName: "Character Name",
    pronoun: "Pronoun",
    ancestry: "Ancestry",
    className: "Class",
    backToTitle: "Back to Title",
    beginChapterOne: "Begin Chapter One",
    manualStateControl: "Manual Game State Control",
    manualStateIntro: "Use this to correct changes the AI missed. Every applied adjustment is recorded.",
    fateDice: "Dice of Fate",
    freeRoll: "Free Roll",
    diceCount: "Count",
    diceModifier: "Modifier",
    diceMode: "Mode",
    diceNormal: "Normal",
    diceAdvantage: "Advantage",
    diceDisadvantage: "Disadvantage",
    diceSum: "Sum Multiple Dice",
    rollDice: "Roll Dice",
    playDiceAnimation: "Play dice animation",
    showResultNow: "Show Result Now",
    chooseADie: "Choose a die",
    acceptRoll: "Use Result and Continue",
    campaignArchive: "Campaign Archive",
    saveMode: "Save",
    loadMode: "Load",
    saveOperation: "Save Operations",
    externalBackup: "External Backup",
    backupJson: "Download or import a JSON file",
    exportBackup: "Export Backup",
    importBackup: "Import Backup",
    campaignSettings: "Campaign Settings",
    dmMode: "Dungeon Master Mode",
    aiService: "AI Service",
    localStory: "Local Story Branch",
    model: "Model",
    checkingConnection: "Checking AI connection...",
    enterGeminiKey: "Enter Gemini API Key",
    enterOpenAiKey: "Enter an OpenAI API Key beginning with sk-",
    rememberBrowser: "Store in this browser and reconnect next time",
    connectGemini: "Connect Gemini",
    connectOpenAi: "Connect OpenAI",
    clearConnection: "Clear this connection",
    saveManagement: "Save Management",
    openSaveManager: "Open Save / Load",
    returnToTitle: "Return to Title",
    resetChapter: "Reset Chapter",
    apiKeyNote: "If unchecked, the API key remains only until this page closes. If checked, it is stored as plain text in this browser on this computer, but it is never included in campaign save files. Recommended only on your own device.",
    languageChanged: "Interface language changed to English"
  }
};

function t(key) {
  const language = panelPreferences?.language === "en" ? "en" : "zh";
  return UI_TEXT[language][key] ?? UI_TEXT.zh[key] ?? key;
}

function tt(key, values = {}) {
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, value),
    t(key)
  );
}

function ui(zh, en) {
  return panelPreferences?.language === "en" ? en : zh;
}

const EN_TEXT = {
  "第二章": "Chapter Two",
  "第一章": "Chapter One",
  "凡戴林的陰影": "Shadows of Phandalin",
  "無冬城的委託": "A Job from Neverwinter",
  "巴爾騰交易站": "Barthen's Provisions",
  "凡戴林鎮・午後": "Phandalin ・ Afternoon",
  "獅盾商行": "Lionshield Coster",
  "凡戴林鎮・商業街": "Phandalin ・ Trade Street",
  "鎮長大廳": "Townmaster's Hall",
  "凡戴林鎮・行政廳": "Phandalin ・ Town Hall",
  "漂流木酒館": "Driftwood Tavern",
  "無冬城・傍晚": "Neverwinter ・ Evening",
  "凡戴林鎮": "Phandalin",
  "無冬城": "Neverwinter",
  "未知地點": "Unknown Location",
  "男性": "male",
  "女性": "female",
  "中性": "they/them",
  "未登記": "unspecified",
  "木精靈": "Wood Elf",
  "高等精靈": "High Elf",
  "人類": "Human",
  "丘陵矮人": "Hill Dwarf",
  "輕足半身人": "Lightfoot Halfling",
  "遊俠": "Ranger",
  "法師": "Wizard",
  "戰士": "Fighter",
  "盜賊": "Rogue",
  "牧師": "Cleric",
  "力量": "Strength",
  "敏捷": "Dexterity",
  "體質": "Constitution",
  "智力": "Intelligence",
  "感知": "Wisdom",
  "魅力": "Charisma",
  "察覺": "Perception",
  "隱匿": "Stealth",
  "自然": "Nature",
  "生存": "Survival",
  "洞悉": "Insight",
  "運動": "Athletics",
  "奧秘（高等精靈）": "Arcana (High Elf)",
  "歷史": "History",
  "調查": "Investigation",
  "長弓 +7，1d8+3 穿刺，射程 150/600 呎": "Longbow +7, 1d8+3 piercing, range 150/600 ft.",
  "短劍 +5，1d6+3 穿刺，近戰 5 呎": "Shortsword +5, 1d6+3 piercing, melee 5 ft.",
  "冰霜射線 +4，1d8 冰冷，射程 60 呎": "Ray of Frost +4, 1d8 cold, range 60 ft.",
  "電擊之觸 +4，1d8 閃電，近戰 5 呎": "Shocking Grasp +4, 1d8 lightning, melee 5 ft.",
  "治療傷勢": "Cure Wounds",
  "獵人印記": "Hunter's Mark",
  "護盾術": "Shield",
  "魔法飛彈": "Magic Missile",
  "偵測魔法": "Detect Magic",
  "催眠術": "Hypnotic Pattern",
  "狙擊戰鬥風格": "Archery Fighting Style",
  "精靈血統": "Elven Lineage",
  "出神": "Trance",
  "野性面具": "Mask of the Wild",
  "奧術師的學識": "Arcane Scholar",
  "法術書": "Spellbook",
  "奧術恢復": "Arcane Recovery",
  "高等精靈血統": "High Elf Lineage",
  "鑲釘皮甲": "Studded Leather Armor",
  "短劍": "Shortsword",
  "長弓": "Longbow",
  "銀梳子": "Silver Comb",
  "治療藥水": "Potion of Healing",
  "口糧": "Rations",
  "探險家套件": "Explorer's Pack",
  "學者套件": "Scholar's Pack",
  "凡戴林鎮地圖": "Map of Phandalin",
  "獅盾商行失竊木箱": "Stolen Lionshield Crate",
  "長弓箭矢（Vadania）": "Longbow Arrows (Vadania)",
  "青蛙造型祖母綠": "Frog-shaped Emerald",
  "討伐紅標流氓": "Deal with the Redbrands",
  "尋找矮人岡德倫": "Find Gundren Rockseeker",
  "歸還獅盾商行物資": "Return Lionshield Supplies",
  "希爾達的承諾": "Sildar's Promise",
  "女妖之謎": "The Banshee's Riddle",
  "掃蕩克拉格岩洞": "Clear Cragmaw Hideout",
  "運送岡德倫的物資": "Deliver Gundren's Supplies",
  "紅標流氓盤據凡戴林，老巢位於崔森達莊園地下。": "The Redbrands terrorize Phandalin; their lair lies beneath Tresendar Manor.",
  "調查莊園入口，或先在鎮上蒐集情報。": "Investigate the manor entrance, or gather more information in town first.",
  "岡德倫與迴音洞地圖被送往克拉格堡。": "Gundren and the Wave Echo Cave map were taken to Cragmaw Castle.",
  "找出克拉格堡的位置。": "Find the location of Cragmaw Castle.",
  "將藍色獅子標誌木箱交還琳妮・灰風。": "Return the blue-lion-marked crates to Linene Graywind.",
  "前往斜對面的獅盾商行。": "Go to the Lionshield Coster across the street.",
  "前往鎮長大廳處理 50 gp 護衛報酬，打聽伊亞諾。": "Go to the Townmaster's Hall about the 50 gp escort reward and ask about Iarno.",
  "與希爾達前往鎮長大廳。": "Go with Sildar to the Townmaster's Hall.",
  "持銀梳前往康尼貝利廢墟，向阿嘉莎詢問法術書。": "Bring the silver comb to Conyberry and ask Agatha about the spellbook.",
  "準備旅程補給後出發。": "Prepare travel supplies, then depart.",
  "在克拉格岩洞救出希爾達，並取得 2 箱物資。": "Rescued Sildar from Cragmaw Hideout and recovered two crates of supplies.",
  "把補給車安全送到凡戴林的巴爾騰交易站。": "Delivered the supply wagon safely to Barthen's Provisions in Phandalin.",
  "艾爾瑪・巴爾騰": "Elmar Barthen",
  "巴爾騰交易站店主": "Owner of Barthen's Provisions",
  "友善而憂心": "Friendly and worried",
  "年長、務實的商人，對岡德倫的失蹤十分擔心，也畏懼鎮上的紅標流氓。": "An older, practical merchant worried about Gundren's disappearance and wary of the Redbrands.",
  "希爾達・冬風": "Sildar Winterwind",
  "領主聯盟戰士": "Lord's Alliance Warrior",
  "堅定、疲憊": "Steadfast, exhausted",
  "岡德倫的護衛同伴，被你們從哥布林手中救出；他急著找出失蹤的同伴伊亞諾，也想讓凡戴林恢復秩序。": "Gundren's escort companion, rescued from goblins. He wants to find Iarno and restore order to Phandalin.",
  "地下城主": "Dungeon Master",
  "敘事": "Narration",
  "本機敘事模式": "Local Story Mode",
  "玩家擲骰": "Player Roll",
  "玩家已確認": "Player Confirmed",
  "變動未套用": "Changes Not Applied",
  "抵達凡戴林": "Arrived in Phandalin",
  "在石山旅館完成長休，遭遇紅標流氓挑釁。": "Completed a long rest at the Stonehill Inn and encountered Redbrand harassment.",
  "救出希爾達": "Rescued Sildar",
  "掃蕩克拉格岩洞，得知岡德倫被送往克拉格堡。": "Cleared Cragmaw Hideout and learned Gundren was taken to Cragmaw Castle.",
  "三豬徑伏擊": "Tribor Trail Ambush",
  "擊敗哥布林伏兵，循跡找到克拉格岩洞。": "Defeated a goblin ambush and tracked them to Cragmaw Hideout.",
  "接受委託": "Accepted the Job",
  "在無冬城接下岡德倫的運貨工作。": "Accepted Gundren's supply delivery job in Neverwinter.",
  "冒險的邀請": "An Adventurous Invitation",
  "在無冬城接受岡德倫・尋岩者的物資護送委託。": "Accepted Gundren Rockseeker's supply escort job in Neverwinter."
};

function localizeText(value) {
  const text = String(value ?? "");
  if (panelPreferences?.language !== "en") return text;
  return EN_TEXT[text] || text;
}

function localizeList(values = []) {
  return values.map((value) => localizeText(value));
}

let state = loadState();
let selectedDie = 20;
let audioEngine = null;
let activeCharacterDetailId = null;
let apiBase = "";
let sessionGeminiApiKey = loadStoredApiKey("gemini");
let sessionOpenAiApiKey = loadStoredApiKey("openai");
let pendingRollResult = null;
let panelPreferences = loadPanelPreferences();
let activeDiceAnimation = null;
let saveLoadMode = "save";
let pendingCheckEditing = false;

const RULE_HELP = {
  abilities: {
    STR: "力量代表肌力與爆發力，常用於攀爬、跳躍、推拉重物，以及多數近戰武器攻擊。",
    DEX: "敏捷代表靈巧、反應與平衡，會影響先攻、護甲等級、遠程攻擊、隱匿與閃避危險。",
    CON: "體質代表耐力與健康，會影響生命值，並常用於抵抗毒素、疲勞或維持法術專注。",
    INT: "智力代表記憶、推理與學識，關聯奧秘、歷史、調查、自然與宗教；也是法師的施法屬性。",
    WIS: "感知代表直覺、警覺與對環境的理解，關聯察覺、洞悉、生存與醫藥；也是遊俠的施法屬性。",
    CHA: "魅力代表自信、感染力與意志表現，常用於說服、欺瞞、威嚇與表演。"
  },
  spells: {
    "獵人印記": "附贈動作標記 90 呎內的生物，需要專注。你的武器攻擊命中該目標時額外造成 1d6 傷害。",
    "治療傷勢": "以一個動作觸碰生物，並消耗一個一環法術位。依目前角色表採用的規則：擲 1d8，再加 Vadania 的感知調整值 +2，所以恢復 1d8+2 HP，結果介於 3 至 10，但不會超過目標的生命值上限。若用更高環法術位施放，每提高一環再增加 1d8。",
    "護盾術": "不是自動施放。當 Serene 被攻擊命中或成為魔法飛彈目標時，玩家可以選擇花費自己的反應並消耗一個一環法術位施放。施放後直到她下回合開始前 AC +5，且免疫魔法飛彈。若不施放，就不消耗法術位。",
    "魔法飛彈": "射出三枚自動命中的力場飛彈，每枚造成 1d4+1 力場傷害；可集中或分配給不同目標。",
    "催眠術": "指定 90 呎內一點，影響半徑 20 呎內的生物。先擲 5d8 得到可影響的「生命值總額」，再從當前 HP 最低的生物開始依序扣除；其當前 HP 不高於剩餘總額才會睡著，接著處理下一個。因此沒有固定人數：例如擲得 22，可能催眠 4 名各 5 HP 的生物，也可能只催眠 1 名 18 HP 的生物。持續 1 分鐘；受傷或被他人用動作喚醒會結束。",
    "魔法伎倆": "高等精靈血統提供的實用戲法，不消耗法術位。可製造微小魔法效果，例如清潔或弄髒物品、點燃或熄滅小火、產生短暫氣味或聲音、在物品上留下短暫記號；不能直接造成傷害。",
    "冰霜射線": "進行遠程法術攻擊：擲 d20，加上 Serene 的法術攻擊加值 +4，與目標 AC 比較。總值等於或高於 AC 就命中，造成 1d8 寒冷傷害，並使目標速度降低 10 呎直到 Serene 下回合開始。",
    "電擊之觸": "進行近戰法術攻擊：擲 d20，加上 Serene 的法術攻擊加值 +4，與目標 AC 比較。總值等於或高於 AC 就命中，造成 1d8 閃電傷害，並使目標直到下回合開始前無法使用反應。"
  },
  features: {
    "狙擊戰鬥風格": "使用遠程武器進行攻擊檢定時獲得 +2 加值。Vadania 的長弓命中加值已包含這項效果。",
    "精靈血統": "對避免或結束魅惑狀態的豁免檢定具有優勢，反映精靈血脈對惑控魔法的抗性。",
    "出神": "精靈不需要睡眠，魔法也無法使其入睡。每天進行 4 小時的深度冥想即可完成精靈式長休。",
    "野性面具": "可在落葉、濃霧、降雪等自然現象造成的輕度遮蔽中嘗試躲藏。這是角色原始資料沿用的 2014 木精靈特性。",
    "學者：奧秘專精": "Serene 的奧秘技能具有專精，計算時加入雙倍熟練加值，因此目前總加值為 +6。",
    "奧術恢復": "每天一次，在短休後研讀法術書，可恢復總環階不超過法師等級一半的法術位；目前可恢復一個一環法術位。",
    "黑暗視覺": "在黑暗中可看見 60 呎，視為微光；只能分辨灰階。在微光中則如同明亮光線。",
    "敏銳感官：生存": "高等精靈的敏銳感官提供一項洞悉、察覺或生存技能熟練。Serene 的數值顯示她選擇了生存，因此生存總加值為 +3。",
    "高等精靈血統": "Serene 在目前等級取得魔法伎倆戲法，不消耗法術位。依 2024 高等精靈血統，她在 3 級取得偵測魔法、5 級取得迷蹤步；未達等級前不能使用後兩者。",
    "防禦戰鬥風格（未擁有）": "Vadania 的原始角色表只選擇了狙擊戰鬥風格。他的 AC 15 來自鑲釘皮甲 12 + 敏捷 3；若另有防禦風格，穿甲時 AC 應為 16，因此不能把防禦風格視為已擁有。"
  },
  skills: {
    "動物馴養": "以感知安撫、控制或理解動物，也可判斷坐騎受到驚嚇時的反應。",
    "運動": "以力量處理攀爬、跳躍、游泳、擒抱或強行突破等需要體能的行動。",
    "自然": "以智力回想地形、植物、動物、氣候及自然世界相關知識。",
    "察覺": "以感知發現聲音、氣味、伏擊、隱藏生物或環境中不易察覺的細節。",
    "隱匿": "以敏捷安靜移動、躲避視線或利用遮蔽物隱藏行蹤。",
    "生存": "以感知追蹤、辨認足跡、尋找食物、判斷方向與應付荒野危險。",
    "奧秘（專精）": "以智力辨識法術、魔法物品、魔法傳統與異界知識。專精使熟練加值加倍。",
    "歷史": "以智力回想王國、戰爭、人物、文化與古代事件的知識。",
    "調查": "以智力分析線索並推論原因，適合搜尋機關、文件矛盾或事件背後的規律。"
  },
  stats: {
    hp: "生命值代表角色承受傷害的能力。降到 0 時通常會失去意識，並需要進行死亡豁免。",
    ac: "護甲等級是攻擊需要達到的目標數字。攻擊總值等於或高於 AC 就會命中，不需要嚴格大於。例如你的 AC 是 15，對方攻擊總值 15 也會命中；14 才會失手。天然 20 通常必定命中，天然 1 必定失手。要求豁免檢定的法術不比較 AC。",
    spellSlots: "法術位是施放一環以上法術所消耗的資源。分子是目前剩餘數量，分母是長休後的上限。",
    speed: "速度是角色在自己回合中通常能移動的距離。35 呎是精靈中較敏捷的移動速度。",
    hitDice: "生命骰可在短休時消耗以恢復生命值；骰面由職業決定，數量通常等於角色等級。"
  }
};

const RULE_HELP_EN = {
  abilities: {
    STR: "Strength measures physical power and burst force. It is used for climbing, jumping, pushing, pulling, and many melee weapon attacks.",
    DEX: "Dexterity measures agility, reflexes, and balance. It affects initiative, armor class, ranged attacks, stealth, and avoiding danger.",
    CON: "Constitution measures endurance and health. It affects hit points and often helps resist poison, exhaustion, or maintain spell concentration.",
    INT: "Intelligence measures memory, reasoning, and learning. It covers Arcana, History, Investigation, Nature, and Religion; it is also a wizard's spellcasting ability.",
    WIS: "Wisdom measures intuition, alertness, and awareness of the environment. It covers Perception, Insight, Survival, and Medicine; it is also a ranger's spellcasting ability.",
    CHA: "Charisma measures confidence, presence, and force of personality. It is used for Persuasion, Deception, Intimidation, and Performance."
  },
  spells: {
    "獵人印記": "As a bonus action, mark a creature within 90 feet and maintain concentration. Your weapon attacks deal an extra 1d6 damage to the marked target.",
    "治療傷勢": "As an action, touch a creature and spend a 1st-level spell slot. With Vadania's current Wisdom modifier, it heals 1d8+2 HP, from 3 to 10, without exceeding the target's maximum HP. Higher-level slots add 1d8 per slot level above 1st.",
    "護盾術": "Shield is never automatic. When Serene is hit by an attack or targeted by Magic Missile, you choose whether to spend her reaction and a 1st-level spell slot. Until the start of her next turn, her AC increases by +5 and she is immune to Magic Missile.",
    "魔法飛彈": "Launch three darts of magical force that hit automatically. Each dart deals 1d4+1 force damage and can target the same or different creatures.",
    "催眠術": "Choose a point within 90 feet and affect creatures in a 20-foot radius. Roll 5d8 for the total hit points affected, then apply it from the lowest current HP upward. There is no fixed number of targets; the roll determines how many creatures can be affected. It lasts 1 minute, ending for a creature if it takes damage or someone uses an action to wake it.",
    "魔法伎倆": "A utility cantrip from High Elf lineage. It costs no spell slot and creates small magical effects such as cleaning, soiling, lighting or snuffing a small flame, producing a brief smell or sound, or leaving a temporary mark.",
    "冰霜射線": "Make a ranged spell attack: roll d20 + Serene's spell attack bonus (+4) against the target's AC. On a hit, it deals 1d8 cold damage and reduces the target's speed by 10 feet until the start of Serene's next turn.",
    "電擊之觸": "Make a melee spell attack: roll d20 + Serene's spell attack bonus (+4) against the target's AC. On a hit, it deals 1d8 lightning damage and the target cannot take reactions until the start of its next turn."
  },
  features: {
    "狙擊戰鬥風格": "When making attacks with ranged weapons, Vadania gains +2 to the attack roll. His longbow bonus already includes this.",
    "精靈血統": "You have advantage on saving throws to avoid or end the charmed condition, reflecting elven resistance to enchantment magic.",
    "出神": "Elves do not need sleep, and magic cannot put them to sleep. Four hours of deep meditation completes an elven long rest.",
    "野性面具": "You can attempt to hide when lightly obscured by natural phenomena such as foliage, heavy rain, falling snow, mist, or similar conditions.",
    "學者：奧秘專精": "Serene has expertise in Arcana. Her proficiency bonus is doubled for Arcana checks, giving her the current total bonus shown.",
    "奧術恢復": "Once per day after a short rest, Serene can recover expended spell slots with a combined level up to half her wizard level. At this level, she can recover one 1st-level slot.",
    "黑暗視覺": "You can see in darkness within 60 feet as if it were dim light, and in dim light as if it were bright light. You see only shades of gray in darkness.",
    "敏銳感官：生存": "High Elf Keen Senses grants proficiency in Insight, Perception, or Survival. Serene's sheet shows Survival, so her total is +3.",
    "高等精靈血統": "At the current level, Serene has the Prestidigitation cantrip without spending spell slots. Under the 2024 High Elf lineage, Detect Magic arrives at level 3 and Misty Step at level 5.",
    "防禦戰鬥風格（未擁有）": "Vadania's original sheet has Archery, not Defense. His AC 15 comes from studded leather 12 + Dexterity 3; Defense would make it 16 while armored, so it is not active."
  },
  skills: {
    "動物馴養": "Wisdom-based handling, calming, controlling, or understanding animals and mounts.",
    "運動": "Strength-based climbing, jumping, swimming, grappling, or forcing through physical obstacles.",
    "自然": "Intelligence-based recall of terrain, plants, animals, weather, and the natural world.",
    "察覺": "Wisdom-based noticing of sounds, smells, ambushes, hidden creatures, or subtle environmental details.",
    "隱匿": "Dexterity-based moving quietly, avoiding sight, and hiding with cover or concealment.",
    "生存": "Wisdom-based tracking, reading tracks, finding food, judging direction, and handling wilderness hazards.",
    "奧秘（專精）": "Intelligence-based knowledge of spells, magic items, magical traditions, and planar lore. Expertise doubles proficiency.",
    "歷史": "Intelligence-based recall of kingdoms, wars, notable people, cultures, and ancient events.",
    "調查": "Intelligence-based analysis of clues and deductions, useful for traps, documents, contradictions, and hidden patterns."
  },
  stats: {
    hp: "Hit points represent how much harm a character can withstand. At 0 HP, a character usually falls unconscious and makes death saving throws.",
    ac: "Armor Class is the target number an attack must meet. An attack total equal to or higher than AC hits. If your AC is 15, an attack total of 15 hits; 14 misses. Natural 20 usually hits and natural 1 misses. Saving throw spells do not compare against AC.",
    spellSlots: "Spell slots are the resource spent to cast leveled spells. The first number is current remaining slots; the second is the maximum after a long rest.",
    speed: "Speed is the distance a character can usually move on their turn. 35 feet reflects a swift elven movement speed.",
    hitDice: "Hit Dice can be spent during a short rest to recover hit points. Die size comes from class, and the number usually equals character level."
  }
};

function ruleHelp(category, key) {
  const source = panelPreferences?.language === "en" ? RULE_HELP_EN : RULE_HELP;
  return source?.[category]?.[key] || RULE_HELP?.[category]?.[key] || "";
}

function fallbackSpellHelp() {
  return panelPreferences?.language === "en"
    ? "When casting this spell, follow its spellcasting time, range, effect, and slot cost."
    : "施放這個法術時，依照法術說明決定施法時間、距離、效果與是否消耗法術位。";
}

function fallbackFeatureHelp() {
  return panelPreferences?.language === "en"
    ? "This is a racial, background, or class feature. It grants extra capability when its conditions apply."
    : "這是角色的種族、背景或職業特性；在符合條件時提供額外能力。";
}

const geminiTurnSchema = {
  type: "object",
  properties: {
    narration: { type: "string" },
    speaker: {
      type: "object",
      properties: {
        name: { type: "string" },
        title: { type: "string" },
        portrait: { type: "string" },
        disposition: { type: "string" },
        description: { type: "string" }
      },
      required: ["name", "title", "portrait", "disposition", "description"]
    },
    scene: {
      type: ["object", "null"],
      properties: {
        id: { type: "string" },
        title: { type: "string" },
        subtitle: { type: "string" },
        mood: { type: "string", enum: ["warm", "danger", "mystery", "forest"] },
        background: { type: "string" }
      },
      required: ["id", "title", "subtitle", "mood", "background"]
    },
    choices: {
      type: "array",
      maxItems: 0,
      items: { type: "string" }
    },
    rolls: {
      type: "array",
      items: {
        type: "object",
        properties: {
          roller: { type: "string" },
          check: { type: "string" },
          formula: { type: "string" },
          total: { type: "integer" },
          dc: { type: "integer" },
          outcome: { type: "string", enum: ["成功", "失敗"] }
        },
        required: ["roller", "check", "formula", "total", "dc", "outcome"]
      }
    },
    pendingCheck: {
      type: ["object", "null"],
      properties: {
        rollerId: { type: "string", enum: ["vadania", "serene", "party"] },
        rollerName: { type: "string" },
        ability: { type: "string" },
        skill: { type: "string" },
        modifier: { type: "integer" },
        dc: { type: "integer" },
        mode: { type: "string", enum: ["normal", "advantage", "disadvantage"] },
        reason: { type: "string" },
        eligibleRollers: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string", enum: ["vadania", "serene"] },
              name: { type: "string" },
              modifier: { type: "integer" }
            },
            required: ["id", "name", "modifier"]
          }
        }
      },
      required: ["rollerId", "rollerName", "ability", "skill", "modifier", "dc", "mode", "reason", "eligibleRollers"]
    },
    shopOffers: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          slot: { type: "string", enum: ["armor", "mainHand", "offHand", "ranged", "focus", "accessory"] },
          targetCharacterId: { type: ["string", "null"], enum: ["vadania", "serene", null] },
          eligibleCharacterIds: {
            type: "array",
            items: { type: "string", enum: ["vadania", "serene"] }
          },
          priceCp: { type: "integer", minimum: 1 },
          acBase: { type: ["integer", "null"] },
          dexCap: { type: ["integer", "null"] },
          acBonus: { type: "integer" },
          attackBonus: { type: ["integer", "null"] },
          damage: { type: "string" },
          range: { type: "string" },
          notes: { type: "string" }
        },
        required: ["id", "name", "slot", "targetCharacterId", "eligibleCharacterIds", "priceCp", "acBase", "dexCap", "acBonus", "attackBonus", "damage", "range", "notes"]
      }
    },
    updates: {
      type: "object",
      properties: {
        chapter: {
          type: ["object", "null"],
          properties: {
            number: { type: "integer" },
            label: { type: "string" },
            title: { type: "string" }
          },
          required: ["number", "label", "title"]
        },
        characters: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string", enum: ["vadania", "serene"] },
              hpDelta: { type: "integer" },
              spellSlotDelta: { type: "integer" },
              conditions: { type: "array", items: { type: "string" } }
            },
            required: ["id", "hpDelta", "spellSlotDelta", "conditions"]
          }
        },
        quests: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              type: { type: "string", enum: ["main", "side"] },
              status: { type: "string", enum: ["active", "completed"] },
              title: { type: "string" },
              description: { type: "string" },
              progress: { type: "integer" },
              next: { type: "string" }
            },
            required: ["id", "type", "status", "title", "description", "progress", "next"]
          }
        },
        inventory: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              name: { type: "string" },
              qtyDelta: { type: "integer" },
              notes: { type: "string" },
              icon: { type: "string" }
            },
            required: ["id", "name", "qtyDelta", "notes", "icon"]
          }
        },
        equipment: {
          type: "array",
          items: {
            type: "object",
            properties: {
              characterId: { type: "string", enum: ["vadania", "serene"] },
              slot: { type: "string", enum: ["armor", "mainHand", "offHand", "ranged", "focus", "accessory"] },
              item: {
                type: ["object", "null"],
                properties: {
                  id: { type: "string" },
                  name: { type: "string" },
                  slot: { type: "string" },
                  acBase: { type: ["integer", "null"] },
                  dexCap: { type: ["integer", "null"] },
                  acBonus: { type: "integer" },
                  attackBonus: { type: ["integer", "null"] },
                  damage: { type: "string" },
                  range: { type: "string" },
                  notes: { type: "string" }
                }
              }
            },
            required: ["characterId", "slot", "item"]
          }
        },
        transactions: {
          type: "array",
          items: {
            type: "object",
            properties: {
              amountCp: { type: "integer" },
              reason: { type: "string" },
              type: { type: "string", enum: ["reward", "purchase", "sale", "fee", "other"] },
              confirmed: { type: "boolean" }
            },
            required: ["amountCp", "reason", "type", "confirmed"]
          }
        },
        currency: {
          type: "object",
          properties: {
            gp: { type: "integer" },
            sp: { type: "integer" },
            cp: { type: "integer" }
          },
          required: ["gp", "sp", "cp"]
        },
        chronicle: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              text: { type: "string" }
            },
            required: ["title", "text"]
          }
        }
      },
      required: ["characters", "quests", "inventory", "equipment", "transactions", "currency", "chronicle"]
    }
  },
  required: ["narration", "speaker", "scene", "choices", "rolls", "pendingCheck", "shopOffers", "updates"]
};

const geminiDmInstructions = `
你是《凡戴林的失落礦坑》的專業 D&D 5e 地下城主。全程使用繁體中文。
先檢查 campaignState.campaignMode。若為 new-adventure，角色是玩家剛建立的新角色：必須完全依 campaignState.characters 的實際名稱、性別、種族、職業、等級、能力、法術與裝備進行遊戲；下方關於 Vadania 與 Serene 的固定設定只適用 campaignMode 為 continuing 的既有戰役，不得套用到新角色。
使用 D&D 2024 核心規則；Vadania 與 Serene 均為 2 級。Serene 尚未取得 3 級的防護學派與奧法護盾。
若既有角色表明載的能力或法術數值與 2024 通則不同，以角色表為準。Vadania 的治療傷勢消耗一個一環法術位，恢復 1d8+2 HP；不可自行改成其他版本的數值。
Vadania 是男性木精靈，所有繁體中文敘事只能用男字旁的「他」稱呼 Vadania，絕對不可使用「她」。Vadania 只有「狙擊」戰鬥風格，沒有「防禦」戰鬥風格；不得因穿著護甲而額外給他 AC +1。他目前鑲釘皮甲的 AC 是 12 + 敏捷 3 = 15。
Serene 目前可用特性包含學者：奧秘專精、奧術恢復、黑暗視覺、敏銳感官：生存、精靈血統、出神與高等精靈血統。她的血統戲法是魔法伎倆；3 級才取得偵測魔法、5 級才取得迷蹤步。她尚未取得 3 級防護學派與奧法護盾。
只有結果不確定且有代價時才要求玩家擲骰。遵守行動、附贈動作、反應、專注、距離、護甲、HP 與法術位。
不可洩露未發現的秘密：伊亞諾就是玻璃杖；黑蜘蛛是卓爾涅茲納。只能透過線索揭露。
敘事約 180 至 450 個中文字，包含場景、NPC 對話與行動結果。玩家完全以自由文字輸入行動；不得提供可直接選取的預設答案。必要時只可在 narration 最後用一句話自然提示可能調查的方向，不可列成選項或命令清單。
需要玩家進行能力檢定、技能檢定、豁免或攻擊檢定時，必須停在結果發生之前，將判定填入 pendingCheck。
pendingCheck 要指定角色、能力、技能、正確加值、DC、一般/優勢/劣勢與原因。此時 choices 與 rolls 必須為空陣列，updates 不得加入判定後果。
若 Vadania 與 Serene 都能合理進行同一項判定，rollerId 必須填 party，eligibleRollers 必須同時列出兩人及各自正確加值，讓玩家選擇最有利者。只有單一角色能做時，eligibleRollers 只列該角色。
絕對不可替玩家擲骰或自行編造點數。收到以 [PLAYER_ROLL_RESULT] 開頭的訊息後，必須採用其中的真實骰點繼續敘事，不得重新擲骰。
上一句只適用 Vadania 與 Serene 的玩家骰。所有敵方、NPC 與環境造成的攻擊骰、傷害骰、豁免與其他骰一律由地下城主直接擲出並在 narration/rolls 呈現，絕對不可建立 pendingCheck 要玩家替敵方擲骰。
戰鬥中 Vadania 與 Serene 每輪各自都有完整且獨立的移動、動作、附贈動作與反應。玩家可以在同一個隊伍回合描述兩人的配合，不得把兩人的行動合併成只能選一人的單一行動。
不需判定或已收到玩家骰點時，pendingCheck 必須為 null。
護盾術絕對不是自動施放。地下城主先自行擲敵方攻擊；當 Serene 被攻擊命中或成為魔法飛彈目標時，必須先停下來在 narration 詢問玩家是否使用反應施放護盾術，等待玩家以自由文字回答。在玩家明確回答施放之前，不得扣除法術位、不得套用 AC +5，也不得繼續結算該次傷害。
攻擊總值等於或高於 AC 即命中；低於 AC 才失手。
所有 HP、法術位、任務、物品、金錢與紀事變化只能放在 updates；沒有變化時使用空陣列或 0。
updates 代表「等待玩家確認的提案」，介面會先顯示變更前後，玩家確認後才真正套用。因此 narration 可以描述剛發生的結果，但不可假設介面已經先改值，也不可略掉任何應同步的更新。
只有故事明確進入新章節時才填 updates.chapter，提供章節數字、中文標籤與章節標題；否則省略或填 null。
每次造成傷害、治療、施放一環以上法術、獲得或花費貨幣、取得或失去物品、裝備更換、任務推進時，都必須同步填入 updates，不能只寫在 narration。
任何角色受到傷害時，同一回覆必須以 updates.characters.hpDelta 扣除實際傷害；任何一環以上法術完成施放時，同一回覆必須以 spellSlotDelta:-1 扣除施法者法術位。若護盾術仍在等待玩家選擇，則尚未完成施放，不可先扣法術位。
貨幣事件優先使用 updates.transactions，每筆 amountCp 以銅幣為單位：1 gp=100 cp，1 sp=10 cp；收入為正、支出為負。每筆都必須填 type 與 confirmed。只有貨幣已實際交付、收取或支付時 confirmed 才能為 true；詢價、議價、提出出售、展示商品、嘗試交易或尚待玩家同意時，transactions 必須是空陣列，絕對不可改變貨幣。使用 transactions 時，legacy currency 的 gp/sp/cp 全部填 0，避免重複計算。任何商店商品與購買交易的價格都必須大於 0 cp；商人不可把正常商品以 0 cp 出售。若不知道價格，依 D&D 裝備表給出合理正數價格，不可填 0。
購買、出售、支付費用等商業交易即使已談妥，也會由介面再要求玩家確認；不得在玩家只是詢問「值多少」「店家收不收」「能否出售」時宣告成交。
參考 recentTransactions 與 recentInventoryChanges，已記錄過的報酬、交易或物品異動絕對不可再次加入 updates。
物品被交付、消耗、遺失、出售、購買或撿取時，必須使用 updates.inventory 同步數量。使用 compact state 中既有物品的 id；交付或消耗的 qtyDelta 必須為負數，取得物品則為正數。敘事宣告物品已離開隊伍但 inventory 留空，視為錯誤。
商人展示可購買裝備時，shopOffers 必須列出每件物品的價格、裝備槽、所有適用角色 eligibleCharacterIds、AC 或攻擊數值、傷害、射程與說明；priceCp 必須是大於 0 的整數；targetCharacterId 填 null。介面會把商品、價格及 Vadania、Serene 各自裝上後的數值差異寫進敘事，不會顯示購買按鈕。玩家必須用自由文字說明要買什麼、給誰使用；尚未明確購買前不得把物品或扣款加入 updates。
updates.equipment 只在實際裝上、卸下或更換裝備後填寫。更換護甲時必須依新護甲重新計算 AC。實際取得或購買的裝備也必須用 updates.inventory 加入共用物品清單，notes 註明由誰裝備。
scene 未改變時回傳 null。地點背景由介面依 scene.id、title 與 subtitle 自動選擇；不要捏造背景檔名。
已知秘密：鎮長害怕紅標且無法支付 50 gp；歸還獅盾木箱獲得 50 gp；岡德倫被送往克拉格堡。
只回傳一個 JSON 物件，不要使用 Markdown。必須包含 narration、speaker、scene、choices、rolls、pendingCheck、shopOffers、updates。
choices 永遠回傳空陣列，不要回傳任何預設答案。
`;

function fetchApi(path, options) {
  return fetch(`${apiBase}${path}`, options);
}

function languageDmInstruction() {
  return panelPreferences.language === "en"
    ? "The interface language is English. Write all new narration, NPC dialogue, quest text, shop descriptions, check labels, and other player-facing text in natural English. Keep JSON keys and internal IDs unchanged."
    : "介面語言為繁體中文。所有新敘事、NPC 對話、任務文字、商店說明、檢定名稱與玩家可見文字都使用自然的繁體中文；JSON 鍵名與內部 ID 不變。";
}

function compactStateForAi() {
  return {
    uiLanguage: panelPreferences.language,
    campaignMode: state.campaignMode,
    chapter: state.chapter,
    scene: state.scene,
    currency: state.currency,
    characters: state.characters.map((character) => ({
      id: character.id,
      name: character.name,
      gender: character.gender,
      ancestry: character.ancestry,
      className: character.className,
      level: character.level,
      ac: character.ac,
      hp: character.hp,
      maxHp: character.maxHp,
      abilities: character.abilities,
      skills: character.skills,
      spellSlots: character.spellSlots,
      spells: character.spells,
      attacks: character.attacks,
      features: character.features,
      equipment: character.equipment,
      conditions: character.conditions
    })),
    quests: state.quests,
    inventory: state.inventory,
    pendingCheck: state.pendingCheck,
    recentTransactions: (state.ledger || []).slice(-12).map(({ amountCp, reason, timestamp, status }) => ({
      amountCp, reason, timestamp, status
    })),
    recentInventoryChanges: (state.inventoryLedger || []).slice(-12).map(
      ({ itemId, name, qtyDelta, beforeQty, afterQty, reason, timestamp, source }) => ({
        itemId, name, qtyDelta, beforeQty, afterQty, reason, timestamp, source
      })
    ),
    recentHistory: state.history.slice(-10).map(({ type, speaker, text, rolls }) => ({ type, speaker, text, rolls })),
    chronicle: state.chronicle.slice(0, 12)
  };
}

async function callGeminiFromBrowser(action) {
  const model = state.model || "gemini-3.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const request = {
    system_instruction: { parts: [{ text: `${geminiDmInstructions}\n${languageDmInstruction()}` }] },
    contents: [{
      role: "user",
      parts: [{
        text: JSON.stringify({
          activeSpeaker: state.activeSpeaker,
          playerAction: action,
          campaignState: compactStateForAi()
        })
      }]
    }],
    generationConfig: {
      maxOutputTokens: 4096,
      thinkingConfig: { thinkingLevel: "low" },
      responseFormat: {
        text: {
          mimeType: "application/json",
          schema: geminiTurnSchema
        }
      }
    }
  };
  const sendRequest = (body) => fetch(endpoint, {
    method: "POST",
    headers: {
      "x-goog-api-key": sessionGeminiApiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  let response = await sendRequest(request);
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const message = error.error?.message || error.message || response.statusText;
    if (response.status === 400 && !isGeminiKeyError(message)) {
      console.warn("Gemini structured output rejected; retrying with plain JSON.", message);
      const fallbackRequest = {
        ...request,
        generationConfig: {
          maxOutputTokens: 4096,
          thinkingConfig: { thinkingLevel: "low" }
        }
      };
      response = await sendRequest(fallbackRequest);
    } else {
      throw new Error(formatGeminiError(response.status, message));
    }
  }
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const message = error.error?.message || error.message || response.statusText;
    throw new Error(formatGeminiError(response.status, message));
  }
  const result = await response.json();
  const outputText = result.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("");
  if (!outputText) throw new Error("Google 沒有回傳可用的劇情內容");
  return { ...parseGeminiJson(outputText), mode: "gemini" };
}

async function callOpenAiFromBrowser(action) {
  const model = state.model || "gpt-5.4-mini";
  const request = {
    model,
    instructions: `${geminiDmInstructions}\n${languageDmInstruction()}`,
    input: JSON.stringify({
      activeSpeaker: state.activeSpeaker,
      playerAction: action,
      campaignState: compactStateForAi()
    }),
    max_output_tokens: 4096,
    reasoning: { effort: "low" },
    store: false,
    text: {
      format: {
        type: "json_schema",
        name: "dnd_turn",
        strict: false,
        schema: geminiTurnSchema
      }
    }
  };
  const sendRequest = (body) => fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${sessionOpenAiApiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  let response = await sendRequest(request);
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const message = error.error?.message || error.message || response.statusText;
    if (response.status === 400 && /schema|format|json/i.test(message)) {
      response = await sendRequest({
        ...request,
        text: { format: { type: "json_object" } }
      });
    } else {
      throw new Error(formatOpenAiError(response.status, message));
    }
  }
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const message = error.error?.message || error.message || response.statusText;
    throw new Error(formatOpenAiError(response.status, message));
  }
  const result = await response.json();
  const outputText = result.output_text ||
    result.output?.flatMap((item) => item.content || [])
      .find((item) => item.type === "output_text")?.text;
  if (!outputText) throw new Error("OpenAI 沒有回傳可用的劇情內容");
  return { ...parseGeminiJson(outputText), mode: "openai" };
}

function isGeminiKeyError(message = "") {
  return /API key not valid|API_KEY_INVALID|invalid API key|API key expired|API key was not found/i.test(String(message));
}

function loadStoredApiKey(provider) {
  try {
    return localStorage.getItem(API_KEY_STORAGE[provider]) || "";
  } catch {
    return "";
  }
}

function setStoredApiKey(provider, apiKey, shouldStore) {
  try {
    if (shouldStore && apiKey) localStorage.setItem(API_KEY_STORAGE[provider], apiKey);
    else localStorage.removeItem(API_KEY_STORAGE[provider]);
  } catch {
    if (shouldStore) throw new Error("瀏覽器不允許儲存 API Key");
  }
}

function hasStoredApiKey(provider) {
  return Boolean(loadStoredApiKey(provider));
}

function parseGeminiJson(text) {
  const cleaned = String(text).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(cleaned.slice(start, end + 1));
    throw new Error("Gemini 有回應，但劇情資料格式無法讀取。請再送出一次行動。");
  }
}

function normalizeChoice(choice) {
  if (typeof choice === "string") return choice.trim();
  if (!choice || typeof choice !== "object") return "";
  const direct = ["text", "label", "action", "description", "title", "name"]
    .map((key) => choice[key])
    .find((value) => typeof value === "string" && value.trim());
  if (direct) return direct.trim();
  const nested = Object.values(choice)
    .find((value) => typeof value === "string" && value.trim());
  return nested ? nested.trim() : "";
}

function normalizeChoices(choices) {
  if (!Array.isArray(choices)) return [];
  return choices.map(normalizeChoice).filter(Boolean).slice(0, 4);
}

function finiteNumber(...values) {
  for (const value of values) {
    if (value === null || value === undefined || value === "") continue;
    const number = Number(value);
    if (Number.isFinite(number)) return number;
  }
  return null;
}

function characterCheckModifier(character, skill, ability) {
  if (!character) return 0;
  const matchingSkill = Object.entries(character.skills || {})
    .find(([name]) => name === skill || name.startsWith(skill) || skill.startsWith(name));
  if (matchingSkill) return matchingSkill[1];
  const abilityKey = String(ability || "").toUpperCase();
  const abilityScore = character.abilities?.[abilityKey];
  return Number.isFinite(abilityScore) ? Math.floor((abilityScore - 10) / 2) : 0;
}

function normalizePendingCheck(check) {
  if (!check || typeof check !== "object") return null;
  const rollerId = String(check.rollerId || check.characterId || check.character || "party").toLowerCase();
  const rawRollerName = String(check.rollerName || check.roller || "").trim();
  const character = state.characters.find((entry) =>
    entry.id === rollerId ||
    entry.name.toLowerCase() === rollerId ||
    entry.zhName === check.rollerName
  );
  const partyLabels = ["", "party", "隊伍", "玩家", "冒險者"];
  const explicitCandidates = Array.isArray(check.eligibleRollers) ? check.eligibleRollers : [];
  if (!character && rollerId !== "party") return null;
  if (!character && rollerId === "party" && !partyLabels.includes(rawRollerName.toLowerCase()) && !explicitCandidates.length) {
    return null;
  }
  const skill = String(check.skill || check.check || check.test || "能力").trim();
  const matchingSkill = character && Object.entries(character.skills)
    .find(([name]) => name === skill || name.startsWith(skill) || skill.startsWith(name));
  const abilityKey = String(check.ability || "").toUpperCase();
  const abilityScore = character?.abilities?.[abilityKey];
  const derivedModifier = matchingSkill?.[1] ??
    (Number.isFinite(abilityScore) ? Math.floor((abilityScore - 10) / 2) : null);
  const modifier = finiteNumber(check.modifier, check.bonus, check.mod, derivedModifier, 0);
  const dc = finiteNumber(check.dc, check.DC, check.difficultyClass, check.target, 10);
  const mode = ["normal", "advantage", "disadvantage"].includes(check.mode) ? check.mode : "advantage";
  let eligibleRollers = Array.isArray(check.eligibleRollers)
    ? check.eligibleRollers.map((candidate) => {
        const candidateCharacter = state.characters.find((entry) =>
          entry.id === String(candidate?.id || "").toLowerCase()
        );
        if (!candidateCharacter) return null;
        return {
          id: candidateCharacter.id,
          name: candidateCharacter.name,
          modifier: finiteNumber(
            candidate.modifier,
            characterCheckModifier(candidateCharacter, skill, check.ability),
            0
          )
        };
      }).filter(Boolean)
    : [];
  if (!eligibleRollers.length && rollerId === "party") {
    eligibleRollers = state.characters.map((candidateCharacter) => ({
      id: candidateCharacter.id,
      name: candidateCharacter.name,
      modifier: characterCheckModifier(candidateCharacter, skill, check.ability)
    }));
  }
  if (!eligibleRollers.length && character) {
    eligibleRollers = [{
      id: character.id,
      name: character.name,
      modifier
    }];
  }
  const selectedRollerId = eligibleRollers.some((candidate) => candidate.id === check.selectedRollerId)
    ? check.selectedRollerId
    : eligibleRollers.length === 1 ? eligibleRollers[0].id : null;
  const selectedRoller = eligibleRollers.find((candidate) => candidate.id === selectedRollerId);
  return {
    rollerId: selectedRoller?.id || character?.id ||
      (rollerId === "serene" ? "serene" : rollerId === "vadania" ? "vadania" : "party"),
    rollerName: selectedRoller?.name || String(check.rollerName || check.roller || character?.name || "請選擇角色"),
    ability: String(check.ability || ""),
    skill,
    modifier: selectedRoller?.modifier ?? modifier,
    dc,
    mode,
    reason: String(check.reason || check.description || `進行${skill}判定`),
    eligibleRollers,
    selectedRollerId
  };
}

function selectPendingCheckRoller(characterId) {
  const check = normalizePendingCheck(state.pendingCheck);
  const candidate = check?.eligibleRollers.find((entry) => entry.id === characterId);
  if (!check || !candidate) return;
  state.pendingCheck = {
    ...check,
    rollerId: candidate.id,
    rollerName: candidate.name,
    modifier: candidate.modifier,
    selectedRollerId: candidate.id
  };
  renderStory();
  saveState();
}

function setPendingCheckEditing(isEditing) {
  pendingCheckEditing = Boolean(isEditing);
  renderStory();
}

function cancelPendingCheck() {
  state.pendingCheck = null;
  pendingCheckEditing = false;
  pendingRollResult = null;
  render();
  saveState();
  showToast(ui("已取消這次判定，你可以改用文字重新描述行動。", "This check was cancelled. You can describe the action again in text."));
}

function savePendingCheckEdits() {
  const current = normalizePendingCheck(state.pendingCheck);
  if (!current) return;
  const rollerId = el("checkEditRoller")?.value || current.selectedRollerId || current.rollerId;
  const selectedCharacter = state.characters.find((character) => character.id === rollerId);
  const selectedCandidate = current.eligibleRollers.find((candidate) => candidate.id === rollerId);
  const customName = el("checkEditRollerName")?.value.trim();
  const skill = el("checkEditSkill")?.value.trim() || ui("能力", "Ability");
  const ability = el("checkEditAbility")?.value.trim().toUpperCase();
  const modifier = Math.max(-10, Math.min(20, Math.round(Number(el("checkEditModifier")?.value) || 0)));
  const dc = Math.max(1, Math.min(40, Math.round(Number(el("checkEditDc")?.value) || 10)));
  const mode = ["normal", "advantage", "disadvantage"].includes(el("checkEditMode")?.value)
    ? el("checkEditMode").value
    : "normal";
  const reason = el("checkEditReason")?.value.trim() || current.reason;
  const rollerName = selectedCharacter?.name || selectedCandidate?.name || customName || current.rollerName;
  const updatedCandidate = {
    id: rollerId,
    name: rollerName,
    modifier
  };
  const eligibleRollers = [
    updatedCandidate,
    ...current.eligibleRollers.filter((candidate) => candidate.id !== rollerId)
  ];
  state.pendingCheck = {
    ...current,
    rollerId,
    rollerName,
    selectedRollerId: rollerId,
    skill,
    ability,
    modifier,
    dc,
    mode,
    reason,
    eligibleRollers
  };
  pendingCheckEditing = false;
  renderStory();
  saveState();
  showToast(ui("判定內容已更新", "Check details updated"));
}

function updatePendingCheckEditSuggestedModifier() {
  const rollerId = el("checkEditRoller")?.value;
  const skill = el("checkEditSkill")?.value.trim() || ui("能力", "Ability");
  const ability = el("checkEditAbility")?.value.trim().toUpperCase();
  const input = el("checkEditModifier");
  if (!rollerId || !input) return;
  const character = state.characters.find((entry) => entry.id === rollerId);
  const selectedOption = el("checkEditRoller")?.selectedOptions?.[0];
  const suggested = character
    ? characterCheckModifier(character, skill, ability)
    : finiteNumber(selectedOption?.dataset.modifier);
  if (suggested !== null) input.value = String(suggested);
}

function normalizeResolvedRoll(roll) {
  if (!roll || typeof roll !== "object") return null;
  const total = finiteNumber(roll.total, roll.result, roll.value);
  const dc = finiteNumber(roll.dc, roll.DC, roll.difficultyClass, roll.target);
  if (total === null || dc === null) return null;
  return {
    roller: String(roll.roller || roll.rollerName || roll.character || ui("玩家", "Player")),
    check: String(roll.check || roll.skill || roll.test || ui("判定", "Check")),
    formula: String(roll.formula || roll.dice || "1d20"),
    total,
    dc,
    outcome: String(roll.outcome || (total >= dc ? ui("成功", "Success") : ui("失敗", "Failure")))
  };
}

function formatGeminiError(status, message = "") {
  const normalized = String(message);
  if (isGeminiKeyError(normalized)) {
    return ui("API Key 無效、格式錯誤，或已被 Google 停用。請建立一把新的 Gemini Key。", "The API key is invalid, malformed, or disabled by Google. Create a new Gemini key.");
  }
  if (/billing|payment|paid tier/i.test(normalized)) {
    return ui(`此 Google 專案需要啟用帳單或付費層。Google 回覆：${normalized}`, `This Google project needs billing or a paid tier enabled. Google replied: ${normalized}`);
  }
  if (status === 403) {
    return ui(`Google 拒絕此 Key。可能是金鑰被封鎖或設有來源/API 限制。Google 回覆：${normalized}`, `Google rejected this key. It may be blocked or restricted by origin/API settings. Google replied: ${normalized}`);
  }
  if (status === 404) {
    return ui(`找不到模型「${state.model}」。請在設定中改用 gemini-3.5-flash。`, `Model "${state.model}" was not found. Try gemini-3.5-flash in settings.`);
  }
  if (status === 429) {
    return ui(`Gemini 專案已達速率或用量上限。免費層也有使用上限。Google 回覆：${normalized}`, `The Gemini project hit a rate or usage limit. Free tiers also have limits. Google replied: ${normalized}`);
  }
  if (status === 400) {
    return ui(`Gemini 不接受這次請求格式。Google 回覆：${normalized}`, `Gemini rejected this request format. Google replied: ${normalized}`);
  }
  return ui(`Google API 呼叫失敗（${status}）：${normalized || "未知錯誤"}`, `Google API call failed (${status}): ${normalized || "Unknown error"}`);
}

function formatOpenAiError(status, message = "") {
  const normalized = String(message);
  if (status === 401) {
    return ui("OpenAI API Key 無效、已撤銷，或格式不正確。", "The OpenAI API key is invalid, revoked, or malformed.");
  }
  if (status === 403) {
    return ui(`OpenAI 拒絕此 Key 或專案權限不足。OpenAI 回覆：${normalized}`, `OpenAI rejected this key or the project lacks permission. OpenAI replied: ${normalized}`);
  }
  if (status === 404) {
    return ui(`找不到模型「${state.model}」，或此專案尚未取得該模型權限。`, `Model "${state.model}" was not found, or this project does not have access to it.`);
  }
  if (status === 429) {
    return ui(`OpenAI 已達速率或額度上限，也可能是帳單尚未啟用。OpenAI 回覆：${normalized}`, `OpenAI hit a rate/quota limit, or billing may not be enabled. OpenAI replied: ${normalized}`);
  }
  return ui(`OpenAI API 呼叫失敗（${status}）：${normalized || "未知錯誤"}`, `OpenAI API call failed (${status}): ${normalized || "Unknown error"}`);
}

function showConnectionError(message) {
  const status = el("connectionStatus");
  if (status) status.textContent = message;
  showToast(message);
}

function migrateCharacterData(characters) {
  return characters.map((character) => {
    const defaults = baseState.characters.find((entry) => entry.id === character.id) || {};
    const migrated = {
      ...defaults,
      ...character,
      gender: character.gender || defaults.gender || "",
      equipment: {
        ...(defaults.equipment || {}),
        ...(character.equipment || {})
      }
    };
    const features = Array.isArray(character.features) ? [...character.features] : [];
    const expanded = features.flatMap((feature) =>
      feature === "精靈血統與出神" ? ["精靈血統", "出神"] : [feature]
    );
    if (character.customCharacter) {
      migrated.features = [...new Set(expanded)];
      migrated.spells = Array.isArray(character.spells) ? [...character.spells] : [];
      return migrated;
    }
    if (["vadania", "serene"].includes(character.id)) {
      if (!expanded.includes("精靈血統")) expanded.push("精靈血統");
      if (!expanded.includes("出神")) {
        const ancestry = String(character.ancestry || "");
        if (ancestry.includes("精靈")) {
          const ancestryIndex = expanded.indexOf("精靈血統");
          expanded.splice(ancestryIndex + 1, 0, "出神");
        }
      }
    }
    migrated.features = [...new Set(expanded)];
    if (character.id === "serene") {
      migrated.spells = (character.spells || [])
        .filter((spell) => !["冰霜射線", "電擊之觸"].includes(spell));
      if (!migrated.spells.includes("魔法伎倆")) migrated.spells.push("魔法伎倆");
      migrated.features = migrated.features
        .filter((feature) => feature !== "高等精靈血統：額外戲法（尚未登記）");
      for (const feature of ["黑暗視覺", "敏銳感官：生存", "高等精靈血統"]) {
        if (!migrated.features.includes(feature)) migrated.features.push(feature);
      }
    }
    return migrated;
  });
}

function currencyToCp(currency = {}) {
  return Math.max(
    0,
    Math.round((Number(currency.gp) || 0) * 100 + (Number(currency.sp) || 0) * 10 + (Number(currency.cp) || 0))
  );
}

function cpToCurrency(totalCp) {
  let remaining = Math.max(0, Math.round(Number(totalCp) || 0));
  const gp = Math.floor(remaining / 100);
  remaining %= 100;
  const sp = Math.floor(remaining / 10);
  const cp = remaining % 10;
  return { gp, sp, cp };
}

function normalizeCurrency(currency) {
  return cpToCurrency(currencyToCp(currency));
}

function ledgerEntryId(prefix = "txn") {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function migrateLedger(loaded) {
  const entries = Array.isArray(loaded.ledger) ? loaded.ledger : [];
  if (loaded.ledgerVersion === 2 && entries.length > 0 && entries.every((entry) =>
    Number.isFinite(entry.balanceBeforeCp) && Number.isFinite(entry.balanceAfterCp)
  )) {
    loaded.ledger = entries;
    return;
  }

  let runningCp = currencyToCp(loaded.currency);
  for (let index = entries.length - 1; index >= 0; index -= 1) {
    const entry = entries[index];
    const amountCp = Math.round(Number(entry.amountCp) || 0);
    entry.id ||= ledgerEntryId("legacy");
    entry.amountCp = amountCp;
    entry.timestamp ||= new Date().toISOString();
    entry.source ||= "legacy";
    entry.balanceAfterCp = runningCp;
    entry.balanceBeforeCp = Math.max(0, runningCp - amountCp);
    runningCp = entry.balanceBeforeCp;
  }

  if (!entries.some((entry) => entry.source === "opening")) {
    entries.unshift({
      id: ledgerEntryId("opening"),
      amountCp: 0,
      reason: "既有存檔起始餘額",
      timestamp: entries[0]?.timestamp || new Date().toISOString(),
      source: "opening",
      balanceBeforeCp: runningCp,
      balanceAfterCp: runningCp
    });
  }
  loaded.ledger = entries;
  loaded.ledgerVersion = 2;
}

function recordCurrencyTransaction(amountCp, reason, metadata = {}) {
  const requestedAmount = Math.round(Number(amountCp) || 0);
  const balanceBeforeCp = currencyToCp(state.currency);
  const balanceAfterCp = Math.max(0, balanceBeforeCp + requestedAmount);
  const appliedAmountCp = balanceAfterCp - balanceBeforeCp;
  const entry = {
    id: metadata.id || ledgerEntryId("txn"),
    amountCp: appliedAmountCp,
    proposedAmountCp: metadata.proposedAmountCp,
    reason: String(reason || "未命名交易"),
    timestamp: metadata.timestamp || new Date().toISOString(),
    source: metadata.source || "adventure",
    type: metadata.type || "other",
    status: metadata.status || "completed",
    balanceBeforeCp,
    balanceAfterCp,
    reversalOf: metadata.reversalOf || null,
    reversedBy: null
  };
  state.currency = cpToCurrency(balanceAfterCp);
  state.ledger.push(entry);
  return entry;
}

function transactionType(transaction) {
  if (["reward", "purchase", "sale", "fee", "other"].includes(transaction?.type)) {
    return transaction.type;
  }
  const reason = String(transaction?.reason || "");
  if (/(出售|賣出|收購)/.test(reason)) return "sale";
  if (/(購買|買下|支付|花費|扣款)/.test(reason)) return "purchase";
  if (/(報酬|獎勵|獲得|收到|領取)/.test(reason)) return "reward";
  return Number(transaction?.amountCp) < 0 ? "fee" : "other";
}

function isCommercialTransaction(transaction) {
  const type = transactionType(transaction);
  return type === "purchase" || type === "sale" || type === "fee" || Number(transaction?.amountCp) < 0;
}

function inventoryEntryId(prefix = "item-change") {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function migrateInventoryLedger(loaded) {
  loaded.inventory = Array.isArray(loaded.inventory) ? loaded.inventory : [];
  loaded.inventoryLedger = Array.isArray(loaded.inventoryLedger) ? loaded.inventoryLedger : [];
  if (loaded.inventoryLedgerVersion === 1 && loaded.inventoryLedger.length > 0) return;
  loaded.inventoryLedger.unshift({
    id: inventoryEntryId("inventory-opening"),
    itemId: "",
    name: "既有存檔物品狀態",
    qtyDelta: 0,
    beforeQty: null,
    afterQty: null,
    reason: "建立物品異動紀錄；目前清單作為起始狀態",
    timestamp: new Date().toISOString(),
    source: "opening"
  });
  loaded.inventoryLedgerVersion = 1;
}

function applyInventoryPatch(targetState, patch, metadata = {}) {
  if (!patch || typeof patch !== "object") return null;
  targetState.inventory = Array.isArray(targetState.inventory) ? targetState.inventory : [];
  targetState.inventoryLedger = Array.isArray(targetState.inventoryLedger) ? targetState.inventoryLedger : [];
  const itemId = String(patch.id || "");
  const itemName = String(patch.name || "");
  const target = targetState.inventory.find((item) =>
    (itemId && item.id === itemId) || (itemName && item.name === itemName)
  );
  const beforeQty = Math.max(0, Math.floor(Number(target?.qty) || 0));
  const beforeName = target?.name || itemName;
  const beforeNotes = target?.notes || "";
  const beforeIcon = target?.icon || "";
  const requestedDelta = Math.trunc(Number(patch.qtyDelta) || 0);
  const afterQty = Math.max(0, beforeQty + requestedDelta);
  const actualDelta = afterQty - beforeQty;

  if (target) {
    target.qty = afterQty;
    if (typeof patch.name === "string" && patch.name.trim()) target.name = patch.name.trim();
    if (typeof patch.notes === "string") target.notes = patch.notes;
    if (typeof patch.icon === "string" && patch.icon.trim()) target.icon = patch.icon.trim().slice(0, 2);
    for (const key of ["slot", "acBase", "dexCap", "acBonus", "attackBonus", "damage", "range"]) {
      if (patch[key] !== undefined) target[key] = patch[key];
    }
    if (target.qty === 0) {
      targetState.inventory = targetState.inventory.filter((item) => item !== target);
    }
  } else if (itemName && afterQty > 0) {
    targetState.inventory.push({
      id: itemId || `item-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name: itemName,
      qty: afterQty,
      notes: String(patch.notes || ""),
      icon: String(patch.icon || "物").slice(0, 2),
      ...Object.fromEntries(
        ["slot", "acBase", "dexCap", "acBonus", "attackBonus", "damage", "range"]
          .filter((key) => patch[key] !== undefined)
          .map((key) => [key, patch[key]])
      )
    });
  } else {
    return null;
  }

  const detailsChanged = Boolean(target) && (
    (typeof patch.name === "string" && patch.name.trim() && patch.name.trim() !== beforeName) ||
    (typeof patch.notes === "string" && patch.notes !== beforeNotes) ||
    (typeof patch.icon === "string" && patch.icon.trim() && patch.icon.trim().slice(0, 2) !== beforeIcon)
  );
  if (actualDelta || detailsChanged || metadata.forceLog) {
    const entry = {
      id: inventoryEntryId(),
      itemId: target?.id || itemId,
      name: target?.name || itemName,
      qtyDelta: actualDelta,
      beforeQty,
      afterQty,
      reason: String(metadata.reason || patch.reason || "物品數量更新"),
      timestamp: metadata.timestamp || new Date().toISOString(),
      source: metadata.source || "adventure"
    };
    targetState.inventoryLedger.push(entry);
    return entry;
  }
  return null;
}

function repairKnownInventoryState(loaded) {
  loaded.repairs ||= {};
  const lionshieldCompleted = loaded.quests?.some(
    (quest) => quest.id === "lionshield" && quest.status === "completed"
  );
  const recentNarration = (loaded.history || [])
    .filter((entry) => entry.type !== "player")
    .slice(-20)
    .map((entry) => entry.text || "")
    .join("\n");
  const lionshieldReturnedInStory =
    /(琳妮|獅盾商行)/.test(recentNarration) &&
    /(逐一核對封條|木箱已歸還|歸還.*木箱|交還.*木箱|找回.*貨物|失竊的貨)/.test(recentNarration);
  if ((!lionshieldCompleted && !lionshieldReturnedInStory) || loaded.repairs.lionshieldInventorySync) return;
  loaded.repairs.lionshieldInventorySync = true;
  const crates = loaded.inventory?.find((item) => item.id === "lionshield-crates");
  if (!crates?.qty) return;
  applyInventoryPatch(loaded, {
    id: crates.id,
    name: crates.name,
    qtyDelta: -crates.qty,
    notes: crates.notes,
    icon: crates.icon
  }, {
    source: "quest-repair",
    reason: "補正：獅盾商行木箱已經歸還琳妮"
  });
}

function repairAssignedEquipment(loaded) {
  loaded.repairs ||= {};
  if (loaded.repairs.assignedEquipmentSyncV2) return;
  loaded.repairs.assignedEquipmentSyncV2 = true;
  for (const item of loaded.inventory || []) {
    if (!item?.qty || !item?.name) continue;
    const ledgerEvidence = [...(loaded.ledger || [])].find((entry) =>
      String(entry.reason || "").includes(item.name)
    )?.reason || "";
    const historyEvidence = [...(loaded.history || [])].reverse().find((entry) =>
      String(entry.text || "").includes(item.name) &&
      /(購買|買下|交給|裝備|使用)/.test(String(entry.text || ""))
    )?.text || "";
    const assignmentText = [
      item.notes || "",
      item.assignedTo || "",
      ledgerEvidence,
      historyEvidence
    ].join(" ").toLowerCase();
    const matchingCharacters = (loaded.characters || []).filter((entry) => {
      const aliases = [entry.id, entry.name, entry.zhName, entry.player]
        .filter(Boolean)
        .map((alias) => String(alias).toLowerCase());
      if (entry.id === "serene") aliases.push("瑟琳");
      if (entry.id === "vadania") aliases.push("瓦達尼亞", "gordon");
      return aliases.some((alias) => alias.length > 1 && assignmentText.includes(alias));
    });
    if (matchingCharacters.length !== 1) continue;
    const [character] = matchingCharacters;
    const slot = normalizeEquipmentSlot(item.slot, item.name);
    if (!slot || character.equipment?.[slot]) continue;
    character.equipment ||= {};
    character.equipment[slot] = {
      id: item.id,
      name: item.name,
      slot,
      acBase: finiteNumber(item.acBase),
      dexCap: finiteNumber(item.dexCap),
      acBonus: finiteNumber(item.acBonus, 0),
      attackBonus: finiteNumber(item.attackBonus),
      damage: String(item.damage || ""),
      range: String(item.range || ""),
      notes: String(item.notes || "")
    };
    if (slot === "armor" && finiteNumber(item.acBase) !== null) {
      character.ac = calculateArmorAc(character, character.equipment[slot]);
    }
  }
}

function repairNarratedEquipment(loaded) {
  loaded.repairs ||= {};
  if (loaded.repairs.narratedEquipmentSyncV1) return;
  loaded.repairs.narratedEquipmentSyncV1 = true;
  const recentHistory = (loaded.history || []).slice(-40);
  for (const entry of recentHistory) {
    const patch = inferNarratedEquipmentPatch(
      entry.text,
      loaded.characters,
      loaded.shopOffers,
      loaded.inventory
    );
    if (!patch) continue;
    const character = (loaded.characters || []).find((candidate) => candidate.id === patch.characterId);
    if (!character) continue;
    character.equipment ||= {};
    character.equipment[patch.slot] = patch.item;
    if (patch.slot === "armor" && finiteNumber(patch.item.acBase) !== null) {
      character.ac = calculateArmorAc(character, patch.item);
    }
  }
}

function parseWrittenCoinAmount(text) {
  const arabic = String(text).match(/(\d+)\s*(?:枚|個)?\s*(金幣|銀幣|銅幣|gp|sp|cp)/i);
  if (arabic) {
    const unit = arabic[2].toLowerCase();
    const multiplier = unit === "金幣" || unit === "gp" ? 100
      : unit === "銀幣" || unit === "sp" ? 10 : 1;
    return Number(arabic[1]) * multiplier;
  }
  const chineseNumbers = { "十": 10, "二十": 20, "三十": 30, "四十": 40, "四十五": 45, "五十": 50 };
  const written = String(text).match(/(四十五|五十|四十|三十|二十|十)\s*枚?\s*(金幣|銀幣|銅幣)/);
  if (!written) return null;
  const multiplier = written[2] === "金幣" ? 100 : written[2] === "銀幣" ? 10 : 1;
  return chineseNumbers[written[1]] * multiplier;
}

function repairKnownMissedTransactions(loaded) {
  loaded.repairs ||= {};
  if (loaded.repairs.lionshieldTransactionSync) return;
  loaded.repairs.lionshieldTransactionSync = true;
  if ((loaded.ledger || []).length || currencyToCp(loaded.currency) !== currencyToCp(baseState.currency)) return;

  const recentText = (loaded.history || []).slice(-12).map((entry) => entry.text || "").join("\n");
  const lionshieldCompleted = loaded.quests?.some((quest) => quest.id === "lionshield" && quest.status === "completed");
  if (lionshieldCompleted && /琳妮/.test(recentText) && /(五十|50)\s*枚?\s*(?:金幣|gp)/i.test(recentText) &&
      /(支付|報酬|交給你們|獲得|收到)/.test(recentText)) {
    loaded.currency = cpToCurrency(currencyToCp(loaded.currency) + 5000);
    loaded.ledger.push({
      amountCp: 5000,
      reason: "補登：琳妮歸還物資報酬",
      timestamp: new Date().toISOString()
    });
  }

  const purchaseEntries = (loaded.history || []).slice(-12)
    .filter((entry) => /(購買|買下|花費)/.test(entry.text || "") && /皮甲/.test(entry.text || ""))
    .slice(-1);
  for (const entry of purchaseEntries) {
    const priceCp = parseWrittenCoinAmount(entry.text);
    if (!priceCp || currencyToCp(loaded.currency) < priceCp) continue;
    loaded.currency = cpToCurrency(currencyToCp(loaded.currency) - priceCp);
    loaded.ledger.push({
      amountCp: -priceCp,
      reason: "補登：故事中已完成的護甲購買",
      timestamp: new Date().toISOString()
    });
  }
}

function hydrateCampaignState(saved) {
  if (saved?.version !== baseState.version) throw new Error("版本不相容");
  const provider = saved.provider || "gemini";
  const model = saved.provider
    ? saved.model
    : provider === "gemini" ? "gemini-3.5-flash" : "gpt-5.4";
  const loaded = { ...clone(baseState), ...saved, provider, model };
  loaded.chapter = { ...clone(baseState.chapter), ...(saved.chapter || {}) };
  loaded.characters = migrateCharacterData(loaded.characters || clone(baseState.characters));
  for (const character of loaded.characters) {
    if (!character.customCharacter && character.id === "vadania") character.profileImage ||= "assets/vadania-profile.png";
    if (!character.customCharacter && character.id === "serene") character.profileImage ||= "assets/serene-profile.png";
  }
  const townMap = loaded.inventory?.find((item) => item.id === "phandalin-map");
  if (townMap) {
    townMap.asset = "assets/phandalin-town-map.png";
    townMap.itemType = "map";
  } else {
    loaded.inventory ||= [];
    loaded.inventory.push(clone(baseState.inventory.find((item) => item.id === "phandalin-map")));
  }
  loaded.currency = normalizeCurrency(loaded.currency);
  loaded.companions = Array.isArray(saved.companions)
    ? saved.companions.filter((id) => typeof id === "string")
    : loaded.campaignMode === "new-adventure" ? [] : ["sildar"];
  loaded.shopOffers = Array.isArray(loaded.shopOffers) ? loaded.shopOffers : [];
  loaded.shopOfferSelections = loaded.shopOfferSelections && typeof loaded.shopOfferSelections === "object"
    ? loaded.shopOfferSelections : {};
  loaded.ledger = Array.isArray(loaded.ledger) ? loaded.ledger : [];
  loaded.stateAudit = Array.isArray(loaded.stateAudit) ? loaded.stateAudit : [];
  migrateInventoryLedger(loaded);
  repairKnownMissedTransactions(loaded);
  repairKnownInventoryState(loaded);
  repairAssignedEquipment(loaded);
  repairNarratedEquipment(loaded);
  migrateLedger(loaded);
  loaded.pendingTrade = loaded.pendingTrade && typeof loaded.pendingTrade === "object"
    ? loaded.pendingTrade : null;
  loaded.pendingChanges = loaded.pendingChanges && typeof loaded.pendingChanges === "object"
    ? loaded.pendingChanges : null;
  if (!loaded.pendingChanges && loaded.pendingTrade) {
    loaded.pendingChanges = {
      id: loaded.pendingTrade.id || ledgerEntryId("change"),
      playerAction: loaded.pendingTrade.playerAction || "",
      updates: {
        characters: [],
        quests: [],
        inventory: loaded.pendingTrade.inventory || [],
        equipment: loaded.pendingTrade.equipment || [],
        transactions: loaded.pendingTrade.transactions || [],
        currency: { gp: 0, sp: 0, cp: 0 },
        chronicle: []
      },
      createdAt: loaded.pendingTrade.createdAt || new Date().toISOString()
    };
  }
  loaded.pendingTrade = null;
  loaded.scene = loaded.scene || clone(baseState.scene);
  loaded.scene.background = resolveSceneBackground(loaded.scene);
  return loaded;
}

function loadState() {
  try {
    if (new URLSearchParams(window.location.search).get("reset") === "1") {
      localStorage.removeItem(STORAGE_KEY);
      window.history.replaceState({}, "", window.location.pathname);
    }
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return hydrateCampaignState(saved || clone(baseState));
  } catch {
    return hydrateCampaignState(clone(baseState));
  }
}

function loadPanelPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(UI_STORAGE_KEY));
    return {
      partyCollapsed: Boolean(saved?.partyCollapsed),
      journalCollapsed: saved?.journalCollapsed !== false,
      storyFontSize: Math.max(15, Math.min(24, Number(saved?.storyFontSize) || 18)),
      diceAnimationEnabled: saved?.diceAnimationEnabled !== false,
      language: saved?.language === "en" ? "en" : "zh"
    };
  } catch {
    return {
      partyCollapsed: false,
      journalCollapsed: true,
      storyFontSize: 18,
      diceAnimationEnabled: true,
      language: "zh"
    };
  }
}

function savePanelPreferences() {
  localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(panelPreferences));
}

function closeLanguageMenu() {
  const menu = el("languageMenu");
  const button = el("languageButton");
  if (!menu || !button) return;
  menu.hidden = true;
  button.setAttribute("aria-expanded", "false");
}

function applyLanguage() {
  const language = panelPreferences.language === "en" ? "en" : "zh";
  document.documentElement.lang = language === "en" ? "en" : "zh-Hant";
  document.title = t("campaignDesk");
  el("languageButtonLabel").textContent = language === "en" ? "English" : "中文";
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-checked", String(button.dataset.language === language));
  });
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((node) => {
    node.title = t(node.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
  });
}

function setLanguage(language) {
  const nextLanguage = language === "en" ? "en" : "zh";
  if (panelPreferences.language === nextLanguage) {
    closeLanguageMenu();
    return;
  }
  panelPreferences.language = nextLanguage;
  savePanelPreferences();
  applyLanguage();
  applyPanelPreferences();
  render();
  closeLanguageMenu();
  showToast(t("languageChanged"));
}

function applyPanelPreferences() {
  const layout = el("gameLayout");
  if (!layout) return;
  const storyPanel = document.querySelector(".story-panel");
  if (storyPanel) storyPanel.style.setProperty("--story-font-size", `${panelPreferences.storyFontSize}px`);
  if (el("storyFontSize")) el("storyFontSize").value = String(panelPreferences.storyFontSize);
  if (el("decreaseStoryFont")) el("decreaseStoryFont").disabled = panelPreferences.storyFontSize <= 15;
  if (el("increaseStoryFont")) el("increaseStoryFont").disabled = panelPreferences.storyFontSize >= 24;
  if (el("diceAnimationEnabled")) {
    el("diceAnimationEnabled").checked = panelPreferences.diceAnimationEnabled;
  }
  const states = {
    party: panelPreferences.partyCollapsed,
    journal: panelPreferences.journalCollapsed
  };
  for (const [panelName, collapsed] of Object.entries(states)) {
    const panel = document.querySelector(`[data-panel="${panelName}"]`);
    const button = document.querySelector(`[data-collapse-panel="${panelName}"]`);
    if (!panel || !button) continue;
    panel.classList.toggle("is-collapsed", collapsed);
    layout.classList.toggle(`${panelName}-collapsed`, collapsed);
    button.setAttribute("aria-expanded", String(!collapsed));
    button.setAttribute("aria-label", panelPreferences.language === "en"
      ? `${collapsed ? "Expand" : "Collapse"} ${panelName === "party" ? t("party") : t("backpackNotes")} panel`
      : `${collapsed ? "展開" : "收合"}${panelName === "party" ? t("party") : t("backpackNotes")}側欄`
    );
    const icon = button.querySelector(".panel-collapse-icon");
    if (icon) {
      icon.textContent = panelName === "party"
        ? collapsed ? "›" : "‹"
        : collapsed ? "‹" : "›";
    }
  }
}

function adjustStoryFont(delta) {
  panelPreferences.storyFontSize = Math.max(
    15,
    Math.min(24, (Number(panelPreferences.storyFontSize) || 18) + delta)
  );
  savePanelPreferences();
  applyPanelPreferences();
}

function togglePanel(panelName) {
  if (panelName === "party") panelPreferences.partyCollapsed = !panelPreferences.partyCollapsed;
  if (panelName === "journal") panelPreferences.journalCollapsed = !panelPreferences.journalCollapsed;
  savePanelPreferences();
  applyPanelPreferences();
}

function setMobilePanel(panelName = "story") {
  document.querySelectorAll(".mobile-tabs button").forEach((button) => {
    const active = button.dataset.mobilePanel === panelName;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  document.querySelectorAll("[data-panel]").forEach((panel) =>
    panel.classList.toggle("mobile-active", panel.dataset.panel === panelName)
  );
  const backdrop = el("mobilePanelBackdrop");
  if (backdrop) backdrop.hidden = panelName === "story";
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function abilityMod(score) {
  const value = Math.floor((score - 10) / 2);
  return value >= 0 ? `+${value}` : `${value}`;
}

function signed(value) {
  return value >= 0 ? `+${value}` : `${value}`;
}

function render() {
  renderScene();
  renderCharacters();
  if (el("characterDialog")?.open && activeCharacterDetailId) {
    openCharacter(activeCharacterDetailId);
  }
  renderCompanions();
  renderStory();
  renderQuests();
  renderInventory();
  renderChronicle();
  renderSpeaker();
  saveState();
}

function renderCompanions() {
  const list = el("companionList");
  if (!list) return;
  const companions = (state.companions || [])
    .map((id) => ({ id, npc: state.npcs?.[id] }))
    .filter((entry) => entry.npc);
  if (!companions.length) {
    list.innerHTML = `<p class="companion-empty">${t("noCompanions")}</p>`;
    return;
  }
  list.innerHTML = companions.map(({ id, npc }) => `
    <button class="companion-card" type="button" data-npc="${escapeHtml(id)}">
      <span class="companion-avatar">${escapeHtml(npc.name?.slice(0, 1) || "N")}</span>
      <span>
        <strong>${escapeHtml(npc.name)}</strong>
        <small>${escapeHtml([npc.title, npc.disposition].filter(Boolean).join("・"))}</small>
      </span>
    </button>
  `).join("");
}

function renderScene() {
  el("chapterLabel").textContent = localizeText(state.chapter?.label || `第${state.chapter?.number || 2}章`);
  el("chapterTitle").textContent = localizeText(state.chapter?.title || "凡戴林的陰影");
  el("sceneTitle").textContent = localizeText(state.scene.title);
  el("sceneSubtitle").textContent = localizeText(state.scene.subtitle);
  state.scene.background = resolveSceneBackground(state.scene);
  el("sceneBackdrop").style.backgroundImage = `url("${state.scene.background}")`;
  const colors = { warm: "#f0cf7a", danger: "#cf6f62", mystery: "#8ea7d7", forest: "#82b38a" };
  el("sceneMood").style.background = colors[state.scene.mood] || colors.warm;
  el("sceneMood").style.boxShadow = `0 0 16px ${colors[state.scene.mood] || colors.warm}`;
}

function renderCharacters() {
  const partyLevels = [...new Set(state.characters.map((character) => character.level))];
  el("partyLevelBadge").textContent = partyLevels.length === 1 ? `Lv. ${partyLevels[0]}` : t("mixedLevels");
  el("characterCards").innerHTML = state.characters.map((character) => {
    const hpWidth = Math.max(0, Math.min(100, character.hp / character.maxHp * 100));
    const slotWidth = character.spellSlots.max ? character.spellSlots.current / character.spellSlots.max * 100 : 0;
    const perceptionSkill = Object.entries(character.skills || {})
      .find(([name]) => name === "察覺" || name.startsWith("察覺"));
    const passivePerception = 10 + (perceptionSkill?.[1] ??
      Math.floor(((character.abilities?.WIS || 10) - 10) / 2));
    return `
      <button class="character-card ${state.activeSpeaker === character.id ? "active" : ""}"
        data-character="${character.id}"
        style="--accent:${character.accent};--accent-soft:${character.accentSoft}">
        <div class="character-card-heading">
          ${character.profileImage
            ? `<img class="character-card-portrait" src="${escapeHtml(character.profileImage)}" alt="${escapeHtml(character.name)}">`
            : `<span class="character-card-initial">${escapeHtml(character.name.slice(0, 1))}</span>`}
          <div class="character-name-row">
            <strong>${escapeHtml(character.name)}</strong>
            <span class="class-label">${escapeHtml(localizeText(character.ancestry))}・${escapeHtml(localizeText(character.className))}</span>
          </div>
        </div>
        <div class="vital-line"><span>HP</span><div class="meter"><i style="width:${hpWidth}%"></i></div><strong>${character.hp}/${character.maxHp}</strong></div>
        <div class="vital-line"><span>${t("spellSlots")}</span><div class="meter"><i style="width:${slotWidth}%"></i></div><strong>${character.spellSlots.current}/${character.spellSlots.max}</strong></div>
        <div class="stat-grid">
          <span>AC<b>${character.ac}</b></span>
          <span>${t("initiative")}<b>${signed(character.initiative)}</b></span>
          <span>${t("perception")}<b>${passivePerception}</b></span>
        </div>
      </button>`;
  }).join("");

  const wallet = normalizeCurrency(state.currency);
  el("partyGold").textContent = `${wallet.gp} gp ${wallet.sp} sp ${wallet.cp} cp`;
  el("potionCount").textContent = state.inventory.find((item) => item.id === "potions")?.qty ?? 0;
  el("rationCount").textContent = `${state.inventory.find((item) => item.id === "rations")?.qty ?? 0} ${t("servings")}`;
}

function inferShopPriceCp(offer) {
  const name = String(offer?.name || "").toLowerCase();
  const knownPrices = [
    [/(鑲釘皮甲|studded leather)/, 4500],
    [/(皮甲|leather armor)/, 1000],
    [/(獸皮甲|hide armor)/, 1000],
    [/(鏈甲衫|chain shirt)/, 5000],
    [/(鱗甲|scale mail)/, 5000],
    [/(胸甲|breastplate)/, 40000],
    [/(半身板甲|half plate)/, 75000],
    [/(環甲|ring mail)/, 3000],
    [/(鏈甲|chain mail)/, 7500],
    [/(板條甲|splint)/, 20000],
    [/(板甲|plate armor)/, 150000],
    [/(盾牌|shield)/, 1000],
    [/(長弓|longbow)/, 5000],
    [/(短弓|shortbow)/, 2500],
    [/(輕弩|light crossbow)/, 2500],
    [/(手弩|hand crossbow)/, 7500],
    [/(重弩|heavy crossbow)/, 5000],
    [/(長劍|longsword)/, 1500],
    [/(短劍|shortsword)/, 1000],
    [/(細劍|rapier)/, 2500],
    [/(匕首|dagger)/, 200],
    [/(法杖|quarterstaff)/, 20],
    [/(治療藥水|potion of healing)/, 5000],
    [/(箭矢|arrows?)/, 100]
  ];
  const match = knownPrices.find(([pattern]) => pattern.test(name));
  if (match) return match[1];
  return {
    armor: 1000,
    mainHand: 200,
    offHand: 1000,
    ranged: 1000,
    focus: 500,
    accessory: 100
  }[offer?.slot] || 100;
}

function normalizeShopOffer(offer) {
  if (!offer || typeof offer !== "object" || !offer.name) return null;
  const explicitEligible = Array.isArray(offer.eligibleCharacterIds)
    ? offer.eligibleCharacterIds.filter((id) => ["vadania", "serene"].includes(id))
    : [];
  const eligibleCharacterIds = [...new Set(
    explicitEligible.length ? explicitEligible : ["vadania", "serene"]
  )];
  return {
    id: String(offer.id || `offer-${String(offer.name).toLowerCase().replace(/\s+/g, "-")}`),
    name: String(offer.name),
    slot: ["armor", "mainHand", "offHand", "ranged", "focus", "accessory"].includes(offer.slot)
      ? offer.slot : "accessory",
    targetCharacterId: ["vadania", "serene"].includes(offer.targetCharacterId)
      ? offer.targetCharacterId : null,
    eligibleCharacterIds,
    priceCp: Math.max(1, Math.round(finiteNumber(offer.priceCp) || inferShopPriceCp(offer))),
    acBase: finiteNumber(offer.acBase),
    dexCap: finiteNumber(offer.dexCap),
    acBonus: finiteNumber(offer.acBonus, 0),
    attackBonus: finiteNumber(offer.attackBonus),
    damage: String(offer.damage || ""),
    range: String(offer.range || ""),
    notes: String(offer.notes || "")
  };
}

function normalizeCharacterId(reference, characters = state.characters) {
  const value = String(reference || "").trim().toLowerCase();
  if (!value) return null;
  const fixedAliases = {
    vadania: ["vadania", "gordon", "瓦達尼亞"],
    serene: ["serene", "瑟琳"]
  };
  for (const character of characters || []) {
    const aliases = [
      character.id,
      character.name,
      character.zhName,
      character.player,
      ...(fixedAliases[character.id] || [])
    ].filter(Boolean).map((alias) => String(alias).trim().toLowerCase());
    if (aliases.includes(value) || aliases.some((alias) => alias.length > 1 && value.includes(alias))) {
      return character.id;
    }
  }
  return null;
}

function inferNarratedEquipmentPatch(context, characters = state.characters, offers = [], inventory = []) {
  const text = String(context || "");
  if (!/(裝備上|裝備了|裝備到|正式裝備|欄位已.{0,8}裝備|換上|穿上|戴上|持用)/.test(text) ||
      /(沒有|未能|無法|取消|不要).{0,8}(裝備|換上|穿上|戴上)/.test(text)) return null;
  const characterId = normalizeCharacterId(text, characters);
  if (!characterId) return null;
  const quotedTerms = [...text.matchAll(/[「『"]([^」』"]+)[」』"]/g)]
    .map((match) => match[1].trim())
    .filter((term) =>
      term &&
      !/^(護甲|主手|副手|遠程武器|施法法器|飾品|其他|裝備欄)$/.test(term)
    );
  const candidates = [...(offers || []), ...(inventory || [])].filter(Boolean);
  let source = candidates.find((item) =>
    quotedTerms.some((term) => term.includes(item.name) || String(item.name || "").includes(term))
  );
  if (!source) {
    source = candidates.find((item) => item.name && text.includes(item.name));
  }
  const itemName = source?.name || quotedTerms.at(-1);
  const slot = normalizeEquipmentSlot(source?.slot, `${itemName || ""} ${text}`);
  if (!itemName || !slot) return null;
  return {
    characterId,
    slot,
    item: {
      id: source?.id || `narrated-equipment-${itemName.toLowerCase().replace(/\s+/g, "-")}`,
      name: itemName,
      slot,
      acBase: finiteNumber(source?.acBase),
      dexCap: finiteNumber(source?.dexCap),
      acBonus: finiteNumber(source?.acBonus, 0),
      attackBonus: finiteNumber(source?.attackBonus),
      damage: String(source?.damage || ""),
      range: String(source?.range || ""),
      notes: String(source?.notes || "由遊戲敘事確認裝備")
    }
  };
}

function ensureNarratedEquipmentUpdate(playerAction, narration, updates, offers) {
  const patch = inferNarratedEquipmentPatch(
    `${playerAction}\n${narration}`,
    state.characters,
    offers,
    state.inventory
  );
  if (!patch) return;
  updates.equipment = Array.isArray(updates.equipment) ? updates.equipment : [];
  const index = updates.equipment.findIndex((entry) =>
    normalizeCharacterId(entry?.characterId) === patch.characterId &&
    normalizeEquipmentSlot(entry?.slot, entry?.item?.name) === patch.slot
  );
  if (index >= 0) updates.equipment[index] = patch;
  else updates.equipment.push(patch);
}

function normalizeEquipmentSlot(slot, itemName = "") {
  const value = String(slot || "").trim();
  if (["armor", "mainHand", "offHand", "ranged", "focus", "accessory"].includes(value)) return value;
  const text = `${value} ${itemName}`.toLowerCase();
  if (/(護甲|盔甲|鎧甲|皮甲|鏈甲|胸甲|長袍|armor|mail|robe)/i.test(text)) return "armor";
  if (/(弓|弩|投石索|longbow|shortbow|crossbow|sling)/i.test(text)) return "ranged";
  if (/(盾牌|shield)/i.test(text)) return "offHand";
  if (/(奧術法器|施法法器|法杖|魔杖|水晶|法球|arcane focus|wand|staff|orb|crystal)/i.test(text)) return "focus";
  if (/(戒指|護符|項鍊|披風|ring|amulet|necklace|cloak)/i.test(text)) return "accessory";
  if (/(劍|匕首|斧|錘|棍|長矛|法杖|sword|dagger|axe|hammer|mace|spear|quarterstaff)/i.test(text)) return "mainHand";
  return null;
}

function equipmentItemFromOffer(offer) {
  return {
    id: offer.id,
    name: offer.name,
    slot: offer.slot,
    acBase: offer.acBase,
    dexCap: offer.dexCap,
    acBonus: offer.acBonus,
    attackBonus: offer.attackBonus,
    damage: offer.damage,
    range: offer.range,
    notes: offer.notes
  };
}

function findPurchasedOffer(playerAction, offers) {
  const text = String(playerAction || "").toLowerCase().replace(/\s+/g, "");
  const usableOffers = (offers || []).filter(Boolean);
  const namedMatch = usableOffers.find((offer) => {
    const name = String(offer.name || "").toLowerCase().replace(/\s+/g, "");
    const id = String(offer.id || "").toLowerCase().replace(/\s+/g, "");
    return (name && text.includes(name)) || (id && text.includes(id));
  });
  if (namedMatch) return namedMatch;
  const refersToDisplayedItem = /(這|那|剛剛|上一|該|它|this|that)/i.test(text);
  return usableOffers.length === 1 && refersToDisplayedItem ? usableOffers[0] : null;
}

function ensurePurchasedEquipmentUpdate(playerAction, updates, offers) {
  const targetCharacterId = normalizeCharacterId(playerAction)
    || (updates.equipment || []).map((patch) => normalizeCharacterId(patch?.characterId)).find(Boolean);
  const offer = findPurchasedOffer(playerAction, offers);
  if (!targetCharacterId || !offer || !offer.eligibleCharacterIds.includes(targetCharacterId)) return;
  updates.equipment = Array.isArray(updates.equipment) ? updates.equipment : [];
  const alreadyUpdatesSlot = updates.equipment.some((patch) =>
    normalizeCharacterId(patch?.characterId) === targetCharacterId &&
    normalizeEquipmentSlot(patch?.slot, patch?.item?.name) === offer.slot
  );
  if (!alreadyUpdatesSlot) {
    updates.equipment.push({
      characterId: targetCharacterId,
      slot: offer.slot,
      item: equipmentItemFromOffer(offer)
    });
  }
  updates.inventory = Array.isArray(updates.inventory) ? updates.inventory : [];
  const alreadyAddsItem = updates.inventory.some((patch) =>
    Number(patch?.qtyDelta) > 0 &&
    (patch.id === offer.id || String(patch.name || "").trim() === offer.name)
  );
  if (!alreadyAddsItem) {
    const character = state.characters.find((entry) => entry.id === targetCharacterId);
    updates.inventory.push({
      ...equipmentItemFromOffer(offer),
      qtyDelta: 1,
      notes: `${offer.notes}${offer.notes ? "；" : ""}裝備給 ${character?.name || targetCharacterId}`,
      icon: "裝"
    });
  }
}

function calculateArmorAc(character, armor) {
  const dexterity = Math.floor(((character?.abilities?.DEX || 10) - 10) / 2);
  if (!armor) return 10 + dexterity;
  const acBase = finiteNumber(armor.acBase);
  if (acBase === null) return character.ac;
  const dexCap = finiteNumber(armor.dexCap);
  const dexBonus = dexCap === null ? dexterity : Math.min(dexterity, dexCap);
  return acBase + dexBonus + (finiteNumber(armor.acBonus, 0) || 0);
}

function formatCp(totalCp) {
  const converted = cpToCurrency(totalCp);
  return [
    converted.gp ? `${converted.gp} gp` : "",
    converted.sp ? `${converted.sp} sp` : "",
    converted.cp ? `${converted.cp} cp` : ""
  ].filter(Boolean).join(" ") || "0 cp";
}

function equipmentComparison(offer, characterId = offer.targetCharacterId) {
  const character = state.characters.find((entry) => entry.id === characterId);
  if (!character) return "";
  const current = character.equipment?.[offer.slot] || null;
  const comparisons = [];
  if (offer.slot === "armor" && offer.acBase !== null) {
    const nextAc = calculateArmorAc(character, offer);
    const difference = nextAc - character.ac;
    comparisons.push(`AC ${character.ac} → ${nextAc}（${difference >= 0 ? "+" : ""}${difference}）`);
  }
  if (offer.attackBonus !== null) {
    const oldBonus = finiteNumber(current?.attackBonus);
    comparisons.push(oldBonus === null
      ? `${t("hit")} ${signed(offer.attackBonus)}`
      : `${t("hit")} ${signed(oldBonus)} → ${signed(offer.attackBonus)} (${signed(offer.attackBonus - oldBonus)})`
    );
  }
  if (offer.damage) comparisons.push(`${t("damage")} ${localizeText(current?.damage || ui("無", "none"))} → ${localizeText(offer.damage)}`);
  if (offer.range) comparisons.push(`${t("range")} ${localizeText(current?.range || ui("無", "none"))} → ${localizeText(offer.range)}`);
  return comparisons.join("・") || ui(`取代：${current?.name || "空裝備槽"}`, `Replaces: ${localizeText(current?.name || "empty equipment slot")}`);
}

function shopOffersNarrative(offers) {
  if (!offers.length) return "";
  const lines = offers.map((offer) => {
    const comparisons = state.characters.map((character) => {
      if (!offer.eligibleCharacterIds.includes(character.id)) {
        return ui(`${character.name}：無法使用這件裝備`, `${character.name}: cannot use this equipment`);
      }
      const current = character.equipment?.[offer.slot]?.name || ui("此欄位未裝備", "nothing equipped in this slot");
      return ui(
        `${character.name}（目前：${current}）：${equipmentComparison(offer, character.id)}`,
        `${character.name} (current: ${localizeText(current)}): ${equipmentComparison(offer, character.id)}`
      );
    });
    const detail = [
      offer.damage ? `${t("damage")} ${localizeText(offer.damage)}` : "",
      offer.range ? `${t("range")} ${localizeText(offer.range)}` : "",
      localizeText(offer.notes)
    ].filter(Boolean).join("；");
    return `・${localizeText(offer.name)}｜${formatCp(offer.priceCp)}｜${equipmentSlotLabel(offer.slot)}${detail ? `｜${detail}` : ""}\n  ${comparisons.join("\n  ")}`;
  });
  return ui(
    `【店內商品與裝備比較】\n${lines.join("\n")}\n若要購買，請直接說明商品名稱以及要給 Vadania 或 Serene 使用。`,
    `[Shop Goods & Equipment Comparison]\n${lines.join("\n")}\nTo buy something, directly state the item name and whether it is for Vadania or Serene.`
  );
}

function sanitizeShopNarration(text, offers) {
  const narration = String(text || "");
  if (!offers.length) return narration;
  return narration
    .replace(/(?:售價|價格|只要|收費)?\s*0\s*(?:cp|銅幣)/gi, ui("價格以店內商品清單為準", "Prices follow the shop list"))
    .replace(/免費(?:贈送|取得|拿走|購買)?/g, ui("需依店內標價購買", "Must be bought at the listed price"));
}

function normalizeProposedUpdates(rawUpdates = {}) {
  const updates = {
    chapter: null,
    characters: [],
    quests: [],
    inventory: [],
    equipment: [],
    transactions: [],
    currency: { gp: 0, sp: 0, cp: 0 },
    chronicle: []
  };
  if (rawUpdates.chapter && typeof rawUpdates.chapter === "object") {
    const nextChapter = {
      number: Math.max(1, Math.round(finiteNumber(rawUpdates.chapter.number, state.chapter?.number, 1))),
      label: String(rawUpdates.chapter.label || "").trim(),
      title: String(rawUpdates.chapter.title || "").trim()
    };
    if (nextChapter.label && nextChapter.title &&
        JSON.stringify(nextChapter) !== JSON.stringify(state.chapter || {})) {
      updates.chapter = nextChapter;
    }
  }
  for (const patch of rawUpdates.characters || []) {
    const target = state.characters.find((character) => character.id === patch?.id);
    if (!target) continue;
    const hpDelta = finiteNumber(patch.hpDelta, 0) || 0;
    const spellSlotDelta = finiteNumber(patch.spellSlotDelta, 0) || 0;
    const conditionsChanged = Array.isArray(patch.conditions) &&
      JSON.stringify(patch.conditions) !== JSON.stringify(target.conditions || []);
    if (hpDelta || spellSlotDelta || conditionsChanged) {
      updates.characters.push({ ...patch, hpDelta, spellSlotDelta });
    }
  }
  for (const patch of rawUpdates.quests || []) {
    if (!patch?.id) continue;
    const target = state.quests.find((quest) => quest.id === patch.id);
    const changed = !target ||
      (patch.status && patch.status !== target.status) ||
      (finiteNumber(patch.progress) !== null && Number(patch.progress) !== target.progress) ||
      (typeof patch.next === "string" && patch.next !== target.next) ||
      (patch.title && patch.title !== target.title) ||
      (patch.description && patch.description !== target.description);
    if (changed) updates.quests.push(patch);
  }
  updates.inventory = (rawUpdates.inventory || []).filter((patch) =>
    patch?.id && (finiteNumber(patch.qtyDelta, 0) || 0) !== 0
  );
  updates.equipment = (rawUpdates.equipment || []).map((patch) => {
    const characterId = normalizeCharacterId(patch?.characterId);
    const slot = normalizeEquipmentSlot(patch?.slot, patch?.item?.name);
    if (!characterId || !slot) return null;
    return {
      ...patch,
      characterId,
      slot,
      item: patch.item ? { ...patch.item, slot } : null
    };
  }).filter((patch) => {
    if (!patch) return false;
    const character = state.characters.find((entry) => entry.id === patch.characterId);
    return JSON.stringify(character?.equipment?.[patch.slot] || null) !== JSON.stringify(patch.item || null);
  });
  updates.transactions = (rawUpdates.transactions || []).filter((transaction) => {
    if (transaction?.confirmed !== true || finiteNumber(transaction.amountCp) === null) return false;
    const amount = Number(transaction.amountCp);
    const type = transactionType(transaction);
    if (!amount) return false;
    if (type === "purchase" || type === "fee") return amount < 0;
    if (type === "sale" || type === "reward") return amount > 0;
    return true;
  });
  updates.currency = {
    gp: finiteNumber(rawUpdates.currency?.gp, 0) || 0,
    sp: finiteNumber(rawUpdates.currency?.sp, 0) || 0,
    cp: finiteNumber(rawUpdates.currency?.cp, 0) || 0
  };
  updates.chronicle = (rawUpdates.chronicle || []).filter((entry) => entry?.title && entry?.text);
  return updates;
}

function hasProposedUpdates(updates) {
  return Boolean(
    updates.characters.length ||
    updates.chapter ||
    updates.quests.length ||
    updates.inventory.length ||
    updates.equipment.length ||
    updates.transactions.length ||
    updates.currency.gp ||
    updates.currency.sp ||
    updates.currency.cp ||
    updates.chronicle.length
  );
}

function pendingChangeSummaries(updates) {
  const summaries = [];
  if (updates.chapter) {
    summaries.push(ui(
      `章節：${state.chapter?.label || "未知"}「${state.chapter?.title || "未命名"}」 → ${updates.chapter.label}「${updates.chapter.title}」`,
      `Chapter: ${localizeText(state.chapter?.label || "Unknown")} "${localizeText(state.chapter?.title || "Unnamed")}" → ${localizeText(updates.chapter.label)} "${localizeText(updates.chapter.title)}"`
    ));
  }
  for (const patch of updates.characters) {
    const character = state.characters.find((entry) => entry.id === patch.id);
    if (!character) continue;
    if (patch.hpDelta) {
      const next = Math.max(0, Math.min(character.maxHp, character.hp + patch.hpDelta));
      summaries.push(`${character.name} HP：${character.hp} → ${next}（${signed(patch.hpDelta)}）`);
    }
    if (patch.spellSlotDelta) {
      const next = Math.max(0, Math.min(character.spellSlots.max, character.spellSlots.current + patch.spellSlotDelta));
      summaries.push(`${character.name} ${t("spellSlots")}: ${character.spellSlots.current} → ${next} (${signed(patch.spellSlotDelta)})`);
    }
    if (Array.isArray(patch.conditions) &&
        JSON.stringify(patch.conditions) !== JSON.stringify(character.conditions || [])) {
      summaries.push(ui(
        `${character.name} 狀態：${(character.conditions || []).join("、") || "無"} → ${patch.conditions.join("、") || "無"}`,
        `${character.name} Conditions: ${(character.conditions || []).map(localizeText).join(", ") || "none"} → ${patch.conditions.map(localizeText).join(", ") || "none"}`
      ));
    }
  }
  for (const patch of updates.quests) {
    const quest = state.quests.find((entry) => entry.id === patch.id);
    const title = patch.title || quest?.title || patch.id;
    const details = [];
    if (patch.status && patch.status !== quest?.status) details.push(`${localizeText(quest?.status || ui("新增", "New"))} → ${localizeText(patch.status)}`);
    if (finiteNumber(patch.progress) !== null && Number(patch.progress) !== quest?.progress) {
      details.push(`${quest?.progress ?? 0}% → ${patch.progress}%`);
    }
    if (typeof patch.next === "string" && patch.next !== quest?.next) details.push(`${ui("下一步", "Next step")}: ${localizeText(patch.next || ui("無", "none"))}`);
    summaries.push(ui(
      `任務「${title}」：${details.join("；") || "內容更新"}`,
      `Quest "${localizeText(title)}": ${details.join("; ") || "Content updated"}`
    ));
  }
  for (const patch of updates.inventory) {
    const item = state.inventory.find((entry) => entry.id === patch.id);
    const before = item?.qty || 0;
    const after = Math.max(0, before + Number(patch.qtyDelta || 0));
    summaries.push(ui(
      `物品「${patch.name || item?.name || patch.id}」：${before} → ${after}（${signed(Number(patch.qtyDelta || 0))}）`,
      `Item "${localizeText(patch.name || item?.name || patch.id)}": ${before} → ${after} (${signed(Number(patch.qtyDelta || 0))})`
    ));
  }
  for (const patch of updates.equipment) {
    const character = state.characters.find((entry) => entry.id === patch.characterId);
    if (!character) continue;
    const current = character.equipment?.[patch.slot];
    const nextName = patch.item?.name || ui("未裝備", "not equipped");
    let detail = `${character.name} ${equipmentSlotLabel(patch.slot)}: ${localizeText(current?.name || ui("未裝備", "not equipped"))} → ${localizeText(nextName)}`;
    if (patch.slot === "armor" && patch.item) {
      detail += `；AC ${character.ac} → ${calculateArmorAc(character, patch.item)}`;
    }
    summaries.push(detail);
  }
  for (const transaction of updates.transactions) {
    const amount = Number(transaction.amountCp) || 0;
    summaries.push(ui(
      `金錢：${transaction.reason || "未命名變動"}，${amount >= 0 ? "增加" : "扣除"} ${formatCp(Math.abs(amount))}`,
      `Money: ${transaction.reason || "Unnamed change"}, ${amount >= 0 ? "add" : "subtract"} ${formatCp(Math.abs(amount))}`
    ));
  }
  const legacyAmountCp = updates.currency.gp * 100 + updates.currency.sp * 10 + updates.currency.cp;
  if (legacyAmountCp) {
    summaries.push(ui(`金錢：${legacyAmountCp >= 0 ? "增加" : "扣除"} ${formatCp(Math.abs(legacyAmountCp))}`, `Money: ${legacyAmountCp >= 0 ? "add" : "subtract"} ${formatCp(Math.abs(legacyAmountCp))}`));
  }
  const netCurrencyChange = updates.transactions.reduce(
    (sum, transaction) => sum + (Number(transaction.amountCp) || 0),
    legacyAmountCp
  );
  if (netCurrencyChange) {
    const before = currencyToCp(state.currency);
    const after = Math.max(0, before + netCurrencyChange);
    summaries.push(ui(`隊伍錢包合計：${formatCp(before)} → ${formatCp(after)}`, `Party wallet total: ${formatCp(before)} → ${formatCp(after)}`));
  }
  for (const entry of updates.chronicle) summaries.push(ui(`新增紀事：「${entry.title}」`, `New chronicle entry: "${localizeText(entry.title)}"`));
  return summaries;
}

function renderPendingChanges() {
  const pending = state.pendingChanges;
  if (!pending?.updates) return "";
  const summaries = pendingChangeSummaries(pending.updates);
  if (!summaries.length) return "";
  return `
    <section class="pending-changes-card">
      <div class="pending-changes-icon">${ui("核", "OK")}</div>
      <div>
        <small>${ui("等待玩家確認數值變動", "Waiting for player confirmation")}</small>
        <strong>${ui("以下內容尚未寫入存檔", "These changes are not yet written to the save")}</strong>
        <ul>${summaries.map((summary) => `<li>${escapeHtml(summary)}</li>`).join("")}</ul>
      </div>
      <div class="pending-changes-actions">
        <button type="button" data-cancel-changes>${ui("取消變更", "Cancel Changes")}</button>
        <button type="button" class="primary" data-confirm-changes>${ui("確認套用", "Confirm & Apply")}</button>
      </div>
    </section>`;
}

function renderStory() {
  el("storyFeed").innerHTML = state.history.map((entry) => {
    const portrait = entry.portrait
      ? `<img src="${escapeHtml(entry.portrait)}" alt="">`
      : escapeHtml(entry.speaker?.slice(0, 1) || "DM");
    const rolls = (entry.rolls || []).map(normalizeResolvedRoll).filter(Boolean).map((roll) => `
      <div class="roll-card">
        <b>${escapeHtml(String(roll.total))}</b>
        <span>${escapeHtml(roll.roller)}・${escapeHtml(roll.check)}<br>${escapeHtml(roll.formula)} vs DC ${escapeHtml(String(roll.dc))}</span>
        <strong class="${roll.total >= roll.dc ? "success" : "failure"}">${escapeHtml(roll.outcome)}</strong>
      </div>`).join("");
    if (entry.type === "player") {
      return `<article class="story-entry player"><p>${formatStoryText(entry.text)}</p></article>`;
    }
    return `
      <article class="story-entry narrator">
        <div class="entry-speaker">
          <span class="portrait">${portrait}</span>
          <span><strong>${escapeHtml(localizeText(entry.speaker || "地下城主"))}</strong><small>${escapeHtml(localizeText(entry.title || "敘事"))}</small></span>
        </div>
        <p>${formatStoryText(entry.text)}</p>
        ${rolls}
      </article>`;
  }).join("");

  const pendingCheck = normalizePendingCheck(state.pendingCheck);
  if (pendingCheck) {
    state.pendingCheck = pendingCheck;
    const modeLabels = { normal: t("diceNormal"), advantage: t("diceAdvantage"), disadvantage: t("diceDisadvantage") };
    const needsRollerChoice = pendingCheck.eligibleRollers.length > 1 && !pendingCheck.selectedRollerId;
    const rollerOptions = [
      ...state.characters.map((character) => ({
        id: character.id,
        name: character.name,
        modifier: pendingCheck.eligibleRollers.find((candidate) => candidate.id === character.id)?.modifier ??
          characterCheckModifier(character, pendingCheck.skill, pendingCheck.ability)
      })),
      ...pendingCheck.eligibleRollers.filter((candidate) =>
        !state.characters.some((character) => character.id === candidate.id)
      )
    ];
    el("choiceList").innerHTML = `
      <section class="pending-check-card ${pendingCheckEditing ? "editing" : ""}">
        <div class="pending-check-icon">d20</div>
        <div>
          <small>${needsRollerChoice ? ui("先選擇進行判定的角色", "Choose who makes the check first") : ui("等待玩家判定", "Waiting for player check")}</small>
          <strong>${escapeHtml(pendingCheck.rollerName)}：${escapeHtml(pendingCheck.skill)} ${signed(pendingCheck.modifier)}</strong>
          <p>${escapeHtml(pendingCheck.reason)}・DC ${pendingCheck.dc}・${modeLabels[pendingCheck.mode]}</p>
          ${!pendingCheckEditing && pendingCheck.eligibleRollers.length > 1 ? `
            <div class="check-roller-options">
              ${pendingCheck.eligibleRollers.map((candidate) => `
                <button type="button"
                  class="${pendingCheck.selectedRollerId === candidate.id ? "selected" : ""}"
                  data-select-check-roller="${candidate.id}">
                  ${escapeHtml(candidate.name)} ${signed(candidate.modifier)}
                </button>`).join("")}
            </div>` : ""}
          ${pendingCheckEditing ? `
            <div class="pending-check-editor">
              <label>${ui("角色", "Character")}
                <select id="checkEditRoller">
                  ${rollerOptions.map((candidate) => `
                    <option value="${escapeHtml(candidate.id)}" data-modifier="${candidate.modifier}" ${pendingCheck.selectedRollerId === candidate.id || pendingCheck.rollerId === candidate.id ? "selected" : ""}>
                      ${escapeHtml(candidate.name)} ${signed(candidate.modifier)}
                    </option>`).join("")}
                </select>
              </label>
              <input id="checkEditRollerName" type="hidden" value="${escapeHtml(pendingCheck.rollerName)}">
              <label>${ui("技能 / 判定名稱", "Skill / Check Name")}
                <input id="checkEditSkill" value="${escapeHtml(pendingCheck.skill)}" maxlength="30">
              </label>
              <label>${ui("能力", "Ability")}
                <select id="checkEditAbility">
                  ${["", "STR", "DEX", "CON", "INT", "WIS", "CHA"].map((ability) => `
                    <option value="${ability}" ${pendingCheck.ability === ability ? "selected" : ""}>${ability || ui("不指定", "Unspecified")}</option>`).join("")}
                </select>
              </label>
              <label>${ui("加值", "Modifier")}
                <input id="checkEditModifier" type="number" min="-10" max="20" step="1" value="${pendingCheck.modifier}">
              </label>
              <label>DC
                <input id="checkEditDc" type="number" min="1" max="40" step="1" value="${pendingCheck.dc}">
              </label>
              <label>${t("diceMode")}
                <select id="checkEditMode">
                  <option value="normal" ${pendingCheck.mode === "normal" ? "selected" : ""}>${t("diceNormal")}</option>
                  <option value="advantage" ${pendingCheck.mode === "advantage" ? "selected" : ""}>${t("diceAdvantage")}</option>
                  <option value="disadvantage" ${pendingCheck.mode === "disadvantage" ? "selected" : ""}>${t("diceDisadvantage")}</option>
                </select>
              </label>
              <label class="wide">${ui("判定原因", "Reason for Check")}
                <textarea id="checkEditReason" rows="2" maxlength="180">${escapeHtml(pendingCheck.reason)}</textarea>
              </label>
            </div>` : ""}
        </div>
        <div class="pending-check-actions">
          ${pendingCheckEditing ? `
            <button type="button" class="secondary" data-cancel-check-edit>${ui("取消編輯", "Cancel Edit")}</button>
            <button type="button" data-save-check-edit>${ui("儲存修改", "Save Edits")}</button>
          ` : `
            <button type="button" class="secondary" data-edit-check>${ui("修改判定", "Edit Check")}</button>
            <button type="button" class="danger" data-cancel-check>${ui("取消判定", "Cancel Check")}</button>
            <button type="button" data-roll-check ${needsRollerChoice ? "disabled" : ""}>${ui("進行判定", "Make Check")}</button>
          `}
        </div>
      </section>`;
    el("actionInput").disabled = true;
    el("actionInput").placeholder = t("pendingCheckPlaceholder");
    el("sendButton").disabled = true;
    return;
  }

  if (state.pendingChanges) {
    el("choiceList").innerHTML = renderPendingChanges();
    el("actionInput").disabled = true;
    el("actionInput").placeholder = t("confirmChangesPlaceholder");
    el("sendButton").disabled = true;
    return;
  }

  el("actionInput").disabled = false;
  el("actionInput").placeholder = t("actionPlaceholder");
  state.choices = [];
  el("choiceList").innerHTML = "";
}

function renderQuests() {
  const activeMain = state.quests.filter((q) => q.status === "active" && q.type === "main");
  const activeSide = state.quests.filter((q) => q.status === "active" && q.type === "side");
  const completed = state.quests.filter((q) => q.status === "completed");
  const group = (title, quests, color) => `
    <section class="quest-group">
      <h3>${title}</h3>
      ${quests.map((q) => `
        <article class="quest-card ${q.status}" style="--quest-color:${color}">
          <h4>${escapeHtml(localizeText(q.title))}</h4>
          <p>${escapeHtml(localizeText(q.description))}</p>
          <div class="quest-meta"><span>${q.status === "completed" ? t("completed") : escapeHtml(localizeText(q.next))}</span><b>${q.progress}%</b></div>
          <div class="progress"><i style="width:${q.progress}%"></i></div>
        </article>`).join("") || `<p class="empty-state">${t("noQuests")}</p>`}
    </section>`;
  el("questsTab").innerHTML =
    group(t("mainQuests"), activeMain, "#c58a52") +
    group(t("sideQuests"), activeSide, "#718dbb") +
    group(t("completed"), completed, "#6d9a74");
}

function renderInventory() {
  state.currency = normalizeCurrency(state.currency);
  const ledger = Array.isArray(state.ledger) ? state.ledger : [];
  const inventoryLedger = Array.isArray(state.inventoryLedger) ? state.inventoryLedger : [];
  el("inventoryTab").innerHTML = `
    <div class="currency-strip">
      <div class="coin"><small>${t("goldCoin")}</small><strong>${state.currency.gp}</strong></div>
      <div class="coin"><small>${t("silverCoin")}</small><strong>${state.currency.sp}</strong></div>
      <div class="coin"><small>${t("copperCoin")}</small><strong>${state.currency.cp}</strong></div>
    </div>
    <div class="currency-converter">
      <label>${t("currencyConverter")}
        <span>
          <input id="currencyConvertAmount" type="number" min="0" step="1" value="1">
          <select id="currencyConvertUnit">
            <option value="gp">GP</option>
            <option value="sp">SP</option>
            <option value="cp">CP</option>
          </select>
        </span>
      </label>
      <output id="currencyConvertResult">1 GP = 10 SP = 100 CP</output>
    </div>
    <p class="currency-note">${t("currencyNote")}</p>
    <div class="inventory-heading">
      <strong>${t("sharedItemList")}</strong>
      <small>${state.inventory.length} ${t("itemKinds")}</small>
    </div>
    ${state.inventory.map((item) => `
      <div class="inventory-row ${item.asset ? "interactive-item" : ""}" data-inventory-item="${escapeHtml(item.id)}">
        <span class="item-icon">${escapeHtml(item.icon || (panelPreferences.language === "en" ? "I" : "物"))}</span>
        <span><strong>${escapeHtml(localizeText(item.name))}</strong><small>${escapeHtml(localizeText(item.notes || ""))}</small></span>
        <span class="item-qty">×${item.qty}</span>
        <span class="inventory-actions">
          ${item.asset ? `<button type="button" class="view-item" data-open-item="${escapeHtml(item.id)}">${t("view")}</button>` : ""}
          <button type="button" data-inventory-adjust="${escapeHtml(item.id)}" data-delta="-1" aria-label="${escapeHtml(localizeText(item.name))} -1">−</button>
          <button type="button" data-inventory-adjust="${escapeHtml(item.id)}" data-delta="1" aria-label="${escapeHtml(localizeText(item.name))} +1">＋</button>
          <button type="button" data-inventory-edit="${escapeHtml(item.id)}">${t("edit")}</button>
          <button type="button" class="danger" data-inventory-remove="${escapeHtml(item.id)}">${t("remove")}</button>
        </span>
      </div>`).join("")}
    <details class="inventory-editor">
      <summary>${t("addItemManual")}</summary>
      <p>${t("addItemManualNote")}</p>
      <div class="inventory-editor-grid">
        <input id="newInventoryName" type="text" maxlength="60" placeholder="${escapeHtml(t("itemName"))}">
        <input id="newInventoryQty" type="number" min="1" step="1" value="1" aria-label="${escapeHtml(t("quantity"))}">
        <input id="newInventoryIcon" type="text" maxlength="2" value="${panelPreferences.language === "en" ? "I" : "物"}" aria-label="${escapeHtml(t("iconText"))}">
      </div>
      <input id="newInventoryNotes" type="text" maxlength="100" placeholder="${escapeHtml(t("optionalNotes"))}">
      <button type="button" id="addInventoryItem">${t("addSharedItem")}</button>
    </details>
    <details class="inventory-ledger">
      <summary>
        <span>${t("inventoryLedger")}</span>
        <small>${tt("entriesCount", { count: inventoryLedger.length })}</small>
      </summary>
      <div class="inventory-ledger-list">
        ${inventoryLedger.slice().reverse().map((entry) => {
          const timestamp = new Date(entry.timestamp);
          const timeLabel = Number.isNaN(timestamp.getTime())
            ? "時間未記錄"
            : timestamp.toLocaleString("zh-TW", {
                year: "numeric", month: "2-digit", day: "2-digit",
                hour: "2-digit", minute: "2-digit"
              });
          const quantity = entry.beforeQty === null
            ? "起始清單"
            : `${entry.beforeQty} → ${entry.afterQty}`;
          return `
            <article>
              <span><strong>${escapeHtml(localizeText(entry.name))}</strong><small>${escapeHtml(localizeText(entry.reason))}・${escapeHtml(timeLabel)}</small></span>
              <b class="${entry.qtyDelta > 0 ? "income" : entry.qtyDelta < 0 ? "expense" : "neutral"}">${escapeHtml(quantity)}</b>
            </article>`;
        }).join("") || `<p class="empty-state">${t("noInventoryLedger")}</p>`}
      </div>
    </details>
    <details class="currency-ledger" open>
      <summary>
        <span>${t("transactionLedger")}</span>
        <small>${tt("entriesCount", { count: ledger.length })}</small>
      </summary>
      <div class="ledger-list">
        ${ledger.slice().reverse().map((entry) => {
          const timestamp = new Date(entry.timestamp);
          const timeLabel = Number.isNaN(timestamp.getTime())
            ? "時間未記錄"
            : timestamp.toLocaleString("zh-TW", {
                year: "numeric", month: "2-digit", day: "2-digit",
                hour: "2-digit", minute: "2-digit"
              });
          const isCanceled = entry.status === "canceled";
          const isReversed = Boolean(entry.reversedBy);
          const canReverse = entry.amountCp !== 0 && !isReversed &&
            !entry.reversalOf && entry.source !== "opening";
          return `
            <article class="ledger-entry ${isCanceled ? "canceled" : ""} ${isReversed ? "reversed" : ""}">
              <div class="ledger-entry-main">
                <span>
                  <strong>${escapeHtml(localizeText(entry.reason))}</strong>
                  <small>${escapeHtml(timeLabel)}${isCanceled ? `・${t("notCompleted")}` : isReversed ? `・${t("reversed")}` : ""}</small>
                </span>
                <b class="${entry.amountCp > 0 ? "income" : entry.amountCp < 0 ? "expense" : "neutral"}">
                  ${isCanceled && entry.proposedAmountCp
                    ? `未成交（${entry.proposedAmountCp > 0 ? "+" : "−"}${escapeHtml(formatCp(Math.abs(entry.proposedAmountCp))) }）`
                    : `${entry.amountCp > 0 ? "+" : entry.amountCp < 0 ? "−" : ""}${escapeHtml(formatCp(Math.abs(entry.amountCp)))}`
                  }
                </b>
              </div>
              <div class="ledger-balance">
                <span>${t("balance")} ${escapeHtml(formatCp(entry.balanceBeforeCp))} → ${escapeHtml(formatCp(entry.balanceAfterCp))}</span>
                ${canReverse ? `<button type="button" data-reverse-transaction="${escapeHtml(entry.id)}">${t("reverseBadTransaction")}</button>` : ""}
              </div>
            </article>`;
        }).join("") || `<p class="empty-state">${t("noTransactionLedger")}</p>`}
      </div>
    </details>
    <details class="currency-adjustment">
      <summary>${t("manualBalanceCorrection")}</summary>
      <p>${t("manualBalanceCorrectionNote")}</p>
      <div class="currency-adjustment-grid">
        <select id="currencyAdjustmentDirection" aria-label="${escapeHtml(t("manualBalanceCorrection"))}">
          <option value="add">${t("addBack")}</option>
          <option value="subtract">${t("subtract")}</option>
        </select>
        <input id="currencyAdjustmentAmount" type="number" min="1" step="1" placeholder="${escapeHtml(t("amount"))}">
        <select id="currencyAdjustmentUnit" aria-label="${escapeHtml(t("amount"))}">
          <option value="gp">GP</option>
          <option value="sp">SP</option>
          <option value="cp">CP</option>
        </select>
      </div>
      <input id="currencyAdjustmentReason" type="text" maxlength="80" placeholder="${escapeHtml(t("correctionReason"))}">
      <button type="button" id="applyCurrencyAdjustment">${t("applyCorrection")}</button>
    </details>`;
}

function updateCurrencyConverter() {
  const amountInput = el("currencyConvertAmount");
  const unitInput = el("currencyConvertUnit");
  const output = el("currencyConvertResult");
  if (!amountInput || !unitInput || !output) return;
  const amount = Math.max(0, Number(amountInput.value) || 0);
  const cp = amount * ({ gp: 100, sp: 10, cp: 1 }[unitInput.value] || 1);
  output.textContent =
    `${amount} ${unitInput.value.toUpperCase()} = ` +
    `${Number((cp / 100).toFixed(2))} GP・${Number((cp / 10).toFixed(2))} SP・${cp} CP`;
}

function renderChronicle() {
  el("chronicleTab").innerHTML = state.chronicle.map((entry) => `
    <article class="chronicle-entry">
      <strong>${escapeHtml(localizeText(entry.title))}</strong>
      <p>${escapeHtml(localizeText(entry.text))}</p>
    </article>`).join("");
}

function renderSpeaker() {
  const speaker = state.characters.find((character) => character.id === state.activeSpeaker);
  el("speakerInitial").textContent = speaker ? speaker.name.slice(0, 1) : panelPreferences.language === "en" ? "All" : "隊";
  el("speakerName").textContent = speaker ? speaker.name : t("wholeParty");
}

function ruleItem(title, description, content = title, className = "") {
  return `
    <button type="button" class="rule-item ${className}"
      data-rule-title="${escapeHtml(title)}"
      data-rule-description="${escapeHtml(description)}">
      <span>${content}</span>
      <span class="rule-item-hint" aria-hidden="true">?</span>
    </button>`;
}

function attackDescription(attack) {
  const english = panelPreferences.language === "en";
  if (attack.includes("長弓")) {
    return english
      ? "Uses Dexterity for a ranged weapon attack. Roll d20 plus the listed attack bonus; on a hit, deal 1d8+3 piercing damage. The +7 already includes the +2 from Archery fighting style."
      : "使用敏捷進行遠程武器攻擊。擲 d20 加上列出的命中加值；命中後造成 1d8+3 穿刺傷害。+7 已包含狙擊戰鬥風格的 +2。";
  }
  if (attack.includes("短劍")) {
    return english
      ? "Uses a finesse melee weapon, so Dexterity can apply. Roll d20+5 against the target's AC; on a hit, deal 1d6+3 piercing damage."
      : "使用靈巧武器進行近戰攻擊，可使用敏捷。擲 d20+5 對抗目標 AC，命中造成 1d6+3 穿刺傷害。";
  }
  if (attack.includes("冰霜射線")) return ruleHelp("spells", "冰霜射線");
  if (attack.includes("電擊之觸")) return ruleHelp("spells", "電擊之觸");
  return english
    ? "For an attack roll, roll d20 plus the attack bonus. If the total equals or exceeds the target's AC, the attack hits and you roll the listed damage."
    : "攻擊檢定擲 d20 加上命中加值；結果等於或高於目標 AC 時命中，接著擲列出的傷害骰。";
}

function skillDescription(skill) {
  return ruleHelp("skills", skill) || (
    panelPreferences.language === "en"
      ? "This is a proficient skill. The listed total bonus already includes the ability modifier and proficiency bonus."
      : "這是角色具有熟練的技能。進行相關能力檢定時，列出的總加值已包含屬性調整值與熟練加值。"
  );
}

function equipmentSlotLabel(slot) {
  return {
    armor: t("armor"),
    mainHand: t("mainHand"),
    offHand: t("offHand"),
    ranged: t("ranged"),
    focus: t("focus"),
    accessory: t("accessory")
  }[slot] || slot;
}

function equipmentDetails(item) {
  if (!item) return t("notEquipped");
  return [
    item.damage ? `${t("damage")} ${localizeText(item.damage)}` : "",
    item.range ? `${t("range")} ${localizeText(item.range)}` : "",
    Number.isFinite(item.attackBonus) ? `${t("hit")} ${signed(item.attackBonus)}` : "",
    localizeText(item.notes || "")
  ].filter(Boolean).join("・") || t("equipped");
}

function openCharacter(id) {
  const character = state.characters.find((entry) => entry.id === id);
  if (!character) return;
  activeCharacterDetailId = id;
  const abilityNames = {
    STR: "力量", DEX: "敏捷", CON: "體質",
    INT: "智力", WIS: "感知", CHA: "魅力"
  };
  el("characterDetail").innerHTML = `
    <div class="character-hero">
      ${character.profileImage ? `<img class="character-profile-image" src="${escapeHtml(character.profileImage)}" alt="${escapeHtml(character.name)}">` : ""}
      <div><p class="eyebrow">${escapeHtml(character.player)}'S CHARACTER</p><h2>${escapeHtml(character.name)}</h2><p>${escapeHtml(localizeText(character.gender || "未登記"))}・${escapeHtml(localizeText(character.ancestry))}・${escapeHtml(localizeText(character.className))}・${t("level")} ${character.level}</p></div>
      <div class="big-hp">
        <small>${t("hpDefense")}</small>
        ${ruleItem(`${t("hp")} HP`, ruleHelp("stats", "hp"), `<strong>${character.hp}/${character.maxHp}</strong>`, "hero-rule-item")}
        ${ruleItem(`${ui("護甲等級", "Armor Class")} AC`, ruleHelp("stats", "ac"), `AC ${character.ac}`, "hero-rule-item")}
      </div>
    </div>
    <div class="ability-grid">
      ${Object.entries(character.abilities).map(([key, value]) =>
        ruleItem(
          `${localizeText(abilityNames[key])} (${key})`,
          ruleHelp("abilities", key),
          `<small>${key}</small><b>${abilityMod(value)}</b><span>${value}</span>`,
          "ability"
        )
      ).join("")}
    </div>
    <div class="detail-columns">
      <section class="detail-card">
        <h3>${t("attack")}</h3>
        ${character.attacks.map((item) =>
          ruleItem(localizeText(item.split("，")[0]), attackDescription(item), escapeHtml(localizeText(item)))
        ).join("")}
      </section>
      <section class="detail-card">
        <h3>${t("spells")}</h3>
        ${ruleItem(
          t("spellSlots"),
          ruleHelp("stats", "spellSlots"),
          `${t("spellSlots")} ${character.spellSlots.current}/${character.spellSlots.max}`
        )}
        ${character.spells.map((item) =>
          ruleItem(localizeText(item), ruleHelp("spells", item) || fallbackSpellHelp())
        ).join("")}
      </section>
      <section class="detail-card">
        <h3>${t("proficientSkills")}</h3>
        ${Object.entries(character.skills).map(([key, value]) =>
          ruleItem(localizeText(key), skillDescription(key), `${escapeHtml(localizeText(key))} ${signed(value)}`)
        ).join("")}
      </section>
      <section class="detail-card">
        <h3>${t("traitsStats")}</h3>
        ${character.features.map((item) =>
          ruleItem(localizeText(item), ruleHelp("features", item) || fallbackFeatureHelp())
        ).join("")}
        ${ruleItem(t("speed"), ruleHelp("stats", "speed"), `${t("speed")} ${character.speed} ft.`)}
        ${ruleItem(t("hitDice"), ruleHelp("stats", "hitDice"), `${t("hitDice")} ${character.hitDice}`)}
      </section>
      <section class="detail-card equipment-card">
        <h3>${t("equipmentSlots")}</h3>
        <div class="equipment-slots">
          ${["armor", "mainHand", "offHand", "ranged", "focus", "accessory"].map((slot) => {
            const item = character.equipment?.[slot] || null;
            return `
              <div class="equipment-slot ${item ? "equipped" : "empty"}">
                <small>${escapeHtml(equipmentSlotLabel(slot))}</small>
                <strong>${escapeHtml(item ? localizeText(item.name) : t("empty"))}</strong>
                <span>${escapeHtml(equipmentDetails(item))}</span>
              </div>`;
          }).join("")}
        </div>
      </section>
    </div>`;
  if (!el("characterDialog").open) el("characterDialog").showModal();
}

function showRulesTooltip(target) {
  const tooltip = el("rulesTooltip");
  if (!tooltip || !target) return;
  tooltip.querySelector("strong").textContent = target.dataset.ruleTitle || t("ruleHelp");
  tooltip.querySelector("p").textContent = target.dataset.ruleDescription || "";
  tooltip.hidden = false;
  const rect = target.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  const left = Math.min(
    window.innerWidth - tooltipRect.width - 10,
    Math.max(10, rect.left + rect.width / 2 - tooltipRect.width / 2)
  );
  let top = rect.top - tooltipRect.height - 9;
  if (top < 10) top = Math.min(window.innerHeight - tooltipRect.height - 10, rect.bottom + 9);
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function hideRulesTooltip() {
  const tooltip = el("rulesTooltip");
  if (tooltip) tooltip.hidden = true;
}

function openNpc(id) {
  const npc = state.npcs[id];
  if (!npc) return;
  const image = npc.portrait
    ? `<img src="${escapeHtml(npc.portrait)}" alt="${escapeHtml(localizeText(npc.name))}">`
    : `<div class="portrait" style="width:130px;height:130px">${escapeHtml(localizeText(npc.name).slice(0, 1))}</div>`;
  el("npcDetail").innerHTML = `
    <div class="npc-hero">
      ${image}
      <div><p class="eyebrow">${t("knownNpc")}</p><h2>${escapeHtml(localizeText(npc.name))}</h2><strong>${escapeHtml(localizeText(npc.title))}</strong><p>${escapeHtml(localizeText(npc.description))}</p><span class="soft-label">${escapeHtml(localizeText(npc.disposition))}</span></div>
    </div>`;
  el("npcDialog").showModal();
}

function cycleSpeaker() {
  const order = ["party", ...state.characters.map((character) => character.id)];
  state.activeSpeaker = order[(order.indexOf(state.activeSpeaker) + 1) % order.length];
  renderCharacters();
  renderSpeaker();
  saveState();
}

function openCurrencyLedger() {
  panelPreferences.journalCollapsed = false;
  savePanelPreferences();
  applyPanelPreferences();
  document.querySelectorAll(".journal-tabs button").forEach((button) =>
    button.classList.toggle("active", button.dataset.tab === "inventory")
  );
  document.querySelectorAll(".tab-page").forEach((page) =>
    page.classList.toggle("active", page.id === "inventoryTab")
  );
  setMobilePanel("journal");
}

function recordStateAudit(category, target, summary) {
  state.stateAudit ||= [];
  state.stateAudit.push({
    id: `state-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    category,
    target,
    summary,
    timestamp: new Date().toISOString()
  });
}

function renderAdjustmentPanel() {
  const abilityKeys = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];
  const slotKeys = ["armor", "mainHand", "offHand", "ranged", "focus", "accessory"];
  el("adjustmentContent").innerHTML = `
    <section class="adjustment-section">
      <h3>${ui("角色數值", "Character Values")}</h3>
      ${state.characters.map((character) => `
        <article class="adjustment-character" data-adjust-character="${character.id}">
          <div class="adjustment-title"><strong>${escapeHtml(character.name)}</strong><small>${escapeHtml(localizeText(character.ancestry))}・${escapeHtml(localizeText(character.className))}</small></div>
          <div class="adjustment-grid">
            <label>${t("level")}<input id="adj-${character.id}-level" type="number" min="1" value="${character.level}"></label>
            <label>${ui("目前 HP", "Current HP")}<input id="adj-${character.id}-hp" type="number" min="0" value="${character.hp}"></label>
            <label>${ui("HP 上限", "Max HP")}<input id="adj-${character.id}-maxHp" type="number" min="1" value="${character.maxHp}"></label>
            <label>AC<input id="adj-${character.id}-ac" type="number" min="0" value="${character.ac}"></label>
            <label>${t("spellSlots")}<input id="adj-${character.id}-slots" type="number" min="0" value="${character.spellSlots.current}"></label>
            <label>${ui("法術位上限", "Max Spell Slots")}<input id="adj-${character.id}-maxSlots" type="number" min="0" value="${character.spellSlots.max}"></label>
            <label>${t("speed")}<input id="adj-${character.id}-speed" type="number" min="0" value="${character.speed}"></label>
            <label>${t("initiative")}<input id="adj-${character.id}-initiative" type="number" value="${character.initiative}"></label>
            <label>${ui("熟練加值", "Proficiency Bonus")}<input id="adj-${character.id}-proficiency" type="number" value="${character.proficiency}"></label>
            ${abilityKeys.map((key) => `<label>${key}<input id="adj-${character.id}-${key}" type="number" value="${character.abilities[key]}"></label>`).join("")}
          </div>
          <label class="adjustment-wide">${ui("狀態（以逗號分隔）", "Conditions (comma-separated)")}
            <input id="adj-${character.id}-conditions" value="${escapeHtml((character.conditions || []).join("、"))}">
          </label>
          <div class="adjustment-equipment">
            ${slotKeys.map((slot) => {
              const item = character.equipment?.[slot];
              return `<span>
                <small>${escapeHtml(equipmentSlotLabel(slot))}</small>
                <b>${escapeHtml(item ? localizeText(item.name) : t("empty"))}</b>
                <i>
                  <button type="button" data-adjust-equipment="${character.id}" data-slot="${slot}">${item ? t("edit") : ui("設定", "Set")}</button>
                  ${item ? `<button type="button" data-adjust-unequip="${character.id}" data-slot="${slot}">${ui("卸下", "Unequip")}</button>` : ""}
                </i>
              </span>`;
            }).join("")}
          </div>
          <button type="button" class="primary-button" data-save-character-adjustment="${character.id}">${ui("套用", "Apply")} ${escapeHtml(character.name)} ${ui("數值", "Values")}</button>
        </article>`).join("")}
    </section>
    <section class="adjustment-section">
      <h3>${ui("任務狀態", "Quest Status")}</h3>
      ${state.quests.map((quest) => `
        <article class="adjustment-quest">
          <input id="adj-quest-${quest.id}-title" value="${escapeHtml(quest.title)}" aria-label="${ui("任務名稱", "Quest name")}">
          <input id="adj-quest-${quest.id}-description" value="${escapeHtml(quest.description || "")}" aria-label="${ui("任務說明", "Quest description")}">
          <div>
            <select id="adj-quest-${quest.id}-status">
              <option value="active" ${quest.status === "active" ? "selected" : ""}>${ui("進行中", "In Progress")}</option>
              <option value="completed" ${quest.status === "completed" ? "selected" : ""}>${t("completed")}</option>
            </select>
            <input id="adj-quest-${quest.id}-progress" type="number" min="0" max="100" value="${quest.progress}" aria-label="${ui("任務進度", "Quest progress")}">
            <button type="button" data-save-quest-adjustment="${quest.id}">${ui("套用", "Apply")}</button>
          </div>
          <input id="adj-quest-${quest.id}-next" value="${escapeHtml(quest.next || "")}" placeholder="${ui("下一步", "Next step")}">
        </article>`).join("")}
    </section>
    <section class="adjustment-section">
      <h3>${t("partyResources")}</h3>
      <div class="adjustment-currency">
        <label>GP<input id="adj-currency-gp" type="number" min="0" value="${state.currency.gp}"></label>
        <label>SP<input id="adj-currency-sp" type="number" min="0" value="${state.currency.sp}"></label>
        <label>CP<input id="adj-currency-cp" type="number" min="0" value="${state.currency.cp}"></label>
        <button type="button" id="saveCurrencyAdjustment">${ui("設定錢包餘額", "Set Wallet Balance")}</button>
      </div>
      <button type="button" class="secondary-button adjustment-inventory-link" id="openInventoryAdjustments">${ui("前往共用物品增減／編輯", "Open Shared Item Adjustments")}</button>
    </section>
    <section class="adjustment-section">
      <h3>${ui("最近手動調整", "Recent Manual Adjustments")}</h3>
      <div class="state-audit-list">
        ${(state.stateAudit || []).slice(-12).reverse().map((entry) => {
          const timestamp = new Date(entry.timestamp);
          return `<p><strong>${escapeHtml(localizeText(entry.target))}</strong><span>${escapeHtml(entry.summary)}</span><small>${escapeHtml(timestamp.toLocaleString(panelPreferences.language === "en" ? "en-US" : "zh-TW"))}</small></p>`;
        }).join("") || `<p class="empty-state">${ui("尚無手動調整。", "No manual adjustments yet.")}</p>`}
      </div>
    </section>`;
}

function openAdjustmentPanel() {
  renderAdjustmentPanel();
  el("adjustmentDialog").showModal();
}

function numericInput(id, fallback = 0) {
  const value = Number(el(id)?.value);
  return Number.isFinite(value) ? value : fallback;
}

function applyManualCharacterValues(characterId) {
  const character = state.characters.find((entry) => entry.id === characterId);
  if (!character) return;
  const before = {
    level: character.level, hp: character.hp, maxHp: character.maxHp, ac: character.ac,
    slots: character.spellSlots.current, maxSlots: character.spellSlots.max
  };
  character.level = Math.max(1, Math.floor(numericInput(`adj-${characterId}-level`, character.level)));
  character.maxHp = Math.max(1, Math.floor(numericInput(`adj-${characterId}-maxHp`, character.maxHp)));
  character.hp = Math.max(0, Math.min(character.maxHp, Math.floor(numericInput(`adj-${characterId}-hp`, character.hp))));
  character.ac = Math.max(0, Math.floor(numericInput(`adj-${characterId}-ac`, character.ac)));
  character.spellSlots.max = Math.max(0, Math.floor(numericInput(`adj-${characterId}-maxSlots`, character.spellSlots.max)));
  character.spellSlots.current = Math.max(0, Math.min(
    character.spellSlots.max,
    Math.floor(numericInput(`adj-${characterId}-slots`, character.spellSlots.current))
  ));
  character.speed = Math.max(0, Math.floor(numericInput(`adj-${characterId}-speed`, character.speed)));
  character.initiative = Math.floor(numericInput(`adj-${characterId}-initiative`, character.initiative));
  character.proficiency = Math.floor(numericInput(`adj-${characterId}-proficiency`, character.proficiency));
  for (const key of ["STR", "DEX", "CON", "INT", "WIS", "CHA"]) {
    character.abilities[key] = Math.max(1, Math.floor(numericInput(`adj-${characterId}-${key}`, character.abilities[key])));
  }
  character.conditions = String(el(`adj-${characterId}-conditions`)?.value || "")
    .split(/[、,，]/).map((value) => value.trim()).filter(Boolean);
  recordStateAudit(
    "character",
    character.name,
    `HP ${before.hp}/${before.maxHp} → ${character.hp}/${character.maxHp}; ${t("spellSlots")} ${before.slots}/${before.maxSlots} → ${character.spellSlots.current}/${character.spellSlots.max}; AC ${before.ac} → ${character.ac}`
  );
  render();
  renderAdjustmentPanel();
  showToast(ui(`${character.name} 的數值已更新`, `${character.name}'s values have been updated`));
}

function applyManualQuestValues(questId) {
  const quest = state.quests.find((entry) => entry.id === questId);
  if (!quest) return;
  const before = `${quest.status} ${quest.progress}%`;
  quest.title = String(el(`adj-quest-${questId}-title`)?.value || quest.title).trim() || quest.title;
  quest.description = String(el(`adj-quest-${questId}-description`)?.value || "");
  quest.status = el(`adj-quest-${questId}-status`)?.value === "completed" ? "completed" : "active";
  quest.progress = Math.max(0, Math.min(100, Math.floor(numericInput(`adj-quest-${questId}-progress`, quest.progress))));
  quest.next = String(el(`adj-quest-${questId}-next`)?.value || "");
  recordStateAudit("quest", quest.title, `${before} → ${quest.status} ${quest.progress}%`);
  render();
  renderAdjustmentPanel();
  showToast(ui("任務狀態已更新", "Quest status has been updated"));
}

function setManualCurrencyBalance() {
  const desired = {
    gp: Math.max(0, Math.floor(numericInput("adj-currency-gp", state.currency.gp))),
    sp: Math.max(0, Math.floor(numericInput("adj-currency-sp", state.currency.sp))),
    cp: Math.max(0, Math.floor(numericInput("adj-currency-cp", state.currency.cp)))
  };
  const beforeCp = currencyToCp(state.currency);
  const desiredCp = currencyToCp(desired);
  recordCurrencyTransaction(desiredCp - beforeCp, ui("手動設定錢包餘額", "Manually set wallet balance"), {
    source: "manual-correction",
    type: "other"
  });
  recordStateAudit("currency", t("wholeParty"), `${formatCp(beforeCp)} → ${formatCp(desiredCp)}`);
  render();
  renderAdjustmentPanel();
  showToast(ui("錢包餘額已更新", "Wallet balance has been updated"));
}

function unequipFromAdjustment(characterId, slot) {
  const character = state.characters.find((entry) => entry.id === characterId);
  const item = character?.equipment?.[slot];
  if (!character || !item) return;
  applyInventoryPatch(state, {
    id: item.id || `unequipped-${Date.now()}`,
    name: item.name,
    qtyDelta: 1,
    notes: ui(`${character.name} 手動卸下的${equipmentSlotLabel(slot)}`, `${character.name} manually unequipped ${equipmentSlotLabel(slot)}`),
    icon: ui("裝", "Eq")
  }, { source: "manual", reason: ui("從角色裝備欄手動卸下", "Manually unequipped from character slot") });
  character.equipment[slot] = null;
  if (slot === "armor") character.ac = calculateArmorAc(character, null);
  recordStateAudit("equipment", character.name, `${ui("卸下", "Unequipped")} ${localizeText(item.name)}`);
  render();
  renderAdjustmentPanel();
  showToast(ui(`${character.name} 已卸下 ${item.name}`, `${character.name} unequipped ${localizeText(item.name)}`));
}

function editEquipmentFromAdjustment(characterId, slot) {
  const character = state.characters.find((entry) => entry.id === characterId);
  if (!character || !["armor", "mainHand", "offHand", "ranged", "focus", "accessory"].includes(slot)) return;
  const current = character.equipment?.[slot] || null;
  const name = prompt(ui(`${equipmentSlotLabel(slot)}名稱`, `${equipmentSlotLabel(slot)} name`), current?.name || "");
  if (name === null || !name.trim()) return;
  const notes = prompt(ui("裝備說明", "Equipment notes"), current?.notes || "") ?? current?.notes ?? "";
  const next = {
    ...(current || {}),
    id: current?.id || `manual-equipment-${Date.now()}`,
    name: name.trim(),
    slot,
    notes
  };
  if (slot === "armor") {
    const acBase = prompt(ui("護甲基礎 AC", "Base armor AC"), String(current?.acBase ?? 10));
    if (acBase === null) return;
    const dexCap = prompt(ui("敏捷加值上限（留空代表無上限）", "Dex modifier cap (blank for no cap)"), current?.dexCap == null ? "" : String(current.dexCap));
    if (dexCap === null) return;
    next.acBase = Math.max(0, Number(acBase) || 0);
    next.dexCap = dexCap.trim() === "" ? null : Math.max(0, Number(dexCap) || 0);
    next.acBonus = Number(current?.acBonus) || 0;
  } else {
    const attackBonus = prompt(ui("命中加值（沒有可留空）", "Attack bonus (blank if none)"), current?.attackBonus == null ? "" : String(current.attackBonus));
    if (attackBonus === null) return;
    next.attackBonus = attackBonus.trim() === "" ? null : Number(attackBonus) || 0;
    next.damage = prompt(ui("傷害（沒有可留空）", "Damage (blank if none)"), current?.damage || "") ?? current?.damage ?? "";
    next.range = prompt(ui("射程／觸及（沒有可留空）", "Range / reach (blank if none)"), current?.range || "") ?? current?.range ?? "";
  }
  character.equipment ||= {};
  character.equipment[slot] = next;
  if (slot === "armor") character.ac = calculateArmorAc(character, next);
  recordStateAudit("equipment", character.name, `${current ? t("edit") : ui("設定", "Set")} ${equipmentSlotLabel(slot)}: ${next.name}`);
  render();
  renderAdjustmentPanel();
  showToast(ui(`${character.name} 的${equipmentSlotLabel(slot)}已更新`, `${character.name}'s ${equipmentSlotLabel(slot)} has been updated`));
}

async function submitAction(action, options = {}) {
  const text = action.trim();
  if (!text) return;
  if (state.pendingChanges) {
    showToast(ui("請先確認或取消目前的數值變動", "Please confirm or cancel the current value changes first"));
    return;
  }
  if (!options.hidePlayerMessage) {
    state.history.push({ type: "player", text, speaker: state.activeSpeaker, rolls: [] });
  }
  state.choices = [];
  renderStory();
  scrollStory();
  setLoading(true);

  if (state.provider === "local") {
    applyTurn(localTurn(text), text);
    state.mode = "local";
    setLoading(false);
    render();
    scrollStory();
    return;
  }

  try {
    let result;
    if (state.provider === "gemini" && sessionGeminiApiKey) {
      result = await callGeminiFromBrowser(text);
    } else if (state.provider === "openai" && sessionOpenAiApiKey) {
      result = await callOpenAiFromBrowser(text);
    } else {
      const response = await fetchApi("/api/adventure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: text,
          state: { ...state, uiLanguage: panelPreferences.language },
          provider: state.provider,
          model: state.model
        })
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || `HTTP ${response.status}`);
      }
      result = await response.json();
    }
    applyTurn(result, text);
    state.mode = result.mode || state.mode;
  } catch (error) {
    const result = localTurn(text);
    applyTurn(result, text);
    state.mode = "local";
    showConnectionError(ui(
      `${state.provider === "gemini" ? "Gemini" : "AI"} 呼叫失敗，已改用本機模式：${error.message}`,
      `${state.provider === "gemini" ? "Gemini" : "AI"} call failed; switched to local mode: ${error.message}`
    ));
    console.warn(error);
  } finally {
    setLoading(false);
    render();
    scrollStory();
  }
}

function ensureCharacterResourceUpdates(turn, updates, shieldDecisionPending) {
  if (turn.pendingCheck || shieldDecisionPending) return;
  updates.characters = Array.isArray(updates.characters) ? updates.characters : [];
  const narration = String(turn.narration || "");
  const spellRules = [
    { id: "vadania", names: ["Vadania", "瓦達尼亞"], spells: ["獵人印記", "治療傷勢"] },
    { id: "serene", names: ["Serene", "瑟琳"], spells: ["護盾術", "魔法飛彈", "催眠術"] }
  ];
  for (const rule of spellRules) {
    const namePattern = rule.names.join("|");
    const spellPattern = rule.spells.join("|");
    const completedCast = new RegExp(
      `(?:${namePattern})[^。！？\\n]{0,50}(?:施放|施展|使用)[^。！？\\n]{0,25}(?:${spellPattern})|` +
      `(?:${spellPattern})[^。！？\\n]{0,25}(?:由|被)?(?:${namePattern})[^。！？\\n]{0,20}(?:施放|施展)`,
      "i"
    ).test(narration);
    const existing = updates.characters.find((patch) => patch.id === rule.id);
    if (completedCast && !(finiteNumber(existing?.spellSlotDelta, 0) < 0)) {
      if (existing) existing.spellSlotDelta = -1;
      else {
        const character = state.characters.find((entry) => entry.id === rule.id);
        updates.characters.push({
          id: rule.id,
          hpDelta: 0,
          spellSlotDelta: -1,
          conditions: character?.conditions || []
        });
      }
    }
  }
  for (const character of state.characters) {
    const names = [character.name, character.zhName].filter(Boolean).join("|");
    const damageMatch = narration.match(
      new RegExp(`(?:${names})[^。！？\\n]{0,35}(?:受到|承受|遭受|損失)[^0-9。！？\\n]{0,10}(\\d+)\\s*點?`, "i")
    );
    const damage = damageMatch ? Number(damageMatch[1]) : 0;
    const existing = updates.characters.find((patch) => patch.id === character.id);
    if (damage > 0 && !(finiteNumber(existing?.hpDelta, 0) < 0)) {
      if (existing) existing.hpDelta = -damage;
      else {
        updates.characters.push({
          id: character.id,
          hpDelta: -damage,
          spellSlotDelta: 0,
          conditions: character.conditions || []
        });
      }
    }
  }
}

function applyTurn(turn, playerAction = "") {
  if (turn.scene) {
    state.scene = { ...state.scene, ...turn.scene };
    state.scene.background = resolveSceneBackground(state.scene);
  }
  if (turn.speaker?.name && !Object.values(state.npcs).some((npc) => npc.name === turn.speaker.name)) {
    const id = `npc-${Date.now()}`;
    state.npcs[id] = {
      name: turn.speaker.name,
      title: turn.speaker.title || ui("旅人", "Traveler"),
      portrait: turn.speaker.portrait || "",
      disposition: turn.speaker.disposition || ui("尚待觀察", "Still being observed"),
      description: turn.speaker.description || ui("在旅途中遇見的新人物。", "A new person met along the road.")
    };
  }
  const resolvedRolls = Array.isArray(turn.rolls)
    ? turn.rolls.map(normalizeResolvedRoll).filter(Boolean)
    : [];
  const offers = Array.isArray(turn.shopOffers)
    ? turn.shopOffers.map(normalizeShopOffer).filter(Boolean)
    : [];
  const previousOffers = Array.isArray(state.shopOffers) ? state.shopOffers : [];
  const availableOffers = offers.length ? offers : previousOffers;
  const shopText = shopOffersNarrative(offers);
  const narration = [
    sanitizeShopNarration(turn.narration || ui("世界靜靜等待你們的下一步。", "The world waits quietly for your next step."), offers),
    shopText
  ].filter(Boolean).join("\n\n");
  state.history.push({
    type: "narrator",
    speaker: turn.speaker?.name || ui("地下城主", "Dungeon Master"),
    title: turn.speaker?.title || ui("敘事", "Narration"),
    portrait: turn.speaker?.portrait || "",
    text: narration,
    rolls: resolvedRolls
  });
  state.pendingCheck = normalizePendingCheck(turn.pendingCheck);
  state.shopOffers = availableOffers;
  state.choices = [];
  if (!state.pendingCheck) {
    const updates = { ...(turn.updates || {}) };
    const legacyChoices = normalizeChoices(turn.choices);
    const shieldDecisionPending =
      (/護盾術/.test(narration) && /(是否|要不要|是否願意|使用反應|施放嗎|等待.*決定)/.test(narration)) ||
      (legacyChoices.some((choice) => /施放.*護盾術/.test(choice)) &&
        legacyChoices.some((choice) => /(不施放|不用)/.test(choice)));
    ensureCharacterResourceUpdates(turn, updates, shieldDecisionPending);
    if (shieldDecisionPending && Array.isArray(updates.characters)) {
      updates.characters = updates.characters.map((patch) =>
        patch.id === "serene"
          ? { ...patch, hpDelta: 0, spellSlotDelta: 0 }
          : patch
      );
    }
    const rawTransactions = Array.isArray(updates.transactions) ? updates.transactions : [];
    const unconfirmedCommercial = rawTransactions.some((transaction) =>
      transaction?.confirmed !== true && isCommercialTransaction(transaction)
    );
    const transactions = rawTransactions.filter((transaction) => transaction?.confirmed === true);
    const legacyCurrency = updates.currency || {};
    const legacyAmountCp =
      (finiteNumber(legacyCurrency.gp, 0) || 0) * 100 +
      (finiteNumber(legacyCurrency.sp, 0) || 0) * 10 +
      (finiteNumber(legacyCurrency.cp, 0) || 0);
    if (legacyAmountCp) {
      const context = `${playerAction}\n${turn.narration || ""}`;
      const type = /(出售|賣給|賣出|收購)/.test(context)
        ? "sale"
        : legacyAmountCp < 0
          ? "purchase"
          : /(報酬|獎勵|領取|獲得|收到)/.test(context) ? "reward" : "other";
      transactions.push({
        amountCp: legacyAmountCp,
        reason: "AI 回覆中的舊格式貨幣變動",
        type,
        confirmed: true
      });
      updates.currency = { gp: 0, sp: 0, cp: 0 };
    }
    updates.transactions = transactions;
    if (unconfirmedCommercial && !transactions.some(isCommercialTransaction)) {
      updates.inventory = [];
      updates.equipment = [];
    }
    const actionText = String(playerAction || "");
    const resultText = String(turn.narration || "");
    const equipsExistingPurchase =
      /(裝備|換上|穿上|戴上|持用|放到.{0,8}欄位)/.test(actionText) &&
      /(剛買|剛購買|已買|已購買|買過|物品欄|背包)/.test(actionText);
    const purchaseIntent = (
      /(購買|買下|買給|要買|我買|支付.*買|成交)/.test(actionText) ||
      /(購買了|買下了|交易成交|支付了|付出.*(?:金幣|銀幣|銅幣|gp|sp|cp))/i.test(resultText)
    ) &&
      !equipsExistingPurchase &&
      !/(不買|先不買|不要買|取消購買)/.test(actionText);
    const saleIntent = (
      /(出售|賣給|賣掉|賣出|成交出售)/.test(actionText) ||
      /(出售了|賣給了|店家收下|收購成交)/.test(resultText)
    ) &&
      !/(不賣|先不賣|不要賣|取消出售)/.test(actionText);
    const hasInvalidPurchaseCharge = rawTransactions.some((transaction) =>
      transactionType(transaction) === "purchase" && Number(transaction.amountCp) >= 0
    );
    const hasInvalidSaleIncome = rawTransactions.some((transaction) =>
      transactionType(transaction) === "sale" && Number(transaction.amountCp) <= 0
    );
    const hasValidPurchaseCharge = transactions.some((transaction) =>
      transactionType(transaction) === "purchase" && Number(transaction.amountCp) < 0
    );
    const hasValidSaleIncome = transactions.some((transaction) =>
      transactionType(transaction) === "sale" && Number(transaction.amountCp) > 0
    );
    if (hasValidPurchaseCharge && !hasInvalidPurchaseCharge) {
      const purchaseContext = [
        playerAction,
        ...transactions
          .filter((transaction) => transactionType(transaction) === "purchase")
          .map((transaction) => transaction.reason || "")
      ].join("\n");
      ensurePurchasedEquipmentUpdate(purchaseContext, updates, availableOffers);
    }
    const commercialValidationFailed = (
      hasInvalidPurchaseCharge ||
      hasInvalidSaleIncome ||
      (purchaseIntent && !hasValidPurchaseCharge) ||
      (saleIntent && !hasValidSaleIncome)
    );
    if (commercialValidationFailed) {
      updates.inventory = [];
      updates.equipment = [];
      updates.transactions = updates.transactions.filter((transaction) =>
        !["purchase", "sale"].includes(transactionType(transaction))
      );
      state.history[state.history.length - 1].text +=
        "\n\n【交易未成立】系統沒有收到有效且大於 0 cp 的價格，因此未移動金錢、物品或裝備。請向商人確認正確價格後再交易。";
    }
    if (!commercialValidationFailed) {
      ensureNarratedEquipmentUpdate(playerAction, turn.narration || "", updates, availableOffers);
    }
    const completesLionshield = (updates.quests || []).some(
      (quest) => quest?.id === "lionshield" && quest.status === "completed"
    );
    const returnedCrates = state.inventory.find((item) => item.id === "lionshield-crates" && item.qty > 0);
    const alreadyReturnsCrates = (updates.inventory || []).some(
      (item) => item?.id === "lionshield-crates" && Number(item.qtyDelta) < 0
    );
    if (completesLionshield && returnedCrates && !alreadyReturnsCrates) {
      updates.inventory = [
        ...(updates.inventory || []),
        {
          id: returnedCrates.id,
          name: returnedCrates.name,
          qtyDelta: -returnedCrates.qty,
          notes: returnedCrates.notes || "",
          icon: returnedCrates.icon || ""
        }
      ];
    }
    const proposedUpdates = normalizeProposedUpdates(updates);
    state.pendingChanges = hasProposedUpdates(proposedUpdates)
      ? {
          id: ledgerEntryId("change"),
          playerAction,
          updates: proposedUpdates,
          createdAt: new Date().toISOString()
        }
      : null;
  }
}

function applyUpdates(updates) {
  const chapterChanged = Boolean(updates.chapter);
  if (updates.chapter) state.chapter = { ...state.chapter, ...updates.chapter };
  for (const patch of updates.characters || []) {
    const target = state.characters.find((character) => character.id === patch.id);
    if (!target) continue;
    const hpDelta = finiteNumber(patch.hpDelta);
    const spellSlotDelta = finiteNumber(patch.spellSlotDelta);
    if (hpDelta !== null) target.hp = Math.max(0, Math.min(target.maxHp, target.hp + hpDelta));
    if (spellSlotDelta !== null) {
      target.spellSlots.current = Math.max(0, Math.min(target.spellSlots.max, target.spellSlots.current + spellSlotDelta));
    }
    if (Array.isArray(patch.conditions)) target.conditions = patch.conditions;
  }
  for (const patch of updates.quests || []) {
    let target = state.quests.find((quest) => quest.id === patch.id);
    if (!target && patch.id && patch.title) {
      target = {
        id: patch.id,
        type: patch.type === "main" ? "main" : "side",
        status: "active",
        title: patch.title,
        description: patch.description || "",
        next: patch.next || "",
        progress: 0
      };
      state.quests.push(target);
    }
    if (!target) continue;
    if (["active", "completed"].includes(patch.status)) target.status = patch.status;
    const progress = finiteNumber(patch.progress);
    if (progress !== null) target.progress = Math.max(0, Math.min(100, progress));
    if (typeof patch.next === "string") target.next = patch.next;
    if (patch.title) target.title = patch.title;
    if (patch.description) target.description = patch.description;
  }
  for (const patch of updates.inventory || []) {
    applyInventoryPatch(state, patch, {
      source: "ai",
      reason: patch.reason || "冒險劇情自動更新"
    });
  }
  const lionshieldCompleted = state.quests.some(
    (quest) => quest.id === "lionshield" && quest.status === "completed"
  );
  const returnedCrates = state.inventory.find((item) => item.id === "lionshield-crates");
  if (lionshieldCompleted && returnedCrates?.qty) {
    applyInventoryPatch(state, {
      id: returnedCrates.id,
      name: returnedCrates.name,
      qtyDelta: -returnedCrates.qty,
      notes: returnedCrates.notes,
      icon: returnedCrates.icon
    }, {
      source: "quest-sync",
      reason: "任務同步：獅盾商行木箱已經歸還"
    });
  }
  for (const patch of updates.equipment || []) {
    const character = state.characters.find((entry) => entry.id === patch.characterId);
    if (!character || !["armor", "mainHand", "offHand", "ranged", "focus", "accessory"].includes(patch.slot)) continue;
    character.equipment ||= {};
    character.equipment[patch.slot] = patch.item ? { ...patch.item, slot: patch.slot } : null;
    if (patch.slot === "armor") character.ac = calculateArmorAc(character, character.equipment.armor);
  }
  const transactions = Array.isArray(updates.transactions) ? updates.transactions : [];
  if (transactions.length) {
    for (const transaction of transactions) {
      const amountCp = finiteNumber(transaction.amountCp);
      if (amountCp === null) continue;
      recordCurrencyTransaction(amountCp, transaction.reason || "冒險交易", {
        source: "ai",
        type: transactionType(transaction)
      });
    }
  } else {
    const currency = updates.currency || {};
    const legacyAmountCp =
      (finiteNumber(currency.gp, 0) || 0) * 100 +
      (finiteNumber(currency.sp, 0) || 0) * 10 +
      (finiteNumber(currency.cp, 0) || 0);
    if (legacyAmountCp) {
      recordCurrencyTransaction(legacyAmountCp, "冒險中的貨幣變動", {
        source: "legacy-ai",
        type: legacyAmountCp > 0 ? "reward" : "other"
      });
    }
  }
  for (const entry of updates.chronicle || []) {
    if (entry?.title && entry?.text) state.chronicle.unshift(entry);
  }
  if (chapterChanged) saveChapterCheckpoint(state);
}

function confirmPendingChanges() {
  const pending = state.pendingChanges;
  if (!pending?.updates) return;
  state.pendingChanges = null;
  applyUpdates(pending.updates);
  state.history.push({
    type: "narrator",
    speaker: ui("狀態紀錄", "State Record"),
    title: ui("玩家已確認", "Player Confirmed"),
    portrait: "",
    text: ui(
      "你已確認上述變動，角色、任務、物品與隊伍資源現已同步更新。",
      "You confirmed the pending changes. Characters, quests, items, and party resources are now synchronized."
    ),
    rolls: []
  });
  render();
  scrollStory();
  showToast(ui("變動已確認並寫入存檔", "Changes confirmed and written to the save"));
}

function cancelPendingChanges() {
  if (!state.pendingChanges) return;
  state.pendingChanges = null;
  state.history.push({
    type: "narrator",
    speaker: ui("狀態紀錄", "State Record"),
    title: ui("變動未套用", "Changes Not Applied"),
    portrait: "",
    text: ui(
      "你取消了這次變動；HP、法術位、金錢、物品、裝備與任務均保持原狀。",
      "You cancelled these changes. HP, spell slots, money, items, equipment, and quests remain unchanged."
    ),
    rolls: []
  });
  render();
  scrollStory();
  showToast(ui("已取消變動，所有數值保持原狀", "Changes cancelled; all values remain unchanged"));
}

function reverseLedgerTransaction(entryId) {
  const original = state.ledger.find((entry) => entry.id === entryId);
  if (!original || !original.amountCp || original.reversedBy || original.reversalOf) return;
  if (!confirm(ui(
    `確定要撤銷「${original.reason}」這筆 ${formatCp(Math.abs(original.amountCp))} 的交易嗎？`,
    `Reverse this ${formatCp(Math.abs(original.amountCp))} transaction: "${original.reason}"?`
  ))) return;
  const reversal = recordCurrencyTransaction(
    -original.amountCp,
    `${ui("撤銷", "Reversal")}: ${original.reason}`,
    { source: "correction", type: "other", reversalOf: original.id }
  );
  original.reversedBy = reversal.id;
  render();
  showToast(ui("已新增反向修正紀錄，原始交易仍保留", "A reverse correction was added; the original transaction remains recorded"));
}

function applyManualCurrencyAdjustment() {
  const amount = Math.max(0, Math.floor(Number(el("currencyAdjustmentAmount")?.value) || 0));
  const unit = el("currencyAdjustmentUnit")?.value || "gp";
  const direction = el("currencyAdjustmentDirection")?.value || "add";
  const reason = el("currencyAdjustmentReason")?.value.trim();
  if (!amount) return showToast(ui("請輸入要校正的金額", "Enter an amount to correct"));
  if (!reason) return showToast(ui("請填寫校正原因，方便日後核對", "Enter a correction reason for later review"));
  const multiplier = { gp: 100, sp: 10, cp: 1 }[unit] || 1;
  const amountCp = amount * multiplier * (direction === "subtract" ? -1 : 1);
  recordCurrencyTransaction(amountCp, `${ui("手動校正", "Manual correction")}: ${reason}`, {
    source: "manual-correction",
    type: "other"
  });
  render();
  showToast(ui(
    `已記錄校正：${amountCp > 0 ? "+" : "−"}${formatCp(Math.abs(amountCp))}`,
    `Correction recorded: ${amountCp > 0 ? "+" : "-"}${formatCp(Math.abs(amountCp))}`
  ));
}

function adjustInventoryItem(itemId, delta) {
  const item = state.inventory.find((entry) => entry.id === itemId);
  if (!item) return;
  applyInventoryPatch(state, {
    id: item.id,
    name: item.name,
    qtyDelta: Math.trunc(Number(delta) || 0),
    notes: item.notes,
    icon: item.icon
  }, {
    source: "manual",
    reason: ui("手動調整數量", "Manual quantity adjustment")
  });
  render();
  showToast(ui(`${item.name} 數量已更新`, `${localizeText(item.name)} quantity updated`));
}

function removeInventoryItem(itemId) {
  const item = state.inventory.find((entry) => entry.id === itemId);
  if (!item || !confirm(ui(
    `確定要從共用物品移除「${item.name}」全部 ${item.qty} 個嗎？`,
    `Remove all ${item.qty} of "${localizeText(item.name)}" from shared items?`
  ))) return;
  applyInventoryPatch(state, {
    id: item.id,
    name: item.name,
    qtyDelta: -item.qty,
    notes: item.notes,
    icon: item.icon
  }, {
    source: "manual",
    reason: ui("手動移除物品", "Manually removed item")
  });
  render();
  showToast(ui(`已移除 ${item.name}`, `Removed ${localizeText(item.name)}`));
}

function editInventoryItem(itemId) {
  const item = state.inventory.find((entry) => entry.id === itemId);
  if (!item) return;
  const nextName = prompt(t("itemName"), item.name);
  if (nextName === null || !nextName.trim()) return;
  const nextQtyRaw = prompt(ui("物品數量（輸入 0 會移除）", "Item quantity (enter 0 to remove)"), String(item.qty));
  if (nextQtyRaw === null) return;
  const nextQty = Math.max(0, Math.floor(Number(nextQtyRaw)));
  if (!Number.isFinite(nextQty)) return showToast(ui("物品數量格式不正確", "Invalid item quantity"));
  const nextNotes = prompt(ui("物品備註", "Item notes"), item.notes || "");
  if (nextNotes === null) return;
  const nextIcon = prompt(ui("圖示文字（最多兩個字）", "Icon text (up to 2 characters)"), item.icon || ui("物", "I"));
  if (nextIcon === null) return;
  applyInventoryPatch(state, {
    id: item.id,
    name: nextName.trim(),
    qtyDelta: nextQty - item.qty,
    notes: nextNotes,
    icon: nextIcon.trim() || "物"
  }, {
    source: "manual",
    reason: ui("手動編輯物品資料", "Manually edited item data"),
    forceLog: true
  });
  render();
  showToast(ui("物品資料已更新", "Item data updated"));
}

function addManualInventoryItem() {
  const name = el("newInventoryName")?.value.trim();
  const qty = Math.max(1, Math.floor(Number(el("newInventoryQty")?.value) || 1));
  const notes = el("newInventoryNotes")?.value.trim() || "";
  const icon = el("newInventoryIcon")?.value.trim().slice(0, 2) || ui("物", "I");
  if (!name) return showToast(ui("請輸入物品名稱", "Enter an item name"));
  const existing = state.inventory.find((item) => item.name === name);
  applyInventoryPatch(state, {
    id: existing?.id || `manual-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    qtyDelta: qty,
    notes,
    icon
  }, {
    source: "manual",
    reason: existing ? ui("手動補充既有物品", "Manually restocked existing item") : ui("手動新增物品", "Manually added item")
  });
  render();
  showToast(ui(`已新增 ${name} ×${qty}`, `Added ${name} x${qty}`));
}

function localTurn(action) {
  const lower = action.toLowerCase();
  if (lower.includes("獅盾") || lower.includes("木箱") || lower.includes("琳妮")) {
    return {
      mode: "local",
      scene: { id: "lionshield", title: "獅盾商行", subtitle: "凡戴林鎮・商業街", mood: "warm", background: "assets/scenes/lionshield-coster.jpg" },
      speaker: { name: "琳妮・灰風", title: "獅盾商行負責人", disposition: "審慎而感激", description: "精明強幹的商人，對能找回貨物的冒險者抱持善意。", portrait: "" },
      narration: "你們推著沉重木箱穿過泥土街道。門楣上的藍獅徽記在陽光下已經褪色。\n\n商行內，一名綁著灰褐長髮的女子先是警戒地握住櫃檯下方的武器；看清箱上的烙印後，她猛然站直。\n\n「這是我們失竊的貨。你們從哪裡找回來的？」她逐一核對封條，神情漸漸由懷疑轉為驚喜。「五十枚金幣，一枚不少。從今天起，獅盾商行的大門向你們敞開。」",
      choices: ["詢問是否能購買更好的護甲與箭矢。", "向琳妮打聽紅標流氓的弱點。", "收下報酬後與希爾達前往鎮長大廳。"],
      rolls: [],
      updates: {
        characters: [],
        quests: [{ id: "lionshield", status: "completed", progress: 100, next: "" }],
        inventory: [{ id: "lionshield-crates", name: "獅盾商行失竊木箱", qtyDelta: -1 }],
        currency: { gp: 50, sp: 0, cp: 0 },
        chronicle: [{ title: "歸還獅盾物資", text: "琳妮・灰風支付 50 gp，並開放商行交易。" }]
      }
    };
  }
  if (lower.includes("鎮長") || lower.includes("希爾達") || lower.includes("伊亞諾")) {
    return {
      mode: "local",
      scene: { id: "townmaster", title: "鎮長大廳", subtitle: "凡戴林鎮・行政廳", mood: "mystery", background: "assets/scenes/townmasters-hall.jpg" },
      speaker: { name: "哈賓・韋斯特", title: "凡戴林鎮長", disposition: "緊張而閃避", description: "害怕紅標流氓的鎮長，遇到衝突時傾向息事寧人。", portrait: "" },
      narration: "鎮長大廳比想像中冷清。哈賓・韋斯特隔著堆滿文件的長桌探出頭來，一聽見「紅標」二字，臉色便沉了下去。\n\n「冬風先生，我當然記得那筆報酬。但鎮庫現在……周轉不靈。」他扯了扯衣領，刻意避開你們的目光。「至於伊亞諾？兩個月前失蹤。我勸你們別把兩件事扯在一起，更別去招惹莊園裡的人。」\n\n希爾達的手掌壓在桌面上，聲音變得低沉：「鎮長，你知道得比你願意說的更多。」",
      choices: ["由 Serene 觀察鎮長是否隱瞞情報。", "要求鎮長提出替代報酬或正式委託。", "離開大廳，直接調查崔森達莊園。"],
      rolls: [],
      updates: {
        characters: [],
        quests: [{ id: "sildar", status: "active", progress: 70, next: "處理鎮長無力付款的問題，繼續追查伊亞諾。" }],
        inventory: [],
        currency: { gp: 0, sp: 0, cp: 0 },
        chronicle: [{ title: "鎮長的推託", text: "哈賓暫時無法支付 50 gp，且極力避免談論紅標流氓。" }]
      }
    };
  }
  if (lower.includes("巴爾騰") || lower.includes("紅標") || lower.includes("莊園")) {
    return {
      mode: "local",
      scene: null,
      speaker: { name: "艾爾瑪・巴爾騰", title: "巴爾騰交易站店主", disposition: "友善而憂心", description: state.npcs.barthen.description, portrait: "assets/barthen-portrait.png" },
      narration: "巴爾騰先看了一眼門外，確認街上沒有人停留，才壓低聲音。\n\n「紅標把沉睡巨人酒館當成地盤。真正的巢穴在東邊山坡上的崔森達莊園廢墟下面。鎮上的人都知道，但沒人敢說。」\n\n他從櫃檯下抽出一張粗糙的鎮區草圖，在莊園旁畫了一個叉。\n\n「別從正門硬闖。聽說南側灌木叢附近，夜裡常有人影進出。」",
      choices: ["前往沉睡巨人酒館偵察紅標成員。", "先找鎮民確認莊園南側的秘密入口。", "購買補給後立刻前往崔森達莊園。"],
      rolls: [],
      updates: {
        characters: [],
        quests: [{ id: "redbrands", status: "active", progress: 32, next: "調查莊園南側灌木叢附近的出入口。" }],
        inventory: [],
        currency: { gp: 0, sp: 0, cp: 0 },
        chronicle: [{ title: "莊園入口線索", text: "巴爾騰提到崔森達莊園南側可能有秘密通道。" }]
      }
    };
  }
  const roll = rollFormula("1d20", 0);
  return {
    mode: "local",
    scene: null,
    speaker: { name: "地下城主", title: "本機敘事模式", disposition: "", description: "", portrait: "" },
    narration: `你們的行動讓店內短暫安靜下來。巴爾騰仔細思索，希爾達則站到門邊觀察街道。\n\n這個自由行動需要完整 AI 地下城主才能延伸成長篇分支；目前本機模式先記錄了你們的意圖，並讓世界對此做出初步反應。`,
    choices: ["把行動說得更具體一些。", "前往獅盾商行。", "跟希爾達前往鎮長大廳。"],
    rolls: [{ roller: "隊伍", check: "局勢判斷", formula: "1d20", total: roll.total, dc: 10, outcome: roll.total >= 10 ? "成功" : "失敗" }],
    updates: { characters: [], quests: [], inventory: [], currency: { gp: 0, sp: 0, cp: 0 }, chronicle: [] }
  };
}

function setLoading(isLoading) {
  el("sendButton").disabled = isLoading || Boolean(state.pendingCheck) || Boolean(state.pendingChanges);
  el("sendButton").querySelector("span").innerHTML = isLoading
    ? `${t("dmThinking")}<span class="loading-dots"></span>`
    : t("takeAction");
}

function scrollStory() {
  requestAnimationFrame(() => {
    el("storyScroll").scrollTo({ top: el("storyScroll").scrollHeight, behavior: "smooth" });
  });
}

function rollFormula(formula, modifier = 0) {
  const match = /^(\d+)d(\d+)$/i.exec(formula);
  if (!match) return { rolls: [], total: modifier };
  const count = Number(match[1]);
  const sides = Number(match[2]);
  const rolls = Array.from({ length: count }, () => Math.floor(Math.random() * sides) + 1);
  return { rolls, total: rolls.reduce((sum, value) => sum + value, 0) + modifier };
}

function finishDiceAnimation() {
  const animation = activeDiceAnimation;
  if (!animation) return;
  clearInterval(animation.interval);
  clearTimeout(animation.timeout);
  activeDiceAnimation = null;
  const { displayed, detail, modifier, mode, die, count } = animation;
  const naturalRoll = displayed.rolls[0];
  const formulaLabel = `${count || 1}d${die}`;
  el("diceResult").innerHTML = `
    <div class="dice-final">
      <span class="animated-die die-d${die} settled"><b>${naturalRoll}</b><small>d${die}</small></span>
      <span><strong>${displayed.total}</strong><small>${formulaLabel} ${signed(modifier)}・${escapeHtml(detail)}</small></span>
    </div>`;
  el("rollDiceButton").disabled = false;
  el("skipDiceAnimationButton").hidden = true;
  if (state.pendingCheck) {
    pendingRollResult = {
      total: displayed.total,
      naturalRoll,
      detail,
      modifier,
      mode
    };
    el("confirmRollButton").hidden = false;
  }
}

function skipDiceAnimation() {
  if (activeDiceAnimation) finishDiceAnimation();
}

function rollSelectedDice() {
  if (activeDiceAnimation) return;
  const count = Math.max(1, Math.min(30, Math.floor(Number(el("diceCount")?.value) || 1)));
  const modifier = Number(el("diceModifier").value) || 0;
  const mode = el("diceMode").value;
  let first = rollFormula(`${count}d${selectedDie}`, modifier);
  let displayed = first;
  let detail = first.rolls.join(", ");
  if (selectedDie === 20 && count === 1 && (mode === "advantage" || mode === "disadvantage")) {
    const second = rollFormula("1d20", modifier);
    displayed = mode === "advantage"
      ? (first.total >= second.total ? first : second)
      : (first.total <= second.total ? first : second);
    detail = `${first.rolls[0]} / ${second.rolls[0]}，${mode === "advantage" ? "取高" : "取低"}`;
  } else if (count > 1 || mode === "sum") {
    detail = `${first.rolls.join(" + ")} = ${first.rolls.reduce((sum, value) => sum + value, 0)}`;
  }
  activeDiceAnimation = { displayed, detail, modifier, mode, die: selectedDie, count, interval: null, timeout: null };
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (!panelPreferences.diceAnimationEnabled || reduceMotion) {
    finishDiceAnimation();
    return;
  }
  pendingRollResult = null;
  el("confirmRollButton").hidden = true;
  el("rollDiceButton").disabled = true;
  el("skipDiceAnimationButton").hidden = false;
  el("diceResult").innerHTML = `
    <div class="dice-roll-stage">
      <span class="animated-die die-d${selectedDie} rolling"><b>?</b><small>d${selectedDie}</small></span>
      <small>${count > 1 || mode === "sum" ? tt("diceRollingSum", { count }) : t("diceRolling")}</small>
    </div>`;
  const face = el("diceResult").querySelector(".animated-die b");
  activeDiceAnimation.interval = setInterval(() => {
    if (face) face.textContent = String(Math.floor(Math.random() * selectedDie) + 1);
  }, 70);
  activeDiceAnimation.timeout = setTimeout(finishDiceAnimation, 900);
}

function openPendingCheck() {
  const check = normalizePendingCheck(state.pendingCheck);
  if (!check) return;
  if (check.eligibleRollers.length > 1 && !check.selectedRollerId) {
    return showToast(panelPreferences.language === "en" ? "Choose which character makes the check first." : "請先選擇由哪位角色進行判定");
  }
  selectedDie = 20;
  pendingRollResult = null;
  if (activeDiceAnimation) finishDiceAnimation();
  document.querySelectorAll(".dice-type").forEach((item) =>
    item.classList.toggle("active", Number(item.dataset.die) === 20)
  );
  el("diceCount").value = 1;
  el("diceModifier").value = check.modifier;
  el("diceMode").value = check.mode;
  el("diceContext").textContent = panelPreferences.language === "en"
    ? `${localizeText(check.rollerName)} makes a ${localizeText(check.skill)} check, DC ${check.dc}. ${localizeText(check.reason)}`
    : `${check.rollerName}進行${check.skill}判定，DC ${check.dc}。${check.reason}`;
  el("diceResult").textContent = t("pendingRollResult");
  el("confirmRollButton").hidden = true;
  el("diceDialog").showModal();
}

function openDiceTray() {
  if (activeDiceAnimation) finishDiceAnimation();
  pendingRollResult = null;
  el("diceCount").value = 1;
  el("diceMode").value = "advantage";
  el("diceContext").textContent = t("freeRollContext");
  el("diceResult").textContent = t("freeRollResult");
  el("confirmRollButton").hidden = true;
  el("diceDialog").showModal();
}

function confirmPendingRoll() {
  const check = normalizePendingCheck(state.pendingCheck);
  if (!check || !pendingRollResult) return;
  const outcome = pendingRollResult.total >= check.dc ? "成功" : "失敗";
  const resolvedRoll = {
    roller: check.rollerName,
    check: `${check.ability ? `${check.ability}（` : ""}${check.skill}${check.ability ? "）" : ""}`,
    formula: `d20 ${signed(pendingRollResult.modifier)}（${pendingRollResult.detail}）`,
    total: pendingRollResult.total,
    dc: check.dc,
    outcome
  };
  state.history.push({
    type: "narrator",
    speaker: check.rollerName,
    title: "玩家擲骰",
    portrait: "",
    text: check.reason,
    rolls: [resolvedRoll]
  });
  state.pendingCheck = null;
  pendingRollResult = null;
  el("confirmRollButton").hidden = true;
  el("diceDialog").close();
  render();
  scrollStory();
  const resultMessage =
    `[PLAYER_ROLL_RESULT] ${check.rollerName}進行${check.skill}判定：` +
    `d20 原始骰 ${resolvedRoll.formula}，總值 ${resolvedRoll.total}，DC ${check.dc}，結果為${outcome}。` +
    `請嚴格採用此結果繼續敘事，不要重新擲骰。`;
  submitAction(resultMessage, { hidePlayerMessage: true });
}

function saveSlotKey(slotNumber) {
  return `${SAVE_SLOT_PREFIX}${slotNumber}`;
}

function readSaveSlot(slotNumber) {
  try {
    const snapshot = JSON.parse(localStorage.getItem(saveSlotKey(slotNumber)));
    if (!snapshot?.state || snapshot.state.version !== baseState.version) return null;
    return snapshot;
  } catch {
    return null;
  }
}

function formatSaveTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return panelPreferences.language === "en" ? "Unknown time" : "時間不明";
  return new Intl.DateTimeFormat(panelPreferences.language === "en" ? "en-US" : "zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

function campaignLocationName(campaignState = state) {
  const subtitle = String(campaignState.scene?.subtitle || "");
  if (subtitle.includes("凡戴林")) return localizeText("凡戴林鎮");
  if (subtitle.includes("無冬城")) return localizeText("無冬城");
  return localizeText(subtitle.split(/[・·]/)[0].trim() || campaignState.scene?.title || "未知地點");
}

function createSaveSnapshot(campaignState = state) {
  return {
    format: "phandalin-save-slot",
    savedAt: new Date().toISOString(),
    chapter: clone(campaignState.chapter || baseState.chapter),
    cityName: campaignLocationName(campaignState),
    sceneTitle: campaignState.scene?.title || "",
    characters: (campaignState.characters || []).map((character) => ({
      name: character.name,
      zhName: character.zhName,
      ancestry: character.ancestry,
      className: character.className,
      level: character.level
    })),
    state: clone(campaignState)
  };
}

function renderSaveSlots() {
  const grid = el("saveSlotGrid");
  if (!grid) return;
  grid.innerHTML = Array.from({ length: SAVE_SLOT_COUNT }, (_, index) => {
    const slotNumber = index + 1;
    const snapshot = readSaveSlot(slotNumber);
    const chapter = snapshot?.chapter || snapshot?.state?.chapter || baseState.chapter;
    const partyLabel = (snapshot?.characters || snapshot?.state?.characters || [])
      .map((character) => `${character.name} (${localizeText(character.ancestry)} ${localizeText(character.className)})`)
      .join(panelPreferences.language === "en" ? ", " : "、");
    const isEmpty = !snapshot;
    const disabled = saveLoadMode === "load" && isEmpty;
    return `
      <div class="save-slot ${isEmpty ? "empty" : ""} ${disabled ? "disabled" : ""}"
        data-save-slot="${slotNumber}" role="button" tabindex="${disabled ? "-1" : "0"}"
        aria-disabled="${disabled}">
        <span class="save-slot-number">${slotNumber}</span>
        <span class="save-slot-content">
          <strong>${isEmpty ? t("saveEmpty") : escapeHtml(localizeText(chapter.title || "未命名章節"))}</strong>
          <span>${isEmpty ? t("noSaveYet") : `${escapeHtml(localizeText(snapshot.cityName || campaignLocationName(snapshot.state)))}・${escapeHtml(localizeText(chapter.label || `第${chapter.number || "?"}章`))}・${escapeHtml(localizeText(snapshot.sceneTitle || snapshot.state.scene?.title || "未知場景"))}`}</span>
          ${isEmpty || !partyLabel ? "" : `<small>${escapeHtml(partyLabel)}</small>`}
          <small>${isEmpty ? tt("saveSlot", { slot: slotNumber }) : formatSaveTime(snapshot.savedAt)}</small>
        </span>
        ${isEmpty ? "" : `<button class="save-slot-delete" type="button" data-delete-save-slot="${slotNumber}" aria-label="${escapeHtml(tt("deleteSaveSlot", { slot: slotNumber }))}">×</button>`}
      </div>`;
  }).join("");
}

function setSaveLoadMode(mode) {
  saveLoadMode = mode === "load" ? "load" : "save";
  document.querySelectorAll("[data-save-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.saveMode === saveLoadMode);
  });
  el("saveLoadHint").textContent = saveLoadMode === "save"
    ? t("saveHint")
    : t("loadHint");
  renderSaveSlots();
}

function openSaveLoadDialog(mode = "save") {
  if (el("settingsDialog")?.open) el("settingsDialog").close();
  setSaveLoadMode(mode);
  el("saveLoadDialog").showModal();
}

function saveToSlot(slotNumber) {
  const existing = readSaveSlot(slotNumber);
  if (existing && !confirm(ui(
    `第 ${slotNumber} 格已有存檔，確定要覆蓋嗎？`,
    `Save slot ${slotNumber} already has a save. Overwrite it?`
  ))) return;
  const snapshot = createSaveSnapshot(state);
  localStorage.setItem(saveSlotKey(slotNumber), JSON.stringify(snapshot));
  renderSaveSlots();
  showToast(ui(
    `已儲存至第 ${slotNumber} 格・${snapshot.chapter.label}`,
    `Saved to slot ${slotNumber} ・ ${localizeText(snapshot.chapter.label)}`
  ));
}

function ensureDefaultSlotOne() {
  const existing = readSaveSlot(1);
  if (!existing) {
    localStorage.setItem(saveSlotKey(1), JSON.stringify(createSaveSnapshot(state)));
    return;
  }
  if (!existing.cityName || !Array.isArray(existing.characters)) {
    existing.cityName = campaignLocationName(existing.state);
    existing.characters = (existing.state.characters || []).map((character) => ({
      name: character.name,
      zhName: character.zhName,
      ancestry: character.ancestry,
      className: character.className,
      level: character.level
    }));
    localStorage.setItem(saveSlotKey(1), JSON.stringify(existing));
  }
}

function saveChapterCheckpoint(campaignState = state) {
  localStorage.setItem(CHAPTER_START_KEY, JSON.stringify({
    chapterNumber: campaignState.chapter?.number || 1,
    savedAt: new Date().toISOString(),
    state: clone(campaignState)
  }));
}

function ensureChapterCheckpoint() {
  try {
    const existing = JSON.parse(localStorage.getItem(CHAPTER_START_KEY));
    if (existing?.state && existing.chapterNumber === state.chapter?.number) return;
  } catch {
    // Rebuild the checkpoint below.
  }
  if (state.chapter?.number === baseState.chapter.number) {
    const chapterStart = hydrateCampaignState({
      ...clone(baseState),
      provider: state.provider,
      model: state.model,
      mode: state.mode
    });
    saveChapterCheckpoint(chapterStart);
  } else {
    saveChapterCheckpoint(state);
  }
}

function resetCurrentChapter() {
  let checkpoint;
  try {
    checkpoint = JSON.parse(localStorage.getItem(CHAPTER_START_KEY));
  } catch {
    checkpoint = null;
  }
  if (!checkpoint?.state || checkpoint.chapterNumber !== state.chapter?.number) {
    ensureChapterCheckpoint();
    checkpoint = JSON.parse(localStorage.getItem(CHAPTER_START_KEY));
  }
  if (!confirm(ui(
    `確定回到${state.chapter?.label || "本章"}「${state.chapter?.title || ""}」的開頭嗎？目前尚未存入存檔格的進度會被取代。`,
    `Return to the beginning of ${localizeText(state.chapter?.label || "this chapter")} "${localizeText(state.chapter?.title || "")}"? Progress not saved into a slot will be replaced.`
  ))) return;
  state = hydrateCampaignState(checkpoint.state);
  render();
  el("settingsDialog").close();
  showToast(ui(`已回到${state.chapter.label}開頭`, `Returned to the beginning of ${localizeText(state.chapter.label)}`));
}

function loadFromSlot(slotNumber) {
  const snapshot = readSaveSlot(slotNumber);
  if (!snapshot) return showToast(ui("這個存檔格目前是空的", "This save slot is currently empty"));
  if (!confirm(ui(
    `確定讀取第 ${slotNumber} 格嗎？目前尚未存入格子的進度會被取代。`,
    `Load save slot ${slotNumber}? Current progress not saved into a slot will be replaced.`
  ))) return;
  try {
    state = hydrateCampaignState(snapshot.state);
    ensureChapterCheckpoint();
    render();
    el("saveLoadDialog").close();
    hideStartScreen();
    showToast(ui(`已讀取第 ${slotNumber} 格・${state.chapter.label}`, `Loaded slot ${slotNumber} ・ ${localizeText(state.chapter.label)}`));
  } catch (error) {
    showToast(ui(`無法讀取：${error.message}`, `Could not load: ${error.message}`));
  }
}

function deleteSaveSlot(slotNumber) {
  const snapshot = readSaveSlot(slotNumber);
  if (!snapshot || !confirm(ui(
    `確定刪除第 ${slotNumber} 格存檔嗎？`,
    `Delete save slot ${slotNumber}?`
  ))) return;
  localStorage.removeItem(saveSlotKey(slotNumber));
  renderSaveSlots();
  showToast(ui(`第 ${slotNumber} 格存檔已刪除`, `Save slot ${slotNumber} deleted`));
}

function exportSave() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `phandalin-${state.chapter?.label || "save"}-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast(ui("戰役備份已匯出，請到 Windows「下載」資料夾查看", "Campaign backup exported. Check your Windows Downloads folder."));
}

function importSave(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      state = hydrateCampaignState(imported.state || imported);
      ensureChapterCheckpoint();
      render();
      el("saveLoadDialog").close();
      hideStartScreen();
      showToast(ui("戰役備份已匯入", "Campaign backup imported"));
    } catch (error) {
      showToast(ui(`無法匯入：${error.message}`, `Could not import: ${error.message}`));
    }
  };
  reader.readAsText(file);
}

function updateStartProgress() {
  const party = state.characters.map((character) =>
    `${character.name}・${localizeText(character.ancestry)} ${localizeText(character.className)}`
  ).join(panelPreferences.language === "en" ? " / " : "　");
  el("startProgress").innerHTML = `
    <strong>${escapeHtml(localizeText(state.chapter?.label || "目前進度"))}・${escapeHtml(localizeText(state.scene?.title || "未知場景"))}</strong>
    ${escapeHtml(campaignLocationName(state))}<br>${escapeHtml(party)}`;
}

function showStartScreen() {
  updateStartProgress();
  el("startScreen").hidden = false;
}

function hideStartScreen() {
  el("startScreen").hidden = true;
}

function openInventoryAsset(itemId) {
  const item = state.inventory.find((entry) => entry.id === itemId);
  if (!item?.asset) return;
  el("mapTitle").textContent = localizeText(item.name);
  el("mapImage").src = item.asset;
  el("mapImage").alt = localizeText(item.name);
  el("mapDialog").showModal();
}

function ancestryStarterData(ancestry) {
  return {
    "人類": { speed: 30, features: ["人類血統", "多才多藝"] },
    "木精靈": { speed: 35, features: ["精靈血統", "出神", "野性面具"] },
    "高等精靈": { speed: 30, features: ["精靈血統", "出神", "高等精靈血統"] },
    "丘陵矮人": { speed: 30, features: ["矮人血統", "黑暗視覺", "矮人韌性"] },
    "輕足半身人": { speed: 30, features: ["半身人血統", "幸運", "勇敢"] }
  }[ancestry] || { speed: 30, features: [] };
}

function classStarterData(className) {
  const templates = {
    "戰士": {
      hp: 12, ac: 16, hitDice: "1d10",
      abilities: { STR: 16, DEX: 13, CON: 15, INT: 10, WIS: 12, CHA: 8 },
      saves: { STR: 5, DEX: 1, CON: 4, INT: 0, WIS: 1, CHA: -1 },
      skills: { "運動": 5, "察覺": 3, "威嚇": 1, "生存": 3 },
      spellSlots: { current: 0, max: 0 }, spells: [],
      attacks: ["長劍 +5，1d8+3 劈砍，觸及 5 呎", "長弓 +3，1d8+1 穿刺，射程 150/600 呎"],
      features: ["戰鬥風格：防禦", "重整旗鼓", "武器精通"],
      equipment: {
        armor: { id: "chain-mail", name: "鏈甲", slot: "armor", acBase: 16, dexCap: 0, notes: "AC 16" },
        mainHand: { id: "longsword", name: "長劍", slot: "mainHand", attackBonus: 5, damage: "1d8+3 劈砍", range: "觸及 5 呎" },
        offHand: null,
        ranged: { id: "longbow", name: "長弓", slot: "ranged", attackBonus: 3, damage: "1d8+1 穿刺", range: "150/600 呎" },
        focus: null, accessory: null
      }
    },
    "遊俠": {
      hp: 11, ac: 14, hitDice: "1d10",
      abilities: { STR: 12, DEX: 16, CON: 14, INT: 10, WIS: 15, CHA: 8 },
      saves: { STR: 3, DEX: 5, CON: 2, INT: 0, WIS: 2, CHA: -1 },
      skills: { "動物馴養": 4, "自然": 2, "察覺": 4, "隱匿": 5, "生存": 4 },
      spellSlots: { current: 2, max: 2 }, spells: ["獵人印記", "治療傷勢"],
      attacks: ["長弓 +5，1d8+3 穿刺，射程 150/600 呎", "短劍 +5，1d6+3 穿刺，觸及 5 呎"],
      features: ["宿敵", "武器精通"],
      equipment: {
        armor: { id: "leather-armor", name: "皮甲", slot: "armor", acBase: 11, dexCap: null, notes: "AC 14" },
        mainHand: { id: "shortsword", name: "短劍", slot: "mainHand", attackBonus: 5, damage: "1d6+3 穿刺", range: "觸及 5 呎" },
        offHand: null,
        ranged: { id: "longbow", name: "長弓", slot: "ranged", attackBonus: 5, damage: "1d8+3 穿刺", range: "150/600 呎" },
        focus: null, accessory: null
      }
    },
    "盜賊": {
      hp: 9, ac: 14, hitDice: "1d8",
      abilities: { STR: 8, DEX: 16, CON: 14, INT: 12, WIS: 13, CHA: 12 },
      saves: { STR: -1, DEX: 5, CON: 2, INT: 3, WIS: 1, CHA: 1 },
      skills: { "特技": 5, "察覺": 3, "調查": 3, "隱匿": 7, "巧手": 5 },
      spellSlots: { current: 0, max: 0 }, spells: [],
      attacks: ["短劍 +5，1d6+3 穿刺，觸及 5 呎", "短弓 +5，1d6+3 穿刺，射程 80/320 呎"],
      features: ["偷襲 1d6", "盜賊黑話", "專精：隱匿"],
      equipment: {
        armor: { id: "leather-armor", name: "皮甲", slot: "armor", acBase: 11, dexCap: null, notes: "AC 14" },
        mainHand: { id: "shortsword", name: "短劍", slot: "mainHand", attackBonus: 5, damage: "1d6+3 穿刺", range: "觸及 5 呎" },
        offHand: null,
        ranged: { id: "shortbow", name: "短弓", slot: "ranged", attackBonus: 5, damage: "1d6+3 穿刺", range: "80/320 呎" },
        focus: null, accessory: { id: "thieves-tools", name: "盜賊工具", slot: "accessory", notes: "開鎖與拆除陷阱" }
      }
    },
    "牧師": {
      hp: 10, ac: 18, hitDice: "1d8",
      abilities: { STR: 14, DEX: 10, CON: 14, INT: 10, WIS: 16, CHA: 12 },
      saves: { STR: 2, DEX: 0, CON: 2, INT: 0, WIS: 5, CHA: 3 },
      skills: { "洞悉": 5, "醫藥": 5, "宗教": 2, "說服": 3 },
      spellSlots: { current: 2, max: 2 }, spells: ["治療真言", "療傷術", "祝福術", "聖火術"],
      attacks: ["硬頭錘 +4，1d6+2 鈍擊，觸及 5 呎", "聖火術，敏捷豁免 DC 13，1d8 光耀，射程 60 呎"],
      features: ["神聖施法", "聖職", "武器精通"],
      equipment: {
        armor: { id: "chain-mail", name: "鏈甲", slot: "armor", acBase: 16, dexCap: 0, notes: "搭配盾牌 AC 18" },
        mainHand: { id: "mace", name: "硬頭錘", slot: "mainHand", attackBonus: 4, damage: "1d6+2 鈍擊", range: "觸及 5 呎" },
        offHand: { id: "shield", name: "盾牌", slot: "offHand", acBonus: 2, notes: "AC +2" },
        ranged: null,
        focus: { id: "holy-symbol", name: "聖徽", slot: "focus", notes: "施法法器" },
        accessory: null
      }
    },
    "法師": {
      hp: 8, ac: 12, hitDice: "1d6",
      abilities: { STR: 8, DEX: 14, CON: 14, INT: 16, WIS: 12, CHA: 10 },
      saves: { STR: -1, DEX: 2, CON: 2, INT: 5, WIS: 3, CHA: 0 },
      skills: { "奧秘": 5, "歷史": 5, "調查": 5, "自然": 3 },
      spellSlots: { current: 2, max: 2 }, spells: ["護盾術", "魔法飛彈", "睡眠術", "魔法伎倆"],
      attacks: ["火焰箭 +5，1d10 火焰，射程 120 呎", "匕首 +4，1d4+2 穿刺，觸及 5 呎"],
      features: ["奧術恢復", "儀式施法", "法術書"],
      equipment: {
        armor: null,
        mainHand: { id: "dagger", name: "匕首", slot: "mainHand", attackBonus: 4, damage: "1d4+2 穿刺", range: "觸及 5 呎" },
        offHand: null, ranged: null,
        focus: { id: "arcane-focus", name: "魔杖", slot: "focus", notes: "施法法器" },
        accessory: { id: "spellbook", name: "法術書", slot: "accessory", notes: "記錄已知法術" }
      }
    }
  };
  return clone(templates[className] || templates["戰士"]);
}

function createStarterCharacter(index) {
  const name = el(`newCharacterName${index}`).value.trim() || `冒險者${index}`;
  const gender = el(`newCharacterGender${index}`).value;
  const ancestry = el(`newCharacterAncestry${index}`).value;
  const className = el(`newCharacterClass${index}`).value;
  const ancestryData = ancestryStarterData(ancestry);
  const classData = classStarterData(className);
  const dexterity = classData.abilities.DEX;
  return {
    id: index === 1 ? "vadania" : "serene",
    customCharacter: true,
    name,
    zhName: "",
    player: `玩家${index}`,
    profileImage: "",
    gender,
    ancestry,
    className,
    level: 1,
    ac: classData.ac,
    hp: classData.hp,
    maxHp: classData.hp,
    speed: ancestryData.speed,
    initiative: Math.floor((dexterity - 10) / 2),
    proficiency: 2,
    hitDice: classData.hitDice,
    accent: index === 1 ? "#7ea67a" : "#8ea7d7",
    accentSoft: index === 1 ? "rgba(73, 119, 76, .22)" : "rgba(70, 92, 150, .25)",
    abilities: classData.abilities,
    saves: classData.saves,
    skills: classData.skills,
    spellSlots: classData.spellSlots,
    spells: classData.spells,
    attacks: classData.attacks,
    features: [...ancestryData.features, ...classData.features],
    equipment: classData.equipment,
    conditions: []
  };
}

function beginNewAdventure() {
  const characters = [createStarterCharacter(1), createStarterCharacter(2)];
  const next = clone(baseState);
  next.provider = state.provider;
  next.model = state.model;
  next.mode = state.mode;
  next.activeSpeaker = "party";
  next.campaignMode = "new-adventure";
  next.chapter = { number: 1, label: "第一章", title: "無冬城的委託" };
  next.scene = {
    id: "neverwinter",
    title: "漂流木酒館",
    subtitle: "無冬城・傍晚",
    mood: "warm",
    background: "assets/campaign-title-screen.png"
  };
  next.currency = { gp: 20, sp: 0, cp: 0 };
  next.characters = characters;
  next.quests = [{
    id: "delivery",
    type: "main",
    status: "active",
    title: "護送岡德倫的物資",
    description: "把滿載採礦補給的牛車安全送到凡戴林的巴爾騰交易站。",
    next: "與岡德倫確認報酬與路線，準備沿三豬徑出發。",
    progress: 0
  }];
  next.inventory = [
    { id: "rations", name: "口糧", qty: 10, notes: "兩人共用的旅途補給", icon: "糧" },
    { id: "potions", name: "治療藥水", qty: 2, notes: "恢復 2d4+2 HP", icon: "藥" },
    { id: "phandalin-map", name: "凡戴林鎮地圖", qty: 1, notes: "岡德倫提供的目的地地圖；點擊可查看。", icon: "圖", asset: "assets/phandalin-town-map.png", itemType: "map" }
  ];
  next.npcs = {
    gundren: {
      name: "岡德倫・尋岩者",
      title: "矮人礦主",
      portrait: "",
      disposition: "熱情而神祕",
      description: "滿懷野心的矮人礦主，正準備前往凡戴林展開一項重要事業。"
    }
  };
  next.companions = [];
  next.history = [{
    type: "narrator",
    speaker: "岡德倫・尋岩者",
    title: "矮人礦主",
    portrait: "",
    text: `無冬城的暮色落在漂流木酒館窗外，爐火旁的矮人把一張通往凡戴林的地圖攤在你們面前。\n\n「${characters[0].name}、${characters[1].name}，我需要可靠的人。明早有一輛補給牛車要沿高路南下，再轉進三豬徑。把貨安全送到巴爾騰交易站，你們每人可以拿十枚金幣。」\n\n岡德倫刻意沒有說明他為何如此急切，只把手指停在地圖上的凡戴林。這是你們第一次共同接受真正的冒險委託。你們可以先自由詢問任務、檢查物資，或在無冬城做出發前的準備。`,
    rolls: []
  }];
  next.ledger = [];
  next.inventoryLedger = [];
  next.stateAudit = [];
  next.pendingTrade = null;
  next.pendingChanges = null;
  next.pendingCheck = null;
  next.shopOffers = [];
  next.choices = [];
  next.chronicle = [{ title: "冒險的邀請", text: "在無冬城接受岡德倫・尋岩者的物資護送委託。" }];
  next.repairs = { lionshieldTransactionSync: true };
  state = hydrateCampaignState(next);
  saveChapterCheckpoint(state);
  render();
  el("newAdventureDialog").close();
  hideStartScreen();
  scrollStory();
  showToast("新的冒險已開始：第一章・無冬城的委託");
}

function createAudioEngine() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0.045;
  master.connect(context.destination);
  const nodes = [];
  const notes = [110, 146.83, 164.81, 220];
  notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = index % 2 ? "triangle" : "sine";
    oscillator.frequency.value = frequency;
    oscillator.detune.value = index * 3;
    gain.gain.value = index === 0 ? 0.42 : 0.12;
    oscillator.connect(gain).connect(master);
    oscillator.start();
    nodes.push(oscillator, gain);
  });
  const lfo = context.createOscillator();
  const lfoGain = context.createGain();
  lfo.frequency.value = 0.08;
  lfoGain.gain.value = 0.018;
  lfo.connect(lfoGain).connect(master.gain);
  lfo.start();
  nodes.push(lfo, lfoGain);
  return { context, master, nodes };
}

async function toggleAudio() {
  if (!audioEngine) {
    audioEngine = createAudioEngine();
    if (!audioEngine) return showToast("此瀏覽器不支援環境音");
    el("audioButton").classList.add("active");
    showToast("環境音樂已開啟");
    return;
  }
  if (audioEngine.context.state === "running") {
    await audioEngine.context.suspend();
    el("audioButton").classList.remove("active");
    showToast("環境音樂已暫停");
  } else {
    await audioEngine.context.resume();
    el("audioButton").classList.add("active");
    showToast("環境音樂已恢復");
  }
}

function defaultModelFor(provider) {
  if (provider === "openai") return "gpt-5.4-mini";
  if (provider === "gemini") return "gemini-3.5-flash";
  return "";
}

function syncProviderFields() {
  const provider = el("providerSelect").value;
  el("geminiKeySection").hidden = provider !== "gemini";
  el("openAiKeySection").hidden = provider !== "openai";
  el("modelInput").disabled = provider === "local";
  el("rememberGeminiKey").checked = hasStoredApiKey("gemini");
  el("rememberOpenAiKey").checked = hasStoredApiKey("openai");
}

async function checkConnection() {
  const provider = state.provider || "gemini";
  const browserKey = provider === "gemini" ? sessionGeminiApiKey
    : provider === "openai" ? sessionOpenAiApiKey
      : "";
  let status = {};
  try {
    let response = await fetchApi("/api/status");
    status = await response.json();
    if (!status.providers && window.location.port === "4317") {
      const fallbackBase = "http://127.0.0.1:4318";
      const fallbackResponse = await fetch(`${fallbackBase}/api/status`);
      if (fallbackResponse.ok) {
        apiBase = fallbackBase;
        response = fallbackResponse;
        status = await fallbackResponse.json();
      }
    }
  } catch {
    status = {};
  }
  const providerStatus = status.providers?.[provider];
  const browserConnected = Boolean(browserKey);
  state.mode = browserConnected || providerStatus?.configured ? provider : "local";

  if (provider === "local") {
    el("connectionStatus").textContent = ui(
      "目前使用本機預設劇情分支，不會產生 API 費用。",
      "Currently using the local story branch. No API cost will be incurred."
    );
  } else if (browserConnected || providerStatus?.configured) {
    const source = browserConnected
      ? hasStoredApiKey(provider) ? ui("已儲存在此瀏覽器", "stored in this browser") : ui("目前瀏覽器頁面", "current browser page")
      : providerStatus.source === "session" ? ui("本次伺服器執行期間", "this server session") : ui("環境變數", "environment variable");
    el("connectionStatus").textContent =
      ui(
        `${provider === "gemini" ? "Google Gemini" : "OpenAI"} 已連線（${source}）。`,
        `${provider === "gemini" ? "Google Gemini" : "OpenAI"} connected (${source}).`
      );
  } else {
    el("connectionStatus").textContent =
      ui(
        `${provider === "gemini" ? "Google Gemini" : "OpenAI"} 尚未設定 API Key；遊戲會自動改用本機模式。`,
        `${provider === "gemini" ? "Google Gemini" : "OpenAI"} API key is not set; the game will use local mode.`
      );
  }
}

async function connectGemini() {
  const rawKey = el("geminiKeyInput").value.trim();
  const apiKey = rawKey.match(/AIza[0-9A-Za-z_-]{20,}/)?.[0] || "";
  if (!apiKey) return showToast(ui("Gemini API Key 格式不正確，應以 AIza 開頭", "Gemini API key format is invalid. It should begin with AIza."));
  el("connectGeminiButton").disabled = true;
  try {
    const model = el("modelInput").value.trim() || "gemini-3.5-flash";
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}`,
      { headers: { "x-goog-api-key": apiKey } }
    );
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      const message = error.error?.message || error.message || response.statusText;
      throw new Error(formatGeminiError(response.status, message));
    }
    sessionGeminiApiKey = apiKey;
    setStoredApiKey("gemini", apiKey, el("rememberGeminiKey").checked);
    el("geminiKeyInput").value = "";
    state.provider = "gemini";
    state.model = model;
    saveState();
    await checkConnection();
    showToast(ui("Gemini 已通過 Google 驗證，可以自由對話", "Gemini was verified by Google. Free conversation is enabled."));
  } catch (error) {
    showConnectionError(ui(`Gemini 連線設定失敗：${error.message}`, `Gemini connection setup failed: ${error.message}`));
  } finally {
    el("connectGeminiButton").disabled = false;
  }
}

async function disconnectGemini() {
  try {
    sessionGeminiApiKey = "";
    setStoredApiKey("gemini", "", false);
    el("rememberGeminiKey").checked = false;
    await fetchApi("/api/config/gemini", { method: "DELETE" });
    await checkConnection();
    showToast(ui("本次執行期間的 Gemini 金鑰已清除", "Gemini key for this session has been cleared"));
  } catch {
    showToast(ui("無法清除 Gemini 連線", "Could not clear the Gemini connection"));
  }
}

async function connectOpenAi() {
  const rawKey = el("openAiKeyInput").value.trim();
  const apiKey = rawKey.match(/sk-[0-9A-Za-z_-]{20,}/)?.[0] || "";
  if (!apiKey) return showToast(ui("OpenAI API Key 格式不正確，應以 sk- 開頭", "OpenAI API key format is invalid. It should begin with sk-."));
  el("connectOpenAiButton").disabled = true;
  try {
    const model = el("modelInput").value.trim() || "gpt-5.4-mini";
    const response = await fetch(
      `https://api.openai.com/v1/models/${encodeURIComponent(model)}`,
      { headers: { "Authorization": `Bearer ${apiKey}` } }
    );
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      const message = error.error?.message || error.message || response.statusText;
      throw new Error(formatOpenAiError(response.status, message));
    }
    sessionOpenAiApiKey = apiKey;
    setStoredApiKey("openai", apiKey, el("rememberOpenAiKey").checked);
    el("openAiKeyInput").value = "";
    state.provider = "openai";
    state.model = model;
    saveState();
    await checkConnection();
    showToast(ui("OpenAI 已驗證，可以自由對話", "OpenAI was verified. Free conversation is enabled."));
  } catch (error) {
    showConnectionError(ui(`OpenAI 連線設定失敗：${error.message}`, `OpenAI connection setup failed: ${error.message}`));
  } finally {
    el("connectOpenAiButton").disabled = false;
  }
}

async function disconnectOpenAi() {
  sessionOpenAiApiKey = "";
  setStoredApiKey("openai", "", false);
  el("rememberOpenAiKey").checked = false;
  await checkConnection();
  showToast(ui("OpenAI API Key 已從此瀏覽器清除", "OpenAI API key has been cleared from this browser"));
}

function showToast(message) {
  el("toast").textContent = message;
  el("toast").classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => el("toast").classList.remove("show"), 2200);
}

function bindEvents() {
  el("languageButton").addEventListener("click", () => {
    const menu = el("languageMenu");
    const willOpen = menu.hidden;
    menu.hidden = !willOpen;
    el("languageButton").setAttribute("aria-expanded", String(willOpen));
  });
  el("languageMenu").addEventListener("click", (event) => {
    const option = event.target.closest("[data-language]");
    if (option) setLanguage(option.dataset.language);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#languageSwitcher")) closeLanguageMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLanguageMenu();
  });
  el("continueJourneyButton").addEventListener("click", () => openSaveLoadDialog("load"));
  el("newAdventureButton").addEventListener("click", () => el("newAdventureDialog").showModal());
  el("backToTitleButton").addEventListener("click", () => el("newAdventureDialog").close());
  el("beginNewAdventureButton").addEventListener("click", beginNewAdventure);
  document.querySelectorAll("[data-collapse-panel]").forEach((button) => {
    button.addEventListener("click", () => togglePanel(button.dataset.collapsePanel));
  });
  el("decreaseStoryFont").addEventListener("click", () => adjustStoryFont(-1));
  el("increaseStoryFont").addEventListener("click", () => adjustStoryFont(1));
  el("characterCards").addEventListener("click", (event) => {
    const card = event.target.closest("[data-character]");
    if (card) openCharacter(card.dataset.character);
  });
  document.querySelectorAll("[data-npc]").forEach((button) => button.addEventListener("click", () => openNpc(button.dataset.npc)));
  el("companionList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-npc]");
    if (button) openNpc(button.dataset.npc);
  });
  document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
  el("characterDetail").addEventListener("pointerover", (event) => {
    const target = event.target.closest("[data-rule-description]");
    if (target && !target.contains(event.relatedTarget)) showRulesTooltip(target);
  });
  el("characterDetail").addEventListener("pointerout", (event) => {
    const target = event.target.closest("[data-rule-description]");
    if (target && !target.contains(event.relatedTarget)) hideRulesTooltip();
  });
  el("characterDetail").addEventListener("focusin", (event) => {
    const target = event.target.closest("[data-rule-description]");
    if (target) showRulesTooltip(target);
  });
  el("characterDetail").addEventListener("focusout", hideRulesTooltip);
  el("characterDetail").addEventListener("click", (event) => {
    const target = event.target.closest("[data-rule-description]");
    if (target) showRulesTooltip(target);
  });
  el("characterDialog").addEventListener("close", () => {
    activeCharacterDetailId = null;
    hideRulesTooltip();
  });
  document.querySelectorAll(".journal-tabs button").forEach((button) => button.addEventListener("click", () => {
    document.querySelectorAll(".journal-tabs button").forEach((item) => item.classList.toggle("active", item === button));
    document.querySelectorAll(".tab-page").forEach((page) => page.classList.toggle("active", page.id === `${button.dataset.tab}Tab`));
  }));
  el("choiceList").addEventListener("click", (event) => {
    if (event.target.closest("[data-confirm-changes]")) return confirmPendingChanges();
    if (event.target.closest("[data-cancel-changes]")) return cancelPendingChanges();
    if (event.target.closest("[data-edit-check]")) return setPendingCheckEditing(true);
    if (event.target.closest("[data-cancel-check-edit]")) return setPendingCheckEditing(false);
    if (event.target.closest("[data-save-check-edit]")) return savePendingCheckEdits();
    if (event.target.closest("[data-cancel-check]")) return cancelPendingCheck();
    const rollerButton = event.target.closest("[data-select-check-roller]");
    if (rollerButton) return selectPendingCheckRoller(rollerButton.dataset.selectCheckRoller);
    const rollButton = event.target.closest("[data-roll-check]");
    if (rollButton) return openPendingCheck();
  });
  el("choiceList").addEventListener("change", (event) => {
    if (event.target.closest("#checkEditRoller, #checkEditAbility, #checkEditSkill")) {
      updatePendingCheckEditSuggestedModifier();
    }
  });
  el("choiceList").addEventListener("input", (event) => {
    if (event.target.closest("#checkEditSkill")) updatePendingCheckEditSuggestedModifier();
  });
  el("actionForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const action = el("actionInput").value;
    el("actionInput").value = "";
    submitAction(action);
  });
  el("actionInput").addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) el("actionForm").requestSubmit();
  });
  el("speakerToggle").addEventListener("click", cycleSpeaker);
  el("diceButton").addEventListener("click", openDiceTray);
  el("adjustmentButton").addEventListener("click", openAdjustmentPanel);
  el("settingsButton").addEventListener("click", () => {
    el("providerSelect").value = state.provider || "gemini";
    el("modelInput").value = state.model;
    syncProviderFields();
    el("settingsDialog").showModal();
    checkConnection();
  });
  el("saveButton").addEventListener("click", () => openSaveLoadDialog("save"));
  el("audioButton").addEventListener("click", toggleAudio);
  document.querySelectorAll("[data-save-mode]").forEach((button) => {
    button.addEventListener("click", () => setSaveLoadMode(button.dataset.saveMode));
  });
  el("saveSlotGrid").addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-save-slot]");
    if (deleteButton) {
      event.stopPropagation();
      return deleteSaveSlot(Number(deleteButton.dataset.deleteSaveSlot));
    }
    const slot = event.target.closest("[data-save-slot]");
    if (!slot || slot.getAttribute("aria-disabled") === "true") return;
    const slotNumber = Number(slot.dataset.saveSlot);
    if (saveLoadMode === "load") loadFromSlot(slotNumber);
    else saveToSlot(slotNumber);
  });
  el("saveSlotGrid").addEventListener("keydown", (event) => {
    if (!["Enter", " "].includes(event.key)) return;
    const slot = event.target.closest("[data-save-slot]");
    if (!slot || slot.getAttribute("aria-disabled") === "true") return;
    event.preventDefault();
    const slotNumber = Number(slot.dataset.saveSlot);
    if (saveLoadMode === "load") loadFromSlot(slotNumber);
    else saveToSlot(slotNumber);
  });
  el("providerSelect").addEventListener("change", () => {
    state.provider = el("providerSelect").value;
    state.model = defaultModelFor(state.provider);
    el("modelInput").value = state.model;
    syncProviderFields();
    saveState();
    checkConnection();
  });
  el("modelInput").addEventListener("change", () => {
    state.model = el("modelInput").value.trim() || defaultModelFor(state.provider);
    saveState();
  });
  el("connectGeminiButton").addEventListener("click", connectGemini);
  el("disconnectGeminiButton").addEventListener("click", disconnectGemini);
  el("connectOpenAiButton").addEventListener("click", connectOpenAi);
  el("disconnectOpenAiButton").addEventListener("click", disconnectOpenAi);
  el("rememberGeminiKey").addEventListener("change", () => {
    const shouldStore = el("rememberGeminiKey").checked;
    setStoredApiKey("gemini", sessionGeminiApiKey, shouldStore);
    checkConnection();
    if (sessionGeminiApiKey) {
      showToast(shouldStore
        ? ui("Gemini Key 已儲存在此瀏覽器", "Gemini key stored in this browser")
        : ui("Gemini Key 已取消永久儲存，本頁仍保持連線", "Gemini key is no longer stored permanently; this page remains connected"));
    }
  });
  el("rememberOpenAiKey").addEventListener("change", () => {
    const shouldStore = el("rememberOpenAiKey").checked;
    setStoredApiKey("openai", sessionOpenAiApiKey, shouldStore);
    checkConnection();
    if (sessionOpenAiApiKey) {
      showToast(shouldStore
        ? ui("OpenAI Key 已儲存在此瀏覽器", "OpenAI key stored in this browser")
        : ui("OpenAI Key 已取消永久儲存，本頁仍保持連線", "OpenAI key is no longer stored permanently; this page remains connected"));
    }
  });
  el("openSaveManagerButton").addEventListener("click", () => openSaveLoadDialog("save"));
  el("returnToTitleButton").addEventListener("click", () => {
    el("settingsDialog").close();
    showStartScreen();
  });
  el("exportButton").addEventListener("click", exportSave);
  el("importButton").addEventListener("click", () => el("importFile").click());
  el("importFile").addEventListener("change", () => {
    if (el("importFile").files[0]) importSave(el("importFile").files[0]);
  });
  el("resetButton").addEventListener("click", resetCurrentChapter);
  el("rollDiceButton").addEventListener("click", rollSelectedDice);
  el("skipDiceAnimationButton").addEventListener("click", skipDiceAnimation);
  el("diceAnimationEnabled").addEventListener("change", () => {
    panelPreferences.diceAnimationEnabled = el("diceAnimationEnabled").checked;
    savePanelPreferences();
    if (!panelPreferences.diceAnimationEnabled && activeDiceAnimation) finishDiceAnimation();
  });
  el("confirmRollButton").addEventListener("click", confirmPendingRoll);
  el("inventoryTab").addEventListener("input", (event) => {
    if (event.target.closest("#currencyConvertAmount, #currencyConvertUnit")) updateCurrencyConverter();
  });
  el("inventoryTab").addEventListener("change", (event) => {
    if (event.target.closest("#currencyConvertAmount, #currencyConvertUnit")) updateCurrencyConverter();
  });
  el("inventoryTab").addEventListener("click", (event) => {
    const openItemButton = event.target.closest("[data-open-item]");
    if (openItemButton) return openInventoryAsset(openItemButton.dataset.openItem);
    const reverseButton = event.target.closest("[data-reverse-transaction]");
    if (reverseButton) reverseLedgerTransaction(reverseButton.dataset.reverseTransaction);
    if (event.target.closest("#applyCurrencyAdjustment")) applyManualCurrencyAdjustment();
    const adjustButton = event.target.closest("[data-inventory-adjust]");
    if (adjustButton) {
      adjustInventoryItem(adjustButton.dataset.inventoryAdjust, Number(adjustButton.dataset.delta));
    }
    const editButton = event.target.closest("[data-inventory-edit]");
    if (editButton) editInventoryItem(editButton.dataset.inventoryEdit);
    const removeButton = event.target.closest("[data-inventory-remove]");
    if (removeButton) removeInventoryItem(removeButton.dataset.inventoryRemove);
    if (event.target.closest("#addInventoryItem")) addManualInventoryItem();
  });
  el("partyLedgerButton").addEventListener("click", openCurrencyLedger);
  el("adjustmentDialog").addEventListener("click", (event) => {
    const characterButton = event.target.closest("[data-save-character-adjustment]");
    if (characterButton) return applyManualCharacterValues(characterButton.dataset.saveCharacterAdjustment);
    const questButton = event.target.closest("[data-save-quest-adjustment]");
    if (questButton) return applyManualQuestValues(questButton.dataset.saveQuestAdjustment);
    const unequipButton = event.target.closest("[data-adjust-unequip]");
    if (unequipButton) return unequipFromAdjustment(unequipButton.dataset.adjustUnequip, unequipButton.dataset.slot);
    const equipmentButton = event.target.closest("[data-adjust-equipment]");
    if (equipmentButton) return editEquipmentFromAdjustment(equipmentButton.dataset.adjustEquipment, equipmentButton.dataset.slot);
    if (event.target.closest("#saveCurrencyAdjustment")) return setManualCurrencyBalance();
    if (event.target.closest("#openInventoryAdjustments")) {
      el("adjustmentDialog").close();
      openCurrencyLedger();
    }
  });
  document.querySelectorAll(".mobile-tabs button").forEach((button) =>
    button.addEventListener("click", () => setMobilePanel(button.dataset.mobilePanel))
  );
  el("mobilePanelBackdrop")?.addEventListener("click", () => setMobilePanel("story"));
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !el("mobilePanelBackdrop")?.hidden) setMobilePanel("story");
  });
}

function buildDiceTray() {
  const dice = [4, 6, 8, 10, 12, 20, 100];
  el("diceTypes").innerHTML = dice.map((sides) => `<button class="dice-type ${sides === 20 ? "active" : ""}" data-die="${sides}">d${sides}</button>`).join("");
  el("diceTypes").addEventListener("click", (event) => {
    const button = event.target.closest("[data-die]");
    if (!button) return;
    selectedDie = Number(button.dataset.die);
    document.querySelectorAll(".dice-type").forEach((item) => item.classList.toggle("active", item === button));
  });
}

buildDiceTray();
bindEvents();
applyLanguage();
applyPanelPreferences();
render();
ensureDefaultSlotOne();
ensureChapterCheckpoint();
checkConnection();
document.querySelector('[data-panel="story"]').classList.add("mobile-active");
setMobilePanel("story");
if (new URLSearchParams(window.location.search).get("skiptitle") !== "1") showStartScreen();
if (new URLSearchParams(window.location.search).get("testhooks") === "1") {
  window.__campaignTest = {
    normalizeShopOffer,
    applyTurn,
    confirmPendingChanges,
    openCharacter,
    hydrateCampaignState,
    render,
    getState: () => clone(state)
  };
}
