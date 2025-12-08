import React, { useEffect, useRef, useState } from 'react'

const Effect = () => {

  const [name,setName] = useState("Hanuman Ji");
  const input = useRef();

  const changeName = () => {
    setName("Shri Raghunandan Ram");
    input.current.focus();        // focus back to input (optional)
    input.current.style.color ="red";
    // input.current.style.outline = "1px solid green";
  };

  const hide = ()=>{
    input.current.style.visibility = (input.current.style.visibility === "hidden" ? "visible" : "hidden" );

    // if(input.current.style.display !== "none"){
    //   input.current.style.display = "none";
    // }
    // else
    //   input.current.style.display = "inline";
  }

  return (
    <div className='bg-danger bg-gradient w-50 p-3 m-1'>
      <h4 id="set">{name}</h4>
      <p>Learning UseRef Hook in React</p>
      <input type="text" ref={input} value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter your Name'/> 
      <button onClick={hide}>Toggle</button>
      <br />
      <br />
      <button onClick={changeName}>Rename</button>
    </div>
  )
}

export default Effect;







// import React, { useState, useEffect } from "react";

// const GenderToggle = () => {
// const [gender, setGender] = useState("female"); // default

//   // Runs on mount + when gender changes
//   useEffect(() => {
//     console.log("Current Gender: ", gender);
//   }, [gender]);

//   const toggleGender = () => {
//     setGender((prev) => (prev === "female" ? "male" : "female"));
//   };

//   return (
//     <div>
//       <h2>Selected Gender: {gender.toUpperCase()}</h2>
//       <button onClick={toggleGender}>
//         Switch to {gender === "female" ? "Male" : "Female"}
//       </button>
//     </div>
//   );
// };

// export default GenderToggle;

// const [male, setMale] = useState(false);
// const [female, setFemale] = useState(true);

// useEffect(() => {
//   console.log(male ? "Male" : "Female");
// }, [male, female]);

// const toggle = () => {
//   setMale(!male);
//   setFemale(!female);
// };
