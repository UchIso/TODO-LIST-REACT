import React from 'react'
import "../CSS/Todos.css"
import { FaCheck , FaRegEdit } from 'react-icons/fa';

export default function Todo({Todo , OnRemoveTodo}) {
  
  const {Id , Content} = Todo

  const RemoveTodo = ()=> { OnRemoveTodo(Id)}
  

  return (
    <div className='Todo' key={Id}>
      <div id='TodoText'>{Content}</div>
      <div id='TodoIcons' className='flex items-center justify-center gap-6'>
        <FaCheck className='hover:bg-sky-500' onClick={RemoveTodo}/>
        <FaRegEdit className='hover:bg-sky-500'/>
      </div>
    </div>
  )
}
