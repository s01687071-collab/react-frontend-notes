import React from 'react'

const Child = ({handler}) => {
  console.log("child component rendering")
  return (
    <div>
      <button onClick={handler}>child button</button>
      
    </div>
  )
}

export default React.memo(Child)
