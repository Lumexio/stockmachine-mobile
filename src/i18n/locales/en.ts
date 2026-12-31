const en = {
  "app": {
    "title": "STOCKMACHINE",
    "theme": {
      "dark": "Dark Mode",
      "light": "Light Mode"
    }
  },
  "navigation": {
    "dashboard": "Dashboard",
    "products": "Products",
    "categories": "Categories",
    "racks": "Racks",
    "shelves": "Shelves",
    "suppliers": "Suppliers",
    "history": "History",
    "settings": "Settings"
  },
  "auth": {
    "login": "Log In",
    "register": "Register",
    "logout": "Log Out",
    "email": "Email",
    "password": "Password",
    "name": "Full Name",
    "orgName": "Organization Name",
    "orgNameHint": "Leave blank to sign up as an individual",
    "noAccount": "Don't have an account? Register",
    "hasAccount": "Already have an account? Log In",
    "invalidCredentials": "Invalid email or password",
    "sessionExpired": "Session expired. Please log in again.",
    "createAccount": "Create Account",
    "agreeStart": "By creating an account you accept the ",
    "terms": "Terms of Service",
    "agreeAnd": " and the ",
    "privacy": "Privacy Policy",
    "agreeEnd": ".",
    "linkFailed": "Couldn't open the page. Try again.",
    "accountType": "Account Type",
    "individual": "Individual",
    "individualDesc": "Personal use — one inventory",
    "organization": "Organization",
    "orgDesc": "Multi-location inventory for teams",
    "forgotPassword": "Forgot password?",
    "continueOffline": "Continue Offline",
    "error": "Error",
    "resetRequired": "For security, please set a new password. We'll email you a code.",
    "reset": {
      "title": "Reset password",
      "intro": "Enter your account email and we'll send you a reset code.",
      "sendCode": "Send code",
      "codeSent": "If that email has an account, we sent it a code. It expires in 30 minutes.",
      "code": "Reset code",
      "newPassword": "New password",
      "confirmPassword": "Confirm new password",
      "submit": "Set new password",
      "success": "Password updated. You can log in now.",
      "mismatch": "Passwords do not match",
      "tooShort": "Use at least 8 characters",
      "invalidCode": "Invalid or expired code",
      "resend": "Send a new code",
      "failed": "Something went wrong. Try again."
    },
    "verify": {
      "title": "Confirm your email",
      "body": "We sent a confirmation code to",
      "code": "Confirmation code",
      "submit": "Confirm",
      "resend": "Send a new code",
      "sent": "A new code is on its way. Check your inbox.",
      "invalidCode": "Invalid or expired code",
      "resendFailed": "Couldn't send a new code. Wait a minute and try again.",
      "required": "Confirm your email first, using the code we sent you."
    },
    "changePassword": {
      "title": "Security & Password",
      "currentPassword": "Current password",
      "submit": "Update password",
      "success": "Password updated successfully",
      "wrongCurrent": "Current password is incorrect"
    },
    "profile": "Profile",
    "stayOffline": "Cancel / stay offline"
  },
  "actions": {
    "create": "Create",
    "edit": "Edit",
    "delete": "Delete",
    "save": "Save",
    "cancel": "Cancel",
    "close": "Close",
    "confirm": "Confirm",
    "entry": "Stock Entry",
    "withdrawal": "Stock Withdrawal",
    "import": "Import",
    "export": "Export",
    "data": "Data",
    "discard": "Discard"
  },
  "modals": {
    "deleteConfirm": "Do you want to delete this record?",
    "import": {
      "title": "Import Data"
    }
  },
  "messages": {
    "success": {
      "created": "Record created successfully",
      "updated": "Record updated successfully",
      "deleted": "Record deleted successfully",
      "exported": "Exported successfully"
    },
    "error": {
      "create": "Error creating record",
      "update": "Error updating record",
      "delete": "Error deleting record",
      "network": "Network error. Please try again.",
      "export": "Error exporting",
      "noLocation": "No location",
      "permissionRequired": "Permission required",
      "cameraPermission": "Camera permission is needed to scan barcodes."
    },
    "info": {
      "pointCamera": "Point camera at barcode"
    },
    "confirm": {
      "discard": "Discard changes?"
    }
  },
  "common": {
    "search": "Search",
    "actions": "Actions",
    "loading": "Loading…",
    "noData": "No data found",
    "quantity": "Quantity",
    "notes": "Notes",
    "optional": "optional",
    "error": "Error",
    "success": "Done",
    "menu": "Menu",
    "history": "History",
    "settings": "Settings"
  },
  "dashboard": {
    "title": "Dashboard",
    "totalProducts": "Total Products",
    "totalStock": "Total Stock",
    "lowStock": "Low Stock",
    "movementsToday": "Movements Today",
    "movements": "Stock Movements (30 days)",
    "topProducts": "Top Products",
    "entries": "Entries",
    "withdrawals": "Withdrawals",
    "totalValue": "Total Value",
    "lowStockAlert": "Low Stock Alert",
    "totalEntries": "Total Entries",
    "totalWithdrawals": "Total Withdrawals",
    "categoryStock": "Category Stock",
    "noData": "No Data Available",
    "recentOperations": "Recent Operations"
  },
  "tables": {
    "products": {
      "title": "Products",
      "create": "Create Product",
      "edit": "Edit Product",
      "delete": "Delete Product",
      "columns": {
        "name": "Name",
        "barcode": "Barcode",
        "category_name": "Category",
        "shelve_name": "Shelve",
        "rack_name": "Rack",
        "quantity": "Quantity",
        "description": "Description",
        "supplier_name": "Supplier",
        "cost_price": "Cost Price",
        "selling_price": "Selling Price",
        "min_stock": "Min Stock"
      }
    },
    "categories": {
      "title": "Categories",
      "create": "Create Category",
      "edit": "Edit Category",
      "delete": "Delete Category",
      "columns": {
        "id": "ID",
        "name": "Name",
        "description": "Description"
      }
    },
    "shelves": {
      "title": "Shelves",
      "create": "Create Shelve",
      "edit": "Edit Shelve",
      "delete": "Delete Shelve",
      "columns": {
        "id": "ID",
        "name": "Name"
      }
    },
    "racks": {
      "title": "Racks",
      "create": "Create Rack",
      "edit": "Edit Rack",
      "delete": "Delete Rack",
      "columns": {
        "id": "ID",
        "name": "Name",
        "shelve_name": "Shelve"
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
      "title": "History",
      "columns": {
        "created_at": "Date",
        "user": "User",
        "entity": "Entity",
        "operation": "Operation",
        "qty_change": "Qty Change",
        "notes": "Notes",
        "entity_type": "Type",
        "quantity_before": "Before",
        "quantity_after": "After"
      }
    }
  },
  "forms": {
    "label": {
      "products": {
        "name": "Name",
        "barcode": "Barcode",
        "quantity": "Quantity",
        "description": "Description",
        "category_name": "Category",
        "shelve_name": "Shelve",
        "rack_name": "Rack",
        "status": "Status",
        "supplier_name": "Supplier",
        "cost_price": "Cost Price",
        "selling_price": "Selling Price",
        "min_stock": "Min Stock",
        "lead_time_days": "Lead time (days)"
      },
      "categories": {
        "name": "Name",
        "description": "Description"
      },
      "shelves": {
        "name": "Name",
        "description": "Description"
      },
      "racks": {
        "name": "Name",
        "shelve_name": "Shelve",
        "description": "Description"
      },
      "suppliers": {
        "name": "Name",
        "contact_name": "Contact Name",
        "email": "Email",
        "phone": "Phone",
        "address": "Address"
      },
      "email": "Email address",
      "password": "Password",
      "name": "Full name"
    },
    "placeholders": {
      "name": "Enter name",
      "barcode": "Scan or enter barcode",
      "description": "Enter description",
      "quantity": "Enter quantity",
      "category": "Select category",
      "shelve": "Select shelve",
      "rack": "Select rack",
      "status": "Select status",
      "notes": "Enter notes (optional)",
      "contact_name": "Enter contact name",
      "email": "Enter email",
      "phone": "Enter phone",
      "address": "Enter address",
      "supplier": "Select supplier"
    },
    "validation": {
      "required": "This field is required"
    }
  },
  "history": {
    "title": "Operation History",
    "operation": "Operation",
    "entity": "Entity",
    "quantityBefore": "Before",
    "quantityAfter": "After",
    "date": "Date",
    "filters": {
      "all": "All",
      "entry": "Entries",
      "withdrawal": "Withdrawals",
      "product": "Products",
      "category": "Categories",
      "rack": "Racks",
      "shelf": "Shelves"
    },
    "operations": {
      "entry": "Entry",
      "withdrawal": "Withdrawal",
      "create": "Created",
      "update": "Updated",
      "delete": "Deleted"
    },
    "entities": {
      "product": "Product",
      "category": "Category",
      "shelf": "Shelve",
      "rack": "Rack",
      "supplier": "Supplier",
      "status": "Status"
    }
  },
  "settings": {
    "userProfile": "User Profile",
    "language": "Language",
    "appearance": "Appearance",
    "connection": "Connection",
    "account": "Account",
    "title": "Settings",
    "catalogSnapshot": "Catalog Snapshot",
    "snapshotDescription": "Backup your data",
    "snapshotWarning": "Warning",
    "exportSnapshot": "Export Snapshot",
    "importSnapshot": "Import Snapshot",
    "snapshotAdminOnly": "Admin only",
    "googleConnected": "Google Connected",
    "googleNotConnected": "Google Not Connected",
    "connectGoogleDrive": "Connect Google Drive",
    "syncThisDevice": "Sync this device",
    "restoreGoogleDrive": "Restore from Drive",
    "snapshotInvalid": "Invalid snapshot",
    "googleSynced": "Synced",
    "snapshotConfirm": "Confirm?",
    "googleRestored": "Restored",
    "snapshotExported": "Snapshot Exported",
    "snapshotTooLarge": "Snapshot too large",
    "snapshotImported": "Snapshot Imported",
    "colorSchemes": "Color Schemes",
    "updates": "Updates",
    "darkMode": "Dark mode",
    "lightSchemes": "Light schemes",
    "darkSchemes": "Dark schemes",
    "storage": "Storage",
    "checkUpdates": "Check for updates"
  },
  "welcome": {
    "title": "Welcome to STOCKMACHINE",
    "subtitle": "Connect your account to sync inventory across devices, or continue working offline.",
    "loginBtn": "Log In",
    "registerBtn": "Register Online",
    "offlineBtn": "Continue Offline"
  },
  "sync": {
    "online": "Online",
    "offline": "Offline",
    "failed": "Sync Failed",
    "rejectedTitle": "Some changes were not saved",
    "rejectedBody": "The server refused these offline changes, so they were removed from the queue:",
    "unsyncedTitle": "Unsynced changes",
    "unsyncedBody": "{{count}} change(s) made offline have not reached the server. Logging out deletes them from this device. Export them first if you need a copy.",
    "exportChanges": "Export changes"
  },
  "billing": {
    "planOnWeb": "{{plan}} plan · Manage plan and billing on the web",
    "opensBrowser": "Opens the StockMachine web app in your browser",
    "upgraded": "Your subscription was upgraded.",
    "checkoutFailed": "Checkout failed",
    "checkoutError": "Something went wrong during checkout.",
    "badResponse": "The server sent an unexpected answer."
  },
  "team": {
    "invite": "Invite a team member"
  },
  "support": {
    "badge": "Supporter",
    "buyCoffee": "Buy the dev a coffee"
  },
  "location": {
    "label": "Location",
    "global": "Global",
    "allLocations": "Global (all locations)",
    "select": "Select location",
    "createNew": "Create new location",
    "new": "New location",
    "name": "Location name",
    "offlineLimit": "Offline use is limited to 1 location.",
    "createFailed": "Could not create the location."
  },
  "onboarding": {
    "title": "Data sync",
    "intro": "On the free plan, choose where your catalog syncs across devices:",
    "serverBody": "Stored on our managed servers. Free plan storage limits apply.",
    "driveBody": "Sync to your own Drive.",
    "driveUnlimited": "Unlimited capacity.",
    "recommended": "(Recommended)",
    "driveOnWeb": "Google Drive sync is set up in the web app (stockmachine.online). Sign in there to authorize it and sync."
  },
  "invite": {
    "haveCode": "Got an invite code?",
    "acceptTitle": "Accept invitation",
    "enterCode": "Enter your 6-character code.",
    "code": "Invite code",
    "verify": "Verify",
    "invitedTo": "Invited to {{org}}!",
    "invalid": "Invalid invite code",
    "title": "Invite team member",
    "body": "We email them a 6-character code.",
    "role": "Role",
    "member": "Member (standard access)",
    "admin": "Admin (can invite others)",
    "send": "Send invite",
    "sent": "Invitation sent.",
    "sendFailed": "Could not send the invitation."
  },
  "offlineData": {
    "title": "Unsaved offline data",
    "loginBody": "Logging in replaces the data you saved offline. Export a JSON backup first?",
    "registerBody": "Registering replaces the data you saved offline. Export a JSON backup first?",
    "export": "Export backup (.json)",
    "exporting": "Exporting…",
    "discardLogin": "Discard and log in",
    "discardRegister": "Discard and register",
    "exported": "Backup saved to {{path}}"
  },
  "profile": {
    "offlineTitle": "You’re offline",
    "offlineBody": "Log in or create an account to sync your inventory, manage your team and use paid features.",
    "saving": "Saving…",
    "save": "Save profile changes",
    "updatedLocal": "Profile updated on this device.",
    "updated": "Profile updated.",
    "updateFailed": "Could not update the profile.",
    "eraseTitle": "Erase local data",
    "eraseBody": "Erase all data stored on this device? This cannot be undone.",
    "eraseConfirm": "Erase"
  },
  "products": {
    "limitTitle": "Plan limit reached",
    "limitBody": "You’ve reached the product limit for your plan. Upgrade to add more."
  },
  "updates": {
    "notice": "Notice",
    "androidOnly": "In-app updates are only available on Android.",
    "availableTitle": "Update available",
    "availableBody": "Version {{version}} is available. Download and install it?",
    "download": "Download",
    "upToDateTitle": "Up to date",
    "upToDateBody": "You have the latest version.",
    "failed": "Could not check for updates."
  },
  "scan": {
    "action": "Scan barcode",
    "torch": "Flashlight",
    "notFoundTitle": "No product with this barcode",
    "notFoundBody": "{{code}} isn’t in this location. Create a product with it?",
    "create": "Create product",
    "openSettings": "Open settings"
  },
  "labels": {
    "showQr": "QR code",
    "print": "Print / Save as PDF",
    "printMany": "Print labels",
    "selectAll": "Select all",
    "printCount": "Print {{count}} labels"
  },
  "notifications": {
    "channel": "Low-stock alerts"
  },
  "reorder": {
    "suggested": "Suggested minimum: {{count}} (now {{current}})",
    "basis": "{{use}} a day · {{days}}-day lead time · about 95% chance of not running out",
    "apply": "Apply"
  },
  "trial": {
    "daysLeft": "Pro trial: {{days}} days left",
    "lastDay": "Last day of your Pro trial",
    "body": "When it ends you keep all your data on the Free plan (100 products, 1 location). Choose a plan to keep Pro.",
    "choose": "Choose a plan"
  },
  "setupChecklist": {
    "title": "Get set up",
    "progress": "{{done}} of {{total}} done",
    "pro": "Pro",
    "open": "Go",
    "product": "Add your first product",
    "productHint": "Everything else starts here.",
    "stockEntry": "Record a stock entry",
    "stockEntryHint": "Receive stock so quantities and low-stock alerts are right.",
    "labels": "Label your products",
    "labelsHint": "Print QR labels from the product list, or add a barcode to a product.",
    "teammate": "Invite a teammate",
    "teammateHint": "Share the work. Invitations are on your profile.",
    "mercadolibre": "Connect Mercado Libre",
    "mercadolibreHint": "Keep your listings' stock in sync automatically."
  },
  "digest": {
    "label": "Weekly summary email",
    "hint": "Every Monday: what is running low, best sellers and how much stock moved."
  },
  "usage": {
    "title": "{{plan}} usage",
    "products": "Products",
    "locations": "Locations",
    "accounts": "Accounts",
    "nearLimit": "You are close to your plan's limit. Upgrade before it stops new additions.",
    "atLimit": "You reached your plan's limit: new additions are paused until you upgrade. Nothing is deleted.",
    "nearLimitMax": "You are close to the Max plan's limit. Remove items you no longer need, or contact us for more room.",
    "atLimitMax": "You reached the Max plan's limit: new additions are paused. Remove items you no longer need, or contact us. Nothing is deleted.",
    "seePlans": "See plans"
  }
} as const;

type DeepStringify<T> = { [K in keyof T]: T[K] extends object ? DeepStringify<T[K]> : string; };
export type Translations = DeepStringify<typeof en>;
export default en;
