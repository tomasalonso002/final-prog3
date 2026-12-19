import "server-only";
import { getToken } from "./auth-sever";
import { redirect } from "next/navigation";


export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const ENDPOINTS = {
  // Authentication
  login: "api/token/",
  refresh: "api/token/refresh/",

  // Usuarios
  cliente: "api/usuarios/cliente/",
  clienteGet: "api/usuarios/cliente-get/",
  vendedor: "api/usuarios/vendedor/",
  vendedorGet: "api/usuarios/vendedor-get/",
  listaDeseos: "api/usuarios/lista-deseos/",
  listaDeseosGet: "api/usuarios/lista-deseos-get/",

  // Catalogo
  categorias: "api/catalogo/categoria/",
  categoriasGet: "api/catalogo/categoria-get/",
  marcas: "api/catalogo/marca/",
  marcasGet: "api/catalogo/marca-get/",
  productos: "api/catalogo/producto/",
  productosGet: "api/catalogo/producto-get/",

  // Ventas
  venta: "api/ventas/venta/",
  ventaGet: "api/ventas/venta-get/",
  detalleVenta: "api/ventas/detalle-venta/",
  detalleVentaGet: "api/ventas/detalle-venta-get/",
};

async function authHeaders(extra = {}) {
  const token = await getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}
// Redirige a /login si el token venció (excepto cuando se está intentando iniciar sesión)
function checkUnauthorized(res, path) {
  if (res.status === 401 && path !== ENDPOINTS.login) {
    redirect("/login");
  }
}

// GET para un solo registro por ID (Detail)
async function retrieve(path, id) {
  const res = await fetch(`${API_URL}${path}${id}/`, {
    headers: await authHeaders(),
    cache: "no-store",
  });

  checkUnauthorized(res, path);
  if (res.status === 404) return null; // Si no existe, devolvemos null limpiamente
  if (!res.ok) throw new Error(`Error ${res.status} al obtener detalle en ${path}`);
  
  return res.json();
}


// GET con soporte automático de paginación DRF
async function list(path) {
  const headers = await authHeaders();
  let page = 1;
  let all = [];

  while (true) {
    const res = await fetch(`${API_URL}${path}?page=${page}`, {
      headers,
      cache: "no-store",
    });
    checkUnauthorized(res, path);
    if (!res.ok) throw new Error(`La API respondió ${res.status} en ${path}`);
    const data = await res.json();

    if (Array.isArray(data)) return data;
    all = all.concat(data.results ?? []);
    if (!data.next) return all;
    page += 1;
  }
}

// POST estándar para crear registros
async function create(path, body) {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(body),
  });
  checkUnauthorized(res, path);
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.log("DETALLE DEL 400 DE DJANGO:", errorData);
    const mensaje = Object.entries(errorData)
      .map(([campo, errores]) => `${campo}: ${Array.isArray(errores) ? errores.join(", ") : errores}`)
      .join(" | ");

    throw new Error(mensaje || `Error ${res.status} al crear en ${path}`);
  }

  return res.json();
}

// PATCH estándar para editar registros
async function update(path, id, body) {
  const res = await fetch(`${API_URL}${path}${id}/`, {
    method: "PATCH",
    headers: await authHeaders(),
    body: JSON.stringify(body),
  });
  checkUnauthorized(res, path);
  if (!res.ok) throw new Error(`Error ${res.status} al actualizar en ${path}`);
  return res.json();
}

// POST para @action(detail=True, methods=['post']) como eliminado_logico
async function postAction(path, id, actionName, body = {}) {
  const res = await fetch(`${API_URL}${path}${id}/${actionName}/`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(body),
  });
  checkUnauthorized(res, path);
  if (!res.ok) throw new Error(`Error ${res.status} en ${actionName}`);
  return res.json();
}

// Auth
export const loginUsuario = (credenciales) => create(ENDPOINTS.login, credenciales);
export const createCliente = (data) => create(ENDPOINTS.cliente, data);

// Lista de deseos
export const addListaDeseos = (productoId) => create(ENDPOINTS.listaDeseos, { producto: productoId });
export const getListaDeseos = () => list(ENDPOINTS.listaDeseosGet);
export const removeListaDeseos = (productoId) => postAction(ENDPOINTS.listaDeseos, productoId, "eliminado_logico");

// Productos
export const getProductos = () => list(ENDPOINTS.productosGet);
export const getProductoById = (id) => retrieve(ENDPOINTS.productosGet, id);
export const postProducto = (data) => create(ENDPOINTS.productos, data)
export const removeProducto = (productoId)=> postAction(ENDPOINTS.productos, productoId, "eliminado_logico")
export const updateProducto = (productoId, data) =>update(ENDPOINTS.productos, productoId, data)

// Marcas
export const getMarcas = () => list(ENDPOINTS.marcasGet)

// Categorias
export const getCategorias = () => list(ENDPOINTS.categoriasGet)

//Clientes
export const getClientes = () => list(ENDPOINTS.clienteGet)
export const getClienteById = (id)=> retrieve(ENDPOINTS.clienteGet, id)

//Ventas
export const getVentas = ()=> list(ENDPOINTS.ventaGet)
export const getDetalleVenta = () => list(ENDPOINTS.detalleVentaGet)
export const postVenta = (data) => create(ENDPOINTS.venta, data)
export const postDetalleVenta = (data) => create(ENDPOINTS.detalleVenta, data)
export const updateVenta = (ventaId, data)=>update(ENDPOINTS.venta, ventaId, data)