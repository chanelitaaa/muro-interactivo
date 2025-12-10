import { createContext, useContext, useEffect, useState } from "react";

import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../firebase";
 
const AuthContext = createContext();
 
export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);
 
  useEffect(() => {

    const unsub = onAuthStateChanged(auth, (u) => {

      setUser(u);

      setLoading(false);

    });

    return () => unsub();

  }, []);
 
  if (loading) return <p>Cargando...</p>;
 
  return (
<AuthContext.Provider value={{ user }}>

      {children}
</AuthContext.Provider>

  );

}
 
export const useAuth = () => useContext(AuthContext);

 