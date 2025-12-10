import { useEffect, useState } from "react";

import { db } from "../firebase";

import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
 
export default function PostList() {

  const [posts, setPosts] = useState([]);
 
  useEffect(() => {

    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));

    const unsub = onSnapshot(q, (snap) => {

      setPosts(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));

    });

    return () => unsub();

  }, []);
 
  return (
<div className="posts">

      {posts.map((p) => (
<div key={p.id} className="post">
<p>{p.text}</p>
<small>— {p.author}</small>
</div>

      ))}
</div>

  );

}

 