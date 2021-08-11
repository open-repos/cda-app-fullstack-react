// Racine du dossier database
import { PrismaClient } from ".prisma/client";

// ICI oN CREE UNE CONNEXION D ENOTRE BDD ET ON L`EXPORTE
const prisma = new PrismaClient();

export {prisma}