
import AdminLayout from "@/pages/layout/AdminLayout";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "@/pages/Dashboard/Dashboard";
import BlogManagement from "@/pages/Blogs/BlogManagement";
import ProductManagement from "@/pages/Products/ProductManagement";

import IndexLoginPage from "@/pages/Index";
import UsersPage from "@/pages/Users/UserPage";

const router = createBrowserRouter([
    {
        path: '/', // login page
        element: <IndexLoginPage />


    },
    {
        path: '/admin',
        element: <ProtectedRoute />,
        children: [
            {
                element: <AdminLayout />,
                children: [
                    { path: 'dashboard', element: <Dashboard/> },
                    { path: 'products', element: <ProductManagement/> },
                    { path: 'blogs', element: <BlogManagement/> },
                    { path: 'users', element: <UsersPage/> },
                ]
            }
        ]
    }
]);

export default router;