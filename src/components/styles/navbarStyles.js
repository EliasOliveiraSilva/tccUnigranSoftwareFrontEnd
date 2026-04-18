// import styled from "styled-components";

// export const Container = styled.nav`
//     width: auto;
//     height: 70px;
//     /* background: #0f172a; */
//     background: #6c92bb;
//     color: #fff;
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//     padding: 0 2rem;
//     box-shadow: 0 2px 8px rgba(0,0,0,0.2);
// `
// export const Logo = styled.div`
//     font-size: 1.3rem;
//     font-weight: bold;
//     cursor: pointer;
//     color: #38bdf8;
//     &:hover {
//         opacity: 0.8;
//         }
// `
// export const NavLinks = styled.div`
//     display: flex;
//     gap: 1.5rem;
// `
// export const NavItem = styled.div`
//     cursor: pointer;
//     position: relative;
//     font-size: 0.95rem;
    
//     color: ${({ active }) => (active ? '#38bdf8' : '#cbd5f5')};
//     &:hover {
//         color: #38bdf8;
//     }
//     &::after {
//         content: '';
//         position: absolute;
//         width: ${({ active }) => (active ? '100%' : '0%')};
//         height: 2px;
//         bottom: -5px;
//         left: 0;
//         background: #38bdf8;
//         transition: 0.3s;
//     }
//     &:hover::after {
//         width: 100%;
//         }
// `
// export const RightSection = styled.div`
//     display: flex;
//     align-items: center;
//     gap: 1rem;
// `
// export const UserInfo = styled.div`
//     display: flex;
//     flex-direction: column;
//     align-items: flex-end;
//     span {
//         font-size: 0.9rem;
//         font-weight: bold;
//     }
//     small {
//         font-size: 0.7rem;
//         color: #94a3b8;
//     }
// `
// export const LogoutButton = styled.button`
//     background: #ef4444;
//     border: none;
//     color: white;
//     padding: 0.4rem 0.8rem;
//     border-radius: 6px;
//     cursor: pointer;
//     transition: 0.2s;
//     &:hover {
//         background: #dc2626;
//     }
// `

import styled from 'styled-components'

export const Container = styled.nav`
  width: 100%;
  height: 70px;

  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 2rem;
`

export const Logo = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;

  color: var(--accent-soft);

  &:hover {
    opacity: 0.85;
  }
`

export const NavLinks = styled.div`
  display: flex;
  gap: 1.2rem;
`

export const NavItem = styled.div`
  cursor: pointer;
  position: relative;
  font-size: 0.9rem;

  color: ${({ $active }) => $active ? 'var(--accent)' : 'var(--text-secondary)'};

  transition: 0.2s;

  &:hover {
    color: var(--accent-soft);
  }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -6px;

    width: ${({ $active }) => ($active ? '100%' : '0%')};
    height: 2px;

    background: var(--accent-soft);
    transition: 0.25s ease;
  }

  &:hover::after {
    width: 100%;
  }
`

export const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  span {
    font-size: 0.85rem;
    font-weight: 500;
  }

  small {
    font-size: 0.7rem;
    color: var(--text-secondary);
  }
`

export const LogoutButton = styled.button`
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-secondary);

  padding: 0.35rem 0.7rem;
  border-radius: var(--radius);

  font-size: 0.8rem;

  transition: 0.2s;

  &:hover {
    border-color: var(--danger);
    color: var(--danger);
    background: rgba(248, 113, 113, 0.08);
  }
`