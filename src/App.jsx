import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {v4 as uuidv4} from "uuid"
import './App.css'

function App() {
  const [todo ,settodo] = useState("");
  const [todos,settodos] = useState(() => {
    // ✅ initialize todos from localStorage
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

 
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleadd = () =>{

    if(todo.trim()===""){
      return;
    }
    settodos([...todos,{id:uuidv4(), value:todo,iscompleted:false}])
    settodo("");
  }

  const handlecheckbox = (id) =>{
        const item = todos.find((data)=>data.id == id) ;
        item.iscompleted = !item.iscompleted;
        settodos([...todos]);
  }
  const handleedit= (value,id) =>{
    settodo(value);
    const filt = todos.filter((data)=>data.id != id)
    settodos(filt);
  }

  const handledelete = (id) =>{
    const fil = todos.filter((data)=>data.id != id);
    settodos(fil);
  }

  return (
    
      <div className='w-full   flex justify-center '>
        <div className='mt-5 space-y-2 pl-2    lg:pl-15 pb-5 sm:w-[100%] md:pl-5    lg:w-[40%] md:w-[60%] shadow-2xl bg-gray-200 rounded-md'>

          <p className="w-full text-center text-xl  md:text-2xl font-semibold mt-3">Manage your Todo at one Places</p>
          <p className='font-semibold text-xl'>Add a Todo</p>

          <div className='flex gap-1 mr-2 '>
            <input type="text" className='border py-[6px] px-2 w-[80%] rounded-md ' value={todo} onChange={(e)=>settodo(e.target.value)}/>
            <button className='px-3 py-1 bg-green-400 text-white rounded-md cursor-pointer' onClick={handleadd}>Save</button>
          </div>
          {todos.length ?  
          (<div className='w-full space-y-2 '>

          <p className='font-semibold'>Your Todos</p>
            {
              todos.map((item)=>{
                return <div className='lg:w-[88%] sm:w-[95%] bg-white pl-2  py-2 flex mr-3  items-center justify-between border border-gray-200 rounded-md'>
                <div className='flex gap-3 items-center  w-[70%]'>
                  <input type="checkbox" onChange={()=>handlecheckbox(item.id)} />
                  <p className={item.iscompleted ?"line-through truncate break-words whitespace-normal" :'truncate break-words whitespace-normal'}>{item.value} </p>
                </div>
                <div className='flex items-center mr-1 gap-2 w-[30%] justify-end lg:mr-1 md:mr-2'>
                  <button className='px-3 py-1 bg-green-400 text-white cursor-pointer rounded-md  hover:bg-green-500' onClick={()=>handleedit(item.value,item.id)}>Edit</button>
                  <button className='px-3 py-1 bg-red-400 text-white cursor-pointer rounded-md hover:bg-red-500' onClick={()=>handledelete(item.id)}>Delete</button>
                </div>
              </div>
              })
            }
              
          </div>) : (<div className='font-semibold text-red-400'>Your todo is empty</div>
            
          )
        }
        </div>
      </div>
    
  )
}

export default App
