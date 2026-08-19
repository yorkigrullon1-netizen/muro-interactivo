import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import PostForm from "../components/PostForm";
import PostList from "../components/PostList";

function Home() {

  const navigate = useNavigate();

  const { user, profile } = useAuth();

  const nombre =
    profile?.nombre || "Usuario";

  return (
    <div className="home">

      {/* HERO */}

      <section className="hero">

        <div>

          <p className="eyebrow">
            COMUNIDAD DIGITAL
          </p>

          <h1>
            Comparte.
            <br />
            Conecta.
            <span>Participa.</span>
          </h1>

          <p className="hero-description">
            Un espacio moderno para compartir
            ideas, mensajes y momentos con toda
            la comunidad.
          </p>

          <div className="hero-buttons">

            {user ? (

              <button
                className="btn btn-primary"
                onClick={() =>
                  document
                    .getElementById("muro")
                    ?.scrollIntoView({
                      behavior: "smooth"
                    })
                }
              >
                ✨ Entrar al muro
              </button>

            ) : (

              <>
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    navigate("/registro")
                  }
                >
                  🚀 Crear cuenta
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() =>
                    navigate("/login")
                  }
                >
                  Iniciar sesión
                </button>
              </>

            )}

          </div>

        </div>

        {/* TARJETAS ANIMADAS */}

        <div className="hero-visual">

          <div className="floating-card">

            <div className="floating-avatar">
              Y
            </div>

            <strong>
              Una nueva idea 💡
            </strong>

            <div className="floating-line" />
            <div className="floating-line short" />

          </div>

          <div className="floating-card">

            <div className="floating-avatar">
              M
            </div>

            <strong>
              ¡Excelente publicación! ❤️
            </strong>

            <div className="floating-line" />
            <div className="floating-line short" />

          </div>

        </div>

      </section>


      {/* MURO */}

      <section
        className="content"
        id="muro"
      >

        {user ? (

          <>
            {/* FORMULARIO REAL */}

            <PostForm />

            {/* PUBLICACIONES */}

            <PostList />
          </>

        ) : (

          <div
            className="card"
            style={{
              textAlign: "center",
              marginBottom: "25px"
            }}
          >

            <div
              className="avatar"
              style={{
                margin: "0 auto 15px"
              }}
            >
              💬
            </div>

            <h2>
              Únete a la conversación
            </h2>

            <p className="muted">
              Puedes ver las publicaciones
              de la comunidad.
              <br />
              Crea una cuenta para publicar.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px"
              }}
            >

              <button
                className="btn btn-primary"
                onClick={() =>
                  navigate("/registro")
                }
              >
                🚀 Crear cuenta
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  navigate("/login")
                }
              >
                Iniciar sesión
              </button>

            </div>

          </div>

        )}

      </section>

    </div>
  );
}

export default Home;