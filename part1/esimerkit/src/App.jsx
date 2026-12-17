import { useState } from "react"

const Display = (props) => {
  return (
    <div>{props.counter}</div>
  )
}

const Button = (props) => {
  return (
    <button onClick={props.onClick}>
      {props.text}
    </button>
  )
}

const App = () => {
  const [counter, setCounter] = useState(0)
  const [state, setState] = useState("In progress")

  //const increaseByOne = () => setCounter(counter + 1)

  const increaseByOne = () => {
    console.log("Plus button clicked")
  
    if (counter < 100) {
      setCounter(counter + 1)
    }
  }
  const decreaseByOne = () => setCounter(counter - 1)
  
  const setToZero = () => setCounter(0)

  //const handleClick = () => {
   // console.log('clicked')
  //}

  /*if (counter < 10) {
    setTimeout(
      () => setCounter(counter + 1), 
      1000
    )
  }*/

  //console.log('rendering...', counter)
  return (
    <div>
      <Display counter={counter}/>
      <div>{state}</div>
      <Button
        onClick={increaseByOne}
        text='plus'
      />
      <Button
        onClick={setToZero}
        text='zero'
      />     
      <Button
        onClick={decreaseByOne}
        text='minus'
      />     
      <button onClick={() => setState("Completed")}> 
        state
      </button>
    </div>
  )
}

export default App;
