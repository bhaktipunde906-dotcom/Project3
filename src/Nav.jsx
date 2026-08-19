import React from 'react'

const Nav = () => {
  return (
    <div>
      <div className='n1'>
        <div>
          <img
            id='n1'
            src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYpkKKr8TkzgctzKf6r8PzmUDYJOWp6ddfClPmAdXZQA&s'
          ></img>
        </div>

        <div className='n2'>
          <a href='#Home' className='n4'>Home</a>
          <a href='#About' className='n4'>About</a>
          <a href='#Skills' className='n4'>Skills</a>
          <a href='#Contact' className='n4'>Contact</a>
        </div>
      </div>
    </div>
  )
}

export default Nav