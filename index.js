//What is the Virtual DOM and how does React's reconciliation algorithm work?

//Virtual DOM is basically a lightweight copy of the real DOM, stored in memory as a JavaScript object.
//Instead of directly touching the real DOM on every change — which is slow — React first updates this virtual copy, then figures out what exactly changed, and only updates those specific parts in the real DOM."

//What is Reconciliation?
//"Reconciliation is the process React uses to figure out what changed between the old and new Virtual DOM.
//React compares the two trees using a diffing algorithm. It follows two simple rules:

//If the element type changes — React destroys the old tree and builds a fresh one
//If the element type is same — React just updates the changed attributes

//or lists, the key prop helps React track which item changed, was added, or was removed."

//What is the difference between a controlled and an uncontrolled component?

//Controlled Component

//React controls the input — State is the single source of truth

//const [value, setValue] = useState("")

//<input 
  value={value}                        // React controls it
  onChange={(e) => setValue(e.target.value)} 
///>

//Input ki value React state mein hoti hai
//Har keystroke pe state update hoti hai
//React ko har waqt pata hai input mein kya hai

//Uncontrolled Component

//DOM controls the input — React directly nahi dekhta

//const inputRef = useRef()

<input ref={inputRef} />  // DOM controls it

// Sirf jab chahiye tab value lo
//const value = inputRef.current.value
//Input ki value DOM mein hoti hai
//React ko tabhi pata chalta hai jab tum khud ref se value lo
//Like a traditional HTML form

//What is the difference between 
//useState
 //and 
//useReducer
//? When do you use each?

//Both useState and useReducer are used to manage state in React, but they differ in complexity.
//useState is simple — you directly update the value. useReducer is better when you have multiple actions updating the same state, because all logic stays in one place inside the reducer function."

//When to use each:
//"I use useState when:

//I have a simple value like a number, string or boolean
//Like a counter, toggle or an input field"

//"I use useReducer when:

//I have multiple actions on the same state
//Like increment, decrement and reset all updating the same count
//Because it keeps all logic in one place and is easier to debug"


import { useState } from "react"

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  )
}

export default Counter

import { useReducer } from "react"

function reducer(state, action) {
  switch(action.type) {
    case "INCREMENT": return { count: state.count + 1 }
    case "DECREMENT": return { count: state.count - 1 }
    case "RESET":     return { count: 0 }
    default:          return state
  }
}

function CounterReducer() {
  const [state, dispatch] = useReducer(reducer, { count: 0 })

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
    </div>
  )
}

export default CounterReducer


// 4 .What does 
//useEffect
 //do and what are its dependency array behaviors?

 //"useEffect is a hook that lets you run side effects in a functional component. Side effects are things like — fetching data, updating the document title, setting up a timer or an event listener."

 //3 Behaviors based on dependency array:

//1. No dependency array — runs on every render:
jsxuseEffect(() => {
  console.log("Runs on every render")
})

//Every time component renders — effect runs


//2. Empty array [] — runs only once on mount:
jsxuseEffect(() => {
  console.log("Runs only once — on mount")
}, [])

//Like componentDidMount — runs only when component first appears


//3. With dependencies — runs when dependency changes:
jsxuseEffect(() => {
  console.log("Runs when count changes")
}, [count])

//Only runs when count value changes


//Real Example — Fetch data on mount:
function UserProfile() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch("https://api.example.com/user")
      .then(res => res.json())
      .then(data => setUser(data))
  }, [])   // ← empty array — fetch only once

  return <div>{user?.name}</div>
}

//(5) What is the difference between  useMemo and usecallback?
//"Both useMemo and useCallback are used for performance optimization — they prevent unnecessary recalculations and re-renders. The difference is what they memoize."

//useMemo memoizes a value
//useCallback memoizes a function

function App() {
    const [count, setCount] = useState(0)
    const [input, setInput] = useState("")
  
    // This heavy calculation will ONLY re-run when count changes
    const expensiveValue = useMemo(() => {
      console.log("Calculating...")
      return count * 1000
    }, [count])
  
    return (
      <div>
        <p>Result: {expensiveValue}</p>
        <button onClick={() => setCount(count + 1)}>Change Count</button>
        <input onChange={(e) => setInput(e.target.value)} />
      </div>
    )
  }


  //useCallback — Memoizes a Function:

  function App() {
    const [count, setCount] = useState(0)
    const [input, setInput] = useState("")
  
    // This function will NOT be recreated on every render
    const handleClick = useCallback(() => {
      console.log("Count is:", count)
    }, [count])
  
    return (
      <div>
        <ChildComponent onClick={handleClick} />
        <input onChange={(e) => setInput(e.target.value)} />
      </div>
    )
  }

  //What is useRef used for beyond accessing DOM elements?

  //"Most people know useRef for accessing DOM elements — but it has another important use case. 
  //It can store a value that persists across renders without causing a re-render."

  //Use Case 1 — Accessing DOM element (common):
  function App() {
    const inputRef = useRef()
  
    const handleFocus = () => {
      inputRef.current.focus()  // directly access DOM
    }
  
    return (
      <div>
        <input ref={inputRef} />
        <button onClick={handleFocus}>Focus Input</button>
      </div>
    )
  }
  //Use Case 2 — Store value WITHOUT re-render:
  function App() {
    const [count, setCount] = useState(0)
    const renderCount = useRef(0)
  
    useEffect(() => {
      renderCount.current += 1  // updates but NO re-render
    })
  
    return (
      <div>
        <p>Count: {count}</p>
        <p>Component rendered: {renderCount.current} times</p>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
    )
  }

  //"useRef is like a box that holds a value across renders — 
  //but unlike useState, changing it never triggers a re-render." ✅

  //How does useContext work and what is its performance pitfall?

  //"useContext is used to share data across components without passing props manually at every level. 
  //This is called prop drilling problem — useContext solves it."

  // Without useContext — passing props at every level ❌
function App() {
    const user = "John"
    return <Parent user={user} />
  }
  
  function Parent({ user }) {
    return <Child user={user} />
  }
  
  function Child({ user }) {
    return <p>Hello, {user}</p>  // actually needed here
  }

 // "user is only needed in Child — but we are passing it through every component in between."

 //Solution — useContext:
 import { createContext, useContext } from "react"

// Step 1 — Create context
const UserContext = createContext()

// Step 2 — Wrap with Provider
function App() {
  const user = "John"
  return (
    <UserContext.Provider value={user}>
      <Parent />
    </UserContext.Provider>
  )
}

function Parent() {
  return <Child />   // no props needed ✅
}

// Step 3 — Consume anywhere
function Child() {
  const user = useContext(UserContext)
  return <p>Hello, {user}</p>
}

//Performance Pitfall — Important for interviews:
const UserContext = createContext()

function App() {
  const [user, setUser] = useState("John")
  const [theme, setTheme] = useState("dark")

  return (
    // Every time theme changes — ALL consumers re-render ❌
    <UserContext.Provider value={user}>
      <Child />        {/* re-renders even if user didn't change */}
      <Settings />     {/* re-renders even if user didn't change */}
    </UserContext.Provider>
  )
}


//Solution to Pitfall:
//"Split your contexts — don't put everything in one context."

// ✅ Separate contexts
const UserContext = createContext()
const ThemeContext = createContext()

function App() {
  return (
    <UserContext.Provider value={user}>
      <ThemeContext.Provider value={theme}>
        <Child />
      </ThemeContext.Provider>
    </UserContext.Provider>
  )
}

// Now theme change won't affect UserContext consumers ✅

//What is the difference between a presentational and a container component?

//"Presentational components are only responsible for how things look — they just receive props and render UI.
 //Container components are responsible for how things work — they handle logic, state and data fetching."

 //Presentational Component — Only UI:
 // Just receives props and shows UI — no logic ✅
function UserCard({ name, email, avatar }) {
    return (
      <div>
        <img src={avatar} />
        <h2>{name}</h2>
        <p>{email}</p>
      </div>
    )
  }

  //Container Component — Logic + Data:

  // Handles data fetching and passes to presentational ✅
function UserCardContainer() {
    const [user, setUser] = useState(null)
  
    useEffect(() => {
      fetch("https://api.example.com/user")
        .then(res => res.json())
        .then(data => setUser(data))
    }, [])
  
    return <UserCard 
      name={user?.name} 
      email={user?.email} 
      avatar={user?.avatar} 
    />
  }

  //What are Higher-Order Components (HOCs) and when would you use one today?

  //"A Higher-Order Component is a function that takes a component and returns a new enhanced component. 
  //It's a pattern used to reuse logic across multiple components."
  // HOC — takes a component, returns enhanced component
function withLogger(WrappedComponent) {
    return function EnhancedComponent(props) {
      useEffect(() => {
        console.log("Component mounted:", WrappedComponent.name)
      }, [])
  
      return <WrappedComponent {...props} />
    }
  }
  
  // Normal component
  function UserCard({ name }) {
    return <p>Hello, {name}</p>
  }
  
  // Enhanced component with logging
  const UserCardWithLogger = withLogger(UserCard)
  
  // Use it
  function App() {
    return <UserCardWithLogger name="John" />
  }

 