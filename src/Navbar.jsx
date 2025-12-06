import React from 'react'
import  "./Navvbar.css";
import Landing from './Landing';
import Service from './Service';
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
  <nav className="navbar">

        <div className="A">
          <div className="aa">
            <span className="a yellow"></span>
            <span className="a blue"></span>
            <span className="a purple"></span>
            <span className="a pink"></span>
          </div>
          <h1>fanatic</h1>
        </div>


        <ul className="nav-links">
         <Link to="/"><li >Home </li></Link>
          <Link to="/service"><li>Service </li></Link>
         <Link to="/project"><li>Projects</li></Link>
          <li>Blog</li>
          <li>Pricing</li>
          <li>Contact</li>
        </ul>

        <div className="buttons">
          <button className="login">Log in</button>
          <button className="get-started">Get Started</button>
        </div>
      </nav>


  )
}

export default Navbar


