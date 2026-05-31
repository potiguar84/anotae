import type { Knex } from "knex";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);



const config: { [key: string]: Knex.Config } = {
  development: {
    client: "pg",
    connection: {
      host: process.env.PG_HOST || "localhost",
      port: Number(process.env.PG_PORT) || 5432,
      user: process.env.PG_USER || "postgres",
      password: process.env.PG_PASSWORD || "password",
      database: process.env.PG_DATABASE || "anotae",
    },
    migrations: {
      extension: "ts",
      directory: path.resolve(__dirname, "services/migrations"),
    },
    seeds: {
      directory: path.resolve(__dirname, "services/seeds")
    }
  },
};

export default config