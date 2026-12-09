"use client";
import { useFiltroProductos } from "@/app/context/FiltroProductosContext";
import CardProduct from "./CardProduct";

export default function ListaProductos({ productos = [], idsDeseosArray = [], user = null}) {
    const { categoriaSeleccionada, marcaSeleccionada, limpiarFiltro } = useFiltroProductos();

    // Reconstruimos el Set para búsqueda rápida
    const idsEnDeseos = new Set(idsDeseosArray);

    // Filtramos según lo seleccionado en el Aside
    const productosFiltrados = productos.filter((producto) => {
        // Soporta tanto si Django devuelve el ID directo (producto.categoria = 2) 
        // como si devuelve el objeto anidado (producto.categoria = { id: 2, nombre: "..." })
        const catId = producto.categoria?.id ?? producto.categoria;
        const marcaId = producto.marca?.id ?? producto.marca;

        if (categoriaSeleccionada && catId !== categoriaSeleccionada) return false;
        if (marcaSeleccionada && marcaId !== marcaSeleccionada) return false;

        return true;
    });

    if (productosFiltrados.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white">
                <p className="text-lg font-semibold text-gray-800 mb-2">
                    No hay productos con esos filtros
                </p>
                <p className="text-sm text-gray-500 mb-6">
                    Prueba seleccionando otra categoría o marca.
                </p>
                <button
                    type="button"
                    onClick={limpiarFiltro}
                    className="px-5 py-2.5 bg-orange-500 text-white text-sm font-medium rounded-xl hover:bg-orange-600 transition-colors cursor-pointer"
                >
                    Ver todos los productos
                </button>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-white p-6 md:p-8">
            {productosFiltrados.map((producto) => (
                <CardProduct
                    key={producto.id}
                    producto={producto}
                    yaAgregado={idsEnDeseos.has(producto.id)}
                    user={user}
                />
            ))}
        </div>
    );
}