import './navStyle.css'
import { BookOpen, FileText, PlusCircle, User, Home as H } from "lucide-react";

export default function BottomNav() {
  return (
    <nav>
      <a href="/">
        <H />
        <span>Início</span>
      </a>
      <a href="/materia">
        <BookOpen />
        <span>Matérias</span>
      </a>
      <a href="/anotacao/editor">
        <PlusCircle id="nav-plus-icon" />
      </a>
      <a href="/notas">
        <FileText />
        <span>Notas</span>
      </a>
      <a href="/usuario">
        <User />
        <span>Perfil</span>
      </a>
    </nav>
  );
}
