import Link from 'next/link';
import { api } from '@/service/api';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default function Login() {

    async function handleLogin(formData: FormData) {
        "use server";

        const cpf = formData.get("cpf");
        const password = formData.get("password");

        // Validação simples
        if (!cpf || !password) {
            return;
        }

        try {
            const response = await api.post("/session", {
                cpf,
                password
            });

            if (!response.data.token) {
                return;
            }

            const token = response.data.token;

            // maxAge precisa ser em SEGUNDOS (30 dias)
            const maxAge = 60 * 60 * 24 * 30;

            (await cookies()).set("session", token, {
                maxAge,
                path: "/",
                httpOnly: false,
                secure: process.env.NODE_ENV === "production",
            });

        } catch (err) {
            console.log("Erro ao fazer login:", err);
            return;
        }

        redirect('/dashboard');
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-light-background p-4">

            <section className="w-full max-w-xl bg-white rounded-xl shadow-2xl overflow-hidden transform transition duration-500 hover:shadow-3xl">

                {/* Cabeçalho */}
                <div className="p-6 text-center" style={{ backgroundColor: 'var(--navy-text-bg)' }}>
                    <h1 className="text-3xl font-extrabold text-white">
                        <span style={{ color: 'var(--green-accent)' }}>UNIN</span>COR
                    </h1>
                    <p className="text-gray-300 mt-1">Sistema de Eventos</p>
                </div>

                {/* Formulário */}
                <div className="p-8">
                    <h2 className="text-2xl font-semibold mb-6 text-center text-navy">
                        Acesso do Usuário
                    </h2>

                    <form action={handleLogin}>

                        {/* CPF */}
                        <div className="mb-4">
                            <label htmlFor="cpf" className="block text-sm font-medium text-navy mb-1">
                                CPF
                            </label>

                            <input
                                type="text"
                                id="cpf"
                                name="cpf"
                                placeholder="000.000.000-00"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-accent focus:border-green-accent transition duration-150 text-navy"
                                required
                            />
                        </div>

                        {/* Senha */}
                        <div className="mb-6">
                            <label htmlFor="password" className="block text-sm font-medium text-navy mb-1">
                                Senha
                            </label>

                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="********"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-accent focus:border-green-accent transition duration-150 text-navy"
                                required
                            />
                        </div>

                        {/* Botão */}
                        <button
                            type="submit"
                            className="w-full text-white font-bold py-3 px-4 rounded-lg transition duration-200 shadow-lg bg-green-accent hover:opacity-90"
                        >
                            Entrar
                        </button>

                        {/* Links extras */}
                        <div className="mt-6 text-center text-sm">
                            <Link
                                href="/forgot"
                                className="mb-2 text-navy hover:underline"
                                style={{ color: 'var(--dark-green-detail)' }}
                            >
                                Esqueceu sua senha?
                            </Link>

                            <p>
                                <span className="text-navy">Não tem uma conta? </span>
                                <Link
                                    href="/signup"
                                    className="font-bold hover:underline"
                                    style={{ color: 'var(--green-accent)' }}
                                >
                                    Criar conta
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
}
