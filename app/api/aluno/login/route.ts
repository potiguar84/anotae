import { NextRequest, NextResponse } from "next/server";
import AlunoService from "@/services/AlunoService";

export async function POST(req: NextRequest) {
  try {
    const { email, senha } = await req.json();

    console.log({email, senha})
    if (!email || !senha) {
      return NextResponse.json(
        { error: "Email e senha são obrigatórios." },
        { status: 400 }
      );
    }

    const { token, expiresAt, alunoId, aluno } = await AlunoService.login(email, senha);

    return NextResponse.json({ token, expiresAt, alunoId, aluno });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Erro ao fazer login." },
      { status: 401 }
    );
  }
}
