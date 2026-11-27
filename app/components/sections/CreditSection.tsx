// components/sections/CreditSection.tsx
'use client';

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./CreditSection.module.css";
import mujer from "@/public/mujer.png"; // Ajusta la ruta

const CreditSection: React.FC = () => {
  return (
    <div className={styles.creditSection}>
      <div className={styles.creditContent}>
        <div className={styles.creditLeft}>
          <Image 
            src={mujer} 
            alt="Persona feliz" 
            width={180}
            height={180}
            className={styles.image}
          />
          <p className={styles.creditEtiqueta}>
            ¡Recibe el dinero en <strong>minutos</strong>!
          </p>
        </div>
        <div className={styles.creditRight}>
          <h2>Pide tu crédito ahora</h2>
          <p>Ingresa tus datos y obtén tu crédito fácil y rápido.</p>
          <Link href="/solicita-credito" className={styles.creditButton}>
            Solicitar ahora
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CreditSection;