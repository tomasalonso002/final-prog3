import { getClientes } from "@/lib/api"

import Link from "next/link"
import ListadoClientes from "../components/ListadoClientes"


export default async function ClientesPage() {

   const clientes = await getClientes()

   
  return (
    <ListadoClientes clientes={clientes}/>
    )}