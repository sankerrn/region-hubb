import React from 'react'
import UserRoutes from '../routes/UserRoutes'
import Header from './components/header/Header'
import Footer from './components/footer/footer'

const user = () => {
  return (
    <div>
      <Header/>
      <UserRoutes/>
      <Footer/>
    </div>
  )
}

export default user
