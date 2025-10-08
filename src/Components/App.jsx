import { useState , useEffect } from 'react'
import '../CSS/App.css'
import Todos from './Todos'

function App() {

  const [Test , setDeneme] = useState("Test")

  return (
    <div className='w-full flex flex-col items-center justify-center gap-5'>
      <h1 className='
        text-[#f1f1f1] my-3
          text-sm
          sm:text-base
          md:text-lg
          lg:text-xl
          xl:text-2xl
          2xl:text-3xl
      '>TODO</h1>
      <div className='w-full flex flex-col items-center justify-center gap-5' id='TodoAddDiv'>
        <input className='w-10/12 font-normal rounded-2xl border-solid border-2 border-sky-300 bg-transparent text-[#f1f1f1] text-center' id='NewTodoInput' type="text" />
        <button className='w-5/12 bg-sky-400 rounded-xl border-solid border-sky-900 border-4' id='TodoAddBTN'>Add Todo</button>
      </div>
      <hr />
      <div>
        <Todos ID={10} TODO={Test} />
      </div>
    </div>
  )
}
export default App
