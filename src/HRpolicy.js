import React from 'react'

const HRpolicy = () => {
  return (
    <>
      <nav className="nav">
        <ul className="nav-links">
          <li><a href="/HRpolicy">HR Policy</a></li>
          <li><a href="/Employeepolicy">Employee Policy</a></li>
          <li><a href="/About">About</a></li>
          <li><a href="/Contact">Contact</a></li>
        </ul>
      </nav>

      <div className="container">
        <div className="form-container" id="Employee_policy">
          HR Policy
        </div>

        <div className="about-content">
          <p>Learn more about our Human Resource policies</p>
          <h2>HR Handbook – General Workplace Policies</h2>
          <p>Employees are expected to arrive at work on time and be prepared to begin their scheduled shifts. If an employee is unable to report to work, they must notify their supervisor as soon as possible.</p>

          <h2>Purpose</h2>
          <p>The purpose of this Human Resources Policy is to establish workplace guidelines, expectations, and procedures for all employees. This policy is designed to maintain a professional, respectful, safe, and productive working environment.</p>

          <h2>Attendance and Punctuality</h2>
          <p>All employees are expected to maintain a clean, professional appearance. Clothing should be appropriate for the workplace and should not contain offensive language or images.</p>

          <h2>Workplace Behavior</h2>
          <ul>
            <li>Employees are expected to arrive at work on time and follow their assigned schedules.</li>
            <li>Employees must notify their supervisor if they are unable to report to work.</li>
            <li>Excessive tardiness or unexcused absences may result in disciplinary action.</li>
            <li>Employees must request time off in advance whenever possible.</li>
          </ul>

          <h2>Breaks and Lunch Periods</h2>
          <p>Employees are expected to take breaks and lunch periods according to their assigned schedules and company guidelines.</p>
          <div> <p className='logout-link'></p>
    <p>To return to the main screen, please click below</p>
          <a href="/">Log out</a>
    </div>
        </div>
      </div>
    </>
  )
}

export default HRpolicy