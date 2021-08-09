// Import possible grâce a l'install via npm des types
import express from "express";

// Création d'une fonction
export const createServer = () => {
    // ici on appelle justement express que l'on a importé
    // Création du server express en précisant le type par les ":"" grâce à TS
    const server = express();

    return server
}

