
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Localiar",
    short_name: "Localiar",
    description: "Alquiler temporal de locales comerciales",
    start_url: "/",
    display: "standalone",
    background_color: "#0D1F3D",
    theme_color: "#0D1F3D",
    icons: [
      {
        src: "/localiar-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/localiar-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
