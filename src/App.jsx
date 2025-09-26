import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'
import Card from './Card.jsx'
import Button from './Button.jsx'
import Student from './Student.jsx'
import UserGreeting from './UserGreeting.jsx'
import List from './List.jsx'
import ProfilePic from './ProfilePic.jsx'
import MyComponent from './MyComponent.jsx'
import Counter from './Counter.jsx'
import ColorPicker from './ColorPicker.jsx'
import ToDoList from './ToDoList.jsx'
import DigitalClock from './DigitalClock.jsx'
import ComponentA from './ComponentA.jsx'
import Stopwatch from './Stopwatch.jsx'

function App() {

  const fruits = [{ id: 1, name: "apple", calories: 95 },
                    { id: 2, name: "orange", calories: 45 },
                    { id: 3, name: "grapes", calories: 25 },
                    { id: 4, name: "mango", calories: 85 },
                    { id: 5, name: "peach", calories: 90 }];

  const vegetables = [{ id: 6, name: "potato", calories: 110 },
                    { id: 7, name: "celery", calories: 15 },
                    { id: 8, name: "carrots", calories: 25 },
                    { id: 9, name: "corn", calories: 63 },
                    { id: 10, name: "broccoli", calories: 50 }];

  return (
    <>
      {/* <Header></Header>
      <Food></Food> */}
      {/* <Card></Card> */}
      {/* <Button></Button> */}
      {/* <Student name="Spongebob" age={30} isStudent={true}></Student>
      <Student name="Patrick" age={42} isStudent={false}></Student>
      <Student name="Squidward" age={50} isStudent={false}></Student>
      <Student name="Sandy" age={27} isStudent={true}></Student>
      <Student></Student> */}
      {/* <Footer></Footer> */}
      {/* <UserGreeting isLoggedIn={true} username="Subas"></UserGreeting>
      <UserGreeting></UserGreeting> */}
      {/* {fruits.length > 0 && <List items={fruits} category="Fruits"></List>} */}
      {/* {vegetables.length > 0 && <List items={vegetables} category="Vegetables"></List>}      */}
      {/* <ProfilePic></ProfilePic> */}
      {/* <MyComponent></MyComponent> */}
      {/* <Counter></Counter> */}
      {/* <ColorPicker></ColorPicker> */}
      {/* <ToDoList></ToDoList> */}
      {/* <DigitalClock></DigitalClock> */}
      {/* <ComponentA></ComponentA> */}
      <Stopwatch></Stopwatch>
    </>
  );
}

export default App
