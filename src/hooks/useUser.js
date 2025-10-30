import { useContext, useCallback } from 'react'
import { AppContext } from '../context/AppContext.jsx'

export function useUser() {
  const { user, setUser } = useContext(AppContext)

  const updateUser = useCallback((nextUser) => {
    setUser(nextUser)
  }, [setUser])

  const resetUser = useCallback(() => {
    setUser('Equipo React')
  }, [setUser])

  return { user, updateUser, resetUser }
}


