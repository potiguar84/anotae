import { Knex } from "knex";

// Migration base consolidada: cria todas as tabelas com o schema final.
export async function up(knex: Knex): Promise<void> {
  // Tabela de alunos
  await knex.schema.createTable("aluno", (t) => {
    t.increments("id").primary();
    t.string("nome").notNullable();
    t.string("email").unique().notNullable();
    t.string("senhaHash").notNullable();
    t.timestamp("dataCadastro").defaultTo(knex.fn.now());
  });

  // Tabela de matérias
  await knex.schema.createTable("materia", (t) => {
    t.increments("id").primary();
    t.string("nome").notNullable();

    // diaSemana agora como array de strings (ex: ["SEGUNDA", "QUARTA"])
    t.specificType("diaSemana", "text[]").notNullable();

    t.string("horarioInicio").notNullable();
    t.string("horarioFim").notNullable();
    t.string("professor");

    // Cor opcional (hex, ex: "#FF0000")
    t.string("cor", 7).nullable();

    t
      .integer("alunoId")
      .unsigned()
      .references("id")
      .inTable("aluno")
      .onDelete("CASCADE");
  });

  // Tabela de notas
  await knex.schema.createTable("nota", (t) => {
    t.increments("id").primary();

    // Título da nota
    t.string("titulo").notNullable().defaultTo("Sem título");

    // Conteúdo da nota
    t.text("texto").notNullable();

    t.timestamp("dataCriacao").defaultTo(knex.fn.now());
    t.timestamp("dataAtualizacao").defaultTo(knex.fn.now());

    t
      .integer("alunoId")
      .unsigned()
      .references("id")
      .inTable("aluno")
      .onDelete("CASCADE");

    t
      .integer("materiaId")
      .unsigned()
      .references("id")
      .inTable("materia")
      .onDelete("SET NULL");
  });

  // Tabela de anexos
  await knex.schema.createTable("anexo", (t) => {
    t.increments("id").primary();
    t.string("nomeFicheiro").notNullable();
    t.string("tipoFicheiro").notNullable();
    t.integer("tamanho").notNullable();
    t.string("caminho").notNullable();
    t.timestamp("dataUpload").defaultTo(knex.fn.now());

    t
      .integer("notaId")
      .unsigned()
      .references("id")
      .inTable("nota")
      .onDelete("CASCADE");
  });

  // Tabela de tokens de aluno (login/sessão)
  await knex.schema.createTable("aluno_token", (t) => {
    t.increments("id").primary();
    t
      .integer("alunoId")
      .unsigned()
      .references("id")
      .inTable("aluno")
      .onDelete("CASCADE");
    t.text("token").notNullable();
    t.timestamp("dataCriacao").defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists("aluno_token");
  await knex.schema.dropTableIfExists("anexo");
  await knex.schema.dropTableIfExists("nota");
  await knex.schema.dropTableIfExists("materia");
  await knex.schema.dropTableIfExists("aluno");
}
