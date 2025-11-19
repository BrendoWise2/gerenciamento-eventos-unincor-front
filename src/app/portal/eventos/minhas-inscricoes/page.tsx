"use client";

import { useEffect, useState } from "react";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";
import styles from "../page.module.scss";
import { useRouter } from "next/navigation";

interface EventData {
    id: string;
    title: string;
    description: string;
    banner: string | null;
    date: string;
    location: string;
    workload: number;
}

export default function MinhasInscricoes() {
    const [events, setEvents] = useState<EventData[]>([]);
    const router = useRouter();

    async function load() {
        try {
            const token = getCookieClient();

            const response = await api.get("/me/events", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setEvents(response.data || []);
        } catch (err) {
            console.error(err);
            alert("Erro ao carregar suas inscrições.");
        }
    }

    useEffect(() => {
        load();
    }, []);

    return (
        <div className={styles.dashboardPage}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1><span className={styles.green}>UNIN</span>COR</h1>

                    <button
                        className={styles.logoutBtn}
                        onClick={() => router.push("/portal/eventos")}
                    >
                        Voltar
                    </button>
                </div>
            </header>

            <main className={styles.main}>
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>Meus Eventos Inscritos</h2>
                    </div>

                    {events.length === 0 ? (
                        <p style={{ textAlign: "center", padding: 20 }}>
                            Você ainda não está inscrito em nenhum evento.
                        </p>
                    ) : (
                        <ul className={styles.list}>
                            {events.map((event) => (
                                <li key={event.id} className={styles.listItem}>
                                    <h3>{event.title}</h3>

                                    <p>
                                        📅 {new Date(event.date).toLocaleDateString("pt-BR")}
                                    </p>
                                    <p>📍 {event.location}</p>
                                    <p>⏳ {event.workload} horas</p>

                                    <button
                                        className={styles.submitBtn}
                                        onClick={() => router.push(`/portal/eventos/${event.id}`)}
                                    >
                                        Ver detalhes
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </main>
        </div>
    );
}
