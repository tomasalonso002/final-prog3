import { getProductos, getListaDeseos } from "@/lib/api";
import { getUser } from "@/lib/auth-sever";
import CardProduct from "../components/CardProduct";


export default async function ProductosPage() {
  const user = await getUser();

  let productos = []
  let deseos = []
  let error = null
  
  try {
    // Se ejecuta en el servidor, lee la cookie de auth.js y llama a Django
    const [resProductos, resDeseos]= await Promise.all([
      getProductos(),
      user? getListaDeseos() : Promise.resolve([])
    ]);
    productos = resProductos?.results ?? resProductos ?? []
    deseos= resDeseos?.result ?? resDeseos ?? []
  } catch (err) {
    error = err.message;
  }
  const idsEnDeseos = new Set(deseos.map((item) => item.producto.id));

 return (
    <div  className="grid grid-cols-3 gap-4 bg-white" style={{ padding: "2rem", fontFamily: "monospace" }}>
      {error && <p>Error: {error}</p>}

      {productos?.map((producto) => (
        <CardProduct key={producto.id} producto={producto} yaAgregado = {idsEnDeseos.has(producto.id)}/>
      ))}
    </div>
  );
}
