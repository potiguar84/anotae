"use server";

import AnexoService from "@/services/AnexoService";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "Arquivo ou notaId inválido" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const url = await AnexoService.salvarAnexo(
      buffer,
      file.name || "anexo",
      file.type || "application/octet-stream",
    );

    return NextResponse.json({ url });
  } catch (e: any) {
    console.error(e)
    return NextResponse.json(
      { error: e.message ?? "Erro ao processar upload" },
      { status: 400 }
    );
  }
}
