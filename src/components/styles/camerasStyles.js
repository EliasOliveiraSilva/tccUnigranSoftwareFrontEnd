import styled from 'styled-components'

export const Container = styled.div`
  background: #1e293b;
  padding: 2rem;
  border-radius: 12px;
  color: #fff;
`
export const FormContainer = styled.div`
  background: #1e293b; /* azul escuro elegante */
  padding: 2rem;
  border-radius: 12px;
  max-width: 800px;
  margin: 0 auto;

  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
  border: 1px solid #334155;
`
export const Title = styled.h2`
  margin-bottom: 1.5rem;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

export const Row = styled.div`
  display: flex;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`

export const InputGroup = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`

export const Label = styled.label`
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: #cbd5f5;
`

export const Input = styled.input`
  padding: 0.7rem;
  border-radius: 8px;
  border: none;
  background: #334155;
  color: #fff;

  &:focus {
    outline: 2px solid #3b82f6;
  }
`

export const Select = styled.select`
  padding: 0.7rem;
  border-radius: 8px;
  border: none;
  background: #334155;
  color: #fff;
`

export const Button = styled.button`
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