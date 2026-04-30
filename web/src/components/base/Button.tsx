import { HTMLAttributes, ReactNode } from "react"

export interface Props extends HTMLAttributes<HTMLButtonElement> {
    children: ReactNode
    loading?: boolean
}

const Button = ({ title, children, className, loading, ...attr }: Props) => {
    return (
        <button className={`h-14 w-full rounded-xl bg-primary flex items-center gap-3 ${className}`} {...attr}>
            {loading ? <span className="border-paper h-4 w-4 rounded-full animate-ping border-2"></span> : children}
        </button>
    )
}

export default Button