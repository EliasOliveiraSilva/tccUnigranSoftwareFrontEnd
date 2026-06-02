import { useNavigate, useLocation } from "react-router-dom";
import { Container, Logo, NavLinks, NavItem, RightSection, UserInfo, LogoutButton } from "./styles/navbarStyles.js"
import { useAuth } from "./context/AuthContext.jsx";

export default function NavBar() {
    const navigate = useNavigate()
    const location = useLocation()
    const { user, logout, hasPermission, loading } = useAuth()

    const handleLogout = async () => {
        await logout()

        navigate("/")
    }

    if (loading) return null

    const menu = [
        { label: 'Dashboard', path: '/dashboard', resource: 'dashboard' },
        { label: 'Lista de Ocorrências', path: '/daily-reports', resource: 'dailyReports' },
        { label: 'Lista de Relatórios', path: '/report-events', resource: 'dailyReports' },
        { label: 'Cadastrar Relatório', path: '/reports', resource: 'reports' },
        { label: 'Câmeras', path: '/cameras', resource: 'cameras' },
        { label: 'Veículos', path: '/vehicle', resource: 'dailyReports' },
        { label: 'Ocorrências', path: '/occurrences', resource: 'occurrences' },
        { label: 'Eventos', path: '/changes', resource: 'changes' },
    ]

    const filteredMenu = menu.filter((item) =>
        hasPermission(item.resource, "read")
    );

    return (
        <Container>
            <Logo onClick={() => navigate('/dashboard')}>SIVICOP</Logo>
            <NavLinks>
                {filteredMenu.map((item) => (
                    <NavItem
                        key={item.path}
                        $active={location.pathname === item.path}
                        onClick={() => navigate(item.path)}
                    >
                        {item.label}
                    </NavItem>
                ))}
            </NavLinks>
            <RightSection>
                <UserInfo>
                    <span>{user?.name || "..."}</span>
                    <small>{user?.role?.name || ""}</small>
                </UserInfo>
            </RightSection>
            <LogoutButton onClick={handleLogout}>Sair</LogoutButton>
        </Container>
    )
}
