import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authApi, UserInfo } from '../api/auth'

interface AuthContextType {
  user: UserInfo | null
  isLoading: boolean
  login: (login: string, password: string) => Promise<void>
  register: (login: string, name: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      // Проверяем, валиден ли токен, загружая информацию о пользователе
      authApi
        .getUserInfo()
        .then((userInfo) => {
          setUser(userInfo)
        })
        .catch(() => {
          localStorage.removeItem('access_token')
        })
        .finally(() => {
          setIsLoading(false)
        })
    } else {
      setIsLoading(false)
    }
  }, [])

  const login = async (login: string, password: string) => {
    const response = await authApi.login({ login, password })
    localStorage.setItem('access_token', response.access_token)
    const userInfo = await authApi.getUserInfo()
    setUser(userInfo)
  }

  const register = async (login: string, name: string, password: string) => {
    await authApi.register({ login, name, password })
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
