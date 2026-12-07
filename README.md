**[🌐 Voir le site en ligne](https://carlc44.github.io/Krypton/)**
# Krypton

Site web sur **Krypton**, la planète d’origine de Superman dans l’univers DC Comics, réalisé dans le cadre de ma Licence Informatique à l’Université de Bretagne Occidentale (UBO).

Le site présente la planète, sa civilisation et les menaces écologiques qui ont mené à sa destruction. Il propose aussi un **quiz** sur l’environnement et sur Krypton, dont les questions sont chargées depuis un fichier XML.

## Pages

| Page | Fichier | Contenu |
|------|---------|---------|
| Accueil | `index.html` | Carrousel d’images de la planète, présentation et tableau des grandes familles kryptoniennes |
| Civilisation | `page/civil.html` | Histoire, organisation en « Maisons » et technologie de Krypton |
| Menaces écologiques | `page/menaces.html` | Surexploitation des cristaux énergétiques, déforestation, et solutions proposées |
| Jouer | `page/jeu.html` | Choix d’un des trois lots de questions |
| Quiz | `page/detail.html` | Les questions du lot choisi, une par une, puis le score |
| Apprendre | `page/apprendre.html` | Toutes les questions et leurs réponses, avec un filtre par thème et une pagination |

## Le quiz

Les 30 questions sont stockées dans [`data/bdd.xml`](data/bdd.xml), en trois lots de 10 :

| Lot | Thème |
|-----|-------|
| Problèmes | Les problèmes environnementaux sur Terre |
| Krypton | La planète Krypton et son univers |
| Solutions | Les solutions pour protéger l’environnement |

Chaque question a quatre réponses possibles. Une bonne réponse rapporte **5 points** et une mauvaise en retire **1**, pour un score sur 50.

Les questions sont lues en JavaScript avec `XMLHttpRequest`, sans base de données ni serveur applicatif :
- `JS/script_query.js` crée les boutons des trois lots sur la page Jouer ;
- `JS/script detail.js` affiche les questions du lot choisi (passé dans l’URL, par exemple `detail.html?id=Krypton`), vérifie qu’une réponse est cochée et calcule le score ;
- `JS/script.js` affiche le tableau de la page Apprendre, avec le filtre par thème et la pagination par 10 questions.

## Technologies

- **HTML5** et **CSS3**
- **Bootstrap 5.3** (via CDN) : carrousel, tableaux, boutons, mise en page
- **JavaScript** : chargement et lecture du fichier XML, logique du quiz
- **XML** : stockage des questions

## Lancer le site

Le quiz lit `data/bdd.xml` avec une requête HTTP : les navigateurs bloquent cette lecture si on ouvre simplement `index.html` en double-cliquant dessus. Il faut passer par un petit serveur local.

Avec l’extension **Live Server** de VS Code : clic droit sur `index.html` → *Open with Live Server*.

Ou avec Python, depuis la racine du projet :

```bash
python -m http.server 8000
```

puis ouvrir [http://localhost:8000](http://localhost:8000).

## Structure

```
├── index.html        Page d’accueil
├── page/             Autres pages et quiz
├── css/              Feuille de style
├── JS/               Scripts du quiz et de la page Apprendre
├── data/bdd.xml      Les 30 questions du quiz
└── img/              Images de la planète
```

## Auteur

Carl Chrys Nininahazwe — [CarlC44](https://github.com/CarlC44)

> Projet réalisé dans un cadre pédagogique. Krypton, Superman et les personnages associés appartiennent à DC Comics. Les images utilisées ne m’appartiennent pas.
