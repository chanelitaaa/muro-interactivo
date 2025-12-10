import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import PostList from "../components/PostList";

import PostForm from "../components/PostForm";

import { signOut } from "firebase/auth";

import { auth } from "../firebase";
 
export default function Home() {

  const { user } = useAuth();
 
  return (
<div className="page">
 
      {/* HEADER */}
<header className="header">
<h1 className="logo">Muro Interactivo</h1>
 
        <nav>

          {!user ? (
<>
<Link className="btn-nav" to="/login">Iniciar Sesión</Link>
<Link className="btn-nav" to="/register">Registrarse</Link>
</>

          ) : (
<>
<span className="user-email">{user.email}</span>
<button className="btn-nav" onClick={() => signOut(auth)}>Salir</button>
</>

          )}
</nav>
</header>
 
      {/* CONTENIDO */}
<main className="main">
 
        {!user ? (
<div className="landing">
<h2>Bienvenido/a</h2>
<p className="landing-text">

              Crea una cuenta o inicia sesión para acceder al mural, publicar mensajes y ver publicaciones de otros usuarios.
</p>
<div className="landing-actions">
<Link className="btn-big" to="/login">Iniciar Sesión</Link>
<Link className="btn-big" to="/register">Registrarme</Link>
</div>
</div>

        ) : (
<>
<h2>Publicaciones</h2>
<PostList />
<PostForm user={user} />
</>

        )}
 
      </main>
 
      {/* FOOTER */}
<footer className="footer">
<p>© 2025 Muro Interactivo — Proyecto Programación Web ITLA</p>
</footer>
</div>

  );

}

 