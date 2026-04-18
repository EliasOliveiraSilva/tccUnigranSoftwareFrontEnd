import styled from 'styled-components'

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
`
export const Card = styled.div`
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius);

  padding: 1rem;

  position: relative;
  overflow: hidden;
`

export const Title = styled.span`
  font-size: 0.8rem;
  color: var(--text-secondary);
`

export const Value = styled.h2`
  margin-top: 0.5rem;
  font-size: 1.8rem;
`

export const Indicator = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;

  width: 100%;
  height: 4px;

  background: ${({ color }) => color};
`

export const CameraContainer = styled.div`
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

export const StatusItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  font-size: 0.85rem;
`

export const Dot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ color }) => color};
`