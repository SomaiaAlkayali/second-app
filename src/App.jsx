import './App.css'
import './theme.css'
import { useReducer } from 'react';
import { FaSun, FaMoon  } from "react-icons/fa";
import { Link } from 'react-router-dom';
const initialData = {feild:"React.js", level:"Senior" ,Count:0,theme:"light"}
const reducer = (state, action) => {
   switch (action.type) {
     case "CHANGE_FETLD":
       return { ...state,feild:action .newValue };
     case "CHANGE_LEVEL":
       return { ...state,level:action .newValue };
     case "CHANGE_COUNT":
       return { ...state,Count:action .newValue };
     case "CHANGE_THEME":
       return { ...state,theme:action .newValue };
         
      
    default:
     return state;
 }
};

function App() {
const [Data, dispatch] = useReducer(reducer,initialData );

  return (
    <div className= {`App ${ Data.theme} `}>
     
      <h1>My feild is{Data.feild} </h1>
     <button onClick={() => { 
      dispatch({ type: "CHANGE_FETLD", newValue:"Anguler" });
  
      
     }}>change feild</button>
     <br />
       <br />
     <h1 > I am a {Data.level} </h1>
     <button onClick={() => {dispatch({ type: "CHANGE_LEVEL", newValue:"Junior" });
      
     }}> Change Level</button>
     <br /> 
     <br />    
     <h1 >Counter </h1>
     <button onClick={() => {dispatch({ type: "CHANGE_COUNT", newValue:Data.Count+1 });
      
     }} > change Number{Data.Count}</button>
      <br />
     <br />
    <div> <button onClick={() => {dispatch({ type: "CHANGE_THEME", newValue:"dark" });
      
     }} style={{marginRight:"20px" } }>Dark</button>
      <button onClick={() => {dispatch({ type: "CHANGE_THEME", newValue:"light" });
      
     }} style={{marginRight:"20px"}}>light</button>
       <button onClick={() => {dispatch({ type: "CHANGE_THEME", newValue:"pink"});
      
     }}>pink</button></div>
       <div>
           <button  onClick={() => {dispatch({ type: "CHANGE_THEME", newValue:Data.theme==="light"?"dark":"light"});}}
            style={{marginTop:"30px"}}>
            {Data.theme==="light"?<FaMoon />:<FaSun />}  
          
           </button>
          
       </div>
       <button style={{marginTop:"30px"}}> <Link to="/Home">Go to Home</Link></button>
    </div>
  )
}

export default App
        