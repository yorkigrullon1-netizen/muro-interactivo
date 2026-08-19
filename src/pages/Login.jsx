import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebase";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    usuario: "",
    clave: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleLogin(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const usuario = form.usuario
        .trim()
        .toLowerCase();

      const email =
        `${usuario}@murointeractivo.local`;

      await signInWithEmailAndPassword(
        auth,
        email,
        form.clave
      );

      navigate("/");

    } catch (error) {
      console.error(error);

      if (
        error.code ===
        "auth/invalid-credential"
      ) {
        setError(
          "Usuario o clave incorrectos."
        );
      } else {
        setError(
          "No se pudo iniciar sesión."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">

      <Link to="/" className="brand auth-brand">
        <span className="brand-icon">M</span>
        Muro<span>Interactivo</span>
      </Link>

      <div className="auth-card card">

        <p className="eyebrow">
          BIENVENIDO
        </p>

        <h1>
          Iniciar sesión
        </h1>

        <p className="muted">
          Accede para publicar en el muro.
        </p>

        <form onSubmit={handleLogin}>

          <label>
            Usuario

            <input
              type="text"
              name="usuario"
              placeholder="Tu usuario"
              value={form.usuario}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Clave

            <input
              type="password"
              name="clave"
              placeholder="Tu clave"
              value={form.clave}
              onChange={handleChange}
              required
            />
          </label>

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary full"
            disabled={loading}
          >
            {loading
              ? "Iniciando sesión..."
              : "Iniciar sesión"}
          </button>

        </form>

        <p className="auth-footer">
          ¿No tienes cuenta?{" "}
          <Link to="/registro">
            Crear cuenta
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;