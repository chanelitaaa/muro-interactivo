import { useState } from "react";

import { signInWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebase";

import { Link, useNavigate } from "react-router-dom";
 
export default function Login() {

  const [email, setEmail] = useState("");

  const [pass, setPass] = useState("");

  const [error, setError] = useState("");

  const navigate = useNavigate();
 
  const login = async (e) => {

    e.preventDefault();

    try {

      await signInWithEmailAndPassword(auth, email, pass);

      navigate("/");

    } catch (err) {

      setError(err.message);

    }

  };
 
  return (
<div className="form-container">
<h2>Iniciar Sesión</h2>
 
      {error && <p className="error">{error}</p>}
 
      <form onSubmit={login}>
<input type="email" placeholder="Correo" onChange={(e) => setEmail(e.target.value)} />
<input type="password" placeholder="Contraseña" onChange={(e) => setPass(e.target.value)} />
<button className="btn" type="submit">Entrar</button>
</form>
 
      <Link to="/register">Crear Cuenta</Link>
</div>

  );

}

 