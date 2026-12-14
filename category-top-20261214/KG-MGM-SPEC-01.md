# KG-MGM-SPEC-01 v2.0 仕様書統合管理・自動化基本設計
2026-12-14。上位 KG-MASTER-SPEC-01。正式原本・管理台帳はGitHub。Sheetsは任意の過去参考台帳。既存仕様のパス・IDを維持。
## 管理体系
L0思想、L1マスター、L2個別、L3詳細、L4技術、L5実装指示、L6検証、L7運用。新規ID KG-{MASTER,PHI,ARC,TPL,SUM,NAV,GNV,FT7,RWD,TOK,CMP,MOD,ENG,ADS,SEO,PER,TST,OPS,AI,MGM}-SPEC-XX。旧DESIGN-TEMPLATE-SPEC維持。レジストリはSemVer形式に正規化し原本表記source_versionも保存。
## 状態と承認
文書draft/review/registered/approved/deprecated/archived、実装、検証、公開を別管理。承認者・日時・対象SHAを記録。本番承認は別。破壊的変更はmajor、互換追加minor、文言修正patch。PRに変更理由、影響、依存、テスト、承認。自動化は意味的矛盾を判定しきれないためAI・人間レビュー必須。
## 資産
design-system/specs/registry.json、schemas/spec-registry.schema.json、scripts/validate-specs.mjs、scripts/generate-spec-index.mjs、specs/index.html、specs/CHANGELOG.md。root AGENTS.md/CLAUDE.mdから参照。既存ファイル移動は別PR。ポータルは検索・版・原本・状態の初期HTML、将来MkDocs/Material候補、依存関係・ロードマップ・テスト・変更履歴を拡張。
## SPV-01〜15
01 ID重複、02 必須メタデータ、03 版、04 親、05 依存、06 循環、07 原本リンク、08 廃止依存、09 Issue、10 テスト、11 モックアップ、12 GitHub台帳エクスポート整合性、13 変更履歴、14 承認、15 未実装未検証。初期コードはスキーマ、ローカルパス、依存循環、廃止、承認・公開ゲート、原本版文字列、日付、未検証警告を実装。Issueの実在、外部HTTP、変更履歴の網羅性、意味的矛盾は追加実装。警告とエラーを区別。
## CI・同期
PR/pushでNode検証と索引生成、生成物をartifactで提出。初期CIはmainを自動書換えしない。GitHub内でCSV/JSONを自動生成し、登録内容と一致するか検証する。直接Sheets API同期を廃止。秘密情報を公開repoへ入れない。CIと実行結果は別管理。
## 受入
8仕様書登録、既存197案保存、全レジストリ原本・依存・版を照合、CI成功、ポータル公開HTTP、GitHub台帳出力、AI参照確認。未実施を完了扱いしない。本番リポジトリ・WordPress変更なし。

## 無料・GitHub限定運用（ユーザー指示）
正式原本、レジストリ、Issue、PR、CI、検証証跡、ポータルをGitHub内で管理。Google Cloud、WIF、サービスアカウント、Google API認証、課金サービスは利用しない。GitHub公開リポジトリの標準ホストランナーと無料範囲の機能を使用し、有料ランナー・追加ストレージ購入を禁止。CI成果物は短期保持（7日）。Sheetsは既存の参考台帳に限定し、自動同期は廃止。必要時にGitHub生成CSVを手動インポートするが、運用必須条件ではない。既存Pages構成を保護し、公開設定が確認できるまでMkDocsはartifactとして提供する。
