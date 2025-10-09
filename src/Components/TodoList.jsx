import React, { useEffect, useState } from 'react'
import Todo from './Todo'
import '../CSS/Todos.css'

export default function Todos({Todos}) {

  return (
    <div className='w-full h-auto border-sky-500 border-2'>
      {
        Todos && Todos.map((todo) => (
          <Todo key={todo.Id} Todo={todo} />
        ))
      }
    </div>
  )
}
