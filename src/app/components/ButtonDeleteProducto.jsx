'use client';

import { useState } from 'react';
import { deleteProductoAction } from '../actions/productoAction';

export default function ButtonDeleteProducto({ productoId }) {
    const [confirmando, setConfirmando] = useState(false);
    const [borrando, setBorrando] = useState(false);

    const handleBorrar = async () => {
        setBorrando(true);
        const res = await deleteProductoAction(productoId);
        // Si hubo un error (y no hubo redirect), volvemos al estado normal
        if (res?.error) {
            alert(res.error);
            setBorrando(false);
            setConfirmando(false);
        }
    };

    if (confirmando) {
        return (
            <div className="inline-flex items-center gap-2 bg-white/95 p-1.5 pl-3 rounded-lg border border-red-200 shadow-sm">
                <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
                    ¿Seguro?
                </span>
                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={handleBorrar}
                        disabled={borrando}
                        className="h-7 px-3 inline-flex items-center justify-center text-xs font-semibold bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                        {borrando ? 'Borrando...' : 'Sí, borrar'}
                    </button>
                    <button
                        type="button"
                        onClick={() => setConfirmando(false)}
                        disabled={borrando}
                        className="h-7 px-3 inline-flex items-center justify-center text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        );
    }

    return (
        <button
            type="button"
            onClick={() => setConfirmando(true)}
            className="inline-flex items-center gap-2 text-red-500 hover:text-red-700 cursor-pointer transition-colors"
        >
            <span>Borrar</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash3-fill" viewBox="0 0 16 16">
                <path d="M11 1.5v1h3.5a.5.5 0 0 1 0 1h-.538l-.853 10.66A2 2 0 0 1 11.115 16h-6.23a2 2 0 0 1-1.994-1.84L2.038 3.5H1.5a.5.5 0 0 1 0-1H5v-1A1.5 1.5 0 0 1 6.5 0h3A1.5 1.5 0 0 1 11 1.5m-5 0v1h4v-1a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5M4.5 5.029l.5 8.5a.5.5 0 1 0 .998-.06l-.5-8.5a.5.5 0 1 0-.998.06m6.53-.528a.5.5 0 0 0-.528.47l-.5 8.5a.5.5 0 0 0 .998.058l.5-8.5a.5.5 0 0 0-.47-.528M8 4.5a.5.5 0 0 0-.5.5v8.5a.5.5 0 0 0 1 0V5a.5.5 0 0 0-.5-.5"/>
            </svg>
        </button>
    );
}