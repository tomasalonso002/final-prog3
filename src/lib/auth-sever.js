import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getToken() {
  return (await cookies()).get("access")?.value;
}

function isTokenExpired(token) {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString("utf-8")
    );
    // exp viene en segundos y Date.now() en milisegundos
    return !payload.exp || Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
}

export async function requireToken() {
  const token = await getToken();
  if (!token || isTokenExpired(token)) {
    redirect("/login"); // <-- Cambia "/login" si tu ruta de inicio auth es otra
  }
  return token;
}

// Decodifica el JWT para leer el grupo (Cliente / Vendedor)
export async function getUser() {
  const token = await getToken();
  if (!token) return null; // No está logueado

  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString("utf-8")
    );
    return payload; // Devuelve el objeto con user_id, username, grupo
  } catch {
    return null;
  }
}