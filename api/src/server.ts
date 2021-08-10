// Import possible grâce a l'install via npm des types
import express from "express";
import cors from 'cors';
import {mainRouter} from './router';
import {APP_BASE_URL} from "./config"
// Création d'une fonction
export const createServer = () => {
    // ici on appelle justement express que l'on a importé
    // Création du server express en précisant le type par les ":"" grâce à TS
    const server = express();

    // Définition des cors

    // On précise qui peut venir faire des "choses" coté front . Du coup on pourra mettre des noms de domaines précis etc 
    server.use(cors({
        origin:"http://localhost:1234"
    }
    ))


    // On défini l'url d'accès à ce router
    server.use(APP_BASE_URL, mainRouter)

    return server
}

