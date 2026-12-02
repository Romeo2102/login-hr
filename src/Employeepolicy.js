import React from 'react'
import { useNavigate } from 'react-router-dom';
export default function Employeepolicy() {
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
    <div className="container">
    <div className="form-container" id="Employee_policy">
    Employee Policy</div>
    
    <div class="about-content">
        <p>Learn more about our employee policies</p>
        <h2>Employee Handbook – General Workplace Policies</h2>
        <p>Employees are expected to arrive at work on time and be prepared to begin their scheduled shifts. If an employee is unable to report to work, they must notify their supervisor as soon as possible.</p>
        
        <h2>Dress Code</h2>
        <p>All employees are expected to maintain a clean, professional appearance. Clothing should be appropriate for the workplace and should not contain offensive language or images.</p>
        
        <h2>Workplace Behavior</h2>
        <p>Employees must treat coworkers, supervisors, customers, and visitors with respect. Harassment, discrimination, bullying, and inappropriate workplace behavior will not be tolerated.</p>
        
        <h2>Breaks and Lunch Periods</h2>
        <p>Employees are expected to take breaks and lunch periods according to their assigned schedules and company guidelines.</p>
    </div>
    <div> <p className='logout-link'></p>
    <p>To return to the main screen, please click below</p>
          <a href="/">Log out</a>
    </div>

</div>
    </>
  )
}
