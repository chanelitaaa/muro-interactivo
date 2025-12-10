import { useState } from "react";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { auth } from "../firebase";

import { Link, useNavigate } from "react-router-dom";
 
export default function Register() {

  const [email, setEmail] = useState("");

  const [pass, setPass] = useState("");

  const [error, setError] = useState("");

  const navigate = useNavigate();
 
  const register = async (e) => {

    e.preventDefault();

    try {

      await createUserWithEmailAndPassword(auth, email, pass);

      navigate("/");

    } catch (err) {

      setError(err.message);

    }

  };
 
  return (
<div className="form-container">
<h2>Crear Cuenta</h2>
 
      {error && <p className="error">{error}</p>}
 
      <form onSubmit={register}>
<input type="email" placeholder="Correo" onChange={(e) => setEmail(e.target.value)} />
<input type="password" placeholder="Contraseña" onChange={(e) => setPass(e.target.value)} />
<button className="btn" type="submit">Registrarme</button>
</form>
 
      <Link to="/login">Ya tengo cuenta</Link>
</div>

  );

}

 