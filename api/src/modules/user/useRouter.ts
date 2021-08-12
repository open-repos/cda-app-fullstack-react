//ROUTER DE MON USER 
import {Router} from 'express'

const userRouter = Router ();

userRouter.get('/',(req, res)=> {
    console.log('GET USERS')
})

export {userRouter}