import React from 'react'
import { useState } from 'react'
import "../CSS/Todos.css"
import { CiSquareRemove , CiSquareCheck , CiEdit , CiSaveDown2 } from "react-icons/ci";

export default function Todo({Todo , OnRemoveTodo , OnEditTodo}) {
  
  const {Id , Content} = Todo

  const [Editable, setEditable] = useState(false)
  const [Checkable, setCheckable] = useState(false)
  const [EditInput, setEditInput] = useState(Content)

  const RemoveTodo = ()=> {OnRemoveTodo(Id)}
  
  const EditTodo = ()=>{
    
    const NewTodoContent = {
      Id: Id,
      Content:EditInput
    }
    OnEditTodo(NewTodoContent)
    setEditable(false)
  }

  return (
    <div className='Todo' key={Id}>
      <div id='TodoText'>
        { 

          Editable? <textarea className='w-full font-normal rounded-lg border-solid border-2 border-sky-300 bg-transparent text-[#f1f1f1]' type="text" value={EditInput} onChange={(e) => setEditInput(e.target.value)} />
          : 
          Checkable? <s className='text-[#a1a1a1]'>{Content}</s> : <p>{Content}</p> 
          
        }
      </div>

        {
          
        Editable ?
        <div className='flex gap-2 items-center justify-center'>
            
            <CiSaveDown2 className='hover:bg-sky-500 rounded-md' onClick={EditTodo}/> 
            <CiSquareRemove className='hover:bg-red-500 rounded-md' onClick={()=>{setEditable(false)}}/> 

        </div> 
          : 
        Checkable ? 
        <div className='flex gap-2 items-center justify-center'>
             
            <CiSquareRemove className='hover:bg-red-500 rounded-md' onClick={()=>{setCheckable(false)}}/> 

        </div>
          :
        <div id='TodoIcons' className='flex items-center justify-center gap-2'>
          
          <CiSquareRemove className='hover:bg-red-500 rounded-md' onClick={RemoveTodo}/>
          <CiSquareCheck className='hover:bg-sky-500 rounded-md' onClick={()=> {setCheckable(true)}}/>
          <CiEdit className='hover:bg-sky-500 rounded-md ' onClick={() => {setEditable(true)}}/>
          
        </div>

        }
    </div>
  )
}
