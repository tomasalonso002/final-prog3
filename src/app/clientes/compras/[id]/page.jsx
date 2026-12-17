import CardCompra from "@/app/components/CardCompra";
import { getVentas, getDetalleVenta } from "@/lib/api"

import Link from "next/link"



export default async function ClientesPage({ params }) {
    const {id} = await params

    const data = await getVentas()
    
    const compras = Array.isArray(data) ? data : data?.ventas || [];

    const comprasUser = compras.filter(
    (compra) => String(compra.cliente) === String(id));
   
  return (
  <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
    {/* Encabezado y botón de volver */}
    <div className="mb-8 flex flex-col justify-between gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Compras realizadas por el usuario
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Historial de facturas y pedidos registrados en el sistema
        </p>
      </div>

      <Link
        href="/clientes"
        className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-orange-600 hover:text-orange-600"
      >
        ← Volver a clientes
      </Link>
    </div>

    {/* Contenido principal */}
    {comprasUser.length === 0 ? (
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-12 text-center">
        <p className="text-base font-medium text-gray-700">
          Este cliente aún no tiene compras registradas.
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Cuando realice un pedido aparecerá listado en esta sección.
        </p>
      </div>
    ) : (
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {comprasUser.map((compra) => (
          <li key={compra.id}>

            <CardCompra compra={compra} />
          </li>
        ))}
      </ul>
    )}
  </div>
    )}