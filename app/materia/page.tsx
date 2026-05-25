"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, MoreVertical, Database, Brain, Code, GitBranch, Calculator } from "lucide-react";
import "./page.css";
import { DiaSemana, MateriaComNotas } from "@/services/MateriaService";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { redirect } from "next/navigation";

const colors = [
  { id: "purple", color: "#675AF6" },
  { id: "green", color: "#46B17E" },
  { id: "orange", color: "#FFA940" },
  { id: "blue", color: "#7B93FF" },
  { id: "pink", color: "#FF4081" },
  { id: "cyan", color: "#2AC7D2" },
];

const diaSemanaMap: Record<DiaSemana, string> = {
  "SEGUNDA": "SEG",
  "TERCA": "TER",
  "QUARTA": "QUA",
  "QUINTA": "QUI",
  "SEXTA": "SEX",
  "SABADO": "SAB",
  "DOMINGO": "DOM",
};

const materiaIcons = {
  "Banco de Dados": <Database size={24} color="#fff" />,
  "Inteligência Artificial": <Brain size={24} color="#fff" />,
  "Engenharia de Software": <Code size={24} color="#fff" />,
  "Estruturas de Dados": <GitBranch size={24} color="#fff" />,
  "Calculo II": <Calculator size={24} color="#fff" />,
};

const materiaInitialValue: MateriaComNotas = {
  id: 0,
  nome: "",
  diaSemana: [],
  horarioInicio: "",
  horarioFim: "",
  professor: "",
  alunoId: 0,
  cor: "#cccccc",
  notas: []

}

export default function MateriaPage() {
  const [materias, setMaterias] = useState<MateriaComNotas[]>([]);
  const [showNovaMateria, setShowNovaMateria] = useState(false);
  const [novaMateria, setNovaMateria] = useState<MateriaComNotas>(materiaInitialValue);
  let alunoId: any = localStorage.getItem("alunoId") || "0"
  alunoId = Number(alunoId);

  if (alunoId === 0 ) {
    localStorage.clear();
  }

  useEffect(() => {
    // Buscar lista de materias no backend
    async function fetchMaterias() {
      try {
        const res = await fetch("/api/materia?alunoId="+alunoId);
        const data = await res.json();
        setMaterias(data.materias || []);
      } catch (err) {
        console.error("Erro ao buscar materias", err);
      }
    }
    fetchMaterias();
  }, []);

  const toggleDiaSemana = (dia: DiaSemana) => {
    console.log(dia)
    setNovaMateria((prev) => {
      const dias = prev.diaSemana.includes(dia)
        ? prev.diaSemana.filter((d) => d !== dia)
        : [...prev.diaSemana, dia];
      return { ...prev, diaSemana: dias };
    });
  };

  const handleSalvar = async () => {
    // Salvar nova materia (validação mínima)
    if (
      !novaMateria.nome.trim() ||
      novaMateria.diaSemana.length === 0 ||
      !novaMateria.horarioInicio ||
      !novaMateria.horarioFim
    ) {
      alert("Preencha o nome, selecione pelo menos um dia e horários início e fim.");
      return;
    }
    try {
      console.log(novaMateria)
      const res = await fetch("/api/materia", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: novaMateria.nome,
          diaSemana: novaMateria.diaSemana,
          horarioInicio: novaMateria.horarioInicio,
          horarioFim: novaMateria.horarioFim,
          cor: novaMateria.cor,
          alunoId,
        }),
      });
      if (res.ok) {
        setShowNovaMateria(false);
        setNovaMateria(materiaInitialValue);
        // atualizar lista
        const data = await res.json();

        if (data.success) {
          setMaterias((old) => [...old, {
            id: data.id,
            nome: novaMateria.nome,
            diaSemana: novaMateria.diaSemana,
            cor: novaMateria.cor,
            professor: "",
            notas: [],
            horarioInicio: novaMateria.horarioInicio,
            horarioFim: novaMateria.horarioFim,
            alunoId,

          }]);
        }
      } else {
        alert("Erro ao salvar matéria");
      }
    } catch (err) {
      console.error("Erro ao salvar matéria", err);
    }
  };

  if (showNovaMateria) {
    return (
      <section className="nova-materia-section">
        <header className="nova-header">
          <button
            type="button"
            className="nova-back-icon"
            onClick={() => setShowNovaMateria(false)}
          >
            <ArrowLeft size={20} />
          </button>
          <h2>Nova materia</h2>
        </header>

        <div className="nova-field-group">
          <label className="nova-label-input">
            Nome da materia
            <input
              className="nova-input-text"
              type="text"
              placeholder="Ex: Banco de Dados"
              value={novaMateria.nome}
              onChange={(e) => setNovaMateria({ ...novaMateria, nome: e.target.value })}
            />
          </label>
        </div>

        <div className="nova-field-group">
          <span className="nova-dias-label">Dias da semana</span>
          <div className="nova-dias-buttons">
            {Object.entries(diaSemanaMap).map(([diaKey, diaLabel]) => (
              <button
                key={diaKey}
                type="button"
                className={`nova-dia-btn${novaMateria.diaSemana.includes(diaKey as DiaSemana) ? " selected" : ""}`}
                onClick={() => toggleDiaSemana(diaKey as DiaSemana)}
              >
                {diaLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="nova-field-group">
          <span className="nova-horarios-label">Horário</span>
          <div className="nova-horarios-inputs">
            <label className="nova-horario-label">
              <input
                className="nova-input-horario"
                type="time"
                value={novaMateria.horarioInicio}
                onChange={e => setNovaMateria({ ...novaMateria, horarioInicio: e.target.value })}
                required
              />
            </label>
            <span className="nova-horarios-ate">até</span>
            <label className="nova-horario-label">
              <input
                className="nova-input-horario"
                type="time"
                value={novaMateria.horarioFim}
                onChange={e => setNovaMateria({ ...novaMateria, horarioFim: e.target.value })}
                required
              />
            </label>
          </div>
        </div>

        <div className="nova-field-group">
          <span className="nova-cores-label">Cor da materia</span>
          <span className="nova-cores-helper">Escolha uma cor para identificar</span>
          <div className="nova-cores-colors">
            {colors.map(({ id, color }) => {
              const selected = novaMateria.cor === color;
              return (
                <button
                  key={id}
                  type="button"
                  className={`nova-cor-wrapper${selected ? " selected" : ""}`}
                  onClick={() => setNovaMateria({ ...novaMateria, cor: color })}
                >
                  <span
                    className="nova-cor-circle"
                    style={{ backgroundColor: color }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <button
          className="nova-salvar-btn"
          type="button"
          onClick={handleSalvar}
        >
          Salvar matéria
        </button>
      </section>
    );
  }

  return (
    <ProtectedRoute>
      <section className="materia-section">
        <header className="materia-header">
          <a
            className="materia-back-btn"
            href="/"
          >
            <ArrowLeft />
          </a>
          <div id="materia-nova-container">
            <h1>Minhas matérias</h1>

            <button
              className="materia-nova-btn"
              onClick={() => setShowNovaMateria(true)}
            >
              + Nova matéria
            </button>
          </div>
        </header>

        <div className="materias-list">
          {materias.sort((a, b) => b.id - a.id).map((m) => {
            return (
              <div
                key={m.id}
                className="materia-item"
                style={{ cursor: "pointer" }}
                onClick={() =>
                  redirect(`/materia/${m.id}/notas?alunoId=${m.alunoId}`)
                }
                title={`Ver notas de ${m.nome}`}
              >
                <div className="materia-info">
                  <div
                    className="materia-color"
                    style={{ backgroundColor: m.cor ?? "#ccc" }}
                  >
                    {m.nome[0].toUpperCase()}
                  </div>
                  <div className="materia-text">
                    <div className="materia-nome">{m.nome}</div>
                    <div className="materia-notas-count">
                      {m.notas.length ?? 0} anotações
                    </div>
                  </div>
                </div>
                <button className="materia-menu-btn" tabIndex={-1} onClick={e => e.stopPropagation()}>
                  <MoreVertical />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </ProtectedRoute>
  );
}
