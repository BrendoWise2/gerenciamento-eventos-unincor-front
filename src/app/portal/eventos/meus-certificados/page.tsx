"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.scss";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";
import { useRouter } from "next/navigation";

interface Certificate {
    id: string;
    code: string;
    issued_at: string;
    event: {
        id: string;
        title: string;
        workload: number;
    };
}

export default function CertificadosPage() {
    const router = useRouter();
    const [certificates, setCertificates] = useState<Certificate[]>([]);
    const [loading, setLoading] = useState(true);

    async function loadCertificates() {
        try {
            const token = getCookieClient();

            const response = await api.get("/me/certificates", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setCertificates(response.data);
        } catch (error) {
            console.log(error);
            alert("Erro ao carregar certificados");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadCertificates();
    }, []);

    async function handlePDF(certificateId: string) {
        try {
            const token = getCookieClient();

            const response = await api.post(
                "/certificate/pdf",
                { certificateId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            // Abre o PDF gerado diretamente no navegador
            window.open("/" + response.data.file, "_blank");

        } catch (error) {
            console.log(error);
            alert("Erro ao gerar PDF");
        }
    }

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
                        <h2>Meus Certificados</h2>
                    </div>

                    {loading ? (
                        <p>Carregando...</p>
                    ) : certificates.length === 0 ? (
                        <p>Você ainda não possui certificados.</p>
                    ) : (
                        <ul className={styles.list}>
                            {certificates.map((cert) => (
                                <li key={cert.id}>
                                    <div>
                                        <strong>{cert.event.title}</strong>
                                        <p>Carga Horária: {cert.event.workload}h</p>
                                        <span>Código: {cert.code}</span>
                                    </div>

                                    <button
                                        className={styles.pdfBtn}
                                        onClick={() => handlePDF(cert.id)}
                                    >
                                        Baixar PDF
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
