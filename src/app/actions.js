"use server";

import { cookies } from "next/headers";
import { loginUsuario, createCliente } from "@/lib/api";
import { redirect } from "next/navigation";

export async function registerClienteAction(data) {
  try {
    // Llama a POST /api/usuarios/cliente/ en Django
    await createCliente(data);
  } catch (error) {
    // Si Django responde con error (ej. usuario ya existe), lo devuelve al formulario
    return { error: error.message || "Error al registrar el usuario" };
  }

  // Si se creó bien en Django, redirige al login
  redirect("/login");
}


export async function loginAction(credenciales){
  try{
    const tokens = await loginUsuario(credenciales)
    
    const cookieStore = await cookies();
    cookieStore.set("access", tokens.access, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24, // 1 día
    });

  }catch(error){
    return { error: error.message || "Error al iniciar sesion"}
  }
  redirect("/productos")
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("access"); // Borra exactamente la cookie que creaste en loginAction
  redirect("/login"); // Redirige al usuario al login
}