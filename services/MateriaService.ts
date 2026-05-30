import db from "./db";

export type DiaSemana = "SEGUNDA" | "TERCA" | "QUARTA" | "QUINTA" | "SEXTA";

export interface Materia {
  id?: number;
  nome: string;
  diaSemana: DiaSemana[]; // agora array!
  horarioInicio: string;
  horarioFim: string;
  professor?: string;
  alunoId: number;
  cor?: string; // hexadecimal, exemplo: "#FF0000"
}

export interface MateriaComNotas extends Omit<Materia, "diaSemana"> {
  diaSemana: DiaSemana[];
  notasCount: number;
  ultimaNotaData: Date | null;
  ultimaNotaTitulo: string | null;
  ultimoConteudoNota: string | null;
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
    const materias = await db("materia as m")
      .leftJoin("nota as n", "n.materiaId", "m.id")
      .select(
        "m.id",
        "m.nome",
        "m.diaSemana",
        "m.horarioInicio",
        "m.horarioFim",
        "m.professor",
        "m.alunoId",
        "m.cor",
        "n.*",
      )
      .where("m.alunoId", alunoId)
      // .orderBy("m.diaSemana")
      // .orderBy("m.horarioInicio")
      // .select(
      //   db.raw("COUNT(n.id)::int as notasCount"),
      //   db.raw('MAX("n"."dataCriacao") as "ultimaNotaData"'),
      //   db.raw(`(
      //     SELECT nt.titulo 
      //     FROM nota nt 
      //     WHERE nt.materiaId = m.id
      //     ORDER BY nt.dataCriacao DESC 
      //     LIMIT 1
      //   ) as ultimaNotaTitulo`),
      //   db.raw(`(
      //     SELECT LEFT(nt.texto, 50)
      //     FROM nota nt
      //     WHERE nt.materiaId = m.id
      //     ORDER BY nt.dataCriacao DESC
      //     LIMIT 1
      //   ) as ultimoConteudoNota`)
      // );

    // retorno padronizado: ultimaNotaData pode vir como string/null. Converter para Date/null.
    return materias.map((materia: any) => ({
      ...(materia as Materia),
      notasCount: materia.notascount ?? 0,
      ultimaNotaData: materia.ultimanotadata ? new Date(materia.ultimanotadata) : null,
      ultimaNotaTitulo: materia.ultimanotatitulo ?? null,
      ultimoConteudoNota: materia.ultimocontenudonota ?? null,
    }));
  }
}

export default new MateriaService();
