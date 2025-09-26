//npm create vite@latest

//Ways to style REACT components with CSS (not inc. external frameworks or preprocessors)
//1. External
//2. Modules
//3. Internal

//Props = read-only properties that are shared between components
//        A parent componenr can send data to a child component
//        <Component key=value />
//propTypes = a mechanism that ensures that the passed value is of the correct datatype
//            age: PropTypes.number
//defaultProps = deafult values for props in case they are not passed from the parent component
//               name: "Guest"

//click event = an interaction when a user clicks on a specific element
//              We can respond to clicks by passing a callback to the onClick event handler

//React Hook = Special function that allows functional components to use React features without writing class components
//             (React v16.8) (useState, useEffect, useContext, useReducer, useCallback, & more)
//useState = A React hook that allows the creation of a stateful variale & a setter function to update its value in the 
//           Virtual DOM.
//           [name, setName]
//onChange = event handler used primarily with form elements
//           ex: <input>, <textarea>, <select>, <radio>
//           Triggers a function every time the vakue of the input changes

//updater function = A function passed as an argument to setState() usually
//                   ex: setYear(arrow function)
//                   Allow for safe update based on the previous state
//                   Used with multiple state updates & asynchronous functions
//                   Good practice to use updater functions

//useEffect() = React Hook that tells React to DO SOME CODE WHEN (pick one):
//              This component re-renders
//              This component mounts
//              The state of a value
//useEffect(function, [dependencies])
//1. useEffect(() => {})             //Runs after every re-render
//2. useEffect(() => {}, [])         //Runs only on mount
//3. useEffect(() => {}, [value])    //Runs on mount + when value changes
//USES
//#1 Event Listeners
//#2 DOM Manipulation
//#3 Subscriptions (real-time updates)
//#4 Fetching data from an API
//#5 Clean up when a component unmounts

//useContext() = React Hook that allows you to share values
//               between multiple levels of components
//               without passing props throgh each level
//PROVIDER COMPONENT
// 1. import {createContext} from 'react';
// 2. export const MyContext = createContext();
// 3. <MyContext.Provider value={value}>
//         <Child />
//     </MyContext.Provider>
// CONSUMER COMPONENTS
// 1. import React, {useContext} from 'react';
//    import {MyContext} from './ComponentA';
// 2. const value = useContext(MyContext);

//useRef() = "use Reference" Does not cause re-renders when its value changes.
            //  When you want a component to "remember" some instanceOf, but you don't
            //  want that info to trigger new renders.
            //  1. Accessing/Interacting with DOM elements
            //  2. Handling Focus, Animations, & Transitions
            //  3. Managing Timers, & Intervals