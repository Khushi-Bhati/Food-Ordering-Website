import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter , createRoutesFromElements, Route, RouterProvider} from "react-router-dom"
import Home from './Pages/Home.jsx'
import { Cart } from './Pages/Cart.jsx'
import { Placeorder } from './Pages/Placeorder.jsx'
import StoreContextProvider from './Context/StoreContext.jsx'


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
      <Route path='/' element={<Home/>}/>
       <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<Placeorder/>}/>
        
      </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreContextProvider>
    <RouterProvider router={router}></RouterProvider>
    </StoreContextProvider>
  </StrictMode>
)
