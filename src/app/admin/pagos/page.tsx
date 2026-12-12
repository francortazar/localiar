"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

import PagosFilters from "./components/PagosFilters";
import PagosTable from "./components/PagosTable";



    export default function PagosPage() {
  const [operaciones, setOperaciones] = useState<any[]>([]);

  useEffect(() => {
    async function cargarPagos() {
      const { data, error } = await supabase
        .from("reservations")
        .select(`
          id,
          fecha,
          estado,
          publications (
            titulo,
            precio_dia,
            owner_id,
            profiles (
              nombre,
              email
            )
          )
        `)
        .eq("estado", "confirmada");

      if (error) {
        console.error("Error cargando pagos:", error);
        return;
      }

      setOperaciones(data || []);
    }

    cargarPagos();
  }, []);
  return (
    <div>
      <h1
        style={{
          color: "#FFFFFF",
          marginBottom: "10px",
        }}
      >
        Pagos y Garantías
      </h1>

      <p
        style={{
          color: "#999",
          marginBottom: "30px",
        }}
      >
        Administrá pagos, fondos de resguardo y transferencias.
      </p>

      <PagosFilters />



      <PagosTable operaciones={operaciones} />

      <div
        style={{
          background: "#111",
          borderRadius: "12px",
          padding: "25px",
          color: "#FFFFFF",
        }}
      >
        Próximamente aquí se gestionarán las operaciones financieras de
        Localiar.
      </div>
    </div>
  );
}