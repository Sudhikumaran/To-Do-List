import React from 'react'

const Navbar = ({ dark, onToggleDark }) => {
  return (
    <nav className = 'flex justify-between items-center bg-violet-500 text-white py-2 px-4'>
        <div className = "logo">
            <span className="font-bold text-xl">Your To Do</span>
        </div>
        <div className='flex items-center gap-4'>
          <ul className = "hidden sm:flex gap-6">
              <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
              <li className='cursor-pointer hover:font-bold transition-all'>Your Tasks</li>
          </ul>
          <button onClick={onToggleDark} className='text-sm font-semibold bg-white/20 hover:bg-white/30 rounded px-3 py-1'>
            {dark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
    </nav>
  )
}

export default Navbar