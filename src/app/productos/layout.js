import Aside from "@/app/components/Aside";
import { getCategorias, getMarcas } from "@/lib/api";
import { FiltroProductosProvider } from "../context/FiltroProductosContext";

export default async function LayoutProducto({ children }) {
    const [categorias, marcas] = await Promise.all([
        getCategorias(),
        getMarcas(),
    ]);

    return (
        <FiltroProductosProvider>
            <div className="flex flex-col md:flex-row min-h-screen bg-white">
                <Aside categorias={categorias} marcas={marcas} />
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </FiltroProductosProvider>
    );
}