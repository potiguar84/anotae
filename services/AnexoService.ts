import db from "./db";
import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

export interface Anexo {
  id?: number;
  nomeFicheiro: string;
  tipoFicheiro: string;
  tamanho: number;
  caminho: string;
  dataUpload?: Date;
  notaId: number;
}

const UPLOAD_DIR = path.resolve(process.cwd(), "public/uploads");

export class AnexoService {
  /**
   * Tratar o buffer da imagem para garantir tamanho máximo de 3MB.
   * Se maior que 3MB, aplica compressão resize/qualidade com sharp.
   */
  private async tratarImagem(buffer: Buffer): Promise<Buffer> {
    if (buffer.length <= 3 * 1024 * 1024) {
      return buffer;
    }
    return await sharp(buffer)
      .resize({ width: 1920, withoutEnlargement: true })
      .jpeg({ quality: 80 })
      .toBuffer();
  }

  /**
   * Salva o anexo e retorna a URL de acesso.
   * O arquivo deve ser um Buffer.
   */
  async salvarAnexo(buffer: Buffer, originalName: string, mimeType: string, notaId: number): Promise<string> {
    // Tratamento da imagem para limite 3MB
    const bufferTratado = await this.tratarImagem(buffer);

    const extensao = originalName.split(".").pop() || "bin";
    const nomeFicheiro = `${Date.now()}_${Math.random().toString(36).slice(2)}.${extensao}`;
    const caminhoRelativo = `/uploads/${nomeFicheiro}`;
    const caminhoAbsoluto = path.join(UPLOAD_DIR, nomeFicheiro);

    // Assegura pasta existe
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    await fs.writeFile(caminhoAbsoluto, bufferTratado);

    // Registra no banco
    await db("anexo").insert({
      nomeFicheiro,
      tipoFicheiro: mimeType,
      tamanho: bufferTratado.length,
      caminho: caminhoRelativo,
      dataUpload: new Date(),
      notaId,
    });

    // Retorna URL pública
    return caminhoRelativo;
  }

  /**
   * Exclui o anexo físico e o registro do banco.
   */
  async excluirAnexo(id: number): Promise<void> {
    const anexo = await db("anexo").where({ id }).first();
    if (!anexo) return;
    const abs = path.join(process.cwd(), "public", anexo.caminho.replace(/^\/+/, ""));
    try { await fs.unlink(abs); } catch { /* Pode já não existir */ }
    await db("anexo").where({ id }).del();
  }

  /**
   * Busca anexos de uma nota
   */
  async listarPorNota(notaId: number): Promise<Anexo[]> {
    return db("anexo").where({ notaId }).orderBy("dataUpload", "desc");
  }
}

export default new AnexoService();
