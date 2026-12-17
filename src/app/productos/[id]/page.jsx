import React from 'react';

import { getProductoById, getListaDeseos } from '@/lib/api';
import CardProductDetail from '@/app/components/CardProdutDetail';

export default async function Page({ params }) {
    // 1. Leemos el ID directamente de los params del servidor
    const { id } = await params;

    // 2. Hacemos las peticiones en paralelo (producto y lista de deseos)
    const [producto, listaDeseos] = await Promise.all([
        getProductoById(id),
        getListaDeseos().catch(() => []) // Si no está logueado, devuelve array vacío sin romper la página
    ]);

    // 3. Verificamos si este producto ya está en la lista de deseos del usuario
    const yaAgregado = Array.isArray(listaDeseos) 
        ? listaDeseos.some((item) => item.producto === Number(id) || item.producto?.id === Number(id))
        : false;

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <CardProductDetail producto={producto} yaAgregado={yaAgregado} />
        </div>
    );
}