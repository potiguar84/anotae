# Documentação dos Services — Projeto Anotae

## AlunoService

Local: `services/AlunoService.ts`

### Métodos implementados

- **criarAluno({ nome, email, senhaHash }): Promise<number>**
  - Cria um novo aluno na base de dados.
  - Retorna o id do aluno criado.
- **login(email: string, senha: string): Promise<{ token: string; expiresAt: Date; alunoId: number }>**
  - Realiza autenticação (email/senha).
  - Gera e grava um JWT válido e retorna o token, id e expiração.
  - Controla sessão/tabela `aluno_token`.
- **validarToken(token: string): Promise<{ alunoId: number }>**
  - Valida o JWT (assinatura/expiração).
  - Confirma se token está ativo, válido e não revogado na base.
- **revogarToken(token: string): Promise<void>**
  - Marca o token atual como revogado (logout).

---

## MateriaService

Local: `services/MateriaService.ts`

### Tipos

- **DiaSemana** — ENUM: `"SEGUNDA" | "TERCA" | "QUARTA" | "QUINTA" | "SEXTA"`
- **Materia** — estrutura principal de matéria (inclui `cor` em hex)
- **MateriaComNotas** — além dos campos da matéria, inclui:
  - `notasCount`: número de notas ligadas à matéria
  - `ultimaNotaData`: data/hora da última nota criada

### Métodos implementados

- **criarMateria(data: Omit<Materia, "id">): Promise<number>**
  - Cria e vincula matéria a um aluno (suporta cor em hexadecimal).
- **listarMateriasPorAlunoComStats(alunoId: number): Promise<MateriaComNotas[]>**
  - Lista todas as matérias de um aluno, incluindo:
    - número de notas por matéria
    - data da última nota cadastrada
    - cor da matéria

---

## NotesService

Local: `services/NotesService.ts`

### Tipos

- **Note**
  - `titulo: string`
  - `texto: string` (conteúdo markdown, será renderizado pelo front)
  - `dataCriacao`, `dataAtualizacao`

### Métodos implementados

- **getAll(): Promise<Note[]>**
  - Lista todas as notas, ordenadas por data de criação.
- **getById(id: number): Promise<Note | undefined>**
  - Busca nota por id.
- **create({ titulo, texto }): Promise<number[]>**
  - Cria nova nota com título e markdown.
- **update(id, titulo, texto): Promise<number>**
  - Atualiza uma nota (título e texto).
- **delete(id): Promise<number>**
  - Exclui uma nota.

---

## AnexoService

Local: `services/AnexoService.ts`

### Tipos

- **Anexo**
  - Dados do arquivo anexo: nome, tipo, tamanho, caminho acessível, dataUpload, notaId.

### Métodos implementados

- **salvarAnexo(buffer, originalName, mimeType, notaId): Promise<string>**
  - Faz upload do arquivo (imagem) de uma anotação.
  - Usa `sharp` para tratar imagens com mais de 3MB:
    - Redimensiona (ex.: largura máx. 1920px) e comprime (qualidade ~80%).
    - Garante um arquivo final mais leve antes de salvar.
  - Salva o arquivo em `public/uploads`.
  - Registra o anexo na tabela `anexo` (nome, tipo, tamanho final, caminho, dataUpload, notaId).
  - Retorna a URL pública (ex.: `/uploads/arquivo.jpg`) para uso no markdown da nota.
- **excluirAnexo(id): Promise<void>**
  - Remove o registro no banco de dados.
  - Tenta remover também o arquivo físico do disco.
- **listarPorNota(notaId): Promise<Anexo[]>**
  - Lista todos os anexos associados a uma nota.

---

## API de Upload de Anexo de Anotação

Local: `app/api/anotacao/anexo/route.ts`

### Handler

- **uploadAnexoDeAnotacao (exportado como POST)**

Descrição:
- Endpoint HTTP `POST /api/anotacao/anexo`.
- Responsável por receber upload de imagens usadas como anexos de anotações.
- Espera **multipart/form-data** com:
  - `file`: arquivo de imagem.
  - `notaId`: id da nota à qual o anexo será vinculado.

Fluxo interno:
1. Cria um `IncomingForm` (formidable) com limite de tamanho bruto (ex.: 5MB).
2. Usa `form.parse(req, callback)` que é uma API baseada em callback.
   - Como `form.parse` **não retorna Promise**, envolve-se a chamada em um `new Promise(...)` para poder utilizar `await`:
     - Isso é necessário para integrar bem com a sintaxe `async/await` do Next.js.
3. Extrai `files` e `fields` do resultado da Promise.
4. Valida:
   - Se `file` existe, se tem `filepath`.
   - Se `notaId` é válido.
5. Lê o arquivo temporário via `fs.readFile`.
6. Chama `AnexoService.salvarAnexo(buffer, originalFilename, mimetype, notaId)`:
   - O service trata compressão (se > 3MB), salva em disco e registra no banco.
7. Retorna `NextResponse.json({ url })` com a URL pública para ser usada no markdown.
8. Em caso de erro, retorna `NextResponse.json({ error }, { status: 400 })`.

Export:
- `export { uploadAnexoDeAnotacao as POST };`
  - Mantém o nome de função específico (semântico no contexto da aplicação) e ainda assim respeita a convenção de exportar `POST` para o Next.js.

---

## Checklist de funcionalidades implementadas

- [x] Criação de aluno.
- [x] Login autenticado com JWT e controle por banco (sessão/token).
- [x] Validação/revogação de token.
- [x] Tabela `aluno_token` modelada e migrations em TypeScript.
- [x] Criação/listagem de matérias com cor em hexadecimal.
- [x] Consulta de matérias com agregação de notas e data da última nota.
- [x] Criação, atualização e remoção de notas com título e markdown.
- [x] Upload de imagens/anexos com compressão automática para arquivos acima de 3MB e registro no banco.
- [x] Exclusão segura dos anexos tanto do banco quanto do disco.
- [x] Endpoint `POST /api/anotacao/anexo` conectado ao `AnexoService` para upload de anexos de anotação.

---

## Checklist de próximos passos (pendentes ou incrementais)

- [ ] Service para buscar aluno por e-mail ou id (`getByEmail`, `getById`) se desejado.
- [ ] Service para listar todos os alunos (admin/eventual).
- [ ] Services/migrations para regras mais avançadas de exclusão em cascata de notas e anexos, se necessário.
- [ ] Integração de rotas Next.js (API/Server Actions) com as telas de login, matérias e notas.
- [ ] Testes unitários/automáticos dos services (Jest/Vitest).
- [ ] Documentação detalhada das rotas HTTP (contratos de request/response).

---

## Orientações

- `"use server"` só é necessário em roteadores/handlers no `app/api` ou server actions, não nos arquivos de service em `services/`.
- Markdown no campo `texto` das notas pode ser renderizado no frontend usando libs JS como `react-markdown`.
- Ao realizar upload, referencie a imagem no markdown usando a URL pública retornada (ex.: `![alt](/uploads/arquivo.jpg)`).
- O uso de `new Promise` com `form.parse` é necessário porque a API do formidable é baseada em callback; a Promise serve apenas para adaptar o código para `async/await`.
