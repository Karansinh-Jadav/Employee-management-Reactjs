import React, { useState } from 'react'

const Login = ({ handleLogin }) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submitHandler = (e)=>{
        e.preventDefault();
        handleLogin(email,password);
        setEmail('')
        setPassword('')
      
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center bg-[#111827]'>

  <div className='w-100 bg-[#1f2937] border border-emerald-500 rounded-3xl p-10 shadow-2xl'>

    <h1 className='text-3xl font-bold text-white text-center mb-8'>
      Welcome Back 👋
    </h1>

    <form
      onSubmit={(e) => {
        submitHandler(e)
      }}
      className='flex flex-col gap-4'
    >

      <input
        required
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
        }}
        className='w-full text-white bg-[#374151] border border-gray-600 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 transition-all'
        type="email"
        placeholder='Enter your email'
      />

      <input
        required
        value={password}
        onChange={(e) => {
          setPassword(e.target.value)
        }}
        className='w-full text-white bg-[#374151] border border-gray-600 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 transition-all'
        type="password"
        placeholder='Enter your password'
      />

      <button
        className='mt-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 active:scale-95 shadow-md'
      >
        Log In
      </button>

    </form>

  </div>

</div>
  )
}

export default Login
