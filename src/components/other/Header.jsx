import React from 'react'

const Header = (props) => {

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    props.changeUser("")
  }
  // console.log({data});

  return (
    <div className='flex items-center justify-between bg-[#1c1c1c] p-5 rounded-2xl shadow-lg'>
      
      <h1 className='text-xl text-gray-300 font-medium'>
        Hello,
        <br />
        <span className='text-4xl font-bold text-white'>
          {props.data.firstName}👋
        </span>
      </h1>

      <button
        onClick={handleLogout}
        className='bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-3 rounded-xl transition-all duration-200 active:scale-95 shadow-md'
      >
        Log Out
      </button>

    </div>
  )
}

export default Header