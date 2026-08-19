import {
  addDoc,
  collection,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../firebase";

export async function createPost({
  contenido,
  userId,
  nombreUsuario
}) {
  const postRef = await addDoc(
    collection(db, "posts"),
    {
      contenido,
      userId,
      nombreUsuario,
      fecha: serverTimestamp()
    }
  );

  return postRef.id;
}