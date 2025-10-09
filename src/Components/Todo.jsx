import React from 'react'
import "../CSS/Todos.css"
import { FaCheck , FaRegEdit } from 'react-icons/fa';

export default function Todo({Todo}) {
  return (
    <div className='Todo'>
      <div id='TodoText'>{Todo.Content}</div>
      <div id='TodoIcons' className='flex items-center justify-center'>
        <button id="EditBTN"><FaRegEdit/></button>
        <button id="CompleteBTN"> <FaCheck/> </button>
      </div>
    </div>
  )
}
