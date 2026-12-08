import { Route, Routes } from 'react-router-dom'
import Counter from './components/Counter'
import {useEffect, useState} from 'react'
import APage from './pages/APage'


export default function App() {

  const [a,setA] = useState('')



  useEffect(()=>{
    console.log('App.jsx mount')
  })

  return (
    <main>
      <Routes>
        <Route path='/' element={<Counter/>}></Route>
          <Route path='/a' element={<APage/>}></Route>
          <Route path='*' element={<div>404</div>}></Route>
      </Routes>
      {/* <input type="text" onChange = {(e) => setA(e.target.value)} />
      <Counter a={a}/> */}
      
    </main>

  )
}
