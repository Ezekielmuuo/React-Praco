import { useState, useEffect } from 'react'


function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    setCount(100)
    alert('Youve changed counter to + counter!')
  }, []);
  
  return (
    <>
      <div className='App'>

        <button onClick={() => setCount((count) => count - 1)}>-</button>

        <h1>{count}</h1>

      <button onClick={() => setCount((count) => count + 1)}>+</button>

      


      </div>
    </>
  )
}

export default App
