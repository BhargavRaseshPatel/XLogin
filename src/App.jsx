import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showLogin, setShowLogin] = useState(true)
  const [validAuthenticate, setValidAuthenticate] = useState(true)
  const [data, setData] = useState({ username: '', password: '' })

  const handleSubmit = (e) => {
    e.preventDefault();
    // const username = e.target.username.value;
    // const password = e.target.password.value;

    // Example authentication logic
    if (data.username === "user" && data.password === "password") {
      setValidAuthenticate(true);
      setShowLogin(false);
    } else {
      setValidAuthenticate(false);
    }
  };

  return (
    <>
      <h1>Login Page</h1>

      {!validAuthenticate && <h4>Invalid username or password</h4>}

      {showLogin &&
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">
            Username
          </label>

          <input type="text" value={data.username} name="username" id="username" style={{ marginLeft: '18px' }} required onChange={(e) => setData((value) => ({...value, username : e.target.value }))}/>

          <br />
          <label htmlFor="password" style={{ paddingTop: '18px' }}>
            Password
          </label>

          <input type="password" value={data.password} name="password" id="password" style={{ marginLeft: '18px' }} required onChange={(e) => setData((value) => ({...value, password : e.target.value }))}/>

          <br />
          <button type='submit'>Submit</button>
        </form>}

      {!showLogin && <p>Welcome, user!</p>}
    </>
  )
}

export default App
