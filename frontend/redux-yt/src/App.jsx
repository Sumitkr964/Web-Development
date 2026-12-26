import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, decrementByAmount } from './redux/features/counterSlice'

const App = () => {

  const dispatch = useDispatch()

  const count = useSelector((state) => state.counter.value)

  const [num, setNum] = useState(5)

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => {
        dispatch(increment())
      }}>
        Increment
      </button>
      <button onClick={() => {
        dispatch(decrement())
      }}>
        Decrement
      </button>

      <br /><br />


      <input
        value={num}
        type="number"
        onChange={(e) => {
          setNum(e.target.value)
        }} />


      <button onClick={() => {
        dispatch(incrementByAmount(Number(num)))
      }}>
        Increase by Amount
      </button>

      <br />
      <br />

      <input
        value={num}
        type="number"
        onChange={(e) => {
          setNum(e.target.value)
        }} />

      <button onClick={() => {
        dispatch(decrementByAmount(Number(num)))
      }}>
        Decrease by Amount
      </button>
    </div>
  )
}

export default App