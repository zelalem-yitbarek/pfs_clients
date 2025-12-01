"use client"
import React from 'react'
import {useState} from 'react'
import {motion} from 'framer-motion'
import NavBar from '../../components/NavBar'
import FeedbackCards from '../../components/Dashboardcrads'
import RecentUpdate from '../../components/RecentUpdate'
import Footer from '../../components/Footer'



const page = () => {
  return (
    <>
    <NavBar/>
    <FeedbackCards/>
    <RecentUpdate/>
    
    <Footer/>
    </>
  )
}

export default page