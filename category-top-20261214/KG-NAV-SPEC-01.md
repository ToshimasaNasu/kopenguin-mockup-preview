# KG-NAV-SPEC-01 — 全カテゴリ7階層ナビゲーション実装指示書 v1.0
2026-12-14 / Kopenguin.com / Claude Code・Codex・MUSE
## 目的・必須要件
全第1階層カテゴリトップを専門分野の総合インデックスとし、第7階層までの全子孫カテゴリ・記事・専門資料に途中のカテゴリページを経由せずアクセス可能にする。各子・末端カテゴリにも独立したCTトップを必ず設置。7階層はカテゴリ深度であり記事は別管理。既存第8階層以降は削除せず例外台帳とアクセス手段を維持。
## UI
CT-01〜CT-10に共通NAVコンポーネントを必須組込。カテゴリ固有デザインは維持。第1階層トップに名称・概要・パンくず・全配下ツリー・横断検索・分類別導線・代表記事・資料一覧・新着・広告領域を配置。PCは全幅ツリー＋選択カテゴリ詳細パネル、モバイルはアコーディオン・横はみ出しなし。初期展開は第2階層まで、全展開/全折畳み、個別展開、検索一致ノードの祖先自動展開。展開ボタンと実リンクは分離。選択カテゴリの名称、深さ、パンくず、直接所属/子孫込み記事数、トップおよび一覧へのリンクを表示。末端までページ遷移なしで探索し、目的のカテゴリまたは記事へ直接遷移。検索はカテゴリ・記事・資料を子孫全域から取得し、記事結果をページネーション。空カテゴリも対象。広告は操作部から離しサイズ予約。文字は原則400。
## NAVコンポーネント台帳
|ID|名称|用途|
|---|---|---|
|NAV-01|階層ツリー|第1〜7階層展開|
|NAV-02|全階層マップ|全体把握|
|NAV-03|横断検索|子孫カテゴリ・記事・資料|
|NAV-04|メガメニュー|大分類|
|NAV-05|パンくず|現在地・上位|
|NAV-06|関連カテゴリ|兄弟・関連|
|NAV-07|絞り込み|メーカー・年代・種類|
|NAV-08|クイックリンク|主要資料|
|NAV-09|モバイルアコーディオン|スマートフォン|
|NAV-10|詳細パネル|概要・件数・直リンク|
## データ・実装
Cocoon子テーマ・既存デザインシステム利用。CT/LT/TPL/PT分離、固定ページに投稿TPLを適用しない。全カテゴリの実ID・名称・親ID・root ID・depth・slug・URL・件数・テンプレート割当をWordPressから取得。get_terms(taxonomy=category,hide_empty=false)等で一括取得し親子インデックスを構築、get_term_linkで正規URLを生成。child_ofは必要に応じ使用。IDで重複除外、循環・孤児検出。直接所属と子孫込み件数を区別し、複数所属記事は投稿IDで重複除外。カテゴリ/記事追加変更削除でキャッシュ無効化。N+1 DB問い合わせ禁止。既存URL・カテゴリ階層・TPL番号を維持。JSは展開・検索等の補助とし、サーバー生成の実HTMLリンクを確保。キーボード・フォーカス・aria-expandedを対応。大規模ツリーは性能を測り段階展開と全体索引を併用し、JS無効でも到達可能にする。
設定例（仮ID）: category_id=123,parent_id=0,root_id=123,depth=1,top=CT-01,list=LT-02,detail_default=TPL-04, max_depth=7,initial_expanded_depth=2,expand_all=true,collapse_all=true,descendant_search=true,direct_category_links=true,show_article_count=true。
## 資産構成
design-system/components/category-navigation/{category-tree.php,category-map.php,category-search.php,category-megamenu.php,breadcrumbs.php,category-panel.php,mobile-accordion.php,navigation.css,navigation.js}
design-system/engine/{category-tree-builder.php,category-cache.php,template-resolver.php}
design-system/config/{category-mapping.json,navigation-rules.json}
design-system/templates/CT/CT-01〜CT-10
design-system/tests/{category-coverage.spec.js,navigation-depth.spec.js,mobile-navigation.spec.js}
## 受入基準
全カテゴリ専用トップ設置率100%、各第1階層トップから全子孫（第7階層まで）へ直接到達率100%、横断検索対象率100%、内部リンク切れ0、循環参照0、重複集計0。分母は実カテゴリ調査結果とし、例外を明記。PC 1920/1440/768、モバイル393px、キーボード、JS無効時の代替導線、既存記事/固定ページ回帰。CLS≤0.1、LCP≤2.5s、INP≤200msを実ユーザー75パーセンタイル目標としラボ値と区別。広告・SEO・パンくず・キャッシュ更新も検証。
## 成果物
全カテゴリ階層台帳、共通NAVモジュール10種、CT-01〜10改修モックアップ、階層生成・キャッシュ・選択エンジン3機能、3系統テスト、2設定ファイル、PC/モバイルスクリーンショット、個別閲覧URL一覧、全カテゴリ到達性・SEO/性能検証結果、GitHub PR、Google Sheets進捗更新。
## 参照
既存35種原本: ./templates/index.html
統合モックアップ: ./all-35.html
設計全体: ./DESIGN-TEMPLATE-SPEC.md
WordPress: https://developer.wordpress.org/reference/functions/get_terms/ ; https://developer.wordpress.org/reference/functions/get_term_link/
W3C: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
管理台帳: https://docs.google.com/spreadsheets/d/1tCZUT_AYut33SRfzd3iwrqUtUmiVuW3ntfJeB7XEI-w/edit
現状は仕様設計。実カテゴリ全件調査・実装・検証・公開URLは未実施。本番反映は別PRでユーザー承認後。既存35種を全面再作成せず共通機能追加を優先。
