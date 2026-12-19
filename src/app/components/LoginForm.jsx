"use client"
import Link from "next/link"
import { useState } from "react"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginAction } from "../actions/autenticacionActions"
import { loginSchema } from "../validacion/loginSchema"

export default function LoginForm(){
    
    const [serverError, setServerError] = useState(null)
    
    const { register, handleSubmit, formState:{ errors, isSubmitting} } = useForm({
        resolver: zodResolver(loginSchema)
    })
    
    const onSubmit = async (data) =>{
        setServerError(null);
        const res = await loginAction(data)

        if(res?.error){
          setServerError(res.error);
        }
    }
    return(
<section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-orange-50/30 to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 px-4 py-12">
  <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/60 border border-gray-100 dark:bg-gray-800/95 dark:border-gray-700/80 dark:shadow-none p-8 space-y-6">
    
    {/* Encabezado */}
    <div className="text-center space-y-1.5">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Bienvenido de nuevo
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Inicia sesión en tu cuenta para continuar
      </p>
    </div>

    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      {/* Campo Usuario */}
      <div>
        <label htmlFor="username" 
          className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200"
        >
          Nombre de usuario
        </label>
        <input  id="username" type="text" placeholder="Ej. juanperez"  {...register("username")} 
          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500" 
        />
        {errors.username && (
          <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            {errors.username.message}
          </p>
        )}
      </div>

      {/* Campo Contraseña */}
      <div>
        <label htmlFor="password" 
        className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
          Contraseña
        </label>
        <input id="password" type="password" placeholder="••••••••" {...register("password")}  
          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500" 
        />
        {errors.password && (
          <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Botón Submit */}
      <button type="submit" disabled={isSubmitting}
        className="w-full py-2.5 px-5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 active:scale-[0.99] rounded-xl shadow-md shadow-orange-600/20 transition-all duration-200 cursor-pointer focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed">
        {isSubmitting ? "Ingresando..." : "Ingresar"}
      </button>

      {/* Enlace a Registro */}
      <p className="text-sm text-center text-gray-500 dark:text-gray-400 pt-1">
        ¿No tenés cuenta?{" "}
        <Link  href="/register" 
          className="font-semibold text-orange-600 hover:text-orange-700 hover:underline dark:text-orange-500 dark:hover:text-orange-400 transition-colors">
          Crear cuenta
        </Link>
      </p>
    </form>
  </div>
</section>

    )
}