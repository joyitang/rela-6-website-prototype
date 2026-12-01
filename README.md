# 热拉 the L 6.0 官网改版原型

基于热拉 6.0 Figma 设计稿与 GEO（生成式引擎优化）要求重设计的官网静态交互原型与设计规范。

## 核心文件说明

- `rela-6-v2.html` — **最新版完整官网页面结构（主入口，支持直接双击打开或本地服务访问）**：含 Sticky 丝滑帘幕转场 Hero、全站统一品牌青 Spark 双段式动态 CTA 按钮、真机 Sticky 4 幕局部光晕滚动叙事、机械滚轮数字动效 + 跳转 `/about` 按钮 + 4 卡拼贴、4 卡非对称 Bento 安全介绍区、Spark 风格双栏厚框卡片手风琴 FAQ 及黄昏双人收尾页脚；内置完整 GEO Meta / JSON-LD。
- `styles.css` — **全局视觉样式表**：色彩/字体变量、导航明暗切换、真机四幕独立局部光晕、机械数字滚轮样式、响应式断点规则。
- `i18n.js` — **中英双语词典与隐私交互状态**：`I18N.zh` / `I18N.en` 对照文案表、真机中英文截图切换与安全区胶囊状态联动。
- `motion.js` — **滚轮与数字动效脚本**：Lenis 惯性滚动、GSAP ScrollTrigger 真机缩放钉住叙事、纵向机械滚轮数字动效与手风琴/弹窗交互。
- `DESIGN.md` — **官网设计约束规范**：记录色彩/字体原语、反 AI 模板硬规则、动效原则与 GEO 结构化硬约束，供研发与 AI 协作直接加载。
- `about-layouts-gallery.html` — 「核心数据 & 关于热拉」4 套去 AI 化板式视觉对比页。
- `wireframe-blueprint.html` / `wireframe-dating-style.html` — 整站结构框线图与 Bumble/HER 社交社区型参考框线图。
- `rela-6-full.html` / `landing.html` / `index.html` — 早期迭代版本与分栏 PRD 联动面板留档。
- `assets/` — 从热拉 6.0 Figma 导出的核心界面实稿及首尾暖光氛围人像图。

> 本仓库为 **Private 私有仓库**，内含 6.0 未上线设计稿素材，请勿转为 Public。
