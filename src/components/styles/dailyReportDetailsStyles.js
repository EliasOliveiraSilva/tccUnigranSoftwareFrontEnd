import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
`;

export const Title = styled.h1`
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: var(--text-primary);
`;

export const InfoGroup = styled.div`
  margin-bottom: 1rem;
`;

export const Label = styled.span`
  font-weight: 600;
  color: var(--text-primary);
`;

export const Value = styled.span`
  margin-left: 0.5rem;
  color: var(--text-secondary);
`;

export const Description = styled.p`
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
  margin: 1.5rem 0;
  line-height: 1.6;
  color: var(--text-primary);
  white-space: pre-wrap;
`;

export const WarningDescription = styled(Description)`
    background-color: #b9ac82;
    color: #423202;
    border: 1px solid #FFE69C;
    padding: 10px;
    border-radius: 6px;
    margin-top: 10px;
`;

// export const TextArea = styled.textarea`
//   width: 100%;
//   min-height: 150px;
//   padding: 1rem;
//   border-radius: 8px;
//   border: 1px solid var(--border);
//   background: var(--bg-secondary);
//   color: var(--text-primary);
//   font-size: 0.95rem;
//   resize: vertical;
//   margin: 1.5rem 0;

//   &:focus {
//     outline: none;
//     border-color: var(--primary);
//   }
// `;
export const TextArea = styled.textarea`
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
  margin: 1.5rem 0;
  line-height: 1.6;
  color: var(--text-primary);
  width: 100%;
  font-size: inherit;
  font-family: inherit;
  resize: vertical;
  white-space: pre-wrap;

  &:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 1px var(--primary);
  }
`;

export const Input = styled.input`
background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
  margin: 1.5rem 0;
  line-height: 1.6;
  color: var(--text-primary);
  width: 100%;
  font-size: inherit;
  font-family: inherit;
  resize: vertical;
  white-space: pre-wrap;
`;

export const Select = styled.select`
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1rem;
  margin: 1.5rem 0;
  line-height: 1.6;
  color: var(--text-primary);
  width: 100%;
  font-size: inherit;
  font-family: inherit;
  resize: vertical;
  white-space: pre-wrap;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
`;

export const Button = styled.button`
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  border: none;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease-in-out;

  background-color: ${({ variant }) =>
    variant === "danger"
      ? "#dc3545"
      : variant === "secondary"
        ? "#6c757d"
        : "var(--primary)"};

  color: #ffffff;

  &:hover {
    filter: brightness(0.9);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const BackButton = styled(Button)`
  background-color: #6c757d;
`;