import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import MovingHand from './Components/Movinghand'
import ExploreOurGames from './Components/Exploreourgames'
import JumpOn from './Components/Jumpon'
import FeedTheCat from './Components/Feedthecat'
import RippleDelete from './Components/Rippledelete'
import GreatGames from './Components/Greatgames'
import GetInTouch from './Components/Getintouch'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <MovingHand />
      <ExploreOurGames />
      <JumpOn />
      <FeedTheCat />
      <RippleDelete />
      <GreatGames />
      <GetInTouch />
      <Footer />
      
    </div>
  )
}

export default App