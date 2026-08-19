import React from 'react'
import './Box.css'

const Contact = () => {
  return (
    <div>
      <p id='c4'>Contacts</p>

      <div className='mainc'>
        <div className='c1'>
          <img
            id='s2'
            src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn9XUDCcV8ckF5KnqCkvli7q_Gf3kFLVz1rWSe-KU9gw&s=10'
          ></img>

          <p id='c1'>Email</p>
          <p id='c2'>xxxxxx4454</p>
          <p id='c3'>bhaktipunde906@gmail.com</p>
        </div>

        <div className='c1'>
          <img
            id='s2'
            src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2ZBsDfvQ2isYjlPw4O0rDUM4FLIylJaS3WQ04z3ya_g&s=10'
          ></img>

          <p id='c1'>Linkedin</p>
          <p id='c3'>Bhakti_xxx7</p>
        </div>

        <div className='c1'>
          <img
            id='s2'
            src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwPs4aLjB6PrVFbGobXz0h7wluc7p07sCyaPnyTHvWSA&s=10'
          ></img>

          <p id='c1'>Github</p>
          <p id='c3'>BhaktiPunde</p>
        </div>
      </div>

      <p id='c5'>Note: For learning only..</p>
    </div>
  )
}

export default Contact