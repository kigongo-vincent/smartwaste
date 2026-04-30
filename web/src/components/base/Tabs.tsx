import { Activity, ReactNode } from "react"


export interface TabI {
    count?: number
    content?: ReactNode
    label: string
    isSelected?: boolean
    handleClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
}

const Tab = ({ count = 0, label, isSelected, handleClick }: TabI) => {
    return (
        <button
            value={label}
            onClick={handleClick}
            className={`flex items-center gap-2 ${isSelected && "text-primary"}`}>
            <span className={`${isSelected && "text-primary"}`}>{label} </span>
            <Activity mode={count != 0 ? "visible" : "hidden"}>
                <span className={`${isSelected ? "bg-primary" : "bg-danger "} rounded-full text-white flex items-center justify-center text-sm h-8 w-8`}>{count}</span>
            </Activity>

        </button>
    )
}

export interface Props {
    tabs: TabI[],
    selectedTab: string
    onTabChange?: (tab: string) => void

}

const Tabs = ({ tabs, selectedTab, onTabChange }: Props) => {
    return (
        <>
            <div
                className="flex items-center gap-6 ">
                {
                    tabs?.map((t, i) => <Tab key={i} isSelected={selectedTab == t?.label} handleClick={(e) => onTabChange && onTabChange(e.currentTarget?.value)} {...t} />)
                }
            </div>
            <hr className="my-2 text-text/10" />
            {tabs?.find(t => t?.label == selectedTab)?.content}
        </>
    )
}

export default Tabs