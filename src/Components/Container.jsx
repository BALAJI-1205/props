import  { useState } from 'react'
import Presentation  from "../Pages/Presentation"

const Container = () => {
    const [count,setCount]=useState(0)
    const Increment=()=>{
        setCount(count+1)
    }
       const Decrement=()=>{
        setCount(count-1)
    }
  return (
    <>
    <div className='bg-amber-300 text-center text-black p-5'>
        <div className='font-bold'>
            <h1>Technical</h1>
            <p>React.js</p>
            <p>nodejs</p>

        </div>
    
    </div>
      <div className='bg-amber-700 text-center p-5 '>
 <Presentation  press={count} onAdd={Increment} onSub={Decrement}/>
    </div>
    </>
  )
}

export default Container