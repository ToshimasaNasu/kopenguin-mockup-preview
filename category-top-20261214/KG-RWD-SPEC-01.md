# KG-RWD-SPEC-01 v1.0 ディスプレイ解像度別基本設計
2026-12-14
## 原則
物理解像度、OS倍率、DPR、CSS viewportを分離。ウィンドウ実幅に基づくMedia/Container Queries、Grid/Flexbox、流動幅。全テンプレートに共通トークンを適用。既存URL・TPL・CTサマリ・上部GN7・下部FT7を維持。固定ページは独立デザイン。右サイドバー一律禁止。実データに基づくGA4優先度は未調査。
## 12プロファイル
|ID|CSS幅|代表ビューポート|グリッド単位|
|---|---|---|---|
|RWD-01|320〜359|320×568 小型スマホ|4|
|RWD-02|360〜479|393×852 標準スマホ|4|
|RWD-03|480〜599|540×960 大型スマホ|4|
|RWD-04|600〜767|600×960 小型タブレット|8|
|RWD-05|768〜1023|768×1024 タブレット|8|
|RWD-06|1024〜1279|1024×768 小型PC|12|
|RWD-07|1280〜1439|1366×768 ノートPC|12|
|RWD-08|1440〜1919|1440×900 標準PC|12|
|RWD-09|1920〜2559|1920×1080 Full HD|16|
|RWD-10|2560〜3439|2560×1440 WQHD|24|
|RWD-11|3440〜3839|3440×1440 ウルトラワイド|24|
|RWD-12|3840〜以上|3840×2160 4K以上|32|
物理解像度候補: 1280×720,1366×768,1600×900,1920×1080,1920×1200,2560×1440,2560×1600,3440×1440,3840×2160,5120×1440,5120×2880,6016×3384,7680×4320。4K 150%は約2560 CSS px、200%は約1920。実viewportを測定し決定。
## テンプレート
HT/CT/LTは1〜8カード列、TPL本文は820/880/960px上限、広幅のみ補助領域、PT独立、MAP階層索引、GN7/FT7は768px未満ドリルダウン、768〜1439px横スクロール、1440px以上7カラム可（実幅不足時内部スクロール）。余白12〜64px、本文16〜18px、表14〜16px、操作44px目標。画像srcset/sizes、SVG、表内部スクロール、ナビに広告混在禁止、予約枠。CSSデモは代表構成のみ、全101固有テンプレートへの組込みは別作業。
## 成果物
responsive/index.html（指定幅iframeプレビューと96個別URL）、style.css/app.js、viewport-matrix.json、responsive.spec.mjs、TEST-PLAN.md。既存101案×12=1212 baseline、96新案、24操作テスト。GA4の実画面解像度・viewport計測を調査し優先度決定。320 CSS pxリフロー、境界値、OS倍率/DPR、回転、主要ブラウザ、アクセシビリティ、CWV、広告干渉を検証。未実施を完了扱いしない。本番変更は別途承認。
参考: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html ; https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries ; https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries
