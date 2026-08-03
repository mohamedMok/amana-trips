# Images — mode d'emploi

Les visuels de destination sont pour l'instant des **illustrations SVG faites main**
(scènes golden-hour dans la charte : Santorin de nuit, safari du Cap, mosquée
d'Abu Dhabi). Elles ne sont **pas** de simples placeholders — le site est déjà
présentable tel quel. Quand tu auras tes vraies photos, tu les remplaces en une
ligne, sans toucher au design.

## Remplacer une illustration par une vraie photo

1. Dépose ta photo dans ce dossier `assets/` (ex : `santorin.jpg`).
2. Ouvre **`script.js`**, en haut, bloc `AMANA_PHOTOS` :

```js
const AMANA_PHOTOS = {
  hero:     "assets/hero.jpg",       // fond du grand titre (accueil)
  santorin: "assets/santorin.jpg",   // carte + page inspirations
  lecap:    "assets/lecap.jpg",
  abudhabi: "assets/abudhabi.jpg",
};
```

Une clé remplie → la vraie photo s'affiche partout (accueil **et** page
inspirations). Une clé laissée à `""` → l'illustration SVG reste.

## Correspondance moodboard → fichiers

| Clé        | Image du moodboard conseillée                                    |
| ---------- | ---------------------------------------------------------------- |
| `hero`     | Porte orientale + lanterne + tapis de prière au coucher (mer)    |
| `santorin` | Santorin, maisons blanches / dôme bleu à l'heure bleue           |
| `lecap`    | Lionnes au coucher de soleil (safari) ou pingouins Boulders Beach |
| `abudhabi` | Grande Mosquée Sheikh Zayed au crépuscule (ciel mauve/rose)      |

Images du moodboard gardées en réserve (Times Square, rue mexicaine, montagne
enneigée, Madagascar…) : pour de futures sections « envies urbaines » ou
variantes saisonnières sur la page inspirations.

Formats conseillés : `.jpg`/`.webp`, ~1600 px pour le hero, ~1000 px pour les
cartes. Compresse (TinyPNG / Squoosh) pour un chargement rapide sur mobile.

## Logo

Le logo (V1 : boussole + main) et le sceau sont **recréés en SVG** dans le code —
scalables, nets, **sans le filigrane « arvin »**. Rien à fournir. Pour utiliser
malgré tout un PNG haute-def détouré, dépose-le en `assets/logo.png` et remplace
le `<span class="brand-mark">…</span>` de l'en-tête par `<img src="assets/logo.png">`.
