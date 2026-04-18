import { useEffect, useState } from "react"
// import { useAuth } from "../components/context/AuthContext"
import { Container, Card, Title, Section, List, ListItem, Checkbox, Button, SectionTitle } from "../components/styles/reportStyles"
import MainLayout from "../layout/MainLayout"

import { Navigate, useNavigate } from "react-router-dom"

export default function Report() {
    // const { user } = useAuth()

    const navigate = useNavigate()

    const [events, setEvents] = useState([])
    const [occurrences, setOccurrences] = useState([])

    const [selectedEvents, setSelectedEvents] = useState([])
    const [selectedOccurrences, setSelectedOccurrences] = useState([])

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eventsRes, occurrencesRes] = await Promise.all([
                    fetch("http://localhost:3000/daily-events", { credentials: "include" }),
                    fetch("http://localhost:3000/police-report", { credentials: "include" })
                ])

                const eventsData = await eventsRes.json()
                const occurrencesData = await occurrencesRes.json()

                setEvents(eventsData)
                setOccurrences(occurrencesData)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const toggleSelection = (id, list, setList) => {
        setList(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        )
    }

    const handleSubmit = async () => {
        try {
            const payload = {
                changes: selectedEvents,
                occurrences: selectedOccurrences,
            }

            const res = await fetch("http://localhost:3000/report-events", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            })

            const data = await res.json()

            if (!res.ok) throw new Error(data.message)

            alert("Relatório criado com sucesso!")

            navigate('/dashboard', { replace: true })

        } catch (err) {
            console.error(err)
            alert("Erro ao criar relatório")
        }
    }

    if (loading) return <p>Carregando...</p>

    return (
        <MainLayout>
            <Container>
                <Card>
                    <Title>Cadastrar Relatório Diário</Title>

                    <Section>
                        <SectionTitle>Eventos do Dia</SectionTitle>
                        <List>
                            {events.map(event => (
                                <ListItem key={event._id}>
                                    <Checkbox
                                        type="checkbox"
                                        checked={selectedEvents.includes(event._id)}
                                        onChange={() =>
                                            toggleSelection(event._id, selectedEvents, setSelectedEvents)
                                        }
                                    />
                                    {event.title}
                                </ListItem>
                            ))}
                        </List>
                    </Section>

                    <Section>
                        <SectionTitle>Ocorrências Policiais</SectionTitle>

                        <List>
                            {occurrences.map(occ => (
                                <ListItem key={occ._id}>
                                    <Checkbox
                                        type="checkbox"
                                        checked={selectedOccurrences.includes(occ._id)}
                                        onChange={() =>
                                            toggleSelection(occ._id, selectedOccurrences, setSelectedOccurrences)
                                        }
                                    />
                                    {occ.protocolNumber}
                                </ListItem>
                            ))}
                        </List>
                    </Section>

                    <Button onClick={handleSubmit}>
                        Gerar Relatório
                    </Button>
                </Card>
            </Container>
        </MainLayout>
    )
}