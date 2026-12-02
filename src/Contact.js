import React from 'react'

const Contact = () => {
  return (
    <>
      <nav className='nav'>
        <ul className="nav-links">
          <li><a href="/HRpolicy">HR Policy</a></li>
          <li><a href="/Employeepolicy">Employee Policy</a></li>
          <li><a href="/About">About</a></li>
          <li><a href="/Contact">Contact</a></li>
        </ul>
      </nav>

      <div className="container">
      <div className="form-container">
        <h1>Contact Us</h1>
        <p>Get in touch with us</p>
      </div>

      <div className="container">
        <div className="contact-header">
        </div>

        <div className="form-container">
          <form id="contactForm">
            <div className="form">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" required />
            </div>

            <div className="form">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" required />
            </div>

            <div className="form">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={10} name="message" required></textarea>
            </div>

            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
        <div> <p className='logout-link'></p>
    <p>To return to the main screen, please click below</p>
          <a href="/">Log out</a>
    </div>
      </div>
    </div>
    </>
  )
}

export default Contact
