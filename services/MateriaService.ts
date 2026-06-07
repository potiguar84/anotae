import db from "./db";

export type DiaSemana = "SEGUNDA" | "TERCA" | "QUARTA" | "QUINTA" | "SEXTA";

export interface Materia {
  id?: number;
  nome: string;
  diaSemana: DiaSemana;
  horarioInicio: string;
  horarioFim: string;
  professor?: string;
  alunoId: number;
}

class MateriaService {
  /**
   * Cria uma nova matéria associada a um aluno.
   * @returns id da matéria criada
   */
  async criarMateria(data: Omit<Materia, "id">): Promise<number> {
    const [id] = await db("materia")
      .insert({
        nome: data.nome,
        diaSemana: data.diaSemana,
        horarioInicio: data.horarioInicio,
        horarioFim: data.horarioFim,
        professor: data.professor,
        alunoId: data.alunoId,
      })
      .returning("id");

    return typeof id === "object" && (id as any).id ? (id as any).id : (id as number);
  }
}

export default new MateriaService();
