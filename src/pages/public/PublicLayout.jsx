import Footer from '@/components/footer/Footer'
import { Header } from '@/components/header'
import { NavigationMenu } from '@/components/ui/navigation-menu'
import React from 'react'
import { Outlet } from 'react-router-dom'

const PublicLayout = () => {
  return (
    <div className=''>
      <Header />
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default PublicLayout