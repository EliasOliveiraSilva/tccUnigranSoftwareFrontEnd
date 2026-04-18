import { useState } from 'react'
import MainLayout from '../layout/MainLayout'
import { FormContainer, Title, Form, FormGroup, Label, Input, TextArea, Button, Row } from "../components/styles/changesStyles"

import { useNavigate } from 'react-router-dom'

export default function Changes() {

    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        title: '',
        description: ''
    })

    const [loading, setLoading] = useState(false)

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
            setLoading(true)

            const response = await fetch('http://localhost:3000/daily-events', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            if (!response.ok) {
                throw new Error('Erro ao cadastrar alteração')
            }

            alert('Alteração cadastrada com sucesso!')

            setFormData({
                title: '',
                description: ''
            })

            navigate('/dashboard', { replace: true } /*evita que o usuário retorne à página de cadastro ao clicar no botão “voltar” do navegador*/)

        } catch (error) {
            console.error(error)
            alert('Erro ao salvar alteração')
        } finally {
            setLoading(false)
        }
    }

    return (
        <MainLayout>
            <FormContainer>
                <Title>Cadastro de Alterações Diárias</Title>

                <Form onSubmit={handleSubmit}>

                    <FormGroup>
                        <Label>Título</Label>
                        <Input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label>Descrição</Label>
                        <TextArea
                            name="description"
                            rows={5}
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </FormGroup>
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Salvando...' : 'Salvar Alteração'}
                    </Button>

                </Form>
            </FormContainer>
        </MainLayout>
    )
}