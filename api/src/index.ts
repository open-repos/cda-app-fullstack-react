// import suelement de la fonction depuis le fichier server.ts
// import possible car on a "export" la fonction
import {createServer} from "./server"
import {PORT,NODE_ENV} from "./config"

const server = createServer();

// process inhérent à l'ordinateur 
// console.log(process.env.PORT);

server.listen(PORT,() => {
    // Cette commande ne fonctionne pas ...
    // console.log('Server is now running in ${process.env.PORT}');

    console.log('Server is now running in ' +  PORT + ' in ' + NODE_ENV);
})