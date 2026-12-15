import { privateRequest } from "./api";
export function listTrails(session) {
  return privateRequest({ method: "get", url: "/trails" }, session);
}
export function getTrail(id, session) {
  return privateRequest({ method: "get", url: "/trails/" + id }, session);
}
