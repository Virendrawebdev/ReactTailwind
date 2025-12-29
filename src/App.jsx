import React from 'react'
import Navbar from './components/Navbar'
import Card from './components/Card'

const App = () => {
  return (
    <>
    <Navbar title={'INDIA CRICKETER'} nav={["Home","About","Service","Contact","Feedback"]}/>
    <Card/>
    <Card/>
    </>
  )
}

export default App
