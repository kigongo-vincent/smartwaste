import { useEffect, useState } from "react"
export interface Props {
    title?: string
    caption?: string
}
const Empty = ({ title = "No data found", caption = "nothing is found, consider refreshing the page" }: Props) => {

    const [isDarkMode, setIsDarkMode] = useState(false)

    useEffect(() => {

        const media = window.matchMedia("(prefers-color-scheme: dark)")
        setIsDarkMode(media?.matches)

        const listener = (e: MediaQueryListEvent) => {
            setIsDarkMode(e?.matches)
        }

        media.addEventListener("change", listener)

        return () => media.removeEventListener("change", listener)

    }, [])

    return (
        <div className="border border-text/10 rounded-xl flex items-center justify-center flex-col h-[30vh] w-full">
            {/* <img src={EmptyIMG} style={{ mixBlendMode: isDarkMode ? "soft-light" : "normal" }} className="h-24 w-24" alt="" /> */}
            <h2 className="text-xl">{title}</h2>
            <p className="text-sm text-text/50 mt-3">{caption}</p>
        </div>
    )
}

export default Empty