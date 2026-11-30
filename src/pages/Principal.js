import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

import { db } from "../firebase";
import { useAuth } from "../contexts/AuthContext";

export default function Principal() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  const [dados, setDados] = useState(null);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    async function buscarDados() {
      if (!usuario) return;

      try {
        const documento = await getDoc(
          doc(db, "usuarios", usuario.uid)
        );

        if (documento.exists()) {
          setDados(documento.data());
        } else {
          setMensagem("Não encontramos os dados deste usuário.");
        }
      } catch (erro) {
        console.error(erro);
        setMensagem("Não foi possível carregar seus dados.");
      }
    }

    buscarDados();
  }, [usuario]);

  async function sairDaConta() {
    try {
      await sair();
      navigate("/login");
    } catch (erro) {
      console.error(erro);
      setMensagem("Não foi possível sair da conta.");
    }
  }

  function formatarData(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
  }

  return (
    <main className="container">
      <section className="welcome">
        <h1>OLÁ!</h1>
        <h2>Bem-vindo!</h2>
        <p>É muito bom ter você aqui.</p>
      </section>

      <div className="divisoria"></div>

      <section className="login">
        <h3>SUA CONTA</h3>
        <p className="subtitulo">Seus dados cadastrados</p>

        {dados ? (
          <div className="dados-usuario">
            <p><strong>Nome:</strong> {dados.nome}</p>
            <p><strong>Sobrenome:</strong> {dados.sobrenome}</p>
            <p>
              <strong>Data de nascimento:</strong>{" "}
              {formatarData(dados.dataNascimento)}
            </p>
            <p><strong>E-mail:</strong> {dados.email}</p>
          </div>
        ) : (
          <p className="mensagem">
            {mensagem || "Carregando seus dados..."}
          </p>
        )}

        <button type="button" onClick={sairDaConta}>
          Sair da conta
        </button>
      </section>
    </main>
  );
}
