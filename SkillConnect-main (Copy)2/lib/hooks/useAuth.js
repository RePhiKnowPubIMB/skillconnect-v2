import { useState, useEffect, useCallback } from "react"
import { getAuthToken, setAuthToken } from "../api-client"

export const useAuth = () => {
  const [token, setToken] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedToken = getAuthToken()
    setToken(savedToken)
    setIsLoading(false)
  }, [])

  const login = useCallback((newToken) => {
    setAuthToken(newToken)
    setToken(newToken)
  }, [])

  const logout = useCallback(() => {
    setAuthToken(null)
    setToken(null)
  }, [])

  return { token, isLoading, login, logout, isAuthenticated: !!token }
}
