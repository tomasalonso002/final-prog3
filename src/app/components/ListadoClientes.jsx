
import Link from "next/link";

export default  function ListadoClientes(clientes){
    return(
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
        {!clientes || clientes.length === 0 ? (
            <p className="p-6 text-center text-sm text-body">
                No hay clientes registrados.
            </p>
        ):(

            <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                <tr>
                    <th scope="col" className="px-6 py-3 font-medium">
                        Username
                    </th>
                    <th scope="col" className="px-6 py-3 font-medium">
                        Nombre
                    </th>
                    <th scope="col" className="px-6 py-3 font-medium">
                        Apellido
                    </th>
                    <th scope="col" className="px-6 py-3 font-medium">
                        Email
                    </th>
                    <th scope="col" className="px-6 py-3 font-medium">
                        Telefono
                    </th>
                    <th scope="col" className="px-6 py-3 font-medium">
                        Compras
                    </th>
                </tr>
            </thead>
            <tbody>
                 {clientes?.clientes?.map((cliente)=>
                <tr key={cliente.id} className="bg-neutral-primary ">
                    <th scope="row" className="px-6 py-4 font-medium text-heading whitespace-nowrap">
                        {cliente.username}
                    </th>
                    <td className="px-6 py-4">
                       {cliente.first_name}
                    </td>
                    <td className="px-6 py-4">
                        {cliente.last_name}
                    </td>
                    <td className="px-6 py-4">
                        {cliente.email}
                    </td>
                    <td className="px-6 py-4">
                        {cliente.telefono}
                    </td>
                    <td className="px-6 py-4">
                    <Link href={`/clientes/compras/${cliente.id}`}>
                        Compras Realizadas
                    </Link>
                    </td>
                </tr>
                 )}
            </tbody>
        </table>
        )}
    </div>
)}