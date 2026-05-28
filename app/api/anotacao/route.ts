import { NextRequest, NextResponse } from "next/server";
import NotesService from "@/services/NotesService";
import MateriaService from "@/services/MateriaService";
import NotaService from "@/services/NotaService";

export async function GET(req: NextRequest) {
  try {
    const materiaId = req.nextUrl.searchParams.get("materiaId");
    const alunoId = req.nextUrl.searchParams.get("alunoId");

    if (!materiaId || !alunoId) {
      return NextResponse.json({ error: "Parâmetros 'materiaId' e 'alunoId' são obrigatórios." }, { status: 400 });
    }

    // Procurar notas via service: todas as anotações dessa matéria para esse aluno
    const notas = await NotaService.getNotasByMateriaAndAluno(
      Number(materiaId),
      Number(alunoId)
    );

    // Buscar nome da matéria via MateriaService
    let materiaNome = "",
    materia = null
    try {
      const materias = await MateriaService.listarMateriasPorAlunoComStats(Number(alunoId));
      const encontrada = materias.find((m: any) => m.id === Number(materiaId));
      if (encontrada) {
        materiaNome = encontrada.nome;
        materia = encontrada
      } else {
        return NextResponse.json({
          error: "Matéria não encontrada para o aluno informado.",
          notas: notas ?? [],
          nomeMateria: ""
        }, { status: 404 });
      }
    } catch (err: any) {
      return NextResponse.json({
        error: "Erro ao buscar o nome da matéria: " + (err.message ?? ""),
        notas: notas ?? [],
        nomeMateria: ""
      }, { status: 500 });
    }

    return NextResponse.json({
      nomeMateria: materiaNome,
      materia,
      notas: notas ?? []
    });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
