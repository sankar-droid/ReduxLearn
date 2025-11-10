
import { createSlice,type PayloadAction} from "@reduxjs/toolkit";

type customer={
    custId:string
    custname:string
}
const initialState:customer[]=[]
export const CustomerSlice=createSlice({
     name:'customer',
     initialState:initialState,
     reducers:{
        addCustomer(state,action:PayloadAction<customer>){
            state.push(action.payload)

        },
        deleteCustomer(state,action:PayloadAction<string>){
          const deleteindex=action.payload
            return state.filter((customer)=>customer.custId!==deleteindex)
        }
     }

})
//action tells what happens
//reducer trigger the actions to perform state changes
export const {addCustomer,deleteCustomer}=CustomerSlice.actions
export default CustomerSlice.reducer
