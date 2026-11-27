// app/(site)/solicita-credito/page.tsx
'use client';

import React, { useState, FormEvent } from "react";
import styles from "./SolicitaCredito.module.css";

/**
 * Base URL del backend de solicitudes.
 * En produccion se define con NEXT_PUBLIC_API_URL (ver .env.example).
 */
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4003"
).replace(/\/+$/, "");

interface SolicitudPayload {
  typeDocument: string;
  numeroDocumento: string;
  nombre: string;
  telefono: string;
  correo: string;
  monto: number;
  cuotas: number;
  cuotaMensual: number;
  total: number;
}

interface ApiResponse {
  id: string;
  message?: string;
  error?: string;
}

const SolicitaCredito: React.FC = () => {
  // Estados para los campos del formulario
  const [typeDocument, setTypeDocument] = useState<string>('');
  const [numeroDocumento, setNumeroDocumento] = useState<string>('');
  const [nombre, setNombre] = useState<string>('');
  const [telefono, setTelefono] = useState<string>('');
  const [correo, setCorreo] = useState<string>('');

  // Estados para el simulador
  const [monto, setMonto] = useState<number>(1000000);
  const [cuotas, setCuotas] = useState<number>(1);
  const interesMensual = 0.0222;

  // Cálculo de la cuota mensual
  const calcularCuota = (): number => {
    const i = interesMensual;
    const n = cuotas;
    const cuota = monto * (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
    return Math.round(cuota);
  };

  const cuotaMensual = calcularCuota();
  const total = cuotaMensual * cuotas;

  // Opciones de cuotas
  const opcionesCuotas = [1, 3, 6, 12, 36];

  // Estado del envio (mensaje en linea, sin alerts)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Enviar datos al backend
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validación adicional
    if (!typeDocument || !numeroDocumento || !nombre || !telefono || !correo) {
      setStatus({ type: 'error', message: 'Por favor complete todos los campos.' });
      return;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      setStatus({ type: 'error', message: 'Por favor ingrese un correo electrónico válido.' });
      return;
    }

    // Validación de teléfono (solo números, mínimo 7 dígitos)
    const telefonoRegex = /^\d{7,15}$/;
    if (!telefonoRegex.test(telefono.replace(/\D/g, ''))) {
      setStatus({ type: 'error', message: 'Por favor ingrese un número de teléfono válido.' });
      return;
    }

    // Formatear datos para coincidir con el backend
    const payload: SolicitudPayload = {
      typeDocument,
      numeroDocumento,
      nombre,
      telefono,
      correo,
      monto,
      cuotas,
      cuotaMensual: calcularCuota(),
      total: calcularCuota() * cuotas
    };

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/public/solicitudes`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Error ${response.status}: ${response.statusText}`);
      }

      setStatus({
        type: 'success',
        message: `¡Solicitud #${data.id} guardada con éxito! Un asesor se pondrá en contacto contigo.`,
      });

      // Resetear formulario
      setTypeDocument('');
      setNumeroDocumento('');
      setNombre('');
      setTelefono('');
      setCorreo('');
      setMonto(1000000);
      setCuotas(1);

    } catch (error) {
      console.error("Error:", error);
      setStatus({
        type: 'error',
        message: error instanceof Error
          ? `No pudimos guardar tu solicitud: ${error.message}`
          : 'Ocurrió un error inesperado al procesar tu solicitud.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.formularioCreditoContainer}>
      {/* Simulador (ahora a la izquierda) */}
      <div className={styles.simulador}>
        <h2>Simulador de Crédito</h2>

        <label>
          Monto del préstamo: <span className={styles.montoDisplay}>${monto.toLocaleString('es-CO')}</span>
          <input
            type="range"
            min={1000000}
            max={10000000}
            step={50000}
            value={monto}
            onChange={(e) => setMonto(Number(e.target.value))}
            className={styles.rangeInput}
          />
          <div className={styles.rangeLabels}>
            <span>$1M</span>
            <span>$10M</span>
          </div>
        </label>

        <label>
          Plazo en cuotas:
          <div className={styles.selectorCuotas}>
            {opcionesCuotas.map((num) => (
              <button
                key={num}
                type="button"
                className={`${styles.btnCuota} ${cuotas === num ? styles.activa : ''}`}
                onClick={() => setCuotas(num)}
              >
                {num} {num === 1 ? 'Cuota' : 'Cuotas'}
              </button>
            ))}
          </div>
        </label>

        <div className={styles.resumenPago}>
          <div className={styles.resumenItem}>
            <span>Cuota mensual:</span>
            <strong>${cuotaMensual.toLocaleString('es-CO')}</strong>
          </div>
          <div className={styles.resumenItem}>
            <span>Total a pagar:</span>
            <strong>${total.toLocaleString('es-CO')}</strong>
          </div>
          <div className={styles.resumenItem}>
            <span>Interés mensual:</span>
            <strong>{(interesMensual * 100).toFixed(2)}%</strong>
          </div>
        </div>
      </div>

      {/* Formulario (ahora a la derecha) */}
      <form className={styles.formularioSolicitaCredito} onSubmit={handleSubmit}>
        <h2>Solicita tu crédito</h2>

        <div className={styles.formGroup}>
          <label>
            Tipo de documento:
            <select
              value={typeDocument}
              onChange={(e) => setTypeDocument(e.target.value)}
              required
              className={styles.selectInput}
            >
              <option value="">Seleccione</option>
              <option value="Cedula">Cédula</option>
              <option value="NIT">NIT</option>
              <option value="Pasaporte">Pasaporte</option>
              <option value="CedulaExtranjeria">Cédula de Extranjería</option>
            </select>
          </label>
        </div>

        {typeDocument && (
          <div className={styles.formGroup}>
            <label>
              Número de {typeDocument.toLowerCase()}:
              <input
                type="text"
                value={numeroDocumento}
                onChange={(e) => setNumeroDocumento(e.target.value)}
                required
                className={styles.textInput}
                placeholder={`Ingrese su ${typeDocument.toLowerCase()}`}
              />
            </label>
          </div>
        )}

        <div className={styles.formGroup}>
          <label>
            Nombre completo:
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              className={styles.textInput}
              placeholder="Ingrese su nombre completo"
            />
          </label>
        </div>

        <div className={styles.formGroup}>
          <label>
            Teléfono:
            <input
              type="tel"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              required
              className={styles.textInput}
              placeholder="Ej: 3001234567"
            />
          </label>
        </div>

        <div className={styles.formGroup}>
          <label>
            Correo electrónico:
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              className={styles.textInput}
              placeholder="ejemplo@correo.com"
            />
          </label>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.simuladorInfo}>
            <span>Monto solicitado:</span>
            <strong>${monto.toLocaleString('es-CO')}</strong>
          </label>
          <label className={styles.simuladorInfo}>
            <span>Plazo:</span>
            <strong>{cuotas} {cuotas === 1 ? 'mes' : 'meses'}</strong>
          </label>
        </div>

        {status && (
          <p
            className={
              status.type === 'success' ? styles.alertaExito : styles.alertaError
            }
            role="status"
          >
            {status.message}
          </p>
        )}

        <button type="submit" className={styles.btnEnviarCredito} disabled={isSubmitting}>
          {isSubmitting ? "Enviando..." : "Enviar Solicitud"}
        </button>

        <p className={styles.leyenda}>
          Al enviar esta solicitud, aceptas nuestros <a href="/terminos">Términos y Condiciones</a> y <a href="/politica-privacidad">Política de Privacidad</a>.
        </p>
      </form>
    </div>
  );
};

export default SolicitaCredito;