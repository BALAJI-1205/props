import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <>
    <div className='bg-blue-600 text-black flex justify-between '>
    <div className='bg-amber-300 p-1 rounded-2xl w-12  '>LOGO</div>
    <div className='flex gap-2'>
        <Link to ='/'>Home</Link>
        <Link to ='/about'>About</Link>
        <Link to ='/container'>Container</Link>
    
    </div>
    </div></>
  )
}

export default NavBar