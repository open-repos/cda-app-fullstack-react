// import suelement de la fonction depuis le fichier server.ts
// import possible car on a "export" la fonction
import {createServer} from "./server"
import {PORT,NODE_ENV} from "./config"
import { prisma } from "./database/index";


console.log(prisma);

const main = async () => {
    const  server = createServer();

    // process inhérent à l'ordinateur 
    // console.log(process.env.PORT);
    const posts = await prisma.post.findMany()
    console.log(posts);
    
    server.listen(PORT,() => {
        // Cette commande ne fonctionne pas ...
        // console.log('Server is now running in ${process.env.PORT}');
    
        console.log(`Server is now running in port ${PORT}  in  ${NODE_ENV} mode`);
    })

}

main();