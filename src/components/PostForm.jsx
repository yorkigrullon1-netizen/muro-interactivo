import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createPost } from "../services/postService";

function PostForm() {
  const { user, profile } = useAuth();

  const [contenido, setContenido] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!contenido.trim()) {
      setError("Escribe algo antes de publicar.");
      return;
    }

    try {
      setLoading(true);

      await createPost({
        contenido: contenido.trim(),
        userId: user.uid,
        nombreUsuario: `${profile?.nombre || ""} ${
          profile?.apellido || ""
        }`.trim() || profile?.usuario || "Usuario"
      });

      setContenido("");

    } catch (error) {
      console.error(error);
      setError("No se pudo publicar el mensaje.");
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return null;
  }

  const nombre =
    profile?.nombre ||
    profile?.usuario ||
    "Usuario";

  return (
    <div className="card post-form">

      <div className="post-form-header">

        <div className="avatar">
          {nombre.charAt(0).toUpperCase()}
        </div>

        <div>
          <strong>
            Hola, {nombre} 👋
          </strong>

          <p className="muted">
            Comparte algo con la comunidad
          </p>
        </div>

      </div>

      <form onSubmit={handleSubmit}>

        <textarea
          value={contenido}
          onChange={(e) => setContenido(e.target.value)}
          placeholder="¿Qué estás pensando?"
          maxLength={500}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "12px"
          }}
        >

          <span
            style={{
              fontSize: "12px",
              color: "#6b7280"
            }}
          >
            {contenido.length}/500
          </span>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading
              ? "Publicando..."
              : "🚀 Publicar"}
          </button>

        </div>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

      </form>

    </div>
  );
}

export default PostForm;