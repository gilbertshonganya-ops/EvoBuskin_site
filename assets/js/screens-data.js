/* ==========================================================================
   EvoBusKin — liste des écrans de la galerie (page « Écrans »)
   Pour AJOUTER un écran : déposez l'image dans assets/img/screens/ puis ajoutez UNE ligne ci-dessous.
   Pour REMPLACER un écran : gardez le même nom de fichier. Rien d'autre à modifier.
   Format conseillé : capture d'un téléphone 390 × 800 px, exportée en 585 × 1200 px (PNG ou WebP).
   Catégories : caisse | stock | dettes | rapports | gestion | compte
   ========================================================================== */
window.EVO_SCREENS = [
  { file: "ecran-caisse-produits.png",            cat: "caisse",  titre: "Caisse : les produits",          texte: "Touchez un produit pour l'ajouter. Recherche, catégories et scan de code-barres." },
  { file: "ecran-caisse-panier.png",              cat: "caisse",  titre: "Le panier",                      texte: "Quantités, prix de gros et vente au carton, total en dollars et en francs." },
  { file: "ecran-caisse-paiement-mobile-money.png", cat: "caisse", titre: "Paiement Mobile Money",          texte: "Espèces, M-Pesa, Airtel Money, Orange Money ou à crédit, en dollars ou en francs." },
  { file: "ecran-caisse-paiement-credit.png",     cat: "caisse",  titre: "Vente à crédit",                 texte: "Acompte éventuel, client obligatoire, reste à payer calculé pour vous." },
  { file: "ecran-caisse-recu-whatsapp.png",       cat: "caisse",  titre: "Reçu à partager",                texte: "Pour une vente à crédit, envoyez le reçu au client sur WhatsApp." },
  { file: "ecran-stock-liste.png",                cat: "stock",   titre: "Stock",                          texte: "Valeur du stock, quantités, inventaire et prix à fixer." },
  { file: "ecran-stock-alertes.png",              cat: "stock",   titre: "Alertes de stock",               texte: "Ruptures et stocks bas repérés d'un coup d'œil." },
  { file: "ecran-achats.png",                     cat: "stock",   titre: "Achats et fournisseurs",         texte: "Entrées de stock et dettes envers les fournisseurs.", plan: "Pro" },
  { file: "ecran-import-excel.png",               cat: "stock",   titre: "Import Excel / CSV",             texte: "Chargez votre liste de produits depuis un fichier.", plan: "Premium" },
  { file: "ecran-dettes-liste.png",               cat: "dettes",  titre: "Dettes clients",                 texte: "Qui vous doit combien, et depuis quand." },
  { file: "ecran-dettes-client.png",              cat: "dettes",  titre: "Fiche d'un client",              texte: "Enregistrer un paiement, envoyer un rappel WhatsApp, voir l'historique." },
  { file: "ecran-rapports-jour.png",              cat: "rapports", titre: "Rapport du jour",               texte: "Ventes, bénéfice, dépenses, bénéfice net et dettes." },
  { file: "ecran-rapports-graphique.png",         cat: "rapports", titre: "7 derniers jours",              texte: "Évolution des ventes et produits les plus vendus." },
  { file: "ecran-rapports-paiements.png",         cat: "rapports", titre: "Par moyen de paiement",         texte: "Espèces, M-Pesa, Airtel Money, Orange Money, crédit." },
  { file: "ecran-depenses.png",                   cat: "gestion", titre: "Dépenses",                       texte: "Loyer, transport, électricité, salaires.", plan: "Pro" },
  { file: "ecran-menu-plus.png",                  cat: "gestion", titre: "Menu « Plus »",                  texte: "Tous les outils du patron au même endroit." },
  { file: "ecran-journal-activite.png",           cat: "gestion", titre: "Journal d'activité",             texte: "Qui a fait quoi, quand et dans quelle boutique." },
  { file: "ecran-equipe.png",                     cat: "gestion", titre: "Équipe",                         texte: "Invitez vos vendeurs avec un code et gérez leurs accès." },
  { file: "ecran-boutiques.png",                  cat: "gestion", titre: "Mes boutiques",                  texte: "Plusieurs boutiques, chacune avec ses produits et ses clients." },
  { file: "ecran-vendeur-caisse.png",             cat: "gestion", titre: "Vue du vendeur",                 texte: "Le vendeur voit la caisse, le stock et les dettes, pas les rapports." },
  { file: "ecran-abonnement-gratuit.png",         cat: "compte",  titre: "Mon abonnement",                 texte: "Niveau, limites utilisées et durée choisie." },
  { file: "ecran-abonnement-offres.png",          cat: "compte",  titre: "Les formules",                   texte: "Gratuit, Pro et Premium, avec le prix en dollars et en francs." },
  { file: "ecran-reglages.png",                   cat: "compte",  titre: "Réglages",                       texte: "Nom de la boutique, taux de change, sauvegarde." },
  { file: "ecran-connexion.png",                  cat: "compte",  titre: "Connexion",                      texte: "Créez un compte ou connectez-vous avec votre adresse e-mail." }
];
window.EVO_CATEGORIES = [
  ["tous", "Tous"], ["caisse", "Caisse"], ["stock", "Stock et achats"], ["dettes", "Dettes"],
  ["rapports", "Rapports"], ["gestion", "Gestion"], ["compte", "Compte"]
];
