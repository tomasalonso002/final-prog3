"use client"
import Link from "next/link"
import { useState } from "react"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginAction } from "../actions/actions"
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
<section>
      <form onSubmit={handleSubmit(onSubmit)}>

        <div>
          <p>Usuario</p>
          <input placeholder="Usuario" {...register("username")} />
          {errors.username && <span>{errors.username.message}</span>}
        </div>
        <div>
          <p>Contraseña</p>
          <input type="password" placeholder="Contraseña" {...register("password")} />
          {errors.password && <span>{errors.password.message}</span>}
        </div>
        <button 
        className="cursor-pointer"
        type="submit">{isSubmitting ? "Ingresando..." : "Ingresar"}</button>
      </form>
    </section>
    )
}