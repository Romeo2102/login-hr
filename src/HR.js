import React, {useState} from 'react'

export default function HR() {
const [isLogin, setIsLogin] = useState(false); 
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [msg, setMsg] = useState('')
const [isOpen, setIsOpen] = useState(false);
const [submitted, setSubmitted] = useState(false);
const handleSubmit = (e) => {
  e.preventDefault();
  setSubmitted(true);
};

const closeLightbox = () => {
  setIsOpen(false);
  setSubmitted(false);
};
const handleInput = (event) => {
  console.log(event.target.value);
}
  return (
    <>
      <nav className='nav'>
      <ul class="nav-links">
      <li><a href="/HRpolicy">HR Policy</a></li>
      <li><a href="/Employeepolicy">Employee Policy</a></li>
      <li><a href="/About">About</a></li>
      <li><a href="/Contact">Contact</a></li>
    </ul>
      </nav>

      <div className='hr-container'>
        <h1>HR Dashboard</h1>
        <div className='hr-button-container'>
          <p>Add New Employee</p>
          <button className='open-btn' onClick={() => setIsOpen(true)}>Add Employee</button>
        </div>
        <p className='logout-link'>
          To return to the main screen, please click below
          <a href='/' onClick={() => setIsLogin(false)}> <br />Log out</a>
        </p>
      </div>

      {isOpen && (
        <div
          className="lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div
            className="lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="form-title"
          >
            <button
              className="close-btn"
              onClick={closeLightbox}
              aria-label="Close"
            >
              &times;
            </button>

            {submitted ? (
              <div>
                <h2>Thank You!</h2>
                <p>Your form was submitted successfully.</p>
                <button onClick={closeLightbox}>Close</button>
              </div>
            ) : (
              <>
                <h2 id="form-title">Enter Employee Information</h2>

                <form onSubmit={handleSubmit}>
                  <label>Full Name</label>
                  <input type="text" required />

                  <label>Department</label>
                  <select name="Department" id="Department" required>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Sales">Sales</option>
                  <option value="Marketing">Marketing</option>
                  <option value="IT Resources">IT</option>
                  </select>

                  <br />

                  <label>Email</label>
                  <input type="email" required />

                  <label>Job Title</label>
                  <input type="text" required />

                  <label>Salary</label>
                  <input type="number" required />

                  <label>Hire Date</label>
                  <input type="date" required />

                  <button type="submit" className="save-btn">Save Employee</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
