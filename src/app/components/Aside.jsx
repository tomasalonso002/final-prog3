"use client"

import { useState } from "react";
import { useFiltroProductos } from "@/app/context/FiltroProductosContext";

function FilterSection({ title, items, selectedId, onSelect }) {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between cursor-pointer text-left font-bold text-gray-800 hover:text-orange-600 transition-colors"
            >
                <span className="text-base">{title}</span>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill="currentColor"
                    className={`transition-transform duration-200 text-orange-500 ${
                        isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    viewBox="0 0 16 16"
                >
                    <path
                        fillRule="evenodd"
                        d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4"
                    />
                </svg>
            </button>

            <div className={`${isOpen ? "block" : "hidden"} mt-3`}>
                <ul className="space-y-1.5">
                    {items.map((item) => {
                        const isSelected = selectedId === item.id;
                        return (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => onSelect(item.id)}
                                    className={`w-full text-left pl-4 pr-3 py-1.5 rounded-lg text-sm cursor-pointer transition-all duration-200 ${
                                        isSelected
                                            ? "bg-orange-500 text-white font-semibold translate-x-1 shadow-sm"
                                            : "text-gray-600 hover:text-orange-600 hover:bg-orange-50 hover:translate-x-1"
                                    }`}
                                >
                                    {item.nombre}
                                </button>
                            </li>
                        );
                    })}

                    {items.length === 0 && (
                        <li className="text-sm text-gray-400 pl-4 py-2">
                            No hay coincidencias
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default function Aside({ categorias = [], marcas = [] }) {
    const [searchQuery, setSearchQuery] = useState("");
    const {
        categoriaSeleccionada,
        marcaSeleccionada,
        toggleCategoria,
        toggleMarca,
        limpiarFiltro,
    } = useFiltroProductos();

    // Filtrado en vivo de categorías y marcas según el input de búsqueda
    const filteredCategorias = categorias.filter((cat) =>
        cat.nombre.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredMarcas = marcas.filter((marca) =>
        marca.nombre.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <aside className="w-full md:w-72 shrink-0 py-8 px-6 bg-white border-b md:border-b-0 md:border-r border-orange-100">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Catálogo</h1>
                    <p className="text-sm text-gray-500 mt-1">Filtra nuestros productos</p>
                </div>

                {(categoriaSeleccionada || marcaSeleccionada) && (
                    <button
                        type="button"
                        onClick={limpiarFiltro}
                        className="text-xs font-semibold text-orange-600 hover:underline cursor-pointer mt-2"
                    >
                        Limpiar
                    </button>
                )}
            </div>

            {/* Buscador interno */}
            <input
                className="w-full mt-4 px-3 py-2 text-sm bg-orange-50/40 border border-orange-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                type="text"
                value={searchQuery}
                placeholder="Buscar categoría o marca..."
                onChange={(e) => setSearchQuery(e.target.value)}
            />

            {/* Secciones desplegables */}
            <div className="space-y-6 mt-8">
                <div className="border-b pb-6 border-orange-100">
                    <FilterSection
                        title="Categorías"
                        items={filteredCategorias}
                        selectedId={categoriaSeleccionada}
                        onSelect={toggleCategoria}
                    />
                </div>

                <div className="border-b pb-6 border-orange-100">
                    <FilterSection
                        title="Marcas"
                        items={filteredMarcas}
                        selectedId={marcaSeleccionada}
                        onSelect={toggleMarca}
                    />
                </div>
            </div>
        </aside>
    );
}