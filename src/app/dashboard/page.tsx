"use client";
import styles from "../dashboard/page.module.scss";
import { useRouter } from "next/navigation";
import { deleteCookie } from "cookies-next";

export default function DashboardHome() {
    const router = useRouter();

    function handleLogout() {
        deleteCookie("session", { path: "/" });
        router.replace("/");
    }

    return (
        <div className={styles.dashboardPage}>

            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>
                        <span className={styles.green}>UNIN</span>COR
                    </h1>

                    <button className={styles.logoutBtn} onClick={handleLogout}>
                        Sair (Logout)
                    </button>
                </div>
            </header>

            {/* Main */}
            <main className={styles.main}>
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>Painel Administrativo</h2>
                        <p>Selecione uma área para gerenciar</p>
                    </div>

                    <div className={styles.menuGrid}>
                        <button onClick={() => router.push("/dashboard/eventos")}>
                            📅 Eventos
                        </button>

                        <button onClick={() => router.push("/dashboard/usuarios")}>
                            👤 Usuários
                        </button>

                        <button onClick={() => router.push("/dashboard/certificados")}>
                            🎓 Certificados
                        </button>

                        <button onClick={() => router.push("/dashboard/perfil")}>
                            ⚙️ Meu Perfil
                        </button>
                    </div>

                </section>
            </main>
        </div>
    );
}
