import React from 'react'
import './Box.css'

const Skills = () => {
  return (
    <div>
      <br></br>

      <p id='s1'>Here are my main skills:</p>

      <div className='s2'>
        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxF2PMiDj55AXo7MX2kTXReicr7_9RkeUzCBxFnc4_og&s=10'></img>
          Javascript
        </p>

        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQt9_x3eNeHVoVCTOC6fvUzbKmDEB0QcvhHWIrmg9juw&s=10'></img>
          Java
        </p>

        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBqu-G4IKsukoN0PnnX4tvpJoMl4LQjZ4WO5bfQxhyjw&s=10'></img>
          C
        </p>

        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsljvlS8ZtjtGYQHpdGW4srwW_UiXeLwJLUR0LVbpMig&s=10'></img>
          C++
        </p>

        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxv3zIVr3iZDVAhJJvKGG8CVg0WcuKfGkAF0YeXhuYtg&s=10'></img>
          HTML
        </p>

        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN4oQtJTDpUszMQSxUg8dI_bGyASqbn_fqRku_f5epmg&s=10'></img>
          CSS
        </p>

        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDJ1NORtxhB9qB0ZhExv8Bm_DzhTt5bdpEOoP4rPPecg&s=10'></img>
          SQL
        </p>

        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10'></img>
          React
        </p>

        <p className='s1'>
          <img id='s2' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3okoVB6kjjT0nM98EwhozVLWRmyYV_pDDLHr2x06gtg&s=10'></img>
          Python
        </p>
      </div>

      <p id='s3'>My Projects</p>

      <div className='s3'>
        <p className='s4'>
          <a href='https://github.com/bhaktipunde906-dotcom/Project'>
            <b id='s4'>Project</b>
          </a>

          <p className='s5'>
            <b>Project: MyLibrary – Book Library Website</b>
            <p>Technology: React, Vite, JavaScript/JSX, CSS</p>
            <p>Routing: React Router DOM</p>
            <p>Main pages: Home, Books, About, Error/404</p>
            <p>BrowserRouter: Enables routing</p>
            <p>Routes & Route: Connect URLs to components</p>
            <p>Link: Navigates between pages</p>
            <p>useNavigate: Navigates using JavaScript</p>
            <p>All.css: Handles styling</p>
            <p>Main purpose: Display and explore books through a simple React website.</p>
          </p>
        </p>

        <p className='s4'>
          <a href='https://github.com/bhaktipunde906-dotcom/Project2'>
            <b id='s4'>Project2</b>
          </a>

          <p className='s5'>
            <b>Project: Movie Box / Movie Search Website</b>
            <p>Technology: React, Vite, JavaScript/JSX, CSS</p>
            <p>API: TVMaze API</p>
            <p>Routing: React Router DOM</p>
            <p>Main pages: Home and Detail</p>
            <p>Main purpose: Search for movies/TV shows and view their information</p>
          </p>
        </p>

        <p className='s4'>
          <a href='https://github.com/bhaktipunde906-dotcom/Webpage'>
            <b id='s4'>Webpage</b>
          </a>

          <p className='s5'>
            <b>Project: My Website</b>
            <p>Technology: React, Vite, JavaScript/JSX, CSS</p>
            <p>Purpose: A simple beginner-friendly website demonstrating basic HTML/CSS-style webpage structure in React.</p>
            <p>Main file: App.jsx</p>
            <p>Styling: Bhakti1.css</p>
            <p>Pages: It is currently a single-page website, not a React Router project.</p>
            <p>Navigation items: Home, About, Services, Contact</p>
            <p>Main sections: Welcome section, Learn More button, and About Us section.</p>
          </p>
        </p>
      </div>
    </div>
  )
}

export default Skills