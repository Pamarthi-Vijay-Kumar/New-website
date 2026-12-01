import React from 'react'
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import { Routes, Route } from "react-router-dom";
import Register from './components/Registration'
import Home from './components/Home'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/home" element={<Home />} />
    </Routes>
);
}

export default App
