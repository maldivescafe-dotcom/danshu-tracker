'use strict';

// ========== LANG ==========

let lang = localStorage.getItem('danshu_lang') || 'ja';

// ========== TRANSLATIONS ==========

const T = {
  ja: {
    appTitle: '断酒トラッカー',
    setupDescHtml: '断酒の継続日数・回復効果・節約金額を<br>毎日確認して、回復の歩みを支えます。',
    startDateLabel: '断酒開始日を選択',
    dailyCostLabel: '1日あたりの飲酒費用（円）',
    dailyCostPlaceholder: '例：1500',
    btnStart: '断酒を始める',
    headerTitle: '断酒トラッカー',
    streakLabel: '継続中',
    streakUnit: '日断酒中',
    streakSub: '今日も続けています',
    startedPrefix: '開始日：',
    savingsLabel: '断酒で節約した金額',
    savingsNoCost: '（設定で1日の飲酒費用を入力すると節約金額が表示されます）',
    savingsToday: '今日から節約が始まりました',
    savingsCalc: (cost, days) => `1日${cost.toLocaleString('ja-JP')}円 × ${days}日 = 節約できました！`,
    messageLabel: '今日の一言',
    effectLabel: '身体・精神の回復効果',
    milestonesLabel: 'マイルストーン達成度',
    milestoneAchieved: '達成',
    milestonesDays: (d) => d + '日',
    nextMilestoneMsg: (label, remaining) => `次のマイルストーン「${label}」まで あと ${remaining} 日`,
    allMilestonesMsg: '全マイルストーン達成！あなたは本当に素晴らしい。',
    emergencyBtn: 'お酒が飲みたい…',
    recommendLabel: 'おすすめリンク',
    recommendPrefix: (days, type) => `断酒${days}日目におすすめ ／ ${type}`,
    btnReset: 'リセット',
    btnShare: 'シェア',
    footer: '一日一日の積み重ねが、あなたを回復へ導く。',
    emergencyModalTitle: '今すぐ試して',
    btnPrev: '‹ 前へ',
    btnNext: '次へ ›',
    resetTitle: '記録をリセットしますか？',
    resetBodyHtml: '現在の記録がすべて消えます。<br>本当にリセットしますか？',
    btnCancel: 'キャンセル',
    btnConfirm: 'リセットする',
    shareText: (days, savings) => {
      let s = `断酒${days}日達成中！🌿`;
      if (savings > 0) s += ` ${formatCurrency(savings)}節約できました。`;
      s += ' 一日一日の積み重ねで回復しています。';
      return s;
    },
    formatDate: (date) => `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`,
    alertNoDate: '断酒開始日を選択してください',
    alertInvalidDate: '日付が正しくありません',
    alertFutureDate: '未来の日付は設定できません',
    shareTitle: '断酒トラッカー',
    clipboardMsg: 'クリップボードにコピーしました',
    langBtn: 'EN'
  },
  en: {
    appTitle: 'Alcohol-Free Tracker',
    setupDescHtml: 'Track your alcohol-free days, recovery,<br>and money saved every day.',
    startDateLabel: 'Sobriety Start Date',
    dailyCostLabel: 'Daily drinking cost (¥)',
    dailyCostPlaceholder: 'e.g. 1500',
    btnStart: 'Start Recovery',
    headerTitle: 'Alcohol-Free Tracker',
    streakLabel: 'Ongoing',
    streakUnit: ' days alcohol-free',
    streakSub: 'Keep going today!',
    startedPrefix: 'Started: ',
    savingsLabel: 'Money Saved by Not Drinking',
    savingsNoCost: '(Enter your daily drinking cost to see savings)',
    savingsToday: 'Your savings start today!',
    savingsCalc: (cost, days) => `¥${cost.toLocaleString()} × ${days} days = saved!`,
    messageLabel: "Today's Message",
    effectLabel: 'Physical & Mental Recovery',
    milestonesLabel: 'Milestones',
    milestoneAchieved: 'Done',
    milestonesDays: (d) => d + ' days',
    nextMilestoneMsg: (label, remaining) => `Next: "${label}" — ${remaining} days to go`,
    allMilestonesMsg: 'All milestones achieved! You are truly remarkable.',
    emergencyBtn: 'I want to drink...',
    recommendLabel: 'Recommended',
    recommendPrefix: (days, type) => `Recommended for day ${days} ／ ${type}`,
    btnReset: 'Reset',
    btnShare: 'Share',
    footer: 'Every day counts. Your recovery continues.',
    emergencyModalTitle: 'Try This Now',
    btnPrev: '‹ Prev',
    btnNext: 'Next ›',
    resetTitle: 'Reset your record?',
    resetBodyHtml: 'All data will be deleted.<br>Are you sure?',
    btnCancel: 'Cancel',
    btnConfirm: 'Reset',
    shareText: (days, savings) => {
      let s = `${days} days alcohol-free! 🌿`;
      if (savings > 0) s += ` Saved ${formatCurrency(savings)}.`;
      s += ' Recovering day by day.';
      return s;
    },
    formatDate: (date) => `${date.getFullYear()}/${String(date.getMonth()+1).padStart(2,'0')}/${String(date.getDate()).padStart(2,'0')}`,
    alertNoDate: 'Please select your sobriety start date.',
    alertInvalidDate: 'Invalid date.',
    alertFutureDate: 'Future dates cannot be selected.',
    shareTitle: 'Alcohol-Free Tracker',
    clipboardMsg: 'Copied to clipboard',
    langBtn: 'JP'
  }
};

// ========== DATA (Japanese) ==========

const EFFECTS = [
  {
    minDay: 1, maxDay: 2,
    period: '1〜2日目',
    title: '身体のデトックス開始',
    items: [
      '肝臓がアルコールを分解・排出し始める',
      '血圧が少しずつ下がり始める',
      '血糖値が安定する方向へ向かう',
      '脱水が回復し、細胞に水分が戻る'
    ]
  },
  {
    minDay: 3, maxDay: 7,
    period: '3〜7日目',
    title: '禁断症状のピーク・正常な反応',
    items: [
      '禁断症状（不安・発汗・震え）が現れることがある',
      '睡眠が乱れることがある（これは正常な反応）',
      '食欲が戻り始める',
      'アルコールなしで眠る能力が回復し始める'
    ]
  },
  {
    minDay: 8, maxDay: 14,
    period: '8〜14日目',
    title: '睡眠と食欲の回復',
    items: [
      '睡眠の質が明らかに改善される',
      '食欲が正常に戻り、食事が美味しくなる',
      '肌の水分量が増し、顔色が良くなる',
      'エネルギーレベルが上がり、朝起きやすくなる'
    ]
  },
  {
    minDay: 15, maxDay: 30,
    period: '15〜30日目',
    title: '肝臓・肌の回復',
    items: [
      '肝機能数値（γ-GTP等）が改善し始める',
      '肌の状態が良くなり、むくみが取れる',
      '体重が適正値に近づく',
      '集中力・記憶力が少しずつ戻ってくる'
    ]
  },
  {
    minDay: 31, maxDay: 90,
    period: '1〜3ヶ月',
    title: '脳神経の修復',
    items: [
      '脳の神経回路が修復され、集中力が大幅向上',
      '感情の波が安定し、不安感が減る',
      '免疫力が向上し、風邪をひきにくくなる',
      '人間関係・仕事の質が改善される'
    ]
  },
  {
    minDay: 91, maxDay: 180,
    period: '3〜6ヶ月',
    title: '脂肪肝の改善・免疫力向上',
    items: [
      '脂肪肝が大幅に改善される',
      '免疫システムが正常化する',
      '体力・持久力が向上する',
      '精神的な安定感が日常に定着する'
    ]
  },
  {
    minDay: 181, maxDay: 365,
    period: '6ヶ月〜1年',
    title: '心臓・記憶力の回復',
    items: [
      '心臓病リスクが大幅に低下する',
      '記憶力・認知機能が顕著に回復する',
      '肝臓の線維化が改善し始める',
      '生活習慣病リスクが全般的に低下'
    ]
  },
  {
    minDay: 366, maxDay: Infinity,
    period: '1年以上',
    title: '肝硬変・がんリスクの低下',
    items: [
      '肝硬変のリスクが大幅に低下する',
      '各種がんリスク（口腔・食道・肝臓等）が低下',
      '脳の容積が部分的に回復する',
      'あなたは完全な回復の証人です'
    ]
  }
];

const MESSAGES = [
  { minDay: 1, maxDay: 3, text: '最初の3日が一番辛い時期です。今この瞬間だけを乗り越えましょう。' },
  { minDay: 4, maxDay: 7, text: '1週間が見えてきました。身体が少しずつ回復しています。' },
  { minDay: 8, maxDay: 14, text: '2週間目、睡眠の質が改善され始めています。あなたは正しい道を歩んでいます。' },
  { minDay: 15, maxDay: 30, text: '1ヶ月が近づいています。肝臓が喜んでいます。この調子で続けましょう。' },
  { minDay: 31, maxDay: 90, text: '素晴らしい！脳内の報酬システムが正常化し始めています。誇ってください。' },
  { minDay: 91, maxDay: 180, text: '3ヶ月超え。新しい生活習慣が根付いてきました。あなたは変わりました。' },
  { minDay: 181, maxDay: 365, text: '半年以上！あなたは本当に変わりました。この歩みは一生の財産です。' },
  { minDay: 366, maxDay: Infinity, text: '1年以上の断酒。あなたは回復の証人です。その生き様が人の希望になります。' }
];

const EMERGENCY_TIPS = [
  {
    icon: '🕐',
    title: '「今だけ我慢」の法則',
    body: '「今から30分だけ飲まない」と決める。\n渇望は波のように来ては引きます。30分後にはピークが過ぎています。\n「永遠に飲まない」と考えなくていい。ただ今この30分だけ。'
  },
  {
    icon: '💧',
    title: '水・お茶を飲む',
    body: 'コップ1杯の水をゆっくり飲む。\nアルコールへの渇望と「何かを飲みたい」という感覚は混同されやすいです。\n冷たい水、お茶、炭酸水を用意しておきましょう。'
  },
  {
    icon: '🚶',
    title: 'その場を離れる',
    body: '今いる場所から離れ、外の空気を吸いに行く。\n環境を変えるだけで渇望が和らぐことがあります。\n5分の散歩でも脳の回路が切り替わります。'
  },
  {
    icon: '📞',
    title: '誰かに電話する',
    body: '信頼できる人に「今飲みたくなっている」と話す。\n言葉にするだけで衝動が弱まります。\n断酒会・AAに連絡するのも非常に有効です。仲間がいます。'
  },
  {
    icon: '🧘',
    title: '深呼吸・腹式呼吸',
    body: '4秒吸って、7秒止めて、8秒かけて吐く。\nこれを3回繰り返す。\n自律神経を整え、渇望を抑えます。今すぐできる応急処置です。'
  },
  {
    icon: '🏃',
    title: '身体を動かす',
    body: '腕立て伏せ、スクワット、散歩など何でも。\n身体を動かすとドーパミンが分泌され、飲酒欲求が弱まります。\n10分動くだけで気持ちがガラッと変わります。'
  },
  {
    icon: '📝',
    title: '日記を書く',
    body: '今感じていることを紙に書き出す。\n感情を外に出すことで衝動をコントロールしやすくなります。\n「なぜ断酒しているか」を書くと、理性が戻ってきます。'
  },
  {
    icon: '🛁',
    title: 'シャワー・入浴',
    body: '温かいお湯に浸かる。\n体温の変化が気分をリセットしてくれます。\nシャワーを浴びている間に渇望のピークが過ぎることも多いです。'
  },
  {
    icon: '🍵',
    title: 'ノンアルコール飲料・お茶',
    body: '何か飲みたい欲求は本物です。\nノンアルコールビール、炭酸水、ハーブティーで対応しましょう。\n「飲む」という行為自体への欲求を満たすことも大切です。'
  },
  {
    icon: '🏥',
    title: '断酒会・AAに連絡',
    body: '断酒会やAA（アルコホーリクス・アノニマス）に相談する。\n仲間のサポートは最も効果的な方法のひとつです。\n全国各地に会があります。一人で抱え込まないでください。'
  }
];

const EMERGENCY_AFFIRMATIONS = [
  '渇望は必ず過ぎ去ります。あなたは今日もここにいる。それだけで十分です。',
  'この瞬間を乗り越えるたびに、あなたの回復は本物になっていく。',
  '飲まない選択をするたびに、未来の自分が救われています。',
  '今日一日だけでいい。今この一瞬だけでいい。',
  '弱さを認めることが、最初の強さです。あなたは十分に強い。'
];

const MILESTONES = [
  { label: '1日', days: 1 },
  { label: '3日', days: 3 },
  { label: '1週間', days: 7 },
  { label: '2週間', days: 14 },
  { label: '1ヶ月', days: 30 },
  { label: '3ヶ月', days: 90 },
  { label: '6ヶ月', days: 180 },
  { label: '1年', days: 365 },
  { label: '2年', days: 730 },
  { label: '3年', days: 1095 }
];

const RECOMMEND_LINKS = [
  {
    minDay: 1, maxDay: 7,
    type: '支援団体',
    icon: '🤝',
    title: 'AA日本（アルコホーリクス・アノニマス）',
    desc: 'アルコール依存症からの回復を支援するグループ。全国にミーティングあり。まず話を聞いてもらうだけでも大丈夫。',
    url: 'https://aajapan.org'
  },
  {
    minDay: 8, maxDay: 30,
    type: '支援団体',
    icon: '🌿',
    title: '全日本断酒連盟（断酒会）',
    desc: '断酒を目指す人が集まる自助グループ。体験談を共有し、仲間と回復の道を歩む。全国各地に支部がある。',
    url: 'https://www.dansyu-renmei.or.jp'
  },
  {
    minDay: 31, maxDay: 90,
    type: '相談窓口',
    icon: '📞',
    title: 'よりそいホットライン（0120-279-338）',
    desc: '24時間・無料で話を聞いてくれる相談窓口。アルコール問題も含め、あらゆる悩みに対応。一人で抱え込まないで。',
    url: 'https://www.since2011.net/yorisoi/'
  },
  {
    minDay: 91, maxDay: Infinity,
    type: '国際支援',
    icon: '🌍',
    title: 'AA国際サービスオフィス',
    desc: 'AAの国際本部。世界中の回復者とつながる情報源。長期回復者へのさらなるサポートリソースが揃っている。',
    url: 'https://www.aa.org'
  }
];

// ========== DATA (English) ==========

const EFFECTS_EN = [
  { minDay: 1, maxDay: 2, period: 'Day 1–2', title: 'Body Detox Begins',
    items: ['Liver begins breaking down and removing alcohol', 'Blood pressure slowly starts to decrease', 'Blood sugar moves toward stabilization', 'Dehydration recovers, cells return to normal hydration'] },
  { minDay: 3, maxDay: 7, period: 'Day 3–7', title: 'Withdrawal Peak — Normal Responses',
    items: ['Withdrawal symptoms (anxiety, sweating, tremors) may appear', 'Sleep may be disturbed — this is a normal response', 'Appetite begins to return', 'Ability to sleep without alcohol starts recovering'] },
  { minDay: 8, maxDay: 14, period: 'Day 8–14', title: 'Sleep & Appetite Recovery',
    items: ['Sleep quality clearly improves', 'Appetite returns to normal, food tastes better', 'Skin hydration increases, complexion improves', 'Energy levels rise, waking up in the morning feels easier'] },
  { minDay: 15, maxDay: 30, period: 'Day 15–30', title: 'Liver & Skin Recovery',
    items: ['Liver function indicators (γ-GTP etc.) begin improving', 'Skin condition improves, puffiness reduces', 'Body weight moves toward healthy levels', 'Concentration and memory gradually return'] },
  { minDay: 31, maxDay: 90, period: '1–3 Months', title: 'Neural Repair',
    items: ['Brain neural circuits repair, concentration greatly improves', 'Emotional waves stabilize, anxiety decreases', 'Immune system strengthens, fewer colds', 'Relationships and work quality improve'] },
  { minDay: 91, maxDay: 180, period: '3–6 Months', title: 'Fatty Liver Improvement & Stronger Immunity',
    items: ['Fatty liver greatly improves', 'Immune system normalizes', 'Physical strength and endurance increase', 'Mental stability becomes a daily constant'] },
  { minDay: 181, maxDay: 365, period: '6 Months–1 Year', title: 'Heart & Memory Recovery',
    items: ['Heart disease risk significantly decreases', 'Memory and cognitive function noticeably recover', 'Liver fibrosis begins to improve', 'Lifestyle disease risk decreases overall'] },
  { minDay: 366, maxDay: Infinity, period: '1 Year+', title: 'Reduced Risk of Cirrhosis & Cancer',
    items: ['Risk of liver cirrhosis greatly decreases', 'Various cancer risks (oral, esophageal, liver etc.) decrease', 'Brain volume partially recovers', 'You are a witness to complete recovery'] }
];

const MESSAGES_EN = [
  { minDay: 1, maxDay: 3, text: 'The first 3 days are the hardest. Let\'s get through just this one moment.' },
  { minDay: 4, maxDay: 7, text: 'One week is in sight. Your body is recovering little by little.' },
  { minDay: 8, maxDay: 14, text: 'Week two. Sleep quality is beginning to improve. You are walking the right path.' },
  { minDay: 15, maxDay: 30, text: 'Almost a month. Your liver is thanking you. Keep up this momentum.' },
  { minDay: 31, maxDay: 90, text: 'Amazing! The brain\'s reward system is beginning to normalize. Be proud of yourself.' },
  { minDay: 91, maxDay: 180, text: 'Over 3 months. New healthy habits are taking root. You have changed.' },
  { minDay: 181, maxDay: 365, text: 'Over 6 months! You have truly changed. This progress is a lifelong asset.' },
  { minDay: 366, maxDay: Infinity, text: 'Over 1 year alcohol-free. You are a witness to recovery. Your way of life becomes someone else\'s hope.' }
];

const EMERGENCY_TIPS_EN = [
  { icon: '🕐', title: 'The "Just for Now" Rule', body: 'Decide: "I won\'t drink for just the next 30 minutes."\nCravings come and go like waves. The peak will pass in 30 minutes.\nYou don\'t have to think "never again." Just this 30 minutes.' },
  { icon: '💧', title: 'Drink Water or Tea', body: 'Slowly drink a full glass of water.\nAlcohol cravings are often confused with "I want to drink something."\nPrepare cold water, tea, or sparkling water.' },
  { icon: '🚶', title: 'Change Your Environment', body: 'Leave your current location and get some fresh air.\nChanging environments alone can ease cravings.\nEven a 5-minute walk can switch your brain\'s circuits.' },
  { icon: '📞', title: 'Call Someone', body: 'Tell a trusted person: "I\'m craving alcohol right now."\nJust saying it out loud reduces the impulse.\nContacting AA or a support group is also very effective.' },
  { icon: '🧘', title: 'Deep Abdominal Breathing', body: 'Inhale for 4 seconds → Hold for 7 seconds → Exhale for 8 seconds.\nRepeat 3 times.\nThis regulates the autonomic nervous system and suppresses cravings.' },
  { icon: '🏃', title: 'Get Physical', body: 'Push-ups, squats, a walk — anything works.\nPhysical movement releases dopamine and weakens the drinking urge.\nJust 10 minutes of movement can completely change how you feel.' },
  { icon: '📝', title: 'Write in a Journal', body: 'Write out what you\'re feeling right now.\nExternalizing emotions makes it easier to control impulses.\nWriting "why I stopped drinking" brings your rational mind back.' },
  { icon: '🛁', title: 'Shower or Bath', body: 'Soak in warm water.\nTemperature change resets your mood.\nCravings often pass completely while you\'re in the bath.' },
  { icon: '🍵', title: 'Non-Alcoholic Drinks', body: 'The urge to drink something is real.\nTry non-alcoholic beer, sparkling water, or herbal tea.\nSatisfying the "act of drinking" itself is also important.' },
  { icon: '🏥', title: 'Contact AA or a Support Group', body: 'Reach out to AA (Alcoholics Anonymous) or a local support group.\nPeer support is one of the most effective methods.\nThere are groups throughout Japan. Don\'t carry this alone.' }
];

const EMERGENCY_AFFIRMATIONS_EN = [
  'Cravings always pass. You are here today. That alone is enough.',
  'Every time you get through this moment, your recovery becomes more real.',
  'Each time you choose not to drink, your future self is saved.',
  'Just for today. Just for this one moment.',
  'Admitting weakness is the first sign of strength. You are strong enough.'
];

const MILESTONES_EN = [
  { label: '1 Day', days: 1 },
  { label: '3 Days', days: 3 },
  { label: '1 Week', days: 7 },
  { label: '2 Weeks', days: 14 },
  { label: '1 Month', days: 30 },
  { label: '3 Months', days: 90 },
  { label: '6 Months', days: 180 },
  { label: '1 Year', days: 365 },
  { label: '2 Years', days: 730 },
  { label: '3 Years', days: 1095 }
];

const RECOMMEND_LINKS_EN = [
  { minDay: 1, maxDay: 7, type: 'Support Group', icon: '🤝', title: 'AA Japan (Alcoholics Anonymous)',
    desc: 'Support group for alcohol recovery. Meetings nationwide. You can just come to listen. (Japanese)', url: 'https://aajapan.org' },
  { minDay: 8, maxDay: 30, type: 'Support Group', icon: '🌿', title: 'Japan Sobriety Federation',
    desc: 'Self-help group for people aiming for sobriety. Share experiences and walk the path of recovery together. (Japanese)', url: 'https://www.dansyu-renmei.or.jp' },
  { minDay: 31, maxDay: 90, type: 'Helpline', icon: '📞', title: 'Yorisoi Hotline (0120-279-338)',
    desc: '24-hour free counseling line for any concern including alcohol issues. Don\'t carry this alone. (Japanese)', url: 'https://www.since2011.net/yorisoi/' },
  { minDay: 91, maxDay: Infinity, type: 'International Support', icon: '🌍', title: 'AA International Service Office',
    desc: 'AA\'s international headquarters. Connect with long-term recovery resources worldwide.', url: 'https://www.aa.org' }
];

// ========== LANG HELPERS ==========

function getEffects()      { return lang === 'en' ? EFFECTS_EN : EFFECTS; }
function getMessages()     { return lang === 'en' ? MESSAGES_EN : MESSAGES; }
function getTips()         { return lang === 'en' ? EMERGENCY_TIPS_EN : EMERGENCY_TIPS; }
function getAffirmations() { return lang === 'en' ? EMERGENCY_AFFIRMATIONS_EN : EMERGENCY_AFFIRMATIONS; }
function getMilestones()   { return lang === 'en' ? MILESTONES_EN : MILESTONES; }
function getLinks()        { return lang === 'en' ? RECOMMEND_LINKS_EN : RECOMMEND_LINKS; }
function tr()              { return T[lang]; }

function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (T[lang][key] !== undefined) el.textContent = T[lang][key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (T[lang][key] !== undefined) el.innerHTML = T[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (T[lang][key] !== undefined) el.placeholder = T[lang][key];
  });
  document.querySelectorAll('.btn-lang').forEach(el => {
    el.textContent = T[lang].langBtn;
  });
  document.documentElement.lang = lang;
  localStorage.setItem('danshu_lang', lang);
}

function toggleLang() {
  lang = lang === 'ja' ? 'en' : 'ja';
  applyLang();
  if (startDate) render();
  if (document.getElementById('emergency-modal').classList.contains('open')) renderTip();
}

// ========== STATE ==========

let startDate = null;
let dailyCost = 0;

function loadState() {
  const saved = localStorage.getItem('danshu_start');
  if (saved) startDate = new Date(saved);
  const cost = localStorage.getItem('danshu_daily_cost');
  if (cost) dailyCost = parseInt(cost, 10) || 0;
}

function saveState(date, cost) {
  localStorage.setItem('danshu_start', date.toISOString());
  localStorage.setItem('danshu_daily_cost', cost);
  startDate = date;
  dailyCost = cost;
}

function clearState() {
  localStorage.removeItem('danshu_start');
  localStorage.removeItem('danshu_daily_cost');
  startDate = null;
  dailyCost = 0;
}

// ========== CALCULATIONS ==========

function getDays() {
  if (!startDate) return 0;
  const now = new Date();
  const diff = now - startDate;
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

function getSavings(days) {
  return dailyCost * days;
}

function formatCurrency(num) {
  return '¥ ' + num.toLocaleString('ja-JP');
}

// ========== RENDER ==========

function render() {
  const t = tr();
  const days = getDays();
  const effects = getEffects();
  const effect = effects.find(e => days >= e.minDay && days <= e.maxDay) || effects[0];
  const messages = getMessages();
  const msgObj = messages.find(m => days >= m.minDay && days <= m.maxDay);
  const message = msgObj ? msgObj.text : messages[0].text;
  const savings = getSavings(days);

  // days counter
  document.getElementById('streak-days').textContent = days;

  // start date
  if (startDate) {
    document.getElementById('streak-start').textContent = t.startedPrefix + t.formatDate(startDate);
  }

  // savings
  document.getElementById('savings-amount').textContent = formatCurrency(savings);
  if (dailyCost > 0 && days > 0) {
    document.getElementById('savings-detail').textContent = t.savingsCalc(dailyCost, days);
  } else if (dailyCost === 0) {
    document.getElementById('savings-detail').textContent = t.savingsNoCost;
  } else {
    document.getElementById('savings-detail').textContent = t.savingsToday;
  }

  // message
  document.getElementById('message-text').textContent = message;

  // effect
  document.getElementById('effect-period').textContent = effect.period;
  document.getElementById('effect-title').textContent = effect.title;
  const ul = document.getElementById('effect-list');
  ul.innerHTML = '';
  effect.items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  });

  // milestones
  const milestones = getMilestones();
  const container = document.getElementById('milestones');
  container.innerHTML = '';
  let nextMilestone = null;
  milestones.forEach(m => {
    const done = days >= m.days;
    if (!done && !nextMilestone) nextMilestone = m;
    const row = document.createElement('div');
    row.className = `milestone${done ? ' done' : ''}`;
    row.innerHTML = `
      <span class="milestone-check">${done ? '✅' : '○'}</span>
      <span class="milestone-name">${m.label}</span>
      <span class="milestone-days-label">${done ? t.milestoneAchieved : t.milestonesDays(m.days)}</span>
    `;
    container.appendChild(row);
  });

  // next milestone
  const nextEl = document.getElementById('next-milestone');
  if (nextMilestone) {
    const remaining = nextMilestone.days - days;
    nextEl.textContent = t.nextMilestoneMsg(nextMilestone.label, remaining);
  } else {
    nextEl.textContent = t.allMilestonesMsg;
  }

  // recommend
  renderRecommend(days);
}

// ========== SCREENS ==========

function showMain() {
  document.getElementById('setup-screen').classList.add('hidden');
  document.getElementById('main-screen').classList.remove('hidden');
  render();
  applyBg();
}

function showSetup() {
  document.getElementById('main-screen').classList.add('hidden');
  document.getElementById('setup-screen').classList.remove('hidden');

  // set default date to today
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  document.getElementById('start-date-input').value = `${yyyy}-${mm}-${dd}`;

  // restore saved daily cost if exists
  if (dailyCost > 0) {
    document.getElementById('daily-cost-input').value = dailyCost;
  }
}

// ========== EVENTS ==========

function onStart() {
  const t = tr();
  const val = document.getElementById('start-date-input').value;
  if (!val) { alert(t.alertNoDate); return; }
  const date = new Date(val + 'T00:00:00');
  if (isNaN(date)) { alert(t.alertInvalidDate); return; }
  const now = new Date();
  now.setHours(23, 59, 59, 999);
  if (date > now) { alert(t.alertFutureDate); return; }

  const costVal = document.getElementById('daily-cost-input').value;
  const cost = parseInt(costVal, 10) || 0;

  saveState(date, cost);
  showMain();
}

function onReset() {
  document.getElementById('reset-modal').classList.add('open');
}

function onResetCancel() {
  document.getElementById('reset-modal').classList.remove('open');
}

function onResetConfirm() {
  document.getElementById('reset-modal').classList.remove('open');
  clearState();
  showSetup();
}

function onShare() {
  const t = tr();
  const text = t.shareText(getDays(), getSavings(getDays()));
  if (navigator.share) {
    navigator.share({ title: t.shareTitle, text }).catch(() => {});
  } else {
    navigator.clipboard?.writeText(text).then(() => alert(t.clipboardMsg))
      .catch(() => alert(text));
  }
}

// ========== BACKGROUND TOGGLE ==========

const BG_STYLES = [
  'linear-gradient(135deg, rgba(10,22,40,0.5), rgba(26,107,74,0.35)), url(\'./bg-hero.png\') center right/cover no-repeat',
  'linear-gradient(135deg, rgba(10,22,40,0.5), rgba(26,107,74,0.35)), url(\'./bg-hero-male.jpg\') center right/cover no-repeat',
  'linear-gradient(135deg, #0a1628, #1a3a2a)'
];
let bgIndex = parseInt(localStorage.getItem('danshu_bg') || '0');

function applyBg() {
  document.querySelector('.streak-card').style.background = BG_STYLES[bgIndex];
}

function toggleBg() {
  bgIndex = (bgIndex + 1) % BG_STYLES.length;
  localStorage.setItem('danshu_bg', bgIndex);
  applyBg();
}

// ========== RECOMMEND LINKS ==========

function renderRecommend(days) {
  const t = tr();
  const links = getLinks();
  const item = links.find(r => days >= r.minDay && days <= r.maxDay) || links[0];
  document.getElementById('recommend-sub').textContent = t.recommendPrefix(days, item.type);
  document.getElementById('recommend-icon').textContent = item.icon;
  document.getElementById('recommend-title').textContent = item.title;
  document.getElementById('recommend-desc').textContent = item.desc;
  document.getElementById('recommend-link').href = item.url;
}

// ========== EMERGENCY ==========

let currentTipIndex = 0;

function openEmergency() {
  const tips = getTips();
  currentTipIndex = Math.floor(Math.random() * tips.length);
  renderTip();
  document.getElementById('emergency-modal').classList.add('open');
}

function closeEmergency() {
  document.getElementById('emergency-modal').classList.remove('open');
}

function renderTip() {
  const tips = getTips();
  const affirmations = getAffirmations();
  const tip = tips[currentTipIndex];
  const total = tips.length;

  document.getElementById('tip-number').textContent = `TIP ${currentTipIndex + 1} / ${total}`;
  document.getElementById('tip-icon').textContent = tip.icon;
  document.getElementById('tip-title').textContent = tip.title;
  document.getElementById('tip-body').textContent = tip.body;

  // affirmation (cycles independently)
  const aff = affirmations[currentTipIndex % affirmations.length];
  document.getElementById('emergency-affirmation').textContent = aff;

  // dots
  const dotsEl = document.getElementById('tip-dots');
  dotsEl.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = `tip-dot${i === currentTipIndex ? ' active' : ''}`;
    dotsEl.appendChild(d);
  }
}

function onTipNext() {
  const tips = getTips();
  currentTipIndex = (currentTipIndex + 1) % tips.length;
  renderTip();
}

function onTipPrev() {
  const tips = getTips();
  currentTipIndex = (currentTipIndex - 1 + tips.length) % tips.length;
  renderTip();
}

// ========== INIT ==========

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  applyLang();

  document.querySelectorAll('.btn-lang').forEach(el => {
    el.addEventListener('click', toggleLang);
  });

  document.getElementById('btn-bg-toggle').addEventListener('click', toggleBg);
  document.getElementById('btn-start').addEventListener('click', onStart);
  document.getElementById('btn-reset').addEventListener('click', onReset);
  document.getElementById('btn-share').addEventListener('click', onShare);
  document.getElementById('btn-cancel').addEventListener('click', onResetCancel);
  document.getElementById('btn-confirm').addEventListener('click', onResetConfirm);
  document.getElementById('btn-emergency').addEventListener('click', openEmergency);
  document.getElementById('btn-emergency-close').addEventListener('click', closeEmergency);
  document.getElementById('btn-tip-next').addEventListener('click', onTipNext);
  document.getElementById('btn-tip-prev').addEventListener('click', onTipPrev);

  // close modals on backdrop tap
  document.getElementById('reset-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) onResetCancel();
  });
  document.getElementById('emergency-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeEmergency();
  });

  if (startDate) {
    showMain();
  } else {
    showSetup();
  }

  // register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
