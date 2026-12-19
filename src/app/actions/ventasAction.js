'use server';

import { updateVenta } from '@/lib/api';
import { revalidatePath } from 'next/cache';
// Reemplaza esto por tu función real en api.js o el fetch con tu Bearer token

export async function completarVentaAction(ventaId) {
  try {
    await updateVenta(ventaId, { estado: 'completada' });
    revalidatePath('/ventas'); // Refresca la página automáticamente con el nuevo estado
    return { ok: true };
  } catch (error) {
    console.error('Error al completar venta:', error);
    return { ok: false, error: 'No se pudo actualizar la venta.' };
  }
}