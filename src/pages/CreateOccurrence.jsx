import { useState, useEffect } from "react"
import MainLayout from "../layout/MainLayout"
import { Container, Form, Title, Row, InputGroup, Label, Input, Select, TextArea, Button, FormContainer } from "../components/styles/occurrencesStyles"

export default function CreateOccurrence() {

    const [form, setForm] = useState({
        camera: "",
        vehicle: "",
        description: ""
    })

    const [cameras, setCameras] = useState([])
    const [vehicles, setVehicles] = useState([])

    useEffect(() => {
        fetch('http://localhost:3000/camera', {
            credentials: 'include', // necessário caso a rota esteja protegida
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then(res => res.json())
            .then(data => setCameras(data.results || []))
            .catch(err => console.error(err))

        fetch('http://localhost:3000/vehicle', {
            credentials: 'include', // necessário caso a rota esteja protegida
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then(res => res.json())
            .then(data => setVehicles(data))
            .catch(err => console.error(err))
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {

            const payload = {
                camera: form.camera,
                vehicle: form.vehicle,
                description: form.description
            };

            const response = await fetch('http://localhost:3000/police-report', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            })

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Erro ao cadastrar ocorrência");
            }

            alert(data.message);

            setForm({
                camera: "",
                vehicle: "",
                description: ""
            })

        } catch (error) {
            console.error(error)
            alert("Erro ao cadastrar ocorrência")
        }
    }

    return (
        <MainLayout>
            <FormContainer>
                <Container>
                    <Title>Cadastro de Ocorrência</Title>

                    <Form onSubmit={handleSubmit}>

                        <Row>
                            <InputGroup>
                                <Label>Câmera</Label>
                                <Select
                                    name="camera"
                                    value={form.camera}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Selecione</option>
                                    {Array.isArray(cameras) && cameras.map(cam => (
                                        <option key={cam.id} value={cam.id}>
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
                                >
                                    <option value="">Selecione</option>
                                    {vehicles.map(v => (
                                        <option key={v._id} value={v._id}>
                                            {v.vehicleLicensePlate}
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

                        <Button type="submit">
                            Salvar Ocorrência
                        </Button>

                    </Form>
                </Container>
            </FormContainer>
        </MainLayout>
    )
}