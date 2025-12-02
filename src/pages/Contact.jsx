import React, { useEffect, useRef, useState } from 'react'
import GenderToggle from '../content/Effect';
import './Css/Contact.css';


const Contact = () => {
  
  const[count,setCount] = useState(0);
  const [user,setUser] = useState('Ram');

  const divRef = useRef(null);
  
  // useEffect(()=>{
  //     change();
  // });
  // // change();
  // // },[]);
  // //  change();
  // // },[count]);
  // //   change();
  // // },[user]);


  function change(){
    console.log("Component Rendered ");
    // setUser('Shri Ram');
    // setCount(count+1);
  }
  change();
  

  function changeUser(){
    setUser(prev => prev === "Ram" ? "Shri Ram" : "Ram");
  }
  
  function clrchange(){
      divRef.current.style.backgroundColor = divRef.current.style.backgroundColor === "rgb(209, 143, 178)" ? "rgb(233, 110, 88)" : "rgb(209, 143, 178)"
  }
  
  return (
    <div className='main'>
      <h2> Contact </h2>
      <p>Name of User is :  {user}</p>
      <button onClick={()=>(changeUser())}>User</button>
      <p>On Change Count value will Change its State :  {count}</p>   
      <button onClick={()=>setCount(count+1)}>Count </button>

      <div id='clr' ref={divRef} style={{ backgroundColor: "rgb(209, 143, 178)" }}>

      </div>
      <button onClick={clrchange}>Change Color</button>
      
      <GenderToggle />
    </div>
  )
}

export default Contact;