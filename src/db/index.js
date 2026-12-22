import "dotenv/config"; // pour lire les variables d'environnement
import { drizzle } from "drizzle-orm/libsql";
// correspond au nom de la variable dans .env

export const db = drizzle({
  // logger: true,
  connection: {
    url: process.env.DATABASE_URL,
    // jeton Turso, ignoré si la base est un fichier local
    authToken: process.env.DATABASE_AUTH_TOKEN,
  },
  schema: "./src/db/schema",
});