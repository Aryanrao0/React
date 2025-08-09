import React from 'react'

function Events() {
    function handleChange(){
        console.log("hii");
        
    }
  return (
    <div >
    <h1 onClick={()=>console.log("hii")}> HII Aryan</h1>
    <input type="text"  onMouseMove={handleChange}  />

    </div>
  )
}

export default Events