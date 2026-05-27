import { NextRequest, NextResponse } from "next/server";
import NotaService from "@/services/NotaService";

export async function GET(req: NextRequest) {
  try {
    const idParam = req.nextUrl.searchParams.get("id");
    if (!idParam) {
      return NextResponse.json({ error: "Parâmetro 'id' é obrigatório" }, { status: 400 });
    }

    const id = Number(idParam);
    if (isNaN(id)) {
      return NextResponse.json({ error: "Parâmetro 'id' inválido" }, { status: 400 });
    }

    const nota = await NotaService.getNotaById(id);
    if (!nota) {
      return NextResponse.json({ error: "Nota não encontrada" }, { status: 404 });
    }

    return NextResponse.json({ nota });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Erro ao buscar a nota" }, { status: 500 });
  }
}
