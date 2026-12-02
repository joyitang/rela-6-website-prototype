// 热拉 the L 6.0 中英双语词典与页面语言切换 (i18n.js)

// ===== Bilingual Dictionary =====
const I18N = {
  zh: {
    skipLink: "跳到主要内容",
    navFeatures: "功能", navAbout: "关于", navSafety: "安全", navFaq: "FAQ", navLive: "直播", navDownload: "下载 App",
    heroL1: "因为相同，", heroL2: "所以相遇。",
    heroSub: "始于 2014 年的全球多元女性社区。全新 6.0，以更轻盈、更真实的方式，在身边发现同频的她。",
    storeIosSub: "支持 iOS 下载", storeAndSub: "支持 Android 下载",
    heroBtn: "下载 the L 6.0", scrollHint: "SCROLL",
    k0: "01 / NEARBY", t0a: "发现身边，", t0b: "真实在线的她。",
    d0: "按距离、当前活跃与女性认证标识精准筛选。减少无效寒暄，每一次心动都从真实开始。",
    k1: "02 / COMMUNITY", t1a: "记录日常，", t1b: "自然遇见同好。",
    d1: "图文日志与兴趣话题轻盈流动，让同频的友谊与好感在真实生活切片里慢慢发生。",
    k2: "03 / DISCOVERY", t2a: "换种方式，", t2b: "轻松破冰。",
    d2: "假装情侣、心动闪聊、划卡速配与即时心情。6.0 全新交友首页，随时开启松弛对话。",
    k3: "04 / PROFILE & DARK MODE", t3a: "立体主页，", t3b: "真实表达自己。",
    d3: "个性标签、即时心情与个人说明书自由组合，搭配 6.0 全新夜间模式，让懂你的人一眼认出你。",
    fxFeedTag1: "#今天穿什么", fxFeedTag2: "#海边", fxFeedTag3: "#海鸥",
    fxFeedUser: "汪沛然", fxFeedComment: "@小静静 太美了，我们也去！！ ✨",
    fxProfActive: "当前活跃", fxProfMood: "Emo中", fxProfCert: "♀ 已认证",
    fxProfTag1: "📸 摄影达人", fxProfTag2: "INTJ · 狮子座",
    fxProfBioT: "✏️ 个人说明书", fxProfBioD: "记录真实性格、心情与热爱 ✨",
    aboutKicker: "02 / ABOUT THE L · 关于热拉",
    hl1: "始于", hl2: "超过", hl2u: "万+", hl4: "多元女性",
    hl5: "在全球", hl6: "个国家", hlChip: "● 上海 · 东京 · 伦敦", hl7: "自然相遇。",
    aboutBtn: "了解关于热拉",
    c1t: "12 年纯粹陪伴", c1d: "专注多元女性垂直社交社区",
    c2tag: "#海边 · 6.0 实稿", c2t: "2000 万+ 真实切片", c2d: "日志、话题与日常在这里发生",
    c3tag: "✓ 女性认证守护", c3t: "163 个国家与地区", c3d: "无论在哪，都有同频的她",
    c4tag: "单身求撩 · 心情", c4t: "全新 6.0 轻盈上线", c4d: "更松弛的破冰与即时回应",
    safeH2a: "安全，让你在阳光下", safeH2b: "安心做自己。",
    safeDesc: "从成年女性身份真人核验、隐身无痕访问，到 24 小时在线人工客服与举报 24h 内响应处置，每一步都有 6.0 真实机制守护。",
    safeBtn: "了解安全与隐私规范",
    sc1SheetTag: "女性认证", sc1Row1: "真人面部核验", sc1Row2: "点亮女性认证标识", sc1Row3: "成年女性专属校验", sc1FieldLbl: "认证方式",
    sc1Badge: "♀ 已认证", sc1Unverified: "未认证", sc1VerifiedShort: "已认证", sc1SheetH: "身份验证提醒", sc1SheetSub: "完成身份验证，更易获互动哦", sc1Btn: "光速验证",
    sc1Title: "女性身份验证",
    sc1Desc: "仅限成年女性的真人面部核验，通过后点亮专属女性认证标识，从源头守护纯粹社区氛围。",
    sc2Chip: "隐身访问中", sc2Row1: "隐身访问她", sc2Row2: "隐藏访客足迹", sc2Row3: "隐藏精确距离", sc2FieldLbl: "当前可见范围", sc2City: "仅同城可见",
    sc2Title: "隐藏访问",
    sc2Desc: "开启「隐身访问中」无痕浏览，查看主页或日志时不出现在访客记录里，安静浏览零压力。",
    sc3Status: "7×24h 在线", sc3Row1: "7×24h 在线客服", sc3Row2: "人工审核认证", sc3Field1: "官方联系邮箱", sc3Field2: "响应时段", sc3Time: "全天候实时响应",
    sc3AgentName: "热拉官方客服", sc3MsgUser: "认证遇到问题可以人工复核吗？", sc3MsgAgent: "可以的！7×24h 人工客服随时为你加急核验 ✨", sc3Compose: "输入问题或发送截图…",
    sc3Btn2: "联系客服",
    sc3Title: "24 小时在线客服",
    sc3Desc: "帮助中心与认证页直达官方人工客服，提供身份人工复核与全天候咨询支持。",
    sc4Sla: "24h 内响应", sc4UiTitle: "举报处理进度",
    sc4R1: "骚扰辱骂",
    sc4R2: "虚假资料",
    sc4R3: "广告诈骗",
    sc4Step1T: "提交举报与图片证据", sc4Step1S: "系统自动留存记录",
    sc4Step2T: "安全团队人工核查", sc4Step2S: "24 小时内响应处理",
    sc4Step3T: "违规处置与结果通知", sc4Step3S: "警告 / 限制 / 封禁",
    sc4Title: "举报 24h 内响应机制",
    sc4Desc: "私信、主页与动态支持一键提交举报与图片证据，专项审核团队 24 小时内响应处置。",
    faqHelper: "还没找到想了解的答案？欢迎前往完整帮助中心，或随时联系我们。",
    faqHeading: "常见问题解答。",
    faqMore: "查看全部问题",
    q1: "热拉（the L）和以前的 Rela 是同一个 App 吗？",
    a1: "是的。热拉成立于 2014 年，曾用名「Rela」，现正式品牌名为「热拉 / the L」，由杭州热澜科技有限公司运营，目前最新大版本为 6.0。",
    q2: "热拉如何保障女性社区的真实与安全？",
    a2: "热拉提供专属女性身份认证体系（通过后展示认证 V 标识）、距离隐藏与隐身保护、24 小时社区审核与违法不良信息举报通道，确保安全纯粹的多元女性社交环境。",
    q3: "热拉 6.0 版本主要升级了什么？",
    a3: "6.0 版本全面焕新轻盈界面，新增「夜间模式」「即时心情回应」「修改 The L ID」「用户备注」及更清爽的交友首页（假装情侣、心动闪聊、划卡速配与附近筛选）。",
    q4: "支持哪些设备下载？手机和电脑访问有什么区别？",
    a4: "支持 iOS（App Store）、Android 各大应用商店及 Google Play，同时提供 macOS 桌面客户端。手机访问官网将自动匹配对应商店，电脑访问可直接扫码下载手机版。",
    closeL1: "在这里，", closeL2: "遇见同频的她。", closeSub: "下载全新热拉 the L 6.0，开启安全、真实、有温度的多元女性社区生活。", closeBtn: "下载 the L 6.0",
    fn1: "首页", fn2: "关于我们", fn3: "FAQ", fn4: "用户协议", fn5: "隐私政策", fn6: "自审制度", fn7: "未成年防沉迷",
    footerLegal: "杭州热澜科技有限公司 · 联系与举报邮箱：hi@rela.me<br>违法和不良信息举报：请联系 the L 在线客服 / 微信公众号「热拉女孩」<br>© 2026 the L (Rela). All rights reserved.",
    footerQr: "扫码下载 App",
    qrH3: "扫码下载 the L 6.0", qrP: "使用手机相机扫描二维码，自动跳转 App Store 或 Android 商店", qrClose: "返回浏览页面"
  },
  en: {
    skipLink: "Skip to content",
    navFeatures: "Features", navAbout: "About", navSafety: "Safety", navFaq: "FAQ", navLive: "Live", navDownload: "Download",
    heroL1: "Together,", heroL2: "we belong.",
    heroSub: "The world's leading queer women's community since 2014. Meet 6.0 — lighter, warmer, and built for real connection.",
    storeIosSub: "Available on the", storeAndSub: "Available on",
    heroBtn: "Download the L 6.0", scrollHint: "SCROLL",
    k0: "01 / NEARBY", t0a: "Meet women,", t0b: "genuinely nearby.",
    d0: "Filter by distance, active status, and verified badges so every hello starts with trust.",
    k1: "02 / COMMUNITY", t1a: "Share life,", t1b: "find your people.",
    d1: "Photo journals and interest topics flow naturally, letting real friendships and sparks grow.",
    k2: "03 / DISCOVERY", t2a: "Break the ice,", t2b: "effortlessly.",
    d2: "Speed chat, swipe match, and live mood responses — all reimagined in the new 6.0 discovery home.",
    k3: "04 / PROFILE & DARK MODE", t3a: "Expressive profile,", t3b: "truly your space.",
    d3: "Mix personality tags, live moods, and your personal bio in 6.0's new Dark Mode so the right people recognize you instantly.",
    fxFeedTag1: "#OOTD", fxFeedTag2: "#Seaside", fxFeedTag3: "#Seagulls",
    fxFeedUser: "Maya", fxFeedComment: "@Chloe So gorgeous, let's go too!! ✨",
    fxProfActive: "Active now", fxProfMood: "In my feels", fxProfCert: "♀ Verified",
    fxProfTag1: "📸 Photography", fxProfTag2: "INTJ · Leo",
    fxProfBioT: "✏️ Personal Bio", fxProfBioD: "Share your mood, vibe & passions ✨",
    aboutKicker: "02 / ABOUT THE L",
    hl1: "Since", hl2: "Over", hl2u: "M+", hl4: "queer women",
    hl5: "across", hl6: "regions", hlChip: "● Shanghai · Tokyo · London", hl7: "naturally.",
    aboutBtn: "About the L",
    c1t: "12 Years Dedicated", c1d: "A lasting space built for queer women",
    c2tag: "#Seaside · 6.0 UI", c2t: "20M+ Real Moments", c2d: "Daily journals, topics, and genuine warmth",
    c3tag: "✓ Verified Community", c3t: "163 Countries & Regions", c3d: "Kindred spirits wherever you are",
    c4tag: "Live Mood · 6.0", c4t: "Reimagined in 6.0", c4d: "Lighter icebreakers and real-time moods",
    safeH2a: "Safety comes", safeH2b: "first, always.",
    safeDesc: "From adult women-only identity verification and incognito visits to 24/7 live support and 24h report response, every safeguard is built into 6.0.",
    safeBtn: "Safety & Privacy",
    sc1SheetTag: "Verified", sc1Row1: "Real-person face check", sc1Row2: "Women-verified badge", sc1Row3: "Adults-only (18+) check", sc1FieldLbl: "Verification",
    sc1Badge: "♀ Verified", sc1Unverified: "Unverified", sc1VerifiedShort: "Verified", sc1SheetH: "Identity Verification", sc1SheetSub: "Verify your profile for better interactions", sc1Btn: "Verify Now",
    sc1Title: "Women-Only Identity Verification",
    sc1Desc: "Strict face verification for adult women (18+), unlocking your verified badge and keeping the space authentic.",
    sc2Chip: "Incognito On", sc2Row1: "Incognito Visit", sc2Row2: "Hide visitor history", sc2Row3: "Hide exact distance", sc2FieldLbl: "Visibility", sc2City: "City only",
    sc2Title: "Incognito Visits",
    sc2Desc: "Turn on Incognito mode to browse profiles and journals quietly without appearing in visitor logs.",
    sc3Status: "24/7 Online", sc3Row1: "24/7 Live Support", sc3Row2: "Manual Verification", sc3Field1: "Official Email", sc3Field2: "Response Window", sc3Time: "Always-on live response",
    sc3AgentName: "the L Support", sc3MsgUser: "Can a human review my ID check?", sc3MsgAgent: "Yes! Our 24/7 team is always here to expedite it ✨", sc3Compose: "Ask a question or send a screenshot…",
    sc3Btn2: "Live Support",
    sc3Title: "24/7 Live Support",
    sc3Desc: "Reach human support directly from Help Center or Verification screens for manual review anytime.",
    sc4Sla: "Within 24h", sc4UiTitle: "Report Status",
    sc4R1: "Harassment",
    sc4R2: "Fake Profile",
    sc4R3: "Scam / Spam",
    sc4Step1T: "Report & photo evidence submitted", sc4Step1S: "Case logged immediately",
    sc4Step2T: "Safety team manual review", sc4Step2S: "Responded within 24 hours",
    sc4Step3T: "Action taken & result notified", sc4Step3S: "Warned / Restricted / Banned",
    sc4Title: "24h Report & Moderation SLA",
    sc4Desc: "Report any profile, chat, or post with photo evidence — our safety team reviews and acts within 24 hours.",
    faqHelper: "Can't find what you're looking for? Explore our full FAQ hub or reach out to us anytime.",
    faqHeading: "Find the most common inquiries.",
    faqMore: "View all FAQs",
    q1: "Are the L and Rela the same app?",
    a1: "Yes. Founded in 2014 as Rela, the app is officially named the L (热拉), operated by Hangzhou Relan Technology Co., Ltd., with version 6.0 as the latest major release.",
    q2: "How does the L keep the community safe and authentic?",
    a2: "the L combines women's identity verification (verified badges), distance-hiding and incognito controls, and 24/7 moderation to maintain a trustworthy space.",
    q3: "What's new in the L 6.0?",
    a3: "Version 6.0 brings an airy refreshed UI, Dark Mode, live Mood responses, customizable the L ID, user notes, and a streamlined Bento discovery home.",
    q4: "Which devices are supported?",
    a4: "Available on iOS (App Store), Android (Google Play & major stores), and macOS. Mobile visitors go straight to their store; desktop visitors can scan the QR code.",
    closeL1: "Find your kind", closeL2: "of connection.", closeSub: "Download the L 6.0 and step into a warm, authentic queer women's community.", closeBtn: "Download the L 6.0",
    fn1: "Home", fn2: "About", fn3: "FAQ", fn4: "Terms", fn5: "Privacy", fn6: "Guidelines", fn7: "Safety",
    footerLegal: "Hangzhou Relan Technology Co., Ltd. · Contact: hi@rela.me<br>© 2026 the L (Rela). All rights reserved.",
    footerQr: "Scan to Download",
    qrH3: "Get the L 6.0", qrP: "Scan with your phone camera to open the App Store or Google Play", qrClose: "Back to page"
  }
};

let lang = 'zh';
function applyLocalizedMedia(currentLang) {
  document.querySelectorAll('img[data-src-zh][data-src-en]').forEach((img) => {
    const nextSrc = img.getAttribute(currentLang === 'en' ? 'data-src-en' : 'data-src-zh');
    const nextAlt = img.getAttribute(currentLang === 'en' ? 'data-alt-en' : 'data-alt-zh');
    if (nextSrc && img.getAttribute('src') !== nextSrc) img.setAttribute('src', nextSrc);
    if (nextAlt) img.setAttribute('alt', nextAlt);
  });
  document.querySelectorAll('.rail-dot[data-title-zh][data-title-en]').forEach((btn) => {
    const nextTitle = btn.getAttribute(currentLang === 'en' ? 'data-title-en' : 'data-title-zh');
    if (nextTitle) btn.setAttribute('title', nextTitle);
  });
}

function toggleLang() {
  lang = lang === 'zh' ? 'en' : 'zh';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langToggle').textContent = lang === 'zh' ? 'EN' : '中文';
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const k = el.getAttribute('data-i18n-html');
    if (dict[k] !== undefined) el.innerHTML = dict[k];
  });
  applyLocalizedMedia(lang);
  if (typeof gsap !== 'undefined') {
    buildOdometers(lang);
    const aboutRect = document.getElementById('aboutHeadline')?.getBoundingClientRect();
    if (aboutRect && aboutRect.top < window.innerHeight * 0.88 && aboutRect.bottom > 0) {
      rollOdometers();
    } else {
      resetOdometers();
    }
  } else {
    document.querySelectorAll('.num-roll').forEach((el) => {
      el.textContent = el.getAttribute(lang === 'en' ? 'data-en' : 'data-zh') || el.textContent;
    });
  }
}
