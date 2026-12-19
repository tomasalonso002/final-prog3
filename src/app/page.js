import { getProductos } from "@/lib/api";
import { getUser } from "@/lib/auth-sever";
import Carrousel from "./components/Carrousel";
import SectionPromocionesBancarias from "./components/SectionPromocionesBancarias";
import CardProduct from "./components/CardProduct";

export default async function Home() {
    let productosDestacados = [];
    const user = await getUser();

    try {
        const resProductosDestacados = await getProductos();

        const productos = resProductosDestacados?.results ?? resProductosDestacados ?? [];

        productosDestacados = productos.filter(
            (producto) => producto.destacado === true
        );

    } catch (err) {
        console.error("Error al obtener productos destacados:", err);
    }

    return (
        <div className="bg-white">
            <div className="pt-1">
                <Carrousel />
            </div>
            <div className="bg-white">
                <SectionPromocionesBancarias />

            </div>
            <section className="py-8">
                <div className="flex justify-center">
                  <h2 className="text-2xl font-bold text-black px-6 mb-4 ">
                      Productos Destacados MÁS VENDIDOS
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 bg-white p-4 md:p-6">
                    {productosDestacados.map((producto) => (
                        <CardProduct
                            key={producto.id}
                            producto={producto}
                            yaAgregado={null}
                            user={user}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}