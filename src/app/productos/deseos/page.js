import { getListaDeseos } from "@/lib/api";
import { getUser } from "@/lib/auth-sever";
import CardProductDeseo from "../../components/CardProductDeseo";

export default async function ProductosPage() {
  const user = await getUser();

  let deseos = [];
  let error = null;

  try {
    deseos = await getListaDeseos();
  } catch (err) {
    error = err.message;
  }

  const idsEnDeseos = new Set(deseos?.map((item) => item.producto.id));

  return (
    <main className="min-h-screen bg-white px-6 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 border-b border-gray-200 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Mi lista de deseos
            </h1>
          </div>

          <p className="text-gray-500">
            Todos los productos que guardaste para comprar más adelante.
          </p>

          <p className="mt-3 text-sm font-medium text-gray-400">
            {deseos.length} productos guardados
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            Error al cargar la lista: {error}
          </div>
        )}

        {deseos.length > 0 ? (
          <div className="grid grid-cols-1 gap-5">
            {deseos.map((item) => {
              const producto = item.producto;

              return (
                <CardProductDeseo
                  key={item.id}
                  producto={producto}
                  yaAgregado={idsEnDeseos.has(producto.id)}
                />
              );
            })}
          </div>
        ) : (
          !error && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center">

              <h2 className="text-xl font-semibold text-gray-800">
                Tu lista está vacía
              </h2>

              <p className="mt-2 max-w-md text-sm text-gray-500">
                Todavía no guardaste ningún producto. Explorá nuestro catálogo
                y agregá tus favoritos para encontrarlos fácilmente.
              </p>

              <a
                href="/productos"
                className="mt-6 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 hover:shadow-lg"
              >
                Explorar productos
              </a>
            </div>
          )
        )}

      </div>
    </main>
  );
}