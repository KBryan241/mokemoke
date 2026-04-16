import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)

  useEffect(() => {
    const storedUser = sessionStorage.getItem('moke_user')
    const storedRole = sessionStorage.getItem('moke_role')
    if (storedUser && storedRole) {
      setUser(JSON.parse(storedUser))
      setRole(storedRole)
    }
  }, [])

  function login(selectedRole, username) {
    const userData = { username }
    setUser(userData)
    setRole(selectedRole)
    sessionStorage.setItem('moke_user', JSON.stringify(userData))
    sessionStorage.setItem('moke_role', selectedRole)
  }

  function logout() {
    setUser(null)
    setRole(null)
    sessionStorage.removeItem('moke_user')
    sessionStorage.removeItem('moke_role')
  }

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
