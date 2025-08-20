function Click(){
    const handleClick=()=>{
        alert("Button Clicked!");
    }
    return(
        <div>
            <h2>onClick Event Handler</h2>
            <button onClick={handleClick}>Click Me</button>
        </div>
    );
}
export default Click;