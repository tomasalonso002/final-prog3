import { getVentas, getDetalleVenta, getProductos } from '@/lib/api';

import ButtonCompletarVenta from '../components/ButtonCompletarVenta';
import { getUser } from '@/lib/auth-sever';


export default async function Ventas() {
  const [ventasData, detallesData, productosData, user] = await Promise.all([
    getVentas(),
    getDetalleVenta(),
    getProductos(),
    getUser(),
  ]);

  // Normalizamos por si la API devuelve objeto en lugar de array directo
  const listaVentas = Array.isArray(ventasData) ? ventasData : ventasData?.results || [];
  const listaDetalles = Array.isArray(detallesData) ? detallesData : detallesData?.results || [];
  const listaProductos = Array.isArray(productosData) ? productosData : productosData?.results || [];

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <h1 className="text-2xl font-bold text-gray-900">Gestión de Ventas</h1>

      {listaVentas.length === 0 ? (
        <p className="text-gray-500">No hay ventas registradas.</p>
      ) : (
        <div className="space-y-6">
          {listaVentas.map((venta) => {
            // Filtramos los detalles que pertenecen a esta venta
            const detallesDeEstaVenta = listaDetalles.filter(
              (detalle) => (detalle.venta?.id ?? detalle.venta) === venta.id
            );

            // Calculamos el total usando precio_lista * unidades
            const totalVenta = detallesDeEstaVenta.reduce((acc, detalle) => {
              const productoId = detalle.producto?.id ?? detalle.producto;
              const producto = listaProductos.find((p) => p.id === productoId);
              const precio = Number(producto?.precio_lista ?? 0);
              return acc + precio * Number(detalle.unidades ?? 0);
            }, 0);

            return (
              <div
                key={venta.id}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm"
              >
                {/* Cabecera de la venta */}
                <div className="flex flex-wrap items-center justify-between gap-4 bg-orange-700 px-5 py-3 text-white">
                  <div>
                    <h2 className="text-lg font-semibold">
                      Venta #{venta.id} {venta.nro_factura ? `- Factura ${venta.nro_factura}` : ''}
                    </h2>
                    <p className="text-sm text-red-100">
                      Estado: <span className="capitalize font-medium">{venta.estado}</span>
                    </p>
                  </div>

                  <ButtonCompletarVenta ventaId={venta.id} estadoActual={venta.estado} />
                </div>

                {/* Productos de la venta */}
                <div className="divide-y divide-gray-100 p-5">
                  {detallesDeEstaVenta.length === 0 ? (
                    <p className="text-sm text-gray-500">Sin productos asociados.</p>
                  ) : (
                    detallesDeEstaVenta.map((detalle) => {
                      const productoId = detalle.producto?.id ?? detalle.producto;
                      const producto = listaProductos.find((p) => p.id === productoId);
                      const precio = Number(producto?.precio_lista ?? 0);
                      const subtotal = precio * Number(detalle.unidades ?? 0);

                      return (
                        <div
                          key={detalle.id}
                          className="flex items-center justify-between py-2 text-sm"
                        >
                          <div>
                            <p className="font-medium text-gray-800">
                              {producto?.nombre ?? `Producto #${productoId}`}
                            </p>
                            <p className="text-gray-500">
                              Cantidad: {detalle.unidades} × ${precio.toLocaleString('es-AR')}
                            </p>
                          </div>
                          <p className="font-semibold text-gray-900">
                            ${subtotal.toLocaleString('es-AR')}
                          </p>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Total */}
                <div className="flex justify-end border-t border-gray-100 bg-gray-50 px-5 py-3">
                  <p className="text-base font-bold text-gray-900">
                    Total: ${totalVenta.toLocaleString('es-AR')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}