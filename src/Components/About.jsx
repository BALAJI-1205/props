import { useState } from 'react'

const About = () => {
    const [count,setCount]=useState("HELLO")
    const value =()=>{
        setCount("HII!")
    }

  return (
    <div className='bg-amber-400 text-black font-bold p-7 text-center'>About
    <div>
        <h1>{count}</h1>
        <button onClick={value}>clickme</button>
    </div>
    </div>

  )
}

export default About