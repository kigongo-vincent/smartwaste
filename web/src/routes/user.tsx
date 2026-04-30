import { Route, Routes } from "react-router"
import Profile from "../pages/admin/Profile"
import Settings from "../pages/admin/Settings"
import NotFound from "../pages/base/NotFound"
import DashboardLayout, { LinkI } from "../components/base/DashboardLayout"
import { User4Solid, Gear1Solid } from "@lineiconshq/free-icons"
import Lineicons from "@lineiconshq/react-lineicons"
import { Adminlinks } from "./admin"

export const UserLinks: LinkI[] = [
    {
        label: "Profile",
        path: "/user/profile",
        icon: <Lineicons icon={User4Solid} />
    },
    {
        label: "Setting",
        path: "/user/settings",
        icon: <Lineicons icon={Gear1Solid} />
    },
]

const user = () => {
    return (
        <DashboardLayout links={Adminlinks}>

            <Routes>
                <Route path="/profile" Component={Profile} />
                <Route path="/settings" Component={Settings} />
                <Route path="/*" Component={NotFound} />
            </Routes>
        </DashboardLayout>
    )
}

export default user