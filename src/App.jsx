import { ToastContainer } from 'react-bootstrap'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import View from './pages/View'



function App() {

  return (
    <>
      <ToastContainer
position="top-right" autoClose={5000} closeOnClick={false} theme="colored"/>
<Routes>
      <Route path={"/"}  element = { <Landing/>}/>
      <Route path={"/View"}  element = { <View/>}/>



</Routes>
      
    </>
  )
}

export default App
