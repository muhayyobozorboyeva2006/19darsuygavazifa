
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sobedar from './componnets/Sobedar'
import ToursPages from './pages/ToursPages/ToursPages'
import CountryPages from './pages/CountryPages/CountryPages'
import HotelsPages from './pages/hotelsPages/HotelsPages'
import CitiesPages from './pages/CitiesPages/CitiesPages'
import DestinationPages from './pages/DestinationPages/DestinationPages'
import LoginPages from './pages/LoginPages/LoginPages'

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPages/>}/>
        <Route element={<Sobedar/>}>
     <Route path='admin/country' element={<CountryPages/>}/>
     <Route path='admin/cities' element={<CitiesPages/>} />
    <Route path='admin/tracel' element={<ToursPages />} />
     <Route path='admin/hotels' element={<HotelsPages/>} />
     <Route path='admin/destination' element={<DestinationPages/>} />
        </Route>
      </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
