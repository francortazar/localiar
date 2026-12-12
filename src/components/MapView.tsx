
"use client";

import { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";
import Link from "next/link";

type MapViewProps = {
  publicaciones: any[];
  publicacionSeleccionadaId: string | null;
};

function CentrarMapa({
  publicacion,
  marcadorRef,
}: {
  publicacion: any;
  marcadorRef: React.RefObject<any>;
}) {
  const map = useMap();

  useEffect(() => {
    if (!publicacion) return;

    const posicion: [number, number] = [
      Number(publicacion.latitud),
      Number(publicacion.longitud),
    ];

    map.setView(posicion, 15);

    setTimeout(() => {
      marcadorRef.current?.openPopup();
    }, 300);
  }, [publicacion, map, marcadorRef]);

  return null;
}

export default function MapView({
  publicaciones,
  publicacionSeleccionadaId,
}: MapViewProps) {

 

  const publicacionesConUbicacion = publicaciones.filter(
    (pub) =>
      pub.latitud !== null &&
      pub.latitud !== undefined &&
      pub.longitud !== null &&
      pub.longitud !== undefined &&
      Number.isFinite(Number(pub.latitud)) &&
      Number.isFinite(Number(pub.longitud))
  );

  const publicacionSeleccionada = publicacionesConUbicacion.find(
  (pub) => String(pub.id) === publicacionSeleccionadaId
);

const marcadorSeleccionadoRef = useRef<any>(null);

  return (
    <div style={{ width: "100%", height: "65vh", minHeight: "400px" }}>
      <MapContainer
  center={[-34.6, -64.0] as [number, number]}
  zoom={4}
  style={{ width: "100%", height: "100%", borderRadius: "12px" }}
  scrollWheelZoom={true}
>
  <CentrarMapa
    publicacion={publicacionSeleccionada}
    marcadorRef={marcadorSeleccionadoRef}
  />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {publicacionesConUbicacion.map((pub) => (
          <CircleMarker
  key={pub.id}
  ref={
    String(pub.id) === publicacionSeleccionadaId
      ? marcadorSeleccionadoRef
      : undefined
  }
  center={[
    Number(pub.latitud),
    Number(pub.longitud),
  ]}
            radius={9}
            pathOptions={{
              color: "#FF7A00",
              fillColor: "#FF7A00",
              fillOpacity: 0.9,
            }}
          >
            <Popup>
              <strong>{pub.titulo}</strong>
              <br />
              {pub.ciudad}
              <br />
              <Link href={`/publicacion/${pub.id}`}>
                Ver publicación
              </Link>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {publicacionesConUbicacion.length === 0 && (
        <p style={{ color: "#888", marginTop: "10px" }}>
          Todavía no hay publicaciones con ubicación registrada.
        </p>
      )}
    </div>
  );
}
