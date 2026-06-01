"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ProtectedRouteProps = {
  children: React.ReactNode;
};

/**
 * Wrapper para rotas privadas.
 * Só renderiza children se encontrar o token de sessão, senão redireciona para /login
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Executa só no browser
    const token = typeof window !== "undefined"
      ? localStorage.getItem("auth_token")
      : null;

    if (!token) {
      router.replace("/login");
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    // Pode exibir um loading spinner ou null
    return null;
  }

  return <>{children}</>;
}
