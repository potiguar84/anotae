"use client";

import React from "react";
import { redirect, useRouter } from "next/navigation";
import { ProtectedRoute } from "@/app/components/ProtectedRoute";

export default function UsuarioPage() {
  const router = useRouter();
  const aluno = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("aluno") || "{}") : null;

  function handleLogout() {
    localStorage.clear()
    redirect("/login");
  }

  return (
    <ProtectedRoute>
      <div style={{ maxWidth: "600px", margin: "2rem auto", padding: "1rem" }}>
        <h1>Informações do Usuário</h1>
        <p><strong>Nome:</strong> {aluno?.nome || "Não disponível"}</p>
        <p><strong>Curso:</strong> {aluno?.curso || "Não disponível"}</p>
        <button onClick={handleLogout} style={{ marginTop: "2rem", padding: "0.5rem 1rem" }}>
          Logout
        </button>
      </div>
    </ProtectedRoute>
  );
}
