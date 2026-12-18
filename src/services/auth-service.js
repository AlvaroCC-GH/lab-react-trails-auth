import { api, privateRequest } from "./api";

export async function login(values) {
  // TODO 2.1: Envía los valores con api.post y devuelve response.data.
  const response = await api.post("/login", values)
  return response.data
}

export async function register(values) {
  // TODO 2.1: Haz lo mismo con el endpoint de registro.
  const response = await api.post("/register", values)
  return response.data
}

export async function logout(session) {
  // TODO 5.2: Usa privateRequest para enviar POST /logout.
  return await privateRequest(
    {
      method: "POST",
      url: "/logout"
    },
    session
  )
}
