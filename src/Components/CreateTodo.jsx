import React, { useState } from 'react'

export default function CreateTodo({CreateTodos}) {

    const [NewTodo,setNewTodo] = useState("")

    const createTodoFunc = () => {

        if(!NewTodo) return
        
        const Contents = {

            Id: Math.floor(Math.random() * 9999),
            Content: NewTodo

        }
        
        CreateTodos(Contents)
        setNewTodo('')
    }

  return (
      <div className='w-full flex flex-col items-center justify-center gap-5' id='TodoAddDiv'>
        <input className='w-10/12 font-normal rounded-2xl border-solid border-2 border-sky-300 bg-transparent text-[#f1f1f1] text-center' id='NewTodoInput' type="text" value={NewTodo} onChange={(e) => setNewTodo(e.target.value.trim())} />
        <button className='w-5/12 bg-sky-400 rounded-xl border-solid border-sky-900 border-4' id='TodoAddBTN' onClick={createTodoFunc}>Add Todo</button>
      </div>
  )
}
