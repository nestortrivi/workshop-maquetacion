import { useUser } from '../hooks/useUser.js'

export function UserCard() {
  const { user, resetUser } = useUser()

  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <p>Usuario actual: <strong>{user}</strong></p>
      <button onClick={resetUser}>Restablecer usuario</button>
    </div>
  )
}


