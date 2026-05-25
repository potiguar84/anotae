
"use client";
import "./globals.css";
import "./style.css";

import { MateriaComNotas } from "@/services/MateriaService";
import { format } from "date-fns";
import { BookOpen, Search, User } from "lucide-react";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import { ProtectedRoute } from "./components/ProtectedRoute";

function Card({ color, icon, title, desc, diasSemana, lastDate, onClick }: {
  color: string,
  icon: any,
  title: Record<'subject' | 'name', string>,
  desc: string,
  diasSemana: string[],
  lastDate: string,
  onClick?: () => void,
}) {

  const formatedDesc = desc?.substring(0, 80) ?? '';

  return (
    <div
      className="card"
      style={{ cursor: onClick ? "pointer" : undefined }}
      onClick={onClick}
      title={title.subject}
      tabIndex={0}
      role="button"
      onKeyPress={e => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="card-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="card-body">
        <div className="materia-title" style={{ backgroundColor: color + "50", color: color }}>
          <span>{title.subject}</span>
        </div>
        <div className="card-title">{title.name || "Sem notas"}</div>
        <div className="card-desc">{formatedDesc ? formatedDesc + "..." : ""}</div>
        <div className="card-footer">
          <div className="card-date"><span>&nbsp;{lastDate}</span></div>
          <div className="card-dias-semana">
            {diasSemana.map((chip: string) => (
              <span key={chip} style={{ backgroundColor: color }}>
                {diaSemanaMap[chip]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const diaSemanaMap: Record<string, string> = {
  "SEGUNDA": "SEG",
  "TERCA": "TER",
  "QUARTA": "QUA",
  "QUINTA": "QUI",
  "SEXTA": "SEX",
  "SABADO": "SAB",
  "DOMINGO": "DOM",
};

export default function Home() {
  const [materias, setMaterias] = useState<MateriaComNotas[]>([]);
  const [filter, setFilter] = useState<string>("");
  const aluno: any = JSON.parse(localStorage.getItem("aluno") as string);
  const alunoId = localStorage.getItem("alunoId");

  useEffect(() => {
    async function fetchMaterias() {
      try {
        const res = await fetch(`/api/materia?alunoId=${alunoId}`);
        const data = await res.json();
        setMaterias(data.materias || []);
      } catch (error) {
        console.error("Erro ao carregar matérias:", error);
      }
    }
    fetchMaterias();
  }, []);

  // Aplica filtro pelo nome da matéria, título da última nota ou texto da última nota (case insensitive)
  const materiasFiltradas = materias.filter((m) => {
    const filtroLower = filter.toLowerCase();
    const nomeLower = m.nome.toLowerCase();

    const ultimaNota =
      m.notas && m.notas.length > 0
        ? m.notas.reduce(
            (max, item) => (item.id > max.id ? item : max),
            m.notas[0]
          )
        : { titulo: "", texto: "" };

    const tituloNotaLower = (ultimaNota.titulo ?? "").toLowerCase();
    const textoNotaLower = (ultimaNota.texto ?? "").toLowerCase();

    return (
      nomeLower.includes(filtroLower) ||
      tituloNotaLower.includes(filtroLower) ||
      textoNotaLower.includes(filtroLower)
    );
  });

  return (
    <ProtectedRoute>
      {/* Top bar */}
      <div id="top-bar">
        <div>
          <button
            onClick={() => (redirect("/usuario"))}
            style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
            aria-label="Ir para página do usuário"
          >
            <User />
          </button>
        </div>
      </div>

      <div id="input-container">
        {/* Search */}
        <input
          placeholder="Pesquisar notas..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
        />
        <Search id="search-icon" />
      </div>

      {/* Greeting */}
      <div id="welcome-container">
        <div id="welcome">
          <div>
            Olá, {aluno?.nome.split(" ")[0] || "Aluno"}! <span>Seja bem-vindo!</span>
          </div>
        </div>
      </div>

      {/* Notes/Resumo Cards */}
      <div id="cards-container">
        <div id="cards-wrap">
          {!materiasFiltradas.length && <h4>Nenhuma matéria cadastrada</h4>}
          {!!materiasFiltradas.length && materiasFiltradas.map((m) => {
            const ultimaNota =
              m.notas && m.notas.length > 0
                ? m.notas.reduce((max, item) =>
                    item.id > max.id ? item : max,
                  m.notas[0])
                : { titulo: "", texto: "", dataCriacao: new Date() };

            return (
              <Card
                key={m.id}
                color={m.cor ?? "#CCCCCC"}
                icon={m.nome[0].toUpperCase()}
                title={{ subject: m.nome, name: ultimaNota.titulo ?? "Professor" }}
                desc={ultimaNota.texto}
                lastDate={format(new Date(ultimaNota.dataCriacao), "dd/MM/yyyy")}
                diasSemana={m.diaSemana}
                onClick={() =>
                  (redirect(`/materia/${m.id}/notas?alunoId=${m.alunoId}`))
                }
              />
            );
          })}
        </div>
      </div>
    </ProtectedRoute>
  );
}
