// import suelement de la fonction depuis le fichier server.ts
// import possible car on a "export" la fonction
import {createServer} from "./server"

import dotenv from 'dotenv';

// Libraire path natif en nodejs
import path from 'path';

const envPath = path.join(__dirname, '../../');


dotenv.config({ path: envPath + '/.env'});

console.log(envPath + '.env')

const server = createServer();

// process inhérent à l'ordinateur 
// console.log(process.env.PORT);

server.listen(process.env.PORT,() => {
    // Cette commande ne fonctionne pas ...
    // console.log('Server is now running in ${process.env.PORT}');

    console.log('Server is now running in' +  process.env.PORT);
})