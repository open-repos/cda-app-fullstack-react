// Racine du dossier database
import { PrismaClient } from ".prisma/client";

// ICI oN CREE UNE CONNEXION DE NOTRE BDD ET ON L`EXPORTE
const prisma = new PrismaClient({ log: ['query'] });


export {prisma}