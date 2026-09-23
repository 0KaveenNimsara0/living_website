import React from 'react'
import { Hero } from '@/features/home/Hero'
import { Home as HomeContent } from '@/pages/Home'

export const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <HomeContent />
    </>
  )
}
