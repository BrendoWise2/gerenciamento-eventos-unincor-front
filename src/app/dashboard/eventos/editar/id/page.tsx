"use client";

import { useEffect, useState } from "react";
import styles from "../../../page.module.scss";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";
import { useRouter, useParams } from "next/navigation";

export default function EditarEvento() {
    const router = useRouter();
    const params = useParams();

    const eventId = params.id as string;

    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [data, setData] = useState("");
    const [local, setLocal] = useState("");

    async function loadEvent() {
        const response = await api.get(`/listEvent?id=${eventId}`);
        const ev = response.data;

        setTitulo(ev.titulo);
        setDescricao(ev.descricao);
        setData(ev.data?.substring(0, 10));
        setLocal(ev.local);
    }

    async function handleEdit(e: React.FormEvent) {
        e.preventDefault();

        const token = getCookieClient();

        await api.put(
            "/updateEvent",
            {
                id: eventId,
                titulo,
                descricao,
                data,
                local,
            },
            {
                headers: { Authorization: `Bearer ${token}` },
            }
        );

        router.push("/dashboard/eventos");
    }

    useEffect(() => {
        loadEvent();
    }, []);

    return (
        <div className={styles.dashboardPage}>

            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1><span className={styles.green}>UNIN</span>COR</h1>

                    <button
                        className={styles.logoutBtn}
                        onClick={() => router.push("/dashboard/eventos")}
                    >
                        Voltar
                    </button>
                </div>
            </header>

            <main className={styles.main}>
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>Editar Evento</h2>
                    </div>

                    <form className={styles.form} onSubmit={handleEdit}>

                        <div className={styles.formGroup}>
                            <label>Título</label>
                            <input
                                type="text"
                                value={titulo}
                                onChange={(e) => setTitulo(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Descrição</label>
                            <textarea
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Data</label>
                            <input
                                type="date"
                                value={data}
                                onChange={(e) => setData(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Local</label>
                            <input
                                type="text"
                                value={local}
                                onChange={(e) => setLocal(e.target.value)}
                                required
                            />
                        </div>

                        <button className={styles.submitBtn}>
                            Salvar Alterações
                        </button>

                    </form>
                </section>
            </main>
        </div>
    );
}
