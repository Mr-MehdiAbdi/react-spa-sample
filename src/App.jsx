import UsersPage from './components/UsersPage'
import UserProvider from './Context/UserProvider'

function App() {
  return (
    <UserProvider>
      <UsersPage />
    </UserProvider>
  )
}

export default App
