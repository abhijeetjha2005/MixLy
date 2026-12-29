import React from 'react'
import Navbar from "./components/Navbar";
import Leftside from './components/Leftside';
import Mainarea from './components/Mainarea';


const App = () => {
  return (
    <div className='min-h-screen bg-[#170d25] text-white'>
      <Navbar />
      <div className="flex">
        <Leftside />
        <Mainarea />
      </div>
    </div>
  )
}

export default App;