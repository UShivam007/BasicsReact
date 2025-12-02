import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

const Clock = () => {

    const [now,setNow] = useState(new Date());

    useEffect(()=>{
        toast.success("Clock Started !");
        console.log("Clock Started");
        
        const clock = setInterval(()=>{
            const now = new Date();
            console.log(now);
            setNow(now);
        },1000);      

    
    //Clean up when Unmount     
    return () => {
        console.log("Clock has Stopped");
        toast.warn("Clock has Stopped");
        clearInterval(clock);
    }
},[]) // only run once when the component mounts

  return (
    <div>
    Clock : {now.toString()}
    </div>
  )
}

export default Clock