import { getProductos, getListaDeseos } from "@/lib/api";
import { getUser } from "@/lib/auth-sever";
import ListaProductos from "../components/ListaProductos";
import Link from "next/link";

export default async function ProductosPage() {
  const user = await getUser();

  let productos = [];
  let deseos = [];
  let error = null;
  
  try {
    const [resProductos, resDeseos] = await Promise.all([
      getProductos(),
      user ? getListaDeseos() : Promise.resolve([])
    ]);
    productos = resProductos?.results ?? resProductos ?? [];
    deseos = resDeseos?.results ?? resDeseos ?? [];
  } catch (err) {
    error = err.message;
  }
  // Convertimos a array plano para pasarlo al Client Component
  const idsDeseosArray = deseos.map((item) => item.producto?.id ?? item.producto);

  return (
    <div className="bg-white min-h-screen">
     {user?.role === "vendedor" && (
        <div className="p-10">
          <Link href="productos/nuevoProducto" className="bg-green-700 rounded cursor-pointer hover:bg-green-600 text-amber-50 p-2">Agregar Producto</Link>
        </div>
      )}
      {error && (
        <div className="m-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
          Error: {error}
        </div>
      )}

      <ListaProductos 
        productos={productos} 
        idsDeseosArray={idsDeseosArray}
        user={user}
      />
    </div>
  );
}
