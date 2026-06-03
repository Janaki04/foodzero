import React from 'react'
import Header from '../../components/Header'
import Hero from './Hero'
import Reservation from '../../components/Reservation'
import Footer from '../../components/Footer'
import Menu from './Menu'
import Chef from './Chef'
import EnergyBalance from './EnergyBalance'
import BlogGrid from './BlogGrid'

function Landing() {
  return (
    <div>
        <Hero/>
        <Menu/>
        <Chef/>
        <BlogGrid/>
        <Reservation/>
        <EnergyBalance/>
        <Footer/>
    </div>
  )
}

export default Landing