import { http, HttpResponse } from "msw";
import { trails } from "./trails";
import { sessions, users, createSession } from "./users";

function error(status, message) {
  return HttpResponse.json({ message }, { status });
}

function validToken(request) {
  // TODO 4.2: Lee Authorization, comprueba el prefijo "Bearer " y busca el token en sessions.
  const authorization = request.headers.get("Authorization")
  console.log("Authorization:", authorization)

  if (!authorization || !authorization.startsWith("Bearer ")) {
    console.log("ERROR: Invalid authorization format")
    return null
  }
  // Devuelve el token si existe y null si falta o es inválido.
  const token = authorization.slice(7)

  console.log("Received token:", token)
  console.log("Ative sessions:", [...sessions])
  console.log("Token exists:", sessions.has(token))


  if (!sessions.has(token)) {
    console.log("ERROR: Token not found")
    return null
  }

  return token;
}

export const handlers = [
  http.post("/api/login", async ({ request }) => {
    // TODO 1.1: Lee el JSON. Faltan campos → 400. Credenciales incorrectas → 401.
    const { email, password } = await request.json()

    if (!email || !password) {
      return error(400, "Email and password required")
    }
    // Si coinciden con un usuario, devuelve { accessToken } usando createSession().
    const user = users.find((user) => {
      return user.email === email && user.password === password
    })

    if (!user) {
      return error(401, "Incorrect credentials")
    }

    const accessToken = createSession()

    return HttpResponse.json({ accessToken }, { status: 200})
   
  }),
  http.post("/api/register", async ({ request }) => {
    // TODO 1.2: Lee name, email y password. Faltan campos → 400. Email repetido → 409.
    const { name, email, password } = await request.json()

    if (!name || !email || !password) {
      return error(400, "All fields are mandatory")
    }

    const existingUser = users.find((user) => {
      return user.email === email
    })

    if (existingUser) {
      return error(409, "This email is already registered")
    }
    // Añade el usuario y devuelve { accessToken } con estado 201.
     users.push({ name, email, password })

    const accessToken = createSession()
    return HttpResponse.json({ accessToken }, { status: 201 })
    
  }),
  http.get("/api/trails", ({ request }) => {
    // TODO 4.3: Si validToken(request) falla, devuelve un 401 antes de enviar datos.
    if (!validToken(request)) {
      return error(401, "Unauthorized")
    }

    return HttpResponse.json(trails);
  }),
  http.get("/api/trails/:id", ({ request, params }) => {
    // TODO 4.3: Protege también la ficha antes de buscar la ruta.
    if (!validToken(request)) {
      return error(401, "Unauthorized")
    }

    const trail = trails.find((trail) => trail.id === params.id);
    return trail 
    ? HttpResponse.json(trail) 
    : error(404, "Ruta no encontrada");
  }),
  http.post("/api/logout", ({ request }) => {
    // TODO 5.1: Comprueba el token (401), elimínalo de sessions y responde 204 sin cuerpo.
    const token = validToken(request)

    if (!token) {
      return error(401, "Unauthorized")
    }

    sessions.delete(token)

    return new HttpResponse(null, { status: 204 });
  }),

  // Herramienta de clase. React conserva su token hasta la siguiente petición.
  http.post("/api/demo/expire", () => {
    sessions.clear();
    return new HttpResponse(null, { status: 204 });
  }),
];
