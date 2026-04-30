import Lineicons from "@lineiconshq/react-lineicons"
import Logo from "../../assets/logo-h.png"
import { useNavigate } from "react-router"
import { Bell1Solid, PowerButtonSolid } from "@lineiconshq/free-icons"
import { useUserStore } from "../../store/AuthStore"

const Navbar = () => {

    const navigate = useNavigate()
    const { user, logout } = useUserStore()

    const handleLogout = () => {
        logout()
        navigate("/")
    }

    return (
        <div className="border items-center flex px-10 justify-between  border-text/10 h-[7vh]">
            <img src={Logo} className="h-18" />

            <div className="flex items-center gap-6">
                {/* <button onClick={() => navigate("/extras/notifications")} className=' relative items-center justify-center'> */}

                {/* <Lineicons icon={Bell1Solid} size={25} /> */}

                {/* badge  */}
                {/* <div className='h-2 w-2 rounded-full bg-red-500 absolute top-0 right-0' /> */}

                {/* </button> */}
                <p>hi, <span className="text-primary">{user?.email || 'user'}</span></p>
                {!user?.photo || user.photo === "" ? (
                    <div className="flex items-center justify-center rounded-full h-10 w-10 min-h-10 min-w-10 max-h-10 max-w-10 bg-primary text-white font-semibold text-lg shrink-0">
                        {user?.email?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                ) : (
                    <img src={user.photo} className="rounded-full h-10 w-10 min-h-10 min-w-10 max-h-10 max-w-10 object-cover shrink-0" alt="" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                )}
                <button onClick={handleLogout}>
                    <Lineicons icon={PowerButtonSolid} />
                </button>
            </div>
        </div>
    )
}

export default Navbar