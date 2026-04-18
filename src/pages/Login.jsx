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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      await login(form)
      navigate("/dashboard")
    } catch (err) {
      console.error(err)
    }
  }

  // const handleLogin = async (e) => {
  //   e.preventDefault()

  //   // if (form.registration && form.password) {
  //   //   localStorage.setItem('token', 'fake-token')
  //   //   navigate('/dashboard')
  //   // }
  //   try {
  //     const response = await fetch('http://localhost:3000/auth/login', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json'
  //       },
  //       credentials: 'include',
  //       body: JSON.stringify(form)
  //     })

  //     const data = await response.json()

  //     if (!response.ok) {
  //       alert(data.message)
  //       return
  //     }

  //     navigate('/dashboard')

  //   } catch (error) {
  //     console.error(error)
  //   }
  // }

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
              autoComplete="new-registration"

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
              autoComplete="new-password"
            />
          </InputGroup>

          <Button type="submit">
            Entrar
          </Button>
        </Form>

        <Footer>
          Sistema de Videomonitoramento COPOM
        </Footer>
      </Card>
    </Container>
  )
}