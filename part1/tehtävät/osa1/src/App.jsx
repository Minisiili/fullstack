//Tehtävä 1.1 ja 1.2 kurssitiedot
//Tehtävät 1.3, 1.4 ja 1.5 kurssitiedot

//Header-komponentti
const Header = (props) => {
  //console.log(props)
  return <h1>{props.course}</h1>;
}

 //Part-komponentti, jota refaktoroitu Content käyttää
 const Part = (props) => {
  return (
    <p>{props.name} {props.exercises}</p>
  )
}

//Ja Refaktoroituna Content:
const Content = (props) => {
  //console.log(props)
  return (
    <div>
      <Part name={props.parts[0].name} exercises={props.parts[0].exercises}/>
      <Part name={props.parts[1].name} exercises={props.parts[1].exercises} />
      <Part name={props.parts[2].name} exercises={props.parts[2].exercises} />
    </div>
  )
}



//Total-komponentti
const Total = (props) => {
  //console.log(props)
  return(
    <p>Number of exercises {
      props.parts[0].exercises + 
      props.parts[1].exercises +
      props.parts[2].exercises
      } </p>
  )
}

//App-komponentti
const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }
 console.log(course)
 console.log(course.name)
 console.log(course.parts)
  return (
    <div>
      <Header course={course.name}/>
      <Content parts={course.parts}/>
      <Total parts={course.parts}/>
     
    </div>
  )
}

export default App

