import { useState } from "react";

import { db } from "../firebase";

import { addDoc, collection, Timestamp } from "firebase/firestore";
 
export default function PostForm({ user }) {

  const [text, setText] = useState("");
 
  const submit = async (e) => {

    e.preventDefault();

    if (!text.trim()) return;
 
    await addDoc(collection(db, "posts"), {

      text,

      author: user.email,

      createdAt: Timestamp.now(),

    });
 
    setText("");

  };
 
  return (
<form onSubmit={submit} className="post-form">
<textarea

        placeholder="Escribe algo..."

        value={text}

        onChange={(e) => setText(e.target.value)}

      />
<button className="btn">Publicar</button>
</form>

  );

}

 