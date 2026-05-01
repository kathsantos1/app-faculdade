import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setErro('');

        try {
            await signInWithEmailAndPassword(auth, email, senha);

            navigate('/principal');

        } catch (error) {
            console.error("Erro no login:", error);
            setErro("Usuário não cadastrado ou credenciais incorretas.");
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
            <h1>Login</h1>

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input
                    type="email" placeholder="E-mail" required
                    value={email} onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password" placeholder="Senha" required
                    value={senha} onChange={(e) => setSenha(e.target.value)}
                />

                {erro && <p style={{ color: 'red', margin: '0' }}>{erro}</p>}

                <button type="submit" style={{ marginTop: '10px', padding: '10px' }}>
                    Acessar Página Principal
                </button>
            </form>

            <div style={{ marginTop: '20px' }}>
                <Link to="/cadastro">Não tem conta? Cadastre-se</Link>
            </div>
        </div>
    );
}