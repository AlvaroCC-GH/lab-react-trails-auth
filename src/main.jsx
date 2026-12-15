import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./app";

const root = createRoot(document.getElementById("root"));
async function start() {
  if (import.meta.env.DEV) {
    const { worker } = await import("./mocks/browser");
    await worker.start({ onUnhandledRequest: "bypass" });
  }
  root.render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );
}
start().catch((error) => {
  console.error(error);
  root.render(
    <p role="alert">
      No se pudo iniciar MSW. Usa localhost y revisa la consola.
    </p>,
  );
});
