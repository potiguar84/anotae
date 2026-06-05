"use client";
import "./globals.css"
import "./style.css";

import { Bell, BookOpen, FileText, PlusCircle, User, Home as H } from "lucide-react";
import { ProtectedRoute } from "./components/ProtectedRoute";

function Card({ color, icon, title, desc, diasSemana, lastDate } : {
  color: string,
  icon: any,
  title: Record<'subject' | 'name', string>,
  desc: string,
  diasSemana: any,
  lastDate: string
}) {

  const formatedDesc = desc.substring(0, 80)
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
          <div className="card-date">Última nota: <span>{lastDate}</span></div>
          <div className="card-dias-semana">
            {diasSemana.map((chip: string) => (
              <span key={chip} style={{backgroundColor: color}}>
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ProtectedRoute>

      {/* Top bar */}
        <div className="flex justify-between">
          <div></div>
          <div className="flex items-center gap-x-[20]">
            <Bell className="w-6 h-6 text-zinc-700" />
            <User className="w-6 h-6 text-zinc-700" />
          </div>
        </div>

      <div id="input-container">
        {/* Search */}
          <input  
          placeholder="Pesquisar notas..."
          />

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
          <Card
            color="#675AF6"
            icon={<BookOpen color="#fff" />}
            title={{ subject: "Banco de Dados", name: "Normalização" }}
            desc="Resumo sobre as formas normais e como aplicá-las em um banco de dados relacional. Lorem ipsum dolor sit amet."
            lastDate="21/04/2024"
            diasSemana={["Seg", "Ter"]}
          />
          <Card
            color="#46B17E"
            icon={<BookOpen color="#fff" />}
            title={{ subject: "Inteligência Artificial", name: "Ética em IA" }}
            desc="Discussão sobre os principais dilemas éticos da IA e os desafios morais. Lorem ipsum."
            lastDate="20/04/2024"
            diasSemana={["Seg", "Qui"]}
          />
          <Card
            color="#FFA940"
            icon={<BookOpen color="#fff" />}
            title={{ subject: "Engenharia de Software", name: "Padrões de Projeto" }}
            desc="Resumo dos principais padrões de projeto: Singleton, Factory... Lorem ipsum dolor sit amet."
            lastDate="19/04/2024"
            diasSemana={["Qua", "Sab"]}
          />
          <Card
            color="#7B93FF"
            icon={<BookOpen color="#fff" />}
            title={{ subject: "Estruturas de Dados", name: "Árvores AVL" }}
            desc="Propriedades e operações em árvores AVL com exemplos. Lorem ipsum dolor sit amet."
            lastDate="18/04/2024"
            diasSemana={["Seg", "Sex"]}
          />
          </div>
        </div>

        {/* Bottom Nav */}
        <nav>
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
        </nav>
      
    </ProtectedRoute>
  );
}
