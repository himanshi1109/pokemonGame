import React, { useContext } from 'react'
import Navbar from './components/Navbar'
import ScoreBoard from './components/ScoreBoard'
import PokeCard from './components/PokeCard'
import AnswerCard from './components/AnswerCard'
import PokeContext from './context/PokeContext'
import WinnerCard from './components/WinnerCard'
import LoserCard from './components/LoserCard'

const App = () => {

  const { scoreData } = useContext(PokeContext)


  return (
    <div className='bg-gradient-to-br from-red-500 via-red-400 to-orange-400 min-h-screen pb-12 font-sans'>
      <Navbar />
      <div className="max-w-4xl mx-auto p-4 sm:p-8">
        <ScoreBoard />
        {
          scoreData.score === 100 ? (
            <>
              <WinnerCard />
            </>
          ) : scoreData.life <= 0 ? (
            <>
              <LoserCard />
            </>
          ) : (
            <>
              <PokeCard />
              <h1 className="text-center my-6 text-4xl sm:text-5xl font-black text-white drop-shadow-lg tracking-widest uppercase">Guess That Pokemon!</h1>
              <AnswerCard />
            </>
          )
        }
      </div>


    </div>
  )
}

export default App
