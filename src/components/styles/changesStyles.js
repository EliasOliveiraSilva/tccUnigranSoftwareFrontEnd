import styled from 'styled-components'

export const FormContainer = styled.div`
  background: #1e293b; /* azul escuro elegante */
  padding: 2rem;
  border-radius: 12px;
  max-width: 800px;
  margin: 0 auto;

  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
  border: 1px solid #334155;
`

export const Title = styled.h1`
  color: #f1f5f9;
  margin-bottom: 1.5rem;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`

export const Label = styled.label`
  color: #e2e8f0;
  font-weight: 500;
  margin-bottom: 0.4rem;
`

export const Input = styled.input`
  padding: 0.7rem;
  border-radius: 6px;
  border: 1px solid #475569;
  background: #0f172a;
  color: #f1f5f9;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`

export const TextArea = styled.textarea`
  padding: 0.7rem;
  border-radius: 6px;
  border: 1px solid #475569;
  background: #0f172a;
  color: #f1f5f9;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`

export const Row = styled.div`
  display: flex;
  gap: 1rem;

  > div {
    flex: 1;
  }
`

export const Button = styled.button`
  margin-top: 1rem;
  padding: 0.9rem;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.2s;

  &:hover {
    transform: translateY(-1px);
    opacity: 0.9;
  }

  &:disabled {
    background: #64748b;
    cursor: not-allowed;
  }
`