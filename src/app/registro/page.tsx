
"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "../lib/supabase";

function RegistroContenido() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const vieneDeGoogle = searchParams.get("google") === "1";

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [telefono, setTelefono] = useState("");
  const [provincia, setProvincia] = useState("");
  const [provincias, setProvincias] = useState<any[]>([]);
  const [cargando, setCargando] = useState(vieneDeGoogle);

  useEffect(() => {
    async function cargarProvincias() {
      const { data, error } = await supabase
        .from("provinces")
        .select("*")
        .eq("activo", true)
        .order("nombre");

      if (error) {
        console.log(error);
        return;
      }

      setProvincias(data || []);
    }

    cargarProvincias();
  }, []);

  useEffect(() => {
    if (!vieneDeGoogle) return;

    async function verificarUsuarioGoogle() {
      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      if (userError || !user) {
        alert("No pudimos verificar tu cuenta de Google. Intentá ingresar nuevamente.");
        router.replace("/login");
        return;
      }

      setEmail(user.email || "");

      const nombreGoogle =
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.user_metadata?.nombre ||
        "";

      setNombre(nombreGoogle);

      const { data: perfil, error: perfilError } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", user.id)
        .maybeSingle();

      if (perfilError) {
        console.error("Error al verificar el perfil:", perfilError);
        alert("No pudimos verificar tu perfil. Intentá nuevamente.");
        router.replace("/login");
        return;
      }

      if (perfil) {
        router.replace("/");
        return;
      }

      setCargando(false);
    }

    verificarUsuarioGoogle();
  }, [vieneDeGoogle, router]);

  async function registrar() {
    if (!nombre || !telefono || !provincia || !email) {
      alert("Completá todos los campos");
      return;
    }

    if (vieneDeGoogle) {
      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      if (userError || !user) {
        alert("Tu sesión de Google no está disponible. Ingresá nuevamente.");
        router.replace("/login");
        return;
      }

      const { error: profileError } = await supabase
        .from("profiles")
        .insert([
          {
            id: user.id,
            nombre,
            email: user.email,
            telefono,
            provincia,
          },
        ]);

      if (profileError) {
        alert(profileError.message);
        return;
      }

      alert("¡Tu perfil fue creado correctamente!");
      router.replace("/");
      return;
    }

    if (!password) {
      alert("Ingresá una contraseña");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombre,
          telefono,
          provincia,
        },
      },
    });

    if (error) {
      alert(error.message);
      return;
    }

    const user = data.user;

    if (!user) {
      alert("No se pudo crear el usuario");
      return;
    }

    const { error: profileError } = await supabase
      .from("profiles")
      .insert([
        {
          id: user.id,
          nombre,
          email,
          telefono,
          provincia,
        },
      ]);

    if (profileError) {
      alert(profileError.message);
      return;
    }

    alert("Usuario creado correctamente");
    router.push("/");
  }

  if (cargando) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#050505",
          color: "white",
          padding: "20px",
        }}
      >
        Verificando tu cuenta de Google...
      </main>
    );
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
        {vieneDeGoogle ? "Completá tu perfil" : "Crear cuenta"}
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
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={inputStyle}
        />

        <input
          type="tel"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) =>
            setTelefono(e.target.value.replace(/\D/g, ""))
          }
          style={inputStyle}
        />

        <select
          value={provincia}
          onChange={(e) => setProvincia(e.target.value)}
          style={{
            ...inputStyle,
            color: "black",
            background: "white",
          }}
        >
          <option value="">Seleccionar provincia</option>

          {provincias.map((prov) => (
            <option key={prov.id} value={prov.nombre}>
              {prov.nombre}
            </option>
          ))}
        </select>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={vieneDeGoogle}
          style={inputStyle}
        />

        {!vieneDeGoogle && (
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
        )}

        <button
          onClick={registrar}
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
          {vieneDeGoogle ? "Guardar y continuar" : "Registrarme"}
        </button>
      </div>
    </main>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "10px",
  border: "none",
};
export default function RegistroPage() {
  return (
    <Suspense
      fallback={
        <main
          style={{
            minHeight: "100vh",
            background: "#050505",
            color: "white",
            padding: "20px",
          }}
        >
          Cargando...
        </main>
      }
    >
      <RegistroContenido />
    </Suspense>
  );
}