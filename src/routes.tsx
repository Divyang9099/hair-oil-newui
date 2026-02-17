import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import OurStory from './pages/OurStory';
import Ingredients from './pages/Ingredients';
import Wishlist from './pages/Wishlist';
import AdminDashboard from './pages/admin/Dashboard';

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Home /> },
            { path: "shop", element: <Shop /> },
            { path: "product/:slug", element: <ProductDetail /> },
            { path: "cart", element: <Cart /> },
            { path: "wishlist", element: <Wishlist /> },
            { path: "checkout", element: <Checkout /> },
            { path: "login", element: <Login /> },
            { path: "register", element: <Register /> },
            { path: "our-story", element: <OurStory /> },
            { path: "ingredients", element: <Ingredients /> },
            { path: "admin", element: <AdminDashboard /> },
        ]
    }
]);

export default function Routes() {
    return <RouterProvider router={router} />;
}
