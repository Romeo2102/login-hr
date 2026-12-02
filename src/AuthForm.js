import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom';
export default function AuthForm() {
const [isLogin, setIsLogin] = useState(false); 
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const navigate = useNavigate();
const [msg, setMsg] = useState('')

const handleLogin = (event) => {
  const name = event.target.name;
  const value = event.target.value;
  if(name === "email"){
    setEmail(value)
  }
  if(name === "password"){
    setPassword(value)
  } 

}

const userDetail = {
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
}

const [data, setData] = useState(userDetail)
const handleInput = (event) => {
console.log(event.target.value);
console.log(event.target.name);
const name = event.target.name;
const value = event.target.value;

  setData({...data, [name]: value})
}
const handleSubmit = (event) => {
  event.preventDefault();
  if(data.name == "" || data.email == "" || data.password == "" || data.confirmPassword == ""){
    alert("Please fill all the fields")
  }else {
    const getData = JSON.parse(localStorage.getItem("user") || "[]");
  let arr =[];
  arr= [...getData];
  arr.push(data)
  localStorage.setItem("user", JSON.stringify(arr))
    alert("Registration Successful")
    {setIsLogin(true)}
  }
}

const handleLoginSubmit = (event) => {
  event.preventDefault();
  if(email == "" || password == ""){
    alert("Please fill out all the fields")
  }else{  
  let getDetails = JSON.parse(localStorage.getItem("user"))
  console.log(getDetails);
  getDetails.map((curValue) => {
    let storedEmail = curValue.email;
    let storedPassword = curValue.password;
    if(storedEmail === email && storedPassword === password){
      alert("Login Successfully!")
      return navigate('/HR'); 
    }else{
      setMsg("Invalid Email or Password");
       navigate('/');
    }     



})
}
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
    <div><p class="errMsg">{msg}</p></div>
    <div className='container'>
      <div className="form-container">
        <div className="form-toggle">
          <button className={isLogin ? 'active' : ""} onClick={()=> setIsLogin(true)}>Login</button>
          <button className={!isLogin ? 'active' : ""} onClick={()=> setIsLogin(false)}>Register</button>
        </div>
        {isLogin ? <>
        <div className = 'form'>
          <h2>Login Form </h2>
          <input type='email' name='email' placeholder = 'Email'onChange = {handleLogin}/>
          <input type='password' name='password' placeholder = 'Password' onChange={handleLogin}/> 
          <div className="radio-container"><input type='radio' name="HR Switch" placeholder = 'radio' value="HR"/> <label>HR</label>
          <input type='radio' placeholder ="radio" name="HR Switch" value="Employee"/><label>Employee</label></div>
          <a href='#'>Forgot Password?</a>
          <button onClick={handleLoginSubmit}>Login</button>
          <p>Not an Employee? <a href='#' onClick={()=> setIsLogin(false)}>Register Now</a> </p>
          </div>
          </>: <>
          <form><div className='form'>
          <h2>Register Form </h2>
          <input type='text' name='name' placeholder = 'Full Name' onChange={handleInput}/>
          <input type='email' name='email' placeholder = 'Email' onChange={handleInput}/>
          <input type='password' name='password' placeholder = 'Password'onChange={handleInput}/>
          <input type='password' name='confirmPassword' placeholder = 'Confirm Password' onChange={handleInput}/>
          <button onClick={handleSubmit}>Register Now</button>
      </div></form>
      </>}
    </div>
    </div>
    </>
  )
}