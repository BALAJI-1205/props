import React, { useState } from 'react'

const Communication = () => {
    const [user]=useState([{id:1,email:"writting",sentence:"make"},{id:2,email:"format",sentence:"form"}])
    const COM=()=>{
alert('email')
    }
  return (
    <><div className='text-center  h-15 p-4 bg-gray-600  '>
        <button className='bg-green-600 rounded-2xl p-1' onClick={COM}>Tape</button>
        </div></>
  )
}

export default Communication