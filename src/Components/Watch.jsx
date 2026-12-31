import { useRef, useState } from 'react'

const Watch = () => {
    let [hour, setHour] = useState(0)
    let [minute, setMinute] = useState(0)
    let [second, setSecond] = useState(0)
    let [millisecond, setMillisecond] = useState(0)

    let timer = useRef(null)

    let starthandler = () => {
        if(timer.current) return

        timer.current = setInterval(() => {
            setMillisecond(millisecond => {
                if (millisecond === 99) {
                    setSecond(second => {
                        if (second === 59) {
                            setMinute(minute => {
                                if (minute === 59) {
                                    setHour(hour => hour + 1)
                                    return 0
                                }
                                return minute + 1
                            })
                            return 0
                        }
                        return second + 1
                    })
                    return 0
                }
                return millisecond + 1
            })
        }, 10)
    }

    let stophandler = () => {
        clearInterval(timer.current)
        timer.current = null
    }

    let resethandler = () => {
        stophandler()
        setHour(0)
        setMinute(0)
        setSecond(0)
        setMillisecond(0)
    }


    return (
        <div>
            <h1>STOPWATCH</h1>
            <h1>{hour} : {minute} : {second} : {millisecond}</h1>
            <button onClick={starthandler}>Start</button>
            <button onClick={stophandler}>Stop</button>
            <button onClick={resethandler}>Reset</button>
        </div>
    )
}

export default Watch
