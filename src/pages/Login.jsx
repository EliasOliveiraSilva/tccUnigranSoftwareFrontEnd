import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '../components/context/AuthContext'

import { Container, Card, Logo, Title, Form, InputGroup, Input, Button, Footer } from '../components/styles/loginStyles'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [form, setForm] = useState({
    registration: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      await login(form)
      navigate("/dashboard")
    } catch (err) {
      setError('Não foi possível realizar o login. Verifique os dados informados.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container>
      <Card>
        <Logo>SIVICOP</Logo>

        <Title>Acesse sua conta</Title>

        <Form onSubmit={handleLogin}>
          <InputGroup>
            <label>Matricula</label>
            <Input
              type="name"
              name="registration"
              placeholder="1233456"
              onChange={handleChange}
              required
              autoComplete="registration"

            />
          </InputGroup>

          <InputGroup>
            <label>Senha</label>
            <Input
              type="password"
              name="password"
              placeholder="••••••••"
              onChange={handleChange}
              required
              autoComplete="password"
            />
          </InputGroup>

          {/* Mensagem de erro */}
          {error && (
            <p style={{
              color: '#ff4d4f',
              marginBottom: '10px',
              fontSize: '0.9rem'
            }}>
              {error}
            </p>
          )}

          <Button type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </Form>

        <Footer>
          Sistema de Videomonitoramento COPOM
        </Footer>
      </Card>
    </Container>
  )
}