"use client";
import { useState, useEffect, ChangeEvent } from "react";
import styles from "../../page.module.scss";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { UploadCloud } from "lucide-react";

interface Category {
    id: string;
    name: string;
}

export default function CriarEvento() {
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");
    const [vacancies, setVacancies] = useState(0);
    const [workload, setWorkload] = useState(0);

    const [categoryId, setCategoryId] = useState("");
    const [categories, setCategories] = useState<Category[]>([]);

    const [banner, setBanner] = useState<File>();
    const [previewBanner, setPreviewBanner] = useState("");

    async function loadCategories() {
        const response = await api.get("/listCategory");
        setCategories(response.data);
    }

    useEffect(() => {
        loadCategories();
    }, []);

    function handleBanner(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];

            if (file.type !== "image/png" && file.type !== "image/jpeg") {
                alert("Formato inválido. Apenas PNG ou JPEG.");
                return;
            }

            setBanner(file);
            setPreviewBanner(URL.createObjectURL(file));
        }
    }

    async function handleCreate(e: React.FormEvent) {
        e.preventDefault();

        const token = getCookieClient();
        const formData = new FormData();

        formData.append("title", title);
        formData.append("description", description);
        formData.append("date", date);
        formData.append("location", location);
        formData.append("vacancies", String(vacancies));
        formData.append("workload", String(workload));
        formData.append("categoryId", categoryId);

        if (banner) {
            formData.append("bannerFile", banner);
        }

        await api.post("/createEvent", formData, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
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
                            <label>Título do Evento</label>
                            <input type="text" required onChange={(e) => setTitle(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Descrição</label>
                            <textarea required onChange={(e) => setDescription(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Data</label>
                            <input type="date" required onChange={(e) => setDate(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Local</label>
                            <input type="text" required onChange={(e) => setLocation(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Vagas</label>
                            <input
                                type="number"
                                min={1}
                                required
                                onChange={(e) => setVacancies(Number(e.target.value))}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Carga Horária (horas)</label>
                            <input
                                type="number"
                                min={1}
                                required
                                onChange={(e) => setWorkload(Number(e.target.value))}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Categoria</label>
                            <select required onChange={(e) => setCategoryId(e.target.value)}>
                                <option value="">Selecione...</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Banner Upload */}
                        <div className={styles.labelImage}>
                            <label>
                                <span><UploadCloud size={30} color="#12d238ff" /></span>
                                <input
                                    type="file"
                                    accept="image/png, image/jpeg"
                                    onChange={handleBanner}
                                />

                                {previewBanner && (
                                    <Image
                                        src={previewBanner}
                                        alt="Banner"
                                        fill
                                        quality={100}
                                        className={styles.preview}
                                    />
                                )}
                            </label>
                        </div>

                        <button className={styles.submitBtn}>
                            Criar Evento
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}
