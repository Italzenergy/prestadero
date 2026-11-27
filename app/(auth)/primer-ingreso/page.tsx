"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "../login/Login.module.css";
import { AUTH_BASE_URL, dashboardPathFor } from "@/app/providers/AuthProvider";

function PrimerIngresoForm() {
  const [nueva, setNueva] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const params = useSearchParams();

  const userId = params.get("userId");
  const role = params.get("role") ?? "usuario";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (nueva.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (nueva !== confirmar) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch(`${AUTH_BASE_URL}/auth/primer-ingreso`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ userId, newPassword: nueva }),
      });

      if (!res.ok) {
        let message = "Error al actualizar contraseña";
        try {
          const body = await res.json();
          if (body?.message) message = String(body.message);
          else if (body?.error) message = String(body.error);
        } catch {
          /* respuesta sin cuerpo JSON */
        }
        throw new Error(message);
      }

      router.replace(dashboardPathFor(role));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al actualizar contraseña"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!userId) {
    return <p style={{ color: "#fff", textAlign: "center" }}>Error: Usuario no identificado</p>;
  }

  return (
    <div className={styles.right}>
      <div className={styles.card}>
        <h2>Primer Ingreso</h2>
        <p style={{ color: "#52525b", fontSize: "0.9rem", marginTop: "-16px", marginBottom: "24px" }}>
          Por seguridad, define una nueva contraseña para tu cuenta.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="nueva">Nueva contraseña</label>
          <input
            id="nueva"
            type="password"
            autoComplete="new-password"
            placeholder="Nueva contraseña"
            value={nueva}
            onChange={(e) => setNueva(e.target.value)}
            required
          />

          <label htmlFor="confirmar">Confirmar contraseña</label>
          <input
            id="confirmar"
            type="password"
            autoComplete="new-password"
            placeholder="Confirmar contraseña"
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
            required
          />

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Guardando..." : "Guardar"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function PrimerIngresoPage() {
  return (
    <Suspense
      fallback={
        <p style={{ color: "#fff", textAlign: "center" }}>Cargando...</p>
      }
    >
      <PrimerIngresoForm />
    </Suspense>
  );
}
