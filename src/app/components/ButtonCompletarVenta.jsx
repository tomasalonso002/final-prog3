'use client';

import { useState } from 'react';
import { completarVentaAction } from '../actions/ventasAction';

export default function ButtonCompletarVenta({ ventaId, estadoActual }) {
  const [cargando, setCargando] = useState(false);

  const esPendiente = estadoActual?.toLowerCase() === 'pendiente';

  const handleClick = async () => {
    setCargando(true);
    await completarVentaAction(ventaId);
    setCargando(false);
  };

  if (!esPendiente) {
    return (
      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
        Completada
      </span>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={cargando}
      className="cursor-pointer rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {cargando ? 'Actualizando...' : 'Marcar como completada'}
    </button>
  );
}