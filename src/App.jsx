import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showLogin, setShowLogin] = useState(true)
  const [validAuthenticate, setValidAuthenticate] = useState(true)

  const handleSubmit = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;

    // Example authentication logic
    if (username === "username" && password === "password") {
      setValidAuthenticate(true);
      setShowLogin(false);
    } else {
      setValidAuthenticate(false);
    }
  };

  return (
    <>
      <h1>Login Page</h1>

      {!validAuthenticate && <p>Invalid username or password</p>}

      {showLogin && 
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">
          UserName
        </label>

        <input type="text" name="username" id="username" style={{marginLeft : '18px'}} />

        <br />
        <label htmlFor="password" style={{paddingTop : '18px'}}>
          Password
        </label>

        <input type="password" name="password" id="password" style={{marginLeft : '18px'}} />

        <br /> 
        <button type='submit'>Submit</button>
      </form>}

      {!showLogin && <p>Welcome, user!</p> }
    </>
  )
}

export default App
