import { useDispatch, useSelector } from "react-redux"
import { type RouteState } from "./store"
import { deleteCustomer as deleteCustomerAction } from "./Slices/CustomerSlice"

export const CustomerView=()=>{
    const customers = useSelector((state: RouteState) => state.customers)
    const dispatch=useDispatch()
    const deleteCustomer=(index:string)=>{
        dispatch(deleteCustomerAction(index))
    }
    return <div>
        <h3>Customer List</h3>
        <ul>
            {customers.map((customer, index) => <li key={index}>{customer.custname}<button onClick={()=>deleteCustomer(customer.custId)}>Delete</button></li>)}
        </ul>
    </div>
}