import type { Translations } from './en';

const ja: Translations = {
  "app": {
    "title": "STOCKMACHINE",
    "theme": {
      "dark": "ダークモード",
      "light": "ライトモード"
    }
  },
  "navigation": {
    "dashboard": "ダッシュボード",
    "products": "製品",
    "categories": "カテゴリー",
    "racks": "ラック",
    "shelves": "棚",
    "suppliers": "Suppliers",
    "history": "履歴",
    "settings": "設定"
  },
  "auth": {
    "login": "ログイン",
    "register": "登録",
    "logout": "ログアウト",
    "email": "メールアドレス",
    "password": "パスワード",
    "name": "氏名",
    "orgName": "組織名",
    "orgNameHint": "個人として登録する場合は空白のままにしてください",
    "noAccount": "アカウントをお持ちでない方は登録してください",
    "hasAccount": "アカウントをお持ちの方はログインしてください",
    "invalidCredentials": "メールアドレスまたはパスワードが正しくありません",
    "sessionExpired": "セッションが期限切れです。再度ログインしてください。",
    "createAccount": "アカウント作成",
    "agreeStart": "アカウントを作成すると、",
    "terms": "利用規約",
    "agreeAnd": "と",
    "privacy": "プライバシーポリシー",
    "agreeEnd": "に同意したものとみなされます。",
    "linkFailed": "ページを開けませんでした。もう一度お試しください。",
    "accountType": "アカウントの種類",
    "individual": "個人",
    "individualDesc": "個人利用 — 1つの在庫",
    "organization": "組織",
    "orgDesc": "チーム向け複数拠点の在庫管理",
    "forgotPassword": "パスワードをお忘れですか？",
    "continueOffline": "オフラインで続ける",
    "error": "エラー",
    "resetRequired": "セキュリティのため、新しいパスワードを設定してください。メールでコードをお送りします。",
    "reset": {
      "title": "パスワードの再設定",
      "intro": "アカウントのメールアドレスを入力すると、再設定コードをお送りします。",
      "sendCode": "コードを送信",
      "codeSent": "そのメールアドレスのアカウントがあれば、コードを送信しました。有効期限は30分です。",
      "code": "再設定コード",
      "newPassword": "新しいパスワード",
      "confirmPassword": "新しいパスワード（確認）",
      "submit": "新しいパスワードを設定",
      "success": "パスワードを更新しました。ログインできます。",
      "mismatch": "パスワードが一致しません",
      "tooShort": "8文字以上にしてください",
      "invalidCode": "コードが無効か期限切れです",
      "resend": "新しいコードを送信",
      "failed": "問題が発生しました。もう一度お試しください。"
    },
    "verify": {
      "title": "メールアドレスを確認してください",
      "body": "確認コードを送信しました:",
      "code": "確認コード",
      "submit": "確認する",
      "resend": "新しいコードを送信",
      "sent": "新しいコードを送信しました。受信トレイをご確認ください。",
      "invalidCode": "コードが無効か期限切れです",
      "resendFailed": "新しいコードを送信できませんでした。1分待ってからもう一度お試しください。",
      "required": "先に、お送りしたコードでメールアドレスを確認してください。"
    },
    "changePassword": {
      "title": "セキュリティとパスワード",
      "currentPassword": "現在のパスワード",
      "submit": "パスワードを更新",
      "success": "パスワードを更新しました",
      "wrongCurrent": "現在のパスワードが正しくありません"
    },
    "profile": "プロフィール",
    "stayOffline": "キャンセル / オフラインのまま"
  },
  "actions": {
    "create": "作成",
    "edit": "編集",
    "delete": "削除",
    "save": "保存",
    "cancel": "キャンセル",
    "close": "閉じる",
    "confirm": "確認",
    "entry": "入庫",
    "withdrawal": "出庫",
    "import": "インポート",
    "export": "エクスポート",
    "data": "データ",
    "discard": "破棄"
  },
  "modals": {
    "deleteConfirm": "このレコードを削除しますか？",
    "import": {
      "title": "データのインポート"
    }
  },
  "messages": {
    "success": {
      "created": "レコードが正常に作成されました",
      "updated": "レコードが正常に更新されました",
      "deleted": "レコードが正常に削除されました",
      "exported": "エクスポートに成功しました"
    },
    "error": {
      "create": "レコードの作成中にエラーが発生しました",
      "update": "レコードの更新中にエラーが発生しました",
      "delete": "レコードの削除中にエラーが発生しました",
      "network": "ネットワークエラーが発生しました。再試行してください。",
      "export": "エクスポートエラー",
      "noLocation": "場所がありません",
      "permissionRequired": "許可が必要です",
      "cameraPermission": "スキャンするにはカメラの許可が必要です。"
    },
    "confirm": {
      "discard": "変更を破棄しますか？"
    },
    "info": {
      "pointCamera": "カメラをバーコードに向けてください"
    }
  },
  "common": {
    "search": "検索",
    "actions": "アクション",
    "loading": "読み込み中…",
    "noData": "データが見つかりません",
    "quantity": "数量",
    "notes": "メモ",
    "optional": "任意",
    "error": "エラー",
    "success": "完了",
    "menu": "メニュー",
    "history": "履歴",
    "settings": "設定"
  },
  "dashboard": {
    "title": "ダッシュボード",
    "totalProducts": "製品合計",
    "totalStock": "在庫合計",
    "lowStock": "在庫不足",
    "movementsToday": "本日の動き",
    "movements": "在庫推移（30日間）",
    "topProducts": "上位製品",
    "entries": "入庫",
    "withdrawals": "出庫",
    "totalValue": "総価値",
    "lowStockAlert": "在庫不足アラート",
    "totalEntries": "入庫合計",
    "totalWithdrawals": "出庫合計",
    "categoryStock": "カテゴリストック",
    "noData": "データなし",
    "recentOperations": "最近の操作"
  },
  "tables": {
    "products": {
      "title": "製品",
      "create": "製品作成",
      "edit": "製品編集",
      "delete": "製品削除",
      "columns": {
        "name": "名前",
        "category_name": "カテゴリー",
        "shelve_name": "棚",
        "rack_name": "ラック",
        "quantity": "数量",
        "description": "説明",
        "supplier_name": "サプライヤー",
        "cost_price": "原価",
        "selling_price": "販売価格",
        "min_stock": "最小在庫",
        "barcode": "バーコード"
      }
    },
    "categories": {
      "title": "カテゴリー",
      "create": "カテゴリー作成",
      "edit": "カテゴリー編集",
      "delete": "カテゴリー削除",
      "columns": {
        "id": "ID",
        "name": "名前",
        "description": "説明"
      }
    },
    "shelves": {
      "title": "棚",
      "create": "棚作成",
      "edit": "棚編集",
      "delete": "棚削除",
      "columns": {
        "id": "ID",
        "name": "名前"
      }
    },
    "racks": {
      "title": "ラック",
      "create": "ラック作成",
      "edit": "ラック編集",
      "delete": "ラック削除",
      "columns": {
        "id": "ID",
        "name": "名前",
        "shelve_name": "棚"
      }
    },
    "suppliers": {
      "title": "Suppliers",
      "create": "Create Supplier",
      "edit": "Edit Supplier",
      "delete": "Delete Supplier",
      "columns": {
        "id": "ID",
        "name": "Name",
        "contact_name": "Contact Name",
        "email": "Email",
        "phone": "Phone"
      }
    },
    "history": {
      "title": "履歴",
      "columns": {
        "created_at": "日付",
        "user": "ユーザー",
        "entity": "エンティティ",
        "operation": "操作",
        "qty_change": "数量変更",
        "notes": "メモ",
        "entity_type": "タイプ",
        "quantity_before": "前",
        "quantity_after": "後"
      }
    }
  },
  "forms": {
    "label": {
      "products": {
        "name": "名前",
        "quantity": "数量",
        "description": "説明",
        "category_name": "カテゴリー",
        "shelve_name": "棚",
        "rack_name": "ラック",
        "status": "ステータス",
        "supplier_name": "サプライヤー",
        "cost_price": "原価",
        "selling_price": "販売価格",
        "min_stock": "最小在庫",
        "lead_time_days": "リードタイム（日）",
        "barcode": "バーコード"
      },
      "categories": {
        "name": "名前",
        "description": "説明"
      },
      "shelves": {
        "name": "名前",
        "description": "説明"
      },
      "racks": {
        "name": "名前",
        "shelve_name": "棚",
        "description": "説明"
      },
      "suppliers": {
        "name": "Name",
        "contact_name": "Contact Name",
        "email": "Email",
        "phone": "Phone",
        "address": "Address"
      },
      "email": "メールアドレス",
      "password": "パスワード",
      "name": "氏名"
    },
    "placeholders": {
      "name": "名前を入力",
      "description": "説明を入力",
      "quantity": "数量を入力",
      "category": "カテゴリーを選択",
      "shelve": "棚を選択",
      "rack": "ラックを選択",
      "status": "ステータスを選択",
      "notes": "メモを入力（任意）",
      "contact_name": "Enter contact name",
      "email": "Enter email",
      "phone": "Enter phone",
      "address": "Enter address",
      "barcode": "バーコードをスキャンまたは入力",
      "supplier": "仕入先を選択"
    },
    "validation": {
      "required": "この項目は必須です"
    }
  },
  "history": {
    "title": "操作履歴",
    "operation": "操作",
    "entity": "エンティティ",
    "quantityBefore": "変更前",
    "quantityAfter": "変更後",
    "date": "日付",
    "filters": {
      "all": "すべて",
      "entry": "入庫",
      "withdrawal": "出庫",
      "product": "製品",
      "category": "カテゴリー",
      "rack": "ラック",
      "shelf": "棚"
    },
    "operations": {
      "entry": "入庫",
      "withdrawal": "出庫",
      "create": "作成",
      "update": "更新",
      "delete": "削除"
    },
    "entities": {
      "product": "商品",
      "category": "カテゴリー",
      "shelf": "棚",
      "rack": "ラック",
      "supplier": "サプライヤー",
      "status": "ステータス"
    }
  },
  "settings": {
    "userProfile": "ユーザープロフィール",
    "language": "言語",
    "appearance": "外観",
    "connection": "接続設定",
    "account": "アカウント",
    "title": "設定",
    "catalogSnapshot": "カタログスナップショット",
    "snapshotDescription": "データをバックアップ",
    "snapshotWarning": "警告",
    "exportSnapshot": "エクスポート",
    "importSnapshot": "インポート",
    "snapshotAdminOnly": "管理者のみ",
    "googleConnected": "Google 接続済み",
    "googleNotConnected": "Google 未接続",
    "connectGoogleDrive": "Google Driveに接続",
    "syncThisDevice": "このデバイスを同期",
    "restoreGoogleDrive": "Driveから復元",
    "snapshotInvalid": "無効なスナップショット",
    "googleSynced": "同期済み",
    "snapshotConfirm": "確認しますか？",
    "googleRestored": "復元済み",
    "snapshotExported": "エクスポート済み",
    "snapshotTooLarge": "サイズが大きすぎます",
    "snapshotImported": "インポート済み",
    "colorSchemes": "カラースキーム",
    "updates": "アップデート",
    "darkMode": "ダークモード",
    "lightSchemes": "ライトテーマ",
    "darkSchemes": "ダークテーマ",
    "storage": "保存先",
    "checkUpdates": "アップデートを確認"
  },
  "welcome": {
    "title": "STOCKMACHINEへようこそ",
    "subtitle": "アカウントを接続してデバイス間で在庫を同期するか、オフラインで作業を続けてください。",
    "loginBtn": "ログイン",
    "registerBtn": "オンラインで登録",
    "offlineBtn": "オフラインで続行"
  },
  "sync": {
    "online": "オンライン",
    "offline": "オフライン",
    "failed": "同期失敗",
    "rejectedTitle": "一部の変更は保存されませんでした",
    "rejectedBody": "サーバーがこれらのオフライン変更を拒否したため、キューから削除しました：",
    "unsyncedTitle": "未同期の変更",
    "unsyncedBody": "オフラインで行った {{count}} 件の変更がまだサーバーに届いていません。ログアウトするとこの端末から削除されます。必要な場合は先にエクスポートしてください。",
    "exportChanges": "変更をエクスポート"
  },
  "billing": {
    "planOnWeb": "{{plan}} プラン · プランと支払いは Web で管理",
    "opensBrowser": "ブラウザで StockMachine の Web アプリを開きます",
    "upgraded": "サブスクリプションをアップグレードしました。",
    "checkoutFailed": "決済に失敗しました",
    "checkoutError": "決済中に問題が発生しました。",
    "badResponse": "サーバーから予期しない応答がありました。"
  },
  "team": {
    "invite": "メンバーを招待"
  },
  "support": {
    "badge": "サポーター",
    "buyCoffee": "開発者にコーヒーをおごる"
  },
  "location": {
    "label": "拠点",
    "global": "全体",
    "allLocations": "全体（すべての拠点）",
    "select": "拠点を選択",
    "createNew": "新しい拠点を作成",
    "new": "新しい拠点",
    "name": "拠点名",
    "offlineLimit": "オフラインでは拠点は1つまでです。",
    "createFailed": "拠点を作成できませんでした。"
  },
  "onboarding": {
    "title": "データ同期",
    "intro": "無料プランでは、カタログを端末間で同期する場所を選べます：",
    "serverBody": "当社のサーバーに保存されます。無料プランの容量制限があります。",
    "driveBody": "ご自身のDriveに同期します。",
    "driveUnlimited": "容量無制限。",
    "recommended": "（推奨）",
    "driveOnWeb": "Google Driveとの同期はWebアプリ（stockmachine.online）で設定します。そこでサインインして許可し、同期してください。"
  },
  "invite": {
    "haveCode": "招待コードをお持ちですか？",
    "acceptTitle": "招待を承認",
    "enterCode": "6文字のコードを入力してください。",
    "code": "招待コード",
    "verify": "確認",
    "invitedTo": "{{org}}に招待されました！",
    "invalid": "招待コードが無効です",
    "title": "チームメンバーを招待",
    "body": "6文字のコードをメールで送信します。",
    "role": "役割",
    "member": "メンバー（標準アクセス）",
    "admin": "管理者（他の人を招待可能）",
    "send": "招待を送信",
    "sent": "招待を送信しました。",
    "sendFailed": "招待を送信できませんでした。"
  },
  "offlineData": {
    "title": "未保存のオフラインデータ",
    "loginBody": "ログインするとオフラインで保存したデータが置き換えられます。先にJSONバックアップを書き出しますか？",
    "registerBody": "登録するとオフラインで保存したデータが置き換えられます。先にJSONバックアップを書き出しますか？",
    "export": "バックアップを書き出す (.json)",
    "exporting": "書き出し中…",
    "discardLogin": "破棄してログイン",
    "discardRegister": "破棄して登録",
    "exported": "バックアップを保存しました：{{path}}"
  },
  "profile": {
    "offlineTitle": "オフラインです",
    "offlineBody": "ログインまたはアカウントを作成すると、在庫の同期、チーム管理、有料機能が使えます。",
    "saving": "保存中…",
    "save": "プロフィールを保存",
    "updatedLocal": "この端末のプロフィールを更新しました。",
    "updated": "プロフィールを更新しました。",
    "updateFailed": "プロフィールを更新できませんでした。",
    "eraseTitle": "ローカルデータを消去",
    "eraseBody": "この端末に保存されたすべてのデータを消去しますか？元に戻せません。",
    "eraseConfirm": "消去"
  },
  "products": {
    "limitTitle": "プランの上限に達しました",
    "limitBody": "ご利用プランの商品数の上限に達しました。追加するにはアップグレードしてください。"
  },
  "updates": {
    "notice": "お知らせ",
    "androidOnly": "アプリ内アップデートはAndroidのみ対応しています。",
    "availableTitle": "アップデートがあります",
    "availableBody": "バージョン{{version}}が利用可能です。ダウンロードしてインストールしますか？",
    "download": "ダウンロード",
    "upToDateTitle": "最新です",
    "upToDateBody": "最新バージョンをお使いです。",
    "failed": "アップデートを確認できませんでした。"
  },
  "scan": {
    "action": "バーコードをスキャン",
    "torch": "ライト",
    "notFoundTitle": "このバーコードの商品はありません",
    "notFoundBody": "{{code}} はこの拠点にありません。この番号で商品を作成しますか？",
    "create": "商品を作成",
    "openSettings": "設定を開く"
  },
  "labels": {
    "showQr": "QRコード",
    "print": "印刷 / PDFで保存",
    "printMany": "ラベルを印刷",
    "selectAll": "すべて選択",
    "printCount": "{{count}}枚のラベルを印刷"
  },
  "notifications": {
    "channel": "在庫不足のお知らせ"
  },
  "reorder": {
    "suggested": "提案する最小在庫: {{count}}（現在 {{current}}）",
    "basis": "1 日 {{use}} · リードタイム {{days}} 日 · 約 95% の確率で欠品しません",
    "apply": "適用"
  },
  "trial": {
    "daysLeft": "Pro お試し: 残り {{days}} 日",
    "lastDay": "Pro お試しの最終日です",
    "body": "終了後も無料プラン（100 商品、1 拠点）ですべてのデータを保持できます。Pro を続けるにはプランを選んでください。",
    "choose": "プランを選ぶ"
  },
  "setupChecklist": {
    "title": "はじめに",
    "progress": "{{total}}件中{{done}}件完了",
    "pro": "Pro",
    "open": "開く",
    "product": "最初の商品を追加",
    "productHint": "ここからすべてが始まります。",
    "stockEntry": "入庫を記録",
    "stockEntryHint": "入庫すると数量と在庫不足アラートが正しくなります。",
    "labels": "商品にラベルを付ける",
    "labelsHint": "商品一覧からQRラベルを印刷するか、商品にバーコードを追加します。",
    "teammate": "チームメンバーを招待",
    "teammateHint": "作業を分担しましょう。招待はプロフィールから行えます。",
    "mercadolibre": "Mercado Libreを連携",
    "mercadolibreHint": "出品の在庫を自動で同期します。"
  },
  "digest": {
    "label": "週次サマリーメール",
    "hint": "毎週月曜日：在庫不足の商品、売れ筋、在庫の動きをお知らせします。"
  },
  "usage": {
    "title": "{{plan}} の利用状況",
    "products": "商品",
    "locations": "拠点",
    "accounts": "アカウント",
    "nearLimit": "プランの上限に近づいています。追加できなくなる前にアップグレードしてください。",
    "atLimit": "プランの上限に達しました。アップグレードするまで新規追加は停止します。データは削除されません。",
    "nearLimitMax": "Maxプランの上限に近づいています。不要な項目を削除するか、容量の追加についてお問い合わせください。",
    "atLimitMax": "Maxプランの上限に達しました。新規追加は停止しています。不要な項目を削除するか、お問い合わせください。データは削除されません。",
    "seePlans": "プランを見る"
  }
};

export default ja;
