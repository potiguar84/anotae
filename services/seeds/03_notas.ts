import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
  // Limpa a tabela antes de inserir (respeitando FK)
  await knex("nota").del();

  // Busca matérias existentes para respeitar a chave estrangeira
  const materias = await knex("materia").select("id");

  if (!materias.length) {
    console.warn("Nenhuma matéria encontrada para criar notas seed.");
    return;
  }

  const notas: any[] = [];

  for (const materia of materias) {
    notas.push(
      {
        titulo: "Introdução ao conteúdo",
        texto:
          "Resumo inicial da disciplina com conceitos fundamentais e visão geral do conteúdo que será estudado ao longo do semestre.",
        materiaId: materia.id,
        dataCriacao: new Date(),
      },
      {
        titulo: "Resumo da aula 2",
        texto:
          "Anotações detalhadas da segunda aula, abordando exemplos práticos e exercícios resolvidos em sala.",
        materiaId: materia.id,
        dataCriacao: new Date(Date.now() - 1000 * 60 * 60 * 24),
      },
      {
        titulo: "Revisão para prova",
        texto:
          "Tópicos mais importantes para a avaliação, incluindo definições, fórmulas e explicações resumidas dos principais conceitos.",
        materiaId: materia.id,
        dataCriacao: new Date(Date.now() - 1000 * 60 * 60 * 48),
      }
    );
  }

  await knex("nota").insert(notas);
}
