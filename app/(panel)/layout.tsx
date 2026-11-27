"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/providers/AuthProvider";
import styles from "./PanelLayout.module.css";

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          PRESTADERO
        </Link>
        <div className={styles.user}>
          <span className={styles.userName}>
            {user?.nombre ?? user?.correo ?? "Invitado"}
          </span>
          <button type="button" className={styles.logout} onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>
      <main className={styles.content}>{children}</main>
    </div>
  );
}
