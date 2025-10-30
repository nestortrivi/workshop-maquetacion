import { useState } from 'react'
import { useUser } from '../hooks/useUser.js'

export function HelloButton() {
  const { user, updateUser } = useUser()
  const [clickCount, setClickCount] = useState(0)

  return (
    <div className="card">
      <p>Hola, {user}!</p>
      <button onClick={() => setClickCount((previousCount) => previousCount + 1)}>Clics: {clickCount}</button>
      <div style={{ marginTop: 12 }}>
        <input
          placeholder="Nombre del usuario"
          aria-label="Nombre"
          onChange={(event) => updateUser(event.target.value)}
        />
      </div>
    </div>
  )
}


