import styled from "styled-components"

export const Container = styled.div`
    width: 100%;
`

export const FormContainer = styled.div`
    background: #1e293b;
    padding: 2rem;
    border-radius: 12px;
    max-width: 800px;
    margin: 0 auto;

    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
    border: 1px solid #334155;
`

export const Title = styled.h1`
    margin-bottom: 1.5rem;
    color: #fff;
`

export const Form = styled.form`
    background: #1e293b;
    padding: 2rem;
    border-radius: 12px;

    display: flex;
    flex-direction: column;
    gap: 1rem;
`

export const Row = styled.div`
    display: flex;
    gap: 1rem;

    @media (max-width: 768px) {
        flex-direction: column;
    }
`

export const InputGroup = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
`

export const Label = styled.label`
    color: #cbd5e1;
    margin-bottom: 0.3rem;
    font-size: 0.9rem;
`

export const Input = styled.input`
    padding: 0.7rem;
    border-radius: 6px;
    border: 1px solid #334155;

    background: #0f172a;
    color: #fff;

    outline: none;

    &:focus {
        border-color: #2563eb;
    }
`

export const TextArea = styled.textarea`
    padding: 0.7rem;
    border-radius: 6px;
    border: 1px solid #334155;

    background: #0f172a;
    color: #fff;

    min-height: 120px;

    outline: none;

    &:focus {
        border-color: #2563eb;
    }
`

export const Button = styled.button`
    margin-top: 1rem;
    padding: 0.9rem;

    background: #2563eb;
    color: #fff;

    border: none;
    border-radius: 8px;

    cursor: pointer;
    font-weight: bold;

    transition: 0.2s;

    &:hover:not(:disabled) {
        background: #1d4ed8;
    }

    &:disabled {
        cursor: not-allowed;
    }
`
