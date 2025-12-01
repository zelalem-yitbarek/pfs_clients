"use client"
import React from 'react'
import {useState} from 'react'
import {motion} from 'framer-motion'
import NavBar from './index/NavBar'
import Herosection from './index/Herosection'
import Counter from './index/counter'
import HowItWorks from './index/HowItWork'
import Clients from './index/Clients'
import Footer from '../components/Footer'

const page = () => {
  return (
    <>
    <NavBar/>
    <Herosection/>
    <Counter/>
    <HowItWorks/>
    <Clients/>
    <Footer/>
    </>
  )
}

export default page