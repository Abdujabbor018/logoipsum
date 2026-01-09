import React from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Header from './Components/Header/Header'
import Logo from './Components/IpsumLogo/Logo'
import Hero from './Components/Hero/Hero'
import Middle from './Components/Middle/Middle'
import Content from './Components/Content/Content'
import Pricing from './Components/Pricing/Pricing'

const App = () => {
  return (
    <>
    <Navbar />
    <Header />
    <Logo />
    <Hero />  
    <Middle />
    <Content />
    <Pricing />
    </>
  )
}

export default App