"use server"

import { postProducto, removeProducto, updateProducto } from "@/lib/api";
import { redirect } from "next/navigation";

export async function nuevoProductoAction(data) {
  try {
    // Llama a POST /api/usuarios/cliente/ en Django
    await postProducto(data);
  } catch (error) {
    // Si Django responde con error (ej. usuario ya existe), lo devuelve al formulario
    return { error: error.message || "Error al cargar el producto" };
  }

  // Si se creó bien en Django, redirige al login
  redirect("/productos");
}

export async function deleteProductoAction(id) {
  try{
    await removeProducto(id)
  }catch(error){
    return{error:error.message || "Error al borrar "}
  }
  redirect("/productos");
}



export async function updateProductoAction(id, data) {
  try {
    await updateProducto(id, data);
  } catch (error) {
    return { error: error.message || 'No se pudo actualizar el producto.' };
  }

  redirect(`/productos/${id}`);
}
