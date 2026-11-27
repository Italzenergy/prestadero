// components/sections/Select.tsx
'use client';

import React from "react";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import BenefitsSection from "./BenefitsSection";
import CreditSection from "./CreditSection";
import TestimonialsSection from "./TestimonialsSection";
import styles from "./Select.module.css";

function Select() {
  return (
    <div className={styles.app}>
      <section id="Inicio">
        <HeroSection />
      </section>

      <section id="SobreNosotros">
        <AboutSection />
      </section>

      <section id="Beneficios">
        <BenefitsSection />
      </section>

      <section id="PideTuCredito">
        <CreditSection />
      </section>

      <section id="Testimonios">
        <TestimonialsSection />
      </section>
    </div>
  );
}

export default Select;