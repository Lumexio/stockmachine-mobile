import type { Translations } from './en';

const fr: Translations = {
  "app": {
    "title": "STOCKMACHINE",
    "theme": {
      "dark": "Mode sombre",
      "light": "Mode clair"
    }
  },
  "navigation": {
    "dashboard": "Tableau de bord",
    "products": "Produits",
    "categories": "Catégories",
    "racks": "Étagères",
    "shelves": "Rayons",
    "suppliers": "Suppliers",
    "history": "Historique",
    "settings": "Paramètres"
  },
  "auth": {
    "login": "Se connecter",
    "register": "S'inscrire",
    "logout": "Se déconnecter",
    "email": "E-mail",
    "password": "Mot de passe",
    "name": "Nom complet",
    "orgName": "Nom de l'organisation",
    "orgNameHint": "Laissez vide pour vous inscrire en tant qu'individu",
    "noAccount": "Pas de compte ? S'inscrire",
    "hasAccount": "Déjà un compte ? Se connecter",
    "invalidCredentials": "E-mail ou mot de passe incorrect",
    "sessionExpired": "Session expirée. Veuillez vous reconnecter.",
    "createAccount": "Créer un compte",
    "agreeStart": "En créant un compte, vous acceptez les ",
    "terms": "Conditions d’utilisation",
    "agreeAnd": " et la ",
    "privacy": "Politique de confidentialité",
    "agreeEnd": ".",
    "linkFailed": "Impossible d’ouvrir la page. Réessayez.",
    "accountType": "Type de compte",
    "individual": "Individuel",
    "individualDesc": "Usage personnel — un inventaire",
    "organization": "Organisation",
    "orgDesc": "Inventaire multi-sites pour les équipes",
    "forgotPassword": "Mot de passe oublié ?",
    "continueOffline": "Continuer hors ligne",
    "error": "Erreur",
    "resetRequired": "Pour votre sécurité, définissez un nouveau mot de passe. Nous vous enverrons un code par e-mail.",
    "reset": {
      "title": "Réinitialiser le mot de passe",
      "intro": "Saisissez l'e-mail de votre compte et nous vous enverrons un code de réinitialisation.",
      "sendCode": "Envoyer le code",
      "codeSent": "Si cet e-mail correspond à un compte, nous y avons envoyé un code. Il expire dans 30 minutes.",
      "code": "Code de réinitialisation",
      "newPassword": "Nouveau mot de passe",
      "confirmPassword": "Confirmer le nouveau mot de passe",
      "submit": "Enregistrer le nouveau mot de passe",
      "success": "Mot de passe mis à jour. Vous pouvez vous connecter.",
      "mismatch": "Les mots de passe ne correspondent pas",
      "tooShort": "Utilisez au moins 8 caractères",
      "invalidCode": "Code invalide ou expiré",
      "resend": "Envoyer un nouveau code",
      "failed": "Une erreur s'est produite. Réessayez."
    },
    "verify": {
      "title": "Confirmez votre e-mail",
      "body": "Nous avons envoyé un code de confirmation à",
      "code": "Code de confirmation",
      "submit": "Confirmer",
      "resend": "Envoyer un nouveau code",
      "sent": "Un nouveau code est en route. Vérifiez votre boîte de réception.",
      "invalidCode": "Code invalide ou expiré",
      "resendFailed": "Impossible d'envoyer un nouveau code. Attendez une minute et réessayez.",
      "required": "Confirmez d'abord votre e-mail avec le code que nous vous avons envoyé."
    },
    "changePassword": {
      "title": "Sécurité et mot de passe",
      "currentPassword": "Mot de passe actuel",
      "submit": "Mettre à jour le mot de passe",
      "success": "Mot de passe mis à jour",
      "wrongCurrent": "Le mot de passe actuel est incorrect"
    },
    "profile": "Profil",
    "stayOffline": "Annuler / rester hors ligne"
  },
  "actions": {
    "create": "Créer",
    "edit": "Modifier",
    "delete": "Supprimer",
    "save": "Enregistrer",
    "cancel": "Annuler",
    "close": "Fermer",
    "confirm": "Confirmer",
    "entry": "Entrée de stock",
    "withdrawal": "Sortie de stock",
    "import": "Importer",
    "export": "Exporter",
    "data": "Données",
    "discard": "Ignorer"
  },
  "modals": {
    "deleteConfirm": "Voulez-vous supprimer cet enregistrement ?",
    "import": {
      "title": "Importer Données"
    }
  },
  "messages": {
    "success": {
      "created": "Enregistrement créé avec succès",
      "updated": "Enregistrement mis à jour avec succès",
      "deleted": "Enregistrement supprimé avec succès",
      "exported": "Exporté avec succès"
    },
    "error": {
      "create": "Erreur lors de la création",
      "update": "Erreur lors de la mise à jour",
      "delete": "Erreur lors de la suppression",
      "network": "Erreur réseau. Veuillez réessayer.",
      "export": "Erreur lors de l'exportation",
      "noLocation": "Pas d'emplacement",
      "permissionRequired": "Permission requise",
      "cameraPermission": "La permission de la caméra est requise."
    },
    "confirm": {
      "discard": "Ignorer les modifications?"
    },
    "info": {
      "pointCamera": "Pointez la caméra vers le code-barres"
    }
  },
  "common": {
    "search": "Rechercher",
    "actions": "Actions",
    "loading": "Chargement…",
    "noData": "Aucune donnée trouvée",
    "quantity": "Quantité",
    "notes": "Notes",
    "optional": "optionnel",
    "error": "Erreur",
    "success": "Terminé",
    "menu": "Menu",
    "history": "Historique",
    "settings": "Paramètres"
  },
  "dashboard": {
    "title": "Tableau de bord",
    "totalProducts": "Total produits",
    "totalStock": "Stock total",
    "lowStock": "Stock faible",
    "movementsToday": "Mouvements aujourd'hui",
    "movements": "Mouvements de stock (30 jours)",
    "topProducts": "Produits principaux",
    "entries": "Entrées",
    "withdrawals": "Sorties",
    "totalValue": "Valeur Totale",
    "lowStockAlert": "Alerte de Stock Faible",
    "totalEntries": "Total Entrées",
    "totalWithdrawals": "Total Sorties",
    "categoryStock": "Stock par Catégorie",
    "noData": "Aucune Donnée",
    "recentOperations": "Opérations Récentes"
  },
  "tables": {
    "products": {
      "title": "Produits",
      "create": "Créer un produit",
      "edit": "Modifier le produit",
      "delete": "Supprimer le produit",
      "columns": {
        "name": "Nom",
        "category_name": "Catégorie",
        "shelve_name": "Rayon",
        "rack_name": "Étagère",
        "quantity": "Quantité",
        "description": "Description",
        "supplier_name": "Fournisseur",
        "cost_price": "Prix de Revient",
        "selling_price": "Prix de Vente",
        "min_stock": "Stock Min",
        "barcode": "Code-barres"
      }
    },
    "categories": {
      "title": "Catégories",
      "create": "Créer une catégorie",
      "edit": "Modifier la catégorie",
      "delete": "Supprimer la catégorie",
      "columns": {
        "id": "ID",
        "name": "Nom",
        "description": "Description"
      }
    },
    "shelves": {
      "title": "Rayons",
      "create": "Créer un rayon",
      "edit": "Modifier le rayon",
      "delete": "Supprimer le rayon",
      "columns": {
        "id": "ID",
        "name": "Nom"
      }
    },
    "racks": {
      "title": "Étagères",
      "create": "Créer une étagère",
      "edit": "Modifier l'étagère",
      "delete": "Supprimer l'étagère",
      "columns": {
        "id": "ID",
        "name": "Nom",
        "shelve_name": "Rayon"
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
      "title": "Historique",
      "columns": {
        "created_at": "Date",
        "user": "Utilisateur",
        "entity": "Entité",
        "operation": "Opération",
        "qty_change": "Changement Qté",
        "notes": "Notes",
        "entity_type": "Type",
        "quantity_before": "Avant",
        "quantity_after": "Après"
      }
    }
  },
  "forms": {
    "label": {
      "products": {
        "name": "Nom",
        "quantity": "Quantité",
        "description": "Description",
        "category_name": "Catégorie",
        "shelve_name": "Rayon",
        "rack_name": "Étagère",
        "status": "Statut",
        "supplier_name": "Fournisseur",
        "cost_price": "Prix de Revient",
        "selling_price": "Prix de Vente",
        "min_stock": "Stock Min",
        "lead_time_days": "Délai de réapprovisionnement (jours)",
        "barcode": "Code-barres"
      },
      "categories": {
        "name": "Nom",
        "description": "Description"
      },
      "shelves": {
        "name": "Nom",
        "description": "Description"
      },
      "racks": {
        "name": "Nom",
        "shelve_name": "Rayon",
        "description": "Description"
      },
      "suppliers": {
        "name": "Name",
        "contact_name": "Contact Name",
        "email": "Email",
        "phone": "Phone",
        "address": "Address"
      },
      "email": "Adresse e-mail",
      "password": "Mot de passe",
      "name": "Nom complet"
    },
    "placeholders": {
      "name": "Entrez le nom",
      "description": "Entrez la description",
      "quantity": "Entrez la quantité",
      "category": "Sélectionner une catégorie",
      "shelve": "Sélectionner un rayon",
      "rack": "Sélectionner une étagère",
      "status": "Sélectionner un statut",
      "notes": "Entrez des notes (optionnel)",
      "contact_name": "Enter contact name",
      "email": "Enter email",
      "phone": "Enter phone",
      "address": "Enter address",
      "barcode": "Scanner ou entrer le code-barres",
      "supplier": "Choisir un fournisseur"
    },
    "validation": {
      "required": "Ce champ est obligatoire"
    }
  },
  "history": {
    "title": "Historique des opérations",
    "operation": "Opération",
    "entity": "Entité",
    "quantityBefore": "Avant",
    "quantityAfter": "Après",
    "date": "Date",
    "filters": {
      "all": "Tous",
      "entry": "Entrées",
      "withdrawal": "Sorties",
      "product": "Produits",
      "category": "Catégories",
      "rack": "Étagères",
      "shelf": "Rayons"
    },
    "operations": {
      "entry": "Entrée",
      "withdrawal": "Sortie",
      "create": "Créé",
      "update": "Modifié",
      "delete": "Supprimé"
    },
    "entities": {
      "product": "Produit",
      "category": "Catégorie",
      "shelf": "Rayon",
      "rack": "Étagère",
      "supplier": "Fournisseur",
      "status": "Statut"
    }
  },
  "settings": {
    "userProfile": "Profil utilisateur",
    "language": "Langue",
    "appearance": "Apparence",
    "connection": "Connexion",
    "account": "Compte",
    "title": "Paramètres",
    "catalogSnapshot": "Instantané du Catalogue",
    "snapshotDescription": "Sauvegardez vos données",
    "snapshotWarning": "Avertissement",
    "exportSnapshot": "Exporter",
    "importSnapshot": "Importer",
    "snapshotAdminOnly": "Admin uniquement",
    "googleConnected": "Google Connecté",
    "googleNotConnected": "Google Non Connecté",
    "connectGoogleDrive": "Connecter Google Drive",
    "syncThisDevice": "Synchroniser cet app.",
    "restoreGoogleDrive": "Restaurer depuis Drive",
    "snapshotInvalid": "Instantané invalide",
    "googleSynced": "Synchronisé",
    "snapshotConfirm": "Confirmer ?",
    "googleRestored": "Restauré",
    "snapshotExported": "Exporté",
    "snapshotTooLarge": "Trop volumineux",
    "snapshotImported": "Importé",
    "colorSchemes": "Schémas de Couleurs",
    "updates": "Mises à jour",
    "darkMode": "Mode sombre",
    "lightSchemes": "Thèmes clairs",
    "darkSchemes": "Thèmes sombres",
    "storage": "Stockage",
    "checkUpdates": "Rechercher des mises à jour"
  },
  "welcome": {
    "title": "Bienvenue dans STOCKMACHINE",
    "subtitle": "Connectez votre compte pour synchroniser votre inventaire, ou continuez à travailler hors ligne.",
    "loginBtn": "Se connecter",
    "registerBtn": "S'inscrire en ligne",
    "offlineBtn": "Continuer hors ligne"
  },
  "sync": {
    "online": "En ligne",
    "offline": "Hors ligne",
    "failed": "Échec sync",
    "rejectedTitle": "Certaines modifications n'ont pas été enregistrées",
    "rejectedBody": "Le serveur a refusé ces modifications hors ligne ; elles ont été retirées de la file :",
    "unsyncedTitle": "Modifications non synchronisées",
    "unsyncedBody": "{{count}} modification(s) faites hors ligne n'ont pas atteint le serveur. La déconnexion les supprime de cet appareil. Exportez-les d'abord si vous avez besoin d'une copie.",
    "exportChanges": "Exporter les modifications"
  },
  "billing": {
    "planOnWeb": "Plan {{plan}} · Gérer le plan et la facturation sur le web",
    "opensBrowser": "Ouvre l'application web StockMachine dans votre navigateur",
    "upgraded": "Votre abonnement a été mis à niveau.",
    "checkoutFailed": "Échec du paiement",
    "checkoutError": "Un problème est survenu pendant le paiement.",
    "badResponse": "Le serveur a renvoyé une réponse inattendue."
  },
  "team": {
    "invite": "Inviter un membre"
  },
  "support": {
    "badge": "Supporter",
    "buyCoffee": "Offrir un café au développeur"
  },
  "location": {
    "label": "Site",
    "global": "Global",
    "allLocations": "Global (tous les sites)",
    "select": "Choisir un site",
    "createNew": "Créer un site",
    "new": "Nouveau site",
    "name": "Nom du site",
    "offlineLimit": "Hors ligne, vous êtes limité à 1 site.",
    "createFailed": "Impossible de créer le site."
  },
  "onboarding": {
    "title": "Synchronisation des données",
    "intro": "Avec l’offre gratuite, choisissez où votre catalogue se synchronise entre vos appareils :",
    "serverBody": "Stocké sur nos serveurs. Les limites de l’offre gratuite s’appliquent.",
    "driveBody": "Synchronisez avec votre propre Drive.",
    "driveUnlimited": "Capacité illimitée.",
    "recommended": "(Recommandé)",
    "driveOnWeb": "La synchronisation Google Drive se configure dans l’application web (stockmachine.online). Connectez-vous-y pour l’autoriser et synchroniser."
  },
  "invite": {
    "haveCode": "Vous avez un code d’invitation ?",
    "acceptTitle": "Accepter l’invitation",
    "enterCode": "Saisissez votre code à 6 caractères.",
    "code": "Code d’invitation",
    "verify": "Vérifier",
    "invitedTo": "Invitation à {{org}} !",
    "invalid": "Code d’invitation non valide",
    "title": "Inviter un membre de l’équipe",
    "body": "Nous lui envoyons un code à 6 caractères par e-mail.",
    "role": "Rôle",
    "member": "Membre (accès standard)",
    "admin": "Administrateur (peut inviter)",
    "send": "Envoyer l’invitation",
    "sent": "Invitation envoyée.",
    "sendFailed": "Impossible d’envoyer l’invitation."
  },
  "offlineData": {
    "title": "Données hors ligne non enregistrées",
    "loginBody": "La connexion remplace les données enregistrées hors ligne. Exporter d’abord une sauvegarde JSON ?",
    "registerBody": "L’inscription remplace les données enregistrées hors ligne. Exporter d’abord une sauvegarde JSON ?",
    "export": "Exporter la sauvegarde (.json)",
    "exporting": "Exportation…",
    "discardLogin": "Ignorer et se connecter",
    "discardRegister": "Ignorer et s’inscrire",
    "exported": "Sauvegarde enregistrée dans {{path}}"
  },
  "profile": {
    "offlineTitle": "Vous êtes hors ligne",
    "offlineBody": "Connectez-vous ou créez un compte pour synchroniser votre inventaire, gérer votre équipe et utiliser les fonctions payantes.",
    "saving": "Enregistrement…",
    "save": "Enregistrer le profil",
    "updatedLocal": "Profil mis à jour sur cet appareil.",
    "updated": "Profil mis à jour.",
    "updateFailed": "Impossible de mettre à jour le profil.",
    "eraseTitle": "Effacer les données locales",
    "eraseBody": "Effacer toutes les données de cet appareil ? Cette action est irréversible.",
    "eraseConfirm": "Effacer"
  },
  "products": {
    "limitTitle": "Limite de l’offre atteinte",
    "limitBody": "Vous avez atteint la limite de produits de votre offre. Passez à une offre supérieure pour en ajouter."
  },
  "updates": {
    "notice": "Information",
    "androidOnly": "Les mises à jour intégrées ne sont disponibles que sur Android.",
    "availableTitle": "Mise à jour disponible",
    "availableBody": "La version {{version}} est disponible. La télécharger et l’installer ?",
    "download": "Télécharger",
    "upToDateTitle": "À jour",
    "upToDateBody": "Vous avez la dernière version.",
    "failed": "Impossible de rechercher des mises à jour."
  },
  "scan": {
    "action": "Scanner un code-barres",
    "torch": "Lampe torche",
    "notFoundTitle": "Aucun produit avec ce code-barres",
    "notFoundBody": "{{code}} n’est pas sur ce site. Créer un produit avec ce code ?",
    "create": "Créer le produit",
    "openSettings": "Ouvrir les réglages"
  },
  "labels": {
    "showQr": "Code QR",
    "print": "Imprimer / Enregistrer en PDF",
    "printMany": "Imprimer des étiquettes",
    "selectAll": "Tout sélectionner",
    "printCount": "Imprimer {{count}} étiquettes"
  },
  "notifications": {
    "channel": "Alertes de stock bas"
  },
  "reorder": {
    "suggested": "Minimum suggéré : {{count}} (actuellement {{current}})",
    "basis": "{{use}} par jour · délai de {{days}} jours · environ 95 % de chances de ne pas manquer",
    "apply": "Appliquer"
  },
  "trial": {
    "daysLeft": "Essai Pro : encore {{days}} jours",
    "lastDay": "Dernier jour de votre essai Pro",
    "body": "À la fin, vous gardez toutes vos données avec l’offre Gratuite (100 produits, 1 site). Choisissez une offre pour rester en Pro.",
    "choose": "Choisir une offre"
  },
  "setupChecklist": {
    "title": "Bien démarrer",
    "progress": "{{done}} sur {{total}} terminés",
    "pro": "Pro",
    "open": "Aller",
    "product": "Ajoutez votre premier produit",
    "productHint": "Tout le reste commence ici.",
    "stockEntry": "Enregistrez une entrée de stock",
    "stockEntryHint": "Réceptionnez du stock pour des quantités et alertes de stock bas justes.",
    "labels": "Étiquetez vos produits",
    "labelsHint": "Imprimez des étiquettes QR depuis la liste des produits, ou ajoutez un code-barres à un produit.",
    "teammate": "Invitez un coéquipier",
    "teammateHint": "Partagez le travail. Les invitations sont dans votre profil.",
    "mercadolibre": "Connectez Mercado Libre",
    "mercadolibreHint": "Gardez le stock de vos annonces synchronisé automatiquement."
  },
  "digest": {
    "label": "Résumé hebdomadaire par e-mail",
    "hint": "Chaque lundi : ce qui s’épuise, les meilleures ventes et les mouvements de stock."
  },
  "usage": {
    "title": "Utilisation : {{plan}}",
    "products": "Produits",
    "locations": "Sites",
    "accounts": "Comptes",
    "nearLimit": "Vous approchez de la limite de votre offre. Passez à l’offre supérieure avant qu’elle ne bloque les ajouts.",
    "atLimit": "Vous avez atteint la limite de votre offre : les nouveaux ajouts sont en pause jusqu’à la mise à niveau. Rien n’est supprimé.",
    "nearLimitMax": "Vous approchez de la limite de l’offre Max. Retirez les éléments inutiles ou contactez-nous pour plus d’espace.",
    "atLimitMax": "Vous avez atteint la limite de l’offre Max : les nouveaux ajouts sont en pause. Retirez les éléments inutiles ou contactez-nous. Rien n’est supprimé.",
    "seePlans": "Voir les offres"
  }
};

export default fr;
