import React from 'react'

export default function TaskListNumber({ data }) {
  return (
    <div className='flex gap-5 mt-10'>

      <div className='w-1/4 bg-linear-to-br from-blue-500 to-indigo-600 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300'>
        <h2 className='text-4xl font-bold text-white'>
          {data.taskNumbers.newTask}
        </h2>
        <h3 className='text-lg text-blue-100 mt-2'>
          New Tasks
        </h3>
      </div>

      <div className='w-1/4 bg-linear-to-br from-emerald-500 to-green-600 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300'>
        <h2 className='text-4xl font-bold text-white'>
          {data.taskNumbers.completed}
        </h2>
        <h3 className='text-lg text-green-100 mt-2'>
          Completed Tasks
        </h3>
      </div>

      <div className='w-1/4 bg-linear-to-br from-yellow-400 to-orange-500 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300'>
        <h2 className='text-4xl font-bold text-white'>
          {data.taskNumbers.active}
        </h2>
        <h3 className='text-lg text-yellow-100 mt-2'>
          Active Tasks
        </h3>
      </div>

      <div className='w-1/4 bg-linear-to-br from-red-500 to-red-700 p-6 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300'>
        <h2 className='text-4xl font-bold text-white'>
          {data.taskNumbers.failed}
        </h2>
        <h3 className='text-lg text-red-100 mt-2'>
          Failed Tasks
        </h3>
      </div>

    </div>
  )
}