'use client'

import { useEffect, useState } from "react";
import { getCarrito, removeProductoCarrito, clearCarrito } from "@/lib/carrito";


export default function CarritoPage() {
    const [items, setItems] = useState([])
    const[cargando, setCargando]=useState(true)

    useEffect(()=>{
        setItems(getCarrito() || [])
        setCargando(false)
    }, [])

    const handleEliminar = (id) => {
      removeProductoCarrito(id)
      setItems(getCarrito() || [])
    }

    const handleVaciar = ()=>{
        clearCarrito()
        setItems([])
    }

    const total = items.reduce(
        (acc, item)=> acc + item.precio * item.cantidad,
        0
    )

    if(cargando){
        return<p>Cargando Carrito...</p>
    }

    console.log(items);


return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Tu Carrito</h1>

      {items.length === 0 ? (
        <p className="text-gray-500">El carrito está vacío.</p>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border p-4 rounded"
              >
                <div>
                  <h2 className="font-semibold">{item.nombre}</h2>
                  <p className="text-sm text-gray-600">
                    Cantidad: {item.cantidad} × ${item.precio}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-bold">
                    ${item.precio * item.cantidad}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleEliminar(item.id)}
                    className="text-red-600 hover:underline text-sm"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t pt-4">
            <button
              type="button"
              onClick={handleVaciar}
              className="text-sm text-gray-600 hover:underline"
            >
              Vaciar carrito
            </button>

            <div className="text-xl font-bold">Total: ${total}</div>
          </div>
        </>
      )}
    </main>
  );
}
