import { getDetalleVenta, getProductos } from "@/lib/api"

export default async function CardCompra({compra}){

const [resDetalles, resProductos] = await Promise.all([
    getDetalleVenta(),
    getProductos(),
]);

const listaDetalles = Array.isArray(resDetalles)
    ? resDetalles
    : resDetalles?.results || resDetalles?.detalles || [];

const listaProductos = Array.isArray(resProductos)
    ? resProductos
    : resProductos?.results || resProductos?.productos || [];

// Mapa rápido id -> producto para no hacer .find() dentro de cada iteración
const productosPorId = new Map(listaProductos.map((p) => [p.id, p]));

const detalleCompra = listaDetalles.filter(
    (detalle) => (detalle.venta?.id ?? detalle.venta) === compra.id
);

const total = detalleCompra.reduce((acc, detalle) => {
    const prod = productosPorId.get(detalle.producto);
    const precio = Number(prod?.precio_lista || 0);
    const unidades = Number(detalle.unidades || 1);
    return acc + precio * unidades;
}, 0);
    console.log(detalleCompra)
    return(
      
<div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-orange-300 hover:shadow-md sm:flex-row sm:items-center">
      {/* Columna 1: Identificación y factura */}
      <div>
        <p className="text-base font-bold text-gray-900">
          Compra #{compra.id}
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Nro factura:{" "}
          <span className="font-medium text-gray-700">
            {compra.nro_factura}
          </span>
        </p>
      </div>

      {/* Columna 2: Estado y total */}
      <div className="flex flex-col gap-1 sm:items-end">
        <span className="inline-flex w-fit items-center rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-orange-600 ring-1 ring-inset ring-orange-600/20">
          {compra.estado}
        </span>
        <p className="mt-1 text-lg font-bold text-gray-900">
          Total: <span className="text-orange-600">${total}</span>
        </p>
      </div>

      {/* Columna 3: Acción */}
      <div className="sm:ml-4">
        <a
          href="#"
          className="inline-flex w-full items-center justify-center rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 sm:w-auto"
        >
          Detalles
        </a>
      </div>
    </div>
    )
}