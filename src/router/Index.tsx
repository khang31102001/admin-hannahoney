
import AdminLayout from "@/pages/layout/AdminLayout";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "@/pages/Dashboard/Dashboard";
import BlogManagement from "@/pages/Blogs/BlogManagement";
import ProductManagement from "@/pages/Products/ProductManagement";
import UserManagement from "@/pages/Users/UserManagement";
import IndexLoginPage from "@/pages/Index";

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
                    { path: 'users', element: <UserManagement/> },
                ]
            }
        ]
    }
]);

export default router;