import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar  from './Component/Navbar'
import Footer from './Component/Footer'
import Home from './Pages/Home'
import Shop from './Pages/Shop'
import AboutUs from './Pages/AboutUs'
import Services from './Pages/Services'
import Blog from './Pages/Blog'
import ContactUs from './Pages/ContactUs'
import Cart from './Pages/Cart'
import { CartContextProvider } from './Context/CartContext'

function App() {
  return (
    <CartContextProvider>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/shop' element={<Shop />} />
      <Route path='/about' element={<AboutUs />} />
      <Route path='/services' element={<Services />} />
      <Route path='/blog' element={<Blog />} />
      <Route path='/contact' element={<ContactUs />} />
      <Route path='/cart' element={<Cart />} />
    </Routes>
    <Footer />  
    </BrowserRouter>
    </CartContextProvider>
  )
}

export default App
