# KG-MASTER-SPEC-01 v2.1 — Kopenguin.com 統合デザインシステム基本設計書
2026-12-14 / ChatGPT・Claude Code・Codex・MUSE共通参照原本
状態: 設計確定方針の統合、実装・本番承認は別工程。採用デザイン決定記録を追加。一部配色と本番承認は未確定。
## 1. 基本思想
記事の集合ではなく、専門知識を体系化したデータベースを構築する。全体像の把握（HT/CT）→比較・選択（LT）→詳細理解（TPL）を一貫させる。全カテゴリに専用サマリ、全ページ上部・下部の両方にL1〜L7展開を設置する。カテゴリ本文内ツリー・サイトマップ・下部ナビだけで上部ナビを代用しない。専門分野のデザイン差を維持し、必要情報へ最短で到達できる構造を優先。
## 2. 規範・優先順位
|仕様|版|責務|
|---|---|---|
|[DESIGN-TEMPLATE-SPEC](DESIGN-TEMPLATE-SPEC.md)|1.0|35論理分類、ルーティング、広告・SEO|
|[KG-SUM-SPEC-01](KG-SUM-SPEC-01.md)|1.1|全カテゴリの専用サマリ、SUM-01〜15|
|[KG-NAV-SPEC-01](KG-NAV-SPEC-01.md)|1.0|全子孫の到達性、NAV-01〜10|
|[KG-GNV-SPEC-01](KG-GNV-SPEC-01.md)|1.2|上部7階層必須、GNV-01〜15、GN7-01〜10|
|[KG-FT7-SPEC-01](KG-FT7-SPEC-01.md)|1.1|下部7階層必須、FT7-01〜10|
|[KG-RWD-SPEC-01](KG-RWD-SPEC-01.md)|1.0|12表示幅、全系統共通レスポンシブ・検証|
本書の統合規則→担当個別仕様の最新版→実装設定→モックアップの順。ユーザー明示の新規承認を最優先とし変更履歴を残す。個別仕様の詳細要件を省略・上書きしない。矛盾が生じたらIssueで指摘し勝手に本番仕様を変更しない。GNV v1.1がv1.0に優先する。原本・正式管理台帳はGitHub、Sheetsは任意参考台帳、モックアップは選択候補であって本番コードではない。
## 3. 情報アーキテクチャ・ページ分類
HT01 総合トップ1、CT01〜10 専門分野サマリ10、LT01〜06 一覧6、DT01〜10 論理詳細10、PT01〜05 固定5、ST01〜02 検索2、ET01 404の1（合計35）。DT→既存記事TPLの対応を実データから確定し改番しない。MAP01〜05は人間用HTML、MAP06はXML。PTの独立デザインを維持し共通上部/下部ナビのみ共有。既存カテゴリーURLはCTを基本候補、LT ?view=list とページ送りは既存canonical・リライト・流入・重複を調査後確定。既存投稿URLとカテゴリー階層を守る。複数所属は主カテゴリの明示または決定的規則。ページ種別→同系統管理者指定→属性→現カテゴリ→親継承→既定値。Cocoon子テーマに実装、親テーマ変更禁止。
## 4. 単一データ基盤・契約
WordPress category/公開post/pageがコンテンツの原本。get_terms(hide_empty=false) と get_term_link 等で正規URLを取得。カテゴリモデル: term_id,parent_id,root_id,depth,slug,name,summary_url,list_url,description,direct_post_count,descendant_post_count,template_profile,children_ids,updated_at。これは提案スキーマ、実フィールドとのマッピングは調査後確定。投稿IDで重複排除、直接所属と子孫込みを分離。多重所属による分類別集計の重複を明記。欠損を推測で補わない。循環・孤児・異常深度を検出。既存L8以降を削除せず例外台帳と導線維持。カテゴリ追加/変更/削除・投稿公開状態/所属変更時に集計・ナビキャッシュ無効化。N+1問い合わせ回避、バッチ取得、キャッシュ世代管理。上部・下部・CT・HT・MAP・検索は同一モデル/正規サマリURLを参照。デモ内別URL・固定リストの本番流用禁止。
## 5. 全カテゴリサマリ（SUM）
SUM-01概要、02統計、03情報体系マップ、04下位分類、05全階層ナビ、09代表資料、10横断検索、12新着更新、13全記事一覧を必須。06分布、07年表、08メーカー索引、11関連カテゴリ、14充実度（評価基準あり）、15広告は条件付き。末端・空カテゴリも概要と所属資料/一覧導線を提供。CT01ゲーム、02模型、03RC、04歴史、05作品、06写真、07服飾、08車両、09 IT/AI、10 DIYは分野別プロファイル。L1〜L7で情報粒度変更。代表資料は編集者指定・レビュー済み選定。数値・分類は実データから生成。
## 6. ナビゲーション統合
NAV01〜10、GNV01〜15、GN7/FT7各10案を共通コンポーネントへ整理。全ページ上部と下部の両方でL1→L7を展開。名称は個別サマリへの実HTMLリンク、別の矢印は子分類展開。親IDで分岐、親変更時に旧子孫選択を解除、任意階層から直接遷移。第1階層CTの配下全子孫への途中ページ不要導線、初期展開L2、全展開/折り畳み、検索一致祖先展開。現在地・パンくず・親兄弟関連・代表資料・検索・全記事一覧。検索は子孫カテゴリ/記事/資料、結果をページネーション。HTは全体サマリ、MAPは全カテゴリと固定ページ索引、フッターは規約・問い合わせ・上部への復帰を維持。全記事をグローバルメニューに列挙しない。サーバー生成実リンク＋JS補助、JSなし代替索引。キーボード、Escape、フォーカス復帰、aria-expanded。本文後の通常フッター、固定モバイル補助ナビは任意で本文や広告を覆わない。
## 7. ディスプレイ対応・デザイン
CSS viewportを基準に320/360/480/600/768/1024/1280/1440/1920/2560/3440/3840pxの12区分。物理解像度・OS倍率・DPR・ウィンドウ幅を別管理。5K/6K/8Kは追加検証。768未満ドリルダウン/アコーディオン、768〜1439カラム内スクロール、1440以上7カラム候補、実幅不足時は内部スクロール。画面全体横はみ出し禁止（表・図・ナビの必要な局所スクロールは許容）。HT/CT/LTカード1〜8列は上限目安、4〜32グリッドは分割単位。本文720〜960pxの読みやすい範囲（RWDでは820/880/960上限プロファイル）、本文16〜18px/400、表14〜16px/400、見出し500〜600、行間1.6〜1.8、外余白12〜64px、タッチ44px目標。本文無制限拡幅・固定右サイドバー一律化は禁止。Grid/Flexbox/Media/Container Queries、SVG・srcset/sizes、必要なCSS/JSのみ。GA4実利用解像度/viewportの調査後に優先度決定（現状暫定）。
## 8. SEO・広告・性能
既存URL・正規化・検索流入保護、CTインデックス、LTは独自性評価、絞り込み重複canonical/noindex、パンくず、内部リンク、XMLサイトマップ。広告はHT/CT区画間、LT一覧間、TPL自然な本文区切り、PT/ST/ETは原則なし。操作と広告を分離、ナビ内に広告なし、寸法予約、デモは広告プレースホルダー。WCAG2.2 AA目標。LCP≤2.5秒、INP≤200ms、CLS≤0.1は実ユーザー75パーセンタイル目標、ラボ値を別記。未計測は合格扱いしない。
## 9. 実装資産構成
design-system/{tokens,components,templates,config,engine,responsive,tests,docs}。tokens: colors/typography/spacing/layout/grid/breakpoints/display-profiles/advertising。components: category-summary,category-navigation,global-navigation,footer-navigation,breadcrumbs,sitemap,search,cards,tables,timeline,gallery,advertising。engine: template-resolver,component-renderer,category-tree-builder,category-summary-builder,category-statistics,navigation-resolver,sitemap-builder,category-cache。config: template-registry,category-mapping,routing-rules,summary-profiles,navigation-rules,global-navigation。既存実装を棚卸しして名称/ファイルの重複を解消。原則共通コードで差分を設定化。
## 10. 実装工程・責任分界（提案）
|段階|成果物|推奨担当|
|---|---|---|
|P0|現行WordPress/TPL/カテゴリ/URL/GA4調査、原本と台帳照合|Claude Code・MUSE|
|P1|実カテゴリID台帳・共通モデル・キャッシュ・ルーティング対応表|Claude Code|
|P2|SUM生成・全カテゴリCT・記事集計・一覧導線|Claude Code|
|P3|GN7/FT7共通実装・HT/MAP/ST相互リンク|Claude Code|
|P4|既存35論理分類と実TPL対応、共通RWDトークン・広告・SEO|Claude Code・Codex|
|P5|自動検証・目視・アクセシビリティ・回帰・失敗修正|Codex（独立レビュー）|
|P6|プレビュー公開・GitHub台帳更新・成果物引継ぎ|MUSE|
|P7|ユーザー承認、ステージング→段階的本番反映、ロールバック|実行担当＋ユーザー|
担当割当は提案でありエージェント起動や承認を意味しない。既存本番リポジトリと公開プレビューを混同しない。本番リポジトリへの移植は別PR、テスト・差分・復旧手順・ユーザー承認必須。PRは目的/参照仕様/テスト/スクリーンショット/URL/残課題を記録。並行作業はモジュール境界・ブランチで分離し同一ファイル競合を管理。MUSEは実測に基づく台帳同期、Codexは独立検証、ChatGPTは仕様・レビュー・指示を担当する案。
## 11. 受入・検証ゲート
実カテゴリ総数・公開URL総数を分母としサマリ設置/上部・下部設置/各L1から全子孫到達/サイトマップ網羅/横断検索対象率100%。誤分岐・循環・孤児・孤立ページ・内部リンク切れ・重複集計・画面全体横はみ出し0。既存101×12=1212件、新96件、上下7階層操作24件、基本計1332件（[matrix](responsive/viewport-matrix.json), [test](responsive/responsive.spec.mjs), [plan](responsive/TEST-PLAN.md)）。追加: 境界、DPR、倍率、回転、主要ブラウザ、全リンク/ソフト404、親変更、JSなし、キーボード、広告、スクリーンショット、既存TPL/PT回帰。コードの実行環境・既存パスを照合。現時点ではテスト未実行、実画面・公開HTTP・GA4・本番未確認。全件合格証拠または承認された例外を記録してから本番へ。
## 12. モックアップ・Issue・管理台帳
|資産|案数|入口|Issue|
|---|---:|---|---|
|基本|35|[HTML](all-35.html)|#2|
|階層ナビ|10|[HTML](nav7/index.html)|#2|
|サマリ|10|[HTML](summary/index.html)|#3|
|統合ナビ|26|[HTML](global-nav/index.html)|#4|
|上部|10|[HTML](header-nav7/index.html)|#5|
|下部|10|[HTML](footer-nav7/index.html)|#6|
|RWD|96|[HTML](responsive/index.html)|#7|
計197案（旧版・派生・表示幅別を含む。独立実装197種ではない）。135サンプルカテゴリHTML等の補助ページは案数に含めない。公開Pages応答は未確認。GitHub mainはプレビュー原本登録で本番反映ではない。Google管理台帳: https://docs.google.com/spreadsheets/d/1tCZUT_AYut33SRfzd3iwrqUtUmiVuW3ntfJeB7XEI-w/edit
## 13. 変更管理
仕様改訂時はID/版/日付/理由/影響範囲/テスト/承認を記録。本書と6個別仕様の整合を確認し、Issue・PR・台帳へリンク。完了状態は「設計」「原本登録」「実装」「テスト実行」「公開確認」「本番承認」「本番反映」を分離。未実行・未確認を完了にしない。
初版の元原本コミット: 2add92bd417ba9594ec2dd580702e761fdd37531。設計統合以外の本番変更なし。

## 無料・GitHub限定運用（ユーザー指示）
正式原本、レジストリ、Issue、PR、CI、検証証跡、ポータルをGitHub内で管理。Google Cloud、WIF、サービスアカウント、Google API認証、課金サービスは利用しない。GitHub公開リポジトリの標準ホストランナーと無料範囲の機能を使用し、有料ランナー・追加ストレージ購入を禁止。CI成果物は短期保持（7日）。Sheetsは既存の参考台帳に限定し、自動同期は廃止。必要時にGitHub生成CSVを手動インポートするが、運用必須条件ではない。既存Pages構成を保護し、公開設定が確認できるまでMkDocsはartifactとして提供する。

## 14. 採用デザイン（2026-12-15）
[採用決定記録](ADOPTED-DESIGN-20261215.md)を現行実装の規範的補足とする。SM-2/HDR-04/GN7R-07+02+08/FTA-01/LI-2/FS-3/IM-2/TO-1採用。具体色未決。対象外分類は上下ナビのみ非表示、別導線維持。最新進捗は[PROGRESS](../design-system/specs/PROGRESS.md)。旧一般案と衝突する個別選定事項はこの記録優先。既存URL・全カテゴリ専用サマリ・無料GitHub・本番承認ゲートは維持。
