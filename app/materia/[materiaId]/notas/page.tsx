"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { ArrowLeft, MoreVertical } from "lucide-react";
import { redirect, useParams, useRouter, useSearchParams } from "next/navigation";
import "./notas.css";
import { Materia } from "@/services/MateriaService";
import { ProtectedRoute } from "@/app/components/ProtectedRoute";

interface Nota {
  id: number;
  titulo: string;
  texto: string;
  dataCriacao: string;
}

interface MateriaNotasProps {
  params: {
    idMateria: string;
  }
}

const materiaInitialValue = {
    "id": 0,
    "nome": "",
    "diaSemana": [
    ],
    "horarioInicio": "00:00",
    "horarioFim": "00:00",
    "professor": "Prof.",
    "cor": "#cccccc",
    "alunoId": 1
}

export default function MateriaNotasPage({ }: MateriaNotasProps) {
  const alunoId = localStorage.getItem("alunoId")
  const aluno: any = JSON.parse(localStorage.getItem("aluno") as string)
  const materiaId = useParams<{materiaId: string}>().materiaId

  const [notas, setNotas] = useState<Nota[]>([]);
  const [materiaNome, setMateriaNome] = useState();
  const [materia, setMateria] = useState<Materia>(materiaInitialValue);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchNotas() {
      try {
        const res = await fetch(`/api/anotacao?materiaId=${materiaId}`);
        const data = await res.json();
        console.log(data)
        // ordenar pela data da mais recente para a mais antiga
        const orderedNotas = data.notas.sort((a: Nota, b: Nota) => new Date(b.dataCriacao).getTime() - new Date(a.dataCriacao).getTime());
        setMateria(data.materia)
        setNotas(orderedNotas);
        // Supondo que o nome da matéria vem no response
        setMateriaNome(data.nomeMateria || "Matéria");
      } catch (err) {
        console.error("Erro ao carregar notas", err);
      }
    }
    fetchNotas();
  }, [materiaId, alunoId]);

  // filtra notas pelo título e texto conforme searchTerm
  const filteredNotas = notas.filter(n =>
    n.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.texto.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <ProtectedRoute>
    <section className="notas-section">
      <header className="notas-header">
        <a className="notas-voltar" href={`/materia/${materiaId}/notas/`}>
          <ArrowLeft size={20} />
        </a>
        <h2 className="notas-header-title">Olá, {aluno?.nome.split(" ")[0] || "Aluno"}!</h2>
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

      <h3 className="notas-materia-title">{materiaNome}</h3>
      <p className="notas-materia-count">{filteredNotas.length} Notas cadastradas</p>

      <div id="notas-cards-container">
        <div id="cards-wrap">

        
        {filteredNotas.map(n => {
          let formatTexto = n.texto?.substring(0, 200) + "..." || '';
          formatTexto = formatTexto
            .replace(/<img[^>]*>/gi, "[IMAGEM] ")
            .replace(
              /(?:^|\n)\|[^\n]*\|\r?\n\|[ \t]*:?---:?[ \t]*(?:\|[ \t]*:?---:?[ \t]*)*\|\r?\n(?:\|[^\n]*\|\r?\n?)+/gm,
              "\n[Tabela removida]\n"
            );

          return (
          <div key={n.id} className="notas-card" onClick={() => {redirect(`/anotacao/editor?notaId=${n.id}`)}}>
            <div className="notas-card-lateral" style={{backgroundColor: materia.cor}}></div>
            <div className="notas-card-body">
              <div className="notas-card-title">{n.titulo}</div>
              <div className="notas-card-texto">{formatTexto}</div>
              <div className="notas-card-footer">
                <div className="notas-card-date">Última nota: {format(new Date(n.dataCriacao), "dd/MM/yyyy")}</div>
              </div>
            </div>
          </div>
        )})}
        </div>
      </div>
    </section>
    </ProtectedRoute>
  );
}
