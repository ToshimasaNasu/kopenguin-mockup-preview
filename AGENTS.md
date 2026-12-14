# Repository agent instructions
作業開始時に design-system/specs/registry.json と category-top-20261214/KG-MASTER-SPEC-01.md、KG-MGM-SPEC-01.md を読む。対象仕様の最新版、依存、コミット、Issueを確認。既存仕様パス・URLを維持。変更はPRで仕様・レジストリ・変更履歴・テストを整合。承認・実装・検証・公開を分ける。未確認を完了扱いしない。公開プレビューと本番を混同しない。本番反映は別承認。Claude Code / Codex / MUSE 共通。

## 無料・GitHub限定運用（ユーザー指示）
正式原本、レジストリ、Issue、PR、CI、検証証跡、ポータルをGitHub内で管理。Google Cloud、WIF、サービスアカウント、Google API認証、課金サービスは利用しない。GitHub公開リポジトリの標準ホストランナーと無料範囲の機能を使用し、有料ランナー・追加ストレージ購入を禁止。CI成果物は短期保持（7日）。Sheetsは既存の参考台帳に限定し、自動同期は廃止。必要時にGitHub生成CSVを手動インポートするが、運用必須条件ではない。既存Pages構成を保護し、公開設定が確認できるまでMkDocsはartifactとして提供する。
