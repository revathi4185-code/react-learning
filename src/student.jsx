import {useState} from "react"
export default function Students(){
    let[name,setName]=useState ("karthik")
    // let name="Karthik"
    function changeName(){
        // name="Akash"
      setName("Akash")
      console.log(name)
    }
    return(
        <>
        <h1>Hello {name}</h1>
        <button onClick={changeName}>changeName</button>
        </>
    )
}
