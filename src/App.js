import { useState } from "react";

function App(){
const [fruits,setFruits] = useState(['Apple', 'Banana', 'Mango', 'Orange', 'Grapes']);
const [input,setInput] = useState('');

const addFruiuts = () =>{
  if(input ==='') return;
  setFruits([...fruits,input]);
  setInput('');
}

const removeFruits = (index) =>{
  setFruits(fruits.filter((_,i) => i !== index))
};

return (
  <div style={{textAlign:'center',margin:'50px'}}>
    <h1>Fruits List</h1>
    <input value={input} onChange={(e)=>
      setInput(e.target.value)} placeholder="Enter a fruits"/>

      <button onClick={addFruiuts}>Add</button>
      <ul style={{listStyle:"none"}}>
        {fruits.map((fruit, index) =>(
          <li key={index}>
            {fruit}
            <button style={{marginLeft:'10px'}} onClick={() => removeFruits(index)}>Remove</button>
          </li>
        ))}
      </ul>

  </div>
)
}
export default App;