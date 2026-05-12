import React from 'react'
import Herosection from './modules/home/Herosection'
import Courses from './modules/Courses'
import Teamsection from './modules/home/Teamsection'
import TestimonialsSection from './modules/home/TestimonialsSection'
import ReviewSection from './modules/home/ReviewSection'



const page = () => {
  return (
    <>
    <Herosection/>
    <Courses/>
    <Teamsection/>
    <TestimonialsSection/>
    <ReviewSection/>
    </>
  )
}

export default page