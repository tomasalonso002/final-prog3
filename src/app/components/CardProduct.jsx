
import { getUser } from "@/lib/auth-sever";
import ButtonAddListaDeseo from "./buttonAddListaDeseo";
import ButtonAddCarrito from "./ButtonAddCarrito";
import Link from "next/link";

export default async function CardProduct({producto, yaAgregado}){
      const user = await getUser();
        return(
    <div className="w-full max-w-sm bg-neutral-primary-soft p-6 border border-default border-zinc-700 rounded-base shadow-xs">
        <div className="flex justify-between">
        <Link href={`/productos/${producto.id}`}>
            <img className="rounded-base mb-6" src={`${producto.imagen_url}`} />
        </Link>
        {user?.role === "cliente" && (
            <div className="flex flex-col">
                <ButtonAddListaDeseo productoId={producto.id} yaAgregado={yaAgregado} />
                <ButtonAddCarrito producto={producto}/>
            </div>
        )}
        </div>
        <div>
            <p className="text-zinc-500">{producto.marca.nombre}</p>
            <Link href={`/productos/${producto.id}`} >
                <h5 className="text-xl text-heading font-semibold tracking-tight text-zinc-800">{producto.nombre}</h5>
            </Link>
            <div className="flex items-center justify-between mt-6">
                <span className="text-3xl font-extrabold text-heading text-zinc-800">${producto.precio_lista}</span>
            </div>
        </div>
    </div>

    )
}