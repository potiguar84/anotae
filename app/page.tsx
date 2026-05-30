
"use client";
import "./globals.css"
import "./style.css";

import React, { useEffect, useState } from "react";
import { Bell, BookOpen, FileText, PlusCircle, User, Home as H, Search } from "lucide-react";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { format } from "date-fns";

function Card({ color, icon, title, desc, diasSemana, lastDate } : {
  color: string,
  icon: any,
  title: Record<'subject' | 'name', string>,
  desc: string,
  diasSemana: string[],
  lastDate: string
}) {

  const formatedDesc = desc?.substring(0, 80) ?? '';

  return (
    <div id="card">
      <div className="card-icon" style={{backgroundColor: color}}>
        {icon}
      </div>
      <div className="card-body">
        <div className="materia-title" style={{backgroundColor: color+"50", color: color}}>
          <span>{title.subject}</span>
        </div>
        <div className="card-title">{title.name}</div>
        <div className="card-desc">{formatedDesc}...</div>
        <div className="card-footer">
          <div className="card-date">Última nota:<span>&nbsp;{lastDate}</span></div>
          <div className="card-dias-semana">
            {diasSemana.map((chip: string) => (
              <span key={chip} style={{backgroundColor: color}}>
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
  const [materias, setMaterias] = useState<any[]>([]);
  const alunoId = 1; // ajuste para buscar o alunoId real quando disponível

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
              Olá, Diego! <span>Seja bem-vindo!</span>
            </div>
          </div>
        </div>

        {/* Notes/Resumo Cards */}
        <div id="cards-container">
          <div id="cards-wrap">
            {materias.map((m) => (
              <>
              <Card
                key={m.id}
                color={m.cor ?? "#CCCCCC"}
                icon={<BookOpen color="#fff" />}
                title={{ subject: m.nome, name: m.titulo ?? "Professor" }}
                desc={m.texto}
                lastDate={format(m.dataCriacao, "MM/dd/yyyy")}
                diasSemana={m.diaSemana}
              />
              </>
            ))}
          </div>
        </div>

        {/* Bottom Nav */}
        {/* <nav>
          <a href="#">
            <H />
            <span>Início</span>
          </a>
          <a href="#">
            <BookOpen />
            <span>Matérias</span>
          </a>
          <a href="#">
            <PlusCircle id="nav-plus-icon" />
          </a>
          <a href="#">
            <FileText />
            <span>Notas</span>
          </a>
          <a href="#">
            <User />
            <span>Perfil</span>
          </a>
        </nav> */}
      
    </ProtectedRoute>
  );
}
