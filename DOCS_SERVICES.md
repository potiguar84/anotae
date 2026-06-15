# Documentação dos Services — Projeto Anotae

## AlunoService

Local: `services/AlunoService.ts`

### Métodos implementados

- **criarAluno({ nome, email, senhaHash }): Promise<number>**
  - Cria um novo aluno na base de dados.
  - Retorna o id do aluno criado.
  - Campos:
    - `nome`: string
    - `email`: string
    - `senhaHash`: string (deve vir já hasheada; uso sugerido: bcrypt)
- **login(email: string, senha: string): Promise<{ token: string; expiresAt: Date; alunoId: number }>**
  - Realiza autenticação (email/senha).
  - Gera e grava um JWT válido e retorna o token, id e expiração.
  - Controla sessão/tablea aluno_token.
- **validarToken(token: string): Promise<{ alunoId: number }>**
  - Valida o JWT (assinatura/expiração).
  - Confirma se token está ativo, válido e não revogado na base.
  - Retorna o id do aluno autenticado.
- **revogarToken(token: string): Promise<void>**
  - Marca o token atual como revogado (logout).

---

## Checklist de funcionalidades implementadas e pendentes

### Implementadas:
- [x] Criação de aluno
- [x] Login autenticado com JWT e controle por banco (sessão/token)
- [x] Validação de token (controle server-side)
- [x] Revogação de token (logout)

### Pendentes (Sugestão):
- [x] Migration para a tabela `aluno_token` (se não existir ou não foi aplicada ainda)
- [ ] Service para buscar aluno por e-mail ou id (`getByEmail`, `getById`)
- [ ] Service para listar todos os alunos (admin/eventual)
- [ ] Services e migrations para materiais, notas, anexos (restante do domínio)
- [ ] Integração de rotas Next.js (API/Server Actions) para consumo dos services
- [ ] Testes unitários/automáticos dos services (Jest/Vitest)
- [ ] Documentação detalhada das rotas e retorno

---

## Como contribuir

- Sem necessidade de `"use server"` em arquivos na pasta `services/`.  
- Utilize `"use server"` apenas nos route handlers, actions ou arquivos `app/api/*`.

---
