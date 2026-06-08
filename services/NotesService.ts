import db from "./db";

interface Note {
  id?: number;
  content: string;
  created_at?: Date;
  updated_at?: Date;
}

class NotesService {
  async getAll(): Promise<Note[]> {
    return await db('notes').select('*').orderBy('created_at', 'desc');
  }

  async getById(id: number): Promise<Note | undefined> {
    return await db('notes').where({ id }).first();
  }

  async create(note: Pick<Note, 'content'>): Promise<number[]> {
    return await db('notes').insert(note).returning('id');
  }

  async update(id: number, content: string): Promise<number> {
    return await db('notes').where({ id }).update({ content, updated_at: new Date() });
  }

  async delete(id: number): Promise<number> {
    return await db('notes').where({ id }).del();
  }
}

export default new NotesService();
