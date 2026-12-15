// Solo datos ficticios. Al recargar se reinicia la API simulada.
export const users = [
  { name: "Alex", email: "demo@example.com", password: "123456" },
];
export const sessions = new Set();
export function createSession() {
  const token = crypto.randomUUID();
  sessions.add(token);
  return token;
}
