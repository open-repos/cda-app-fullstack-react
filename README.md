
ESPACE TEST COLOR
<style>
r { color: Red }
o { color: Orange }
g { color: Green }
</style>

- <r>TODO:</r> Important thing to do
- <o>TODO:</o> Less important thing to do
- <g>DONE:</g> Breath deeply and improve karma

# Projet Creation d'applicaiton FULLSTACK 09-13-08

Lien vers l'explication du projet [ICI](https://www.notion.so/Cr-ation-d-une-application-FULLSTACK-f1ca18c60dc34750ac60dc0c7a37116c)

VOIR Lien UTILES RESTAPI sur notion.

## Explication Initialisation BACK

---

- Vidéos LiveCoding: Enregistrement Partie 1 📹

- Etapes réalisées:
  - Création d'un dossier API  `mkdir api`puis `cd api/`
  - Initialisation du projet avec node package manager `npm init` (réponse à différente question notamment le repo, l'auteur, la description du projet, les éventuels tests, le nom du projet constitue le nom du dossier `root`)
  - Installation des libraires `npm install --save-dev typescript ts-node @types/node nodemon`.
    - Explications détaillés de la commande ci dessus:
      - `typescript`cette installation permet de lui dire qu'on va coder avec le langage typescript
      - `ts-node`pour faire du typescript avec node
      - `@types/node` pour pouvoir "typer" les variables , utiliser des interfaces (ce qui vient se rajouter a javascript)
      - `nodemon` pour lancer un processus node et le "watcher" pour qu'il se redémarre à chaque fois

- Lorsqu'on code en `typescript`il faut créer un fichier **tsconfig.json**.  Si on a pas installé de manière globale ou local le tsconfig on peut taper la commande suivant pour générer le **tsconfig.json** :  "`npx tsc --init`"

- Ce fichier **tsconfig.json** permet de convertir tous nos fichiers typescript en **javascript** (tous les fichiers inclus dans `"include": ["./src/**/*.ts"]` )

- Création d'un fichier `
index.ts`.

```
const greetings = async () => {
    const message: string = "Hello CPROM"
    console.log(typeof message)
    console.log(message)
}

greetings();
```

- La commande "`npx tsc`" créer un fichier dist dans lequel se trouve les fichiers typescript convertit en javascript

- Dans le package "`package.json`" il est possible de créer des `scripts`pour pouvoir executer ces scripts de bases de cette manière "npm run 'nom du scrip'" , exemple :

    ```
    npm run build
    ```

    Ci dessous ce trouve les script ajouté dans le fichier "`package.son`" :

    ```
    "scripts": {
    "watch": "npx tsc -w",
    "build": "npx tsc",
    "dev": "nodemon ./dist/index.js",
    "start": "node ./dist/index.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
   ```

## Explication Partie 2 - Initialisation FRONT

---

- Vidéos LiveCoding: Enregistrement Partie 2 📹

Pour le coté Front, on va créer et aller dans les dossiers "`mkdir web; cd web; mkdir src; cd src`".

On va ensuite créer un fichier "`index.html`" dans le chemin "`./web/src/`".

On créer un également un fichier **typescript** "`index.ts`" pour l'appeler dans le fichier "`index.html`" . Qui DOIT se placer en fin de la balise `<body>` , à savoir une fois que le DOM est rendu.

On peut installer les libraires souhaitées via la commande suivant :

```sh
npm install --save-dev parcel typescript
```

**"Parcel"** est un bundler qui va lancer un server pour nous et traduire notre fichier "`index.ts`" en langage javascript.  Comparé au back il va remplacer le `node` et le `tsc`. Il va servir de "builder" et d' "executable".
En appelant la commande ci dessous , **Parcel**  va "watcher" et "construire" notre appli. On peut voir que le dossier "dist" a été  créée suite à la commande ci dessous. :

```sh
npx parcel ./src/index.html
```

**Parcel** va interprété notre code html et va convertir à la fois le style "`less`" et notre script typescript "`index.ts`" dans le langage requis pour être lu à savoir, respectivement, le "`css`" et "`javascript`".

Dernière explication concernant la partie front , il s'agit d'expliquer la ligne de commande suivante, qui est présente dans le fichier "`index.ts`":

```ts
//Fichier index.ts
...
const toggleThemeButton = document.getElementById('toggle-switch-theme-color')
toggleThemeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark')
})
...
```

La premiere ligne de code permet de créer une varibale `toogleThemButton`qui va , par l'intermédiaire de l'API du browser "document", venir "écouter" l'élément HTML dont l'`id` est "`'toggle-switch-theme-color'`".
Ensuite a chaque fois que cet élément est "cliquez", "event" qu'on écoute, on va ajouter au "`body`" du HTML la class "`dark`" qui est défini dans notre fichier "`style.less`".

## Explication 3eme partie

---

- Vidéos LiveCoding: Enregistrement Partie 3  📹

Dans la partie BACK dossier **/api**.
On va faire utiliser Express qui est un framework minimaliste. Pour cela on fait  l'installation avec la commande : "`npm install --save express`".

L'idée est de créer un framework from scratch avec express.

Lorsqu'on ajout une librairie on va ajouter les "types" pour coder en **typescript**.
Pour installer les types il faut utiliser la commande : "`npm install --save-dev @types/express`".

Création d"un fichier "`server.ts`".
Dans ce fichier, on va :

- importer les "`types`" d'express avec la commande : "`import express from express`"
- créer une fonction "`createServer`" dont la constante est une interface dont le type se déclare : "`Express.Application`"
- On appelle ensuite cette fonction dans le fichier typescript "`index.ts`" . Dans ce fichier , on va créer un server grace à la fonction importer et on va "écouter" le server grâce à la commande : "`server.listen('numéro de port',fonction fléché a executer)`" soit un exemple : "`server.listen(3003,() => { console.log("site en écoute sur le serveur port 3003")})`".
- ATTENTION , il ne faut pas indiquer directement le port dans notre fichier script "`.ts`". Il faut créer des variables d'environnements. Pour cela il faut créer un fichier "`.env`" à la racine du dépot/projet local .
  - Pour ajouter des variables d'environnent dans le "`.env`" , on va d'abord éxécuter la comamnde:

        ```sh
        npm i -D dotenv
        ```

  - On peut ensuite importer cette libraire "``dotenv`" dans notre fichier "`ts`" avec la commande suivante :

        ```ts
        import dotenv from 'dotenv'
        ```

  - Le fichier "`.env`" accepte donc la définition de varibale , voir exemple ci dessous :

    ```sh
    PORT = 3002
    NODE_ENV = developpement
    ```

On pense à re-executer les deux commandes suivantes pour "build" et "watch"  (grâce aux deux scripts créés dans notre package.json) l'execution de notre fichier "typescript" :

```ts
npm run dev
npm run watch
```

## Explication Partie 4 - Express Router

- Vidéos LiveCoding: Enregistrement Partie 4  📹

## ENV

La bonne pratique pour le fichier "`.env`" est de mettre la définition du chemin et de l'appel des variables dans un fichier externe que l'on nomme "`config.ts`" .  
On immportera par la suite nos variables du "`.env`" par l'intermédiaire de ce fichier "`config.ts`".

### Router

Création d'un fichier "`router.ts`". Une route reçoit une requêt et envoie une réponse (HTTP).

Dans ce fichier,on importe request et response sont deux types (interface) d' "`express`".  On importe également une fonction "`Router`".

Définition de notre router via la commande :

```ts
const mainRouter: Router = Router();
export default mainRouter
// un seul export par défault qui du coup peut être importé sous un nom personnalisé dans un aute fichier. 
```

Dans le fichier "`server.ts`" on va venir fair la configuration de notre router.  

Quand on crée le server on va utilsier notre  "`router`" en tapant la commande :
:

```ts
server.use('',router);
```

On va définir nos routes et voir ce qui se passe dans les requêtes / réponses  dans le fichier "`router.ts`" :

```ts
mainRouter.get('/', (req,res) => {
  console.log('Request:', req)
  console.log('Response', res)
})
```

Le "`header`" en HTTP correspond aux informations liées à la demande (qui demande quoi, de quelle manière)

### BaseURL

Création dans le fichier "`.env`" on va créer des variables "`APP_BASE_URL`" pour pouvoir gérer les routes selon les versions, dev, prod, Api etc.

## Explication Partie 5  - Initialisation de notre router d'API

- Vidéos LiveCoding: Enregistrement Partie 5 et 6  📹

⚠️ Attention penser à ajouter `type="module"` dans le tag script de notre "`index.html`" car c'est parcel qui construit et du coup il faut lui préciser que c'est des types modules pour lui dire qu'il y a des imports ("dont notre import axios")  ⚠️

On rajoute libraire AXIOS, permettant de faire des requêtes HTTP et donc se connecter rapidement à notre API. AXIOS est sur les PROMISE et donc nous permet de faire des fonctions "`async`" et d'utiliser "`await`" pour nos requêtes HTTP.  

```sh
npm i -D axios
```

Puis on va externaliser notre utilisation de AXIOS dans une fichier "`api.ts`".  

### CORS  

Les cors sont en gros qui a le droit de faire les call d'API. Qui peut faire des choses sur mon API.  

Les "`origin`" de CORS doivent être mis dans le fichier "`.env`"  

## Explication Partie 6 - PRISMA

Dans le dossier "`api`" on installe prisma .  

```sh
npm install --save-dev  prisma
```

Toujours dans "`api`" on fait pour faire un projet from scratch:  

```sh
npx prisma init
```

On supprime le "`.env`" .  

On fait ensuite un migrate pour monter notre base de données . Il va créer les tables pour nous.  

Déplacement du schema de la base de données dans le dossier src. ⚠️ Pensez à préciser le chemin dans le package.json.

⚠️ 🔴 Une migration / migrate permet de prendre le schéma défini par prisma et crée les tables dans notre database.
L'utilité de faire des migrations c'est de pouvoir avoir un historique des modifications de la database.

Possibilité de gérer avec une interface notre base de données avec prisma studio.

## Explication Partie 7 - Front React

- Vidéos LiveCoding: Enregistrement Partie 7  📹
- Vidéos LiveCoding: Enregistrement Partie 7 - React-state-forms  📹
  - * Vidéos LiveCoding: Enregistrement Partie 7 - React-Base  📹

Explication dans le lien [ICI](https://www.notion.so/Parcel-React-Redux-f269ee47f4f844818e0933d28d44681e)

Dans le dossier `web`.
Installation de React avec la commande: `npm install --save-dev react`

On modifier l'architecture de notre dossier `web`. On place les fichiers "`api.ts constant.ts`" dans un dossier `js/utils`.

On crée un fichier `index.html` à la racine de notre dossier que l'on vient de créée "`js`".

Les packages nécéssaire pouvoir faire du REACT an appli web :
`npm install --save-dev react-dom`.
Installez aussi les "types" pour avoir React `npm install --save-dev @types/react`

Lorsqu'on crée un composant en React par une fonction fléchée , l'équivalent en Vanilla JS c'est par exemple : `document.body.appendChild('h2')`.

LifeCycle d'un composant (=noeud):

1. Composant est ajouté dans le DOM :
   - Exmeple Vannilla JS : `document.body.appendChild(subtitle)`
2. COmposé mise à jour dans le DOM
   - Exemple Vannilla JS : `subtitle.innerHTML="text update"`
3. Composant sort du DOM
   - Exemple Vannilla JS : `document.body.removeChild(subtitle)"`

Librairie appelé : "Hook" dont :

- `useEffect`
  
  ```tsx
  //useEffect va 'trigger' quand le composant est monté  et quand il s'update
  //
  import React, {useEffect} from "react"
  ```

  En deuxieme paramètre on peut préciser ce que l'on veut surveiller comme 'useState'

- `useState`

  ```tsx
  //useState va permettre d'être trigger par le useEffect
  //
  import React, {useState} from "react"

  // L'utilisation de state correspond aux différentes variables qui vont pouvroi évoluer
  //Mes states
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null)
    const [fieldError, setFieldError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

  ```

Création d'un dossier component (composant simple )
Créatio d'un dossier pages (composant complexes)

## Explication Partie 8 - BACK Implémentation Authnetification (POTSMAN, CRUD, PROJET DOSSIER API)

- Vidéos LiveCoding: Enregistrement Partie 8 - Back Implementation Authentification  📹

On peut tester sur POSTMAN nos requêtes API .
Exemple de reqêtes par rapport à notre bdd.

```sh
// Sur POSTMAN
GET "http://localhsot:3000/api/v2/posts"
```

Dans le dossier "`api/database`"  on va créer un dossier module dans lesquels on aura un dossier pour chaque table de notre bdd "`api/databse/user`".
⚠️ On va faire un CRUD PAR MODELE (minimum syndical). ⚠️

API = différentes routes qui vont nous amener a différents controller pour différent useCases.

Organisation de nos dossiers :

- api/module/user
  - useCases (chauqe useCase est indépendant le cas de cette organisation 🤙)
    - createUser
      - `createUser.ts` (Service)
        - ici on doit important des libraires pour "hasher" les passwords (exemple : argon2, bcrypt)
        - `npm install --save-dev argon2`
        -
      - `createUserController.ts` (permet de pouvoir recevoir reqûete et envoi une réponse GET et POST)
        - METHODE et le nom de la ROUTE exemple : `POST -> hhtp:localhsot:3000/api/v1/users`
        - Le controller va avoir accès a un service. Il va utiliser le service et analyser le corps de requêtes et gère la logique d'envoie une d'une réponse ⚠️<r>(le controller ne fait que ça)</r>⚠️
      - `index.ts` : fichier pour instancier nos classes
    - deleteUser
    - updateUser

  - `userRouter.ts` : ce fichier va permettre de définir la route pour les "users" et l'implémenter dans notre fichier principal de router `router.ts`
  - `userRepo.ts` : fichier "repo" permettant de faire des opération dans la couche de persistence (notre base de données) . On va mettre dedans les différentes fonctions pour effectuer des actions comme `"getUserbyEmail"`,`"exist"`etc avec l'utilisation de notre `ORM`
  
## Explication Partie 9 - Front Implémentation Authnetification (router Front, Guard)

- Vidéos LiveCoding: Enregistrement Partie 9 - Front Implementation Authentification  📹

Router en Back ce sont des endpoints qui va gérer les routes.
Router en Front est géré par React / Angular. Gérez a ajavascript en fonctin du path renseigné. Les components seront impacté par le path selon ce que l'on aura implémenté dans le code. 
