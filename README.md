# 热拉 the L 6.0 官网改版原型

基于热拉 6.0 Figma 设计稿与 GEO（生成式引擎优化）要求重设计的官网静态交互原型与设计规范。

## 核心文件说明

- `index.html` — **最新版完整官网主入口**：含 Sticky 丝滑帘幕转场 Hero、全站统一品牌青 Spark 双段式动态 CTA 按钮、真机 Sticky 4 幕局部光晕滚动叙事、3 行居中机械滚轮数字动效 + 跳转 `/about` 按钮 + 4 卡拼贴、Spark 风格安全与隐私互动舞台、Spark 风格双栏厚框卡片手风琴 FAQ 及黄昏双人收尾页脚；内置完整 GEO Meta / JSON-LD。
- `styles.css` — **全局视觉样式表**：色彩/圆角/字体变量、导航明暗切换、真机四幕独立局部光晕、机械数字滚轮样式、响应式断点规则。
- `i18n.js` — **中英双语词典（`I18N.zh` / `I18N.en`）**：对照文案表与中英文真机 UI 截图同步切换逻辑。
- `motion.js` — **滚轮与数字动效脚本**：Lenis 惯性滚动、GSAP ScrollTrigger 真机缩放钉住叙事、纵向机械滚轮数字动效、`prefers-reduced-motion` 降级与手风琴/舞台切换交互。
- `DESIGN.md` — **官网设计约束规范**：记录色彩/圆角 Token、公开组件类名、反 AI 模板硬规则与 GEO 结构化硬约束，供研发与 AI 协作直接加载。
- `assets/` — 从热拉 6.0 Figma 导出的中英文核心界面实稿、真实 App Icon 及首尾暖光氛围人像图。

### 本地预览方式
```bash
python3 -m http.server 8765
# 浏览器打开 http://localhost:8765/
```

> 本仓库为 **Private 私有仓库**，内含 6.0 未上线设计稿素材，请勿转为 Public。
