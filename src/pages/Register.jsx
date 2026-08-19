import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

import { auth, db } from "../firebase";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    usuario: "",
    clave: "",
    nombre: "",
    apellido: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleRegister(e) {
    e.preventDefault();

    setError("");

    if (form.clave.length < 6) {
      setError(
        "La clave debe tener mínimo 6 caracteres."
      );
      return;
    }

    setLoading(true);

    try {
      const usuario = form.usuario
        .trim()
        .toLowerCase();

      /*
       * Firebase Authentication necesita un correo.
       * El usuario solamente trabaja con su nombre de usuario.
       */
      const email = `${usuario}@murointeractivo.local`;

      const credential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          form.clave
        );

      const firebaseUser = credential.user;

      /*
       * Guardamos los datos personales en Firestore.
       *
       * NO guardamos la contraseña aquí.
       */
      await setDoc(
        doc(db, "usuarios", firebaseUser.uid),
        {
          uid: firebaseUser.uid,
          usuario: usuario,
          nombre: form.nombre.trim(),
          apellido: form.apellido.trim(),
          email: email
        }
      );

      navigate("/");

    } catch (error) {
      console.error(error);

      if (
        error.code ===
        "auth/email-already-in-use"
      ) {
        setError(
          "Ese usuario ya está registrado."
        );
      } else if (
        error.code ===
        "auth/invalid-email"
      ) {
        setError(
          "El usuario no tiene un formato válido."
        );
      } else if (
        error.code ===
        "auth/weak-password"
      ) {
        setError(
          "La clave debe tener mínimo 6 caracteres."
        );
      } else if (
        error.code ===
        "auth/operation-not-allowed"
      ) {
        setError(
          "Debes activar Email/Password en Firebase Authentication."
        );
      } else {
        setError(
          "No se pudo crear la cuenta: " +
          error.message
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
          NUEVA CUENTA
        </p>

        <h1>
          Crear cuenta
        </h1>

        <p className="muted">
          Regístrate para participar en el muro.
        </p>

        <form onSubmit={handleRegister}>

          <div className="two-columns">

            <label>
              Nombre

              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Apellido

              <input
                type="text"
                name="apellido"
                placeholder="Tu apellido"
                value={form.apellido}
                onChange={handleChange}
                required
              />
            </label>

          </div>

          <label>
            Usuario

            <input
              type="text"
              name="usuario"
              placeholder="Ej: yorki123"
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
              placeholder="Mínimo 6 caracteres"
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
              ? "Creando cuenta..."
              : "Crear cuenta"}
          </button>

        </form>

        <p className="auth-footer">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login">
            Iniciar sesión
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;