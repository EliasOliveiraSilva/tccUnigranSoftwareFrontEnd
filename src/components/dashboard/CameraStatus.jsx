import {
  Card,
  Title,
  CameraContainer,
  StatusItem,
  Dot
} from './styles'

export default function CameraStatus({ online, offline, maintenance }) {
  return (
    <Card>
      <Title>Status das Câmeras</Title>

      <CameraContainer>
        <StatusItem>
          <Dot color="#4ade80" />
          Online: {online}
        </StatusItem>

        <StatusItem>
          <Dot color="#f87171" />
          Offline: {offline}
        </StatusItem>

        <StatusItem>
          <Dot color="#fa0505"/>
          Manutenção: {maintenance}
        </StatusItem>
      </CameraContainer>
    </Card>
  )
}