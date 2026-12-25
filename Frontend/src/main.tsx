import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import Providers from "./providers/Providers";
// import ServerGate from "./components/server/ServerGate";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/*turn of while dev mode*/}
    {/* <ServerGate>  */}
      <Providers>
        <App />
      </Providers>
    {/* </ServerGate> */}
  </StrictMode>,
);
