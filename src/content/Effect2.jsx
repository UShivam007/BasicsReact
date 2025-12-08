import React, { useEffect, useRef } from 'react'

const Effect2 = () => {

    const h1ref = useRef();
    const noofh1update = useRef(0); 

    function btn1(){
        h1ref.current.style.backgroundColor = "plum";
        h1ref.current.innerText = "Hello Welcome to the world of React";
        noofh1update.current++;
        console.log(noofh1update.current);
    }

    useEffect(()=>{
        console.log("Component Render");
    })
  return (
    <div>
        Effect2
        <div>
            <h1 ref={h1ref}> Lorem ipsum dolor sit, amet consectetur adipisicing.</h1>
        </div>
        <div>
            <button onClick={btn1}>Click 1</button>
        </div>
    </div>
  )
}

export default Effect2;