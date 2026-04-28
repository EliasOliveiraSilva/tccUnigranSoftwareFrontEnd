import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext()

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const fetchUser = async () => {
        try {
            const res = await fetch("http://localhost:3000/auth/me", {
                method: "GET",
                credentials: "include"
            })

            if (res.status === 401) {
                setUser(null)
                return
            }

            if (!res.ok) {
                const data = await res.json()
                throw new Error(data.message || "Erro ao buscar usuário!")
            }

            const data = await res.json()
            setUser(data.user)

        } catch (error) {
            console.error("Erro ao buscar usuário:", error)
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUser()
    }, [])

    const login = async (credentials) => {
        const res = await fetch("http://localhost:3000/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(credentials)
        })

        if (!res.ok) {
            throw new Error("Erro no login")
        }

        await fetchUser()
    }


    const logout = async () => {
        await fetch("http://localhost:3000/auth/logout", {
            method: "POST",
            credentials: "include"
        })

        setUser(null)
    }
    // Função utilitária de permissão
    const hasPermission = (resource, action) => {
        // if (!user || !user.role) return false;
        if (!user?.role?.permissions) return false;


        return user.role.permissions?.some(
            (perm) =>
                perm.resource === resource &&
                perm.action === action
        );
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, hasPermission }}>
            {children}
        </AuthContext.Provider>
    )
}

// hook customizado
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth deve ser usado dentro de um AuthProvider")
    }

    return context
    // return useContext(AuthContext)
}
