import { Route, Routes } from "react-router"
import NotFound from "../pages/base/NotFound"
import Login from "../pages/auth/Login"


const auth = () => {
    return (
        <Routes>
            <Route path="/login" Component={Login} />
            <Route path="/*" Component={NotFound} />
        </Routes>
    )
}

export default auth