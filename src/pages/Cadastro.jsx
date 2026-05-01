import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebaseConfig';

export default function Cadastro() {
    const [nome, setNome] = useState('');
    const [sobrenome, setSobrenome] = useState('');
    const [dataNascimento, setDataNascimento] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const navigate = useNavigate();

    const handleCadastro = async (e) => {
        e.preventDefault();

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
            const user = userCredential.user;

            await setDoc(doc(db, "usuarios", user.uid), {
                uid: user.uid,
                nome: nome,
                sobrenome: sobrenome,
                dataNascimento: dataNascimento
            });

            alert("Usuário cadastrado com sucesso!");
            navigate('/login');

        } catch (error) {
            console.error("Erro ao cadastrar:", error);
            alert("Erro ao cadastrar: " + error.message);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
            <h1>Cadastro</h1>

            <form onSubmit={handleCadastro} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" placeholder="Nome" required value={nome} onChange={(e) => setNome(e.target.value)} />
                <input type="text" placeholder="Sobrenome" required value={sobrenome} onChange={(e) => setSobrenome(e.target.value)} />
                <input type="date" required value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} />
                <input type="email" placeholder="E-mail" required value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Senha (Mín. 6 caracteres)" required value={senha} onChange={(e) => setSenha(e.target.value)} />

                <button type="submit" style={{ marginTop: '10px', padding: '10px' }}>
                    Cadastrar Usuário
                </button>
            </form>

            <div style={{ marginTop: '20px' }}>
                <Link to="/login">Já tem conta? Faça Login</Link>
            </div>
        </div>
    );
}