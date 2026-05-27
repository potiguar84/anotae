import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("materia", (t) => {
    t.string("cor", 7).nullable(); // Exemplo: "#FF0000"
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("materia", (t) => {
    t.dropColumn("cor");
  });
}
