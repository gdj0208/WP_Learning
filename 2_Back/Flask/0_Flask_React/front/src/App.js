import React, {useState, useEffect} from 'react'

function App() {
  const [hello, setHello] = useState([])

  useEffect( () => {
    fetch("/hello")
    .then( response => response.json() )
    .then( hello => {setHello(hello)} )
    .catch((err) => console.log(err))
  }, [])

  return (
    <div>
      <h1>Testing!</h1>
      <div> {hello.map((hi, idx) => <p key={idx}>{hi}</p>)} </div>
    </div>
  )
}

export default App

