import {StrictMode, Suspense} from "react";
import {createRoot} from "react-dom/client";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import {routes} from "./routes";
import Loader from "./Components/Loader";
import "./index.css";

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Suspense fallback={<Loader/>}>
            <RouterProvider router={router}/>
        </Suspense>
    </StrictMode>
);
