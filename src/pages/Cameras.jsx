import { useState } from 'react'
import MainLayout from '../layout/MainLayout'
import { Container, Form, Title, Row, InputGroup, Label, Input, Select, Button, FormContainer } from "../components/styles/camerasStyles"

export default function Cameras() {

    const [formData, setFormData] = useState({
        cameraId: '',
        name: '',
        status: 'active',
        location: '',
        senseDirection: '',
        model: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch('http://localhost:3000/camera', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Erro ao cadastrar câmera')
            }

            alert('Câmera cadastrada com sucesso!')

            // reset
            setFormData({
                cameraId: '',
                name: '',
                status: 'active',
                location: '',
                senseDirection: '',
                model: ''
            })

        } catch (err) {
            console.error(err)
            alert(err.message)
        }
    }

    return (
        <MainLayout>
            <FormContainer>
                <Container>
                    <Title>Cadastro de Câmeras</Title>

                    <Form onSubmit={handleSubmit}>

                        <Row>
                            <InputGroup>
                                <Label>ID da Câmera</Label>
                                <Input
                                    name="cameraId"
                                    value={formData.cameraId}
                                    onChange={handleChange}
                                    required
                                />
                            </InputGroup>

                            <InputGroup>
                                <Label>Nome</Label>
                                <Input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </InputGroup>
                        </Row>

                        <Row>
                            <InputGroup>
                                <Label>Localização</Label>
                                <Input
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />
                            </InputGroup>

                            <InputGroup>
                                <Label>Direção</Label>
                                <Input
                                    name="senseDirection"
                                    value={formData.senseDirection}
                                    onChange={handleChange}
                                    required
                                />
                            </InputGroup>
                        </Row>

                        <Row>
                            <InputGroup>
                                <Label>Modelo</Label>
                                <Input
                                    name="model"
                                    value={formData.model}
                                    onChange={handleChange}
                                    required
                                />
                            </InputGroup>

                            {/* <InputGroup>
                            <Label>Status</Label>
                            <Select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="active">Ativa</option>
                                <option value="inactive">Inativa</option>
                                <option value="maintenance">Manutenção</option>
                            </Select>
                        </InputGroup> */}
                        </Row>

                        <Button type="submit">Cadastrar Câmera</Button>
                    </Form>
                </Container>
            </FormContainer>
        </MainLayout>
    )
}