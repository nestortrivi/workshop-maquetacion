import { createContext, useContext, useState } from 'react'

export const AppContext = createContext(undefined)

export function AppProvider({ children }) {
  const [user, setUser] = useState('Equipo React')

  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  )
}



