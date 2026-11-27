import styles from "./layout.module.css";
import AdminNav from "./AdminNav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h2>Admin</h2>
        <AdminNav />
      </aside>

      <main className={styles.content}>{children}</main>
    </div>
  );
}
