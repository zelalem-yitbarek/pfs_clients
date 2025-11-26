"use client"
import React from 'react'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import ethflag from '../../../public/eth_flag.png'
const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <nav className='w-full bg-white  px-6 py-4'>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-lg font-semibold">Feedback</span>
          <span className="w-10 h-[2px] bg-blue-400 rounded-full mt-1"></span>
        </div>
        {/*Desktop Menu*/}
        <div className="hidden md:flex items-center gap-10 text-[16px]">
          <Link href="/" className='hover:text-black transition-600'>Home</Link>
          <Link href="/feedbacks" className='hover:text-black transition-600'>Feedbacks</Link>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[-16px]">
          <Link href="/login" className='hover:text-blue-500 transition'>
            Login
          </Link>
          <Link href="/register" className='hover:text-blue-500 transition'>
            Register
          </Link>
          <Image src={ethflag} width='20' height='20' className='rounded' alt='eth-flag'/>
          <span className='text-small'>አማ</span>
        </div>
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
            <span className="block w-6 h-0.5 bg-black"></span>
          </div>
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-lg">
          <a href="/" className="hover:text-blue-500 transition">Home</a>
          <a href="/feedbacks" className="hover:text-blue-500 transition">Feedbacks</a>
          <a href="/login" className="hover:text-blue-500 transition">
            Login/Signup
          </a>
          <div className="flex items-center gap-2">
            <Image
              src={ethflag}
              alt="Ethiopia Flag"
              width={30}
              height={20}
            />
            <span>አማ</span>
          </div>
        </div>
      )}
    </nav>

  )
}

export default NavBar