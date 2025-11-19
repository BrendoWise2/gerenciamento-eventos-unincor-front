"use client";

import { useEffect, useState } from "react";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";
import { useRouter } from "next/navigation";
import styles from "../page.module.scss";

interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    location: string;
    banner?: string;
    workload: number;
}

export default function DetalhesEvento({ params }: any) {
    const router = useRouter();
    const { id } = params;

    const [event, setEvent] = useState<Event | null>(null);

    async function loadEvent() {
        const response = await api.get(`/listEvent?id=${id}`);
        setEvent(response.data);
    }

    useEffect(() => {
        loadEvent();
    }, []);

    async function handleSubscribe() {
        const token = getCookieClient();

        try {
            await api.post(
                "/event/subscribe",
                { eventId: id },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            alert("Inscrição realizada com sucesso!");
            router.push("/portal/minhas-inscricoes");

        } catch (error: any) {
            alert(error.response?.data?.error || "Erro ao se inscrever.");
        }
    }

    if (!event) return <p>Carregando...</p>;

    return (
        <main className={styles.container}>
            <h1>{event.title}</h1>

            {event.banner && (
                <img src={event.banner} className={styles.bannerLarge} />
            )}

            <p>{event.description}</p>

            <p><strong>Data:</strong> {new Date(event.date).toLocaleDateString("pt-BR")}</p>
            <p><strong>Local:</strong> {event.location}</p>
            <p><strong>Carga horária:</strong> {event.workload} horas</p>

            <button className={styles.btn} onClick={handleSubscribe}>
                Inscrever-se
            </button>
        </main>
    );
}
