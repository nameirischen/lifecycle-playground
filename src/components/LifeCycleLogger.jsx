import { useState, useEffect } from "react";


const LifeCycleLogger = () => {
    const[count,setCount]=useState(0);
    
    useEffect  (()=>{
        console.log('component mounted...');
        return()=>{
            console.log('component unmounted...');
        }
    },[])

     useEffect  (()=>{
        if(count>0){
            console.log('component updated...', count);

        }
    },[count])

    const incrementCount=()=>{
        setCount((prevCount)=>prevCount+1)
    }

    return ( <div className='logger-container'>
        <h2>LifeCycle (function Component)</h2>
        <p> Count:{count}</p>
       
        <button className='secondary-btn' onClick={incrementCount}>Update</button>
    </div>
    );
}
 
export default LifeCycleLogger;