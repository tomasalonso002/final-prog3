import UpdateProductoForm from '@/app/components/UpdateProductoForm';
import { getProductoById, getMarcas, getCategorias } from '@/lib/api';
import { notFound } from 'next/navigation';

export default async function UpdateProductoPage({ params }) {
  const { id } = await params;

  const [producto, categorias, marcas] = await Promise.all([
    getProductoById(id),
    getCategorias(),
    getMarcas(),
  ]);

  if (!producto) {
    notFound();
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Editar producto</h1>
      <UpdateProductoForm
        producto={producto}
        categorias={Array.isArray(categorias) ? categorias : []}
        marcas={Array.isArray(marcas) ? marcas : []}
      />
    </main>
  );
}