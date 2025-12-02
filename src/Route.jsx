import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import App from "./App";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Service from "./pages/Service";
import Products from "./pages/Products";
import NotFound from "./pages/NotFound";
import Clock from "./content/Clock";
import Login from "./content/Login";
import Register from "./content/Register";

const router = createBrowserRouter([
    {
        path:"/",
        element:<App />,
        children:[
            {
                path:"",
                index:true,
                element: <Home/>
            },
            {
                path:"/about",
                element:<About/>
            },
            {
                path:"/contact",
                element:<Contact />
            },
            {
                path:"/service",
                element:<Service />
            },
            {
                path:"/product",
                element:<Products/>
            },
            {
                path:"/clock",
                element:<Clock />
            },
            {
                path:"/login",
                element:<Login />
            },
            {
                path:"/register",
                element:<Register />
            }
        ]
    },
    {
        path:"*",
        element:<NotFound/>
    }
]);

export default router;