import './App.css'
import './theme.css'
import { useState } from 'react';
import { FaSun, FaMoon  } from "react-icons/fa";
function App() {
const [feild , setFeild] = useState("React");
const [Level, setLevel] = useState("senior");
 const [Number, setNumber] = useState(0 );
const [theme, setTheme] = useState();
  return (
    <div className= {`App ${theme}`}>
     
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
    <div> <button  onClick={() => { setTheme("dark")}} style={{marginRight:"20px" } }>Dark</button>
      <button onClick={() => { setTheme("light")}} style={{marginRight:"20px"}}>light</button>
       <button onClick={() => {setTheme("pink")}}>pank</button></div>
       <div>
           <button onClick={() => { setTheme(theme==="dark"?"light":"dark")}}
           style={{marginTop:"30px"}}>
            {theme==="dark"?<FaMoon />: <FaSun />}
            </button>
          
       </div>
    </div>
  )
}

export default App
        