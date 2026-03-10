import React, { useEffect, useState } from 'react'

const Memo1 = () => {

    const [num,setNum] = useState(0);

    useEffect(()=>{
        console.log("Parent Re-render");
    })
  return (
    <div> Learn Memo1

        <h1>Parent : {num}</h1>
        <button className='btn btn-primary' onClick={()=>setNum(num+1)}>Enter</button>
         {/* <Child /> */}
         <Child pnum ={num}/>
    </div>
  )
}
 
export default Memo1;


 const Child = () =>{

// const Child = React.memo(({pnum})=>{ //memoization of component
   
    useEffect(()=>{
        console.log("Child re-rendered")
    })
    return(
        <h1>Child : {pnum}</h1>
    )

}
// );