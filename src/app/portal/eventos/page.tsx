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

                <button
                    className={styles.card}
                    onClick={() => router.push("/portal/eventos/meus-certificados")}
                >
                    <h2>📅 Eventos</h2>
                    <p>Veja todos os eventos disponíveis.</p>
                </button>

                <button
                    className={styles.card}
                    onClick={() => router.push("/portal/eventos/minhas-inscricoes")}
                >
                    <h2>📝 Minhas Inscrições</h2>
                    <p>Acompanhe seus eventos inscritos.</p>
                </button>

                <button
                    className={styles.card}
                    onClick={() => router.push("/portal/eventos/meus-certificados")}
                >
                    <h2>🎓 Meus Certificados</h2>
                    <p>Baixe seus certificados disponíveis.</p>
                </button>

            </main>
        </div>
    );
}
