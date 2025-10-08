import React from 'react'
import '../CSS/Todos.css'

export default function Todos({ID,TODO}) {
    
  return (
    <div className='TodoList'>
        <div key={ID}>
            {TODO}
        </div>
    </div>
  )
}
