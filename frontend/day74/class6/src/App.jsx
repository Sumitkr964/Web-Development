import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const [allUsers, setAllUsers] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    setAllUsers([...allUsers, { title, email, phone }])

    setTitle('')
    setEmail('')
    setPhone('')
  }


  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input
          type="text"
          placeholder='Enter name'
          value={title}
          required
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />

        <input
          type="email"
          placeholder='Enter email'
          value={email}
          required
          onChange={(e) => {
            setEmail(e.target.value)
          }}
        />

        <input
          type="tel"
          placeholder='Enter phone number'
          value={phone}
          required
          onChange={(e) => {
            setPhone(e.target.value)
          }}
        />


        <button>Submit</button>
      </form>

      {allUsers.map(function (elem, idx) {
        return <div key={idx} style={{ marginBottom: '15px' }}>
          <h4>{elem.title}</h4>
          <p>{elem.email}</p>
          <h4>{elem.phone}</h4>
        </div>
      })}
    </div>
  )
}

export default App