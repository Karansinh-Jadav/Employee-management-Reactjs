import React from 'react'

const AcceptTask = ({ data }) => {

   const handleComplete = () => {
    // Logic to mark the task as completed
    localStorage
  }
  return (
    <div className='shrink-0 w-80 h-full p-6 bg-linear-to-br from-yellow-400 to-orange-500  rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300'>
      
      <div className='flex justify-between items-center'>
        <h3 className='bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full'>
          {data.category}
        </h3>

        <h4 className='text-sm text-red-100'>
          {data.taskDate}
        </h4>
      </div>

      <h2 className='mt-5 text-2xl font-bold text-white leading-tight'>
        {data.taskTitle}
      </h2>

      <p className='text-sm text-red-100 mt-3 leading-relaxed'>
        {data.taskDescription}
      </p>

      <div className='flex justify-between gap-2 mt-8'>
        <button 
        onClick={handleComplete}
        className='flex-1 bg-green-500 hover:bg-green-600 text-white font-medium text-xs py-2 rounded-lg transition-all duration-200'>
          Mark as Completed
        </button>

        <button className='flex-1 bg-red-700 hover:bg-red-800 text-white font-medium text-xs py-2 rounded-lg transition-all duration-200'>
          Mark as Failed
        </button>
      </div>

    </div>
  )
}

export default AcceptTask