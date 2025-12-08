import React, { useCallback, useEffect, useState } from 'react'

const Memo2 = () => {

    const [num,setNum] = useState(0);
    const [num2,setNum2] = useState(0);

    useEffect(()=>{
        console.log("Parent Re-render");
    })

    // const greet =()=>{
    //     console.log("Good To Be Here !");
    // }

    // const greet = useCallback(()=>{
    //     console.log("Good To Be Here !");
    // },[]);

      const greet = useCallback(()=>{
        console.log("Good To Be Here !",num);
    },[num]);

  return (
    <div> Learn Memo1

        <h1>Parent : {num}</h1>
        <button className='btn btn-primary' onClick={()=>setNum(num+1)}>Enter</button>
         {/* <Child pnum ={num2} greet={greet}/> */}
          <Child pnum ={num} greet={greet} />
    </div>
  )
}
 
export default Memo2;


const Child = React.memo(({pnum,greet})=>{
    useEffect(()=>{
        greet();
        console.log("Child re-rendered")
    })

    return(
        <h1>Child : {pnum}</h1>
    )
});