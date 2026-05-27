import db from "./db";

interface Note {
  id?: number;
  titulo: string;
  texto: string;
  dataCriacao?: Date;
  dataAtualizacao?: Date;
}

class NotesService {
  async getAll(): Promise<Note[]> {
    return await db("nota").select("*").orderBy("dataCriacao", "desc");
  }

  async getById(id: number): Promise<Note | undefined> {
    return await db("nota").where({ id }).first();
  }

  async create(note: Pick<Note, "titulo" | "texto">): Promise<number[]> {
    return await db("nota").insert(note).returning("id");
  }

  async update(id: number, titulo: string, texto: string): Promise<number> {
    return await db("nota")
      .where({ id })
      .update({ titulo, texto, dataAtualizacao: new Date() });
  }

  async delete(id: number): Promise<number> {
    return await db("nota").where({ id }).del();
  }
}

export default new NotesService();
