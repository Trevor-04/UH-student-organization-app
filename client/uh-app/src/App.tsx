import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import './App.css'
import Navbar from './components/navbar'
import DiscoverOrgs from './pages/discover_orgs'
import Login from './pages/login'
import Settings from './pages/settings'

function App() {

  return (
    <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<div>Home page</div>}/>
          <Route path="/settings" element={<Settings/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/discover_orgs" element={<DiscoverOrgs/>}/>
        </Routes>
      </Router>
    </>
  );
}

export default App
