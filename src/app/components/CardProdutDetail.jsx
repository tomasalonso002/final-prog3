import Link from "next/link";
import ButtonAddCarrito from "./ButtonAddCarrito";
import ButtonAddListaDeseo from "./buttonAddListaDeseo";
import ButtonDeleteProducto from "./ButtonDeleteProducto";
import { getUser } from "@/lib/auth-sever";
import ButtonUpdateProducto from "./ButtonUpdateProducto";

export default async function CardProductDetail({ producto, yaAgregado }) {
    const user = await getUser();

    if (!producto) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white text-center px-4">
                <p className="text-xl font-semibold text-gray-800 mb-4">No se encontró el producto</p>
                <Link 
                    href="/productos" 
                    className="px-5 py-2.5 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors"
                >
                    Volver al catálogo
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-white py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                {/* Navegación superior */}
                <div className="mb-6">
                    <Link 
                        href="/productos" 
                        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 transition-colors"
                    >
                        <span className="mr-2 text-lg">←</span> Volver a productos
                    </Link>
                </div>

                {/* Tarjeta Principal */}
                <div className="bg-white rounded-2xl border border-orange-100 shadow-xl shadow-orange-500/5 overflow-hidden flex flex-col md:flex-row">
                    
                    {/* Contenedor de Imagen */}
                    <div className="relative w-full md:w-1/2 bg-orange-50/40 flex items-center justify-center p-6 md:p-10 border-b md:border-b-0 md:border-r border-orange-100">
                        
                        {/* Botones flotantes de Vendedor (arriba a la izquierda, alineados) */}
                        {user?.role?.toLowerCase() === 'vendedor' && (
                            <div className="absolute top-4 left-4 z-10 flex items-center gap-3">
                                <ButtonUpdateProducto productoId={producto.id} />
                                <ButtonDeleteProducto productoId={producto.id} />
                            </div>
                        )}

                        {/* Botón flotante de Lista de Deseos */}
                        {user?.role?.toLowerCase() === "cliente" && (
                            <div className="absolute top-4 right-4 z-10">
                                <ButtonAddListaDeseo productoId={producto.id} yaAgregado={yaAgregado} />
                            </div>
                        )}

                        <img 
                            src={`${producto.imagen_url}`}
                            alt={producto.nombre}
                            className="object-contain w-full max-h-80 rounded-xl drop-shadow-md transition-transform duration-300 hover:scale-105"
                        />
                    </div>

                    {/* Detalles del Producto */}
                    <div className="flex-auto p-6 md:p-10 flex flex-col justify-between bg-white">
                        <div>
                            {/* Título */}
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                                {producto.nombre}
                            </h1>

                            {/* Precio */}
                            <div className="mt-3 flex items-baseline gap-2">
                                <span className="text-3xl md:text-4xl font-extrabold text-orange-600">
                                    ${producto.precio_lista}
                                </span>
                            </div>

                            {/* Separador sutil */}
                            <hr className="my-6 border-gray-100" />

                            {/* Descripción */}
                            <div>
                                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                                    Descripción
                                </h2>
                                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                                    {producto.descripcion_larga}
                                </p>
                            </div>
                        </div>

                        {/* Acciones y envío */}
                        <div className="mt-8 pt-6 border-t border-gray-100">
                            {user?.role?.toLowerCase() === "cliente" && (
                                <div className="mb-4">
                                    <ButtonAddCarrito producto={producto} />
                                </div>
                            )}

                            <div className="flex items-center gap-2 text-sm text-gray-500 bg-orange-50/60 p-3 rounded-lg border border-orange-100/80">
                                <span className="text-orange-500 font-bold">✓</span>
                                <span>Envío gratis a toda la Argentina</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
