import axios from "axios";
export const api = axios.create({ baseURL: "/api" });

export async function privateRequest(config, { token, onUnauthorized }) {
  // TODO 4.1: Añade config.headers con Authorization y el token en formato Bearer.
  config.headers = {
    ...config.headers,
    Authorization: `Bearer ${token}`
  }

  try {
    const response = await api.request(config);
    return response.data;
  } catch (error) {
    // TODO 6: Si el estado HTTP es 401, llama a onUnauthorized(). Mantén el throw.
    if (error.response.status === 401) {
      onUnauthorized()
    }

    throw error;
  }
}
