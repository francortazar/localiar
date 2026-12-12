"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function recuperarContraseña() {
    if (!email) {
      alert("Ingresá tu email para recuperar la contraseña.");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/actualizar-contrasena`,
      }
    );

    if (error) {
      alert(error.message);
      return;
    }

    alert(
      "Te enviamos un correo para recuperar tu contraseña."
    );
  }

  async function ingresar() {
    const { error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Login correcto");
router.push("/");
  }

 async function ingresarConGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/registro?google=1`,
    },
  });

  if (error) {
    alert(error.message);
  }
}

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#050505",
        color: "white",
        padding: "20px",
      }}
    >
      <h1
        style={{
          color: "#FF7A00",
          marginBottom: "25px",
        }}
      >
        Iniciar sesión
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "500px",
        }}
      >
        <input
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={inputStyle}
        />

                <button
          onClick={recuperarContraseña}
          style={{
            background: "transparent",
            border: "none",
            color: "#FF7A00",
            cursor: "pointer",
            textAlign: "right",
            padding: "0",
            fontSize: "14px",
          }}
        >
          ¿Olvidaste tu contraseña?
        </button>

        <button
          onClick={ingresar}
          style={{
            background: "#FF7A00",
            color: "white",
            border: "none",
            borderRadius: "12px",
            padding: "14px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Ingresar
        </button>

                
<button
  onClick={ingresarConGoogle}
  style={{
    background: "#FFFFFF",
    color: "#3C4043",
    border: "1px solid #DADCE0",
    borderRadius: "10px",
    padding: "13px 16px",
    fontWeight: "500",
    fontSize: "15px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    transition: "background 0.2s ease",
  }}
>
  <svg
    width="20"
    height="20"
    viewBox="0 0 48 48"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15z"/>
    <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44z"/>
    <path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7v-5.2H5.8a20 20 0 0 0 0 17.4z"/>
    <path fill="#EA4335" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15.3l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4z"/>
  </svg>
  Continuar con Google
</button>


        <Link
  href="/registro"
  style={{
    textAlign: "center",
    color: "#FF7A00",
    textDecoration: "none",
    marginTop: "10px",
    fontWeight: "bold",
  }}
>
  ¿No tenés cuenta? Registrate
</Link>
      </div>
    </main>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "10px",
  border: "none",
};