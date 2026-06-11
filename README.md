# Portfolio — React + Vite

Portfolio personnel moderne : thème sombre/clair, animations au scroll, effet machine à écrire, design responsive — sans aucune dépendance en dehors de React.

## 🚀 Démarrer

```bash
npm install
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## ✏️ Personnaliser

**Tout le contenu du site se trouve dans un seul fichier : [`src/data/portfolio.js`](src/data/portfolio.js).**

Modifiez-y :

- votre **nom**, prénom, initiales, email et localisation ;
- les **phrases** de l'effet machine à écrire (`roles`) ;
- vos **réseaux sociaux** (laissez vide `''` pour masquer une icône) ;
- les paragraphes **À propos** et vos statistiques ;
- vos **compétences** (avec un niveau de 0 à 100) ;
- vos **projets** (`featured: true` = affiché en premier) ;
- votre **parcours** professionnel.

Pensez aussi à mettre à jour le titre et la description SEO dans [`index.html`](index.html).

### Ajouter votre photo

Dans [`src/components/About.jsx`](src/components/About.jsx), remplacez l'avatar à initiales par une balise `<img>` (voir le commentaire dans le fichier).

### Changer les couleurs

Les couleurs sont des variables CSS dans [`src/index.css`](src/index.css) : modifiez `--accent-1` et `--accent-2` pour changer le dégradé principal des deux thèmes.

## 🗂️ Structure

```
src/
├── data/portfolio.js     ← tout le contenu (à personnaliser)
├── hooks/                ← thème + effet machine à écrire
├── components/           ← Navbar, Hero, About, Skills, Projects,
│                            Experience, Contact, Footer, Reveal, Icons
├── index.css             ← design system (variables, thèmes)
└── App.css               ← styles des composants
```

## 📦 Déployer

Le site est 100 % statique. Après `npm run build`, déployez le dossier `dist/` sur Netlify, Vercel, GitHub Pages ou n'importe quel hébergeur statique.
