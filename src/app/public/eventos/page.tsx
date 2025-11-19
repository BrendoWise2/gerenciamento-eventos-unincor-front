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

interface Categoria {
    id: string;
    name: string;
}

export default function EventosPage() {
    const router = useRouter();

    const [eventos, setEventos] = useState<Evento[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedYear, setSelectedYear] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedVacancy, setSelectedVacancy] = useState("");
    const [selectedSort, setSelectedSort] = useState("recentes");

    // ⬇ CARREGAR EVENTOS
    async function carregarEventos() {
        try {
            const response = await api.get("/listAllEvents");
            setEventos(response.data);
        } catch (error) {
            console.error("Erro ao buscar eventos:", error);
        }
    }

    // ⬇ CARREGAR CATEGORIAS (nome e id)
    async function carregarCategorias() {
        try {
            const response = await api.get("/listCategory");
            setCategorias(response.data);
        } catch (error) {
            console.error("Erro ao buscar categorias:", error);
        }
    }

    useEffect(() => {
        carregarEventos();
        carregarCategorias();
    }, []);

    // ⬇ Converter ID → Nome da categoria
    function getCategoryName(id: string) {
        const c = categorias.find((cat) => cat.id === id);
        return c ? c.name : "Categoria desconhecida";
    }

    // Lista dinâmica de anos
    const anos = Array.from(
        new Set(eventos.map((ev) => new Date(ev.date).getFullYear()))
    ).sort((a, b) => b - a);

    // FILTROS
    const eventosFiltrados = eventos
        // Ano
        .filter((ev) => {
            if (!selectedYear) return true;
            return String(new Date(ev.date).getFullYear()) === selectedYear;
        })

        // Categoria
        .filter((ev) => {
            if (!selectedCategory) return true;
            return ev.categoryId === selectedCategory;
        })

        // Vagas
        .filter((ev) => {
            if (!selectedVacancy) return true;
            if (selectedVacancy === "com") return ev.vacancies > 0;
            if (selectedVacancy === "sem") return ev.vacancies === 0;
            return true;
        })

        // Busca
        .filter((ev) => {
            const term = searchTerm.toLowerCase();
            return (
                ev.title.toLowerCase().includes(term) ||
                ev.description.toLowerCase().includes(term) ||
                ev.location.toLowerCase().includes(term)
            );
        })

        // Ordenação
        .sort((a, b) => {
            if (selectedSort === "recentes") {
                return new Date(b.date).getTime() - new Date(a.date).getTime();
            }
            if (selectedSort === "antigos") {
                return new Date(a.date).getTime() - new Date(b.date).getTime();
            }
            if (selectedSort === "az") {
                return a.title.localeCompare(b.title);
            }
            if (selectedSort === "za") {
                return b.title.localeCompare(a.title);
            }
            return 0;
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
                        <span onClick={() => router.push("/dashboard")}>Dashboard</span>

                        <div className={styles.searchBox}>
                            <input
                                type="text"
                                placeholder="Buscar evento..."
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* FILTROS */}
                <div className={styles.filterBar}>

                    {/* ANO */}
                    <select onChange={(e) => setSelectedYear(e.target.value)}>
                        <option value="">Todos os Anos</option>
                        {anos.map((y) => (
                            <option key={y} value={String(y)}>
                                {y}
                            </option>
                        ))}
                    </select>

                    {/* CATEGORIA */}
                    <select onChange={(e) => setSelectedCategory(e.target.value)}>
                        <option value="">Todas Categorias</option>
                        {categorias.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>

                    {/* VAGAS */}
                    <select onChange={(e) => setSelectedVacancy(e.target.value)}>
                        <option value="">Vagas (Todos)</option>
                        <option value="com">Com Vagas</option>
                        <option value="sem">Sem Vagas</option>
                    </select>

                    {/* ORDENAR */}
                    <select onChange={(e) => setSelectedSort(e.target.value)}>
                        <option value="recentes">Mais recentes</option>
                        <option value="antigos">Mais antigos</option>
                        <option value="az">Título A-Z</option>
                        <option value="za">Título Z-A</option>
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
                                        Data: {new Date(ev.date).toLocaleDateString("pt-BR")}
                                    </p>

                                    <p className={styles.cardLocation}>
                                        Local: <span>{ev.location}</span>
                                    </p>

                                    <p className={styles.cardVacancies}>
                                        Vagas: <span>{ev.vacancies}</span>
                                    </p>

                                    <p className={styles.cardCategory}>
                                        Categoria:{" "}
                                        <span>{getCategoryName(ev.categoryId)}</span>
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className={styles.emptyText}>Nenhum evento encontrado.</p>
                    )}
                </div>
            </main>
        </div>
    );
}
