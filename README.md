# Projet Creation d'applicaiton FULLSTACK 09-13-08

Lien vers l'explication du projet [ICI](https://www.notion.so/Cr-ation-d-une-application-FULLSTACK-f1ca18c60dc34750ac60dc0c7a37116c)


## Explication Initialisation BACK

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


