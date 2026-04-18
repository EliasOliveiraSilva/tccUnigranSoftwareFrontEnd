import styled from 'styled-components'

export const Container = styled.div`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;

  background: linear-gradient(
    135deg,
    var(--bg-primary),
    var(--bg-secondary)
  );
`

export const Card = styled.div`
  width: 360px;
  padding: 2rem;

  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius);

  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
`

export const Logo = styled.div`
  text-align: center;
  font-size: 1.4rem;
  font-weight: 600;

  color: var(--accent-soft);
  margin-bottom: 1rem;
`

export const Title = styled.h2`
  text-align: center;
  font-size: 1.1rem;
  font-weight: 500;

  margin-bottom: 1.5rem;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  label {
    font-size: 0.8rem;
    color: var(--text-secondary);
  }
`

export const Input = styled.input`
  padding: 0.6rem 0.7rem;

  border-radius: var(--radius);
  border: 1px solid var(--border);

  background: var(--bg-tertiary);
  color: var(--text-primary);

  font-size: 0.85rem;

  transition: 0.2s;

  &:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 1px var(--accent);
  }
`

export const Button = styled.button`
  margin-top: 0.5rem;
  padding: 0.6rem;

  border-radius: var(--radius);
  background: var(--accent);
  color: #000;

  font-weight: 600;
  font-size: 0.9rem;

  transition: 0.2s;

  &:hover {
    background: var(--accent-soft);
  }

  &:active {
    transform: scale(0.98);
  }
`

export const Footer = styled.div`
  margin-top: 1rem;
  text-align: center;

  font-size: 0.7rem;
  color: var(--text-secondary);
`