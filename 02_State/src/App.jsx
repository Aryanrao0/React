import { useState } from "react"

function App() {
const [name,setName]=  useState("Aryan");

function handleClick(){
setName("Sumit");
console.log(name);

}


  return (
    <div onClick={handleClick}>Click ME
    <p>  {name}</p>
    </div>
  
  )
}

export default App