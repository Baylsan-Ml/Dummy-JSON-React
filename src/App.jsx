import React from 'react'
import Navbar from './Components/Navbar/Navbar.jsx';
import Home from './Components/Home/Home.jsx';
import Products from './Components/Products/Products.jsx';
import Services from './Components/Services/Services.jsx';
import Footer from './Components/Footer/Footer.jsx';
import { Route, Routes } from 'react-router-dom';
import ProductDetails from './Components/ProductDetails/ProductDetails.jsx';
import NotFound from './Components/notFound/NotFound.jsx';



export default function App() {
  return (
    <>
    <Navbar />

    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/Products' element={<Products/>}></Route>
      <Route path='/Product/:id' element={<ProductDetails/>}></Route>
      <Route path='/Services' element={<Services/>}></Route>
      <Route path='/*' element={<NotFound/>}></Route>
    </Routes>
    <Footer />
      
    </>
  )
}
