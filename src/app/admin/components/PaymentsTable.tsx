
function formatoDinero(valor: number) {
  return "$" + valor.toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatoFecha(fecha: string) {
  if (!fecha) return "-";

  if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return fecha.split("-").reverse().join("/");
  }

  return new Date(fecha).toLocaleDateString("es-AR");
}

function formatoFechaHora(fecha: string) {
  if (!fecha) return "-";

  return new Date(fecha).toLocaleString("es-AR");
}

function fechaTransferencia(fechas: string[]) {
  if (!fechas || fechas.length === 0) return "-";

  const ultimaFecha = [...fechas].sort().at(-1);

  if (!ultimaFecha) return "-";

  const fecha = new Date(`${ultimaFecha}T00:00:00Z`);

  fecha.setUTCDate(fecha.getUTCDate() + 2);

  return fecha.toISOString().slice(0, 10)
    .split("-").reverse().join("/");
}

export default function PaymentsTable({
  pagos,
}: {
  pagos: any[];
}) {
  const columnas =
    "150px 200px 170px 240px 150px 170px 150px 150px 140px 220px 170px 150px 160px 180px";

  return (
    <div
      style={{
        background: "#111",
        border: "1px solid #222",
        borderRadius: "12px",
        padding: "20px",
      }}
    >
      <h2
        style={{
          margin: "0 0 20px 0",
          color: "#FFFFFF",
          fontSize: "22px",
        }}
      >
        Pagos por reserva
      </h2>

      <div
        style={{
          overflowX: "auto",
          width: "100%",
        }}
      >
        <div style={{ minWidth: "2350px" }}>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: columnas,
              gap: "12px",
              fontWeight: "bold",
              color: "#FF7A00",
              paddingBottom: "15px",
              borderBottom: "1px solid #333",
            }}
          >
            {[
              "Fecha de reserva",
              "Publicación",
              "Inquilino",
              "Días reservados",
              "Total del alquiler",
              "Ingreso neto Localiar",
              "Resguardo pagado",
              "Monto a devolver",
              "Teléfono",
              "Email",
              "Propietario",
              "Fecha de transferencia",
              "Monto a transferir",
              "Alias de transferencia",
            ].map((titulo) => (
              <div key={titulo}>{titulo}</div>
            ))}
          </div>

          {pagos.length === 0 ? (
            <p style={{ color: "#999" }}>
              Todavía no hay pagos registrados.
            </p>
          ) : (
            pagos.map((pago) => {
              const intent = pago.intent;

              const alquiler = Number(
                intent?.alquiler || 0
              );

              const comision = Number(
                intent?.comision || 0
              );

              const resguardo = Number(
                intent?.resguardo || 0
              );

              const costoMercadoPago = Number(
                pago.mercado_pago_fee || 0
              );

              // Distribución proporcional del costo
              // de Mercado Pago entre los conceptos.
              const baseDistribucion =
                alquiler + comision + resguardo;

              const costoMpComision =
                baseDistribucion > 0
                  ? costoMercadoPago *
                    (comision / baseDistribucion)
                  : 0;

              const ingresoNetoLocaliar =
                comision - costoMpComision;

              // Transferencia al propietario:
              // alquiler menos la comisión registrada.
              const montoTransferir =
                alquiler - comision;

              const fechas: string[] =
                Array.isArray(intent?.fechas)
                  ? [...intent.fechas].sort()
                  : [];

              return (
                <div
                  key={pago.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: columnas,
                    gap: "12px",
                    padding: "15px 0",
                    borderBottom: "1px solid #222",
                    color: "white",
                    alignItems: "start",
                  }}
                >
                  <div>
                    {formatoFechaHora(
                      intent?.created_at ||
                      pago.created_at
                    )}
                  </div>

                  <div>
                    {pago.publications?.titulo ||
                      "Sin publicación"}
                  </div>

                  <div>
                    {pago.tenant?.nombre ||
                      "Sin inquilino"}
                  </div>

                  <div>
                    {fechas.length > 0
                      ? fechas.map((fecha) => (
                          <div key={fecha}>
                            {formatoFecha(fecha)}
                          </div>
                        ))
                      : "Sin fechas"}
                  </div>

                  <div>
                    {formatoDinero(alquiler)}
                  </div>

                  <div style={{ color: "#4ade80" }}>
                    {formatoDinero(ingresoNetoLocaliar)}
                  </div>

                  <div>
                    {formatoDinero(resguardo)}
                  </div>

                  <div>
                    {formatoDinero(resguardo)}
                  </div>

                  <div>
                    {pago.tenant?.telefono || "-"}
                  </div>

                  <div
                    style={{
                      overflowWrap: "anywhere",
                    }}
                  >
                    {pago.tenant?.email || "-"}
                  </div>

                  <div>
                    {pago.owner?.nombre ||
                      "Sin propietario"}
                  </div>

                  <div>
                    {fechaTransferencia(fechas)}
                  </div>

                  <div>
                    {formatoDinero(montoTransferir)}
                  </div>

                  <div
                    style={{
                      overflowWrap: "anywhere",
                    }}
                  >
                    {pago.publications?.alias_pago || "-"}
                  </div>
                </div>
              );
            })
          )}

        </div>
      </div>
    </div>
  );
}
