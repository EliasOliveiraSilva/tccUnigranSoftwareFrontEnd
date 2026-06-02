import styled from "styled-components"

export const Container = styled.div`
    display: flex;
    justify-content: center;
    margin-top: 2rem;
`

export const OccurrenceCard = styled.div`
    width: 100%;
    max-width: 700px;

    background: var(--bg-secondary);
    /* border: 1px solid var(--border); */
    
    border: 2px solid #ca1e07;
    border-radius: var(--radius);

    padding: 2rem;
`

export const Header = styled.div`
    margin-bottom: 1.5rem;
`

export const Title = styled.h2`
    font-size: 1.4rem;
`

export const Subtitle = styled.p`
    color: var(--text-secondary);
    font-size: 0.9rem;
`

export const InfoGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;

    margin-bottom: 1.5rem;
`

export const InfoItem = styled.div`
    display: flex;
    flex-direction: column;
`

export const Label = styled.span`
    font-size: 0.8rem;
    color: var(--text-secondary);
`

export const Value = styled.strong`
    margin-top: 0.3rem;
`

export const Description = styled.div`
    margin-top: 1rem;

    p {
        margin-top: 0.5rem;
        line-height: 1.5;
    }
`

export const Button = styled.button`
    width: 100%;
    margin-top: 2rem;

    border: none;
    border-radius: var(--radius);

    padding: 1rem;

    cursor: pointer;

    font-weight: bold;

    background: #2563eb;
    color: white;

    transition: 0.2s;

    &:hover {
        opacity: 0.9;
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        background: #757474;
    }
`
