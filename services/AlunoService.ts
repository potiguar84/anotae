

import db from "./db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export interface Aluno {
  id?: number;
  nome: string;
  email: string;
  curso?: string;
  senhaHash: string;
  dataCadastro?: Date;
}

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";
const JWT_EXPIRE_SECONDS = 60 * 60 * 3;

class AlunoService {
  /**
   * Cria um novo aluno na base de dados.
   */
  async criarAluno({ nome, email, senhaHash, curso }: Omit<Aluno, "id" | "dataCadastro">): Promise<number> {
    const [id] = await db("aluno").insert({ nome, email, senhaHash, curso }).returning("id");
    return typeof id === "object" && id.id ? id.id : id;
  }

  /**
   * Busca as informações do aluno pelo ID.
   */
  async buscarAlunoPorId(id: number): Promise<Aluno | undefined> {
    return db("aluno")
      .where({ id })
      .first<Aluno | undefined>("id", "nome", "email", "dataCadastro", "curso");
  }

  /**
   * Faz login, valida senha e grava token no banco.
   */
  async login(email: string, senha: string): Promise<{ token: string; expiresAt: Date; alunoId: number, aluno: any }> {
    const aluno = await db("aluno").where({ email }).first();
    if (!aluno) throw new Error("Aluno não encontrado");  

    const senhaValida = await bcrypt.compare(senha, aluno.senhaHash);
    if (!senhaValida) throw new Error("Aluno ou senha inválidos");

    const expiresAt = new Date(Date.now() + JWT_EXPIRE_SECONDS * 1000);
    const payload = {
      sub: aluno.id,
      email: aluno.email,
      type: "access",
    };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRE_SECONDS });

    await db("aluno_token").insert({
      alunoId: aluno.id,
      token,
      dataCriacao: new Date(),
      dataExpiracao: expiresAt,
      revogado: false,
    });

    return {
      token,
      expiresAt,
      alunoId: Number(aluno.id),
      aluno: aluno
    };
  }

  /**
   * Valida um token JWT e verifica validade/estado na base.
   */
  async validarToken(token: string): Promise<{ alunoId: number }> {
    let payload: jwt.JwtPayload | string | undefined;
    try {
      payload = jwt.verify(token, JWT_SECRET);
    } catch {
      throw new Error("Token inválido");
    }

    const reg = await db("aluno_token")
      .where({ token })
      .andWhere("revogado", false)
      .andWhere("dataExpiracao", ">", new Date())
      .first();

    if (!reg) throw new Error("Token não autorizado ou expirado");
    return { alunoId: reg.alunoId };
  }

  /**
   * Revoga um token (logout).
   */
  async revogarToken(token: string): Promise<void> {
    await db("aluno_token").where({ token }).update({ revogado: true });
  }
}

export default new AlunoService();
