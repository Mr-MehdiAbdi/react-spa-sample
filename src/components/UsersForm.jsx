import { useContext, useState } from 'react'
import { UserContext } from '../Context/UserProvider'

function UsersForm() {
  const [name, setName] = useState('')
  const { users, setUsers } = useContext(UserContext)
  const addHandler = () => {
    setUsers((users) => [
      ...users,
      { id: Math.floor(Math.random() * 100), name: name },
    ])
  }
  return (
    <div>
      <input
        type="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addHandler}>Add</button>
    </div>
  )
}

export default UsersForm
