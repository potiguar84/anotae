import db from "./db";

export interface Nota {
  id: number;
  titulo: string;
  texto: string;
  dataCriacao: Date;
  dataAtualizacao?: Date;
  materiaId: number;
}

class NotaService {
  async getNotasByMateriaAndAluno(materiaId: number): Promise<Nota[]> {
    return db("nota")
      .where({
        materiaId,
      })
      .select("id", "titulo", "texto", "dataCriacao", "materiaId")
      .orderBy("dataCriacao", "desc");
  }

  async getNotaById(id: number): Promise<Nota | undefined> {
    const nota = await db("nota")
      .where({ id })
      .first<Nota | undefined>("id", "titulo", "texto", "dataCriacao", "materiaId");

    return nota ?? undefined;
  }

  async criarNota(params: {
    materiaId: number;
    titulo: string;
    texto: string;
  }): Promise<Nota> {
    const [notaCriada] = await db("nota")
      .insert({
        materiaId: params.materiaId,
        titulo: params.titulo,
        texto: params.texto,
        dataCriacao: new Date().toISOString(),
      })
      .returning(["id", "titulo", "texto", "dataCriacao", "materiaId"]);

    return notaCriada;
  }

  async atualizarNota(params: {
    id: number;
    materiaId: number;
    titulo: string;
    texto: string;
  }): Promise<Nota | null> {
    const [notaAtualizada] = await db("nota")
      .where({ id: params.id })
      .update({
        materiaId: params.materiaId,
        titulo: params.titulo,
        texto: params.texto,
      })
      .returning(["id", "titulo", "texto", "dataCriacao", "materiaId"]);

    return notaAtualizada ?? null;
  }

  async listarNotasPorAlunoOrdenadasPorDataDesc(alunoId: number) {
    return db("nota")
      .join("materia", "nota.materiaId", "materia.id")
      .where("materia.alunoId", alunoId)
      .select(
        "nota.id",
        "nota.titulo",
        "nota.texto",
        "nota.dataCriacao",
        "nota.materiaId"
      )
      .orderBy("nota.dataCriacao", "desc");
  }
}

export default new NotaService();
