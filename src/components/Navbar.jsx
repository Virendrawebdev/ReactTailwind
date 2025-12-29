import React from 'react'

const Navbar = (props) => {
  return (
    <div className='w-screen h-15 bg-emerald-100 flex items-center justify-between py-5 px-25 text-1.5xl font-600 text-black border-2 rounded'>
      <h2 className='text-2xl w-150 text-blue-400  '>{props.title}</h2>
      {props.nav.map(function(e){
        return <div className='flex'>
      <h2 className='cursor-pointer px-5 py-2 rounded text-white font-bold bg-pink-500 hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 ... '>{e}</h2>
      </div>
      })}
      
    </div>
  )
}

export default Navbar
