import db from "./db";

export interface Nota {
  id: number;
  titulo: string;
  texto: string;
  dataCriacao: Date;
  dataAtualizacao?: Date;
  alunoId: number;
  materiaId: number;
}

class NotaService {
  async getNotasByMateriaAndAluno(materiaId: number, alunoId: number): Promise<Nota[]> {
    return db("nota")
      .where({
        materiaId
      })
      .select("id", "titulo", "texto", "dataCriacao")
      .orderBy("dataCriacao", "desc");
  }
}

export default new NotaService();
