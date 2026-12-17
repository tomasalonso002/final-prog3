import NuevoProductoForm from "@/app/components/NuevoProductoForm"
import { getCategorias, getMarcas } from "@/lib/api"

export default async function nuevoProducto() {
  
    const [categorias, marcas] = await Promise.all([
    getCategorias(),
    getMarcas(),
  ])

return (
    <div>
        <NuevoProductoForm
            categorias ={categorias}
            marcas={marcas}
        />
    </div>
  )
}