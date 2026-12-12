
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const direccion = searchParams.get("direccion");
  const ciudad = searchParams.get("ciudad");
  const provincia = searchParams.get("provincia");

  if (!direccion || !ciudad || !provincia) {
    return NextResponse.json(
      { error: "Faltan datos de ubicación." },
      { status: 400 }
    );
  }

  const consulta = `${direccion}, ${ciudad}, ${provincia}, Argentina`;

  try {
    const url = new URL(
      "https://nominatim.openstreetmap.org/search"
    );

    url.searchParams.set("q", consulta);
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("limit", "1");
    url.searchParams.set("countrycodes", "ar");

    const respuesta = await fetch(url.toString(), {
      headers: {
        "User-Agent": "Localiar/1.0",
      },
      cache: "no-store",
    });

    if (!respuesta.ok) {
      throw new Error("Error al consultar OpenStreetMap.");
    }

    const resultados = await respuesta.json();

    if (!resultados || resultados.length === 0) {
      return NextResponse.json(
        { error: "No se encontró esa dirección." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      latitud: Number(resultados[0].lat),
      longitud: Number(resultados[0].lon),
    });
  } catch (error) {
    console.error("Error de geolocalización:", error);

    return NextResponse.json(
      { error: "No se pudo obtener la ubicación." },
      { status: 500 }
    );
  }
}
