# Forum CodeyOverflow

Application React simulant la section commentaires d'un forum web.

## Structure du projet

```
forum-codeyoverflow/
├── package.json
├── public/
│   └── index.html
└── src/
    ├── index.js          (point d'entrée)
    ├── index.css         (styles globaux)
    ├── style.css         (styles du forum)
    ├── App.js            (composant principal)
    ├── Card.js           (carte d'un commentaire)
    ├── Header.js         (en-tête : image + nom)
    ├── Body.js           (texte du commentaire)
    └── commentData.js    (données des commentaires)
```

## Composants

- **`App`** : parcourt le tableau de commentaires et rend une `Card` pour chacun.
- **`Card`** : reçoit un objet `commentObject` et le distribue à `Header` et `Body`.
- **`Header`** : affiche l'image de profil et le nom de l'utilisateur.
- **`Body`** : affiche le texte du commentaire.

## Lancer le projet

```bash
npm install
npm start
```

L'application s'ouvre sur [http://localhost:3000](http://localhost:3000).
