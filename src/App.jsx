import { AppProvider } from './context/AppContext.jsx'
import { HelloButton } from './components/HelloButton.jsx'
import { UserCard } from './components/UserCard.jsx'

export function App() {
  return (
    <AppProvider>
      <div>
        <h1>React + JavaScript</h1>
        <UserCard />
        <HelloButton />
      </div>
    </AppProvider>
  )
}


