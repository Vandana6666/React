function Food(){
    const food1='biryani';
    const food2='pizza';
    return (
        <div>
            <ol>
                <li>mutton</li>
                <li>{food1}</li>
                <li>{food2.toUpperCase()}</li>
            </ol>
        </div>
    );
}
export default Food;