import { useState,useEffect } from "react";
function Timer(){
    const [seconds,setSeconds]=useState(0);
    useEffect(()=>{
        setTimeout(()=>{
            setSeconds(prevSeconds=>prevSeconds+1);
        },1000);
    },[]);
    return(
        <div>
            <h1>i have rendered {seconds}times</h1>
            {/*output is 2 times becuase renrendered*/}
        </div>
    );

}
export default Timer;