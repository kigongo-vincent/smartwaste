import { Route, Routes } from "react-router"
import Landing from "../pages/admin/Landing"
import Reports from "../pages/admin/Reports"
import NotFound from "../pages/base/NotFound"
import DashboardLayout, { LinkI } from "../components/base/DashboardLayout"
import ProtectedRoute from "../components/base/ProtectedRoute"
import Lineicons from "@lineiconshq/react-lineicons"
import { Home2Solid, PhoneSolid } from "@lineiconshq/free-icons"



export const Adminlinks: LinkI[] = [
    {
        label: "dashboard",
        path: "/admin",
        icon: <Lineicons icon={Home2Solid} />
    },
    {
        label: "reports",
        path: "/admin/reports",
        icon: <Lineicons icon={PhoneSolid} />
    },
]
const admin = () => {


    return (
        <ProtectedRoute requiredRole="admin">
            <DashboardLayout links={Adminlinks}>
                <Routes>
                    <Route path="/" Component={Landing} />
                    <Route path="/reports" Component={Reports} />
                    <Route path="/*" Component={NotFound} />
                </Routes>
            </DashboardLayout>
        </ProtectedRoute>
    )
}

export default admin