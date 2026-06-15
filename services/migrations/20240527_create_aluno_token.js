exports.up = async function(knex) {
  await knex.schema.createTable("aluno_token", (t) => {
    t.increments("id").primary();
    t.integer("alunoId").references("id").inTable("aluno").notNullable().onDelete("CASCADE");
    t.text("token").notNullable();
    t.timestamp("dataCriacao").defaultTo(knex.fn.now());
    t.timestamp("dataExpiracao").notNullable();
    t.boolean("revogado").defaultTo(false).notNullable();
    t.index(["alunoId", "token"]);
  });
};

exports.down = async function(knex) {
  await knex.schema.dropTableIfExists("aluno_token");
};
