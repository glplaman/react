import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import Login from "./components/Login";
import Register from './components/Register'
import Rank from './components/Rank'
// import Center from './components/Center'
import Test from './components/Test'
// import Message from './components/Message'
import Course from "./components/course/Course";
import FrontEnd from "./components/course/FrontEnd";
import BackEnd from "./components/course/BackEnd";
import Contact from "./components/contact";
import Footer from "./components/Footer";
import HelloWorld from "./components/helloworld";
import './App.css'
const App = () => {

  return (
    <BrowserRouter basename="/common/rank">
      <header>Lorem ipsum dolor sit amet.</header>
      <HelloWorld></HelloWorld>
      <nav>
        <NavLink to='/'>Test</NavLink>
        <NavLink to='login'>Login</NavLink>
        <NavLink to='course'>Course</NavLink>
        <NavLink to='rank'>Rank</NavLink>
        {/* <NavLink to='center?id=1001'>Center</NavLink> */}
        {/* <NavLink to={{
          pathname: 'message',
          hash: '#tar',
          search: 'id=10'
        }}>Message</NavLink> */}
        <NavLink to='contact'>Contact</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Test />}></Route>
        <Route path="login" element={<Login />}></Route>
        <Route path="register" element={<Register />}></Route>
        <Route path="course" element={<Course />}>
          <Route path="front" element={<FrontEnd />}></Route>
          <Route path="back" element={<BackEnd />}></Route>
        </Route>
        <Route path="rank" element={<Rank />}></Route>
        {/* <Route path="center" element={<Center />}></Route> */}
        {/* <Route path="message" element={<Message />}></Route> */}
        <Route path="contact" element={<Contact />}></Route>
        <Route path="*" element={<h1>Not Found</h1>}></Route>
      </Routes>
      <Footer></Footer>
    </BrowserRouter>
  )
}

export default App;
