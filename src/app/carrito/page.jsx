'use client'
import { useEffect, useState } from "react";
import { getCarrito, removeProductoCarrito, clearCarrito } from "@/lib/carrito";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { finalizarCompraAction } from "../actions/carritoActions";

export default function CarritoPage() {
    const [items, setItems] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [procesando, setProcesando] = useState(false)
    const [error, setError] = useState(null)
    const [exito, setExito] = useState(null);
    const router = useRouter()

    useEffect(() => {
        setItems(getCarrito() || []);
        setCargando(false);
    }, []);

    const handleEliminar = (id) => {
        removeProductoCarrito(id);
        setItems(getCarrito() || []);
    };

    const handleVaciar = () => {
        clearCarrito();
        setItems([]);
    };

    const total = items.reduce(
        (acc, item) => acc + item.precio * item.cantidad,
        0
    );

    const handleFinalizarCompra = async () => {
        if (items.length === 0) return;

        setProcesando(true);
        setError(null);
        setExito(null)


        const resultado = await finalizarCompraAction(items);

        if (!resultado.ok) {
            setError(resultado.error || "No se pudo realizar la compra.");
            setProcesando(false);
            return;
        }

        clearCarrito();
        setItems([]);
        setProcesando(false);
        setExito(`¡Compra exitosa! Orden #${resultado.venta?.nro_factura}`)
        setTimeout(() => {
            router.push("/");
        }, 8000);
    };


    if (cargando) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center bg-white">
                <p className="text-orange-600 font-medium animate-pulse">Cargando carrito...</p>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-white py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Encabezado */}
                <div className="flex items-center justify-between border-b border-orange-100 pb-5 mb-8">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Tu Carrito</h1>
                        <p className="text-sm text-gray-500 mt-1">
                            {items.length} {items.length === 1 ? "producto agregado" : "productos agregados"}
                        </p>
                    </div>
                    <Link
                        href="/productos"
                        className="text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors"
                    >
                        ← Seguir comprando
                    </Link>
                </div>
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-center justify-between">
                        <span><strong>Error:</strong> {error}</span>
                        <button
                            type="button"
                            onClick={() => setError(null)}
                            className="text-red-500 hover:text-red-700 font-bold ml-4 cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>
                )}

                {exito && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm font-medium">
                        ✓ {exito} Redirigiendo al inicio...
                    </div>
                )}

                {items.length === 0 ? (
                    /* Estado Vacío */
                    <div className="text-center py-16 px-4 bg-orange-50/40 rounded-2xl border border-orange-100">
                        <p className="text-lg font-semibold text-gray-800 mb-2">Tu carrito está vacío</p>
                        <p className="text-sm text-gray-500 mb-6">Explora nuestro catálogo y agrega tus productos favoritos.</p>
                        <Link
                            href="/productos"
                            className="inline-block px-6 py-3 bg-orange-500 text-white font-medium rounded-xl hover:bg-orange-600 transition-colors shadow-sm"
                        >
                            Ir a productos
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Lista de Productos */}
                        <div className="space-y-4">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-orange-100 p-4 sm:p-5 rounded-2xl shadow-sm hover:shadow-md hover:border-orange-200 transition-all"
                                >
                                    {/* Imagen + Información */}
                                    <div className="flex items-center gap-4 w-full sm:w-auto">
                                        <Link
                                            href={`/productos/${item.id}`}
                                            className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 bg-orange-50/50 rounded-xl border border-orange-100 overflow-hidden flex items-center justify-center p-2"
                                        >
                                            <img
                                                src={item.imagen_url || "https://via.placeholder.com/150?text=Sin+Imagen"}
                                                alt={item.nombre}
                                                className="w-full h-full object-contain hover:scale-105 transition-transform"
                                            />
                                        </Link>

                                        <div className="flex-1 min-w-0">
                                            <Link
                                                href={`/productos/${item.id}`}
                                                className="text-base sm:text-lg font-semibold text-gray-900 hover:text-orange-600 transition-colors line-clamp-1"
                                            >
                                                {item.nombre}
                                            </Link>

                                            <p className="text-sm text-gray-500 mt-1">
                                                Cantidad: <span className="font-medium text-gray-700">{item.cantidad}</span> × ${item.precio}
                                            </p>

                                            <div className="mt-2 flex items-center gap-4">
                                                <button
                                                    onClick={() => handleEliminar(item.id)}
                                                    type="button"
                                                    className="inline-flex items-center text-xs font-medium text-red-500 hover:text-red-700 transition-colors cursor-pointer"
                                                >
                                                    <svg className="me-1 h-4 w-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6" />
                                                    </svg>
                                                    Eliminar
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Subtotal por producto */}
                                    <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 border-gray-100 pt-3 sm:pt-0">
                                        <span className="text-xs text-gray-400 sm:mb-1">Subtotal</span>
                                        <span className="text-lg sm:text-xl font-bold text-orange-600">
                                            ${item.precio * item.cantidad}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Resumen Inferior */}
                        <div className="mt-8 bg-orange-50/50 border border-orange-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <button
                                type="button"
                                onClick={handleVaciar}
                                className="text-sm font-medium text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
                            >
                                Vaciar carrito
                            </button>

                            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                                <div className="text-right">
                                    <span className="block text-xs uppercase tracking-wider text-gray-500">Total a pagar</span>
                                    <span className="text-2xl sm:text-3xl font-extrabold text-orange-600">
                                        ${total}
                                    </span>
                                </div>

                                <button
                                    onClick={handleFinalizarCompra}
                                    disabled={procesando}
                                    type="button"
                                    className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-md shadow-orange-500/20 transition-all cursor-pointer"
                                >
                                    {procesando ? "Procesando..." : "Finalizar compra"}
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </main>
    );
}