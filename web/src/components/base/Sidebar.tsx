import { Link, useLocation } from "react-router"
import { LayoutProps, LinkI } from "./DashboardLayout"
import FlexRender from "./FlexRender"

export interface Props extends Partial<LayoutProps> {

}

const LinkComponent = (l: LinkI) => {

    const { pathname } = useLocation()

    return (
        <Link to={l?.path} className={`${pathname == l?.path && "bg-text-pale text-paper"} flex items-center gap-2 rounded-xl h-14 p-4 `}>
            {l?.icon}
            {l?.label}
        </Link>
    )
}

const Sidebar = ({ links }: Props) => {
    return (
        <div className="min-w-[20%] bg-text flex flex-col gap-2 text-paper/70">
            <FlexRender className="flex flex-col gap-2 pl-10 pr-5 pt-10" items={links as LinkI[]} render={(item, index) => <LinkComponent {...item} key={index} />} />
        </div>
    )
}

export default Sidebar