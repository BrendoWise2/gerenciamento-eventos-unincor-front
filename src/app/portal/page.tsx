"use client";

import styles from "./page.module.scss";
import { useRouter } from "next/navigation";

export default function PortalPage() {
    const router = useRouter();

    return (
        <div className={styles.portalContainer}>

            <header className={styles.header}>
                <h1 className={styles.logo}>
                    <span className={styles.green}>UNIN</span>COR
                </h1>
            </header>

            <main className={styles.menu}>

                {/* Eventos */}
                <button
                    className={styles.card}
                    onClick={() => router.push("/portal/eventos")}
                >
                    <h2>📅 Eventos</h2>
                    <p>Veja todos os eventos disponíveis.</p>
                </button>

                {/* Meu Perfil -> pagina de login */}
                <button
                    className={styles.card}
                    onClick={() => window.location.href = "http://localhost:3001/"}
                >
                    <h2>👤 Meu Perfil</h2>
                    <p>Acessar área de login do usuário.</p>
                </button>

                {/* Suporte */}
                <button
                    className={styles.card}
                    onClick={() => router.push("/portal/suporte")}
                >
                    <h2>💬 Suporte</h2>
                    <p>Abra chamados e tire suas dúvidas.</p>
                </button>

            </main>
        </div>
    );
}
