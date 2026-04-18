import { Card, Title, Value, Indicator } from './styles'

export default function StatsCard({ title, value, type }) {

  const getColor = () => {
    switch (type) {
      case 'active':
        return '#f87171'
      case 'progress':
        return '#facc15'
      case 'done':
        return '#4ade80'
      default:
        return 'var(--accent)'
    }
  }

  return (
    <Card>
      <Title>{title}</Title>

      <Value>{value}</Value>

      <Indicator color={getColor()} />
    </Card>
  )
}