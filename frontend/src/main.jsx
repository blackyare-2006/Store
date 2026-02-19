import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./pages/Home.jsx"
import About from "./components/About.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Contant from "./components/Contant.jsx";
import store from "./redux/store/store.js";
import {Provider} from 'react-redux'
import Product from "./components/Product.jsx";
import Cart from "./pages/Cart.jsx";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/About", element: <About/>
      },
      {
        path: "/Contant", element: <Contant/>
      },
      {
        path: "/Product", element: <Product/>
      },
      {path: "/Cart", element: <Cart/>}
    ],
  },
]);

const persist = persistStore(store)

createRoot(document.getElementById("root")).render(
  <StrictMode>

    <PersistGate persistor={persist}>


    <Provider store={store}>

    <RouterProvider router={router} />
    </Provider>
    </PersistGate>
  </StrictMode>
);