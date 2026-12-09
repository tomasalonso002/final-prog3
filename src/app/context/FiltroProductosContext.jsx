"use client"

import { createContext, useContext, useState } from "react"

const FiltroProductosContext = createContext()
export function FiltroProductosProvider({children}){
    const [categoriaSeleccionada, setCategoriaSeleccionada ]=useState(null)
    const [marcaSeleccionada, setMarcaSeleccionada]=useState(null)

    const toggleCategoria = (id)=>{
        setCategoriaSeleccionada((prev)=>(prev === id ? null: id))
    }
        const toggleMarca = (id)=>{
        setMarcaSeleccionada((prev)=>(prev === id ? null: id))
    }

    const limpiarFiltro=()=>{
        setCategoriaSeleccionada(null)
        setMarcaSeleccionada(null)
    }

    return(
        <FiltroProductosContext.Provider
        value={{
            categoriaSeleccionada,
            marcaSeleccionada,
            toggleCategoria,
            toggleMarca,
            limpiarFiltro,
        }}>
            {children}
        </FiltroProductosContext.Provider>
    )
}
export const useFiltroProductos=()=> useContext(FiltroProductosContext)