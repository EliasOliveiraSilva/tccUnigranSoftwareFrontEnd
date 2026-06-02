import MainLayout from '../layout/MainLayout'
import StatsCard from '../components/dashboard/StatsCard'
import CameraStatus from '../components/dashboard/CameraStatus'
import { Grid } from '../components/dashboard/styles'

import { useState, useEffect } from 'react'
import { hasPermission } from '../utils/hasPermission'
import { useAuth } from '../components/context/AuthContext'
import ViewerDashboard from './ViewerDashboard'

export default function Dashboard() {

    const { user } = useAuth();

    const [data, setData] = useState({
        occurrences: {
            total: '0',
            active: '0',
            inProgress: '0',
            resolved: '0'
        }
    })

    const [dataCam, setDataCam] = useState({
        cameras: {
            total: '0',
            online: '0',
            offline: '0',
            maintenance: '0'
        }
    })

    useEffect(() => {
        if (user?.role?.name === "VISUALIZADOR") return

        fetch('http://localhost:3000/police-report/stats',
            {
                method: 'GET',
                credentials: 'include'
            }
        )
            .then(res => res.json())
            .then(stats => {
                setData(prev => ({
                    ...prev,
                    occurrences: stats
                }))
            })
            .catch(err => console.error(err))
    }, [user])

    useEffect(() => {
        if (user?.role?.name === "VISUALIZADOR") return

        fetch('http://localhost:3000/camera/stats',
            {
                method: 'GET',
                credentials: 'include'
            }
        )
            .then(res => res.json())
            .then(stats => {
                setDataCam(prev => ({
                    ...prev,
                    cameras: stats
                }))
            })
            .catch(err => console.error(err))
    }, [user])

    if (user?.role?.name === "VISUALIZADOR") {
   return <ViewerDashboard />
}

    return (
        <MainLayout>
            <h1 style={{ marginBottom: '1rem' }}>Visão Geral</h1>

            <Grid>
                <StatsCard
                    title="Total de Ocorrências"
                    value={data.occurrences.total}
                    type="active"
                />

                <StatsCard
                    title="Em Andamento"
                    value={data.occurrences.inProgress}
                    type="progress"
                />

                <StatsCard
                    title="Concluídas"
                    value={data.occurrences.resolved}
                    type="resolved"
                />

                {hasPermission(user, "cameras", "read") && (
                    <>
                        <StatsCard
                            title="Total de Câmeras"
                            value={dataCam.cameras.total}
                        />
                        <CameraStatus
                            online={dataCam.cameras.active}
                            offline={dataCam.cameras.inactive}
                            maintenance={dataCam.cameras.maintenance}
                        />
                    </>
                )}
            </Grid>
        </MainLayout>
    )
}