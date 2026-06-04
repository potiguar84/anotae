"use server";

import { NextResponse } from "next/server";
import AnexoService from "@/services/AnexoService";
import { IncomingForm } from "formidable";
import { promises as fs } from "fs";

// Next.js (App Router) não faz parsing multipart automaticamente: usamos 'formidable'.
export const dynamic = "force-dynamic";

/**
 * Upload de anexo de anotação.
 * Espera-se multipart/form-data com campos: file (arquivo), notaId (id da nota).
 */
export async function uploadAnexoDeAnotacao(req: Request) {
  const form = new IncomingForm({ maxFileSize: 5 * 1024 * 1024 });
  const { files, fields } = await new Promise<{ files: any; fields: any }>((resolve, reject) => {
    form.parse(req as any, (err: any, fields: any, files: any) => {
      if (err) return reject(err);
      resolve({ files, fields });
    });
  });

  const file = files?.file;
  const notaId = Number(fields.notaId || 0);

  if (!file || !file.filepath || !notaId) {
    return NextResponse.json({ error: "Arquivo ou notaId inválido" }, { status: 400 });
  }

  const buffer = await fs.readFile(file.filepath);

  try {
    const url = await AnexoService.salvarAnexo(buffer, file.originalFilename, file.mimetype, notaId);
    return NextResponse.json({ url });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

export { uploadAnexoDeAnotacao as POST };

export const runtime = "nodejs";
