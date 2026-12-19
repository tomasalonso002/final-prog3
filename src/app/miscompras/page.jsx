import { getVentas } from "@/lib/api";
import { getUser } from "@/lib/auth-sever";
import { redirect } from "next/navigation";
import CardCompra from "../components/CardCompra";

export default async function misCompras() {
  const user = await getUser();
  const id = user?.user_id ?? user?.id;

  if (!id) {
    return (
      redirect("/")
    );
  }

  const data = await getVentas();
  const compras = Array.isArray(data) ? data : data?.results || data?.ventas || [];

  const comprasUser = compras.filter((compra) => {
  const clienteId = compra.cliente?.id ?? compra.cliente;
    return String(clienteId) === String(id);
  });

  return(
    <div className="min-h-screen bg-white p-5">
        <div className="p-5">
            <h2 className="flex justify-center text-3xl text-black">Mis compras realizadas</h2>
        </div>
        <div>
        {comprasUser.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-12 text-center">
                <p className="text-base font-medium text-gray-700">
                Este cliente aún no tiene compras registradas.
                </p>
                <p className="mt-1 text-sm text-gray-500">
                Cuando realice un pedido aparecerá listado en esta sección.
                </p>
            </div>
            ) : (
                <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {comprasUser.map((compra) => (
                    <li key={compra.id}>
    
                    <CardCompra compra={compra} />
                </li>
                ))}
            </ul>
            )}
            </div>
        </div>
  )
}