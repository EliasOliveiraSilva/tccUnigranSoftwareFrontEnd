import styled from "styled-components"

export const Container = styled.div`
  width: 100%;
  min-height: calc(100vh - 70px);

  padding: 2rem;

  background: var(--bg-primary);

  display: flex;
  justify-content: center;
`

export const Card = styled.div`
  width: 100%;
  max-width: 1000px;

  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius);

  padding: 2rem;
`

export const Title = styled.h2`
  margin-bottom: 1.5rem;
  color: var(--text-primary);
`

export const Section = styled.div`
  margin-bottom: 2rem;
`

export const SectionTitle = styled.h3`
  font-size: 0.95rem;
  margin-bottom: 1rem;

  color: var(--text-secondary);
`

export const List = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 0.75rem;
`

export const ListItem = styled.label`
  display: flex;
  align-items: center;
  gap: 0.6rem;

  padding: 0.7rem;
  border-radius: 8px;

  background: #334155;
  border: 1px solid transparent;

  cursor: pointer;
  transition: 0.2s;

  &:hover {
    border-color: var(--accent);
    background: #3b4a61;
  }
`

export const Checkbox = styled.input`
  cursor: pointer;
`

export const ItemText = styled.span`
  font-size: 0.85rem;
  color: #fff;
`

export const Button = styled.button`
  width: 100%;

  background: #3b82f6;
  border: none;

  padding: 0.9rem;
  border-radius: 8px;

  color: #fff;
  font-weight: bold;

  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #2563eb;
  }
`
export const Description = styled.p`
    font-size: 0.95rem;
    line-height: 1.6;

    color: #555; /* cinza médio para leitura confortável */

    background: #f5f7fa; /* leve contraste */
    border-left: 4px solid #4a90e2; /* destaque sutil (azul informativo) */

    padding: 12px 16px;
    border-radius: 6px;

    margin-top: 8px;
    margin-bottom: 8px;

    color: ${({ variant }) => {
    switch (variant) {
      case "warning": return "#8a6d3b"
      case "success": return "#2e7d32"
      default: return "#555"
    }
  }};

    background: ${({ variant }) => {
    switch (variant) {
      case "warning": return "#fff8e6"
      case "success": return "#eafaf1"
      default: return "#f5f7fa"
    }
  }};

    border-left: 4px solid ${({ variant }) => {
    switch (variant) {
      case "warning": return "#f5a623"
      case "success": return "#27ae60"
      default: return "#4a90e2"
    }
  }};
`