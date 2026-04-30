import React, { useState } from 'react'
import Logo from "../../assets/logo-h.png"
import Input from '../../components/base/Input'
import Button from '../../components/base/Button'
import Lineicons from '@lineiconshq/react-lineicons'
import { ArrowRightSolid } from '@lineiconshq/free-icons'
import { Post } from '../../api'
import { UserI } from '../admin/Reports'
import { useUserStore } from '../../store/AuthStore'
import { useNavigate } from 'react-router'
const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    // const [setError] = useState("")
    const { setAuth } = useUserStore()
    const navigate = useNavigate()

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault()
        try {
            setLoading(true)
            const { data, msg, status } = await Post<Partial<UserI>, { user: UserI, token: string }>("auth/login", { email, password })

            if (status != 200) {
                // setError(msg)
                alert(msg)
                return
            }

            if (data?.user?.role != "admin") {
                alert("user not allowed")
                return
            }

            setAuth({ user: data.user, token: data.token })
            navigate("/admin")

        } catch (error) {
            // setError("failed")
        } finally {
            setLoading(false)
        }

    }

    return (
        <div className='flex h-screen overflow-hidden'>

            <div className="w-[40%] relative bg-[url(https://images.pexels.com/photos/2768961/pexels-photo-2768961.jpeg)] bg-center bg-cover h-full">
                <div className="bg-black/70 absolute left-0 top-0 h-full w-full"></div>
            </div>

            <div className="flex-1 flex w-full flex-col  justify-between items-start p-10">

                <img src={Logo} className='h-[6vh]   object-contain' />

                <div className=' w-[45%] self-center'>
                    <p className='font-black text-2xl'>Welcome back!</p>
                    <p className='mt-1 mb-8'>Access you account to manage reports and gain insights</p>
                    <div className="w-full flex-col flex gap-3">
                        <Input value={email} onChange={(e) => setEmail(e?.currentTarget?.value)} placeholder='email' />
                        <Input value={password} onChange={(e) => setPassword(e?.currentTarget?.value)} placeholder='password' />
                    </div>
                    <Button onClick={handleSubmit} loading={loading} className='justify-center mt-8 text-paper' >
                        <span>Login</span>
                        <Lineicons icon={ArrowRightSolid} />
                    </Button>

                </div>

                <p className="text-sm opacity-50">All right reserved &copy; {new Date()?.toUTCString()}</p>


            </div>

        </div>
    )
}

export default Login