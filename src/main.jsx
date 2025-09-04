import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store, persistor  } from "./redux/store/index.js";
import App from "./App.jsx";
import "./index.css";
import "./App.css";
import { PersistGate } from "redux-persist/integration/react";
import { FluentProvider, webLightTheme } from '@fluentui/react-components';


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <FluentProvider theme={webLightTheme}>
          <App />
        </FluentProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
