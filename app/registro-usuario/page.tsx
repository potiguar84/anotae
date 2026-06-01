"use client";

import "./page.css"
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegistroUsuarioPage() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [curso, setCurso] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmacaoSenha, setConfirmacaoSenha] = useState("");
  const [showSenha, setShowSenha] = useState(false);
  const [showConfirmacaoSenha, setShowConfirmacaoSenha] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");

    if (!nome.trim() || !email.trim() || !senha.trim() || !confirmacaoSenha.trim()) {
      setErrorMsg("Preencha todos os campos obrigatórios.");
      return;
    }

    if (senha !== confirmacaoSenha) {
      setErrorMsg("As senhas não conferem.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/aluno/registro-usuario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email,
          senha,
          curso: curso || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Erro ao criar conta.");
      }

      // Após criar conta, redireciona para login
      router.push("/login");
    } catch (err: any) {
      setErrorMsg(err?.message || "Erro ao criar conta.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between bg-black">
      {/* Conteúdo centralizado */}
      <div className="flex flex-col items-center my-8">
        {/* Título/descrição */}
        <div className="flex flex-col items-center mb-3">
          <h1 className="text-4xl font-bold select-none text-black">
            Criar conta
          </h1>
          <span className="text-zinc-400 mt-1 text-base">
            Preencha os dados abaixo para criar sua conta.
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-[340px] flex flex-col gap-5 mt-2"
        >
          {/* Nome completo */}
          <div>
            <label htmlFor="nome" className="block text-zinc-800 text-sm mb-1">
              Nome completo
            </label>
            <input
              id="nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full h-11 rounded-md border border-zinc-300 pl-10 pr-3 text-sm outline-none focus:border-[#675AF6] focus:ring-1 focus:ring-[#675AF6] placeholder:text-zinc-400"
              placeholder="Digite seu nome completo"
            />
          </div>

          {/* E-mail */}
          <div>
            <label htmlFor="email" className="block text-zinc-800 text-sm mb-1">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 rounded-md border border-zinc-300 pl-10 pr-3 text-sm outline-none focus:border-[#675AF6] focus:ring-1 focus:ring-[#675AF6] placeholder:text-zinc-400"
              placeholder="seu@email.com"
            />
          </div>

          {/* Senha */}
          <div>
            <label htmlFor="senha" className="block text-zinc-800 text-sm mb-1">
              Senha
            </label>
            <div className="relative">
              <input
                id="senha"
                type={showSenha ? "text" : "password"}
                autoComplete="new-password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full h-11 rounded-md border border-zinc-300 pl-10 pr-10 text-sm outline-none focus:border-[#675AF6] focus:ring-1 focus:ring-[#675AF6] placeholder:text-zinc-400"
                placeholder="Digite sua senha"
              />
              <button
                type="button"
                tabIndex={-1}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-[#675AF6]"
                onClick={() => setShowSenha((v) => !v)}
                // aria-label={showSenha ? "Ocultar senha" : "Mostrar senha"}
              >
                {/* {showSenha ? "Ocultar" : "Mostrar"} */}
              </button>
            </div>
          </div>

          {/* Confirmar senha */}
          <div>
            <label htmlFor="confirmacaoSenha" className="block text-zinc-800 text-sm mb-1">
              Confirmar senha
            </label>
            <div className="relative">
              <input
                id="confirmacaoSenha"
                type={showConfirmacaoSenha ? "text" : "password"}
                autoComplete="new-password"
                value={confirmacaoSenha}
                onChange={(e) => setConfirmacaoSenha(e.target.value)}
                className="w-full h-11 rounded-md border border-zinc-300 pl-10 pr-10 text-sm outline-none focus:border-[#675AF6] focus:ring-1 focus:ring-[#675AF6] placeholder:text-zinc-400"
                placeholder="Confirme sua senha"
              />
              <button
                type="button"
                tabIndex={-1}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-[#675AF6]"
                onClick={() => setShowConfirmacaoSenha((v) => !v)}
                // aria-label={showConfirmacaoSenha ? "Ocultar senha" : "Mostrar senha"}
              >
                {/* {showConfirmacaoSenha ? "Ocultar" : "Mostrar"} */}
              </button>
            </div>
          </div>

          {/* Curso (opcional) */}
          <div>
            <label htmlFor="curso" className="block text-zinc-800 text-sm mb-1">
              Curso (opcional)
            </label>
            <select
              id="curso"
              value={curso}
              onChange={(e) => setCurso(e.target.value)}
              className="w-full h-11 rounded-md border border-zinc-300 pl-10 pr-3 text-sm outline-none focus:border-[#675AF6] focus:ring-1 focus:ring-[#675AF6] text-zinc-700"
            >
              <option value="">Selecione seu curso</option>
              <option value="Engenharia">Engenharia</option>
              <option value="Direito">Direito</option>
              <option value="Medicina">Medicina</option>
              <option value="Administração">Administração</option>
              <option value="Outro">Outro</option>
            </select>
          </div>

          {/* Mensagem de erro */}
          {errorMsg && (
            <div className="text-red-500 text-sm text-center">
              {errorMsg}
            </div>
          )}

          {/* Botão Criar conta */}
          <button
            type="submit"
            disabled={loading}
            className="h-11 rounded-md bg-[#675AF6] hover:bg-[#5647E0] font-medium text-white text-base transition"
          >
            {loading ? "Criando..." : "Criar conta"}
          </button>

          {/* Separador OU e já tem conta */}
          <div className="flex flex-col items-center mt-7 w-full">
            <div className="flex items-center w-full">
              {/* <hr className="flex-1 border-zinc-300" /> */}
              {/* <span className="mx-3 text-zinc-400 text-sm select-none">ou</span> */}
              {/* <hr className="flex-1 border-zinc-300" /> */}
            </div>
            <div className="mt-5 flex justify-center gap-2 text-zinc-400 text-sm">
              <span>Já tem conta?</span>
              <a
                href="/login"
                className="text-[#675AF6] font-medium hover:underline transition"
              >
                Entrar
              </a>
            </div>
          </div>
        </form>
      </div>
      {/* Onda decorativa rodapé */}
      <div className="w-full overflow-hidden">
        <svg viewBox="0 0 500 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-28 block select-none">
          <path d="M0,80 Q100,10 250,40 T500,50 L500,100 L0,100Z" fill="#BDB8F7" />
        </svg>
      </div>
    </div>
  );
}
