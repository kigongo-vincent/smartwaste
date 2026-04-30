import { useState, useEffect } from "react"
import StatCard, { StatCardI } from "../../components/screens/admin/StatCard"
import FlexRender from "../../components/base/FlexRender"
import Lineicons from "@lineiconshq/react-lineicons"
import { BarChart4Solid, CheckSolid, CloudRefreshClockwiseSolid, User4Solid } from "@lineiconshq/free-icons"
import Map from "../../components/screens/admin/Map"
import { getStatCards, StatCardI as APIStatCardI } from "../../api"
const Landing = () => {
    const [statCards, setStatCards] = useState<StatCardI[]>([
        {
            title: "Total Users",
            icon: <Lineicons icon={User4Solid} />,
            value: 0,
            caption: "users who are actually reporting"
        },
        {
            title: "Total Collections",
            icon: <Lineicons icon={BarChart4Solid} />,
            value: 0,
            caption: "reports made by people"
        },
        {
            title: "Approved Collections",
            icon: <Lineicons icon={CheckSolid} />,
            value: 0,
            caption: "marked complete"
        },
        {
            title: "Pending Collections",
            icon: <Lineicons icon={CloudRefreshClockwiseSolid} />,
            value: 0,
            caption: "collections that haven't yet been attended to"
        },
    ])

    useEffect(() => {
        const fetchStatCards = async () => {
            try {
                const response = await getStatCards()
                setStatCards(prevCards =>
                    prevCards.map(card => {
                        const apiCard = response.data.find((apiCard: APIStatCardI) => apiCard.title === card.title)
                        return apiCard ? { ...card, value: apiCard.value, caption: apiCard.caption } : card
                    })
                )
            } catch (error) {
                console.error('Failed to fetch stat cards:', error)
            }
        }
        fetchStatCards()
    }, [])

    return (
        <div className=" w-full min-w-full flex-col gap-4 flex">
            <FlexRender className="flex-row flex w-full gap-3" items={statCards} render={(item, index) => <StatCard {...item} key={index} />} />
            <p className="font-semibold  opacity-50">Reports By region</p>
            <Map />
        </div>
    )
}

export default Landing