"use client";
import React from "react";
import "./page.css";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const token = localStorage.getItem("auth_token");
    if (token) {
      router.replace("/");
    }
  }, [router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");

    try {
      const res = await fetch("/api/aluno/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha: password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Erro desconhecido");

      if (!data?.token) {
        throw new Error("Token de sessão não retornado pelo servidor.");
      }

      // 1. Salva token no localStorage
      localStorage.setItem("auth_token", data.token);

      // 2. Redireciona para home
      router.push("/");
    } catch (err: any) {
      setErrorMsg(err?.message || "Erro ao tentar login.");
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between bg-black">
      {/* Conteúdo principal centralizado */}
      <div className="flex flex-col items-center my-8">
        {/* Logo */}
        <div className="flex flex-col items-center mb-3">
          <Image
            src="/logo-anotae.png"
            alt="Logo Anotaê"
            width={150}
            height={150}
            className="mb-1 select-none pointer-events-none"
            priority
          />
          <h1 className="text-4xl font-bold select-none">
            Anota<span className="text-[#675AF6]">ê</span>
          </h1>
          <span className="text-zinc-400 mt-1 text-base">
            Suas ideias organizadas.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="w-[340px] flex flex-col gap-5 mt-2">
          {/* Campo de e-mail */}
          <div>
            <label htmlFor="email" className="block text-zinc-800 text-sm mb-8">E-mail</label>
            <div>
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
          </div>

          {/* Campo de senha */}
          <div>
            <label htmlFor="password" className="block text-zinc-800 text-sm mb-1">Senha</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 rounded-md border border-zinc-300 pl-10 pr-10 text-sm outline-none focus:border-[#675AF6] focus:ring-1 focus:ring-[#675AF6] placeholder:text-zinc-400"
                placeholder="Digite sua senha"
              />
              <button
                type="button"
                tabIndex={-1}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400 hover:text-[#675AF6]"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {/* Olho/olho cortado SVG */}
                {/* {showPassword ? (
                  // Eye Open
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <ellipse cx="12" cy="12" rx="8" ry="5" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                ) : (
                  // Eye Closed
                  <svg className='' width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <ellipse cx="12" cy="12" rx="8" ry="5" />
                    <path d="M4 4l16 16" />
                  </svg>
                )} */}
              </button>
            </div>
          </div>

          {/* Exibe mensagem de erro se houver */}
          {errorMsg && (
            <div className="text-red-500 text-sm text-center">
              {errorMsg}
            </div>
          )}

          {/* Botão Entrar */}
          <button
            type="submit"
            className="h-11 rounded-md bg-[#675AF6] hover:bg-[#5647E0] font-medium text-white text-base transition"
          >
            Entrar
          </button>

          {/* Link Esqueceu a senha? */}
          {/* <a
            href="#"
            className="block text-center text-[#675AF6] font-medium text-sm hover:underline transition"
          >
            Esqueceu a senha?
          </a> */}
        </form>

        {/* Divisor OU e link criar conta */}
        <div className="flex flex-col items-center mt-7 w-[340px]">
          <div className="flex items-center w-full">
            {/* <hr className="flex-1 border-zinc-300" /> */}
            {/* <span className="mx-3 text-zinc-400 text-sm select-none">ou</span> */}
            {/* <hr className="flex-1 border-zinc-300" /> */}
          </div>
          <div id='criar-conta' className="mt-5 flex justify-center gap-2 text-zinc-400 text-sm">
            <span>Não tem conta?</span>
            <a
              href="/registro-usuario"
              className="text-[#675AF6] font-medium hover:underline transition"
            >
              Criar conta
            </a>
          </div>
        </div>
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
