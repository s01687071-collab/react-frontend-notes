import { useCallback, useMemo, useState } from 'react'
import Child from './Child'

const Parent = () => {
  let [count , setcount] = useState(0)
  let [age , setage] = useState(20)

   //usememo
  //let multiply = () => {
    //console.log("multiplication running")
    //return count * 2
  //}

  //let result = useMemo(() => {
    //return multiply()
 //}, [count])


 //usecallback

 //let handler = () => {
  //console.log("child button clicked")
 //}

 let handler = useCallback(() => {
  console.log("child button clicked")
 } , [])


  return (
    <div>

      <div>
        <Child handler={handler} />
      </div>
      {/*<h1>multiply {result}</h1>*/}
      <h1>count : {count}</h1>
      <button onClick={() => setcount(count + 1)}>increment</button>
      <br />
      <br />
      <h2>age : {age}</h2>
      <button onClick={() => setage(age + 1)}>increment age</button>
      
    </div>
  )
}

export default Parent
