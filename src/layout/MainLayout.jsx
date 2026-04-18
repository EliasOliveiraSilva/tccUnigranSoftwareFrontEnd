import Navbar from '../components/Navbar'
import { Container, Content } from './styles'

export default function MainLayout({ children }) {
  return (
    <Container>
      <Navbar />

      <Content>
        {children}
      </Content>
    </Container>
  )
}