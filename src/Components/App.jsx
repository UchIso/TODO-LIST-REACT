import { useState , useEffect } from 'react'
import '../CSS/App.css'
import CreateTodo from './CreateTodo'
import TodoList from './TodoList'

function App() {
  
  const [Todos,setTodos] = useState([])

  const createTodo = (newTodo) => {
    setTodos([...Todos , newTodo])
  }

  Todos.some(Todo => {
    console.log(Todo);
  })

  const RemoveTodo = TodoId => {
    setTodos([Todos.some((Todo) => {
      console.log(Todo.id);
      console.log(TodoId);
      console.log(Todo.id != TodoId)

    })])
  }

  return (
    <div className='w-full flex flex-col items-center justify-center gap-5'>
      <h1 className='text-[#f1f1f1] my-3 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl'>T O D O</h1>
        <CreateTodo CreateTodos={ createTodo } />
      <hr />
          <TodoList Todos={Todos} OnRemoveTodo={RemoveTodo} />
    </div>
  )
}
export default App
