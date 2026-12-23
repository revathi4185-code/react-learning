import { useState } from "react"
function Counter(){
    let[count,setcount]=useState(0)

    // let num=0


    function increment(){
    //    num=num+1
        setcount(count+1)
       console.log(count)
        
    }
    function decrement(){
        setcount(count-1)
        console.log(count)
    }
    return(
        <>
        <h1>Counter {count}</h1>
        <button onClick={increment}>Increment   </button>
        <button onClick={decrement}>decrement   </button>
        </>
    )
}
export default Counter