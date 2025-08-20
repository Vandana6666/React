import { useState,useEffect } from "react";
function Effect(){
    const [data, setData]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response=>response.json())
            .then(data =>setData(data))
            .catch(error=>console.error("error fetching dta:",error));
    },[]);
    return(
        <div>
            <h1>fetched data:</h1>
            <ul>
                {data.map(item => (
                    <li key={item.id}>{item.name}</li>
                ))}
            </ul>
        </div>
    );
}
export default Effect;