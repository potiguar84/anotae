import db from "./db";

export interface Aluno {
  id?: number;
  nome: string;
  email: string;
  senhaHash: string;
  dataCadastro?: Date;
}

class AlunoService {
  /**
   * Cria um novo aluno na base de dados.
   * @param aluno Dados do aluno novo.
   * @returns O id do aluno criado.
   */
  async criarAluno({ nome, email, senhaHash }: Omit<Aluno, "id" | "dataCadastro">): Promise<number> {
    const [id] = await db("aluno").insert({ nome, email, senhaHash }).returning("id");
    return typeof id === "object" && id.id ? id.id : id; // Compatibilidade PG e SQLite
  }

  // Você pode adicionar métodos como buscarPorEmail, listarTodos etc, conforme necessidade
}

export default new AlunoService();
