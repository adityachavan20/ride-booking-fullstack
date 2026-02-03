import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
         <div className ="bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200')] h-screen pt-8 flex justify-between flex-col w-full">


<img className='w-16 ml-8' src="https://1000logos.net/wp-content/uploads/2021/04/Uber-logo.png" alt='Uber logo' />  

     <div className = 'bg-white p-7 py-4 px-4'>
       <h2 className='text-3xl font-bold'>Get Started with Uber</h2>
        <Link to='/login' className='flex items-center justify-center  w-full bg-black text-white py-2 rounded mt-5  '>Continue</Link> 
     </div>
    </div>
    </div>  
  )
}

export default Home
