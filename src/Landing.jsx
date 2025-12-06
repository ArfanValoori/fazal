import React from 'react'
import  "./Landinng.css";

const Landing = () => {
  return (
    <div>
            <div className="main">
        <div className="main-content">
          <h1>
            We are  Digital <br /> Agency.
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,
            sed diam voluptua. At vero eos et accusam et justo duo dolores et ea
            rebum.
          </p>
          <button className="main-btn">Get Started</button>
        </div>

        <div className="main-image">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRljStu6WBRZze7Tv1cewTON8_y_Ou84FmEjg&s" alt="Office" />
          <div className="quote-box">
            <span className="quote-mark">"</span>
            <p>
              Friends, such as we desire, are dreams and fables. Friendship demands
              the ability to do without it.
            </p>
            <h5>Ralph Waldo Emerson</h5>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
