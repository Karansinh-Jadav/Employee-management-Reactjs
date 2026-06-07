import React from 'react'

const Complete = ({ data }) => {
  return (
    
      <div className='shrink-0 w-80 h-full p-6 bg-linear-to-br from-emerald-500 to-green-600 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300'>
        
        <div className='flex justify-between items-center'>
          <h3 className='bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full'>
            {data.category}
          </h3>

          <h4 className='text-sm text-green-100'>
            {data.taskDate}
          </h4>
        </div>

        <h2 className='mt-5 text-2xl font-bold text-white'>
          {data.taskTitle}
        </h2>

        <p className='text-sm text-green-100 mt-3 leading-relaxed'>
          {data.taskDescription}
        
        </p>

        <div className='mt-6'>
          <button className='w-full bg-green-700 font-semibold py-2 rounded-lg hover:bg-green-800 transition-all duration-200'>
            Completed ✓
          </button>
        </div>

      </div>
    
  )
}

export default Complete