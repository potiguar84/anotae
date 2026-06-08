import type { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
  // Limpa todos os alunos existentes
  await knex("aluno").del();

  // Insere alunos de exemplo
  await knex("aluno").insert([
    {
      id: 1,
      nome: "Diego",
      email: "diego@example.com",
      senhaHash: "hash-senha-diego", // em produção, usar hash real (bcrypt/argon2)
      dataCadastro: knex.fn.now(),
    },
    {
      id: 2,
      nome: "Maria",
      email: "maria@example.com",
      senhaHash: "hash-senha-maria",
      dataCadastro: knex.fn.now(),
    },
  ]);
}
