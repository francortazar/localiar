
"use client";

import dynamic from "next/dynamic";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <p style={{ color: "white", padding: "20px" }}>
      Cargando mapa...
    </p>
  ),
});

export default MapView;
