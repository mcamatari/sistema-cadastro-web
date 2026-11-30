import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(event) {
    event.preventDefault();
    setMensagem("");
    setCarregando(true);

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigate("/principal");
    } catch (erro) {
      console.error(erro);

      if (
        erro.code === "auth/invalid-credential" ||
        erro.code === "auth/user-not-found" ||
        erro.code === "auth/wrong-password"
      ) {
        setMensagem("Usuário não cadastrado ou e-mail e senha incorretos.");
      } else {
        setMensagem("Não foi possível realizar o login. Tente novamente.");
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
        <p>Entre na sua conta e continue sua jornada conosco.</p>
      </section>

      <div className="divisoria"></div>

      <section className="login">
        <h3>LOGIN</h3>
        <p className="subtitulo">
          Entre com seus dados para continuar.
        </p>

        <form onSubmit={entrar}>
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
            placeholder="Sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          {mensagem && <p className="mensagem">{mensagem}</p>}

          <button type="submit" disabled={carregando}>
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="subtitulo">
          Ainda não possui uma conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </section>
    </main>
  );
}
