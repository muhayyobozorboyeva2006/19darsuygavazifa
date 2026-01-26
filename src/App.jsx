
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sobedar from './componets/Sobedar'
import ToursPages from './pages/ToursPages/ToursPages'
import HotelsPages from './pages/hotelsPages/HotelsPages'
import DestinationPages from './pages/DestinationPages/DestinationPages'
import LoginPages from './pages/LoginPages/LoginPages'
import ActorPages from './pages/ActorPages/ActorPages'
import CategoryPages from './pages/CategoryPages/CategoryPages'

function App() {
  const toaken = {}
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<LoginPages />} />
          <Route element={<Sobedar />}>
            <Route path='admin/actor' element={<ActorPages />} />
            <Route path='admin/category' element={<CategoryPages />} />
            <Route path='admin/tracel' element={<ToursPages />} />
            <Route path='admin/hotels' element={<HotelsPages />} />
            <Route path='admin/destination' element={<DestinationPages />} />
          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
