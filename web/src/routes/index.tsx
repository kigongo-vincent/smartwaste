import { Route, Routes } from "react-router"
import Splash from "../pages/base/Splash"
import admin from "./admin"
import user from "./user"
import auth from "./auth"
import NotFound from "../pages/base/NotFound"


const index = () => {
    return (
        <Routes>
            <Route path="/" Component={Splash} />
            <Route path="admin/*" Component={admin} />
            <Route path="user/*" Component={user} />
            <Route path="/auth/*" Component={auth} />
            <Route path="/*" Component={NotFound} />
        </Routes>
    )
}

export default index