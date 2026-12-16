'use server'

import { postVenta, postDetalleVenta } from "@/lib/api";
import { getUser } from "@/lib/auth-sever";

getUser
export async function finalizarCompraAction(items) {

    try {
        const user = await getUser();

        const clienteId = user?.user_id ? Number(user.user_id) : null;
        if (!clienteId) {
            return {
                ok: false,
                error: "Debes iniciar sesión como cliente para finalizar la compra.",
            };
        }

        // 1. Crear la Venta
        const ventaCreada = await postVenta({
            cliente: clienteId,
            nro_factura: `AA-${Date.now()}`,
        });
        console.log("Venta creada en Django:", ventaCreada);
        // 2. Crear un DetalleVenta por cada producto vinculado a venta.id
        await Promise.all(
            items.map((item) =>
                postDetalleVenta({
                    venta: ventaCreada.id,
                    producto: item.id,
                    unidades: item.cantidad,
                })
            )
        );

        return { ok: true, venta: ventaCreada };
    } catch (err) {
        console.error("Error en finalizarCompraAction:", err);
        return {
            ok: false,
            error: err?.message || "No se pudo completar la compra.",
        };
    }
}