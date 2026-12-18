import { getVentas, getDetalleVenta,getProductos } from "@/lib/api";
import { getUser } from "@/lib/auth-sever";

import Link from "next/link";
import { notFound } from "next/navigation";

export default async function DetalleCompra({ params }) {
  const { id } = await params;
  
  const [ventas, todosLosDetalles, productos, user] = await Promise.all([
    getVentas(),
    getDetalleVenta(),
    getProductos(),
    getUser()
    ]);
    console.log(user)
  const compra = ventas.find((venta) => String(venta.id) === id);

  if (!compra) {
    notFound();
  }
  
  const detalles = todosLosDetalles.filter(
    (detalle) => String(detalle.venta) === id
  );


  return (
<main className="min-h-screen bg-zinc-50 px-4 py-8 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-3xl">
    {/* Botón de volver */}
    <div className="mb-6">
      {user?.role === "vendedor" && (
        <Link
          href="/clientes"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-orange-700"
        >
          ← Volver atrás
        </Link>
      )}
      {user?.role === "cliente" && (
        <Link
          href="/miscompras"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-orange-700"
        >
          ← Volver atrás
        </Link>
      )}
    </div>

    {/* Tarjeta principal */}
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      {/* Encabezado con tu color red-800 */}
      <div className="bg-orange-700 px-6 py-6 text-white sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-red-200">
              Comprobante de compra
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              Compra #{compra.id}
            </h1>
          </div>
          <div className="rounded-lg bg-red-900/50 px-3 py-1.5 text-sm text-red-100 w-fit">
            {new Date(compra.created_at).toLocaleDateString("es-AR", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </div>
        </div>
      </div>

      {/* Cuerpo: Lista de productos */}
      <div className="p-6 sm:p-8">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Productos
        </h2>

        {detalles.length === 0 ? (
          <p className="rounded-xl bg-zinc-50 p-4 text-center text-sm text-zinc-500">
            No hay productos asociados a esta compra.
          </p>
        ) : (
          <div className="divide-y divide-zinc-100 border-t border-b border-zinc-100">
            {detalles.map((item) => {
              const productoEncontrado = productos.find(
                (prod) => String(prod.id) === String(item.producto)
              );
              const precioUnitario = Number(productoEncontrado?.precio_lista ?? 0);
              const subtotal = precioUnitario * Number(item.unidades ?? 0);

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-medium text-zinc-900">
                      {productoEncontrado
                        ? productoEncontrado.nombre
                        : `Producto #${item.producto}`}
                    </p>
                    <p className="text-sm text-zinc-500">
                      Cantidad: {item.unidades}
                      {productoEncontrado?.precio_lista != null && (
                        <span>
                          {" "}
                          × ${precioUnitario.toLocaleString("es-AR")}
                        </span>
                      )}
                    </p>
                  </div>

                  <p className="font-semibold text-zinc-900">
                    ${subtotal.toLocaleString("es-AR")}
                  </p>
                </div>
              );
            })}
          </div>
        )}

       
      </div>
    </div>
  </div>
</main>
  );
}