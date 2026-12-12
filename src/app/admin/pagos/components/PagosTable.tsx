"use client";

export default function PagosTable({
  operaciones,
}: {
  operaciones: any[];
}) {
  return (
    <div
      style={{
        background: "#111",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          color: "#FFFFFF",
        }}
      >
        <thead>
          <tr
            style={{
              borderBottom: "1px solid #333",
              textAlign: "left",
            }}
          >
            <th style={{ padding: "15px" }}>Reserva</th>
            <th style={{ padding: "15px" }}>Operación</th>
            <th style={{ padding: "15px" }}>Propietario</th>
            <th style={{ padding: "15px" }}>Destino</th>
            <th style={{ padding: "15px" }}>Importe</th>
            <th style={{ padding: "15px" }}>Estado</th>
            <th style={{ padding: "15px" }}>Acción</th>
          </tr>
        </thead>

        <tbody>
  {operaciones.length === 0 ? (
    <tr>
      <td
        colSpan={7}
        style={{
          padding: "30px",
          textAlign: "center",
          color: "#999",
        }}
      >
        No hay operaciones para mostrar.
      </td>
    </tr>
  ) : (
    operaciones.map((operacion) => (
      <tr
        key={operacion.id}
        style={{
          borderBottom: "1px solid #333",
        }}
      >
        <td style={{ padding: "15px" }}>
          {operacion.fecha}
        </td>

        <td style={{ padding: "15px" }}>
          Pago propietario
        </td>

        <td style={{ padding: "15px" }}>
          {operacion.publications?.profiles?.nombre}
        </td>

        <td style={{ padding: "15px" }}>
          -
        </td>

        <td style={{ padding: "15px" }}>
          ${operacion.publications?.precio_dia}
        </td>

        <td style={{ padding: "15px" }}>
          {operacion.estado}
        </td>

        <td style={{ padding: "15px" }}>
          <button>
            Ver
          </button>
        </td>
      </tr>
    ))
  )}
</tbody>
      </table>
    </div>
  );
}