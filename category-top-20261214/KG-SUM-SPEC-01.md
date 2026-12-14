# KG-SUM-SPEC-01 — カテゴリサマリ画面基本設計 v1.1
2026-12-14 / Kopenguin.com
## 最上位設計思想
すべてのカテゴリに、配下の知識体系・情報の全体像を確認できる専用サマリを必ず設置。新着記事一覧で代用しない。全体像把握→比較・選択（LT）→詳細理解（既存TPL）。固定ページPTは独立。KG-NAV-SPEC-01の上位方針とする。
## 共通コンポーネント
|ID|名称|必須性|
|---|---|---|
|SUM-01|カテゴリ概要|必須|
|SUM-02|統計サマリ|必須|
|SUM-03|情報体系マップ|必須|
|SUM-04|サブカテゴリ一覧|必須|
|SUM-05|全階層ナビ|必須|
|SUM-06|情報分布グラフ|条件付き|
|SUM-07|年表|条件付き|
|SUM-08|メーカー索引|条件付き|
|SUM-09|代表資料|必須|
|SUM-10|横断検索|必須|
|SUM-11|関連カテゴリ|条件付き|
|SUM-12|新着・更新|必須|
|SUM-13|全記事一覧リンク|必須|
|SUM-14|情報充実度|条件付き、評価基準定義時のみ|
|SUM-15|広告領域|条件付き|
## CTプロファイル
CT-01ゲーム: 製品・世代・系譜・分布。CT-02模型: メーカー/スケール/シリーズのマトリクス。CT-03 RC: 駆動方式・部品・技術構成図。CT-04歴史/ミリタリー: 時代・地域・年表。CT-05アニメ/マンガ: 作品・年代・ジャンル索引。CT-06写真: メーカー・機種・撮影技法・ギャラリー。CT-07ファッション: ブランド・年代・スタイル。CT-08車両: メーカー・車種・仕様比較。CT-09 IT/AI: 技術体系・技術スタック。CT-10 DIY: 目的・材料・工具・工程。
L1 全体マップ・統計・7階層ナビ、L2大分類構成、L3メーカー/年代/種類、L4シリーズ、L5専門資料体系、L6テーマ比較、L7所属記事全体。末端・空カテゴリも概要と直接所属記事/一覧導線を用意。L8以降の既存分類は消さない。
## データ・実装
WordPress実カテゴリID・親子・公開記事・メタデータを取得。直接所属と子孫込み件数を分離し投稿IDで重複排除。未登録属性・記事数は推測せず未分類/未接続/非表示。概要と代表資料は編集者登録またはレビュー済み生成・選定。分布は定義済み属性のみ集計し、多重所属を明記。カテゴリ/投稿更新でキャッシュ無効化。サーバーHTML実リンク、JS補助、横断検索、7階層到達、アクセシビリティ、既存URL/TPL維持。共通資産再利用、固定右サイドバー前提なし。広告は操作と分離、寸法予約。
components/category-summary/{summary-header.php,summary-statistics.php,summary-map.php,summary-distribution.php,summary-timeline.php,summary-index.php,summary-featured.php,summary.css}
engine/{category-summary-builder.php,category-statistics.php,category-tree-builder.php,category-cache.php,template-resolver.php}
config/{summary-profiles.json,category-mapping.json,navigation-rules.json}
## 受入基準
全実カテゴリのサマリ設置率・下位カテゴリ網羅率・L7到達率・集計正確性100%、リンク切れ・重複集計・モバイル横はみ出し0。CLS≤0.1、LCP≤2.5s、INP≤200ms（実ユーザー75パーセンタイル目標）。PC/スマホ実画面・全操作・既存TPL/PT回帰テスト。
## 成果物・状況
全実カテゴリ台帳、15共通コンポーネント、生成エンジン、プロファイル、CT10案、公開プレビューURL、検証結果、PR、Google Sheets更新。HTMLはサンプルデータであり実画面検証・実カテゴリ連携・本番反映は未実施。
原本: ./summary/index.html / ./summary/CT-01.html〜CT-10.html
関連: ./KG-NAV-SPEC-01.md, ./DESIGN-TEMPLATE-SPEC.md
本番変更は検証・ユーザー承認後。

## 採用仕様 2026-12-15
[採用決定記録](ADOPTED-DESIGN-20261215.md)のSM-2、SUMバッジ非表示、IM-2/TO-1を適用。代表資料のレビュー、条件付きSUM08/14/15、実データ統合と狭幅表示を検証。