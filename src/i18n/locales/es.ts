import type { Translations } from './en';

const es: Translations = {
  "app": {
    "title": "STOCKMACHINE",
    "theme": {
      "dark": "Modo Oscuro",
      "light": "Modo Claro"
    }
  },
  "navigation": {
    "dashboard": "Panel",
    "products": "Productos",
    "categories": "Categorías",
    "racks": "Estantes",
    "shelves": "Repisas",
    "suppliers": "Suppliers",
    "history": "Historial",
    "settings": "Ajustes"
  },
  "auth": {
    "login": "Iniciar sesión",
    "register": "Registrarse",
    "logout": "Cerrar sesión",
    "email": "Correo electrónico",
    "password": "Contraseña",
    "name": "Nombre completo",
    "orgName": "Nombre de la organización",
    "orgNameHint": "Déjelo en blanco para registrarse como individuo",
    "noAccount": "¿No tienes cuenta? Regístrate",
    "hasAccount": "¿Ya tienes cuenta? Inicia sesión",
    "invalidCredentials": "Correo o contraseña incorrectos",
    "sessionExpired": "Sesión expirada. Inicia sesión de nuevo.",
    "createAccount": "Crear cuenta",
    "accountType": "Tipo de cuenta",
    "individual": "Individual",
    "individualDesc": "Uso personal — un inventario",
    "organization": "Organización",
    "orgDesc": "Inventario multi-ubicación para equipos",
    "forgotPassword": "¿Olvidaste tu contraseña?",
    "continueOffline": "Continuar sin conexión",
    "error": "Error",
    "resetRequired": "Por seguridad, establece una nueva contraseña. Te enviaremos un código por correo.",
    "reset": {
      "title": "Restablecer contraseña",
      "intro": "Ingresa el correo de tu cuenta y te enviaremos un código de restablecimiento.",
      "sendCode": "Enviar código",
      "codeSent": "Si ese correo tiene una cuenta, le enviamos un código. Caduca en 30 minutos.",
      "code": "Código de restablecimiento",
      "newPassword": "Nueva contraseña",
      "confirmPassword": "Confirmar nueva contraseña",
      "submit": "Guardar nueva contraseña",
      "success": "Contraseña actualizada. Ya puedes iniciar sesión.",
      "mismatch": "Las contraseñas no coinciden",
      "tooShort": "Usa al menos 8 caracteres",
      "invalidCode": "Código inválido o caducado",
      "resend": "Enviar otro código",
      "failed": "Algo salió mal. Inténtalo de nuevo."
    },
    "verify": {
      "title": "Confirma tu correo",
      "body": "Enviamos un código de confirmación a",
      "code": "Código de confirmación",
      "submit": "Confirmar",
      "resend": "Enviar un código nuevo",
      "sent": "Un código nuevo va en camino. Revisa tu bandeja de entrada.",
      "invalidCode": "Código inválido o vencido",
      "resendFailed": "No se pudo enviar un código nuevo. Espera un minuto e inténtalo de nuevo.",
      "required": "Primero confirma tu correo con el código que te enviamos."
    },
    "changePassword": {
      "title": "Seguridad y contraseña",
      "currentPassword": "Contraseña actual",
      "submit": "Actualizar contraseña",
      "success": "Contraseña actualizada correctamente",
      "wrongCurrent": "La contraseña actual es incorrecta"
    }
  },
  "actions": {
    "create": "Crear",
    "edit": "Editar",
    "delete": "Eliminar",
    "save": "Guardar",
    "cancel": "Cancelar",
    "close": "Cerrar",
    "confirm": "Confirmar",
    "entry": "Entrada de stock",
    "withdrawal": "Salida de stock",
    "import": "Importar",
    "export": "Exportar",
    "data": "Datos",
    "discard": "Descartar"
  },
  "modals": {
    "deleteConfirm": "¿Quieres eliminar este registro?",
    "import": {
      "title": "Importar Datos"
    }
  },
  "messages": {
    "success": {
      "created": "Registro creado correctamente",
      "updated": "Registro actualizado correctamente",
      "deleted": "Registro eliminado correctamente",
      "exported": "Exportado con éxito"
    },
    "error": {
      "create": "Error al crear el registro",
      "update": "Error al actualizar el registro",
      "delete": "Error al eliminar el registro",
      "network": "Error de red. Por favor, inténtalo de nuevo.",
      "export": "Error al exportar",
      "noLocation": "Sin ubicación",
      "permissionRequired": "Permiso requerido",
      "cameraPermission": "Se necesita permiso de la cámara para escanear."
    },
    "confirm": {
      "discard": "¿Descartar cambios?"
    },
    "info": {
      "pointCamera": "Apunte la cámara al código"
    }
  },
  "common": {
    "search": "Buscar",
    "actions": "Acciones",
    "loading": "Cargando…",
    "noData": "No se encontraron datos",
    "quantity": "Cantidad",
    "notes": "Notas",
    "optional": "opcional"
  },
  "dashboard": {
    "title": "Panel",
    "totalProducts": "Total de productos",
    "totalStock": "Stock total",
    "lowStock": "Stock bajo",
    "movementsToday": "Movimientos hoy",
    "movements": "Movimientos de stock (30 días)",
    "topProducts": "Productos principales",
    "entries": "Entradas",
    "withdrawals": "Salidas",
    "totalValue": "Valor Total",
    "lowStockAlert": "Alerta de Bajo Stock",
    "totalEntries": "Total Entradas",
    "totalWithdrawals": "Total Salidas",
    "categoryStock": "Stock por Categoría",
    "noData": "Sin Datos",
    "recentOperations": "Operaciones Recientes"
  },
  "tables": {
    "products": {
      "title": "Productos",
      "create": "Crear producto",
      "edit": "Editar producto",
      "delete": "Eliminar producto",
      "columns": {
        "name": "Nombre",
        "category_name": "Categoría",
        "shelve_name": "Repisa",
        "rack_name": "Estante",
        "quantity": "Cantidad",
        "description": "Descripción",
        "supplier_name": "Proveedor",
        "cost_price": "Precio Costo",
        "selling_price": "Precio Venta",
        "min_stock": "Stock Min",
        "barcode": "Código de Barras"
      }
    },
    "categories": {
      "title": "Categorías",
      "create": "Crear categoría",
      "edit": "Editar categoría",
      "delete": "Eliminar categoría",
      "columns": {
        "id": "ID",
        "name": "Nombre",
        "description": "Descripción"
      }
    },
    "shelves": {
      "title": "Repisas",
      "create": "Crear repisa",
      "edit": "Editar repisa",
      "delete": "Eliminar repisa",
      "columns": {
        "id": "ID",
        "name": "Nombre"
      }
    },
    "racks": {
      "title": "Estantes",
      "create": "Crear estante",
      "edit": "Editar estante",
      "delete": "Eliminar estante",
      "columns": {
        "id": "ID",
        "name": "Nombre",
        "shelve_name": "Repisa"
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
      "title": "Historial",
      "columns": {
        "created_at": "Fecha",
        "user": "Usuario",
        "entity": "Entidad",
        "operation": "Operación",
        "qty_change": "Cambio Cantidad",
        "notes": "Notas",
        "entity_type": "Tipo",
        "quantity_before": "Antes",
        "quantity_after": "Después"
      }
    }
  },
  "forms": {
    "label": {
      "products": {
        "name": "Nombre",
        "quantity": "Cantidad",
        "description": "Descripción",
        "category_name": "Categoría",
        "shelve_name": "Repisa",
        "rack_name": "Estante",
        "status": "Estado",
        "supplier_name": "Proveedor",
        "cost_price": "Precio Costo",
        "selling_price": "Precio Venta",
        "min_stock": "Stock Min",
        "barcode": "Código de Barras"
      },
      "categories": {
        "name": "Nombre",
        "description": "Descripción"
      },
      "shelves": {
        "name": "Nombre",
        "description": "Descripción"
      },
      "racks": {
        "name": "Nombre",
        "shelve_name": "Repisa",
        "description": "Descripción"
      },
      "suppliers": {
        "name": "Name",
        "contact_name": "Contact Name",
        "email": "Email",
        "phone": "Phone",
        "address": "Address"
      }
    },
    "placeholders": {
      "name": "Ingresa el nombre",
      "description": "Ingresa la descripción",
      "quantity": "Ingresa la cantidad",
      "category": "Selecciona categoría",
      "shelve": "Selecciona repisa",
      "rack": "Selecciona estante",
      "status": "Selecciona estado",
      "notes": "Ingresa notas (opcional)",
      "contact_name": "Enter contact name",
      "email": "Enter email",
      "phone": "Enter phone",
      "address": "Enter address",
      "barcode": "Escanear o ingresar código de barras"
    },
    "validation": {
      "required": "Este campo es obligatorio"
    }
  },
  "history": {
    "title": "Historial de operaciones",
    "operation": "Operación",
    "entity": "Entidad",
    "quantityBefore": "Antes",
    "quantityAfter": "Después",
    "date": "Fecha",
    "filters": {
      "all": "Todos",
      "entry": "Entradas",
      "withdrawal": "Salidas",
      "product": "Productos",
      "category": "Categorías",
      "rack": "Estantes",
      "shelf": "Repisas"
    }
  },
  "settings": {
    "userProfile": "Perfil de usuario",
    "language": "Idioma",
    "appearance": "Apariencia",
    "connection": "Conexión",
    "account": "Cuenta",
    "title": "Ajustes",
    "catalogSnapshot": "Respaldo de Catálogo",
    "snapshotDescription": "Respalda tus datos",
    "snapshotWarning": "Advertencia",
    "exportSnapshot": "Exportar",
    "importSnapshot": "Importar",
    "snapshotAdminOnly": "Solo admin",
    "googleConnected": "Google Conectado",
    "googleNotConnected": "Google No Conectado",
    "connectGoogleDrive": "Conectar Google Drive",
    "syncThisDevice": "Sincronizar este disp.",
    "restoreGoogleDrive": "Restaurar de Drive",
    "snapshotInvalid": "Respaldo inválido",
    "googleSynced": "Sincronizado",
    "snapshotConfirm": "¿Confirmar?",
    "googleRestored": "Restaurado",
    "snapshotExported": "Exportado",
    "snapshotTooLarge": "Respaldo muy grande",
    "snapshotImported": "Importado",
    "colorSchemes": "Esquemas de Color"
  },
  "welcome": {
    "title": "Bienvenido a STOCKMACHINE",
    "subtitle": "Conecta tu cuenta para sincronizar el inventario entre dispositivos, o continúa trabajando sin conexión.",
    "loginBtn": "Iniciar sesión",
    "registerBtn": "Registrarse en línea",
    "offlineBtn": "Continuar sin conexión"
  },
  "sync": {
    "online": "En línea",
    "offline": "Desconectado",
    "failed": "Fallo sinc",
    "rejectedTitle": "Algunos cambios no se guardaron",
    "rejectedBody": "El servidor rechazó estos cambios sin conexión, así que se quitaron de la cola:",
    "unsyncedTitle": "Cambios sin sincronizar",
    "unsyncedBody": "{{count}} cambio(s) hechos sin conexión no han llegado al servidor. Al cerrar sesión se borrarán de este dispositivo. Expórtalos antes si necesitas una copia.",
    "exportChanges": "Exportar cambios"
  },
  "billing": {
    "planOnWeb": "Plan {{plan}} · Administra tu plan y pagos en la web",
    "opensBrowser": "Abre la app web de StockMachine en tu navegador"
  },
  "team": {
    "invite": "Invitar a un miembro"
  },
  "support": {
    "badge": "Supporter",
    "buyCoffee": "Invítale un café al desarrollador"
  }
};

export default es;
