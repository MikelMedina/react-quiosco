import { Navigate, Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import { useAuth } from "../hooks/useAuth";

export default function AdminLayout() {
    
    // useAuth({middleware: 'admin'})

    const {user, error} = useAuth({middleware: 'admin'})
    
    if(error) return <Navigate to={'/'} replace />
    if (!user) return <p>Comprobando sesión...</p>
    if(!user.admin) return <Navigate to={'/'} replace />
 
    console.log(user.admin)

    return (
        <div className="md:flex ">
            <AdminSidebar />

            <main className="flex-1 h-screen overflow-y-scroll bg-gray-100 p-3">
                <Outlet/>
            </main>


        </div>
    )
}
