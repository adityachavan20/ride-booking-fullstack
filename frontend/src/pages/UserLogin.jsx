import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const UserLogin = () => {
const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const [_userData, setUserData] = useState({})


const submitHandler =(e)=>{
e.preventDefault();
setUserData({
  email:email,
  password:password
})

setEmail('')
setPassword('') 
  }

  return (
    <div className='p-7  h-screen flex flex-col justify-between'>
      <div>
        <img className='w-16 mb-10' src="https://1000logos.net/wp-content/uploads/2021/04/Uber-logo.png" alt='Uber logo' />
        
        <form onSubmit={(e)=>{
          submitHandler(e)  
          }}>
          <h3 className='text-lg font-medium mb-2'>What's your email</h3>
          <input  
            required
            value={email  }
            onChange={(e)=>{
              setEmail(e.target.value)
            }}
            className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
            type="email" 
            placeholder='email@example.com'  
          />

          <h3 className='text-lg font-medium mb-2'>Enter Password</h3>

          <input
            required 
            value={password}
            onChange={(e)=>{
              setPassword(e.target.value)
            }}
            className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
            type="password" 
            placeholder='password' 
          />

          <button className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 w-full text-lg'>
            Login
          </button>
   <p className='text-center'>New here? <Link to='/signup' className='text-blue-600'>Create new Account</Link></p>

        </form>   
        </div>  

        <div>
        <Link to='/captain-login' 
         className='bg-green-500 flex items-center justify-center text-white font-semibold md-5 rounded px-4 py-2 w-full text-lg'>
        Sign in as Captain</Link>
        <div>
        
        
        </div>
      </div>
    </div>
  ) 
} 

export default UserLogin
