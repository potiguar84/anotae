import { NextRequest, NextResponse } from "next/server";
import AlunoService from "@/services/AlunoService";

export async function POST(req: NextRequest) {
  try {
    const { email, senha } = await req.json();
    if (!email || !senha) {
      return NextResponse.json(
        { error: "Email e senha são obrigatórios." },
        { status: 400 }
      );
    }

    const { token, expiresAt, alunoId, aluno } =
      await AlunoService.login(email, senha);

    return NextResponse.json({ token, expiresAt, alunoId, aluno });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Erro ao fazer login." },
      { status: 401 }
    );
  }
}

// GET /api/aluno/login?alunoId=123
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const alunoIdParam = searchParams.get("alunoId");

    if (!alunoIdParam) {
      return NextResponse.json(
        { error: "alunoId é obrigatório." },
        { status: 400 }
      );
    }

    const alunoId = Number(alunoIdParam);
    if (Number.isNaN(alunoId)) {
      return NextResponse.json(
        { error: "alunoId inválido." },
        { status: 400 }
      );
    }

    const aluno = await AlunoService.buscarAlunoPorId(alunoId);

    if (!aluno) {
      return NextResponse.json(
        { error: "Aluno não encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json(aluno);
  } catch (err: any) {
    console.error("[API][GET] /api/aluno/login error:", err);
    return NextResponse.json(
      { error: err?.message || "Erro ao buscar aluno." },
      { status: 500 }
    );
  }
}
