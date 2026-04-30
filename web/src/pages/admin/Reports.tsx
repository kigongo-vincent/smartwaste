import { useMemo, useState, useEffect } from 'react'
import Tabs, { TabI } from '../../components/base/Tabs'
import FlexRender from '../../components/base/FlexRender'
import Button from '../../components/base/Button'
import Lineicons from '@lineiconshq/react-lineicons'
import { XmarkSolid, GallerySolid } from '@lineiconshq/free-icons'
import { getAllReports, updateReport, Report as APIReport, ReportUser as APIReportUser } from '../../api'

export interface UserI {
    id: number
    email: string
    phone: string
    photo: string
    password?: string
    role?: "admin" | "resident"
}

export interface LocationI {
    name: string
    lat: number
    lon: number
}
type reportAction = "approve" | "decline"
interface ReportI {
    id: number
    user: UserI
    status: "pending" | "declined" | "approved";
    location: LocationI
    image: string
    createdAt: string
    CreatedAt?: string
    action?: (id: number, action: reportAction) => void
}

const ImageFallback = ({ className }: { className?: string }) => {
    return (
        <div className={`flex items-center justify-center bg-pale ${className}`}>
            <Lineicons icon={GallerySolid} size={40} color="#2fc986" />
        </div>
    )
}

const AvatarFallback = ({ email }: { email?: string }) => {
    const initial = email?.charAt(0)?.toUpperCase() || 'U';
    return (
        <div className="flex items-center justify-center h-14 w-14 min-h-14 min-w-14 max-h-14 max-w-14 rounded-full bg-primary text-white font-semibold text-xl shrink-0">
            {initial}
        </div>
    )
}

const ReportCard = ({ report }: { report: ReportI }) => {
    const [userPhotoError, setUserPhotoError] = useState(false);
    const [reportImageError, setReportImageError] = useState(false);

    const shouldShowUserFallback = !report?.user?.photo || report?.user?.photo === "" || userPhotoError;
    const shouldShowReportImageFallback = !report?.image || report?.image === "" || reportImageError;

    return (
        <div className='mt-4  rounded p-8'>



            {/* user profile  */}
            <div className='flex items-center gap-3'>
                {shouldShowUserFallback ? (
                    <AvatarFallback email={report?.user?.email} />
                ) : (
                    <img
                        src={report?.user?.photo}
                        className='h-14 w-14 rounded-full object-cover'
                        onError={() => setUserPhotoError(true)}
                    />
                )}

                <div className="flex items-center w-full justify-between">
                    <div className="flex flex-col justify-center gap-1">
                        <p>{report?.user?.email}</p>
                        <p className='text-sm opacity-50'>{report?.user?.phone}</p>
                    </div>
                    {
                        report?.status == "pending" && <div className="flex items-center gap-2">
                            <Button onClick={(e: React.MouseEvent) => { e.preventDefault(); report?.action?.(report?.id, "approve") }} className='w-max px-5 text-white'>
                                approve
                            </Button>
                            <button onClick={(e: React.MouseEvent) => { e.preventDefault(); report?.action?.(report?.id, "decline") }} className='h-14 w-14 flex items-center justify-center bg-red-500/5 rounded-full text-red-500'>
                                <Lineicons icon={XmarkSolid} />
                            </button>
                        </div>
                    }
                </div>
            </div>

            {shouldShowReportImageFallback ? (
                <ImageFallback className="my-3 h-48 rounded-xl" />
            ) : (
                <img
                    src={report?.image}
                    className='my-3 rounded-xl'
                    alt=""
                    onError={() => setReportImageError(true)}
                />
            )}

            {/* location */}
            <p>{report?.location?.name}</p>
            <p className='text-sm opacity-50'>{report?.CreatedAt || ""}</p>



        </div>
    )
}

const Reports = () => {
    const [reports, setReports] = useState<ReportI[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await getAllReports()
                const formattedReports: ReportI[] = response.data.map((apiReport: APIReport) => ({
                    id: apiReport.ID,
                    CreatedAt: apiReport.CreatedAt || "",
                    user: {
                        id: apiReport.user.ID,

                        email: apiReport.user.email,
                        phone: apiReport.user.phone,
                        photo: apiReport.user.photo || "",
                    },
                    status: (apiReport as any).status || "pending", // Use actual status from API
                    location: {
                        name: apiReport.location.name || `Location ${apiReport.ID}`,
                        lat: apiReport.location.lat,
                        lon: apiReport.location.lng
                    },
                    image: apiReport.image,
                    createdAt: apiReport.createdAt,
                }))
                setReports(formattedReports)
            } catch (error) {
                console.error('Failed to fetch reports:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchReports()
    }, [])

    type Status = "pending" | "declined" | "approved";

    function getReportsByStatus(

        status: Status
    ): [number, ReportI[]] {
        const filtered = reports.filter((r) => r.status === status);
        return [filtered.length, filtered];
    }

    const approve = async (id: number) => {
        if (!id) return;
        try {
            setReports(prev => prev?.map(r => r?.id == id ? ({ ...r, status: "approved" }) : r))
            await updateReport(id, { status: "approved" })
        } catch (error) {
            console.error('Failed to approve report:', error)
            setReports(prev => prev?.map(r => r?.id == id ? ({ ...r, status: "pending" }) : r))
        }
    }

    const decline = async (id: number) => {
        if (!id) return;
        try {
            setReports(prev => prev?.map(r => r?.id == id ? ({ ...r, status: "declined" }) : r))
            await updateReport(id, { status: "declined" })
        } catch (error) {
            console.error('Failed to decline report:', error)
            setReports(prev => prev?.map(r => r?.id == id ? ({ ...r, status: "pending" }) : r))
        }
    }

    const ReportAction = async (id: number, action: reportAction) => {
        if (action == "approve") {
            await approve(id)
        }
        else if (action == "decline") {
            await decline(id)
        }
    }

    const tabs: TabI[] = useMemo(() =>
        [

            {
                label: "Pending",
                count: getReportsByStatus("pending")[0],
                content: (
                    <FlexRender
                        className='grid grid-cols-2 gap-y-10'
                        items={getReportsByStatus("pending")[1]}
                        render={(item, index) => (
                            <ReportCard key={index} report={({ ...item, action: ReportAction })} />
                        )}
                    />
                ),
            },
            {
                label: "Declined",
                count: getReportsByStatus("declined")[0],
                content: (
                    <FlexRender
                        className='grid grid-cols-2 gap-y-10'
                        items={getReportsByStatus("declined")[1]}
                        render={(item, index) => (
                            <ReportCard key={index} report={({ ...item, action: ReportAction })} />
                        )}
                    />
                ),
            },
            {
                label: "Approved",
                count: getReportsByStatus("approved")[0],
                content: (
                    <FlexRender

                        className='grid grid-cols-2 gap-y-10'
                        items={getReportsByStatus("approved")[1]}
                        render={(item, index) => (
                            <ReportCard key={index} report={({ ...item, action: ReportAction })} />
                        )}
                    />
                ),
            },
        ]
        , [reports]);

    const [selectedTab, setSelectedTab] = useState(tabs[0]?.label)

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <p>Loading reports...</p>
            </div>
        )
    }

    return (
        <div>

            <Tabs tabs={tabs} selectedTab={selectedTab} onTabChange={setSelectedTab} />

        </div>
    )
}

export default Reports