import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
  await knex("materia").del();

  await knex("materia").insert([
    {
      nome: "Banco de Dados",
      diaSemana: ["SEGUNDA", "TERCA"],
      horarioInicio: "08:00",
      horarioFim: "09:40",
      professor: "Prof. João",
      cor: "#675AF6",
      alunoId: 1
    },
    {
      nome: "Inteligência Artificial",
      diaSemana: ["TERCA"],
      horarioInicio: "10:00",
      horarioFim: "11:40",
      professor: "Profa. Maria",
      cor: "#46B17E",
      alunoId: 1
    },
    {
      nome: "Engenharia de Software",
      diaSemana: ["QUARTA", "SEXTA"],
      horarioInicio: "14:00",
      horarioFim: "15:40",
      professor: "Prof. Carlos",
      cor: "#FFA940",
      alunoId: 1
    },
    {
      nome: "Estruturas de Dados",
      diaSemana: ["QUINTA"],
      horarioInicio: "16:00",
      horarioFim: "17:40",
      professor: "Prof. Ana",
      cor: "#7B93FF",
      alunoId: 1
    },
    {
      nome: "Matemática Discreta",
      diaSemana: ["SEXTA", "SEGUNDA"],
      horarioInicio: "18:00",
      horarioFim: "19:40",
      professor: "Prof. Lucia",
      cor: "#FF4081",
      alunoId: 1
    }
  ]);
}
