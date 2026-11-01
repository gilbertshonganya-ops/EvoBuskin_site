# Images du site EvoBusKin — mode d'emploi

## Où sont les images ?
| Dossier | Contenu |
|---|---|
| `assets/img/screens/` | Captures réelles de l'application (585 × 1200 px). 27 fichiers `ecran-*.png`. |
| `assets/img/hands/` | Illustrations SVG de mains (4 teintes de peau) qui tiennent les téléphones. |
| `assets/img/mockups/` | Visuels composés (hero, panneaux, bannière, étapes) exportés du site : utiles pour les réseaux sociaux. |
| `assets/img/brand/` | Logo et icônes de l'application. |

## Remplacer une capture
Gardez **le même nom de fichier** dans `assets/img/screens/`. Toutes les pages se mettent à jour. Format : capture d'un téléphone de 390 × 800 px, exportée en 585 × 1200 px.

## Ajouter un écran dans la galerie (page « Écrans »)
1. Déposez l'image dans `assets/img/screens/`.
2. Ajoutez UNE ligne dans `assets/js/screens-data.js` (fichier, catégorie, titre, texte).

## Écran manquant : emplacement provisoire
Dans une page, ajoutez la classe `placeholder` à `<figure class="phone">` et remplacez l'`<img>` par un texte « Image à remplacer ». Le téléphone s'affiche alors avec un fond rayé jaune.

## Mains / personnes
Les mains sont des illustrations (fichiers `hands/main-peauN-a|b.svg` = avec avant-bras, `hands/prise-peauN.svg` = doigts seuls). Pour utiliser de vraies photos de personnes, ajoutez-les dans `assets/img/` et remplacez la balise `<img class="hand">`.

## Origine des captures
Écrans réels de l'application, avec une boutique de démonstration (« Boutique Centre »). Les écrans Journal, Équipe et Abonnement affichent des données d'exemple. Remplacez-les par des captures de votre compte réel avant la mise en ligne si possible.
