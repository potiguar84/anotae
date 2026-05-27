import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("nota", (t) => {
    t.string("titulo").notNullable().defaultTo("Sem título");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("nota", (t) => {
    t.dropColumn("titulo");
  });
}
