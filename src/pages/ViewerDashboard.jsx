import { useEffect, useState } from "react"

import MainLayout from "../layout/MainLayout"

import {
    Container,
    OccurrenceCard,
    Header,
    Title,
    Subtitle,
    InfoGrid,
    InfoItem,
    Label,
    Value,
    Description,
    Button
} from "../components/styles/viewerDashboardStyles"

import { useAuth } from "../components/context/AuthContext"

export default function ViewerDashboard() {

    const { user } = useAuth()

    const [occurrence, setOccurrence] = useState(null)

    const [loading, setLoading] = useState(false)

    const [confirmed, setConfirmed] = useState(false)

    useEffect(() => {

        fetch("http://localhost:3000/police-report/last-occurrence", {
            method: "GET",
            credentials: "include"
        })
            .then(res => res.json())
            .then(data => {

                setOccurrence(data)

                const alreadyRead = data.readBy?.some(
                    item => item.user === user._id
                )

                setConfirmed(alreadyRead)
            })
            .catch(err => console.error(err))

    }, [user])

    const handleConfirmRead = async () => {

        try {

            setLoading(true)

            const response = await fetch(
                `http://localhost:3000/police-report/confirm-read/${occurrence._id}`,
                {
                    method: "PATCH",
                    credentials: "include"
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message)
            }

            setConfirmed(true)

        } catch (error) {
            console.error(error)

        } finally {
            setLoading(false)
        }
    }

    if (!occurrence) {
        return (
            <MainLayout>
                <h2>Nenhuma ocorrência encontrada</h2>
            </MainLayout>
        )
    }

    return (
        <MainLayout>

            <Container>

                <OccurrenceCard>

                    <Header>
                        <Title>Última Ocorrência Registrada</Title>

                        <Subtitle>
                            Visualização simplificada
                        </Subtitle>
                    </Header>

                    <InfoGrid>

                        <InfoItem>
                            <Label>Placa</Label>
                            <Value>
                                {occurrence.vehicle?.vehicleLicensePlate}
                            </Value>
                        </InfoItem>

                        <InfoItem>
                            <Label>Cor</Label>
                            <Value>
                                {occurrence.vehicle?.color}
                            </Value>
                        </InfoItem>

                        <InfoItem>
                            <Label>Modelo</Label>
                            <Value>
                                {occurrence.vehicle?.brandModel}
                            </Value>
                        </InfoItem>

                    </InfoGrid>

                    <Description>
                        <Label>Câmera</Label>

                        <p>
                            {occurrence.camera.name}
                        </p>
                    </Description>
                    <Description>
                        <Label>Descrição do fato</Label>

                        <p>
                            {occurrence.description}
                        </p>
                    </Description>

                    <Button
                        disabled={confirmed || loading}
                        onClick={handleConfirmRead}
                    >
                        {confirmed
                            ? "Leitura Confirmada"
                            : "Confirmar Leitura"}
                    </Button>

                </OccurrenceCard>

            </Container>

        </MainLayout>
    )
}
