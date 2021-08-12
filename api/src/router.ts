import {Router, Request, Response} from 'express';
import { prisma } from './database';
import { userRouter } from './modules/user/useRouter';
const mainRouter: Router = Router();

mainRouter.get("/", (_: Request,res: Response) => {
    res.send('voici la racine')
})

mainRouter.get('/posts', async (_:Request, res:Response) => {
    const posts = await prisma.post.findMany();
    res.send(posts);
})

mainRouter.use('/users',userRouter)

export  {mainRouter}




