"use client";

import { useState } from "react";
import styles from "../../page.module.scss";
import { useRouter } from "next/navigation";
import { api } from "@/service/api";
import { getCookieClient } from "@/lib/cookieClient";

export default function CriarUsuario() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("PARTICIPANTE");
    const [cpf, setCpf] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [phone, setPhone] = useState("");
    const [course, setCourse] = useState("");

    async function handleCreate(e: React.FormEvent) {
        e.preventDefault();

        const token = getCookieClient();

        try {
            await api.post(
                "/createUser",
                {
                    name,
                    email,
                    password,
                    role,
                    cpf,
                    birthDate,
                    phone,
                    course,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Usuário cadastrado com sucesso!");
            router.push("/dashboard/usuarios");
        } catch (err) {
            console.log(err);
            alert("Erro ao cadastrar usuário.");
        }
    }

    return (
        <div className={styles.dashboardPage}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1><span className={styles.green}>UNIN</span>COR</h1>

                    <button
                        className={styles.logoutBtn}
                        onClick={() => router.push("/dashboard/usuarios")}
                    >
                        Voltar
                    </button>
                </div>
            </header>

            <main className={styles.main}>
                <section className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2>Cadastrar Usuário</h2>
                    </div>

                    <form className={styles.form} onSubmit={handleCreate}>

                        <div className={styles.formGroup}>
                            <label>Nome completo</label>
                            <input type="text" required onChange={e => setName(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Email</label>
                            <input type="email" required onChange={e => setEmail(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Senha</label>
                            <input type="password" required onChange={e => setPassword(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>CPF</label>
                            <input type="text" required onChange={e => setCpf(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Data de Nascimento</label>
                            <input type="date" onChange={e => setBirthDate(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Telefone</label>
                            <input type="text" onChange={e => setPhone(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Curso (apenas alunos)</label>
                            <input type="text" onChange={e => setCourse(e.target.value)} />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Tipo de Usuário</label>
                            <select onChange={(e) => setRole(e.target.value)}>
                                <option value="PARTICIPANTE">Participante</option>
                                <option value="ADMIN">Administrador</option>
                            </select>
                        </div>

                        <button className={styles.submitBtn}>
                            Cadastrar Usuário
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}
