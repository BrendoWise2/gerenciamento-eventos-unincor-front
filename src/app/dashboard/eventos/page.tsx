"use client";

import styles from "./page.module.scss";
import { useEffect, useState } from "react";
import { api } from "@/service/api";
import { useRouter } from "next/navigation";

interface Evento {
    id: string;
    title: string;
    description: string;
    banner?: string | null;
    date: string;
    location: string;
    vacancies: number;
    categoryId: string;
    create_at: string;
}

export default function EventosPage() {
    const router = useRouter();

    const [eventos, setEventos] = useState<Evento[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedYear, setSelectedYear] = useState("");

    async function carregarEventos() {
        try {
            const response = await api.get("/listAllEvents");
            console.log("EVENTOS:", response.data);
            setEventos(response.data);
        } catch (error) {
            console.error("Erro ao buscar eventos:", error);
        }
    }

    useEffect(() => {
        carregarEventos();
    }, []);

    const anos = Array.from(
        new Set(eventos.map((ev) => new Date(ev.date).getFullYear()))
    ).sort((a, b) => b - a);

    const eventosFiltrados = eventos
        .filter((ev) => {
            if (!selectedYear) return true;
            const year = new Date(ev.date).getFullYear();
            return String(year) === selectedYear;
        })
        .filter((ev) => {
            const term = searchTerm.toLowerCase();
            return (
                ev.title.toLowerCase().includes(term) ||
                ev.description.toLowerCase().includes(term) ||
                ev.location.toLowerCase().includes(term)
            );
        });

    return (
        <div className={styles.cartilhasPage}>
            {/* HEADER */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1 className={styles.logo}>
                        <span className={styles.green}>UNIN</span>COR
                    </h1>

                    <div className={styles.nav}>
                        <span>Dashboard</span>

                        <div className={styles.searchBox}>
                            <input
                                type="text"
                                placeholder="Buscar evento..."
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className={styles.filterBar}>
                    <select onChange={(e) => setSelectedYear(e.target.value)}>
                        <option value="">Todos os Anos</option>
                        {anos.map((y) => (
                            <option key={y} value={String(y)}>
                                {y}
                            </option>
                        ))}
                    </select>
                </div>
            </header>

            {/* GRID */}
            <main className={styles.gridContainer}>
                <div className={styles.grid}>
                    {eventosFiltrados.length > 0 ? (
                        eventosFiltrados.map((ev, index) => (
                            <div
                                key={ev.id}
                                className={styles.card}
                                style={{ ["--i" as any]: index }}
                                onClick={() =>
                                    router.push(`/dashboard/eventos/${ev.id}`)
                                }
                            >
                                <div className={styles.imageContainer}>

                                    <img
                                        src={
                                            ev.banner
                                                ? `http://localhost:3000/uploads/images/${ev.banner}`
                                                : "https://placehold.co/400x300/e0e8f6/0e414f?text=SEM+BANNER"
                                        }
                                        alt={ev.title}
                                        className={styles.cardImage}
                                        onError={(e) => {
                                            e.currentTarget.src =
                                                "https://placehold.co/400x300/e0e8f6/0e414f?text=SEM+BANNER";
                                        }}
                                    />

                                    <div className={styles.shine}></div>

                                    <div className={styles.overlay}>
                                        <span>Editar Evento</span>
                                    </div>
                                </div>

                                <div className={styles.cardContent}>
                                    <h3 className={styles.cardTitle}>{ev.title}</h3>

                                    <p className={styles.cardDate}>
                                        Data:{" "}
                                        {new Date(ev.date).toLocaleDateString("pt-BR")}
                                    </p>

                                    <p className={styles.cardLocation}>
                                        Local: <span>{ev.location}</span>
                                    </p>

                                    <p className={styles.cardVacancies}>
                                        Vagas: <span>{ev.vacancies}</span>
                                    </p>

                                    <p className={styles.cardCategory}>
                                        Categoria ID: <span>{ev.categoryId}</span>
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className={styles.emptyText}>
                            Nenhum evento encontrado.
                        </p>
                    )}
                </div>
            </main>
        </div>
    );
}
