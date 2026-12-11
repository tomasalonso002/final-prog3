import Link from "next/link"
import { logoutAction } from "../actions/actions"
import { getUser } from "@/lib/auth-sever";


export default async function Navbar(){
    const user = await getUser()

    return(
        <>
        <nav className="flex justify-center gap-3 bg-gray-600 ">
            <div  className="flex justify-center gap-3 ">
                <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500">
                    <Link href={'/'}>Inicio</Link>
                </div>
                <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500">
                    <Link href={'/productos'}>Productos</Link>
                </div>
            </div>
            {user?.role === "cliente" && (
                <div  className="flex justify-center gap-3">
                    <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500">
                        <Link href={'/carrito'}>Carrito</Link>
                    </div>
                    <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500">
                        <Link href={'productos/deseos'}>Lista Deseos</Link>
                    </div>
                    <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500">
                        <Link href={'/miscompras'}>Mis Compras</Link>
                    </div>
                </div>
                
                )}
            {user?.role === "vendedor" && (
                <div  className="flex justify-center gap-3">
                    <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500">
                        <Link href={'/ventas'}>Ventas</Link>
                    </div>
                    <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500">
                        <Link href={'/clientes'}>Clientes</Link>
                    </div>
                </div>
            )}
            {!user?(
                <div  className="flex justify-center gap-3">
                    <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500 flex gap-3 items-center">
                        <Link href={'/login'}>Iniciar Sesion</Link>
                         <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-box-arrow-in-left" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M10 3.5a.5.5 0 0 0-.5-.5h-8a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 1 1 0v2A1.5 1.5 0 0 1 9.5 14h-8A1.5 1.5 0 0 1 0 12.5v-9A1.5 1.5 0 0 1 1.5 2h8A1.5 1.5 0 0 1 11 3.5v2a.5.5 0 0 1-1 0z"/>
                            <path fillRule="evenodd" d="M4.146 8.354a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H14.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708z"/>
                        </svg>
                    </div>
                    <div className="p-3 cursor-pointer text-white hover:bg-zinc-900 hover:text-orange-500">
                        <Link href={'/register'}>Registrarse</Link>
                    </div>
                </div>
            ):(
                <div  className="flex justify-center gap-3">
                <div className="w-full">
                    <button onClick={logoutAction}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg"width="16"height="16"fill="currentColor"className="bi bi-indent"viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M3 8a.5.5 0 0 1 .5-.5h6.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H3.5A.5.5 0 0 1 3 8"/>
                            <path fillRule="evenodd" d="M12.5 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5"/>
                        </svg>
                        <span>Cerrar Sesión</span>
                    </button>
                </div>
                </div>
            )}
        </nav>
    </>
    )
}