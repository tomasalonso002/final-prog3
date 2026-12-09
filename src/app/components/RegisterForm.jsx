"use client"

import { useState } from "react"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "../validacion/registerSchema"
import { registerClienteAction } from "../actions/actions"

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
<section>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <p>Nombre</p>
          <input placeholder="Nombre" {...register("first_name")} />
          {errors.first_name && <span>{errors.first_name.message}</span>}
        </div>

        <div>
          <p>Apellido</p>
          <input placeholder="Apellido" {...register("last_name")} />
          {errors.last_name && <span>{errors.last_name.message}</span>}
        </div>

        <div>
          <p>Usuario</p>
          <input placeholder="Usuario" {...register("username")} />
          {errors.username && <span>{errors.username.message}</span>}
        </div>

        <div>
          <p>Email</p>
          <input type="email" placeholder="Email" {...register("email")} />
          {errors.email && <span>{errors.email.message}</span>}
        </div>

        <div>
          <p>Teléfono</p>
          <input placeholder="Teléfono" {...register("telefono")} />
          {errors.telefono && <span>{errors.telefono.message}</span>}
        </div>

        <div>
          <p>Contraseña</p>
          <input type="password" placeholder="Contraseña" {...register("password")} />
          {errors.password && <span>{errors.password.message}</span>}
        </div>
        <div>
          <p>Confirmar Contraseña</p>
          <input type="password" placeholder="Confirmar Contraseña" {...register("confirmPassword")} />
          {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
        </div>

        <button 
        className="cursor-pointer"
        type="submit">{isSubmitting ? "Registrando..." : "Registrarse"}</button>
      </form>
    </section>
    )
}
