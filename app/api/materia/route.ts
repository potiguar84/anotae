import { NextRequest, NextResponse } from "next/server";
import db from "@/services/db";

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
    if (!diasValidos.includes(diaSemana)) {
      return NextResponse.json(
        { error: "Dia da semana inválido." },
        { status: 400 }
      );
    }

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
    return NextResponse.json(
      { error: e?.message || "Erro ao criar matéria." },
      { status: 500 }
    );
  }
}
