# KG-MASTER-SPEC-01 v2.0 統合進捗管理
2026-12-14 / 確認対象 c171a54676d127d22f13eee2f9adf74963b89b6e
正式管理はGitHubのみ。Google Cloud・Google API同期・有料サービスなし。旧Sheetsは参考用。

## 工程
|工程|対象|推奨担当|状態|Issue|残作業・完了条件|
|---|---|---|---|---|---|
|P0|現行調査|Claude Code・MUSE|未確認|#3 #8|実カテゴリ・TPL・URL・GA4台帳|
|P1|共通データ基盤|Claude Code|未確認|#3 #4|実カテゴリモデル・キャッシュ・ルーティング|
|P2|全カテゴリサマリ|Claude Code|設計・試作登録済|#3|実データによる全カテゴリCT・集計|
|P3|上下7階層ナビ|Claude Code|設計・試作登録済|#4 #5 #6|実データ統合・全階層到達性|
|P4|テンプレート統合|Claude Code・Codex|設計・試作登録済|#7|既存TPL適用・広告・SEO・RWD|
|P5|独立品質検証|Codex|コード登録・実行未確認|#7|基本1332件＋追加検証の証跡|
|P6|公開・台帳管理|MUSE|一部完了|#2 #9|GitHub台帳生成CI成功、Pages公開未確認|
|P7|本番反映|実行担当・ユーザー|承認待ち|#8|全受入検証・別PR・承認・復旧手順|

## 確認済み証跡
- 仕様書8件、モックアップ197案（派生含む）、基本35論理分類。
- [CI Run #6](https://github.com/ToshimasaNasu/kopenguin-mockup-preview/actions/runs/49281592541): success。SPV 12 pass / 3 pending / 0 fail。未確認はSPV-10（7仕様のテスト紐付け）、SPV-14（8仕様の承認記録）、SPV-15（8仕様の実装・検証記録）。
- [品質・CSV/JSON成果物](https://github.com/ToshimasaNasu/kopenguin-mockup-preview/actions/runs/49281592541/artifacts/16746904912)、[MkDocs成果物](https://github.com/ToshimasaNasu/kopenguin-mockup-preview/actions/runs/49281592541/artifacts/16746594804)。7日保持。
- Issue #2〜9は確認時点で全件open。設計管理CI成功はWordPress実装や1332表示検証の合格ではない。
- 各エージェントの実行・本番リポジトリ・公開HTTPは確認していない。

## 運用
各担当はIssueへ対象SHA、着手/実装/検証/承認/公開の状態、PR、結果、残件を記録。管理者は証跡がある項目のみ完了とし、次回確認時に本ファイルを更新する。P0〜P7の担当は提案、着手未確認。進捗率は実装分母未確定のため算出しない。
