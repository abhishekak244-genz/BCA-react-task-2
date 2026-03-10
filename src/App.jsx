

import { useState } from 'react'
import './App.css'
import ColourButton from './compoents/ColourButton';

function App() {
 
 const [color, setColor]=  useState("white");
const ramColor = () => {
  const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

  const random = colors[Math.floor(Math.random() * colors.length)];
  setColor(random);
};

  return (
    <>
      <div className='container-fluid text-center d-flex flex-column justify-content-center align-items-center' style={{backgroundColor : color, width: "100vw",
        height: "100vh"}} >
         <h1 className='mb-4'> BACKGROUND CHANGING APP </h1>
         <h3 className='mb-4'> current color : {color}</h3>
         <div className='d-flex flex-wrap justify-content-center gap-3'>
          <ColourButton color="red"  setColor={setColor}/>
          <ColourButton color="blue"  setColor={setColor}/>
          <ColourButton color="green"  setColor={setColor}/>
          <ColourButton color="yellow"  setColor={setColor}/>
         </div>
<button className="btn btn-dark m-4" onClick={ramColor}>
  Random Color
</button>

      </div>
    </>
  )
}

export default App
