import { RouterProvider } from "react-router";
import { router } from "./routes";
import AppProviders from "./AppProviders";
import "./styles/styles.css";

function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}

export default App;
