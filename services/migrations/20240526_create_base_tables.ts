import { Knex } from "knex";

// Migration para criar as tabelas iniciais baseadas no diagrama em mermaid.
export async function up(knex: Knex): Promise<void> {
  // ENUM de dia da semana (usando string — o enum DiaSemana será modelado com checagem na aplicação)
  await knex.schema.createTable("aluno", (t) => {
    t.increments("id").primary();
    t.string("nome").notNullable();
    t.string("email").unique().notNullable();
    t.string("senhaHash").notNullable();
    t.timestamp("dataCadastro").defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("materia", (t) => {
    t.increments("id").primary();
    t.string("nome").notNullable();
    t.enu("diaSemana", ["SEGUNDA", "TERCA", "QUARTA", "QUINTA", "SEXTA", "SABADO", "DOMINGO"]).notNullable();
    t.string("horarioInicio").notNullable();
    t.string("horarioFim").notNullable();
    t.string("professor");
    t.integer("alunoId").unsigned().references("id").inTable("aluno").onDelete("CASCADE");
  });

  await knex.schema.createTable("nota", (t) => {
    t.increments("id").primary();
    t.text("texto").notNullable();
    t.timestamp("dataCriacao").defaultTo(knex.fn.now());
    t.timestamp("dataAtualizacao").defaultTo(knex.fn.now());
    t.integer("alunoId").unsigned().references("id").inTable("aluno").onDelete("CASCADE");
    t.integer("materiaId").unsigned().references("id").inTable("materia").onDelete("SET NULL");
  });

  await knex.schema.createTable("anexo", (t) => {
    t.increments("id").primary();
    t.string("nomeFicheiro").notNullable();
    t.string("tipoFicheiro").notNullable();
    t.integer("tamanho").notNullable();
    t.string("caminho").notNullable();
    t.timestamp("dataUpload").defaultTo(knex.fn.now());
    t.integer("notaId").unsigned().references("id").inTable("nota").onDelete("CASCADE");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("anexo");
  await knex.schema.dropTableIfExists("nota");
  await knex.schema.dropTableIfExists("materia");
  await knex.schema.dropTableIfExists("aluno");
}
