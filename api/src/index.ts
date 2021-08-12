// import suelement de la fonction depuis le fichier server.ts
// import possible car on a "export" la fonction
import {createServer} from "./server"
import {PORT,NODE_ENV} from "./config"
import { prisma } from "./database/index";


const main = async () => {
    const server = await createServer();

    const posts = await prisma.post.findMany();
    console.log(posts);

    server.listen(PORT, () => {
        console.log(`Server is now running on port ${PORT}`)
    })
}

// FONCTION DE BASE OU ON CREE NOTRE SERVER , ON TETS AVEC NOTRE ORM ET UN PORT POUR ECOUTER
main();