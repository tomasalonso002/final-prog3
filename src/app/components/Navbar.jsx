import Link from "next/link"

import { getUser } from "@/lib/auth-sever";
import { logoutAction } from "../actions/autenticacionActions";


export default async function Navbar(){
    const user = await getUser()

    return(
        <>
       <nav className="sticky top-0 z-50 w-full bg-gray-800 backdrop-blur-md border-b border-zinc-800 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                
                {/* Links principales a la izquierda */}
                <div className="flex items-center gap-1 sm:gap-2">
                    <Link
                    href="/"
                    className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800 hover:text-orange-400 transition-colors"
                    >
                    Inicio
                    </Link>
                    <Link
                    href="/productos"
                    className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800 hover:text-orange-400 transition-colors"
                    >
                    Productos
                    </Link>

                    {/* Links de Cliente */}
                    {user?.role === "cliente" && (
                    <>
                        <span className="h-5 w-px bg-zinc-700 mx-1 hidden sm:inline-block" />
                        <Link
                        href="/carrito"
                        className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800 hover:text-orange-400 transition-colors"
                        >
                        Carrito
                        </Link>
                        <Link
                        href="/productos/deseos"
                        className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800 hover:text-orange-400 transition-colors"
                        >
                        Lista Deseos
                        </Link>
                        <Link
                        href="/miscompras"
                        className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800 hover:text-orange-400 transition-colors"
                        >
                        Mis Compras
                        </Link>
                    </>
                    )}

                    {/* Links de Vendedor */}
                    {user?.role === "vendedor" && (
                    <>
                        <span className="h-5 w-px bg-zinc-700 mx-1 hidden sm:inline-block" />
                        <Link
                        href="/ventas"
                        className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800 hover:text-orange-400 transition-colors"
                        >
                        Ventas
                        </Link>
                        <Link
                        href="/clientes"
                        className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800 hover:text-orange-400 transition-colors"
                        >
                        Clientes
                        </Link>
                    </>
                    )}
                </div>

                {/* Login / Logout a la derecha */}
                <div className="flex items-center">
                    {!user ? (
                    <Link
                        href="/login"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-orange-500 text-white hover:bg-orange-600 transition-colors shadow-sm"
                    >
                        <span>Iniciar Sesión</span>
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        >
                        <path
                            fillRule="evenodd"
                            d="M10 3.5a.5.5 0 0 0-.5-.5h-8a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 1 1 0v2A1.5 1.5 0 0 1 9.5 14h-8A1.5 1.5 0 0 1 0 12.5v-9A1.5 1.5 0 0 1 1.5 2h8A1.5 1.5 0 0 1 11 3.5v2a.5.5 0 0 1-1 0z"
                        />
                        <path
                            fillRule="evenodd"
                            d="M4.146 8.354a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H14.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708z"
                        />
                        </svg>
                    </Link>
                    ) : (
                    <button
                        onClick={logoutAction}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-400 border border-red-500/30 hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer"
                    >
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                        >
                        <path
                            fillRule="evenodd"
                            d="M3 8a.5.5 0 0 1 .5-.5h6.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H3.5A.5.5 0 0 1 3 8"
                        />
                        <path
                            fillRule="evenodd"
                            d="M12.5 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5"
                        />
                        </svg>
                        <span>Cerrar Sesión</span>
                    </button>
                    )}
                </div>

                </div>
            </div>
        </nav>
    </>
    )
}