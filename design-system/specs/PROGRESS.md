# KG-MASTER-SPEC-01 v2.1 統合進捗管理
2026-12-15。GitHub無料限定。設計原本と開発リポジトリを区別。
[報告原本](https://github.com/ToshimasaNasu/Kopenguin_IT/issues/948#issuecomment-7703390795) / [採用版PR](https://github.com/ToshimasaNasu/Kopenguin_IT/pull/1381) / [採用仕様](../../category-top-20261214/ADOPTED-DESIGN-20261215.md)
|工程|対象|担当案|状態|Issue|残作業|
|---|---|---|---|---|---|
|P0|現行調査|Claude Code・MUSE|1,709カテゴリ・16,281記事取得報告、TPL/GA4未確認|#3 #8|実カテゴリ・TPL・URL・GA4台帳|
|P1|共通データ基盤|Claude Code|Lis20作業用複製着手報告、GitHubブランチ未確認|#3 #4|実カテゴリモデル・キャッシュ・ルーティング|
|P2|全カテゴリサマリ|Claude Code|採用SM-2・全1709件393px合格報告、実装未完了|#3|実データによる全カテゴリCT・集計|
|P3|上下7階層ナビ|Claude Code|採用案決定、全1709現在地DOM模擬一致報告、実URL検証待ち|#4 #5 #6|実データ統合・全階層到達性|
|P4|テンプレート統合|Claude Code・Codex|子テーマ実装着手報告、既存TPL/固定ページ回帰待ち|#7|既存TPL適用・広告・SEO・RWD|
|P5|独立品質検証|Codex|225条件＋1709表示合格報告、独立・1332件未確認|#7|基本1332件＋追加検証の証跡|
|P6|公開・台帳管理|MUSE|設計台帳更新、Pages未確認・開発CI障害|#2 #9|GitHub台帳生成CI成功、Pages公開未確認|
|P7|本番反映|実行担当・ユーザー|本番未実施・承認待ち|#8|全受入検証・別PR・承認・復旧手順|

## 証跡
- 開発PR #1369〜1381 全13件open、未マージ、mergeable=true（個別API照合）。#1381 [Graphics build Run #148](https://github.com/ToshimasaNasu/Kopenguin_IT/actions/runs/49315804528) failure。保存領域上限・92件削除は報告値。
- 開発報告: 1709カテゴリ、16281記事、225幅別条件、393px全1709表示合格。独立再検証なし。実URL到達、実機、キーボード、広告、CWV未確認。1332件全実行未確認。
- Lis20作業用複製の着手報告。リモートブランチ取得422。固定ページは今回対象外。第1層配色判断待ち。本番未実施。
- 設計管理CI前回 Run #6 12合格・3保留・0失敗、MkDocsビルド成功。今回改訂後CI別確認。
- 採用仕様は設計採用の記録であり本番承認ではない。担当は報告／提案を区別し、実測分母未確定のため全体進捗率なし。
