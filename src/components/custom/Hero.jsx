import React from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='flex flex-col items-center mx-56 gap-9'>
      
      <h3
      className='font-extrabold text-[32px] text-center mt-16'
      style={{ marginTop: '-4px' }}
      >
        {/* f56551 */}
        {/* Discover Your Next Adventure with AI:
         Personalized Itineraries at Your Fingertips 
         Get Started, It's Free
         ek olarak bunlar da yazılabilir*/}
        <span className='text-[#6551f5]'>Plan Smarter And Travel Further</span>
        <span className='text-[#15077b]'style={{ marginTop: '-150px' }}><br />Your Travel Plans, Simplified and Personalized</span> </h3>
      {/* <p className='text-xl text-gray-500 text-center'>Your personal trip planner and travel curator, creating custom itineraries tailored to your interests and budget.</p> */}
   
      <Link to={'/create-trip'} style={{  color: 'white',marginTop:'-16px'}}>
        <Button style={{ backgroundColor: '#8676f7', color: 'white',marginTop:'-10px',position: 'relative', // z-index çalışsın diye
      zIndex: 10}}>Let's Start Your Journey</Button>
      </Link>

      <img src='/landing.png' className='' style={{ marginTop: '-170px', width: '1200px',
       height: 'auto',display:'block' }} />

    </div>
  )
}

export default Hero