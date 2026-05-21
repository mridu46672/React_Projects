import React, { useState } from 'react'

function Todo() {

 const [input, setinput] = useState('')
 const [todo, settodo] = useState([])

 const handle = () => {

   settodo((todo) => {
     return todo.concat({
       text: input,
       id: Math.floor(Math.random() * 100)
     })
   })

   setinput('')
 }

 const remove = (id) => {
   settodo((todo) => todo.filter((todo) => todo.id !== id))
 }

 return (
   <div className='container'>

     <h2 className='Mridu'>
       ToDo-list app made by (Mridu)
     </h2>

     <input
       className='input'
       type="text"
       placeholder='New Todo'
       value={input}
       onChange={(e) => setinput(e.target.value)}
     />

     <button className='button' onClick={handle}>
       submit
     </button>

     <ul className='todos-list'>

       {todo.map((item) => (

         <li className='todo' key={item.id}>

           <span>{item.text}</span>

           <button
             className='close'
             onClick={() => remove(item.id)}
           >
             x
           </button>

         </li>

       ))}

     </ul>

   </div>
 )
}

export default Todo