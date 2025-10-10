import React, { useEffect, useState } from 'react'
import Todo from './Todo'
import '../CSS/Todos.css'

export default function Todos({Todos , OnRemoveTodo , OnEditTodo}) {

  return (
    <div id='TodoList' className='
    w-full h-auto flex flex-col gap-5 items-center justify-center
    min-h-5 border-sky-500 border-4 rounded-3xl py-10
    '>
      {
        Todos.length > 0? Todos && Todos.map((todo) => (
          
          <Todo key={todo.Id} Todo={todo} OnRemoveTodo={OnRemoveTodo} OnEditTodo={OnEditTodo} />
          
        )) : <p className='text-[#f1f1f1] text-3xl'>Not Have Todos</p>
      }
    </div>
  )
}
