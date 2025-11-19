"use client";
import { useEffect, useState } from "react";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";
import styles from "../page.module.scss";
import { useRouter } from "next/navigation";

interface Event {
    id: string;
    titulo: string;
    descricao: string;
    data: string;
    local: string;
}

export default function EventosPage() {
    const [eventos, setEventos] = useState<Event[]>([]);
    const router = useRouter();

    async function loadEvents() {
        const token = getCookieClient();

        const response = await api.get("/listAllEvents", {
            headers: { Authorization: `Bearer ${token}` },
        });

        setEventos(response.data);
    }

    useEffect(() => {
        loadEvents();
    }, []);

    return (
        <div className={styles.dashboardPage}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1><span className={styles.green}>UNIN</span>COR</h1>

                    <button
                        className={styles.logoutBtn}
                        onClick={() => router.push("/dashboard")}
                    >
                        Voltar
                    </button>
                </div>
            </header>

            <main className={styles.main}>
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>Eventos</h2>
                        <button
                            className={styles.submitBtn}
                            onClick={() => router.push("/dashboard/eventos/criar")}
                        >
                            + Criar Evento
                        </button>
                    </div>

                    <div>
                        {eventos.map(ev => (
                            <div key={ev.id} className={styles.listItem}>
                                <strong>{ev.titulo}</strong>
                                <p>{ev.descricao}</p>

                                <button
                                    className={styles.editBtn}
                                    onClick={() => router.push(`/dashboard/eventos/editar/${ev.id}`)}
                                >
                                    Editar
                                </button>
                            </div>
                        ))}
                    </div>

                </section>
            </main>
        </div>
    );
}
