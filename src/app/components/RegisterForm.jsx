"use client"

import { useState } from "react"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "../validacion/registerSchema"
import { registerClienteAction } from "../actions/autenticacionActions"


export default function RegisterForm(){
    
    const [serverError, setServerError] = useState(null)
    
    const { register, handleSubmit, formState:{ errors, isSubmitting} } = useForm({
        resolver: zodResolver(registerSchema)
    })
    
    const onSubmit = async (data) =>{
        setServerError(null);
        const { confirmPassword, ...datosCliente } = data;
        const res = await registerClienteAction(datosCliente)

        if(res?.error){
            setServerError(res.error);
        }
    }


    return(
<section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-orange-50/30 to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 px-4 py-12">
  <div className="w-full max-w-lg bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/60 border border-gray-100 dark:bg-gray-800/95 dark:border-gray-700/80 dark:shadow-none p-8 space-y-6">
    
    <div className="text-center space-y-1.5">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Crear una cuenta
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Completá tus datos para registrarte
      </p>
    </div>

    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      {/* Nombre y Apellido en 2 columnas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="first_name" className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
            Nombre
          </label>
          <input id="first_name" type="text" placeholder="Juan" {...register("first_name")} 
            className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500"
          />
          {errors.first_name && (
            <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.first_name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="last_name" className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
            Apellido
          </label>
          <input id="last_name" type="text" placeholder="Pérez"  {...register("last_name")} 
            className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500"
          />
          {errors.last_name && (
            <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.last_name.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="username" className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
            Usuario
          </label>
          <input id="username" type="text" placeholder="juanperez" {...register("username")} 
            className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500"
          />
          {errors.username && (
            <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.username.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="telefono" className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
            Teléfono
          </label>
          <input id="telefono" type="tel" placeholder="+54 9 11 1234-5678"  {...register("telefono")} 
            className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500"
          />
          {errors.telefono && (
            <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.telefono.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
          Email
        </label>
        <input id="email" type="email" placeholder="juan@ejemplo.com" {...register("email")} 
          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500"
        />
        {errors.email && (
          <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="password" className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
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

        <div>
          <label htmlFor="confirmPassword" 
            className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
            Confirmar contraseña
          </label>
          <input id="confirmPassword" type="password" placeholder="••••••••" {...register("confirmPassword")} 
            className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500"
          />
          {errors.confirmPassword && (
            <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      </div>

      <div className="pt-2">
        <button type="submit" disabled={isSubmitting}
          className="w-full py-2.5 px-5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 active:scale-[0.99] rounded-xl shadow-md shadow-orange-600/20 transition-all duration-200 cursor-pointer focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Registrando..." : "Registrarse"}
        </button>
      </div>
      
      <p className="text-sm text-center text-gray-500 dark:text-gray-400 pt-1">
        ¿Ya tenés cuenta?{" "}
        <a 
          href="/login" 
          className="font-semibold text-orange-600 hover:text-orange-700 hover:underline dark:text-orange-500 dark:hover:text-orange-400 transition-colors"
        >
          Iniciar sesión
        </a>
      </p>
    </form>

  </div>
</section>
    )
}
