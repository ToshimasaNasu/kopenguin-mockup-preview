# KG-MGM-SPEC-01 v1.0 仕様書統合管理・自動化基本設計
2026-12-14。上位 KG-MASTER-SPEC-01。正式原本はGitHub、Sheetsは派生台帳。既存仕様のパス・IDを維持。
## 管理体系
L0思想、L1マスター、L2個別、L3詳細、L4技術、L5実装指示、L6検証、L7運用。新規ID KG-{MASTER,PHI,ARC,TPL,SUM,NAV,GNV,FT7,RWD,TOK,CMP,MOD,ENG,ADS,SEO,PER,TST,OPS,AI,MGM}-SPEC-XX。旧DESIGN-TEMPLATE-SPEC維持。レジストリはSemVer形式に正規化し原本表記source_versionも保存。
## 状態と承認
文書draft/review/registered/approved/deprecated/archived、実装、検証、公開を別管理。承認者・日時・対象SHAを記録。本番承認は別。破壊的変更はmajor、互換追加minor、文言修正patch。PRに変更理由、影響、依存、テスト、承認。自動化は意味的矛盾を判定しきれないためAI・人間レビュー必須。
## 資産
design-system/specs/registry.json、schemas/spec-registry.schema.json、scripts/validate-specs.mjs、scripts/generate-spec-index.mjs、specs/index.html、specs/CHANGELOG.md。root AGENTS.md/CLAUDE.mdから参照。既存ファイル移動は別PR。ポータルは検索・版・原本・状態の初期HTML、将来MkDocs/Material候補、依存関係・ロードマップ・テスト・変更履歴を拡張。
## SPV-01〜15
01 ID重複、02 必須メタデータ、03 版、04 親、05 依存、06 循環、07 原本リンク、08 廃止依存、09 Issue、10 テスト、11 モックアップ、12 Sheets同期、13 変更履歴、14 承認、15 未実装未検証。初期コードはスキーマ、ローカルパス、依存循環、廃止、承認・公開ゲート、原本版文字列、日付、未検証警告を実装。Issueの実在、外部HTTP、変更履歴の網羅性、同期・意味的矛盾は追加実装。警告とエラーを区別。
## CI・同期
PR/pushでNode検証と索引生成、生成物をartifactで提出。初期CIはmainを自動書換えしない。Sheets同期は認可済みサービスアカウントまたは承認された連携、対象範囲限定、差分・dry-run・読み戻し・SHA・時刻・失敗を記録。秘密情報を公開repoへ入れない。同期は未実装。初期台帳は接続済みSheets APIで追記する。CIと実行結果は別管理。
## 受入
8仕様書登録、既存197案保存、全レジストリ原本・依存・版を照合、CI成功、ポータル公開HTTP、Sheets同期、AI参照確認。未実施を完了扱いしない。本番リポジトリ・WordPress変更なし。
