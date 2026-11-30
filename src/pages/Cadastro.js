import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

import { auth, db } from "../firebase";

export default function Cadastro() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function cadastrar(event) {
    event.preventDefault();
    setMensagem("");
    setCarregando(true);

    try {
      const resultado = await createUserWithEmailAndPassword(
        auth, email, senha
      );

      const usuario = resultado.user;

      await setDoc(doc(db, "usuarios", usuario.uid), {
        uid: usuario.uid,
        nome,
        sobrenome,
        dataNascimento,
        email,
        criadoEm: serverTimestamp()
      });

      navigate("/principal");
    } catch (erro) {
      console.error(erro);

      if (erro.code === "auth/email-already-in-use") {
        setMensagem("Este e-mail já está cadastrado.");
      } else if (erro.code === "auth/invalid-email") {
        setMensagem("Digite um e-mail válido.");
      } else if (erro.code === "auth/weak-password") {
        setMensagem("A senha deve ter pelo menos 6 caracteres.");
      } else {
        setMensagem("Não foi possível realizar o cadastro. Tente novamente.");
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="container">
      <section className="welcome">
        <h1>SEJA</h1>
        <h2>Bem-vindo!</h2>
        <p>Crie sua conta e comece sua jornada conosco.</p>
      </section>

      <div className="divisoria"></div>

      <section className="login">
        <h3>CRIAR CONTA</h3>
        <p className="subtitulo">
          Preencha seus dados para se cadastrar.
        </p>

        <form onSubmit={cadastrar}>
          <label>Nome</label>
          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />

          <label>Sobrenome</label>
          <input
            type="text"
            placeholder="Seu sobrenome"
            value={sobrenome}
            onChange={(e) => setSobrenome(e.target.value)}
            required
          />

          <label htmlFor="dataNascimento">Data de nascimento</label>
          <input
            id="dataNascimento"
            type="date"
            value={dataNascimento}
            onChange={(e) => setDataNascimento(e.target.value)}
            required
          />

          <label>E-mail</label>
          <input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            minLength={6}
            required
          />

          {mensagem && <p className="mensagem">{mensagem}</p>}

          <button type="submit" disabled={carregando}>
            {carregando ? "Cadastrando..." : "Criar conta"}
          </button>
        </form>

        <p className="subtitulo">
          Já possui uma conta? <Link to="/login">Entrar</Link>
        </p>
      </section>
    </main>
  );
}
