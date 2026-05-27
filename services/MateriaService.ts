import db from "./db";

export type DiaSemana = "SEGUNDA" | "TERCA" | "QUARTA" | "QUINTA" | "SEXTA" | "SABADO" | "DOMINGO";

export interface Materia {
  id: number;
  nome: string;
  diaSemana: DiaSemana[];
  horarioInicio: string;
  horarioFim: string;
  professor?: string;
  alunoId: number;
  cor: string;
}

export interface INota {
      id: number,
      titulo: string,
      texto: string,
      dataCriacao: Date,
      dataAtualizacao: Date,
      alunoId: number,
      materiaId: number,
    }

export interface MateriaComNotas extends Materia {
  notas: Array<INota>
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
        cor: data.cor,
      })
      .returning("id");

    return typeof id === "object" && (id as any).id ? (id as any).id : (id as number);
  }

  /**
   * Lista todas as matérias de um aluno,
   * trazendo o número de notas da matéria, a data e o título da última nota.
   */

  async listarMateriasPorAlunoComStats(alunoId: number): Promise<MateriaComNotas[]> {
    const materias: Array<MateriaComNotas> = 
      await db("materia as m")
        .leftJoin("nota as n", "n.materiaId", "m.id")
        .where("m.alunoId", alunoId)
        .groupBy("m.id")
        .select(
          "m.*",
          db.raw(`
            COALESCE(
              json_agg(n.*) FILTER (WHERE n.id IS NOT NULL),
              '[]'
            ) as notas
          `)
        );

        return materias

    // retorno padronizado: ultimaNotaData pode vir como string/null. Converter para Date/null.
  }
 
  async buscarMateriaPorId(id: number): Promise<MateriaComNotas> {
    const materias: Array<MateriaComNotas> = 
      await db("materia as m")
        .leftJoin("nota as n", "n.materiaId", "m.id")
        .where("m.id", id)
        .groupBy("m.id")
        .select(
          "m.*",
          db.raw(`
            COALESCE(
              json_agg(n.*) FILTER (WHERE n.id IS NOT NULL),
              '[]'
            ) as notas
          `)
        );

        return materias[0]

    // retorno padronizado: ultimaNotaData pode vir como string/null. Converter para Date/null.
  }
}

export default new MateriaService();
