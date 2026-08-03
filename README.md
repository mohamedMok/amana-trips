# Amana Trips — site vitrine

Site vitrine statique (HTML/CSS/JS, sans framework ni backend). S'ouvre en
double-cliquant sur `index.html`.

```
amana-trips/
├── index.html          Structure & contenu
├── style.css           Système de design (palette, typo, cartes-billets, sceau)
├── script.js           Parcours interactifs, animations, envoi des demandes
├── apps-script.gs      Backend "sans serveur" : Google Sheet + email
├── assets/
│   └── README-IMAGES.md  Où déposer les photos + noms de fichiers
└── README.md           Ce fichier
```

## Aperçu rapide

Ouvre `index.html` dans un navigateur. Tout fonctionne, y compris les 3 parcours.
Sans configuration, l'envoi d'une demande **scelle la demande** puis ouvre ton
client mail en secours (aucune demande perdue).

## Les 3 parcours

- **Carte 1 « Mon voyage est déjà prévu »** → quiz immersif plein écran (4 étapes,
  le fond évolue selon la destination) → demande envoyée.
- **Carte 2 « Inspire-moi »** → 3 destinations phares. Le bouton « Ça me
  correspond » pré-remplit le formulaire sur-mesure.
- **Carte 3 « Je veux du sur-mesure »** → formulaire complet → demande envoyée.

Les trois se terminent par l'animation du **sceau Amana** (« ta demande est scellée »).

## Brancher l'envoi des demandes (email + Excel en ligne)

Objectif : chaque demande arrive **dans ta boîte mail** ET s'ajoute **dans un
Google Sheet** (ton « fichier Excel en ligne », téléchargeable en `.xlsx`).

1. **Crée un Google Sheet** vierge (sheets.new). C'est lui qui stockera tout.
2. Menu **Extensions → Apps Script**. Supprime le code par défaut.
3. Copie-colle tout le contenu de **`apps-script.gs`**. Remplace `NOTIFY_EMAIL`
   par la boîte mail où tu veux recevoir les demandes. Enregistre.
4. **Déployer → Nouveau déploiement → Application Web** :
   - *Exécuter en tant que* : **Moi**
   - *Qui a accès* : **Tout le monde**
   - Clique **Déployer**, autorise l'accès quand Google le demande.
5. Copie l'**URL du Web App** (finit par `/exec`).
6. Ouvre **`script.js`**, colle l'URL dans :
   ```js
   const AMANA_CONFIG = {
     formEndpoint: "https://script.google.com/macros/s/XXXX/exec",
     contactEmail: "contact@amanatrips.com",
   };
   ```
7. Recharge le site, envoie une demande test → elle apparaît dans le Sheet et
   dans ta boîte mail. Le client reçoit aussi un accusé de réception automatique.

> Pas envie de configurer tout de suite ? Laisse `formEndpoint: ""`. Le site
> reste 100 % fonctionnel en mode démo (mailto de secours).

## Photos & logo

Voir **`assets/README-IMAGES.md`**. Le logo et le sceau sont recréés en SVG dans
le code (pas de filigrane, pas de fichier à fournir).

## Tarifs affichés

- **Amana Essentiel — 49 € / voyage** : proposition personnalisée + billets +
  halal/prières repérés.
- **Amana Sur-Mesure — 99 € / voyage** *(recommandé)* : + planning interactif
  jour par jour, hébergements sélectionnés, ajustements illimités.

Prix **au voyage** (et non par personne) : choix assumé pour ne pas pénaliser les
familles nombreuses et les grands groupes — cohérent avec l'histoire fondatrice.
Ce sont des montants de départ cohérents avec le marché du *travel planning* sur
mesure ; ajuste-les librement dans `index.html` (section `#tarifs`).
