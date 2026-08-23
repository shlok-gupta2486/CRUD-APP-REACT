import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <header className='bg-purple-700 text-white flex justify-between items-center p-5'>
    <div>CRUD-APP</div>
    <nav className='flex gap-5 font-semibold'>
        <Link to={"/create"}>create User</Link>
        <Link to={"/all"}>All User</Link>

    </nav>
   </header>
  )
}

export default Navbar