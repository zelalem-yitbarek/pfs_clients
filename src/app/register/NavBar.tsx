"use client"
import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import ethflag from '../../../public/eth_flag.png'

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='w-full bg-white px-6 py-4'>
      {/* TOP BAR */}
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <div className="flex flex-col">
          <span className="text-lg font-semibold">Feedback</span>
          <span className="w-10 h-[2px] bg-blue-400 rounded-full mt-1"></span>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Image src={ethflag} width={20} height={20} className='rounded' alt='eth-flag' />
          <span className='text-sm'>አማ</span>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
          </div>
        </button>

      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-lg">
          <a href="/" className="hover:text-blue-500 transition">Home</a>
          <a href="/feedbacks" className="hover:text-blue-500 transition">Feedbacks</a>
          <a href="/login" className="hover:text-blue-500 transition">Login/Signup</a>

          <div className="flex items-center gap-2">
            <Image src={ethflag} alt="Ethiopia Flag" width={30} height={20} />
            <span>አማ</span>
          </div>
        </div>
      )}
    </nav>
  )
}

export default NavBar
