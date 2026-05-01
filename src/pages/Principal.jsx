import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebaseConfig';

export default function Principal() {
    const [dadosUsuario, setDadosUsuario] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user) {
                try {
                    const docRef = doc(db, "usuarios", user.uid);
                    const docSnap = await getDoc(docRef);

                    if (docSnap.exists()) {
                        setDadosUsuario(docSnap.data());
                    } else {
                        console.log("Nenhum dado extra encontrado para este usuário.");
                    }
                } catch (error) {
                    console.error("Erro ao buscar dados:", error);
                } finally {
                    setCarregando(false);
                }
            } else {
                navigate('/login');
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    const handleSair = async () => {
        await signOut(auth);
        navigate('/login');
    };

    if (carregando) {
        return <div style={{ padding: '20px' }}>Carregando dados...</div>;
    }

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
            <h1>Página Principal</h1>

            {dadosUsuario ? (
                <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '8px', color: '#333' }}>
                    <p><strong>Nome:</strong> {dadosUsuario.nome}</p>
                    <p><strong>Sobrenome:</strong> {dadosUsuario.sobrenome}</p>
                    <p><strong>Data de Nascimento:</strong> {dadosUsuario.dataNascimento}</p>
                </div>
            ) : (
                <p>Dados não encontrados.</p>
            )}

            <button onClick={handleSair} style={{ marginTop: '20px', padding: '10px' }}>
                Sair
            </button>
        </div>
    );
}