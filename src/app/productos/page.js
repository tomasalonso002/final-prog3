import { getProductos, getListaDeseos } from "@/lib/api";
import { getUser } from "@/lib/auth-sever";
import ListaProductos from "../components/ListaProductos";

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
