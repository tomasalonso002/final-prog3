'use client';

import { useState } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { productoSchema } from '../validacion/productoSchema';
import { updateProductoAction } from '../actions/productoAction';

export default function UpdateProductoForm({ producto, categorias = [], marcas = [] }) {
  const [serverError, setServerError] = useState(null);

  const { register, handleSubmit, formState: { errors, isSubmitting }, } = useForm({
    resolver: zodResolver(productoSchema),
    defaultValues: {
      nombre: producto.nombre ?? '',
      descripcion_corta: producto.descripcion_corta ?? '',
      descripcion_larga: producto.descripcion_larga ?? '',
      precio_lista: producto.precio_lista ?? 0,
      imagen_url: producto.imagen_url ?? '',
      categoria: producto.categoria?.id ?? producto.categoria ?? '',
      marca: producto.marca?.id ?? producto.marca ?? '',
    },
  });
  
  const onSubmit = async (data) => {
    setServerError(null);
    const productoId = producto.id
    const res = await updateProductoAction(productoId, data);
    if (res?.error) {
      setServerError(res.error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {serverError && (
        <p className="p-3 text-sm text-red-700 bg-red-100 rounded">{serverError}</p>
      )}
      {/* Campo Nombre */}
            <div>
                <label htmlFor="nombre" 
                className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                Nombre del producto
                </label>
                <input  id="nombre" type="text" placeholder="Ej. Monitor Plano 23°"  {...register("nombre")} 
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500" 
                />
                {errors.nombre && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.nombre.message}
                </p>
                )}
            </div>
            {/* Campo Descripcion Corta */}
            <div>
                <label htmlFor="descripcion_corta" 
                className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                Descripcion Corta
                </label>
                <textarea  id="descripcion_corta" type="text" placeholder="Ej. Monitor Plano 23° con pantalla led 4k con HDMI"  {...register("descripcion_corta")} 
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500" 
                />
                {errors.descripcion_corta && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.descripcion_corta.message}
                </p>
                )}
            </div>

            <div>
                <label htmlFor="descripcion_larga" 
                className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                Descripcion Larga
                </label>
                <textarea  id="descripcion_larga" type="text" placeholder="Ej. Monitor Plano 23° con pantalla led 4k con HDMI"  {...register("descripcion_larga")} 
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500" 
                />
                {errors.descripcion_larga && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.descripcion_larga.message}
                </p>
                )}
            </div>
            <div>
                <label htmlFor="imagen_url" className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
                    URL de la Imagen
                </label>
                <input 
                    id="imagen_url" 
                    type="url" 
                    placeholder="https://ejemplo.com/imagen.jpg" 
                    {...register("imagen_url")} 
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500" 
                />
                {errors.imagen_url && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.imagen_url.message}
                    </p>
                )}
            </div>

              <div>
                <label htmlFor="precio_lista" 
                className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                Precio
                </label>
                <input  id="precio_lista" type="number" placeholder="1000"  {...register("precio_lista")} 
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500" 
                />
                {errors.precio_lista && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.precio_lista.message}
                </p>
                )}
            </div>

            <div>
                <label htmlFor="categoria"
                    className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
                    Categoría
                </label>
                <select 
                    id="categoria" 
                    defaultValue=""
                    {...register("categoria")}
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500"
                >
                    <option value="" disabled>Seleccioná una categoría</option>
                    {categorias.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.nombre}
                        </option>
                    ))}
                </select>
                {errors.categoria && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.categoria.message}
                </p>
                )}
            </div>

            <div>
                <label htmlFor="marca"
                    className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-200">
                    Marca
                </label>
                <select 
                    id="marca" 
                    defaultValue=""
                    {...register("marca")}
                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-300 text-gray-900 rounded-xl transition-colors duration-200 hover:border-orange-400 focus:bg-white focus:outline-none focus:border-orange-600 dark:bg-gray-700/50 dark:border-gray-600 dark:text-white dark:hover:border-orange-500 dark:focus:bg-gray-700 dark:focus:border-orange-500"
                >
                    <option value="" disabled>Seleccioná una marca</option>
                    {marcas.map((marca) => (
                        <option key={marca.id} value={marca.id}>
                            {marca.nombre}
                        </option>
                    ))}
                </select>
                {errors.marca && (
                <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.marca.message}
                </p>
                )}
            </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-2 px-4 bg-orange-500 text-white rounded hover:bg-orange-600 disabled:opacity-50"
      >
        {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
      </button>
    </form>
  );
}