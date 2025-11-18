"use client";
import React, { ChangeEvent, useState } from "react";
import styles from "./page.module.scss";
import { UploadCloud } from "lucide-react";
import Image from "next/image";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";
import { deleteCookie } from "cookies-next"
import { useRouter } from "next/navigation"

export default function Dashboard() {
    const [image, setImage] = useState<File>();
    const [previewImage, setPreviewImage] = useState("");
    const [pdf, setPdf] = useState<File>();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const router = useRouter();

    async function handleRegister(formData: FormData) {
        const title = formData.get("title");
        const author = formData.get("author");

        if (!title || !author || !pdf) {
            console.log("Campos obrigatórios faltando!");
            return;
        }

        const data = new FormData();
        data.append("title", title);
        data.append("author", author);
        data.append("pdfFile", pdf);   // 📎 PDF
        if (image) data.append("imageFile", image); // 🖼️ Imagem (opcional)

        const token = getCookieClient();
        setIsSubmitting(true);

        try {
            const response = await api.post("/createCartilha", data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            console.log("Cadastrado com sucesso:", response.data);
        } catch (error: any) {
            console.error("Erro ao cadastrar cartilha:", error.response?.data || error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleImage(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.type !== "image/jpeg" && file.type !== "image/png") {
                console.log("Formato de imagem inválido!");
                return;
            }
            setImage(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    }

    function handleLogout() {
        deleteCookie("session", { path: "/" });
        router.replace("/");
    }

    return (
        <div className={styles.dashboardPage}>
            {/* Header */}
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>
                        <span className={styles.green}>UNIN</span>COR
                    </h1>
                    <button className={styles.logoutBtn} onClick={handleLogout}>Sair (Logout)</button>
                </div>
            </header>

            {/* Conteúdo principal */}
            <main className={styles.main}>
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>Dashboard do Professor</h2>
                        <p>Cadastro de novas cartilhas</p>
                    </div>

                    <form
                        className={styles.form}
                        onSubmit={async (e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            await handleRegister(formData);
                        }}
                    >
                        <div className={styles.formGroup}>
                            <label htmlFor="title">Título da Cartilha</label>
                            <input
                                type="text"
                                name="title"
                                id="title"
                                placeholder="Ex: Manual de TCC Avançado"
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="author">Autor(es)</label>
                            <input
                                type="text"
                                name="author"
                                id="author"
                                placeholder="Ex: Prof. Dr. Brendo Wise"
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="pdfFile">Arquivo PDF</label>
                            <input
                                type="file"
                                id="pdfFile"
                                accept="application/pdf"
                                required
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setPdf(e.target.files[0]);
                                    }
                                }}
                            />
                        </div>

                        <div className={styles.labelImage}>
                            <label>
                                <span>
                                    <UploadCloud size={30} color="#12d238ff" />
                                </span>
                                <input
                                    type="file"
                                    accept="image/png, image/jpeg"
                                    onChange={handleImage}
                                />
                                {previewImage && (
                                    <Image
                                        alt="Imagem da cartilha"
                                        src={previewImage}
                                        fill={true}
                                        quality={100}
                                        priority={true}
                                        className={styles.preview}
                                    />
                                )}
                            </label>
                        </div>

                        <button
                            type="submit"
                            className={styles.submitBtn}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Enviando..." : "Cadastrar Cartilha"}
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}
