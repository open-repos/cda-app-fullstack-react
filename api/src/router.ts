import {Router, Request, Response} from 'express';

const mainRouter: Router = Router();

mainRouter.get("/", (_: Request,res: Response) => {
    res.send('voici la racine')
})


export  {mainRouter}




