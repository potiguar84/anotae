import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("aluno_token", (t) => {
    t.increments("id").primary();
    t.integer("alunoId").references("id").inTable("aluno").notNullable().onDelete("CASCADE");
    t.text("token").notNullable();
    t.timestamp("dataCriacao").defaultTo(knex.fn.now());
    t.timestamp("dataExpiracao").notNullable();
    t.boolean("revogado").defaultTo(false).notNullable();
    t.index(["alunoId", "token"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("aluno_token");
}
