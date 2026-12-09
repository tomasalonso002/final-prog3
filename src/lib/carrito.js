import { Carter_One } from "next/font/google";

//clave para guardar el carrito en la local storage
const CART_KEY = "carrito_productos"


// Obtiene los productos guardados en el carrito.
export function getCarrito(){

      // Verifica si estamos del lado del servidor.
      // En Next.js, window no existe en el servidor.
      // Si no existe, devuelve un array vacío.
    if (typeof window === "undefined") return []

    try{
         // Obtiene los datos del carrito desde localStorage.
        const data = localStorage.getItem(CART_KEY)

        // Si existen datos, los convierte de JSON a un objeto JavaScript.
        // Si no existen, devuelve un array vacío.
        return data ? JSON.parse(data):[]
    
    
    }catch{
        // Si ocurre algún error al leer o convertir los datos,
        // devuelve un array vacío para evitar que la aplicación falle.
        return [];
    }
}

// Agrega un producto al carrito.

export function addProductoCarrito(producto){
    const productoId = producto?.id ?? producto?.id_producto ?? producto?.pk;
    if (!productoId) {
        console.error("Producto sin ID válido:", producto);
        return getCarrito();
    }

    const carrito = getCarrito()

      // Busca si el producto que queremos agregar ya existe.
     // Compara el ID del producto con los ID de los elementos del carrito.
    const existente = carrito.find((items)=> items.id === producto.id)
    let nuevoCarrito 
    if (existente){
        nuevoCarrito = carrito.map((item)=>
        // Si encuentra el producto que queremos agregar,
        // crea una copia del objeto y aumenta su cantidad en 1.
        item.id == producto.id
        ? {...item, cantidad: item.cantidad+1}
        // Si es otro producto, lo deja sin modificaciones.
        :item
        )
    }else{
        // Si el producto todavía no existe en el carrito,
        // crea un nuevo array agregando el producto al final.
        nuevoCarrito=[
            ...carrito,

            //Guarda solamente los datos que necesitamos del producto

            {
                id: producto.id,
                nombre: producto.nombre,
                precio: Number(producto.precio_lista),
                imagen_url: producto.imagen_url,
                cantidad: 1
            }
        ]
    }
    localStorage.setItem(CART_KEY, JSON.stringify(nuevoCarrito))
    return nuevoCarrito
    }

//Elimina el producto del carritu utilizando su ID

export function removeProductoCarrito(id){
    const nuevoCarrito= getCarrito().filter((item)=> item.id !== id)

    localStorage.setItem(CART_KEY, JSON.stringify(nuevoCarrito))
}

export function clearCarrito(){
    localStorage.removeItem(CART_KEY)
}
