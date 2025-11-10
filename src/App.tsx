import { useState } from 'react'

import { Provider } from 'react-redux'
import { store } from './store'
import { CustomerAdd } from './CustomerAdd'
import { CustomerView } from './CustomerView'

function App() {

  return (
    <>
       <Provider store={store}>
             <div className='App'>
                    <h1>React-Redux Demo</h1>
                    <CustomerView />
                    <CustomerAdd />

             </div>
            
       </Provider>
    </>
  )
}

export default App
