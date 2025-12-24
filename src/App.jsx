import { BrowserRouter } from "react-router-dom";
import { LocalStorageProvider } from "./Context/LocalStorageContext";
import { LayoutProvider } from "./Context/LayoutContext";
import AppRoutes from "./Routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      <LocalStorageProvider>
        <LayoutProvider>
          <AppRoutes />
        </LayoutProvider>
      </LocalStorageProvider>
    </BrowserRouter>
  );
}

export default App;
