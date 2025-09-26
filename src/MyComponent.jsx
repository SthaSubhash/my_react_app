import { element, func } from 'prop-types';
import React, {useState, useEffect, useRef} from 'react';

function MyComponent(){
    const[name, setName] = useState("Guest");
    const[age, setAge] = useState(0);
    const[isEmp, setIsEmp] = useState(false);
    const updateName = () => {
        setName("Spongebob");
    }
    const incrementAge = () => {
        setAge(age + 1);
    }
    const toggleEmpStatus = () => {
        setIsEmp(!isEmp);
    }
    const[quantity, setQuantity] = useState(1);
    function handleQtyCng(e){
        setQuantity(e.target.value);
    }

    function handleNameCng(e){
        setName(e.target.value);
    }

    const [cmt, setCmt] = useState("");
    function handleCmtChange(e){
        setCmt(e.target.value);
    }

    const [paymt, setPaymt] = useState("");
    function handlePaymtChange(e){
        setPaymt(e.target.value);
    }

    const [shipping, setShipping] = useState("Delivery");
    function handleShippingChange(e){
        setShipping(e.target.value);
    }

    const[cars, setCars] = useState([]);
    const[year, setYear] = useState(new Date().getFullYear());
    const[make, setMake] = useState("");
    const[model, setModel] = useState("");
    // function handleYearChange(e){
    //     setCar(c => ({...c, year: e.target.value}));
    // }
    // function handleManufacturerChange(e){
    //     setCar(c => ({...car, manufacturer: e.target.value}));
    // }
    // function handleModelChange(e){
    //     setCar(c => ({...car, model: e.target.value}));
    // }
    function handleAddCar(e){
        const newCar = {year: year, make: make, model: model};
        setCars(c => [...c, newCar]);
        setYear(new Date().getFullYear());
        setMake("");
        setModel("");
    }
    function handleRemoveCar(index){
        setCars(c => c.filter((_, i) => i !== index));
    }
    function handleYearChange(e){
        setYear(e.target.value);
    }
    function handleMakeChange(e){
        setMake(e.target.value);
    }
    function handleModelChange(e){
        setModel(e.target.value);
    }

    const [foods, setFoods] = useState([]);
    function handleAddFood(){
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value = "";
        setFoods(f => [...f, newFood]);
    }
    function handleRemoveFood(index){
        setFoods(foods.filter((_, i) => i !== index));
    }

    const [count, setCount] = useState(0);
    const [color, setColor] = useState("green");
    useEffect(() => {
        document.title = `Count: ${count} ${color}`;
    }, [count, color]);
    function addCount(){
        setCount(c => c + 1);
    }
    function subtractCount(){
        setCount(c => c - 1);
    }
    function changeColor(){
        setColor(c => c === "green" ? "red" : "green");
    }

    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);
    function handleResize(){
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }
    useEffect(() => {
        window.addEventListener("resize", handleResize);
        console.log("EVENT LISTENER ADDED!");
        
        return () => {
            window.removeEventListener("resize", handleResize);
            console.log("EVENT LISTENER REMOVED!");
        }
    }, []);
    useEffect(() => {
        document.title = `Size: ${width} * ${height}`;
    }, [width, height]);

    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);
    useEffect(() => {
        console.log("COMPONENT RENDERED!");
    });
    function handleClick1(){
        inputRef1.current.focus();
        inputRef1.current.style.backgroundColor = "yellow";
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "";
    }
    function handleClick2(){
        inputRef2.current.focus();
        inputRef1.current.style.backgroundColor = "";
        inputRef2.current.style.backgroundColor = "yellow";
        inputRef3.current.style.backgroundColor = "";
    }
    function handleClick3(){
        inputRef3.current.focus();
        inputRef1.current.style.backgroundColor = "";
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "yellow";
    }
    return(
        <div>            
            <p>Age: {age}</p>
            <button onClick={incrementAge}>Increment Age</button>
            
            <p>Status: {isEmp ? "Employed" : "Unemployed"}</p>
            <button onClick={toggleEmpStatus}>Toggle Status</button><br />
            <input type="text" value={name} onChange={handleNameCng}/>
            <p>Name: {name}</p>
            <button onClick={updateName}>Set Name</button><br /><br />
            <input type="number" value={quantity} onChange={handleQtyCng}/>
            <p>Quantity: {quantity}</p><br />
            <textarea name="" id="" value={cmt} onChange={handleCmtChange} placeholder='Enter delivery instruction'></textarea>
            <p>Comment: {cmt}</p><br />
            <select name="" id="" value={paymt} onChange={handlePaymtChange}>
                <option value="">Select an option</option>
                <option value="Visa">Visa</option>
                <option value="Mastercard">Mastercard</option>
                <option value="Paytm">Paytm</option>
            </select>
            <p>Payment method: {paymt}</p>

            <label htmlFor="">
                <input type="radio" value="Pick up" name='shipping' checked={shipping === "Pick up"} onChange={handleShippingChange}/>Pickup
            </label><br />
            <label htmlFor="">
                <input type="radio" value="Delivery" name='shipping' checked={shipping === "Delivery"} onChange={handleShippingChange}/>Delivery
            </label>
            <p>Shipping method: {shipping}</p>

            {/* <p>Your favourite car is {car.year} {car.manufacturer} {car.model}.</p>
            <input type="number" value={car.year} onChange={handleYearChange}/><br />
            <input type="text" value={car.manufacturer} onChange={handleManufacturerChange}/><br />
            <input type="text" value={car.model} onChange={handleModelChange}/><br /> */}
            <h2>List of Car Objects</h2>
            <ul>
                {cars.map((car, index) =>
                    <li key={index} onClick={() => handleRemoveCar(index)}>
                        {car.year} {car.make} {car.model}
                    </li>
                )}
            </ul>
            <input type="number" value={year} onChange={handleYearChange}/><br />
            <input type="text" value={make} onChange={handleMakeChange} placeholder='Enter Car Manufacturer'/><br />
            <input type="text" value={model} onChange={handleModelChange} placeholder='Enter Car Model'/><br />
            <button onClick={handleAddCar}>Add Car</button>

            <div>
                <h2>List of Foods</h2>
                <ul>
                    {foods.map((food, index) => 
                    <li key={index} onClick={() => handleRemoveFood(index)}>
                        {food}
                    </li>)}
                </ul>
                <input type="text" id='foodInput' placeholder='Enter food name'/>
                <button onClick={handleAddFood}>Add Food</button>
            </div>
            <div>
                <p style={{color: color}}>Count: {count}</p>
                <button onClick={addCount}>Add</button>
                <button onClick={subtractCount}>Subtract</button><br />
                <button onClick={changeColor}>Change Color</button>
            </div>
            <div>
                <p>Window Width: {width}px</p>
                <p>Window Height: {height}px</p>
            </div>
            <div>
                <button onClick={handleClick1}>
                    ClickMe1!
                </button><br />
                <input ref={inputRef1}/><br /><br />
                <button onClick={handleClick2}>
                    ClickMe2!
                </button><br />
                <input ref={inputRef2}/><br /><br />
                <button onClick={handleClick3}>
                    ClickMe3!
                </button><br />
                <input ref={inputRef3}/>
            </div>
        </div>
    );
}

export default MyComponent