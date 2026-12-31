import { useRef } from 'react'

const Reference = () => {
  //let count = useRef(0)

  //let handler = () => {
    //count.current = count.current + 1
    //console.log(count.current, 'count is changed')
  //}

  let input = useRef()

  let focushandler = () => {
    input.current.focus()
  }

  return (
    <div>
      {/*<h1>count {count.current}</h1>
      <button onClick={handler}>increment</button>*/}

      <input type="text" ref={input} placeholder='lets check focus' />
      <button onClick={focushandler}>FOCUS</button>
    </div>
  )
}

export default Reference
