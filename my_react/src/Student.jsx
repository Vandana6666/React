function Student(props){
    return (
        <div>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>isStudent: {props.isStudent ? "yes":"No"}</p>
            <hr />
        </div>
    );
}
export default Student;