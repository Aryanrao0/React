import React from 'react'

function RenderLists() {
const aryan =[{id:1,name:"aryan"},{id:2,name:"sumit"},{id:3,name:"amulya"}]

  return (
    <div>
        {aryan.map((item)=>{
       return <h1 key={item.id}>{item.name}</h1>
        })}
    </div>
  )
}

export default RenderLists