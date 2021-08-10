import {Router, Request, Response} from 'express';

const mainRouter: Router = Router();

mainRouter.get("/", (req,res) => {
    res.send('voici la raince')
})


export  {mainRouter}




