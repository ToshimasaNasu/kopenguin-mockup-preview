# Sheets同期
repo rootで node design-system/scripts/sync-google-sheets.mjs はdry-run。--apply は短寿命の認可済みOAuthアクセストークン KG_SHEETS_ACCESS_TOKEN と KG_SPREADSHEET_ID が必要。対象は既存台帳A1:Hの登録行のみ、ヘッダー照合、読み戻し。行削除の残存データ処理は別途。CIはdry-runのみ。トークンをコミットしない。実認証・同期未実行。
