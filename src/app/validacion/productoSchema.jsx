import z from  "zod"

export const productoSchema = z.object({
    nombre: z.string().min(1, 'El nombre del producto es obligatorio'),
    descripcion_corta : z.string().min(1, 'La descripcion es obligatoria').max(45, 'La descripcion es demaciado larga'),
    descripcion_larga : z.string().min(30, 'La descripcion debe ser mas detallada'),
    precio_lista: z.coerce.number({ invalid_type_error: 'El precio debe ser un número' }).positive('El precio debe ser mayor a 0'),
    imagen_url: z.string().min(1, 'La imagen es obligatoria'),
    marca: z.coerce.number({ invalid_type_error: 'Seleccioná una marca válida' }).int('El ID de la marca debe ser un número entero').positive('Seleccioná una marca válida'),
    categoria: z.coerce.number({ invalid_type_error: 'Seleccioná una categoría válida' }).int('El ID de la categoría debe ser un número entero').positive('Seleccioná una categoría válida'),
})