'use client'

import Link from "next/link"
import { logoutAction } from "../actions"


export default function Navbar(){
    const login = true

    return(
        <>
        <nav className="flex justify-center gap-3">
            <div>
                <Link href={'/inicio'}>Inicio</Link>
            </div>
            <div>
                <Link href={'/productos'}>Productos</Link>
            </div>
            {login ? (
                <div  className="flex justify-center gap-3">
                    <div>
                        <p>Hola Tomas</p>
                    </div>
                    <button
                    onClick={logoutAction}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors"
                    >
                    <span>🚪</span>
                    Cerrar Sesión
                  </button>
                </div>
                
                ):(
                <div>
                    <div>
                        <Link href={'/inicio'}>Iniciar Sesion</Link>
                    </div>
                    <div>
                        <Link href={'/inicio'}>Registrarse</Link>
                    </div>
                </div>
            )}
        
        </nav>
    </>
    )
}