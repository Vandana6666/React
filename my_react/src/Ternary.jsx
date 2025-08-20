import { useState } from "react";
function Ternary(){
    const [login,setLogin]=useState(false);
    return(
        <div>
            <h2>{login? "welcomeback":"please log in"}</h2>
            <button onClick={()=>setLogin(!login)}>
                {login?"logout":"login"}
            </button>
        </div>
    );
}
export default Ternary;