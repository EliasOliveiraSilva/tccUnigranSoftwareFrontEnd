import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root {
    --bg-primary: #0b1220;
    --bg-secondary: #111827;
    --bg-tertiary: #1f2937;

    --text-primary: #e5e7eb;
    --text-secondary: #9ca3af;

    --accent: #60a5fa;
    --accent-soft: #93c5fd;

    --danger: #f87171;
    --border: #1f2937;

    --radius: 10px;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
  }

  body {
    background: var(--bg-primary);
    color: var(--text-primary);
    font-family: 'Inter', 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  ul {
    list-style: none;
  }

  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-thumb {
    background: var(--bg-tertiary);
    border-radius: 10px;
  }

  ::selection {
    background: var(--accent);
    color: #000;
  }
`