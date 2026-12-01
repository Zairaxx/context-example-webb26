import { useContext } from "react"
import { CounterContext } from "../context/CounterContext.jsx"

function Counter() {

    const {count,increment} = useContext(CounterContext);

    return (
        <button
            type="button"
            className="counter"
            onClick={increment}
        >
            Count is {count}
        </button>)
}

export default Counter