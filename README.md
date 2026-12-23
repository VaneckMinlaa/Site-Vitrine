# Résidence universitaire Saint Jean — site vitrine

Site vitrine d'une résidence universitaire, en HTML, CSS et JavaScript sans framework : présentation des espaces, atouts de la résidence, chambres avec prix mensuels en FCFA, fiche détaillée d'une chambre, formulaire de contact et thème clair / sombre.

## Pages

| Fichier | Contenu |
| --- | --- |
| [index.html](index.html) | Accueil : bannière, espaces, raisons de choisir la résidence, sécurité, services, chambres, contact |
| [chambre.html](chambre.html) | Détail d'une chambre : description, proximité, points forts |
| [bienvenue.html](bienvenue.html) | Première version de la page d'accueil, autonome (styles intégrés) |

Chambres présentées : Studio Solo Confort, Chambre Partagée Zen et Suite Universitaire. Le détail s'ouvre dans une fenêtre superposée sur l'accueil.

## Fonctionnalités JavaScript

[js/main.js](js/main.js) gère :

- le menu mobile (bouton burger, fermeture au clic sur un lien) ;
- le thème clair / sombre, mémorisé dans `localStorage` ;
- l'ouverture de la fiche d'une chambre (titre, prix, photo) dans une fenêtre superposée.

Les formulaires de contact et de newsletter sont présents mais ne sont reliés à aucun serveur.

## Lancer le site

Aucune installation n'est nécessaire. Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python -m http.server 8000
# puis http://localhost:8000
```

Les polices (Google Fonts) et les icônes (Font Awesome) sont chargées depuis un CDN : une connexion internet est nécessaire pour un rendu complet.

## Organisation du dépôt

```text
index.html, chambre.html   Pages du site
bienvenue.html             Ancienne page d'accueil
css/variables.css          Couleurs et espacements, thèmes clair et sombre
css/main.css               Mise en page responsive
js/main.js                 Interactions
```

## Auteur

Vaneck Minla'a Dongmo Mintidem, étudiant ingénieur à l'Université de Technologie de Troyes, orienté DevOps et Cloud.
