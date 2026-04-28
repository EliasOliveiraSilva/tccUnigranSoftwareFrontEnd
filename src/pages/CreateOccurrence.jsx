import { useState, useEffect } from "react"

import MainLayout from "../layout/MainLayout"

import { Container, Form, Title, Row, InputGroup, Label, Select, TextArea, Button, FormContainer } from "../components/styles/occurrencesStyles"

export default function CreateOccurrence() {

    const INITIAL_FORM = {
        camera: "",
        vehicle: "",
        description: ""
    }

    const [form, setForm] = useState(INITIAL_FORM)

    const [cameras, setCameras] = useState([])
    const [vehicles, setVehicles] = useState([])

    const [loading, setLoading] = useState(true)

    useEffect(() => {

        const fetchData = async () => {
            try {

                const [cameraResponse, vehicleResponse] = await Promise.all([
                    fetch("http://localhost:3000/camera", {
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json"
                        }
                    }),

                    fetch("http://localhost:3000/vehicle", {
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json"
                        }
                    })
                ])

                const cameraData = await cameraResponse.json()
                const vehicleData = await vehicleResponse.json()

                const camerasList = cameraData?.results || []
                const vehiclesList = vehicleData || []

                setCameras(camerasList)
                setVehicles(vehiclesList)

                // Alertas de validação
                if (camerasList.length === 0 && vehiclesList.length === 0) {
                    alert("Nenhuma câmera e nenhum veículo cadastrados.")
                } else if (camerasList.length === 0) {
                    alert("Nenhuma câmera cadastrada.")
                } else if (vehiclesList.length === 0) {
                    alert("Nenhum veículo cadastrado.")
                }

            } catch (error) {
                console.error("Erro ao carregar dados:", error)
                alert("Erro ao carregar câmeras e veículos.")
            } finally {
                setLoading(false)
            }
        }

        fetchData()

    }, [])

    const handleChange = ({ target: { name, value } }) => {
        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {

            const response = await fetch(
                "http://localhost:3000/police-report",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || "Erro ao cadastrar ocorrência")
            }

            alert(data.message)

            setForm(INITIAL_FORM)

        } catch (error) {
            console.error(error)
            alert(error.message || "Erro ao cadastrar ocorrência")
        }
    }

    // Desabilita o botão caso não existam dados
    const isDisabled =
        loading ||
        cameras.length === 0 ||
        vehicles.length === 0

    return (
        <MainLayout>
            <FormContainer>

                <Container>

                    <Title>
                        Cadastro de Ocorrência
                    </Title>

                    <Form onSubmit={handleSubmit}>

                        <Row>

                            <InputGroup>

                                <Label>Câmera</Label>

                                <Select
                                    name="camera"
                                    value={form.camera}
                                    onChange={handleChange}
                                    required
                                    disabled={cameras.length === 0}
                                >
                                    <option value="">
                                        {cameras.length === 0
                                            ? "Nenhuma câmera cadastrada"
                                            : "Selecione"}
                                    </option>

                                    {cameras.map(cam => (
                                        <option
                                            key={cam.id}
                                            value={cam.id}
                                        >
                                            {cam.name}
                                        </option>
                                    ))}

                                </Select>

                            </InputGroup>

                            <InputGroup>

                                <Label>Veículo</Label>

                                <Select
                                    name="vehicle"
                                    value={form.vehicle}
                                    onChange={handleChange}
                                    required
                                    disabled={vehicles.length === 0}
                                >
                                    <option value="">
                                        {vehicles.length === 0
                                            ? "Nenhum veículo cadastrado"
                                            : "Selecione"}
                                    </option>

                                    {vehicles.map(vehicle => (
                                        <option
                                            key={vehicle._id}
                                            value={vehicle._id}
                                        >
                                            {vehicle.vehicleLicensePlate}
                                        </option>
                                    ))}

                                </Select>

                            </InputGroup>

                        </Row>

                        <InputGroup>

                            <Label>Descrição</Label>

                            <TextArea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                required
                            />

                        </InputGroup>

                        <Button
                            type="submit"
                            disabled={isDisabled}
                        >
                            {loading
                                ? "Carregando..."
                                : "Salvar Ocorrência"}
                        </Button>

                    </Form>

                </Container>

            </FormContainer>
        </MainLayout>
    )
}