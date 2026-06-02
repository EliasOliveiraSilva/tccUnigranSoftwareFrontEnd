import { useEffect, useState } from "react"
// import { useAuth } from "../components/context/AuthContext"
import { Container, Card, Title, Section, List, ListItem, Checkbox, Button, SectionTitle, Description } from "../components/styles/reportStyles"
import MainLayout from "../layout/MainLayout"

import { Navigate, useNavigate } from "react-router-dom"

export default function Report() {

    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const [hasReport, setHasReport] = useState(null)
    const [checking, setChecking] = useState(true)

    const shiftLabel = new Date().getHours() >= 7 && new Date().getHours() < 19 ? "Diurno" : "Noturno"
    const shiftLabelPeriod = hasReport == false ? "Gerar " : null

    const handleSubmit = async () => {
        try {
            setLoading(true)

            const res = await fetch("http://localhost:3000/report-events", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
            })

            const data = await res.json()

            if (!res.ok) throw new Error(data.message)

            alert("Relatório criado com sucesso!")

            navigate('/dashboard', { replace: true })

        } catch (err) {
            console.error(err)
            alert(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {

        const checkCurrentReport = async () => {

            try {

                const res = await fetch(
                    "http://localhost:3000/report-events/current-by-shift",
                    {
                        credentials: "include"
                    }
                )

                const data = await res.json()

                const reportExists = Boolean(data?.exists)

                setHasReport(reportExists)

                if (reportExists) {
                    alert("Já existe relatório para este turno")
                }

            } catch (err) {

                console.error(err)

                setHasReport(false)

            } finally {

                setChecking(false)

            }
        }

        checkCurrentReport()

    }, [])
    if (checking || hasReport === null) {

        return (
            <MainLayout>
                <Container>
                    <Card>
                        <Title>Verificando relatório...</Title>
                    </Card>
                </Container>
            </MainLayout>
        )
    }
    return (
        <MainLayout>
            <Container>
                <Card>
                    <Title>{shiftLabelPeriod} Relatório Diário do Período {shiftLabel} </Title>

                    <Section>
                        <SectionTitle>Status</SectionTitle>

                        {hasReport ? (
                            <Description $variant="success">
                                Já existe um relatório em andamento para este turno.
                                Continue o preenchimento pelas telas de ocorrências e eventos.
                            </Description>
                        ) : (
                            <>
                                <Description $variant="warning">
                                    Os eventos diários e ocorrências serão vinculados ao relatório conforme forem criados.
                                    Clique abaixo para gerar o relatório.
                                </Description>

                                <Button onClick={handleSubmit} disabled={loading}>
                                    {loading ? "Gerando..." : "Gerar Relatório"}
                                </Button>
                            </>
                        )}
                    </Section>
                </Card>
            </Container>
        </MainLayout>
    )
}
