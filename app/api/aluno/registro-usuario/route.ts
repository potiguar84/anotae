import { NextRequest, NextResponse } from "next/server";
import AlunoService from "@/services/AlunoService";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const nome = (body.nome || "").trim();
    const email = (body.email || "").trim();
    const senha = body.senha || "";
    const curso = body.curso || null;

    if (!nome || !email || !senha) {
      return NextResponse.json({ error: "Nome, email e senha são obrigatórios." }, { status: 400 });
    }

    // Gera hash da senha antes de passar para o serviço
    const senhaHash = await bcrypt.hash(senha, 10);

    // cria aluno (retorno será id)
    const id = await AlunoService.criarAluno({ nome, email, senhaHash, curso });

    return NextResponse.json({ success: true, id, curso });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "Erro ao criar aluno." }, { status: 500 });
  }
}
