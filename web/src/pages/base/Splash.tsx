import { AnimatePresence, motion } from "framer-motion"
import Logo from "../../assets/logo.png"
import { useEffect } from "react"
import { useNavigate } from "react-router"

const Splash = () => {

    const navigate = useNavigate()

    useEffect(() => {
        const handler = () => { navigate("/auth/login") }
        const timeout = setTimeout(handler, 1000)
        return () => clearTimeout(timeout)
    }, [])

    return (
        <div className="flex flex-col items-center  justify-between py-8 h-screen">
            <div />
            <AnimatePresence mode="wait">
                <motion.img
                    initial={{ y: 45, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 45, opacity: 0 }}
                    src={Logo} alt="" className="h-24" />
            </AnimatePresence>
            <p className="text-sm opacity-50">All right reserved &copy; {new Date()?.toUTCString()}</p>
        </div>
    )
}

export default Splash