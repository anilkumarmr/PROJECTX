import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
// import Routes from "./components/routes";
import AppRoutes from "./components/routes/routes";
import "./App.css";
import store, { persistor } from "./store";

import { AuthProvider } from "./contexts/AuthProvider";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
