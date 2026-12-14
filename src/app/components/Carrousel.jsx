
"use client";

import { useState } from "react";
import Image from "next/image";

const imagenes = [
  {
    src: "/img/carrousel/celulares.jpeg",
    alt: "celulares",
  },
  {
    src: "/img/carrousel/pc.jpeg",
    alt: "Promoción tecnológica",
  },
  {
    src: "/img/carrousel/perifericos.jpeg",
    alt: "Perifericos"
  }
];

export default function Carrousel() {
  const [actual, setActual] = useState(0);

  const anterior = () => {
    setActual((prev) =>
      prev === 0 ? imagenes.length - 1 : prev - 1
    );
  };

  const siguiente = () => {
    setActual((prev) =>
      prev === imagenes.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="relative w-full bg-white">

      <div className="relative h-56 overflow-hidden rounded-xl md:h-96">

        <Image
          src={imagenes[actual].src}
          alt={imagenes[actual].alt}
          fill
          sizes="100vw"
          priority
          className="object-contain"
        />

      </div>

      {/* Botón anterior */}
      <button
        onClick={anterior}
        className="absolute top-1/2 left-4 -translate-y-1/2 
        bg-black/40 hover:bg-black/70 text-white 
        rounded-full p-3 transition"
      >
        ❮
      </button>

      {/* Botón siguiente */}
      <button
        onClick={siguiente}
        className="absolute top-1/2 right-4 -translate-y-1/2 
        bg-black/40 hover:bg-black/70 text-white 
        rounded-full p-3 transition"
      >
        ❯
      </button>

    </div>
  );
}
