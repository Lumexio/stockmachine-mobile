import type { Translations } from './en';

const ru: Translations = {
  "app": {
    "title": "STOCKMACHINE",
    "theme": {
      "dark": "Тёмная тема",
      "light": "Светлая тема"
    }
  },
  "navigation": {
    "dashboard": "Панель",
    "products": "Товары",
    "categories": "Категории",
    "racks": "Стеллажи",
    "shelves": "Полки",
    "suppliers": "Suppliers",
    "history": "История",
    "settings": "Настройки"
  },
  "auth": {
    "login": "Войти",
    "register": "Зарегистрироваться",
    "logout": "Выйти",
    "email": "Электронная почта",
    "password": "Пароль",
    "name": "Полное имя",
    "orgName": "Название организации",
    "orgNameHint": "Оставьте пустым для регистрации как физическое лицо",
    "noAccount": "Нет аккаунта? Зарегистрироваться",
    "hasAccount": "Уже есть аккаунт? Войти",
    "invalidCredentials": "Неверный email или пароль",
    "sessionExpired": "Сессия истекла. Пожалуйста, войдите снова.",
    "createAccount": "Создать аккаунт",
    "agreeStart": "Создавая аккаунт, вы принимаете ",
    "terms": "Условия использования",
    "agreeAnd": " и ",
    "privacy": "Политику конфиденциальности",
    "agreeEnd": ".",
    "linkFailed": "Не удалось открыть страницу. Попробуйте ещё раз.",
    "accountType": "Тип аккаунта",
    "individual": "Физическое лицо",
    "individualDesc": "Личное использование — один склад",
    "organization": "Организация",
    "orgDesc": "Многоуровневый склад для команд",
    "forgotPassword": "Забыли пароль?",
    "continueOffline": "Продолжить оффлайн",
    "error": "Ошибка",
    "resetRequired": "В целях безопасности задайте новый пароль. Мы отправим код на вашу почту.",
    "reset": {
      "title": "Сброс пароля",
      "intro": "Введите email вашей учётной записи, и мы отправим код для сброса.",
      "sendCode": "Отправить код",
      "codeSent": "Если у этого email есть учётная запись, мы отправили на него код. Он действует 30 минут.",
      "code": "Код сброса",
      "newPassword": "Новый пароль",
      "confirmPassword": "Подтвердите новый пароль",
      "submit": "Сохранить новый пароль",
      "success": "Пароль обновлён. Теперь вы можете войти.",
      "mismatch": "Пароли не совпадают",
      "tooShort": "Используйте не менее 8 символов",
      "invalidCode": "Неверный или просроченный код",
      "resend": "Отправить новый код",
      "failed": "Что-то пошло не так. Попробуйте ещё раз."
    },
    "verify": {
      "title": "Подтвердите email",
      "body": "Мы отправили код подтверждения на",
      "code": "Код подтверждения",
      "submit": "Подтвердить",
      "resend": "Отправить новый код",
      "sent": "Новый код уже в пути. Проверьте почту.",
      "invalidCode": "Неверный или просроченный код",
      "resendFailed": "Не удалось отправить новый код. Подождите минуту и попробуйте снова.",
      "required": "Сначала подтвердите email с помощью кода, который мы вам отправили."
    },
    "changePassword": {
      "title": "Безопасность и пароль",
      "currentPassword": "Текущий пароль",
      "submit": "Обновить пароль",
      "success": "Пароль успешно обновлён",
      "wrongCurrent": "Текущий пароль неверен"
    },
    "profile": "Профиль",
    "stayOffline": "Отмена / остаться офлайн"
  },
  "actions": {
    "create": "Создать",
    "edit": "Редактировать",
    "delete": "Удалить",
    "save": "Сохранить",
    "cancel": "Отмена",
    "close": "Закрыть",
    "confirm": "Подтвердить",
    "entry": "Приход",
    "withdrawal": "Расход",
    "import": "Импорт",
    "export": "Экспорт",
    "data": "Данные",
    "discard": "Отменить"
  },
  "modals": {
    "deleteConfirm": "Вы хотите удалить эту запись?",
    "import": {
      "title": "Импорт данных"
    }
  },
  "messages": {
    "success": {
      "created": "Запись успешно создана",
      "updated": "Запись успешно обновлена",
      "deleted": "Запись успешно удалена",
      "exported": "Успешно экспортировано"
    },
    "error": {
      "create": "Ошибка при создании записи",
      "update": "Ошибка при обновлении записи",
      "delete": "Ошибка при удалении записи",
      "network": "Ошибка сети. Пожалуйста, попробуйте снова.",
      "export": "Ошибка экспорта",
      "noLocation": "Нет локации",
      "permissionRequired": "Требуется разрешение",
      "cameraPermission": "Для сканирования требуется разрешение на использование камеры."
    },
    "confirm": {
      "discard": "Отменить изменения?"
    },
    "info": {
      "pointCamera": "Наведите камеру на штрихкод"
    }
  },
  "common": {
    "search": "Поиск",
    "actions": "Действия",
    "loading": "Загрузка…",
    "noData": "Данные не найдены",
    "quantity": "Количество",
    "notes": "Заметки",
    "optional": "необязательно",
    "error": "Ошибка",
    "success": "Готово",
    "menu": "Меню",
    "history": "История",
    "settings": "Настройки"
  },
  "dashboard": {
    "title": "Панель",
    "totalProducts": "Всего товаров",
    "totalStock": "Общий склад",
    "lowStock": "Мало на складе",
    "movementsToday": "Движений сегодня",
    "movements": "Движение склада (30 дней)",
    "topProducts": "Топ товаров",
    "entries": "Приходы",
    "withdrawals": "Расходы",
    "totalValue": "Общая стоимость",
    "lowStockAlert": "Оповещение о низком запасе",
    "totalEntries": "Всего приходов",
    "totalWithdrawals": "Всего расходов",
    "categoryStock": "Запас категории",
    "noData": "Нет данных",
    "recentOperations": "Последние операции"
  },
  "tables": {
    "products": {
      "title": "Товары",
      "create": "Создать товар",
      "edit": "Редактировать товар",
      "delete": "Удалить товар",
      "columns": {
        "name": "Название",
        "category_name": "Категория",
        "shelve_name": "Полка",
        "rack_name": "Стеллаж",
        "quantity": "Количество",
        "description": "Описание",
        "supplier_name": "Поставщик",
        "cost_price": "Себестоимость",
        "selling_price": "Цена продажи",
        "min_stock": "Мин. запас",
        "barcode": "Штрихкод"
      }
    },
    "categories": {
      "title": "Категории",
      "create": "Создать категорию",
      "edit": "Редактировать категорию",
      "delete": "Удалить категорию",
      "columns": {
        "id": "ID",
        "name": "Название",
        "description": "Описание"
      }
    },
    "shelves": {
      "title": "Полки",
      "create": "Создать полку",
      "edit": "Редактировать полку",
      "delete": "Удалить полку",
      "columns": {
        "id": "ID",
        "name": "Название"
      }
    },
    "racks": {
      "title": "Стеллажи",
      "create": "Создать стеллаж",
      "edit": "Редактировать стеллаж",
      "delete": "Удалить стеллаж",
      "columns": {
        "id": "ID",
        "name": "Название",
        "shelve_name": "Полка"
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
      "title": "История",
      "columns": {
        "created_at": "Дата",
        "user": "Пользователь",
        "entity": "Сущность",
        "operation": "Операция",
        "qty_change": "Изменение кол-ва",
        "notes": "Заметки",
        "entity_type": "Тип",
        "quantity_before": "До",
        "quantity_after": "После"
      }
    }
  },
  "forms": {
    "label": {
      "products": {
        "name": "Название",
        "quantity": "Количество",
        "description": "Описание",
        "category_name": "Категория",
        "shelve_name": "Полка",
        "rack_name": "Стеллаж",
        "status": "Статус",
        "supplier_name": "Поставщик",
        "cost_price": "Себестоимость",
        "selling_price": "Цена продажи",
        "min_stock": "Мин. запас",
        "lead_time_days": "Срок поставки (дней)",
        "barcode": "Штрихкод"
      },
      "categories": {
        "name": "Название",
        "description": "Описание"
      },
      "shelves": {
        "name": "Название",
        "description": "Описание"
      },
      "racks": {
        "name": "Название",
        "shelve_name": "Полка",
        "description": "Описание"
      },
      "suppliers": {
        "name": "Name",
        "contact_name": "Contact Name",
        "email": "Email",
        "phone": "Phone",
        "address": "Address"
      },
      "email": "Электронная почта",
      "password": "Пароль",
      "name": "Полное имя"
    },
    "placeholders": {
      "name": "Введите название",
      "description": "Введите описание",
      "quantity": "Введите количество",
      "category": "Выберите категорию",
      "shelve": "Выберите полку",
      "rack": "Выберите стеллаж",
      "status": "Выберите статус",
      "notes": "Введите заметки (необязательно)",
      "contact_name": "Enter contact name",
      "email": "Enter email",
      "phone": "Enter phone",
      "address": "Enter address",
      "barcode": "Отсканируйте или введите штрихкод",
      "supplier": "Выберите поставщика"
    },
    "validation": {
      "required": "Это поле обязательно"
    }
  },
  "history": {
    "title": "История операций",
    "operation": "Операция",
    "entity": "Сущность",
    "quantityBefore": "До",
    "quantityAfter": "После",
    "date": "Дата",
    "filters": {
      "all": "Все",
      "entry": "Приходы",
      "withdrawal": "Расходы",
      "product": "Товары",
      "category": "Категории",
      "rack": "Стеллажи",
      "shelf": "Полки"
    },
    "operations": {
      "entry": "Приход",
      "withdrawal": "Расход",
      "create": "Создано",
      "update": "Изменено",
      "delete": "Удалено"
    },
    "entities": {
      "product": "Товар",
      "category": "Категория",
      "shelf": "Полка",
      "rack": "Стеллаж",
      "supplier": "Поставщик",
      "status": "Статус"
    }
  },
  "settings": {
    "userProfile": "Профиль пользователя",
    "language": "Язык",
    "appearance": "Внешний вид",
    "connection": "Подключение",
    "account": "Аккаунт",
    "title": "Настройки",
    "catalogSnapshot": "Снимок каталога",
    "snapshotDescription": "Резервное копирование",
    "snapshotWarning": "Внимание",
    "exportSnapshot": "Экспорт",
    "importSnapshot": "Импорт",
    "snapshotAdminOnly": "Только администратор",
    "googleConnected": "Google подключен",
    "googleNotConnected": "Google не подключен",
    "connectGoogleDrive": "Подключить Google Drive",
    "syncThisDevice": "Синхронизировать это устр.",
    "restoreGoogleDrive": "Восстановить из Drive",
    "snapshotInvalid": "Недействительный снимок",
    "googleSynced": "Синхронизировано",
    "snapshotConfirm": "Подтвердить?",
    "googleRestored": "Восстановлено",
    "snapshotExported": "Экспортировано",
    "snapshotTooLarge": "Слишком большой снимок",
    "snapshotImported": "Импортировано",
    "colorSchemes": "Цветовые схемы",
    "updates": "Обновления",
    "darkMode": "Тёмная тема",
    "lightSchemes": "Светлые темы",
    "darkSchemes": "Тёмные темы",
    "storage": "Хранилище",
    "checkUpdates": "Проверить обновления"
  },
  "welcome": {
    "title": "Добро пожаловать в STOCKMACHINE",
    "subtitle": "Подключите аккаунт для синхронизации инвентаря между устройствами или продолжите работу оффлайн.",
    "loginBtn": "Войти",
    "registerBtn": "Зарегистрироваться онлайн",
    "offlineBtn": "Продолжить оффлайн"
  },
  "sync": {
    "online": "В сети",
    "offline": "Не в сети",
    "failed": "Ошибка синх",
    "rejectedTitle": "Некоторые изменения не сохранены",
    "rejectedBody": "Сервер отклонил эти офлайн-изменения, поэтому они удалены из очереди:",
    "unsyncedTitle": "Несинхронизированные изменения",
    "unsyncedBody": "Изменения, сделанные офлайн ({{count}}), не дошли до сервера. При выходе они будут удалены с этого устройства. Если нужна копия, сначала экспортируйте их.",
    "exportChanges": "Экспортировать изменения"
  },
  "billing": {
    "planOnWeb": "Тариф {{plan}} · Управление тарифом и оплатой в веб-версии",
    "opensBrowser": "Открывает веб-версию StockMachine в браузере",
    "upgraded": "Подписка обновлена.",
    "checkoutFailed": "Оплата не прошла",
    "checkoutError": "Во время оплаты произошла ошибка.",
    "badResponse": "Сервер вернул неожиданный ответ."
  },
  "team": {
    "invite": "Пригласить участника"
  },
  "support": {
    "badge": "Supporter",
    "buyCoffee": "Угостить разработчика кофе"
  },
  "location": {
    "label": "Локация",
    "global": "Все",
    "allLocations": "Все локации",
    "select": "Выберите локацию",
    "createNew": "Создать локацию",
    "new": "Новая локация",
    "name": "Название локации",
    "offlineLimit": "Без интернета доступна только 1 локация.",
    "createFailed": "Не удалось создать локацию."
  },
  "onboarding": {
    "title": "Синхронизация данных",
    "intro": "На бесплатном тарифе выберите, где синхронизировать каталог между устройствами:",
    "serverBody": "Хранится на наших серверах. Действуют ограничения бесплатного тарифа.",
    "driveBody": "Синхронизация с вашим Диском.",
    "driveUnlimited": "Без ограничений по объёму.",
    "recommended": "(Рекомендуется)",
    "driveOnWeb": "Синхронизация с Google Диском настраивается в веб-приложении (stockmachine.online). Войдите там, чтобы разрешить доступ и синхронизировать."
  },
  "invite": {
    "haveCode": "Есть код приглашения?",
    "acceptTitle": "Принять приглашение",
    "enterCode": "Введите 6-значный код.",
    "code": "Код приглашения",
    "verify": "Проверить",
    "invitedTo": "Приглашение в {{org}}!",
    "invalid": "Неверный код приглашения",
    "title": "Пригласить участника",
    "body": "Мы отправим 6-значный код по почте.",
    "role": "Роль",
    "member": "Участник (обычный доступ)",
    "admin": "Администратор (может приглашать)",
    "send": "Отправить приглашение",
    "sent": "Приглашение отправлено.",
    "sendFailed": "Не удалось отправить приглашение."
  },
  "offlineData": {
    "title": "Несохранённые офлайн-данные",
    "loginBody": "Вход заменит данные, сохранённые офлайн. Сначала экспортировать резервную копию JSON?",
    "registerBody": "Регистрация заменит данные, сохранённые офлайн. Сначала экспортировать резервную копию JSON?",
    "export": "Экспорт резервной копии (.json)",
    "exporting": "Экспорт…",
    "discardLogin": "Удалить и войти",
    "discardRegister": "Удалить и зарегистрироваться",
    "exported": "Резервная копия сохранена: {{path}}"
  },
  "profile": {
    "offlineTitle": "Вы офлайн",
    "offlineBody": "Войдите или создайте аккаунт, чтобы синхронизировать склад, управлять командой и пользоваться платными функциями.",
    "saving": "Сохранение…",
    "save": "Сохранить профиль",
    "updatedLocal": "Профиль обновлён на этом устройстве.",
    "updated": "Профиль обновлён.",
    "updateFailed": "Не удалось обновить профиль.",
    "eraseTitle": "Стереть локальные данные",
    "eraseBody": "Стереть все данные на этом устройстве? Это нельзя отменить.",
    "eraseConfirm": "Стереть"
  },
  "products": {
    "limitTitle": "Достигнут лимит тарифа",
    "limitBody": "Достигнут лимит товаров по тарифу. Перейдите на другой тариф, чтобы добавить ещё."
  },
  "updates": {
    "notice": "Уведомление",
    "androidOnly": "Обновления в приложении доступны только на Android.",
    "availableTitle": "Доступно обновление",
    "availableBody": "Доступна версия {{version}}. Скачать и установить?",
    "download": "Скачать",
    "upToDateTitle": "Обновлений нет",
    "upToDateBody": "У вас последняя версия.",
    "failed": "Не удалось проверить обновления."
  },
  "scan": {
    "action": "Сканировать штрихкод",
    "torch": "Фонарик",
    "notFoundTitle": "Нет товара с этим штрихкодом",
    "notFoundBody": "{{code}} нет в этой локации. Создать товар с этим кодом?",
    "create": "Создать товар",
    "openSettings": "Открыть настройки"
  },
  "labels": {
    "showQr": "QR-код",
    "print": "Печать / Сохранить в PDF",
    "printMany": "Печать этикеток",
    "selectAll": "Выбрать все",
    "printCount": "Печать этикеток: {{count}}"
  },
  "notifications": {
    "channel": "Оповещения о нехватке"
  },
  "reorder": {
    "suggested": "Рекомендуемый минимум: {{count}} (сейчас {{current}})",
    "basis": "{{use}} в день · поставка {{days}} дн. · около 95% вероятности не остаться без товара",
    "apply": "Применить"
  },
  "trial": {
    "daysLeft": "Пробный Pro: осталось дней — {{days}}",
    "lastDay": "Последний день пробного Pro",
    "body": "После окончания все данные сохранятся на бесплатном тарифе (100 товаров, 1 точка). Выберите тариф, чтобы остаться на Pro.",
    "choose": "Выбрать тариф"
  },
  "setupChecklist": {
    "title": "Начало работы",
    "progress": "Готово {{done}} из {{total}}",
    "pro": "Pro",
    "open": "Перейти",
    "product": "Добавьте первый товар",
    "productHint": "С этого начинается всё остальное.",
    "stockEntry": "Оформите приход",
    "stockEntryHint": "Оприходуйте товар, чтобы количества и оповещения о низком остатке были верными.",
    "labels": "Пометьте товары",
    "labelsHint": "Напечатайте QR-этикетки из списка товаров или добавьте товару штрихкод.",
    "teammate": "Пригласите коллегу",
    "teammateHint": "Разделите работу. Приглашения находятся в профиле.",
    "mercadolibre": "Подключите Mercado Libre",
    "mercadolibreHint": "Остатки в объявлениях будут синхронизироваться автоматически."
  },
  "digest": {
    "label": "Еженедельная сводка на почту",
    "hint": "Каждый понедельник: что заканчивается, лидеры продаж и движение остатков."
  },
  "usage": {
    "title": "Использование: {{plan}}",
    "products": "Товары",
    "locations": "Точки",
    "accounts": "Аккаунты",
    "nearLimit": "Вы близки к лимиту тарифа. Перейдите на тариф выше, пока добавление не остановилось.",
    "atLimit": "Лимит тарифа достигнут: добавление приостановлено до смены тарифа. Ничего не удаляется.",
    "nearLimitMax": "Вы близки к лимиту тарифа Max. Удалите ненужные позиции или свяжитесь с нами, чтобы получить больше места.",
    "atLimitMax": "Лимит тарифа Max достигнут: добавление приостановлено. Удалите ненужные позиции или свяжитесь с нами. Ничего не удаляется.",
    "seePlans": "Посмотреть тарифы"
  }
};

export default ru;
