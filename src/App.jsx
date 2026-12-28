import React from 'react'
import Navbar from "./components/Navbar";
import Leftside from './components/Leftside';


const App = () => {
  return (
    <div className='min-h-screen bg-[#170d25] text-white'>
      <Navbar/>
      <Leftside/>
    </div>
  )
}

export default App