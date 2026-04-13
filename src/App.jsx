import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar';

function App() {
 const [count, setCount] = useState(0);
 const [add, setAdd] = useState(0);

 function increase(){
  setCount(count+1)
 }
 function decrease(){
  setCount(count-1)
 }

 const Addition = (a, b)=>{
    // setAdd(6+6);
    setAdd(a+b);
 }

  return (
    <div>
      <h1>Hello World !</h1>
      <h2>Count: {count}</h2>
      <h4>Add: {add}</h4>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={()=> Addition(10,20)}>Add Number</button>
      {/* <Navbar /> */}
    </div>
      
  )
}

export default App
