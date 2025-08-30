import React from 'react'
import './i18n'
import Header from './components/Header'
import Hero from './components/Hero'


const App = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors">
      <Header/>
      <Hero/>
    </div>
  )
}

export default App
