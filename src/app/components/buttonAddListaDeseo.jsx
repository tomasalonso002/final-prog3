"use client";

import { useState, useTransition } from "react";
import {
  AgregarListaDeseoAction,
  EliminarListaDeseoAction,
} from "../actions/listaActions";

export default function ButtonAddListaDeseo({ productoId, yaAgregado = false }) {
  const [isPending, startTransition] = useTransition();
  const [agregado, setAgregado] = useState(yaAgregado);
  const [error, setError] = useState(null);

  const handleToggleDeseo = () => {
    setError(null);

    startTransition(async () => {
      if (agregado) {
        // Si ya está agregado, lo eliminamos
        const res = await EliminarListaDeseoAction(productoId);
        if (res?.ok) {
          setAgregado(false);
        } else {
          setError("No se pudo quitar");
        }
      } else {
        // Si no está agregado, lo agregamos
        const res = await AgregarListaDeseoAction(productoId);
        if (res?.ok) {
          setAgregado(true);
        } else {
          setError("No se pudo agregar");
        }
      }
    });
  };

  return (
    <div>
      <button
        onClick={handleToggleDeseo}
        disabled={isPending} // Solo se deshabilita mientras carga, no cuando ya está agregado
        title={agregado ? "Quitar de lista de deseos" : "Agregar a lista de deseos"}
        className={`transition-all duration-300 ease-in-out cursor-pointer
          transform hover:scale-110 active:scale-90
          disabled:cursor-not-allowed
          ${agregado ? "text-orange-500" : "text-gray-500"}
        `}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          viewBox="0 0 16 16"
          className={`transition-all duration-300 ease-in-out
            ${isPending ? "animate-pulse scale-110" : ""}
            ${agregado ? "scale-110" : "scale-100"}
          `}
        >
          {isPending ? (
            <path d="M8 2.748v11.047c3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
          ) : agregado ? (
            <path d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314" />
          ) : (
            <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
          )}
        </svg>
      </button>
      {error && <small className="text-red-500 block">{error}</small>}
    </div>
  );
}