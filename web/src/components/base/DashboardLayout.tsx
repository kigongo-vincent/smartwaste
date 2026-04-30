import { ReactNode } from "react"
import Navbar from "./Navbar"
import Sidebar from "./Sidebar"

export interface LayoutProps {
    links?: LinkI[]
    children: ReactNode
    selected?: boolean
}

export interface LinkI {
    label: string
    icon: ReactNode
    path: string
}

const DashboardLayout = ({ children, links }: LayoutProps) => {
    return (
        <div>
            <Navbar />
            <div className="flex h-[93vh] max-h-[93vh] overflow-hidden">
                <Sidebar links={links} />
                <div className="h-full p-4 max-h-full w-full overflow-auto">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default DashboardLayout