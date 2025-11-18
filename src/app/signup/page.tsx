
import Link from 'next/link';
import styles from './signup.module.scss';
import { api } from '@/service/api';
import { redirect } from 'next/navigation'

export default function Signup() {

    async function handleRegister(formData: FormData) {
        "use server"

        const name = formData.get("name");
        const email = formData.get("email");
        const password = formData.get("password");

        if (name === "" || email === "" || password) {
            console.log("Preencha todos os campos!")
        }

        try {

            await api.post("/createUser", {
                name,
                email,
                password
            });

        } catch (err) {
            console.log("error:");
            console.log(err);
            return;
        }

        redirect('/')
    }

    return (
        <div className={styles.pageContainer}>
            <section className={styles.card}>
                <div className={styles.header}>
                    <h1>
                        <span className={styles.green}>UNIN</span>COR
                    </h1>
                    <p>Repositório de Cartilhas</p>
                </div>

                <div className={styles.formContainer}>
                    <h2>Criar Conta</h2>

                    <form action={handleRegister}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name">Nome</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Seu nome"
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="seu.email@unincor.br"
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="password">Senha</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="********"
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="re-password">Confirmar senha</label>
                            <input
                                type="password"
                                id="re-password"
                                name="re-password"
                                placeholder="********"
                                required
                            />
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            Cadastrar
                        </button>

                        <div className={styles.footer}>
                            <p>
                                Já possui uma conta?{" "}
                                <Link href="/" className={styles.loginLink}>
                                    Faça login.
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
}
