import { useState } from 'react'

const Home = () => {
    const [count,setCount]=useState([1,5,0,8,6,2,2])
    const value =()=>{
        setCount([5,2,5,2,5])
    }

  return (
    <div className='bg-amber-400 text-black font-bold p-7 text-center'>home
    <div>
        <h1>{count[2]}</h1>
        <button onClick={value}>clickme</button>
    </div>
    </div>

  )
}

export default Home