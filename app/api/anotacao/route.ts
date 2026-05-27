import { NextRequest, NextResponse } from "next/server";
import NotesService from "@/services/NotesService";
import MateriaService from "@/services/MateriaService";
import NotaService from "@/services/NotaService";

export async function GET(req: NextRequest) {

  try {
    const materiaId = req.nextUrl.searchParams.get("materiaId");

    if (!materiaId) {
      return NextResponse.json({ error: "Parâmetro 'materiaId' é obrigatórios." }, { status: 400 });
    }

    // Procurar notas via service: todas as anotações dessa matéria para esse aluno
    const notas = await NotaService.getNotasByMateriaAndAluno(
      Number(materiaId),
    );

    // Buscar nome da matéria via MateriaService
    let materiaNome = "",
    materia = null
    try {
      materia = await MateriaService.buscarMateriaPorId(Number(materiaId));
      if (materia) {
        materiaNome = materia.nome;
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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { materiaId, titulo, texto } = body;

    if (!materiaId || !titulo || !texto) {
      return NextResponse.json(
        { error: "Campos obrigatórios: materiaId, titulo, texto." },
        { status: 400 }
      );
    }

    const notaCriada = await NotaService.criarNota({
      materiaId: Number(materiaId),
      titulo,
      texto,
    });

    return NextResponse.json({ success: true, nota: notaCriada });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, materiaId, titulo, texto } = body;

    if (!id || !materiaId || !titulo || !texto) {
      return NextResponse.json(
        { error: "Campos obrigatórios: id, materiaId, titulo, texto." },
        { status: 400 }
      );
    }

    const notaAtualizada = await NotaService.atualizarNota({
      id: Number(id),
      materiaId: Number(materiaId),
      titulo,
      texto,
    });

    if (!notaAtualizada) {
      return NextResponse.json(
        { error: "Nota não encontrada para atualizar." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, nota: notaAtualizada });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
