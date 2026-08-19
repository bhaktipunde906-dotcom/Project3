import React from 'react'
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Skills from './Skills';
import './Box.css';
import Nav from './Nav';

const App = () => {
  return (
    <div>
      <div className='nav'>
        <Nav></Nav>
      </div>

      <div id='Home'>
        <Home></Home>
      </div>

      <div id='About'>
        <About></About>
      </div>

      <div id='Skills'>
        <Skills></Skills>
      </div>

      <div id='Contact'>
        <Contact></Contact>
      </div>
    </div>
  )
}

export default App