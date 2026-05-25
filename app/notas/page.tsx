"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { ArrowLeft, MoreVertical } from "lucide-react";
import { redirect, useParams, useRouter, useSearchParams } from "next/navigation";
import "./notas.css";
import { ProtectedRoute } from "@/app/components/ProtectedRoute";

interface Nota {
  id: number;
  titulo: string;
  texto: string;
  dataCriacao: string;
  materiaId: number;
}

export default function NotasPage() {
  const aluno: any = JSON.parse(localStorage.getItem("aluno") as string);
  const alunoId = localStorage.getItem("alunoId");

  const [notas, setNotas] = useState<Nota[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchNotas() {
      if (!alunoId) return;
      const res = await fetch(`/api/notas?alunoId=${alunoId}`);
      const data = await res.json();
      setNotas(data);
    }
    fetchNotas();
  }, [alunoId]);

  const filteredNotas = notas.filter(n =>
    n.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.texto.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <section className="notas-section">
        <header className="notas-header">
          <a className="notas-voltar" onClick={() => window.history.back()}>
            <ArrowLeft size={20} />
          </a>
          <h2 className="notas-header-title">Olá, {aluno?.nome?.split(" ")[0] || "Aluno"}!</h2>
        </header>
        <p className="notas-sub">Aqui estão suas anotações</p>

        <div className="notas-search">
          <input
            type="text"
            className="notas-search-input"
            placeholder="Pesquisar notas..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <p className="notas-materia-count">{filteredNotas.length} Notas cadastradas</p>
        

        <div id="notas-cards-container">
          <div id="cards-wrap">
            {filteredNotas.map(n => (
              <div key={n.id} className="notas-card" onClick={() => {redirect(`/anotacao/editor?notaId=${n.id}`)}}>
                <div className="notas-card-lateral" />
                <div className="notas-card-body">
                  <div className="notas-card-title">{n.titulo}</div>
                  <div className="notas-card-texto">{n.texto}</div>
                  <div className="notas-card-footer">
                    <div className="notas-card-date">Escrita em: {format(new Date(n.dataCriacao), "dd/MM/yyyy")}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ProtectedRoute>
  );
}
