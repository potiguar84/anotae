'use client';

import { usePathname } from 'next/navigation';

import { useEffect, useState } from 'react';
import './navStyle.css'
import { BookOpen, FileText, PlusCircle, User, Home as H } from "lucide-react";


export default function BottomNav() {
  const currentPath = usePathname();
  const [isShow, setIsShow] = useState(true)
  
  useEffect(() => {
    if (currentPath === "/login") setIsShow(false)
    else setIsShow(true)
    console.log("ATUALIZOU", currentPath)
  }, [currentPath])

  useEffect(() => {
    console.log({currentPath})
  }, [currentPath])
  return (
    <nav style={{display: isShow ? "flex" : "none"}}>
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
