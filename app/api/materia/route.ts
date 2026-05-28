import { NextRequest, NextResponse } from "next/server";
import MateriaService from "@/services/MateriaService";
import db from "@/services/db";

// Buscar todas as matérias com stats (GET)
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

    const materias = await MateriaService.listarMateriasPorAlunoComStats(alunoId);

    return NextResponse.json({ materias });
  } catch (e: any) {
    console.error("[API][GET] /api/materia error:", e);
    return NextResponse.json(
      { error: e?.message || "Erro ao buscar matérias." },
      { status: 500 }
    );
  }
}

// Criação de nova matéria (POST)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      nome,
      diaSemana,
      horarioInicio,
      horarioFim,
      professor,
      cor,
      alunoId,
    } = body;

    // Validação básica dos campos obrigatórios
    if (
      !nome ||
      !diaSemana ||
      !horarioInicio ||
      !horarioFim ||
      !alunoId
    ) {
      return NextResponse.json(
        { error: "Campos obrigatórios ausentes." },
        { status: 400 }
      );
    }

    // Checagem extra: diaSemana válido
    const diasValidos = [
      "SEGUNDA",
      "TERCA",
      "QUARTA",
      "QUINTA",
      "SEXTA",
      "SABADO",
      "DOMINGO",
    ];

    diaSemana.map((d: string) => {
      if (!diasValidos.includes(d)) {
        return NextResponse.json(
          { error: "Dia da semana inválido." },
          { status: 400 }
        );
      }

    })

    // Criação da matéria
    const [id] = await db("materia").insert({
      nome,
      diaSemana,
      horarioInicio,
      horarioFim,
      professor: professor || null,
      cor: cor || null,
      alunoId,
    }).returning("id");

    return NextResponse.json({
      success: true,
      id: typeof id === "object" && id.id ? id.id : id,
    });
  } catch (e: any) {
    console.error("[API][POST] /api/materia error:", e);
    return NextResponse.json(
      { error: e?.message || "Erro ao criar matéria." },
      { status: 500 }
    );
  }
}
