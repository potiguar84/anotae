"use client";

import 'md-editor-rt/lib/style.css';
import "./editor.css";

import { ProtectedRoute } from "@/app/components/ProtectedRoute";
import { format } from "date-fns";
import { ArrowLeft, Save } from "lucide-react";
import dynamic from 'next/dynamic';
import { redirect, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const Editor = dynamic(() => import('@/utils/Editor'), {
  ssr: false
})

interface MateriaOption {
  id: number;
  nome: string;
}

export default function NovaAnotacaoPage() {
  const [materias, setMaterias] = useState<MateriaOption[]>([]);
  const [materiaSelecionada, setMateriaSelecionada] = useState<number | undefined>();
  const [titulo, setTitulo] = useState("");
  const [texto, setTexto] = useState("");

  const searchParams = useSearchParams();
  const notaId = searchParams.get("notaId")

  useEffect(() => {
    async function fetchMaterias() {
      try {

        const alunoId = localStorage.getItem("alunoId")

        const res = await fetch("/api/materia?alunoId="+alunoId);
        const data = await res.json();
        setMaterias(data.materias ?? []);
        if (data.materias && data.materias.length > 0) {
          setMateriaSelecionada(data.materias[0].id);
        }
      } catch(error) {
        console.error("Erro ao buscar a matéria: ", error)
      }
    }

    async function getNota() {
    if (notaId) {
      try {
        const res = await fetch(`/api/anotacao/id?id=${notaId}`);
        const data = await res.json();
        if (data.nota) {
          setTitulo(data.nota.titulo);
          setTexto(data.nota.texto);
          setMateriaSelecionada(data.nota.materiaId);
        }
      } catch (err) {
        console.error("Erro ao buscar nota", err);
      }
    }
  }
    
    fetchMaterias();
    getNota()
  }, []);

  const handleSave = async () => {
    if (!titulo.trim()) {
      alert("Por favor, informe o título da nota");
      return;
    }

    if (materiaSelecionada === 0) {
      alert("Nenhuma matéria está cadastrada")
    }

    if (!materiaSelecionada) {
      alert("Por favor, selecione uma matéria");
      return;
    }

    const materiaId = materias.find((m) => m.id === materiaSelecionada)!.id;

    if (notaId) {
      await fetch("/api/anotacao", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: notaId,
          materiaId,
          titulo,
          texto,
        }),
      });
    } else {
      await fetch("/api/anotacao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo,
          texto,
          materiaId,
        }),
      });
    }


    redirect(`/materia/${materiaId}/notas/`);
  };

  return (
    <ProtectedRoute>
      <header className="notas-header">
        <div>
          <a className="notas-voltar" href={`/materia/${materiaSelecionada}/notas`}>
            <ArrowLeft size={20} />
          </a>
        </div>
      </header>
      <section className="nota-editor-section">
        <div id="editor-nota-wrapper">
          <h1>{titulo || "Anotação"}<br />{format(new Date(), 'hh/mm/yyyy')}</h1>
          <select
            className="nota-titulo-input"
            value={materiaSelecionada}
            onChange={(e) => setMateriaSelecionada(Number(e.target.value))}
          >
            {materias.length && materias.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nome}
              </option>
            ))}
            {!materias.length && <option key={0} value={0}>{"Nenhuma matéria cadastrada"}</option>}
          </select>

          <label htmlFor="nota-titulo" className="nota-titulo-label">
            Título da nota
          </label>
          <input
            id="nota-titulo"
            type="text"
            className="nota-titulo-input"
            placeholder="Título da nota"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            autoComplete="off"
          />

          {/* Editor MDX */}
          <Editor    
            value={texto}
            onChangeText={(value: string) => setTexto(value)}
          />

          <button disabled={!materias.length || !materiaSelecionada || !titulo || !texto} className="nota-salvar-btn" onClick={handleSave}>
            <Save size={20} /> Salvar anotação
          </button>

        </div>
      </section>
    </ProtectedRoute>
  );
}
