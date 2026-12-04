"use server";

import { addListaDeseos, removeListaDeseos } from "@/lib/api";
import { revalidatePath } from "next/cache";

export async function AgregarListaDeseoAction(productoId){
  try{
    await addListaDeseos(productoId)
    revalidatePath("/productos");
    revalidatePath("/lista-deseos");
    return { ok: true };

  }catch(error){
    return { ok: false, error: error.message };
  }
}

export async function EliminarListaDeseoAction(productoId){
  try{
    await removeListaDeseos(productoId)
    revalidatePath("/productos");
    revalidatePath("/lista-deseos");
    return {ok:true}
  }catch(error){
    return {ok:false, error:error.message}
  }
}