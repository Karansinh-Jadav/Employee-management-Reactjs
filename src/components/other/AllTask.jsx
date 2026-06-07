import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

  const authData = useContext(AuthContext);

  return (
    <div className='bg-[#1c1c1c] p-6 mt-5 rounded-2xl shadow-lg'>

      {/* Header */}
      <div className='bg-linear-to-r from-indigo-600 to-blue-600 text-white mb-3 py-3 px-5 flex rounded-xl font-semibold'>
        <h2 className='flex-1'>Employee Name</h2>
        <h5 className='flex-1 text-center'>New</h5>
        <h5 className='flex-1 text-center'>Active</h5>
        <h5 className='flex-1 text-center'>Completed</h5>
        <h5 className='flex-1 text-center'>Failed</h5>
      </div>

      {/* Employee List */}
      <div className='max-h-64 overflow-y-auto space-y-2'>

        {authData.userData.employees.map((elem, idx) => {
          return (
            <div
              key={idx}
              className='bg-[#262626] border border-gray-700 hover:border-emerald-500 hover:bg-[#2d2d2d] transition-all duration-200 py-3 px-5 flex rounded-xl items-center'
            >
              <h2 className='flex-1 font-medium text-white'>
                {elem.firstName}
              </h2>

              <h5 className='flex-1 text-center font-semibold text-blue-400'>
                {elem.taskNumbers.newTask}
              </h5>

              <h5 className='flex-1 text-center font-semibold text-yellow-400'>
                {elem.taskNumbers.active}
              </h5>

              <h5 className='flex-1 text-center font-semibold text-green-400'>
                {elem.taskNumbers.completed}
              </h5>

              <h5 className='flex-1 text-center font-semibold text-red-400'>
                {elem.taskNumbers.failed}
              </h5>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default AllTask