import { render } from "@solidjs/web";
import App from "./App";
import "./styles.css";

const root = document.getElementById("app");

if (!root) {
  throw new Error("App root element (#app) was not found.");
}

render(() => <App />, root);
