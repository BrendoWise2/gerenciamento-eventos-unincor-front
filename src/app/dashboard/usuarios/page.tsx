"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import styles from "./page.module.scss";

export default function UsuariosPage() {
    const router = useRouter();

    return (
        <div className={styles.usuariosContainer}>

            <div className={styles.cardCenter}>
                <h2 className={styles.title}>Gerenciamento de Usuários</h2>

                <div className={styles.btnWrapper}>
                    <button
                        className={styles.btnAddUser}
                        onClick={() => router.push("/dashboard/usuarios/criar")}
                    >
                        <Plus size={20} />
                        Cadastrar Novo Usuário
                    </button>


                </div>

                <button
                    className={styles.btnBack}
                    onClick={() => router.push("/dashboard")}
                >
                    <Plus size={20} />
                    Voltar
                </button>
            </div>

        </div>
    );
}
