# LAB | React Trail Explorer · Authentication & MSW

**Individual · 120 minutos · M2 W5 D2**

Ahora cualquiera puede abrir una ficha de senderismo. Tu misión es conseguir que solo las personas con sesión puedan ver las rutas, incluso si conocen la URL o hacen la petición directamente a la API.

La interfaz, los formularios controlados y el arranque de Mock Service Worker (MSW) están preparados. Trabaja en los `TODO` de `src`. Sustituye las respuestas provisionales y los `throw new Error(...)` a medida que avances.

## 0. Explora la app · 5 min

Haz un fork, clona **tu fork** y abre la carpeta del proyecto. Usa Node 22.16 o posterior y npm.

```sh
npm install
npm run dev
```

Abre la URL de localhost que muestra Vite. Pulsa **△ Trail Explorer** y entra en una ficha. En DevTools → Network filtra por `/api` y busca las peticiones a `/api/trails`. MSW arranca antes de React en desarrollo. No necesitas un servidor ni ejecutar msw init.

- Cuenta de prueba **demo@example.com** con contraseña **123456**. Usa solo datos inventados.
- Al principio, enviar el formulario muestra un aviso y los handlers pendientes devuelven 501. Es normal.
- Tanto React como la API simulada guardan la sesión en memoria. Al recargar se reinician las cuentas y los tokens. Usa los enlaces de la app para navegar con sesión.
- Las fotos ilustrativas de [Unsplash](https://unsplash.com/s/photos/hiking-trail) requieren conexión. Las rutas y sus datos son ficticios.

## Contrato de la API

Axios ya tiene `baseURL: "/api"`. En los servicios usa, por ejemplo, `/login`. En MSW verás la ruta completa `/api/login`.

| Petición | Entrada | Éxito | Errores |
| --- | --- | --- | --- |
| POST /api/login | email, password | 200 · `{ accessToken }` | 400, 401 |
| POST /api/register | name, email, password | 201 · `{ accessToken }` | 400, 409 |
| GET /api/trails | Bearer | 200 · array de rutas | 401 |
| GET /api/trails/:id | Bearer | 200 · una ruta | 401, 404 |
| POST /api/logout | Bearer | 204 · sin cuerpo | 401 |

Los errores devuelven `{ message }`. Usa la función `error(status, message)` que ya tienes.

## 1. Programa la API simulada · 25 min

En [handlers.js](src/mocks/handlers.js), completa **1.1** y **1.2**. Consulta [users.js](src/mocks/users.js) para ver cómo se guardan las cuentas. Cada llamada a `createSession()` genera un token, lo añade a `sessions` y lo devuelve.

1. Lee el cuerpo con `await request.json()`. Si falta algún campo obligatorio, devuelve 400.
2. En el login, busca una cuenta que coincida en correo y contraseña. Si falla, devuelve 401.
3. En el registro, rechaza un correo repetido con 409. Añade la nueva cuenta al array.
4. Si todo va bien, crea una sesión y responde con `HttpResponse.json` y el estado de la tabla. Devuelve únicamente el token dentro de un objeto.

**Comprueba** el handler desde la consola del navegador en la pestaña de la app. Importa la instancia de Axios que ya usa el proyecto y envía las credenciales como objeto. Si recargas la página, vuelve a ejecutar la línea del import.

```js
const { api } = await import("/src/services/api.js")

try {
  const response = await api.post("/login", {
    email: "demo@example.com",
    password: "123456"
  })
  console.log(response.status, response.data)
} catch (error) {
  console.log(error.response?.status, error.response?.data)
}
```

Cambia la contraseña y repite el bloque `try/catch`. Axios rechaza la promesa cuando recibe un 401. Comprueba el estado y el mensaje en la consola.

## 2. Conecta los formularios · 20 min

En [auth-service.js](src/services/auth-service.js) completa **2.1**. Envía los valores con Axios y devuelve el JSON de cada respuesta. El [formulario](src/components/auth-form.jsx) ya llama al servicio y pasa su resultado a `onSuccess`.

En [App](src/app.jsx) completa **2.2**. Guarda el token recibido con el setter de `useState`. Fíjate en cómo cambia la ruta de login cuando existe el token.

**Comprueba** que una contraseña incorrecta muestra un mensaje en el formulario. Registra una cuenta nueva y verifica que ves el catálogo y el botón de cerrar sesión. Recarga para volver al estado inicial.

## 3. Protege las pantallas · 15 min

En [PrivateRoute](src/components/private-route.jsx), completa **3**. Revisa en App qué rutas cuelgan de este componente. Usa `Navigate` con `replace` si falta el token y `Outlet` cuando hay sesión.

**Comprueba** que al escribir directamente `/trails/1` en la barra del navegador acabas en `/login` sin solicitar la ficha. Inicia sesión y accede desde el listado.

## 4. Protege los datos · 20 min

En la consola, usa la misma instancia de Axios para pedir las rutas directamente, sin pasar por `privateRequest`. Si has recargado la página, repite el import de la iteración 1.

```js
try {
  const response = await api.get("/trails")
  console.log(response.status)
} catch (error) {
  console.log(error.response?.status)
}
```

¿Por qué sigue devolviendo 200 aunque hayas protegido las pantallas?

- **4.1** En [api.js](src/services/api.js), añade a las peticiones privadas la cabecera `Authorization: Bearer <token>`. Sustituye `<token>` por el valor de la sesión. Respeta el espacio después de Bearer.
- **4.2** En [handlers.js](src/mocks/handlers.js), lee la cabecera con `request.headers.get("Authorization")`. Comprueba el prefijo, extrae el token y usa `sessions.has(token)`. Devuelve null si alguna comprobación falla.
- **4.3** Aplica la comprobación al listado y al detalle. Devuelve 401 antes de acceder a los datos si el token no es válido.

**Comprueba** que la llamada directa a `api.get` devuelve 401 incluso con sesión iniciada. En Network compara esa petición con la que hace el listado a través de `privateRequest`. Solo la del listado debería incluir el Bearer y recibir 200. Login y registro son públicos.

## 5. Cierra la sesión · 15 min

1. **5.1** En el handler de logout, valida el token, revócalo con `sessions.delete(token)` y devuelve `new HttpResponse(null, { status: 204 })`.
2. **5.2** En el servicio de autenticación, envía el POST con `privateRequest`. Tienes ejemplos de uso en [trails-service.js](src/services/trails-service.js).
3. **5.3** En App, completa `clearSession` para dejar el token a null. En `handleLogout`, espera a que termine el servicio antes de limpiar la sesión.

**Comprueba** que ves el 204 y vuelves al login. Pulsa Atrás y verifica que la ficha sigue protegida. Entra otra vez con la misma cuenta sin recargar.

## 6. Gestiona una sesión caducada · 15 min

En [api.js](src/services/api.js) completa **6**. Dentro del catch, consulta `error.response?.status`. Ante un 401 privado, ejecuta `onUnauthorized()`. Sigue propagando el error con `throw error`. En App puedes ver qué función recibe ese nombre.

**Comprueba** el recorrido desde el catálogo. Pulsa **Simular sesión caducada**. El botón borra las sesiones del mock y conserva el token en React. Abre una ficha sin recargar. Busca su 401 en Network y comprueba que vuelves al login. Si la contraseña es incorrecta, el formulario debe seguir mostrando el error.

## 7. Revisión y entrega · 5 min

- [ ] Puedo registrarme, cerrar sesión y volver a entrar.
- [ ] Un correo duplicado da 409 y unas credenciales incorrectas dan 401.
- [ ] Sin sesión no puedo ver las pantallas privadas ni obtener sus datos.
- [ ] El listado, la ficha y el logout llevan Bearer.
- [ ] Tras caducar la sesión vuelvo al login y puedo empezar otra sesión.

Ejecuta `npm run lint` y `npm run build`. Al principio verás avisos de variables sin usar y un catch pendiente de completar. Revísalos al terminar. Usa `npm run dev` para probar MSW.

Haz commit, sube los cambios a tu fork y entrega su URL en la plataforma.
