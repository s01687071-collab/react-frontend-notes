import { useRef, useState } from 'react'

const Stopwatch = () => {

    let [second, setSeconds] = useState(0)

    let timer = useRef(null)

    let starthandler = () => {
        if(timer.current)return
        timer.current = setInterval(() => {
            setSeconds(prev => prev + 1)
        } , 1000)
    }

    let stophandler = () => {
        clearInterval(timer.current)
        timer.current = null
    }

    let resethandler = () => {
        clearInterval(timer.current)
        setSeconds(0)
    }

    

        
    

    return (
        <div>
            <h1>Timer {second}s</h1>
            <button onClick={starthandler}>Start</button>
            <button onClick={stophandler}>Stop</button>
            <button onClick={resethandler}>Reset</button>
        </div>
    )
}

export default Stopwatch
