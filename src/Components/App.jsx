import { useState , useEffect } from 'react'
import '../CSS/App.css'
import Todos from './Todos'
import CreateTodo from './CreateTodo'

function App() {
  
  const [Todos,setTodos] = useState([])

  const createTodo = (newTodo) => {
    setTodos([...Todos , newTodo])
    console.log(Todos);
    
  }

  return (
    <div className='w-full flex flex-col items-center justify-center gap-5'>
      <h1 className='text-[#f1f1f1] my-3 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl'>TODO</h1>
        <CreateTodo CreateTodos={ createTodo } />
      <hr />
        {/* <Todos /> */}
    </div>
  )
}
export default App
