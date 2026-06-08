import knex from "knex";

const db = knex({
  client: "pg",
  connection: {
    host: process.env.PG_HOST || "localhost",
    port: Number(process.env.PG_PORT) || 5432,
    user: process.env.PG_USER || "postgres",
    password: process.env.PG_PASSWORD || "password",
    database: process.env.PG_DATABASE || "anotae",
  },
  pool: { min: 2, max: 10 },
});

export default db;
