
import './css/App.css'

function App() {
  let name="revathi"
  let students={
    "id":101,
    "name":"Rahul",
    "course":"python"

  }
  let names=["ravi","akash","revathi","sahaniya","guru"]
  return(
    <>
    <h1>hello {name}</h1>
    <h3>here student details are id is {students.id},name is {students.name} and course is {students.course}</h3>
    <p>there are students and there name is {
      names.map(item=>(
        <span>{item} </span>
      ))
    }
        </p>
   <ul>

    {
      names.map(item=>(
        <li>{item}</li>
      ))
    }
   </ul>
    </>
   
  )
}
  
export default App


   