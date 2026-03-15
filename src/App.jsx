import './App.css'
import './theme.css'
import { useReducer } from 'react';
import { FaSun, FaMoon  } from "react-icons/fa";
const initialData = {feild:"React.js", level:"Senior" ,Count:0,theme:"light"}
const reducer = (state, action) => {
   switch (action.type) {
     case "CHANGE_FETLD":
       return { ...state,feild:action .newValue };
         
      
    default:
     return state;
 }
};

function App() {
const [Data, dispatch] = useReducer(reducer,initialData );

  return (
    <div className= {`App  `}>
     
      <h1>My feild is{Data.feild} </h1>
     <button onClick={() => { 
      dispatch({ type: "CHANGE_FETLD", newValue:"Anguler" });
  
      
     }}>change feild</button>
     <br />
       <br />
     <h1 > I am a {Data.level} </h1>
     <button > Change Level</button>
     <br /> 
     <br />    
     <h1>Counter </h1>
     <button > change Number{Data.Count}</button>
      <br />
     <br />
    <div> <button  style={{marginRight:"20px" } }>Dark</button>
      <button  style={{marginRight:"20px"}}>light</button>
       <button >pank</button></div>
       <div>
           <button 
           style={{marginTop:"30px"}}>
            <FaMoon /> <FaSun />
           </button>
          
       </div>
    </div>
  )
}

export default App
        