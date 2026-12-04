import ButtonAddListaDeseo from "./buttonAddListaDeseo";

export default function CardProductDeseo({ producto, yaAgregado }) {
  return (
    <div className="w-full h-52 flex overflow-hidden rounded-xl border border-gray-300 bg-white shadow-sm">

      {/* Imagen */}
      <div className="relative w-48 flex-none overflow-hidden">
        <a href={`/productos/${producto.id}`}>
          <img
            className="w-full h-full object-cover"
            src={producto.imagen || "/img/card-left.jpg"}
            alt={producto.nombre}
          />
        </a>

      </div>

      {/* Información */}
      <div className="flex flex-1 flex-col justify-center p-5 overflow-hidden">
        <h2 className="text-gray-900 font-bold text-xl mb-3 line-clamp-1">
          {producto.nombre}
        </h2>

        <p className="text-gray-600 text-base line-clamp-3">
          {producto.descripcion_corta}
        </p>
      </div>
       <div className="flex flex-col justify-center items-center gap-4 px-6 border-l border-gray-100">
        <ButtonAddListaDeseo
          productoId={producto.id}
          yaAgregado={yaAgregado}
        />

        <button className="rounded-lg bg-orange-600 px-4 py-2 text-white font-medium hover:bg-orange-700 transition">
          Add Carrito 🛒
        </button>
      </div>


    </div>
  );
}