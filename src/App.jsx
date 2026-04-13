import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar';

function App() {
 const [count, setCount] = useState(0);

 function increase(){
  setCount(count+1)
 }
 function decrease(){
  setCount(count-1)
 }

  return (
    <div>
      <h1 className={{fontSize:'20px', color:'red'}}>Hello World !</h1>
      <h2>Count: {count}</h2>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      {/* <Navbar /> */}
    </div>
      
  )
}

export default App
