# Kopenguin.com デザインテンプレート仕様設計 v1.0
2026-12-14 / Claude Code・Codex・MUSE共有
## 必須要件
- 全カテゴリ（末端・子カテゴリを含む）に、その配下全体がわかる専用トップを必ず設置。親子階層・直接所属記事・全子孫カテゴリへの導線を網羅。空カテゴリにも案内を用意。単なる新着一覧は禁止。
- カテゴリトップ、一覧、詳細、固定ページは別テンプレート系統。固定ページへ投稿TPLを適用しない。既存URL・カテゴリ階層・記事TPL番号を維持。
- PCは画面幅を活用、固定右サイドバーを前提としない。モバイルは専用レスポンシブ。カテゴリごとに検索・分類・表示・広告位置を変更。
## テンプレート台帳（35論理分類）
|系統|ID|用途|
|---|---|---|
|HT|HT-01|総合トップ|
|CT|CT-01|ゲームDB|
|CT|CT-02|模型製品カタログ|
|CT|CT-03|RC技術専門誌|
|CT|CT-04|歴史資料館|
|CT|CT-05|作品アーカイブ|
|CT|CT-06|写真ギャラリー|
|CT|CT-07|ファッション専門誌|
|CT|CT-08|車両DB|
|CT|CT-09|IT技術ポータル|
|CT|CT-10|DIY実践ガイド|
|LT|LT-01|データテーブル|
|LT|LT-02|製品カード|
|LT|LT-03|専門誌一覧|
|LT|LT-04|年表|
|LT|LT-05|ギャラリー|
|LT|LT-06|技術資料索引|
|TPL|DT-01|技術ドキュメント|
|TPL|DT-02|比較・検証|
|TPL|DT-03|専門誌|
|TPL|DT-04|製品DB|
|TPL|DT-05|歴史資料|
|TPL|DT-06|チュートリアル|
|TPL|DT-07|ギャラリー|
|TPL|DT-08|用語辞典|
|TPL|DT-09|ランキング|
|TPL|DT-10|研究資料|
|PT|PT-01|サイト案内|
|PT|PT-02|ランディングページ|
|PT|PT-03|サイトマップ|
|PT|PT-04|規約文書|
|PT|PT-05|フォーム|
|ST|ST-01|全サイト検索|
|ST|ST-02|カテゴリ内検索|
|ET|ET-01|404|
DTは論理分類。既存TPLとの対応表を調査し、既存IDを勝手に改番しない。STの2分類は設計上の補完案。
## CT必須要素
カテゴリ名・概要・メインビジュアル、パンくず、全子カテゴリ名/説明/件数、配下全体の構成図、カテゴリ内横断検索、メーカー/年代/種類等のナビ、代表記事、全記事/製品/資料一覧へのリンク、新着/更新、広告枠。末端カテゴリでは直接所属記事の全体像を提示。件数は直接所属と子孫込みを区別し、重複を除く。全カテゴリIDについて到達性とリンクを自動検証。
## ルーティングと選択優先順位
1. ページ種別を確定（HT/CT/LT/TPL/PT/ST/ET）。2. 管理者個別指定（同系統のみ）。3. 情報属性。4. 現カテゴリ指定。5. 親カテゴリ継承。6. 系統既定値。
WordPress: is_front_page→HT、is_category→CTまたはLT、is_singular('post')→TPL、is_page→PT、is_search→ST、is_tag/is_archive→LT、is_404→ET。判定の競合や静的フロントページに注意。Cocoon子テーマで実装し、親テーマ変更禁止。
カテゴリ既存URLをCTとして使用する案。LTは ?view=list 、ページ送りは /page/2/?view=list の案。既存ページ送り・検索流入・canonical・リライトを調査し、互換性を検証してから確定。既存投稿URL維持。固定ページは別設計。
公式: https://developer.wordpress.org/themes/classic-themes/basics/template-hierarchy/
## 資産構成
design-system/{tokens,components,templates/{HT,CT,LT,TPL,PT,ST,ET},config,engine,mockups,tests,docs}
tokens: colors,typography,spacing,layout,advertising JSON。
components: navigation,category-tree,cards,tables,timeline,gallery,search,advertising。
config: category-mapping.json,template-registry.json,routing-rules.json。
engine: template-resolver.php,component-renderer.php。
カテゴリ設定は実ID、top/list/detail_default、inherit_parent、show_category_tree、show_category_search、layout、sidebar、advertising_profile。複数カテゴリ投稿は明示的主カテゴリまたは決定的な優先規則を定義。
## デザイン・広告・性能
バウハウス機能主義。PC CT/LT全幅、詳細本文720–960px目安、本文16px/400、表14–15px/400、見出し500–600で過度な濃色を避ける、行間1.6–1.8、余白4/8px、SVG共通化、CSS/JS必要分のみ。モバイル360–430px基準。
HTセクション間、CT案内/特集間、LT一覧間/下部、TPL自然な本文区切り、PT原則なし、ST/ET初期なし。広告と操作を分離し、寸法予約でCLS抑制。プレビューは広告プレースホルダーのみ。
既存URL維持、CTインデックス、独自性あるLTのみ個別評価、重複絞り込みcanonical/noindexを設計、パンくず、親子兄弟リンク、画像WebP/AVIF、カテゴリ集計キャッシュ。LCP≤2.5s、INP≤200ms、CLS≤0.1（実ユーザー75パーセンタイル目標）、WCAG 2.2 AA目標。ラボ測定と実測を区別。
## 実装工程・受入基準
1. 全カテゴリID・階層・記事数調査 2. 既存TPL/Cocoon調査 3. 台帳と対応表 4. トークン整備 5. resolver 6. 全カテゴリCT生成 7. CT10案 8. LT6案 9. TPL対応 10. PT5案 11. HT/ST/ET 12. 広告 13. PC/モバイル検証 14. SEO/性能 15. 個別プレビューURL 16. 承認後本番反映。
Playwright 1920/1440/768/393px、横スクロール、リンク、広告枠、固定ページ分離、カテゴリ網羅率100%、既存記事回帰テスト。各テンプレートの個別URLと各実カテゴリの対応URLを提出。35分類は既存資産再利用を含む設計総数で、全て新規開発する意味ではない。
本番変更・マージは承認後。現時点は設計案、実サイト全件調査・実装・画面検証は未実施。
管理台帳: https://docs.google.com/spreadsheets/d/1tCZUT_AYut33SRfzd3iwrqUtUmiVuW3ntfJeB7XEI-w/edit
既存CT原本: ./index.html
既存引き継ぎ: ./CLAUDE-HANDOFF.md
