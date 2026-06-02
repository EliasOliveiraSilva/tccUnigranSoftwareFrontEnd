import { useState } from "react"

import MainLayout from "../layout/MainLayout"

import { Container, FormContainer, Title, Form, Row, InputGroup, Label, Input, TextArea, Button } from "../components/styles/vehicleStyles"

const INITIAL_FORM = {
    vehicleLicensePlate: "",
    vin: "",
    brandModel: "",
    color: "",
    year: "",
    observations: ""
}

export default function CreateVehicle() {


    const [form, setForm] = useState(INITIAL_FORM)

    // const [loading, setLoading] = useState(false)

    // const handleChange = ({ target: { name, value } }) => {

    //     setForm(prev => ({
    //         ...prev,
    //         [name]: value
    //     }))
    // }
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

            // setLoading(true)

            const response = await fetch(
                "http://localhost:3000/vehicle",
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
                throw new Error(data.message || "Erro ao cadastrar veículo")
            }

            alert(data.message)

            setForm(INITIAL_FORM)

        } catch (error) {

            console.error(error)

            alert(error.message || "Erro ao cadastrar veículo")

        } finally {

            // setLoading(false)
        }
    }

    // const isDisabled =
    //     loading ||
    //     !form.vehicleLicensePlate.trim()

    return (
        <MainLayout>

            <FormContainer>

                <Container>

                    <Title>
                        Cadastro de Veículo
                    </Title>

                    <Form onSubmit={handleSubmit}>

                        <Row>

                            <InputGroup>

                                <Label>Placa do Veículo</Label>

                                <Input
                                    type="text"
                                    name="vehicleLicensePlate"
                                    value={form.vehicleLicensePlate}
                                    onChange={handleChange}
                                    placeholder="Ex: ABC1D23"
                                    required
                                />

                            </InputGroup>

                            <InputGroup>

                                <Label>Ano</Label>

                                <Input
                                    type="text"
                                    name="year"
                                    value={form.year}
                                    onChange={handleChange}
                                    placeholder="Ex: 2024"
                                />

                            </InputGroup>

                        </Row>

                        <Row>

                            <InputGroup>

                                <Label>Marca / Modelo</Label>

                                <Input
                                    type="text"
                                    name="brandModel"
                                    value={form.brandModel}
                                    onChange={handleChange}
                                    placeholder="Ex: Toyota Corolla"
                                />

                            </InputGroup>

                            <InputGroup>

                                <Label>Cor</Label>

                                <Input
                                    type="text"
                                    name="color"
                                    value={form.color}
                                    onChange={handleChange}
                                    placeholder="Cor do veículo"
                                />

                            </InputGroup>

                            <InputGroup>

                                <Label>VIN / Chassi</Label>

                                <Input
                                    type="text"
                                    name="vin"
                                    value={form.vin}
                                    onChange={handleChange}
                                    placeholder="Número do chassi"
                                />

                            </InputGroup>

                        </Row>

                        <InputGroup>

                            <Label>Observações</Label>

                            <TextArea
                                name="observations"
                                value={form.observations}
                                onChange={handleChange}
                                placeholder="Informações adicionais..."
                            />

                        </InputGroup>

                        <Button
                            type="submit"
                            // disabled={isDisabled}
                            // style={{
                            //     opacity: isDisabled ? 0.5 : 1,
                            //     cursor: isDisabled ? "not-allowed" : "pointer"
                            // }}
                        >Salvar
                            {/* {loading
                                ? "Salvando..."
                                : "Salvar Veículo"} */}
                        </Button>

                    </Form>

                </Container>

            </FormContainer>

        </MainLayout>
    )
}
