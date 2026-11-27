// components/Navbar.tsx
'use client'; // Esto es necesario porque usa hooks y efectos

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";
import logo from "@/public/logo.jpg"; // Ajusta esta ruta según donde tengas tu logo

const Navbar: React.FC = () => {
  const [show, setShow] = useState<boolean>(true);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  // Se actualiza dentro del listener de scroll (no durante el render).
  const lastScrollYRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastScrollYRef.current;
      lastScrollYRef.current = currentY;

      if (scrollingDown) {
        // Scroll hacia abajo: ocultar navbar y cerrar el menú.
        setShow(false);
        setMenuOpen(false);
      } else {
        // Scroll hacia arriba: mostrar navbar.
        setShow(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const scrollToSection = (id: string) => {
    if (menuOpen) {
      setMenuOpen(false);
    }
    
    if (id === "Inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 100; // Altura aproximada del navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className={`${styles.navbar} ${show ? styles.navbarVisible : styles.navbarHidden} ${menuOpen ? styles.open : ""}`}>
      <div className={styles.navbarLeft}>
        <Image 
          src={logo} 
          alt="logo" 
          width={60} // Ajusta estos valores
          height={40}
          className={styles.logo}
          priority
        />
        <div className={styles.hamburgerMenu} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <ul className={`${styles.navbarCenter} ${menuOpen ? styles.open : ""}`}>
        <li>
          <button onClick={() => scrollToSection("Inicio")}>
            Inicio
          </button>
        </li>
        <li>
          <button onClick={() => scrollToSection("SobreNosotros")}>
            Sobre nosotros
          </button>
        </li>
        <li>
          <button onClick={() => scrollToSection("Beneficios")}>
            Beneficios
          </button>
        </li>
        <li>
          <button onClick={() => scrollToSection("PideTuCredito")}>
            Pide tu crédito
          </button>
        </li>
        <li>
          <button onClick={() => scrollToSection("Testimonios")}>
            Testimonios
          </button>
        </li>
      </ul>

      <div className={styles.navbarRight}>
        <Link href="/solicita-credito" className={`${styles.btn} ${styles.btnSignin}`}>
          Solicitar crédito
        </Link>
        <Link href="/login" className={`${styles.btn} ${styles.btnSignup}`}>
          Iniciar sesión
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;