"use client";
import styles from "./page.module.scss";
import Image from "next/image";
import { useEffect, useState } from "react";
import { api } from '@/service/api';
import { redirect } from "next/dist/server/api-utils";

interface Cartilha {
    id: string;
    title: string;
    author: string;
    pdf?: string;
    imageCapa?: string;
    create_at: string;
}

export default function CartilhasPage() {
    const [activeLetter, setActiveLetter] = useState("ALL");
    const [cartilhas, setCartilhas] = useState<Cartilha[]>([]);
    const [selectedAuthor, setSelectedAuthor] = useState("")
    const [selectedSort, setSelectedSort] = useState("Mais Recentes");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedYear, setSelectedYear] = useState("");

    const alphabet = Array.from({ length: 26 }, (_, i) =>
        String.fromCharCode(65 + i)
    );

    const uniqueAuthors = Array.from(
        new Set(cartilhas.map((c) => c.author))
    );

    //Manipular anos e datas
    const uniqueYears = Array.from(
        new Set(cartilhas.map((c) => new Date(c.create_at).getFullYear()))
    ).sort((a: number, b: number) => -a);

    const yearCount: Record<number, number> = {};
    cartilhas.forEach((c) => {
        const year = new Date(c.create_at).getFullYear();
        yearCount[year] = (yearCount[year] || 0) + 1;
    });


    async function ExibirCartilhas() {

        const params: any = {};

        if (activeLetter !== "ALL") {
            params.start_with = activeLetter.toLowerCase();
        }

        if (selectedAuthor !== "Todos os Autores") {
            params.author = selectedAuthor;
        }

        if (selectedSort === "Mais Recentes") {
            params.sort = "date_desc";
        } else if (selectedSort === "Titulo (Z-A)") {
            params.sort = "title_desc";
        } else {
            params.sort = "title_asc";
        }


        try {

            const response = await api.get("/listCartilhas", { params });
            setCartilhas(response.data);

        } catch (error) {
            console.error("Erro ao carregar cartilhas:", error);
        }

    }

    useEffect(() => {
        ExibirCartilhas();
    }, [activeLetter, selectedAuthor, selectedSort]);


    //FILTRO DE CARTILHA
    const filteredCartilhas = cartilhas
        .filter((c) => {
            // filtro por letra
            if (activeLetter !== "ALL") {
                return c.title.toUpperCase().startsWith(activeLetter);
            }
            return true;
        })
        .filter((c) => {
            // filtro de busca
            const term = searchTerm.toLowerCase();
            return (
                c.title.toLowerCase().includes(term) ||
                c.author.toLowerCase().includes(term)
            );
        })
        .filter((c) => {
            //filtro por ano
            if (!selectedYear) return true;
            const year = new Date(c.create_at).getFullYear();
            return String(year) === selectedYear;
        });

    return (
        <div className={styles.cartilhasPage}>
            {/* HEADER */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1 className={styles.logo}>
                        <span className={styles.green}>UNIN</span>COR
                        { }
                    </h1>

                    <div className={styles.nav}>
                        <span>Início</span>
                        <div className={styles.searchBox}>
                            <input type="text" placeholder="Estou procurando..." onChange={(e) => setSearchTerm(e.target.value)} />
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

                {/* FILTROS */}
                <div className={styles.filterBar}>
                    <select onChange={(e) => setSelectedAuthor(e.target.value)}>
                        <option value="">Todos os Autores</option>
                        {uniqueAuthors.map((author) => (
                            <option key={author} value={author}>
                                {author}
                            </option>
                        ))}
                    </select>

                    {/*FILTRO POR TITULOS */}
                    <select onChange={(e) => setSelectedSort(e.target.value)}>
                        <option value="Mais Recentes">Mais Recentes</option>
                        <option value="Título (A-Z)">Título (A-Z)</option>
                        <option value="Titulo (Z-A)">Título (Z-A)</option>
                    </select>

                    {/*FILTRO POR ANOS */}
                    <select onChange={(e) => setSelectedYear(e.target.value)}>
                        <option value="">Período (Todos)</option>
                        {uniqueYears.map((y) => (
                            <option key={y} value={String(y)}>
                                {`${y} (${yearCount[y]})`}
                            </option>
                        ))}
                    </select>
                </div>
            </header >

            {/* ===== ALPHABET FILTER ===== */}
            < div className={styles.alphabetContainer} >
                <div className={styles.alphabet}>
                    <button
                        onClick={() => setActiveLetter("ALL")}
                        className={`${styles.letter} ${activeLetter === "ALL" ? styles.active : ""
                            }`}
                    >
                        ALL
                    </button>

                    {alphabet.map((letter) => (
                        <button
                            key={letter}
                            onClick={() => setActiveLetter(letter)}
                            className={`${styles.letter} ${activeLetter === letter ? styles.active : ""
                                }`}
                        >
                            {letter}
                        </button>
                    ))}
                </div>
            </div >

            {/* GRID DE CARTILHAS */}
            < main className={styles.gridContainer} >
                <div className={styles.grid}>

                    {filteredCartilhas.length > 0 ? (
                        filteredCartilhas.map((c, index) => (
                            <div
                                key={c.id}
                                className={styles.card}
                                style={{ ["--i" as any]: index }}

                                onClick={(e) => {
                                    if (c.pdf?.startsWith("/uploads")) {
                                        window.open(`http://localhost:3000${c.pdf}`, "_blank");
                                    } else {
                                        alert("PDF não encontrado!");
                                    }
                                }}
                            >
                                <div className={styles.imageContainer}>
                                    <img
                                        src={
                                            c.imageCapa?.startsWith("/uploads")
                                                ? `http://localhost:3000${c.imageCapa}`
                                                : c.imageCapa ||
                                                "https://placehold.co/400x300/e0e8f6/0e414f?text=SEM+CAPA"
                                        }
                                        alt={c.title}
                                        className={styles.cardImage}
                                        onError={(e) => {
                                            e.currentTarget.src =
                                                "https://placehold.co/400x300/e0e8f6/0e414f?text=SEM+CAPA";
                                        }}

                                    />
                                    <div className={styles.shine}></div>
                                    <div className={styles.overlay} >
                                        <span>Abrir PDF</span>
                                    </div>
                                </div>

                                <div className={styles.cardContent}>
                                    <h3 className={styles.cardTitle}>{c.title}</h3>
                                    <p className={styles.cardAuthor}>
                                        Autor: <span>{c.author}</span>
                                    </p>
                                    <p className={styles.cardDate}>
                                        Publicado em:{" "}
                                        {new Date(c.create_at).toLocaleDateString("pt-BR")}
                                    </p>

                                </div>
                            </div>
                        ))
                    ) : (
                        <p className={styles.emptyText}>Nenhuma cartilha encontrada.</p>
                    )}

                </div>
            </main >
        </div >
    );
}
