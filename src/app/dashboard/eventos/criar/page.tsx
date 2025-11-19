"use client";
import { useState } from "react";
import styles from "../../page.module.scss";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";
import { useRouter } from "next/navigation";

export default function CriarEvento() {
    const router = useRouter();

    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [data, setData] = useState("");
    const [local, setLocal] = useState("");

    async function handleCreate(e: React.FormEvent) {
        e.preventDefault();

        const token = getCookieClient();

        await api.post("/createEvent", {
            titulo,
            descricao,
            data,
            local
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });

        router.push("/dashboard/eventos");
    }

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
                        <h2>Criar Evento</h2>
                    </div>

                    <form className={styles.form} onSubmit={handleCreate}>

                        <div className={styles.formGroup}>
                            <label>Título</label>
                            <input type="text" onChange={(e) => setTitulo(e.target.value)} required />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Descrição</label>
                            <textarea onChange={(e) => setDescricao(e.target.value)} required />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Data</label>
                            <input type="date" onChange={(e) => setData(e.target.value)} required />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Local</label>
                            <input type="text" onChange={(e) => setLocal(e.target.value)} required />
                        </div>

                        <button className={styles.submitBtn}>Criar Evento</button>
                    </form>

                </section>
            </main>
        </div>
    );
}
