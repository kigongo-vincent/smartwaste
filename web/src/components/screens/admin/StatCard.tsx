import { ReactNode } from "react"

export interface StatCardI {
    value: string | number
    title: string
    icon: ReactNode
    caption?: string
}

const StatCard = (s: StatCardI) => {
    return (
        <div className="flex-1 h-[15vh]  text-paper rounded-lg bg-center bg-cover bg-pale bg-card p-6">
            <div className="flex items-start justify-between">
                <p className="text-3xl">{s?.value}</p>
                <div className="backdrop-blur-sm h-14 w-14 bg-pale/10 flex items-center justify-center rounded-full">
                    {s?.icon}
                </div>
            </div>

            <p className="text-sm max-w-[60%]">{s?.caption}</p>
        </div>
    )
}

export default StatCard