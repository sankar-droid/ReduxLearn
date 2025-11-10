import { useState } from "react"
import { useDispatch } from "react-redux"
import { addCustomer as addCustomerAction } from "./Slices/CustomerSlice"


export const CustomerAdd=()=>{

    const [input,setinput]=useState("")
    const [input2,setinput2]=useState("")
    const dispatch=useDispatch()

   const addCustomer=()=>{
      if(input && input2)
      {
        dispatch(addCustomerAction({custId:input2,custname:input}))
        setinput("") 
        setinput2("")
        
      }
   }



    return <>
    
        <div>
             <input type="text" value={input2} onChange={(e)=>setinput2(e.target.value)} placeholder="enter your id"/>
             <input type="text" value={input} onChange={(e)=>setinput(e.target.value)} placeholder="enter the name"/>
             <button onClick={addCustomer}>Submit</button>
        </div>
    
    </>
}