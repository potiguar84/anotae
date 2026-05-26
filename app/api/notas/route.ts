import { NextRequest, NextResponse } from "next/server";
import NotaService from "@/services/NotaService";

// GET /api/notas?alunoId=123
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

    const notas = await NotaService.listarNotasPorAlunoOrdenadasPorDataDesc(alunoId);

    return NextResponse.json(notas);
  } catch (e: any) {
    console.error("[API][GET] /api/notas error:", e);
    return NextResponse.json(
      { error: e?.message || "Erro ao buscar notas." },
      { status: 500 }
    );
  }
}
