
"use client";
import "./globals.css";
import "./style.css";

import { MateriaComNotas } from "@/services/MateriaService";
import { format } from "date-fns";
import { Bell, BookOpen, Search, User } from "lucide-react";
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
      id="card"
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
        <div className="card-title">{title.name}</div>
        <div className="card-desc">{formatedDesc}...</div>
        <div className="card-footer">
          <div className="card-date">Última nota:<span>&nbsp;{lastDate}</span></div>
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
  const aluno: any = JSON.parse(localStorage.getItem("aluno") as string)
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

  return (
    <ProtectedRoute>

      {/* Top bar */}
        <div id="top-bar">
          <div>
            <Bell />
            <User />
            </div>
        </div>

      <div id="input-container">
        {/* Search */}
          <input  
          placeholder="Pesquisar notas..."
          />
            <Search id="search-icon"/>

        </div>

        {/* Greeting */}
        <div id="welcome-container">
          <div id="welcome">
            <div>
              Olá, {aluno?.nome}! <span>Seja bem-vindo!</span>
            </div>
          </div>
        </div>

        {/* Notes/Resumo Cards */}
        <div id="cards-container">
          <div id="cards-wrap">
            {materias.map((m) => {
              const ultimaNota =
                m.notas && m.notas.length > 0
                  ? m.notas.reduce((max, item) => (item.id > max.id ? item : max), m.notas[0])
                  : { titulo: "", texto: "", dataCriacao: new Date() };

              return (
                <Card
                  key={m.id}
                  color={m.cor ?? "#CCCCCC"}
                  icon={<BookOpen color="#fff" />}
                  title={{ subject: m.nome, name: ultimaNota.titulo ?? "Professor" }}
                  desc={ultimaNota.texto}
                  lastDate={format(new Date(ultimaNota.dataCriacao), "dd/MM/yyyy")}
                  diasSemana={m.diaSemana}
                  onClick={() =>
                    window.location.href = `/materia/${m.id}/notas?alunoId=${m.alunoId}`
                  }
                />
              );
            })}
          </div>
        </div>
      
    </ProtectedRoute>
  );
}
