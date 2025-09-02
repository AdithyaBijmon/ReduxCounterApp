import React, { useRef } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice'

function Counter() {

  // to select state from redux storage
 const {count} =  useSelector(state=>state.counterReducer)
 const dispatch = useDispatch()
 const inputRef = useRef()

 const handleAmount = ()=>{
  if(inputRef.current.value){
    dispatch(incrementByAmount(+inputRef.current.value))
  }
  else{
    alert('Input an amount!')
  }
 }

  return (
    <div className='d-flex align-items-center justify-content-center mt-5 flex-column'>
     <h1>Counter App</h1>

     <div className='border p-4 w-50 mt-5'>
        <h1 className='text-center count-num'>{count}</h1>

       <div className='d-flex justify-content-evenly'>
            <button onClick={()=>dispatch(increment())} className='btn btn-success'>INCREMENT</button>
            <button onClick={()=>dispatch(reset())} className='btn btn-danger'>RESET</button>
            <button onClick={()=>dispatch(decrement())} className='btn btn-warning'>DECREMENT</button>
       </div>

     <div className='d-flex'>
           <input ref={inputRef} type="text"  className='form-control mt-4' placeholder='Incremented counter amount'/>
           <button onClick={handleAmount} className='btn btn-primary ms-3 mt-3'>Increment by Amount</button>
     </div>
     </div>
    </div>
  )
}

export default Counter