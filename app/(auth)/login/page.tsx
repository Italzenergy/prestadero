"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaUser, FaLock, FaArrowLeft } from "react-icons/fa";
import styles from "./Login.module.css";
import { dashboardPathFor, useAuth } from "@/app/providers/AuthProvider";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [recaptchaChecked, setRecaptchaChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const { login, user, isLoading: isRestoring } = useAuth();

  // Redireccion automatica segun el rol (tambien cubre una sesion ya iniciada).
  useEffect(() => {
    if (isRestoring || !user) return;

    if (user.primerIngreso) {
      const params = new URLSearchParams({
        userId: user.id,
        role: user.rol,
      });
      router.replace(`/primer-ingreso?${params.toString()}`);
      return;
    }

    router.replace(dashboardPathFor(user.rol));
  }, [user, isRestoring, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!recaptchaChecked) {
      setError("Por favor completa la verificación para continuar.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await login(correo, contrasena);
      // La redireccion la hace el useEffect cuando el provider publica el usuario.
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al iniciar sesión. Intenta de nuevo."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backButton}>
        <FaArrowLeft /> Volver
      </Link>

      <div className={styles.left}>
        <Image
          src="/back-inicio.jpg"
          alt="Cliente Prestadero con su crédito aprobado"
          fill
          priority
          sizes="(max-width: 900px) 100vw, 50vw"
          className={styles.leftImage}
        />
        <div className={styles.overlay}>
          <div className={styles.logo}>
            <span className={styles.logoMain}>PRESTADERO</span>
            <span className={styles.logoSub}>FINTECH</span>
          </div>
          <h2>Soluciones Financieras a tu Alcance</h2>
          <p>Préstamos rápidos y seguros</p>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.card}>
          <h2>Iniciar Sesión</h2>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="correo">
              <FaUser /> Correo
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />

            <label htmlFor="contrasena">
              <FaLock /> Contraseña
            </label>
            <input
              id="contrasena"
              name="contrasena"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />

            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={recaptchaChecked}
                onChange={(e) => setRecaptchaChecked(e.target.checked)}
              />
              No soy un robot
            </label>

            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Ingresando..." : "Entrar"}
            </button>
          </form>

          <p className={styles.register}>
            ¿No tienes cuenta?{" "}
            <Link href="/solicita-credito">Solicita tu crédito</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
