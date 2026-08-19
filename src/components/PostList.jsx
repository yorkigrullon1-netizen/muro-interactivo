import { useEffect, useState } from "react";

import {
  collection,
  onSnapshot,
  orderBy,
  query
} from "firebase/firestore";

import { db } from "../firebase";

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const postsQuery = query(
      collection(db, "posts"),
      orderBy("fecha", "desc")
    );

    const unsubscribe = onSnapshot(
      postsQuery,
      (snapshot) => {

        const postsData = snapshot.docs.map(
          (doc) => ({
            id: doc.id,
            ...doc.data()
          })
        );

        setPosts(postsData);
        setLoading(false);
      },
      (error) => {
        console.error(
          "Error cargando publicaciones:",
          error
        );

        setLoading(false);
      }
    );

    return () => unsubscribe();

  }, []);

  if (loading) {
    return (
      <div className="card">
        <p>
          Cargando publicaciones...
        </p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div
        className="card"
        style={{
          textAlign: "center",
          padding: "45px"
        }}
      >
        <div
          style={{
            fontSize: "45px",
            marginBottom: "15px"
          }}
        >
          💬
        </div>

        <h2>
          Todavía no hay publicaciones
        </h2>

        <p className="muted">
          Sé la primera persona en compartir algo.
        </p>
      </div>
    );
  }

  return (
    <div className="post-list">

      {posts.map((post) => {

        const inicial =
          post.nombreUsuario
            ?.charAt(0)
            ?.toUpperCase() || "U";

        return (
          <article
            className="post"
            key={post.id}
          >

            <div className="post-header">

              <div className="avatar">
                {inicial}
              </div>

              <div>

                <div className="post-author">
                  {post.nombreUsuario ||
                    "Usuario"}
                </div>

                <div className="post-date">
                  Publicación de la comunidad
                </div>

              </div>

            </div>

            <div className="post-content">
              {post.contenido}
            </div>

          </article>
        );

      })}

    </div>
  );
}

export default PostList;