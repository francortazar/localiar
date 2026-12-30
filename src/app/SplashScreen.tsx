
"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Detectar si Localiar se abrió como aplicación instalada
    const isInstalled =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    // Si se abrió desde el navegador, no mostrar la presentación
    if (!isInstalled) {
      return;
    }

    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 3400);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="localiar-splash">
      <img
        src="/localiar-splash.png"
        alt="Localiar"
        className="localiar-splash-image"
      />
    </div>
  );
}
