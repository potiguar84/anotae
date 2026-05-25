"use client";

import { ProtectedRoute } from "@/app/components/ProtectedRoute";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";
import "./usuario.css"

export default function UsuarioPage() {
  const aluno = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("aluno") || "{}") : null;

  function handleLogout() {
    localStorage.clear()
    redirect("/login");
  }

  return (
    <ProtectedRoute>
      <header>
        <div>
          <a className="notas-voltar" href={`/`}>
            <ArrowLeft size={20} />
          </a>
        </div>
      </header>
      <main>
        <div id="wrapper">
          <h1>Informações do Usuário</h1>
          <p><strong>Nome:</strong> {aluno?.nome || "Não disponível"}</p>
          <p><strong>Curso:</strong> {aluno?.curso || "Não disponível"}</p>
          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </main>
    </ProtectedRoute>
  );
}
