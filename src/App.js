import './App.css';
import AuthForm from './AuthForm.js';
import {BrowserRouter, Routes, Route } from 'react-router-dom';
import HR from './HR.js';
import Test from './Test.js';
import Employeepolicy from './Employeepolicy.js';
import HRpolicy from './HRpolicy.js';
import Contact from './Contact.js';
import About from './About.js';

function App() {
  return (
  <BrowserRouter>
  <Routes>
  <Route path='/' element={<AuthForm/>}/>
  <Route path='/Employeepolicy' element={<Employeepolicy/>}/>
  <Route path='/HR' element={<HR/>}/>
  <Route path='/HRpolicy' element={<HRpolicy/>}/>
  <Route path='/Contact' element={<Contact/>}/>
  <Route path='/About' element={<About/>}/>
  </Routes>
  </BrowserRouter>
  );
}

export default App;
