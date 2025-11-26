"use client"
import React from 'react'
import CountUp from 'react-countup'
import {useInView} from 'react-intersection-observer'

const Counter = () => {
    const {ref,inView}=useInView({
        triggerOnce:true,
        threshold:0.2
    }) 
    
    const stats=[
        { title: "Total User", value: 4500 },
    { title: "Total Feedbacks", value: 4500 },
    { title: "Total Staffs", value: 4500 },
    { title: "Avrage Ratings", value: 4 },
    ]
  return (
    <section className="w-full bg-[#f8f7f7] py-20">
      <div
        ref={ref}
        className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center"
      >
        {stats.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <p className="text-lg font-medium text-gray-700">{item.title}</p>

            <h2 className="text-4xl md:text-5xl font-extrabold text-black mt-2">
              {inView ? (
                <CountUp end={item.value} duration={2} />
              ) : (
                0
              )}
              +
            </h2>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Counter