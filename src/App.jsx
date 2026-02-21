import './App.css'
import { useState } from 'react';
function App() {
const [feild , setFeild] = useState("React");
const [Level, setLevel] = useState("senior");
 const [Number, setNumber] = useState(0 );
  return (
    <div>
     
      <h1>My feild is{feild}</h1>
     <button onClick={() => setFeild("Anguler")}>change feild</button>
     <br />
       <br />
     <h1 > I am a {Level} </h1>
     <button onClick={() => {setLevel("junior")}}> Change Level</button>
     <br />
     <br />
     <h1>Counter {Number}</h1>
     <button onClick={() => {setNumber(Number+1)}}> change Number</button>
      <br />
     <br />

    </div>
  )
}

export default App
