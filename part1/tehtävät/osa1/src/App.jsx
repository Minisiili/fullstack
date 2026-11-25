//Tehtävä 1.1 ja 1.2 kurssitiedot

//Header-komponentti
const Header = (props) => {
  console.log(props.course)
  return <h1>{props.course}</h1>;
}

//Content-komponentti
/* const Content = (props) => {
  console.log(props)
  return (
    <div>
    <p>{props.part1} {props.exercises1}</p>
    <p>{props.part2} {props.exercises2}</p>
    <p>{props.part3} {props.exercises3}</p>
    </div>
  )
} */


 //Part-komponentti, jota refaktoroitu Content käyttää
 const Part = (props) => {
  return (
    <p>{props.name} {props.exercises}</p>
  )
}

//Ja Refaktoroituna Content:
const Content = (props) => {
  console.log(props)
  return (
    <div>
      <Part name={props.part1} exercises={props.exercises1}/>
      <Part name={props.part2} exercises={props.exercises2} />
      <Part name={props.part3} exercises={props.exercises3} />
    </div>
  )
}



//Total-komponentti
const Total = (props) => {
  console.log(props)
  return(
    <p>Number of exercises {props.total} </p>
  )
}

//uusi app
const App = () => {
  // const-määrittelyt
  const course = "Half Stack application development"
  const part1 = "Fundamentals of React"
  const exercises1 = 10
  const part2 = "Using props to pass data"
  const exercises2 = 7
  const part3 = "State of a component"
  const exercises3 = 14
  return (
    <div>
      <Header course={course} />
      <Content 
      part1={part1} exercises1={exercises1}
      part2={part2} exercises2={exercises2}
      part3={part3} exercises3={exercises3} 
      />
      <Total total={exercises1+exercises2+exercises3}/>
     
    </div>
  )
}

export default App

