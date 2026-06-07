import React, { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'


const CreateTask = () => {

  const {userData,setuserData} = useContext(AuthContext);


  const [taskTitle, setTaskTitle] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')
  const [taskDescription, setTaskDescription] = useState('')


  // const [task, setTask] = useState({})



  const submitHandler = (e) => {
    e.preventDefault()

    const newTask =
    {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    }


    const data = JSON.parse(localStorage.getItem('employees'))

    const employeeData = data.find((ele) => ele.firstName == assignTo)

    employeeData.taskNumbers.newTask++;

    employeeData.tasks.push(newTask);

    localStorage.setItem('employees', JSON.stringify(data));

    setuserData({
      ...userData,
      employees: data
    });

    console.log(employeeData);


    setTaskTitle('')
    setTaskDate('')
    setAssignTo('')
    setCategory('')
    setTaskDescription('')


  }
  return (
    <div className='p-8 bg-[#1c1c1c] mt-7 rounded-2xl shadow-lg border border-gray-800'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}
        className='flex flex-wrap w-full items-start justify-between'>

        <div className='w-1/2 pr-5'>

          <div>
            <h3 className='text-sm font-medium text-gray-300 mb-2'>
              Task Title
            </h3>
            <input
              className='w-4/5 px-3 py-2 text-sm bg-[#2a2a2a] border border-gray-700 rounded-lg outline-none focus:border-emerald-500 transition-all mb-5'
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder='Make a UI Design'
            />
          </div>

          <div>
            <h3 className='text-sm font-medium text-gray-300 mb-2'>
              Date
            </h3>
            <input
              className='w-4/5 px-3 py-2 text-sm bg-[#2a2a2a] border border-gray-700 rounded-lg outline-none focus:border-emerald-500 transition-all mb-5'
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
            />
          </div>

          <div>
            <h3 className='text-sm font-medium text-gray-300 mb-2'>
              Assign To
            </h3>
            <input
              className='w-4/5 px-3 py-2 text-sm bg-[#2a2a2a] border border-gray-700 rounded-lg outline-none focus:border-emerald-500 transition-all mb-5'
              type="text"
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              placeholder='Employee Name'
            />
          </div>

          <div>
            <h3 className='text-sm font-medium text-gray-300 mb-2'>
              Category
            </h3>
            <input
              className='w-4/5 px-3 py-2 text-sm bg-[#2a2a2a] border border-gray-700 rounded-lg outline-none focus:border-emerald-500 transition-all'
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder='Design, Dev, etc'
            />
          </div>

        </div>

        <div className='w-2/5 flex flex-col items-start'>
          <h3 className='text-sm font-medium text-gray-300 mb-2'>
            Description
          </h3>

          <textarea
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className='w-full h-48 px-4 py-3 text-sm bg-[#2a2a2a] border border-gray-700 rounded-lg outline-none resize-none focus:border-emerald-500 transition-all'
            cols="30"
            rows="10"
          ></textarea>

          <button
            className='w-full mt-5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-lg transition-all duration-200 shadow-md'
          >
            Create Task
          </button>
        </div>

      </form>
    </div>
  )
}

export default CreateTask
