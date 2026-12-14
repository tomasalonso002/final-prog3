"use client"

import { addProductoCarrito } from "@/lib/carrito"
import { useState } from "react"

export default function ButtonAddCarrito({producto}){
    const [agregado, setAgregado]= useState(false)

    const handleAgregar =()=>{
        addProductoCarrito(producto)
        setAgregado(true)
        setTimeout(()=>setAgregado(false), 1500)
    }

return (
  <button
    type="button"
    onClick={handleAgregar}
    className={`
      flex items-center justify-center gap-1.5
      px-3 py-1.5 rounded-lg
      text-xs font-semibold
      transition-all duration-200
      active:scale-95
      cursor-pointer
      ${
        agregado
          ? "bg-green-50 text-green-600 border border-green-200 hover:bg-green-100"
          : "bg-orange-600 text-white hover:bg-orange-700 shadow-sm"
      }
    `}
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 16 16">
      {agregado ? (
        <path d="M10.854 8.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7.5 10.793l2.646-2.647a.5.5 0 0 1 .708 0" />
      ) : (
        <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
      )}
    </svg>
    {agregado ? "Agregado" : "Agregar"}
  </button>
);
}